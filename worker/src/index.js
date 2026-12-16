// Ретранслятор комнат для стола ДнД: ведущий и игроки соединяются с Worker по WebSocket (порт 443),
// Worker пересылает сообщения внутри комнаты. Содержимое не разбирается и не хранится.
//
// Протокол (строки):
//   игрок  -> Worker : любой текст                 -> ведущему уходит  "<id игрока>|<текст>"
//   ведущий-> Worker : "<id игрока или *>|<текст>" -> игроку (или всем) уходит "<текст>"
//   Worker -> ведущему: "+<id>|"  игрок вошёл,  "-<id>|"  игрок вышел
//   клиент "ping" -> Worker отвечает "pong" сам, не будя комнату
import { DurableObject } from 'cloudflare:workers';

const CODE = /^[a-z0-9]{4,16}$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const m = url.pathname.match(/^\/room\/([^/]+)$/);
    if (!m || !CODE.test(m[1])) return new Response('Стол ДнД: ретранслятор. Нужен путь /room/КОД', { status: 404 });
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('Нужен WebSocket', { status: 426 });
    return env.ROOM.get(env.ROOM.idFromName(m[1])).fetch(request);
  },
};

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }

  async fetch(request) {
    const url = new URL(request.url);
    const role = url.searchParams.get('role');
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);

    if (role === 'host') {
      const token = (url.searchParams.get('token') || '').slice(0, 64);
      if (token.length < 16) return new Response('Нужен токен ведущего', { status: 400 });
      const saved = await this.ctx.storage.get('token');
      if (saved && saved !== token) return new Response('Комната занята другим ведущим', { status: 403 });
      if (!saved) await this.ctx.storage.put('token', token);
      for (const old of this.ctx.getWebSockets('host')) { try { old.close(4002, 'новый ведущий'); } catch {} }
      this.ctx.acceptWebSocket(server, ['host']);
    } else {
      const id = crypto.randomUUID().replace(/-/g, '').slice(0, 8);
      this.ctx.acceptWebSocket(server, ['player', id]);
      const host = this.ctx.getWebSockets('host')[0];
      if (!host) {
        server.close(4004, 'комнаты нет');
      } else {
        host.send('+' + id + '|');
      }
    }
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws, message) {
    if (typeof message !== 'string') return;
    const tags = this.ctx.getTags(ws);
    if (tags[0] === 'host') {
      const i = message.indexOf('|');
      if (i < 1) return;
      const to = message.slice(0, i), payload = message.slice(i + 1);
      for (const p of this.ctx.getWebSockets('player')) {
        if (to === '*' || this.ctx.getTags(p)[1] === to) { try { p.send(payload); } catch {} }
      }
    } else {
      const host = this.ctx.getWebSockets('host')[0];
      if (!host) return ws.close(4004, 'ведущего нет');
      host.send(tags[1] + '|' + message);
    }
  }

  webSocketClose(ws, code, reason) { this.left(ws); try { ws.close(code === 1005 ? 1000 : code, reason); } catch {} }
  webSocketError(ws) { this.left(ws); }

  left(ws) {
    const tags = this.ctx.getTags(ws);
    if (tags[0] === 'host') {
      if (this.ctx.getWebSockets('host').some((h) => h !== ws)) return; // его заменил новый ведущий
      // ведущий пропал: игроки отключаются и сами переподключатся, когда он вернётся
      for (const p of this.ctx.getWebSockets('player')) { try { p.close(4001, 'ведущий пропал'); } catch {} }
    } else {
      const host = this.ctx.getWebSockets('host')[0];
      if (host) { try { host.send('-' + tags[1] + '|'); } catch {} }
    }
  }
}
