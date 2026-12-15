[index.html](https://github.com/user-attachments/files/36399975/index.html)
<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Стол ДнД</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,"Segoe UI",sans-serif;background:#1b1a17;color:#eee;height:100vh;display:flex;flex-direction:column;font-size:14px}
header{display:flex;gap:8px;align-items:center;padding:8px 12px;background:#12110f;border-bottom:1px solid #333}
header h1{font-size:18px;margin:0 12px 0 0;color:#d9a441}
button{background:#3a352b;color:#eee;border:1px solid #555;border-radius:6px;padding:5px 10px;cursor:pointer;font:inherit}
button:hover{background:#4a4336}
button.on{background:#d9a441;color:#111;border-color:#d9a441}
input,select,textarea{background:#12110f;color:#eee;border:1px solid #555;border-radius:4px;padding:4px 6px;font:inherit}
.sp{flex:1}
#warn{color:#ff8c1a}
main{flex:1;display:flex;min-height:0}
#content{flex:1;min-width:0;display:flex;flex-direction:column}
.tab{display:none;flex:1;min-height:0}
.tab.show{display:flex;flex-direction:column}
aside{width:320px;background:#221f1a;border-left:1px solid #333;display:flex;flex-direction:column;overflow:auto}
aside section{padding:10px;border-bottom:1px solid #333}
h2{font-size:13px;margin:0 0 8px;color:#d9a441;text-transform:uppercase;letter-spacing:1px}
.toolbar{display:flex;gap:6px;align-items:center;padding:6px 10px;background:#221f1a;border-bottom:1px solid #333;flex-wrap:wrap}
.toolbar input[type=number]{width:60px}
#wrap{flex:1;overflow:auto;background:#0e0d0b;cursor:move}
#sizer{position:relative}
#board{position:absolute;left:0;top:0;transform-origin:0 0;background:#2c2a24 0 0 no-repeat}
#grid{position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(#ffffff38 var(--ln,1px),transparent var(--ln,1px)),linear-gradient(90deg,#ffffff38 var(--ln,1px),transparent var(--ln,1px))}
.token{position:absolute;border-radius:50%;border:3px solid #888;background:#555 center/cover;display:flex;align-items:center;justify-content:center;font-weight:bold;cursor:grab;user-select:none;touch-action:none;box-shadow:0 2px 6px #000}
.token.cur{outline:4px solid #fff;outline-offset:2px}
.token.down{filter:grayscale(1);opacity:.55}
.token .lbl{position:absolute;top:100%;left:50%;transform:translateX(-50%);font-size:11px;white-space:pre;text-align:center;background:#000b;padding:0 4px;border-radius:3px;margin-top:4px;font-weight:normal}
.token .bar{position:absolute;bottom:-3px;left:10%;width:80%;height:5px;background:#600;border-radius:3px;overflow:hidden}
.token .bar i{display:block;height:100%;background:#4c4}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px;padding:10px;overflow:auto;align-content:start}
.card>div{min-width:0}
.card button.on{background:#d9a441;color:#111}
.card button.go{background:#8a2f2f;border-color:#c55;font-weight:bold;padding:6px 14px}
#mapbox{flex:1;display:flex;min-height:0}
#mapcard{width:340px;overflow:auto;background:#221f1a;border-left:1px solid #333;padding:6px}
#mapcard .card{grid-template-columns:56px 1fr}
#mapcard .pic{width:56px;height:56px;font-size:18px}
.token .x{display:none;position:absolute;top:-8px;right:-8px;width:20px;height:20px;line-height:18px;text-align:center;border-radius:50%;background:#a22;color:#fff;font-size:12px;cursor:pointer}
.token:hover .x{display:block}
.token .eye{display:none;position:absolute;top:-8px;left:-8px;width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;background:#235;font-size:12px;cursor:pointer}
.token:hover .eye{display:block}
.token .lbl.up{top:auto;bottom:100%;margin:0 0 4px}
.token.ghost{opacity:.5;border-style:dashed}
.token.sel{box-shadow:0 0 0 4px #d9a441}
#initlist li{cursor:pointer}
#initlist li button{float:right;padding:0 6px;font-size:11px}
#resdet{white-space:pre-line}
#coinbox{display:flex;gap:4px;flex-wrap:wrap;justify-content:center;margin-top:6px}
.card{background:#26241f;border:1px solid #444;border-left:6px solid #888;border-radius:8px;padding:8px;display:grid;grid-template-columns:72px 1fr;gap:8px}
.pic{width:72px;height:72px;border-radius:50%;background:#444 center/cover;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:bold;cursor:pointer}
.card .f{display:flex;gap:4px;align-items:center;flex-wrap:wrap;font-size:12px;margin-bottom:4px}
.card input.n{width:52px}
.card button{padding:3px 7px;font-size:12px}
.dice{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.dice button{padding:8px 0;font-weight:bold}
.row{display:flex;gap:6px;align-items:center;margin-top:8px;flex-wrap:wrap}
.row input[type=number]{width:56px}
#result{font-size:46px;font-weight:bold;text-align:center;padding:6px 0;min-height:68px}
#result.crit{color:#4caf50}#result.fail{color:#e53935}
#resdet{text-align:center;color:#aaa;font-size:12px;min-height:16px}
ul{list-style:none;margin:0;padding:0}
#initlist li{padding:4px 6px;border-left:4px solid #888;margin-bottom:3px;background:#2a2721;border-radius:3px}
#initlist li.cur{background:#5a4a20}
#initlist li.down{opacity:.5;text-decoration:line-through}
#initlist small{color:#aaa}
#log li{font-size:12px;padding:3px 0;border-bottom:1px solid #333}
#log b.crit{color:#4caf50}#log b.fail{color:#e53935}
#log small{color:#888}
.empty{color:#888;font-style:italic}
#mcols{flex:1;display:flex;min-height:0;gap:10px;padding:10px}
#mcols>div{flex:1;min-width:0;display:flex;flex-direction:column}
#notes,#story{flex:1;resize:none;font-size:15px;line-height:1.4}
#lines{position:absolute;left:0;top:0;pointer-events:none;overflow:visible;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:var(--lw,3px)}
.drawing #wrap{cursor:crosshair;touch-action:none}
.drawing .token{pointer-events:none}
#drawleg{font-size:12px;color:#bbb}
.secret{padding:8px 10px;background:#4a1a1a;color:#fcc}
button:disabled{opacity:.4;cursor:default}
.card.open{grid-column:1/-1}
.act button{margin:0 2px 2px 0}
.hint{font-size:11px;color:#d9a441;margin:4px 0 2px}
[hidden]{display:none!important}
#netinfo{font-size:12px;color:#d9a441}
.player .gm,.player #initlist li button,.player #mapcard [data-amt],.player #mapcard [data-act=dmg],.player #mapcard [data-act=heal],.player #mapcard [data-act=del],.player #mapcard [data-act=close],.player #mapcard [data-act=coinadd],.player #mapcard [data-act=coinpay]{display:none!important}
#log button{padding:0 6px;font-size:11px;margin-left:4px}
#log li.off{opacity:.45;text-decoration:line-through}
#log li.wait{background:#5a4a20}
#lobby{position:fixed;inset:0;background:#000c;display:flex;align-items:center;justify-content:center;z-index:10}
#lobby div{background:#221f1a;padding:20px;border-radius:8px;display:flex;flex-direction:column;gap:8px;min-width:260px}
.sheet{grid-column:1/-1;border-top:1px solid #444;padding-top:8px;font-size:12px}
.sheet h3{font-size:12px;color:#d9a441;margin:10px 0 4px}
.stats{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:6px 0}
.stat{background:#1e1c18;border:1px solid #444;border-radius:6px;padding:4px;text-align:center}
.stat b{display:block;color:#d9a441}
.stat input[type=number]{width:52px;text-align:center}
.stat .m{font-size:18px;font-weight:bold}
.stat button{width:100%;margin-top:3px}
.stat label{display:flex;gap:2px;align-items:center;justify-content:center}
.skills{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:3px}
.skills div{display:flex;gap:4px}
.skills button{flex:1;text-align:left}
.ed{display:flex;gap:4px;align-items:center;flex-wrap:wrap;margin-bottom:4px}
.ed input{width:70px}.ed input.w{width:140px}
.best{display:none;flex-direction:column;align-items:stretch;gap:4px;max-height:40vh;overflow:auto}
.best.show{display:flex}
.best div{display:flex;flex-wrap:wrap;gap:4px;align-items:center}
.best b{width:70px;font-size:12px}
.best button{padding:3px 8px;font-size:12px}
.best button small{color:#aaa}
.note{font-size:11px;color:#bbb;font-style:italic;white-space:pre-wrap;margin-bottom:4px}
#whoinfo{font-size:12px;color:#aaa;margin-top:4px;min-height:15px}
</style>
</head>
<body>
<header>
  <h1>🐔 Стол ДнД</h1>
  <button data-tab="map" class="on gm">Карта</button>
  <button data-tab="heroes" class="gm">Участники</button>
  <button data-tab="master" class="gm">Мастер</button>
  <span class="sp"></span>
  <span id="warn"></span>
  <span id="netinfo"></span>
  <button id="openroom" class="gm" title="Дать игрокам подключиться">Открыть комнату</button>
  <button id="copylink" class="gm" hidden>Копировать ссылку</button>
  <button id="joinroom" class="gm" title="Подключиться к чужой комнате как игрок">Войти игроком</button>
  <button id="exp" class="gm" title="Сохранить весь стол в файл">Экспорт</button>
  <button id="imp" class="gm" title="Загрузить стол из файла">Импорт</button>
  <button id="reset" class="gm">Новый стол</button>
</header>
<main>
  <div id="content">
    <div class="tab show" id="t-map">
      <div class="toolbar">
        Локация <select id="mapsel"></select>
        <button id="mapadd" class="gm">+ Новая</button><button id="mapren" class="gm" title="Переименовать локацию">✎</button><button id="mapdel" class="gm" title="Удалить локацию">🗑</button>
        <label class="gm" title="Игроки не видят эту карту, её врагов и броски на ней"><input type="checkbox" id="maphide"> Скрыта от игроков</label>
        <span class="sp"></span>
        <span class="gm" title="Все герои с карты «из» переходят на карту «в», и она открывается. В скобках — сколько героев сейчас на карте">Перенести героев из <select id="hfrom"></select> в <select id="hto"></select> <button id="hgo">Перенести</button></span>
      </div>
      <div class="toolbar">
        <button id="mapload" class="gm">Загрузить карту</button>
        <button id="mapclear" class="gm">Убрать карту</button>
        <button id="mapmove" class="gm" title="Включи и тащи поле мышкой: картинка карты двигается по клеткам">✥ Двигать карту</button>
        <label class="gm"><input type="checkbox" id="gridon"> Сетка</label>
        <label class="gm">Клетка <input type="number" id="gridsz" min="10" max="300"> px</label>
        <label class="gm" title="Размер поля в клетках: ширина × высота">Поле <input type="number" id="cols" min="10" max="300"> × <input type="number" id="rows" min="10" max="300"></label>
        <button id="zout">−</button><span id="zoomv" title="Масштаб: колёсико мыши. Двигать поле: тащить за пустое место"></span><button id="zin">+</button>
        <button id="drawtog" title="Включи и рисуй линии на карте своим цветом. Фишки в это время не двигаются">✏ Рисовать</button><span id="mycol"></span>
        <button id="mylines" title="Стереть только свои линии на этой локации">Стереть мои</button>
        <button id="alllines" class="gm" title="Стереть все линии на этой локации">Стереть все линии</button>
        <span id="drawleg"></span>
        <span class="sp"></span>
        <button class="add gm" data-kind="hero">+ Герой</button>
        <button class="add gm" data-kind="normal">+ Враг</button>
        <button class="add gm" data-kind="npc" title="Персонаж, с которым говорят. Хиты и КД скрыты, пока не нажмёшь «В бой»">+ НПС</button>
        <label class="gm" title="Сними галочку, когда показываешь экран игрокам: скрытые фишки пропадут и у тебя"><input type="checkbox" id="seehid" checked> Видеть скрытых</label>
        <button class="besttog gm">📖 Бестиарий</button>
        <button class="cleardead gm" title="Убрать со стола врагов с 0 хитов">Убрать поверженных</button>
      </div>
      <div class="toolbar best"></div>
      <div id="mapbox">
        <div id="wrap"><div id="sizer"><div id="board"><div id="grid"></div><svg id="lines" width="1" height="1"></svg></div></div></div>
        <div id="mapcard" style="display:none"></div>
      </div>
    </div>
    <div class="tab" id="t-heroes">
      <div class="toolbar">
        <button class="add" data-kind="hero">+ Герой</button>
        <button class="add" data-kind="minion">+ Миньон</button>
        <button class="add" data-kind="npc">+ НПС</button>
        <button class="add" data-kind="normal">+ Обычный враг</button>
        <button class="add" data-kind="elite">+ Элита</button>
        <button class="add" data-kind="boss">+ Босс</button>
        <button id="heroimp" title="Добавить героя из файла (heroes/*.json). Герой с таким же именем обновится">Импорт героя</button>
        <button id="srest" title="Герои: восстановить способности «короткий отдых»">Короткий отдых</button>
        <button id="lrest" title="Герои: полные хиты и все способности">Долгий отдых</button>
        <button id="episode" title="Новая игра: герои с полными хитами и всеми способностями, монеты остаются">Новый эпизод</button>
        <button class="cleardead">Убрать поверженных</button>
        <button class="besttog">📖 Бестиарий</button>
        <span class="sp"></span><small>Клик по кружку — сменить картинку. «Лист» — статы, навыки, атаки, способности.</small>
      </div>
      <div class="toolbar best"></div>
      <div class="cards" id="cards"></div>
    </div>
    <div class="tab" id="t-master">
      <div class="secret">🤫 Секреты мастера. Не открывай эту вкладку, когда показываешь экран!</div>
      <div id="mcols">
        <div><h2>Заметки</h2><textarea id="notes" placeholder="Заметки, секреты, кто что сказал, что будет дальше..."></textarea></div>
        <div><h2>История</h2><textarea id="story" placeholder="Текст истории: сцены, развилки, что читать игрокам..."></textarea></div>
      </div>
    </div>
  </div>
  <aside>
    <section>
      <h2>Кубики</h2>
      <div class="dice">
        <button data-d="4">d4</button><button data-d="6">d6</button><button data-d="8">d8</button><button data-d="10">d10</button>
        <button data-d="12">d12</button><button data-d="20">d20</button><button data-d="100">d100</button>
      </div>
      <div class="row">
        Кол-во <input type="number" id="cnt" value="1" min="1" max="20">
        Бонус <input type="number" id="mod" value="0">
      </div>
      <div class="row">
        <button class="mode on" data-m="norm">Обычно</button>
        <button class="mode" data-m="adv">Преим.</button>
        <button class="mode" data-m="dis">Помеха</button>
        <label class="gm" title="Впиши сложность перед броском: стол скажет, успех или провал">Сл <input type="number" id="dc" min="1" style="width:52px"></label>
      </div>
      <div class="row gm">Кто кидает <select id="who" style="flex:1;min-width:0"></select></div>
      <div id="whoinfo" class="gm"></div>
      <div id="result">–</div>
      <div id="resdet"></div>
      <div id="coinbox"></div>
    </section>
    <section>
      <h2>Инициатива · раунд <span id="round">1</span></h2>
      <div class="row" style="margin:0 0 8px">
        <button id="initroll" class="gm">Бросить всем</button>
        <button id="initnext" class="gm">Следующий ▶</button>
        <button id="initclear" class="gm">Сброс</button>
      </div>
      <ul id="initlist"></ul>
    </section>
    <section>
      <h2>Журнал бросков</h2>
      <ul id="log"></ul>
    </section>
    <!-- Авторство SRD: требует лицензия CC BY 4.0, не убирать -->
    <p lang="en" style="font-size:10px;color:#888;margin:8px">This work includes material from the System Reference Document 5.2 ("SRD 5.2") by Wizards of the Coast LLC, available at <a href="https://www.dndbeyond.com/srd" target="_blank" rel="noopener" style="color:inherit">https://www.dndbeyond.com/srd</a>. The SRD 5.2 is licensed under the Creative Commons Attribution 4.0 International License, available at <a href="https://creativecommons.org/licenses/by/4.0/legalcode" target="_blank" rel="noopener" style="color:inherit">https://creativecommons.org/licenses/by/4.0/legalcode</a>.</p>
  </aside>
</main>
<div id="lobby" hidden></div>
<script>
const KINDS={hero:['Герой','#4caf50'],npc:['НПС','#4aa3ff'],minion:['Миньон','#9e9e9e'],normal:['Обычный','#e0c040'],elite:['Элита','#ff8c1a'],boss:['Босс','#e53935']};
const DEF={hero:[25,14],npc:[10,10],minion:[1,12],normal:[12,13],elite:[35,15],boss:[90,17]};
// НПС: пока ведущий не нажал «В бой», хиты и КД никто на столе не видит (только имя над фишкой)
const masked=u=>u.kind==='npc'&&!u.showStats;
let seeHidden=true; // ведущий видит скрытых; на показе экрана галочку можно снять
const KEY='dnd-stol-v1';
// Игрок открывает стол по ссылке ?room=КОД: свои данные не читает и не пишет
const ROOM=new URLSearchParams(location.search).get('room'),isPlayer=ROOM!==null;
let pendingRoll=false,lastEntry=null;
const $=s=>document.querySelector(s);
const IMG_RE=/^data:image\/[a-z+]+;base64,[A-Za-z0-9+/=]+$/;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const rnd=n=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n+1};
const num=(v,d=0)=>Number.isFinite(+v)?+v:d;
const initials=n=>(String(n).trim().split(/\s+/).map(w=>w[0]||'').join('').slice(0,2)||'?').toUpperCase();

// ---------- Правила: характеристики, навыки, производные числа ----------
const ST=[['str','Сил'],['dex','Лов'],['con','Тел'],['int','Инт'],['wis','Мдр'],['cha','Хар']],STK=ST.map(s=>s[0]);
const stName=k=>(ST.find(s=>s[0]===k)||['','?'])[1];
const SKILLS=[['Акробатика','dex'],['Анализ','int'],['Атлетика','str'],['Внимательность','wis'],['Выживание','wis'],['Выступление','cha'],['Запугивание','cha'],['История','int'],['Ловкость рук','dex'],['Магия','int'],['Медицина','wis'],['Обман','cha'],['Природа','int'],['Проницательность','wis'],['Религия','int'],['Скрытность','dex'],['Убеждение','cha'],['Уход за животными','wis']];
const SKN=SKILLS.map(s=>s[0]);
// Домашнее правило: игроки видят 6 навыков. Число группы — самое большое из входящих в неё.
// Данные героев и врагов по-прежнему хранятся по 18 навыкам (SKILLS).
const GROUPS=[['Скрытность',['Скрытность']],['Проворство',['Акробатика','Ловкость рук']],['Атлетика',['Атлетика']],
  ['Общение',['Убеждение','Обман','Запугивание','Выступление']],['Внимание',['Внимательность','Проницательность','Выживание','Уход за животными']],
  ['Знания',['Анализ','История','Магия','Природа','Религия','Медицина']]];
const members=g=>(GROUPS.find(x=>x[0]===g)||[0,[]])[1];
const grLv=(u,g)=>Math.max(0,...members(g).map(n=>u.sk[n]||0));
const grB=(u,g)=>Math.max(...members(g).map(n=>skB(u,n)));
const RESETS={turn:'каждый ход',short:'короткий отдых',short1:'кор. отдых +1, долгий все',long:'долгий отдых',episode:'раз в эпизод',recharge:'перезарядка d6',cd:'откат (раунды)'};
const ATYPES={atk:'бросок атаки',save:'спасбросок цели',auto:'всегда попадает',heal:'лечение'};
const sg=n=>(n>=0?'+':'')+n;
const md=s=>Math.floor((num(s,10)-10)/2);
const stm=(u,k)=>md(u.st[k]);
const pb=u=>2+Math.floor((u.lvl-1)/4);
const initB=u=>stm(u,'dex')+u.init;
const saveB=(u,k)=>stm(u,k)+(u.sv.includes(k)?pb(u):0);
const skB=(u,n)=>stm(u,(SKILLS.find(s=>s[0]===n)||[0,'str'])[1])+(u.sk[n]||0)*pb(u);
const atkHit=(u,a)=>stm(u,a.st)+(a.prof?pb(u):0)+a.plus;
const dcOf=(u,a)=>8+stm(u,a.st)+pb(u)+a.plus;
const atkLbl=(u,a)=>a.type==='save'?`Сл ${dcOf(u,a)} ${stName(a.sv)}`:a.type==='heal'?'лечит':a.type==='auto'?'авто':sg(atkHit(u,a));
const abOk=a=>a.reset==='cd'?a.cdLeft===0:a.used<a.max;
const abTxt=a=>a.reset==='cd'?(a.cdLeft?`ждать ${a.cdLeft}`:'готово'):`${a.max-a.used}/${a.max}`;
// Новые поля участника (старые сохранения получают значения по умолчанию)
function fill(u){return{
  lvl:Math.max(1,Math.min(20,Math.round(num(u.lvl,1)))),
  hitDie:[6,8,10,12].includes(num(u.hitDie))?num(u.hitDie):0,
  st:Object.fromEntries(STK.map(k=>[k,Math.max(1,Math.min(30,num(u.st&&u.st[k],10)))])),
  sv:Array.isArray(u.sv)?u.sv.filter(k=>STK.includes(k)):[],
  sk:Object.fromEntries(SKN.filter(n=>u.sk&&[1,2].includes(u.sk[n])).map(n=>[n,u.sk[n]])),
  atk:(Array.isArray(u.atk)?u.atk:[]).map(a=>({id:String(a.id||uid()),name:String(a.name||'Атака'),st:STK.includes(a.st)?a.st:'str',prof:a.prof!==false,dice:String(a.dice||'1d4'),extra:String(a.extra||''),plus:num(a.plus),useEx:!!a.useEx,dm:a.dm!==false,
    type:ATYPES[a.type]?a.type:'atk',sv:STK.includes(a.sv)?a.sv:'dex',half:!!a.half,cost:String(a.cost||'')})),
  wpn:String(u.wpn||''),
  critOn:Math.max(2,Math.min(20,num(u.critOn,20))),hpLvl:num(u.hpLvl),
  ab:(Array.isArray(u.ab)?u.ab:[]).map(a=>({id:String(a.id||uid()),name:String(a.name||'Способность'),max:Math.max(1,num(a.max,1)),used:Math.max(0,num(a.used)),reset:RESETS[a.reset]?a.reset:'long',n:Math.max(1,num(a.n,5)),cdLeft:Math.max(0,num(a.cdLeft)),
    use:!!a.use,shots:Math.max(1,Math.min(10,num(a.shots,1))),dice:String(a.dice||''),hit:num(a.hit),dmg:num(a.dmg),only:String(a.only||''),on:!!a.on})),
  coins:Math.max(0,Math.round(num(u.coins))),
  initAdv:!!u.initAdv,target:String(u.target||''),
  icon:[...String(u.icon||'')].slice(0,2).join(''),note:String(u.note||'').slice(0,2000),cr:String(u.cr||'').slice(0,5)}}
// Макс. хиты по кости хитов: 1-й уровень = максимум кости + Тел, дальше среднее (кость/2+1) + Тел
function derive(u){
  const full=u.hp>=u.maxHp;
  if(u.hitDie){const c=stm(u,'con');u.maxHp=Math.max(1,u.hitDie+c)+(u.lvl-1)*Math.max(1,u.hitDie/2+1+c)+u.hpLvl*u.lvl}
  if(full||u.hp>u.maxHp)u.hp=u.maxHp;
}
// Бросок формулы урона вида «1d6+3», «2d6», «1d8+1d6». Крит удваивает кости.
function rollDice(expr,crit){
  let tot=0;const parts=[],re=/([+-]?)\s*(?:(\d*)\s*[dкд]\s*(\d+)|(\d+))/gi;let m;
  while((m=re.exec(expr))){const s=m[1]==='-'?-1:1;
    if(m[3]){const d=Math.min(1000,num(m[3]));if(d<1)continue;const c=Math.min(100,num(m[2]||1,1)*(crit?2:1)),rs=[];for(let i=0;i<c;i++)rs.push(rnd(d));tot+=s*rs.reduce((a,b)=>a+b,0);parts.push(`${m[1]==='-'?'−':''}${c}d${d}[${rs.join(',')}]`)}
    else{tot+=s*num(m[4]);parts.push(m[1]+m[4])}}
  return{tot,txt:parts.join(' ')||'0'};
}

function blank(){return{map:null,mapW:1600,mapH:1000,cols:100,rows:70,grid:50,showGrid:true,zoom:1,mapX:0,mapY:0,sx:0,sy:0,maps:[{id:'m1',name:'Локация 1'}],mapId:'m1',units:[],cur:null,round:1,notes:'',story:'',lines:[],log:[],who:'',sel:''}}
function clampZoom(z){return Math.max(.1,Math.min(3,+z.toFixed(3)))}
function clampCells(v,d){return Math.max(10,Math.min(300,Math.round(num(v,d))))}
// Размер поля в пикселях; картинка карты лежит в левом верхнем углу и не обрезается
const boardW=()=>Math.max(S.cols*S.grid,S.map?S.mapX+S.mapW:0),boardH=()=>Math.max(S.rows*S.grid,S.map?S.mapY+S.mapH:0);
// Локации: поля открытой карты лежат прямо в S, остальные карты — в S.maps
const MAPF=['map','mapW','mapH','mapX','mapY','cols','rows','grid','showGrid','zoom','sx','sy','lines'];
const newMap=(name,grid=50)=>({id:uid(),name,map:null,mapW:1600,mapH:1000,mapX:0,mapY:0,cols:100,rows:70,grid,showGrid:true,zoom:1,sx:0,sy:0,lines:[]});
// Линии рисования: {id, by (id героя, '' = ведущий), col, pts:[[x,y]…]} в пикселях поля
const MAXPTS=200,MAXLINES=300;
function cleanPts(p){
  if(!Array.isArray(p)||p.length<2||p.length>MAXPTS)return null;
  const o=p.map(q=>Array.isArray(q)?[Math.round(num(q[0])),Math.round(num(q[1]))]:null);
  return o.some(q=>!q||q.some(v=>v<0||v>30000))?null:o;
}
const cleanLines=a=>(Array.isArray(a)?a:[]).slice(0,MAXLINES).map(l=>{
  const pts=l&&typeof l==='object'?cleanPts(l.pts):null;
  return pts&&/^#[0-9a-f]{6}$/i.test(l.col)?{id:String(l.id||uid()).slice(0,12),by:String(l.by||'').slice(0,12),col:l.col,pts}:null}).filter(Boolean);
const here=u=>u.onMap&&u.mapId===S.mapId,away=u=>u.onMap&&u.mapId!==S.mapId;
function cleanMap(s){
  s.map=typeof s.map==='string'&&IMG_RE.test(s.map)?s.map:null;
  s.mapW=num(s.mapW,1600);s.mapH=num(s.mapH,1000);s.mapX=Math.max(0,num(s.mapX));s.mapY=Math.max(0,num(s.mapY));
  s.grid=Math.max(10,num(s.grid,50));s.showGrid=s.showGrid!==false;s.zoom=clampZoom(num(s.zoom,1));
  s.cols=clampCells(s.cols,100);s.rows=clampCells(s.rows,70);s.sx=num(s.sx);s.sy=num(s.sy);s.lines=cleanLines(s.lines);
  return s;
}
// Проверка данных (защита от битого или чужого файла)
function clean(d){
  const s=Object.assign(blank(),d&&typeof d==='object'?d:{});
  cleanMap(s);s.round=num(s.round,1);
  s.maps=(Array.isArray(s.maps)?s.maps:[]).filter(m=>m&&typeof m==='object').map(m=>cleanMap({...newMap('Локация'),...m,id:String(m.id||uid()),name:String(m.name||'Локация').slice(0,40),hidden:!!m.hidden}));
  if(!s.maps.length)s.maps=[{...newMap('Локация 1'),id:'m1'}];
  if(!s.maps.some(m=>m.id===s.mapId))s.mapId=s.maps[0].id;
  s.notes=String(s.notes||'');s.story=String(s.story||'');s.who=String(s.who||'');s.sel=String(s.sel||'');
  s.log=Array.isArray(s.log)?s.log.slice(0,50):[];
  s.units=(Array.isArray(s.units)?s.units:[]).filter(u=>u&&typeof u==='object').map(normUnit);
  s.units.forEach(u=>{if(!s.maps.some(m=>m.id===u.mapId))u.mapId=s.mapId});
  return s;
}
function normUnit(u){
  const n={id:String(u.id||uid()),name:String(u.name||'?'),kind:KINDS[u.kind]?u.kind:'normal',player:String(u.player||''),
    hp:num(u.hp),maxHp:num(u.maxHp,1),ac:num(u.ac,10),init:num(u.init),initRoll:u.initRoll==null?null:num(u.initRoll),
    hidden:u.kind!=='hero'&&!!u.hidden,showStats:u.showStats==null?u.kind!=='npc':!!u.showStats,
    img:typeof u.img==='string'&&IMG_RE.test(u.img)?u.img:null,onMap:!!u.onMap,mapId:String(u.mapId||''),x:num(u.x),y:num(u.y),...fill(u)};
  derive(n);return n;
}
function load(){if(isPlayer)return blank();try{return clean(JSON.parse(localStorage.getItem(KEY)))}catch(e){return blank()}}
let S=load(),saveT;
function save(){if(isPlayer)return;clearTimeout(saveT);saveT=setTimeout(()=>{broadcast();try{localStorage.setItem(KEY,JSON.stringify(S));$('#warn').textContent=''}catch(e){$('#warn').textContent='⚠ Память браузера заполнена — сделай «Экспорт»'}},300)}
const byId=id=>S.units.find(u=>u.id===id);

function pickFile(accept,cb){const i=document.createElement('input');i.type='file';i.accept=accept;i.onchange=()=>i.files[0]&&cb(i.files[0]);i.click()}
// Картинка ужимается, чтобы влезть в память браузера
function readImg(file,max,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.85),c.width,c.height)};im.src=r.result};r.readAsDataURL(file)}

// ---------- Вкладки ----------
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('show',t.id==='t-'+b.dataset.tab));
  if(b.dataset.tab==='heroes')renderCards();
});

// ---------- Карта и фишки ----------
function applyZoom(){
  const z=S.zoom,w=boardW(),h=boardH(),b=$('#board');
  b.style.width=w+'px';b.style.height=h+'px';b.style.transform=`scale(${z})`;
  $('#sizer').style.width=w*z+'px';$('#sizer').style.height=h*z+'px';
  $('#zoomv').textContent=Math.round(z*100)+'%';
  $('#grid').style.setProperty('--ln',Math.max(1,1/z)+'px'); // при отдалении сетка не пропадает
  $('#lines').style.setProperty('--lw',Math.min(10,3/z)+'px'); // линия рисования всегда ~3 px на экране
  $('#lines').setAttribute('width',w);$('#lines').setAttribute('height',h);
}
// ---------- Рисование линий ----------
const PAL=['#ff5252','#40c4ff','#69f0ae','#ffd740','#e040fb','#ff9100','#18ffff','#b2ff59'],GMCOL='#ffffff';
const heroCol=id=>PAL[Math.max(0,S.units.filter(u=>u.kind==='hero').findIndex(u=>u.id===id))%PAL.length];
const myCol=()=>isPlayer?heroCol(me):GMCOL;
let drawOn=false;
function renderLines(){
  $('#lines').innerHTML=S.lines.map(l=>`<polyline points="${l.pts.map(p=>p.join(',')).join(' ')}" stroke="${l.col}"/>`).join('');
  $('#mycol').innerHTML=`<span style="color:${myCol()}" title="Твой цвет">●</span>`;
  $('#drawleg').innerHTML=`<span style="color:${GMCOL}">●</span> ведущий `+S.units.filter(u=>u.kind==='hero').map(u=>`<span style="color:${heroCol(u.id)}">●</span> ${esc(u.name.split(' ')[0])}`).join(' ');
}
function addLine(by,pts,m){
  if(m.lines.length>=MAXLINES)return false;
  m.lines.push({id:uid(),by,col:by?heroCol(by):GMCOL,pts});save();renderLines();return true;
}
function stroke(e){
  e.preventDefault();const w=$('#wrap'),W=boardW(),H=boardH();w.setPointerCapture(e.pointerId);
  const at=ev=>{const r=$('#board').getBoundingClientRect();return[Math.round(Math.max(0,Math.min(W,(ev.clientX-r.left)/S.zoom))),Math.round(Math.max(0,Math.min(H,(ev.clientY-r.top)/S.zoom)))]};
  const pts=[at(e)],pl=document.createElementNS('http://www.w3.org/2000/svg','polyline');
  pl.setAttribute('stroke',myCol());$('#lines').append(pl);dragging=true;
  const show=()=>pl.setAttribute('points',pts.map(p=>p.join(',')).join(' '));show();
  w.onpointermove=ev=>{const p=at(ev),l=pts[pts.length-1];if(pts.length<MAXPTS&&Math.hypot(p[0]-l[0],p[1]-l[1])*S.zoom>=4){pts.push(p);show()}};
  w.onpointerup=w.onpointercancel=()=>{
    w.onpointermove=w.onpointerup=w.onpointercancel=null;dragging=false;pl.remove();
    const held=waiting;waiting=null;
    if(pts.length<2)pts.push([pts[0][0]+1,pts[0][1]]); // клик = точка
    if(isPlayer){send({c:'draw',map:viewMap,pts});if(held)onState(held)}
    else if(!addLine('',pts,S))$('#warn').textContent='⚠ Слишком много линий — сотри часть';
  };
}
$('#wrap').addEventListener('pointerdown',e=>{if(drawOn&&e.button===0&&(!isPlayer||me))stroke(e)});
$('#drawtog').onclick=()=>{drawOn=!drawOn;$('#drawtog').classList.toggle('on',drawOn);document.body.classList.toggle('drawing',drawOn)};
$('#mylines').onclick=()=>{
  if(isPlayer){if(me)send({c:'erase',map:viewMap});return}
  S.lines=S.lines.filter(l=>l.by!=='');save();renderLines();
};
$('#seehid').onchange=e=>{seeHidden=e.target.checked;renderBoard()};
$('#alllines').onclick=()=>{if(S.lines.length&&confirm('Стереть все линии на этой локации?')){S.lines=[];save();renderLines()}};
function renderBoard(){
  const b=$('#board');
  applyZoom();
  b.style.backgroundImage=S.map?`url("${S.map}")`:'none';
  b.style.backgroundSize=`${S.mapW}px ${S.mapH}px`;
  b.style.backgroundPosition=`${S.mapX}px ${S.mapY}px`;
  $('#mapsel').innerHTML=opts(S.maps.map(m=>[m.id,m.name]),S.mapId);
  renderMove();
  $('#mapdel').disabled=S.maps.length<2;
  $('#maphide').checked=!!(S.maps.find(m=>m.id===S.mapId)||{}).hidden;
  const g=$('#grid');g.style.display=S.showGrid?'block':'none';g.style.backgroundSize=`${S.grid}px ${S.grid}px`;
  b.querySelectorAll('.token').forEach(t=>t.remove());
  S.units.filter(u=>here(u)&&(!u.hidden||seeHidden)).forEach(u=>{
    const t=document.createElement('div'),sz=S.grid*(u.kind==='boss'?2:1);
    t.className='token'+(u.id===S.cur?' cur':'')+(u.hp<=0?' down':'')+(u.hidden?' ghost':'');
    Object.assign(t.style,{left:u.x+'px',top:u.y+'px',width:sz+'px',height:sz+'px',borderColor:KINDS[u.kind][1],fontSize:sz*.38+'px',backgroundImage:u.img?`url("${u.img}")`:'none'});
    if(!u.img)t.append(u.icon||initials(u.name));
    const l=document.createElement('div'),npc=u.kind==='npc';l.className='lbl'+(npc?' up':'');
    l.textContent=npc?u.name:`${u.name}\n❤ ${u.hp}/${u.maxHp} · КД ${u.ac}`;t.append(l); // у НПС имя сверху, цифры снизу и только после «В бой»
    if(npc&&!masked(u)){const l2=document.createElement('div');l2.className='lbl';l2.textContent=`❤ ${u.hp}/${u.maxHp} · КД ${u.ac}`;t.append(l2)}
    if(!isPlayer&&u.kind!=='hero'){const e=document.createElement('span');e.className='eye';e.textContent=u.hidden?'👁':'🙈';e.title=u.hidden?'Показать игрокам':'Скрыть от игроков';
      e.onpointerdown=ev=>ev.stopPropagation();e.onclick=()=>{toggleHidden(u);save();renderAll(true)};t.append(e)}
    if(u.id===S.sel)t.classList.add('sel');
    const x=document.createElement('span');x.className='x';x.textContent='✕';x.title='Убрать со стола';
    x.onpointerdown=e=>e.stopPropagation();x.onclick=()=>{if(removeUnit(u)){save();renderAll(true)}};if(!isPlayer)t.append(x);
    const bar=document.createElement('div'),i=document.createElement('i');bar.className='bar';
    i.style.width=Math.max(0,Math.min(100,u.hp/u.maxHp*100||0))+'%';bar.append(i);if(!masked(u))t.append(bar);
    if(!isPlayer||u.id===me)drag(t,u);else t.style.cursor='default';b.append(t);
  });
  $('#gridsz').value=S.grid;$('#gridon').checked=S.showGrid;$('#cols').value=S.cols;$('#rows').value=S.rows;
  renderLines();
}
// Скрытого не видят игроки. Если бой уже идёт, появившийся сразу бросает инициативу
function toggleHidden(u){
  u.hidden=!u.hidden;
  if(!u.hidden&&S.cur&&here(u)&&u.initRoll==null)u.initRoll=(u.initAdv?Math.max(rnd(20),rnd(20)):rnd(20))+initB(u);
  logMsg(u.hidden?`🙈 ${u.name} скрыт от игроков`:`👁 ${u.name} появляется`);
}
function drag(t,u){
  t.onpointerdown=e=>{
    e.preventDefault();t.setPointerCapture(e.pointerId);t.style.cursor='grabbing';dragging=true;
    const sx=e.clientX,sy=e.clientY,ox=u.x,oy=u.y;
    t.onpointermove=ev=>{u.x=ox+(ev.clientX-sx)/S.zoom;u.y=oy+(ev.clientY-sy)/S.zoom;t.style.left=u.x+'px';t.style.top=u.y+'px'};
    t.onpointerup=ev=>{
      t.onpointermove=t.onpointerup=null;dragging=false;
      const held=waiting;waiting=null;
      if(Math.hypot(ev.clientX-sx,ev.clientY-sy)<5){u.x=ox;u.y=oy;if(isPlayer){if(held)onState(held);return}S.sel=u.id;save();renderAll(true);return}
      const g=S.grid;if(S.showGrid){u.x=Math.round(u.x/g)*g;u.y=Math.round(u.y/g)*g}
      u.x=Math.max(0,Math.min(boardW()-g,u.x));u.y=Math.max(0,Math.min(boardH()-g,u.y));
      if(isPlayer){send({c:'move',x:u.x,y:u.y});renderBoard();return}
      save();renderBoard();
    };
  };
}
// Ставит фишку в свободную клетку рядом с видимым углом карты (по умолчанию открытой)
function place(u,id=S.mapId){
  const w=$('#wrap'),m=id===S.mapId?{grid:S.grid,zoom:S.zoom,sx:w.scrollLeft,sy:w.scrollTop}:S.maps.find(x=>x.id===id),g=m.grid;
  u.mapId=id;
  const x0=Math.floor(m.sx/m.zoom/g)*g+g,y0=Math.floor(m.sy/m.zoom/g)*g+g;
  const sz=v=>g*(v.kind==='boss'?2:1),s=sz(u);
  for(let i=0;i<200;i++){const x=x0+(i%5)*2*g,y=y0+Math.floor(i/5)*2*g;
    if(!S.units.some(o=>o.onMap&&o.mapId===id&&o!==u&&x<o.x+sz(o)&&o.x<x+s&&y<o.y+sz(o)&&o.y<y+s)){u.x=x;u.y=y;return}}
  u.x=x0;u.y=y0;
}
$('#mapload').onclick=()=>pickFile('image/*',f=>readImg(f,2400,(src,w,h)=>{S.map=src;S.mapW=w;S.mapH=h;save();renderBoard()}));
$('#mapclear').onclick=()=>{S.map=null;S.mapW=1600;S.mapH=1000;S.mapX=S.mapY=0;save();renderBoard()};
let moveMap=false;
// Перенос героев: откуда и куда — разные локации, поэтому «в» не содержит выбранную «из»
let hFrom='',hTo='';
const heroesOn=id=>S.units.filter(u=>u.kind==='hero'&&u.onMap&&u.mapId===id);
function renderMove(){
  if(!S.maps.some(m=>m.id===hFrom))hFrom=S.mapId;
  const to=S.maps.filter(m=>m.id!==hFrom);
  if(!to.some(m=>m.id===hTo))hTo=to.length?to[0].id:'';
  $('#hfrom').innerHTML=opts(S.maps.map(m=>[m.id,`${m.name} (${heroesOn(m.id).length})`]),hFrom);
  $('#hto').innerHTML=opts(to.map(m=>[m.id,m.name]),hTo);
  $('#hgo').disabled=!hTo||!heroesOn(hFrom).length;
}
$('#hfrom').onchange=e=>{hFrom=e.target.value;renderMove()};
$('#hto').onchange=e=>{hTo=e.target.value};
$('#hgo').onclick=()=>{
  if(!hTo||hFrom===hTo)return;
  const heroes=heroesOn(hFrom),id=hTo;
  stashMap();heroes.forEach(u=>place(u,id));openMap(id);
};
// Две локации с одним названием не бывает — иначе не понять, откуда переносишь
const nameTaken=(n,self)=>S.maps.some(m=>m!==self&&m.name.toLowerCase()===n.toLowerCase());
$('#mapmove').onclick=e=>{moveMap=!moveMap;e.target.classList.toggle('on',moveMap)};
function stashMap(){
  const w=$('#wrap'),m=S.maps.find(x=>x.id===S.mapId);S.sx=w.scrollLeft;S.sy=w.scrollTop;
  MAPF.forEach(k=>m[k]=S[k]);
}
function openMap(id){
  const m=S.maps.find(x=>x.id===id);S.mapId=id;hFrom=hTo='';MAPF.forEach(k=>S[k]=m[k]);S.sel='';
  S.units.forEach(u=>{const t=byId(u.target);if(t&&away(t))u.target=''});
  save();renderAll(true);
  const w=$('#wrap');w.scrollLeft=S.sx;w.scrollTop=S.sy;
}
$('#mapsel').onchange=e=>{if(isPlayer){viewMap=e.target.value;return showMap()}stashMap();openMap(e.target.value)};
$('#maphide').onchange=e=>{S.maps.find(m=>m.id===S.mapId).hidden=e.target.checked;save()};
$('#mapadd').onclick=()=>{
  let n=S.maps.length+1;while(nameTaken(`Локация ${n}`))n++;
  const name=(prompt('Название локации',`Локация ${n}`)||'').trim().slice(0,40);if(!name)return;
  if(nameTaken(name))return alert(`Локация «${name}» уже есть`);
  stashMap();const m=newMap(name,S.grid);S.maps.push(m);openMap(m.id);
};
$('#mapren').onclick=()=>{
  const m=S.maps.find(x=>x.id===S.mapId),name=(prompt('Новое название',m.name)||'').trim().slice(0,40);
  if(!name)return;
  if(nameTaken(name,m))return alert(`Локация «${name}» уже есть`);
  m.name=name;save();renderAll(true);
};
$('#mapdel').onclick=()=>{
  if(S.maps.length<2)return;
  const m=S.maps.find(x=>x.id===S.mapId);
  if(!confirm(`Удалить локацию «${m.name}»? Картинка пропадёт. Фишки с неё снимутся, но останутся в «Участниках».`))return;
  S.maps=S.maps.filter(x=>x!==m);
  S.units.forEach(u=>{if(u.mapId===m.id){u.onMap=false;u.mapId=S.maps[0].id}});
  openMap(S.maps[0].id);
};

$('#gridon').onchange=e=>{S.showGrid=e.target.checked;save();renderBoard()};
$('#gridsz').onchange=e=>{S.grid=Math.max(10,Math.min(300,num(e.target.value,50)));save();renderBoard()};
['cols','rows'].forEach(k=>$('#'+k).onchange=e=>{
  S[k]=clampCells(e.target.value,S[k]);
  // фишки за новым краем возвращаются на поле
  S.units.filter(here).forEach(u=>{u.x=Math.max(0,Math.min(boardW()-S.grid,u.x));u.y=Math.max(0,Math.min(boardH()-S.grid,u.y))});
  save();renderBoard();
});
// Масштаб так, чтобы точка (mx,my) окна поля осталась на месте
function zoomAt(z,mx,my){
  const w=$('#wrap'),bx=(w.scrollLeft+mx)/S.zoom,by=(w.scrollTop+my)/S.zoom;
  S.zoom=clampZoom(z);if(isPlayer)pzoom[S.mapId]=S.zoom;applyZoom();
  w.scrollLeft=bx*S.zoom-mx;w.scrollTop=by*S.zoom-my;
  save();
}
const zoomCenter=k=>{const w=$('#wrap');zoomAt(S.zoom*k,w.clientWidth/2,w.clientHeight/2)};
$('#zin').onclick=()=>zoomCenter(1.2);
$('#zout').onclick=()=>zoomCenter(1/1.2);
$('#wrap').addEventListener('wheel',e=>{
  e.preventDefault();
  const r=$('#wrap').getBoundingClientRect(),dy=e.deltaY*(e.deltaMode===1?33:1);
  zoomAt(S.zoom*Math.exp(-dy*.0015),e.clientX-r.left,e.clientY-r.top);
},{passive:false});
// Поле двигается, если тащить за пустое место
$('#wrap').addEventListener('pointerdown',e=>{
  const w=$('#wrap');
  if(drawOn||e.target===w||e.target.closest('.token')||e.button>1||e.pointerType==='touch')return;
  e.preventDefault();if(document.activeElement)document.activeElement.blur();
  w.setPointerCapture(e.pointerId);
  const sx=e.clientX,sy=e.clientY,ox=w.scrollLeft,oy=w.scrollTop,mx=S.mapX,my=S.mapY,pic=moveMap&&S.map&&e.button===0;
  // картинка прыгает по клеткам и не выходит за левый и верхний край поля
  const snap=(start,d,max)=>Math.max(0,Math.min(max,Math.round((start+d/S.zoom)/S.grid)*S.grid));
  w.onpointermove=ev=>{
    if(!pic){w.scrollLeft=ox-(ev.clientX-sx);w.scrollTop=oy-(ev.clientY-sy);return}
    S.mapX=snap(mx,ev.clientX-sx,(S.cols-1)*S.grid);S.mapY=snap(my,ev.clientY-sy,(S.rows-1)*S.grid);
    $('#board').style.backgroundPosition=`${S.mapX}px ${S.mapY}px`;applyZoom();
  };
  w.onpointerup=w.onpointercancel=()=>{w.onpointermove=w.onpointerup=w.onpointercancel=null;if(pic){save();renderBoard()}};
});

// ---------- Участники ----------
function addUnit(kind){
  const [hp,ac]=DEF[kind];
  const u={id:uid(),name:kind==='hero'?'Новый герой':KINDS[kind][0],kind,player:'',hp,maxHp:hp,ac,init:0,initRoll:null,img:null,onMap:true,x:0,y:0,hidden:false,showStats:kind!=='npc',
    ...fill(kind==='hero'?{lvl:3}:{atk:[{name:'Удар',st:'str',dice:'1d6'}]})};
  place(u);S.units.push(u);save();renderAll(true);
}
document.querySelectorAll('.add').forEach(b=>b.onclick=()=>addUnit(b.dataset.kind));
function nextName(n){const m=n.match(/^(.*?)(\d+)$/);let base=m?m[1].trimEnd():n,i=m?+m[2]:1,c;do{c=`${base} ${++i}`}while(S.units.some(u=>u.name===c));return c}
const openS=new Set(); // у кого раскрыт лист
const opts=(list,cur)=>list.map(([v,t])=>`<option value="${esc(v)}"${String(v)===String(cur)?' selected':''}>${esc(t)}</option>`).join('');
const spend=b=>{if(b.reset==='cd')b.cdLeft=b.n;else b.used++};
const unspend=b=>{if(b.reset==='cd')b.cdLeft=0;else b.used=Math.max(0,b.used-1)};
const costOf=(u,a)=>a.cost?u.ab.find(b=>b.name===a.cost):null;
function removeUnit(u){
  if(u.kind==='hero'&&!confirm(`Удалить героя «${u.name}»?`))return false;
  if(S.cur===u.id){const o=order(),p=o.slice(0,o.indexOf(u)).filter(x=>x.hp>0||x.kind==='hero').pop();S.cur=p?p.id:null}
  if(S.sel===u.id)S.sel='';
  S.units=S.units.filter(x=>x!==u);return true;
}
// Блок боя: цель → оружие → способности → «Атаковать»
function fightHtml(u){
  if(!u.atk.length)return '';
  const others=[u,...S.units.filter(o=>o!==u&&!away(o))],w=u.atk.find(a=>a.id===u.wpn)||u.atk[0],c=costOf(u,w);
  const combat=u.ab.filter(b=>b.use&&(!b.only||b.only===w.name));
  return `<div class="f">Цель <select data-k="target" style="flex:1;min-width:0"><option value="">— не выбрана —</option>${others.map(o=>`<option value="${esc(o.id)}"${o.id===u.target?' selected':''}>${o===u?'сам(а) ':''}${esc(o.name)}${masked(o)?'':` (КД ${o.ac}, ❤ ${o.hp}/${o.maxHp})`}</option>`).join('')}</select></div>
    <div class="f act">${u.atk.map(a=>{const k=costOf(u,a);return `<button data-act="wpn" data-aid="${esc(a.id)}" class="${a===w?'on':''}">${a.type==='heal'?'✚':'⚔'} ${esc(a.name)} ${atkLbl(u,a)} · ${esc(a.dice)}${a.dm?sg(stm(u,a.st)):''}${k?` <small>(${abTxt(k)})</small>`:''}</button>`}).join('')}</div>
    <div class="f">${w.extra?`<label><input type="checkbox" data-atk="${esc(w.id)}" data-f="useEx"${w.useEx?' checked':''}>+${esc(w.extra)}</label>`:''}
      ${combat.map(b=>`<label title="${esc(RESETS[b.reset])}"><input type="checkbox" data-abon="${esc(b.id)}"${b.on&&abOk(b)?' checked':''}${abOk(b)?'':' disabled'}> ${esc(b.name)} <small>${abTxt(b)}</small></label>`).join('')}</div>
    <div class="f"><button class="go" data-act="atk" data-aid="${esc(w.id)}"${c&&!abOk(c)?' disabled':''}>⚔ Атаковать</button>${c&&!abOk(c)?' нет зарядов':''}</div>`;
}
function cardHtml(u,compact){
  const auto=u.hitDie>0,open=!compact&&openS.has(u.id);
  const acts=u.ab.filter(b=>!b.use);
  return `
  <div class="card${open?' open':''}" style="border-left-color:${KINDS[u.kind][1]}" data-id="${esc(u.id)}">
    <div class="pic" data-act="pic" title="Сменить картинку" style="${u.img?`background-image:url(&quot;${u.img}&quot;)`:''}">${u.img?'':esc(u.icon||initials(u.name))}</div>
    <div>
      <div class="f"><input data-k="name" value="${esc(u.name)}" style="flex:1;min-width:0">
        <select data-k="kind">${opts(Object.entries(KINDS).map(([k,v])=>[k,v[0]]),u.kind)}</select></div>
      ${u.kind==='hero'?`<div class="f">Игрок <input data-k="player" value="${esc(u.player)}" style="flex:1;min-width:0"></div>`:''}
      <div class="f">Хиты <input class="n" type="number" data-k="hp" value="${u.hp}"> / <input class="n" type="number" data-k="maxHp" value="${u.maxHp}"${auto?' readonly title="Считается сам: кость хитов, Тел и уровень (лист)"':''}>
        КД <input class="n" type="number" data-k="ac" value="${u.ac}"></div>
      <div class="f">Иниц. <b>${sg(initB(u))}</b>${u.initAdv?' (преим.)':''} · ${u.cr?`ПО ${esc(u.cr)}`:`Ур. ${u.lvl}`} · Мастерство ${sg(pb(u))}</div>
      ${u.kind==='hero'?`<div class="f">🪙 Монеты <input class="n" type="number" min="0" data-k="coins" value="${u.coins}"><button data-act="coinadd">+1</button><button data-act="coinpay"${u.coins?'':' disabled'}>Заплатить 1</button></div>`:''}
      ${u.note?`<div class="note">${esc(u.note)}</div>`:''}
      ${u.kind==='hero'?'':`<div class="f"><button data-act="hide" title="Скрытого не видят игроки: он появится, когда нажмёшь">${u.hidden?'👁 Показать игрокам':'🙈 Скрыть от игроков'}</button>${u.kind==='npc'?`<button data-act="stats" title="Хиты и КД появятся над фишкой у всех">${u.showStats?'🙈 Спрятать хиты и КД':'⚔ В бой: показать хиты и КД'}</button>`:''}${u.hidden?' <small>скрыт</small>':''}</div>`}
      ${S.maps.length>1?`<div class="f">Локация <select data-k="mapId">${opts(S.maps.map(m=>[m.id,m.name]),u.mapId)}</select>${u.onMap?'':' (не на карте)'}</div>`:''}
      <div class="f"><input class="n" type="number" data-amt value="5"><button data-act="dmg">Урон</button><button data-act="heal">Лечить</button></div>
      ${fightHtml(u)}
      ${acts.length?`<div class="f act">${acts.map(a=>`<button data-act="ab" data-aid="${esc(a.id)}"${abOk(a)?'':' disabled'} title="${esc(RESETS[a.reset])}">✦ ${esc(a.name)} <small>${abTxt(a)}</small></button>`).join('')}</div>`:''}
      ${compact?`<div class="hint">Спасаешься (ловушка, яд, на тебя напали):</div>
      <div class="f act">${ST.map(([k,n])=>`<button data-act="sav" data-s="${k}">${n} ${sg(saveB(u,k))}</button>`).join('')}</div>
      <div class="hint">Делаешь сам:</div>
      <div class="f act">${GROUPS.map(([g,m])=>`<button data-act="skill" data-s="${esc(g)}" title="${esc(m.join(', '))}">${esc(g)} ${sg(grB(u,g))}</button>`).join('')}</div>
      <div class="f"><button data-act="close">Закрыть</button><button data-act="del">✕ Удалить</button></div>`
      :`<div class="f"><button data-act="sheet">${open?'Скрыть лист':'Лист ▾'}</button><button data-act="map">${here(u)?'Убрать с карты':'На карту'}</button><button data-act="dup">Копия</button><button data-act="file" title="Сохранить этого участника в файл (потом «Импорт героя»)">В файл</button><button data-act="del">Удалить</button></div>`}
    </div>
    ${open?sheetHtml(u):''}
  </div>`;
}
function sheetHtml(u){
  const i=a=>`data-aid="${esc(a.id)}"`,A=a=>`data-atk="${esc(a.id)}"`,B=a=>`data-ab="${esc(a.id)}"`;
  return `<div class="sheet">
    <div class="f">Уровень <input class="n" type="number" min="1" max="20" data-k="lvl" value="${u.lvl}"> (бонус мастерства ${sg(pb(u))})
      · Кость хитов <select data-k="hitDie">${opts([[0,'хиты вручную'],[6,'d6'],[8,'d8'],[10,'d10'],[12,'d12']],u.hitDie)}</select>
      ${u.hitDie?`· Доп. хиты за уровень <input class="n" type="number" data-k="hpLvl" value="${u.hpLvl}" title="Дварф +1, черта «Крепкий» +2">`:''}
      · Крит от <input class="n" type="number" min="2" max="20" data-k="critOn" value="${u.critOn}" title="Чемпион: 19"></div>
    <div class="f">Значок <input data-k="icon" value="${esc(u.icon)}" style="width:44px" title="Эмодзи на фишке, если нет картинки">
      Заметка <textarea data-k="note" rows="2" style="flex:1;min-width:200px" placeholder="Особенности, мультиатака, тактика...">${esc(u.note)}</textarea></div>
    <div class="f">Доп. к инициативе <input class="n" type="number" data-k="init" value="${u.init}">
      <label><input type="checkbox" data-k="initAdv"${u.initAdv?' checked':''}> преимущество на инициативу</label></div>
    <div class="stats">${ST.map(([k,n])=>`<div class="stat"><b>${n}</b><input type="number" min="1" max="30" data-st="${k}" value="${u.st[k]}">
      <div class="m">${sg(stm(u,k))}</div><button data-act="chk" data-s="${k}">Проверка</button>
      <label title="Владение спасброском"><input type="checkbox" data-sv="${k}"${u.sv.includes(k)?' checked':''}><button data-act="sav" data-s="${k}">Спас ${sg(saveB(u,k))}</button></label></div>`).join('')}</div>
    <h3>Навыки: — нет, ★ владение, ★★ экспертиза. Клик по навыку = бросок</h3>
    <div class="skills">${GROUPS.map(([g,m])=>`<div title="${esc(m.join(', '))}"><select data-sk="${esc(g)}">${opts([[0,'—'],[1,'★'],[2,'★★']],grLv(u,g))}</select><button data-act="skill" data-s="${esc(g)}">${esc(g)} <b>${sg(grB(u,g))}</b></button></div>`).join('')}</div>
    <h3>Атаки: попадание = характеристика + мастерство (если владеет); урон = кость + характеристика</h3>
    ${u.atk.map(a=>`<div class="ed"><input class="w" ${A(a)} data-f="name" value="${esc(a.name)}" placeholder="Название">
      <select ${A(a)} data-f="st">${opts(ST,a.st)}</select>
      <label><input type="checkbox" ${A(a)} data-f="prof"${a.prof?' checked':''}> владение</label>
      Урон <input ${A(a)} data-f="dice" value="${esc(a.dice)}" placeholder="1d6">
      <label title="Снять для заговоров вроде «Огненного снаряда» и для готовых врагов"><input type="checkbox" ${A(a)} data-f="dm"${a.dm?' checked':''}> +мод. к урону</label>
      тратит <select ${A(a)} data-f="cost">${opts([['','—'],...u.ab.filter(b=>!b.use).map(b=>[b.name,b.name])],a.cost)}</select>
      Доп. урон <input ${A(a)} data-f="extra" value="${esc(a.extra)}" placeholder="2d6">
      <select ${A(a)} data-f="type">${opts(Object.entries(ATYPES),a.type)}</select>
      ${a.type==='save'?`спас <select ${A(a)} data-f="sv">${opts(ST,a.sv)}</select> <label><input type="checkbox" ${A(a)} data-f="half"${a.half?' checked':''}> успех = половина</label>`:''}
      <span title="Бросок атаки: к попаданию. Спасбросок: к Сл. Лечение и «всегда попадает»: к результату">Доп. бонус</span> <input class="n" type="number" ${A(a)} data-f="plus" value="${a.plus}">
      <button data-act="delatk" ${i(a)}>✕</button></div>`).join('')}
    <button data-act="addatk">+ Атака</button>
    <h3>Способности и заряды (откат тикает по кнопке «Следующий ▶» в инициативе)</h3>
    ${u.ab.map(a=>`<div class="ed"><input class="w" ${B(a)} data-f="name" value="${esc(a.name)}">
      ${a.reset==='cd'?'':`Зарядов <input class="n" type="number" min="1" ${B(a)} data-f="max" value="${a.max}">`}
      <select ${B(a)} data-f="reset">${opts(Object.entries(RESETS),a.reset)}</select>
      ${a.reset==='recharge'?`на <input class="n" type="number" min="2" max="6" ${B(a)} data-f="n" value="${a.n}">–6`:a.reset==='cd'?`снова через <input class="n" type="number" min="1" ${B(a)} data-f="n" value="${a.n}"> раунд(а)`:''}
      <label title="Появится галочкой рядом с кнопкой «Атаковать»"><input type="checkbox" ${B(a)} data-f="use"${a.use?' checked':''}> к атаке</label>
      ${a.use?`атак <input class="n" type="number" min="1" max="10" ${B(a)} data-f="shots" value="${a.shots}">
      доп. кости (1 раз) <input ${B(a)} data-f="dice" value="${esc(a.dice)}" placeholder="2d6">
      к попаданию <input class="n" type="number" ${B(a)} data-f="hit" value="${a.hit}">
      к урону <input class="n" type="number" ${B(a)} data-f="dmg" value="${a.dmg}">
      только <select ${B(a)} data-f="only">${opts([['','любое оружие'],...u.atk.map(w=>[w.name,w.name])],a.only)}</select>`:''}
      <button data-act="abreset" ${i(a)} title="Восстановить вручную">↺</button><button data-act="delab" ${i(a)}>✕</button></div>`).join('')}
    <button data-act="addab">+ Способность</button>
  </div>`;
}
// Ключ элемента, чтобы вернуть фокус после перерисовки
function focusKey(a){
  const c=a.closest('.card'),box=a.closest('#cards,#mapcard'),at=Object.keys(a.dataset).map(x=>`[data-${x}="${CSS.escape(a.dataset[x])}"]`).join('');
  return c&&box&&at?`#${box.id} .card[data-id="${CSS.escape(c.dataset.id)}"] ${a.tagName.toLowerCase()}${at}`:null;
}
function renderCards(){
  if(isPlayer)return playerCards();
  const ae=document.activeElement,fk=ae&&ae.closest&&ae.closest('#cards,#mapcard')?focusKey(ae):null;
  const sel=byId(S.sel),mc=$('#mapcard');mc.innerHTML=sel?cardHtml(sel,true):'';mc.style.display=sel?'':'none';
  const list=[...S.units].sort((a,b)=>(a.kind==='hero'?0:1)-(b.kind==='hero'?0:1));
  $('#cards').innerHTML=list.map(u=>cardHtml(u)).join('')||'<p class="empty">Пока никого. Добавь героев и врагов кнопками сверху.</p>';
  const el=fk&&document.querySelector(fk);if(el)el.focus();
}
const onCardChange=e=>{
  const el=e.target,D=el.dataset,c=el.closest('.card');if(!c)return;
  if(isPlayer)return playerChange(el);
  const u=byId(c.dataset.id),v=el.type==='checkbox'?el.checked:el.value;
  if(D.k==='mapId'){u.onMap=true;place(u,v);if(v!==S.mapId&&S.sel===u.id)S.sel=''}
  else if(D.k){if(D.k==='kind'){u.showStats=v!=='npc';if(v==='hero')u.hidden=false}
    u[D.k]=['hp','maxHp','ac','init','lvl','hitDie','hpLvl','critOn','coins'].includes(D.k)?num(v):v;u.lvl=Math.max(1,Math.min(20,Math.round(u.lvl)));u.critOn=Math.max(2,Math.min(20,u.critOn));u.coins=Math.max(0,Math.round(u.coins));if(D.k==='icon')u.icon=[...u.icon].slice(0,2).join('')}
  else if(D.st)u.st[D.st]=Math.max(1,Math.min(30,num(v,10)));
  else if(D.sv){u.sv=u.sv.filter(x=>x!==D.sv);if(v)u.sv.push(D.sv)}
  else if(D.sk)members(D.sk).forEach(n=>u.sk[n]=num(v));
  else if(D.abon){const a=u.ab.find(x=>x.id===D.abon);if(a)a.on=v}
  else if(D.atk){const a=u.atk.find(x=>x.id===D.atk);if(a)a[D.f]=D.f==='plus'?num(v):v}
  else if(D.ab){const a=u.ab.find(x=>x.id===D.ab);if(!a)return;
    if(D.f==='reset'){a.reset=v;a.used=0;a.cdLeft=0}else a[D.f]=['max','n','shots'].includes(D.f)?Math.max(1,Math.min(D.f==='shots'?10:99,num(v,1))):['hit','dmg'].includes(D.f)?num(v):v}
  else return;
  derive(u);save();
  setTimeout(()=>renderAll(true)); // после того как фокус ушёл на следующее поле
};
const onCardClick=e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  if(isPlayer)return playerClick(b);
  const a=b.dataset.act,c=b.closest('.card'),u=byId(c.dataset.id),id=b.dataset.aid,s=b.dataset.s;
  if(a==='pic')return pickFile('image/*',f=>readImg(f,256,src=>{u.img=src;save();renderAll(true)}));
  if(a==='dmg'||a==='heal'){const n=num(c.querySelector('[data-amt]').value);u.hp=a==='dmg'?Math.max(0,u.hp-n):Math.min(u.maxHp,u.hp+n)}
  if(a==='map'){if(here(u))u.onMap=false;else{u.onMap=true;place(u)}}
  if(a==='hide')toggleHidden(u);
  if(a==='stats')u.showStats=!u.showStats;
  if(a==='dup'){const n={...JSON.parse(JSON.stringify(u)),id:uid(),name:nextName(u.name),initRoll:null};place(n);S.units.push(n)}
  if(a==='del'&&!removeUnit(u))return;
  if(a==='close')S.sel='';
  if(a==='wpn')u.wpn=id;
  if(a==='file'){const{id:_i,initRoll:_r,onMap:_m,mapId:_k,x:_x,y:_y,target:_t,...h}=u;download(h,`${u.name}.json`)}
  if(a==='sheet'){openS.has(u.id)?openS.delete(u.id):openS.add(u.id)}
  if(a==='coinadd'){u.coins++;logMsg(`🪙 ${u.name} получает монету (всего ${u.coins})`)}
  if(a==='coinpay'&&u.coins){u.coins--;logMsg(`🪙 ${u.name} платит монету (осталось ${u.coins})`)}
  if(a==='atk'){const at=u.atk.find(x=>x.id===id);if(at)tracked(u.id,false,()=>attack(u,at))}
  if(a==='ab'){const ab=u.ab.find(x=>x.id===id);if(ab&&abOk(ab))tracked(u.id,false,()=>{spend(ab);logMsg(`${u.name}: «${ab.name}» (${abTxt(ab)})`)})}
  if(a==='chk')tracked(u.id,false,()=>check(u,`Проверка ${stName(s)}`,stm(u,s)));
  if(a==='sav')tracked(u.id,false,()=>check(u,`Спасбросок ${stName(s)}`,saveB(u,s)));
  if(a==='skill')tracked(u.id,false,()=>check(u,s,grB(u,s)));
  if(a==='addatk')u.atk.push(fill({atk:[{}]}).atk[0]);
  if(a==='delatk')u.atk=u.atk.filter(x=>x.id!==id);
  if(a==='addab')u.ab.push(fill({ab:[{}]}).ab[0]);
  if(a==='delab')u.ab=u.ab.filter(x=>x.id!==id);
  if(a==='abreset'){const ab=u.ab.find(x=>x.id===id);if(ab){ab.used=0;ab.cdLeft=0}}
  save();renderAll(true);
};
['#cards','#mapcard'].forEach(s=>{$(s).addEventListener('change',onCardChange);$(s).addEventListener('click',onCardClick)});
// Проверка / спасбросок / навык: d20 + бонус, режим преим./помеха берётся из панели кубиков
const takeDc=()=>{const d=Math.round(num($('#dc').value));$('#dc').value='';return d>0?d:0};
const verdict=(t,dc)=>dc?` · ${t>=dc?'УСПЕХ':'ПРОВАЛ'} (Сл ${dc})`:'';
function check(u,label,bonus){
  const pid=u.id,dc=takeDc(),m=mode;
  const run=()=>{const h=byId(pid);if(!h)return;setMode(m);
    const x=d20(),t=x.r+bonus,cls=dc?(t>=dc?'crit':'fail'):x.r===20?'crit':x.r===1?'fail':'';
    show(h.name,`${label} ${sg(bonus)}`,`${x.txt} ${sg(bonus)}${x.tag}${verdict(t,dc)}`,t,cls)};
  run();setLast(pid,[''],run);
}
// Бросок урона (или лечения) атаки: кости + мод. характеристики + доп. кости
function dmgRoll(u,a,crit){
  const dm=a.dm?stm(u,a.st):0,D=rollDice(a.dice,crit);let v=D.tot+dm,t=D.txt+(dm?' '+sg(dm):'');
  if(a.useEx&&a.extra){const E=rollDice(a.extra,crit);v+=E.tot;t+=` + ${E.txt}`}
  if(a.type==='heal'||a.type==='auto'){v+=a.plus;if(a.plus)t+=' '+sg(a.plus)}
  return{v:Math.max(0,v),t};
}
// ---------- Атака: оружие + отмеченные способности ----------
// Кости хранятся в act.shots, поэтому один бросок можно перекинуть и пересчитать всё действие
function newShot(act){
  const u=byId(act.uid),a=act.a;
  if(a.type==='atk'){setMode(act.mode);const x=d20(),crit=x.r>=u.critOn;return{x,crit,R:dmgRoll(u,a,crit)}}
  if(a.type==='save')return{r:rnd(20),R:dmgRoll(u,a,false)};
  return{R:dmgRoll(u,a,false)};
}
function resolve(act){
  const u=byId(act.uid),a=act.a,t=byId(act.tid),n=act.shots.length;if(!u)return;
  const lines=[];let total=0,any=false,extraUsed=false,cls='';
  act.shots.forEach((s,i)=>{
    let hit=true,half=false,pre='';const crit=!!s.crit;
    if(a.type==='atk'){
      const hb=atkHit(u,a)+act.hit,roll=s.x.r+hb,fum=s.x.r===1;
      hit=!fum&&(crit||!t||roll>=t.ac);
      pre=`d20 ${s.x.txt} ${sg(hb)} = ${roll}${s.x.tag}${t&&!masked(t)?` против КД ${t.ac}`:''} · ${fum?'провал (1)':!hit?'мимо':crit?'КРИТ! кости ×2':'попал'}`;
      if(crit)cls='crit';
    }else if(a.type==='save'){
      const dc=dcOf(u,a)+act.hit;pre=`Сл ${dc} ${stName(a.sv)}`;
      if(t){const sb=saveB(t,a.sv),ok=s.r+sb>=dc;hit=!ok||a.half;half=ok&&a.half;
        pre+=` · ${t.name}: спасбросок ${s.r} ${sg(sb)} = ${s.r+sb} — ${ok?(a.half?'успех, половина':'успех, без урона'):'провал'}`}
    }else pre=a.type==='heal'?'лечение':'попадает всегда';
    if(hit){
      let v=s.R.v+act.dmg,txt=s.R.t+(act.dmg?' '+sg(act.dmg):'');
      if(act.E&&!extraUsed){const E=act.E[crit?1:0];v+=E.tot;txt+=` + ${E.txt}`;extraUsed=true}
      if(half)v=Math.floor(v/2);v=Math.max(0,v);total+=v;any=true;
      pre+=` · ${a.type==='heal'?'':'урон '}${txt} = ${v}`;
      if(t)t.hp=a.type==='heal'?Math.min(t.maxHp,t.hp+v):Math.max(0,t.hp-v);
    }
    lines.push((n>1?`${i+1}) `:'')+pre);
  });
  // Способность «только доп. кости» не тратится, если все удары мимо
  if(act.refund.length&&act.refunded===any){act.refunded=!any;act.refund.forEach(id=>{const b=u.ab.find(x=>x.id===id);if(b)(any?spend:unspend)(b)})}
  if(t&&masked(t))lines.push(`${t.name}${t.hp<=0?' — повержен!':''}`);
  else if(t)lines.push(`у ${t.name} ${pendingRoll?'после подтверждения будет ':''}❤ ${t.hp}/${t.maxHp}${t.hp<=0?' — повержен!':''}`);else lines.push('цель не выбрана');
  const title=`${a.name}${act.names.length?' + '+act.names.join(' + '):''}${t?' → '+t.name:''}`;
  show(u.name,title,lines.join('\n'),!any?(a.type==='save'?'Спасся':'Мимо'):a.type==='heal'?'+'+total:total,!any?'fail':a.type==='heal'?'crit':cls);
}
function attack(u,a){
  const cost=costOf(u,a);if(cost&&!abOk(cost))return logMsg(`${u.name}: «${cost.name}» — зарядов нет`);
  const picked=u.ab.filter(b=>b.use&&b.on&&abOk(b)&&(!b.only||b.only===a.name));
  if(cost)spend(cost);
  picked.forEach(b=>{spend(b);b.on=false});
  const dice=picked.map(b=>b.dice).filter(Boolean).join('+');
  const act={uid:u.id,tid:u.target,a,mode,refunded:false,
    hit:picked.reduce((s,b)=>s+b.hit,0),dmg:picked.reduce((s,b)=>s+b.dmg,0),names:picked.map(b=>b.name),
    refund:picked.filter(b=>b.dice&&b.shots<=1&&!b.hit&&!b.dmg).map(b=>b.id),
    E:dice?[rollDice(dice,false),rollDice(dice,true)]:null};
  const shots=Math.max(1,...picked.map(b=>b.shots));
  act.shots=Array.from({length:shots},()=>newShot(act));setMode('norm');
  resolve(act);
  // Монету платит герой: тот, кто атакует, или тот, кто спасается от врага
  const t=byId(u.target),saver=u.kind!=='hero'&&a.type==='save'&&t&&t.kind==='hero';
  const items=act.shots.map((s,i)=>saver?'спасбросок':shots>1?`удар ${i+1}`:'');
  setLast(saver?t.id:u.id,items,i=>{if(saver)act.shots[i].r=rnd(20);else act.shots[i]=newShot(act);setMode('norm');resolve(act)});
}
// Начало хода участника: тикают способности
function startTurn(u){
  if(!u)return;
  S.who=u.name;S.sel=u.id;
  u.ab.forEach(a=>{
    if(a.reset==='turn')a.used=0;
    if(a.reset==='cd'&&a.cdLeft>0)a.cdLeft--;
    if(a.reset==='recharge'&&a.used>0){const r=rnd(6);if(r>=a.n)a.used=0;logMsg(`${u.name}: «${a.name}» ${r>=a.n?'перезарядилась':'не перезарядилась'} (d6 = ${r})`)}
  });
}
// ---------- Бестиарий и готовые герои ----------
const crNum=c=>String(c).includes('/')?1/num(String(c).split('/')[1],1):num(c);
const crKind=c=>{const n=crNum(c);return n<=.125?'minion':n<=.5?'normal':n<=2?'elite':'boss'};
// Враг из короткой записи: s = [Сил,Лов,Тел,Инт,Мдр,Хар], atk = [[название, попадание, урон]], ab = [[название, сброс, n, зарядов]]
function mon(o){
  const c=crNum(o.cr),lvl=c<5?1:c<9?5:c<13?9:c<17?13:17,st=Object.fromEntries(STK.map((k,i)=>[k,o.s[i]]));
  const P=2+Math.floor((lvl-1)/4),mo=k=>md(st[k]);
  return{name:o.name,icon:o.icon,cr:o.cr,kind:o.kind||crKind(o.cr),ac:o.ac,hp:o.hp,maxHp:o.hp,lvl,st,sv:o.sv||[],init:o.init-mo('dex'),note:o.note||'',
    atk:o.atk.map(([name,hit,dice,extra])=>{
      if(typeof hit==='object')return{name,st:'con',prof:true,dice,dm:false,type:'save',sv:hit.sv,half:!!hit.half,plus:hit.dc-8-mo('con')-P};
      const k=['str','dex','int','wis','cha','con'].find(k=>mo(k)+P===hit)||(mo('str')>=mo('dex')?'str':'dex');
      return{name,st:k,prof:true,dice,extra:extra||'',dm:false,plus:hit-mo(k)-P}}),
    ab:(o.ab||[]).map(([name,reset,n,max])=>({name,reset,n:n||5,max:max||1}))};
}
function addPreset(p,hero){
  if(hero)return importHeroes(JSON.parse(JSON.stringify(p)));
  const n=normUnit({...p,id:null});n.hp=n.maxHp;if(S.units.some(u=>u.name===n.name))n.name=nextName(n.name);
  n.onMap=true;place(n);S.units.push(n);logMsg(`На стол: ${n.icon} ${n.name} (ПО ${n.cr})`);save();renderAll(true);
}
function renderBest(){
  const tip=m=>`КД ${m.ac} · ❤ ${m.hp} · ПО ${m.cr}\n${m.atk.map(a=>`${a.name}: ${sg(atkHit(m,a))}, ${a.dice}`).join('\n')}${m.note?'\n'+m.note:''}`;
  const row=(t,list,hero)=>list.length?`<div><b>${t}</b>${list.map(([m,i])=>`<button data-pre="${i}"${hero?' data-hero="1"':''} title="${esc(hero?(m.player?'Игрок: '+m.player:'Готовый герой'):tip(m))}">${esc(m.icon||'')} ${esc(m.name)}${hero?'':` <small>${esc(m.cr)}</small>`}</button>`).join('')}</div>`:'';
  const M=MONSTERS.map((m,i)=>[m,i]);
  document.querySelectorAll('.best').forEach(b=>b.innerHTML=
    `<small>Клик = поставить на карту с готовыми числами. Наведи мышку, чтобы увидеть показатели. Цифра = показатель опасности (ПО).</small>`+
    row('Герои',HEROES.map((m,i)=>[m,i]),true)+
    Object.entries(KINDS).filter(([k])=>k!=='hero').map(([k,v])=>row(v[0],M.filter(([m])=>m.kind===k),false)).join(''));
}
document.querySelectorAll('.best').forEach(b=>b.onclick=e=>{const t=e.target.closest('[data-pre]');if(t)addPreset((t.dataset.hero?HEROES:MONSTERS)[t.dataset.pre],!!t.dataset.hero)});
document.querySelectorAll('.besttog').forEach(b=>b.onclick=()=>document.querySelectorAll('.best').forEach(x=>x.classList.toggle('show')));
$('#episode').onclick=()=>{S.units.filter(u=>u.kind==='hero').forEach(u=>{u.hp=u.maxHp;u.ab.forEach(a=>{a.used=0;a.cdLeft=0})});logMsg('Новый эпизод: у героев полные хиты и все способности');save();renderAll(true)};
document.querySelectorAll('.cleardead').forEach(b=>b.onclick=()=>{S.units.filter(u=>u.kind!=='hero'&&u.hp<=0).forEach(removeUnit);save();renderAll(true)});
$('#srest').onclick=()=>{S.units.filter(u=>u.kind==='hero').forEach(u=>u.ab.forEach(a=>{if(a.reset==='short1')a.used=Math.max(0,a.used-1);else if(a.reset!=='long'&&a.reset!=='episode'){a.used=0;a.cdLeft=0}}));logMsg('Короткий отдых: способности восстановлены (кроме «долгий отдых»; «+1» — один заряд)');save();renderAll(true)};
$('#lrest').onclick=()=>{S.units.filter(u=>u.kind==='hero').forEach(u=>{u.hp=u.maxHp;u.ab.forEach(a=>{if(a.reset!=='episode'){a.used=0;a.cdLeft=0}})});logMsg('Долгий отдых: у героев полные хиты и все способности');save();renderAll(true)};

// ---------- Инициатива ----------
const order=()=>S.units.filter(u=>u.initRoll!=null&&!away(u)&&!u.hidden).sort((a,b)=>b.initRoll-a.initRoll||initB(b)-initB(a));
function renderInit(){
  $('#initlist').innerHTML=order().map(u=>`<li data-id="${esc(u.id)}" class="${u.id===S.cur?'cur':''}${u.hp<=0?' down':''}" style="border-left-color:${KINDS[u.kind][1]}"><button title="Убрать со стола">✕</button><b>${u.initRoll}</b> ${esc(u.name)} ${masked(u)?'':`<small>❤ ${u.hp}/${u.maxHp} · КД ${u.ac}</small>`}</li>`).join('')||'<li class="empty">Нажми «Бросить всем» (кидает за всех на карте)</li>';
  $('#round').textContent=S.round;
}
$('#initlist').onclick=e=>{
  if(isPlayer)return;
  const li=e.target.closest('li[data-id]'),u=li&&byId(li.dataset.id);if(!u)return;
  if(e.target.closest('button')){if(!removeUnit(u))return}else{S.sel=u.id;document.querySelector('[data-tab=map]').click()}
  save();renderAll(true);
};
$('#initroll').onclick=()=>{S.units.forEach(u=>u.initRoll=here(u)&&!u.hidden?(u.initAdv?Math.max(rnd(20),rnd(20)):rnd(20))+initB(u):null);S.round=1;const o=order();S.cur=o.length?o[0].id:null;startTurn(byId(S.cur));save();renderAll(true)};
$('#initnext').onclick=()=>{
  const o=order().filter(u=>u.hp>0||u.kind==='hero');if(!o.length)return; // мёртвых врагов пропускаем, упавших героев — нет
  const i=o.findIndex(u=>u.id===S.cur);
  if(i<0||i===o.length-1){S.cur=o[0].id;if(i>=0)S.round++}else S.cur=o[i+1].id;
  startTurn(byId(S.cur));save();renderAll(true);
};
$('#initclear').onclick=()=>{S.units.forEach(u=>u.initRoll=null);S.cur=null;S.round=1;save();renderAll()};

// ---------- Кубики ----------
let mode='norm',anim;
document.querySelectorAll('.mode').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
function setMode(m){mode=m;document.querySelectorAll('.mode').forEach(x=>x.classList.toggle('on',x.dataset.m===m))}
document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{
  const d=+b.dataset.d,cnt=$('#cnt').value,mod=$('#mod').value;
  if(isPlayer){if(me&&!locked(me))send({c:'die',d,cnt,mod,mode});setMode('norm');return}
  const who=$('#who').value,u=S.units.find(x=>x.name===who);
  rollPanel(d,cnt,mod,who,u&&u.id,false);
});
function rollPanel(d,cnt,mod,who,pid,wait){
  const dc=d===20?takeDc():0,m=mode,run=()=>{setMode(m);roll(d,cnt,mod,who,dc)};
  tracked(pid,wait,()=>{run();setLast(pid,[''],run)});
}
function roll(d,cntV,modV,who,dc){
  const cnt=Math.max(1,Math.min(20,Math.round(num(cntV,1)))),mod=num(modV);
  const special=d===20&&cnt===1&&mode!=='norm';
  const tag=special?(mode==='adv'?' преим.':' помеха'):'';
  let rolls=[],detail;
  if(special){const x=d20();rolls=[x.r];detail=x.txt}
  else{for(let i=0;i<cnt;i++)rolls.push(rnd(d));detail=cnt>1?`[${rolls.join(', ')}]`:String(rolls[0])}
  const ms=mod?(mod>0?' +':' ')+mod:'',total=rolls.reduce((s,x)=>s+x,0)+mod;
  const expr=`${cnt}d${d}${ms.replace(' ','')}${tag}`;
  const nat=d===20&&cnt===1?(rolls[0]===20?'crit':rolls[0]===1?'fail':''):'';
  S.who=who;
  show(who,expr,detail+ms+(nat==='crit'?' · КРИТ!':nat==='fail'?' · провал':'')+verdict(total,dc),total,dc?(total>=dc?'crit':'fail'):nat);
}
// ---------- Монеты: ведущий забирает монету, игрок перебрасывает ----------
let last=null;
function setLast(pid,items,redo){
  // монету забрали, но перебросить не успели — вернуть
  const old=last&&last.paid&&byId(last.pid);if(old){old.coins++;logMsg(`🪙 ${old.name}: монета возвращена, переброса не было`)}
  last={pid,items,redo,paid:false};save();renderCoin();
}
function renderCoin(){
  const u=last&&byId(last.pid),box=$('#coinbox');
  if(!u||u.kind!=='hero'||(isPlayer&&(u.id!==me||!last.paid))){box.innerHTML='';return}
  box.innerHTML=last.paid?last.items.map((t,i)=>`<button data-re="${i}">🎲 Перебросить ${esc(t)}</button>`).join('')
    :`<button data-take${u.coins?'':' disabled'}>🪙 Забрать монету (${esc(u.name)}: ${u.coins})</button>`;
}
$('#coinbox').onclick=e=>{
  const b=e.target.closest('button'),u=b&&last&&byId(last.pid);if(!u)return;
  if(isPlayer){if(b.dataset.re!=null){send({c:'re',i:+b.dataset.re,mode});setMode('norm')}return}
  if(b.dataset.take!=null){if(u.coins<1)return;u.coins--;last.paid=true;logMsg(`🪙 ${u.name}: монета за переброс (осталось ${u.coins})`)}
  else reroll(+b.dataset.re,false)
  save();renderAll(true);
};
// d20 с учётом режима панели (преим./помеха), режим сбрасывается после броска
function d20(){
  const a=rnd(20);if(mode==='norm')return{r:a,txt:String(a),tag:''};
  const b=rnd(20),adv=mode==='adv',r=adv?Math.max(a,b):Math.min(a,b);setMode('norm');
  return{r,txt:`[${a}, ${b}] → ${r}`,tag:adv?' (преим.)':' (помеха)'};
}
const now=()=>new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
// Показать результат крупно и записать в журнал
function show(who,expr,detail,total,crit){
  const r=$('#result');r.className='';clearInterval(anim);let k=0;
  anim=setInterval(()=>{r.textContent=rnd(20);if(++k>7){clearInterval(anim);r.textContent=total;r.className=crit||'';$('#resdet').textContent=`${who?who+' · ':''}${expr}: ${detail}`}},40);
  lastEntry={t:now(),who,expr,detail,total,crit};S.log.unshift(lastEntry);S.log=S.log.slice(0,50);save();renderLog();
}
function logMsg(msg){const e={t:now(),msg};lastEntry=lastEntry||e;S.log.unshift(e);S.log=S.log.slice(0,50);save();renderLog()}
function renderLog(){
  const btn=l=>isPlayer||!l.id?'':l.st==='wait'?`<button data-ok="${esc(l.id)}">✓ Принять</button><button data-no="${esc(l.id)}">✕ Отменить</button>`:l.st==='ok'?`<button data-no="${esc(l.id)}">✕ Отменить</button>`:'';
  $('#log').innerHTML=S.log.map(l=>{
    const cls=l.st==='wait'?'wait':l.st==='no'||l.st==='re'?'off':'';
    const body=l.msg!=null?esc(l.msg):`${l.who?esc(l.who)+': ':''}${esc(l.expr)} = <b class="${esc(l.crit||'')}">${esc(l.total)}</b> <small>${esc(l.detail)}</small>`;
    return `<li class="${cls}"><small>${esc(l.t)}</small> ${body}${btn(l)}</li>`}).join('')||'<li class="empty">Бросков пока не было</li>'}

// ---------- Мастер, экспорт, импорт ----------
$('#notes').oninput=e=>{S.notes=e.target.value;save()};
$('#story').oninput=e=>{S.story=e.target.value;save()};
function download(obj,name){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(obj,null,1)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
$('#exp').onclick=()=>download(S,`dnd-stol-${new Date().toISOString().slice(0,10)}.json`);
// Импорт героя из файла: новый — добавляется на карту, с таким же именем — обновляется лист
function importHeroes(d){
  const arr=(Array.isArray(d)?d:[d]).filter(x=>x&&typeof x==='object'&&x.name&&!Array.isArray(x.units));
  if(!arr.length)return alert('Это не файл героя. Файл всего стола грузится кнопкой «Импорт» сверху.');
  arr.forEach(raw=>{
    const n=normUnit({kind:'hero',...raw,id:null,initRoll:null,target:''});
    if(raw.hp==null)n.hp=n.maxHp;
    const old=S.units.find(u=>u.name===n.name);
    if(old){
      if(!confirm(`«${n.name}» уже есть на столе. Обновить лист? Текущие хиты, место на карте и картинка останутся.`))return;
      const hp=old.hp>=old.maxHp?n.maxHp:Math.min(old.hp,n.maxHp);
      Object.assign(old,n,{id:old.id,hp,coins:old.coins,onMap:old.onMap,mapId:old.mapId,x:old.x,y:old.y,img:n.img||old.img,initRoll:old.initRoll,target:old.target});
      logMsg(`Лист «${n.name}» обновлён из файла`);
    }else{n.onMap=true;place(n);S.units.push(n);logMsg(`«${n.name}» добавлен из файла`)}
  });
  save();renderAll(true);
}
$('#heroimp').onclick=()=>pickFile('.json,application/json',f=>f.text().then(t=>{let d;try{d=JSON.parse(t)}catch(e){return alert('Файл не читается: это не JSON')}importHeroes(d)}));
$('#imp').onclick=()=>pickFile('.json,application/json',f=>f.text().then(t=>{try{const d=JSON.parse(t);if(!Array.isArray(d.units))throw 0;S=clean(d);save();renderAll(true);syncInputs()}catch(e){alert('Это не файл стола')}}));
$('#reset').onclick=()=>{if(confirm('Очистить стол? Сначала лучше сделать «Экспорт».')){S=blank();save();renderAll(true);syncInputs()}};
function syncInputs(){$('#notes').value=S.notes;$('#story').value=S.story}
function renderAll(cards){renderBoard();renderInit();renderWho();renderCoin();if(cards)renderCards()}
// «Кто кидает»: выбор из участников; в бою подставляется тот, чей ход
function renderWho(){
  const list=[...S.units].sort((a,b)=>(a.kind==='hero'?0:1)-(b.kind==='hero'?0:1));
  if(S.who&&!list.some(u=>u.name===S.who))S.who='';
  $('#who').innerHTML=`<option value="">— никто —</option>`+list.map(u=>`<option value="${esc(u.name)}"${u.name===S.who?' selected':''}>${esc((u.icon?u.icon+' ':'')+u.name)}</option>`).join('');
  const u=S.units.find(x=>x.name===S.who);
  $('#whoinfo').textContent=u?`${u.kind==='hero'?`🪙 ${u.coins} · `:''}❤ ${u.hp}/${u.maxHp} · КД ${u.ac} · иниц. ${sg(initB(u))}`+(u.atk.length?' · '+u.atk.map(a=>`${a.name} ${sg(atkHit(u,a))}`).join(', '):''):'';
}
$('#who').onchange=e=>{S.who=e.target.value;save();renderWho()};
// ---------- Данные: готовые герои и враги ----------
const HEROES=[ // копия heroes/*.json
 { "name": "Фрудди Трумпенс", "kind": "hero", "icon": "🏹", "player": "Бодя", "lvl": 3, "hitDie": 8, "ac": 14, "init": 0, "initAdv": true, "st": { "str": 8, "dex": 17, "con": 13, "int": 10, "wis": 12, "cha": 15 }, "sv": ["dex", "int"], "sk": { "Скрытность": 2, "Убеждение": 2, "Обман": 1, "Ловкость рук": 1, "Внимательность": 1, "Проницательность": 1, "Акробатика": 1, "Выступление": 1, "Анализ": 1, "Медицина": 1 }, "atk": [ { "name": "Короткий лук", "st": "dex", "prof": true, "dice": "1d6", "plus": 0 }, { "name": "Кинжал", "st": "dex", "prof": true, "dice": "1d4", "plus": 0 } ], "ab": [ { "name": "Скрытая атака", "max": 1, "reset": "turn", "use": true, "dice": "2d6" }, { "name": "Двойной выстрел", "max": 1, "reset": "short", "use": true, "shots": 2, "only": "Короткий лук" }, { "name": "Обнаружить магию", "max": 1, "reset": "long" } ] },
 { "name": "Гром Кувалдыч", "kind": "hero", "icon": "🔨", "player": "", "lvl": 3, "hitDie": 10, "hpLvl": 1, "critOn": 19, "ac": 19, "init": 0, "initAdv": true, "st": { "str": 17, "dex": 13, "con": 15, "int": 8, "wis": 12, "cha": 10 }, "sv": ["str", "con"], "sk": { "Атлетика": 1, "Запугивание": 1, "Внимательность": 1, "Уход за животными": 1 }, "atk": [ { "name": "Длинный меч", "st": "str", "prof": true, "dice": "1d8" }, { "name": "Метательное копьё", "st": "str", "prof": true, "dice": "1d6" }, { "name": "Второе дыхание (на себя)", "st": "str", "prof": false, "dice": "1d10", "dm": false, "type": "heal", "plus": 3, "cost": "Второе дыхание" } ], "ab": [ { "name": "Второе дыхание", "max": 2, "reset": "short1" }, { "name": "Всплеск действий", "max": 1, "reset": "short" }, { "name": "Знание камня", "max": 2, "reset": "long" } ], "note": "Крит на 19–20. Преимущество на инициативу и Атлетику. Дикий атакующий: раз в ход можно перебросить кости урона оружия и взять лучший. Яд: сопротивление и преимущество на спасброски." },
 { "name": "Пышка Медовик", "kind": "hero", "icon": "🍯", "player": "", "lvl": 3, "hitDie": 8, "ac": 17, "init": 0, "st": { "str": 12, "dex": 13, "con": 14, "int": 8, "wis": 17, "cha": 11 }, "sv": ["wis", "cha"], "sk": { "Проницательность": 1, "Религия": 1, "Медицина": 1, "Убеждение": 1 }, "atk": [ { "name": "Булава", "st": "str", "prof": true, "dice": "1d6" }, { "name": "Священное пламя", "st": "wis", "prof": true, "dice": "1d8", "dm": false, "type": "save", "sv": "dex" }, { "name": "Божественная искра", "st": "wis", "prof": true, "dice": "1d8", "type": "save", "sv": "con", "half": true, "cost": "Проведение божественности" }, { "name": "Божественная искра (лечит)", "st": "wis", "prof": false, "dice": "1d8", "type": "heal", "cost": "Проведение божественности" }, { "name": "Лечение ран", "st": "wis", "prof": false, "dice": "2d8", "type": "heal", "plus": 3, "cost": "Ячейки 1 круга" }, { "name": "Лечащее слово", "st": "wis", "prof": false, "dice": "2d4", "type": "heal", "plus": 3, "cost": "Ячейки 1 круга" } ], "ab": [ { "name": "Ячейки 1 круга", "max": 3, "reset": "long" }, { "name": "Ячейки 2 круга", "max": 1, "reset": "long" }, { "name": "Проведение божественности", "max": 2, "reset": "short1" } ], "note": "Сл заклинаний 13. Лечение из ячейки уже с +3 (Поборник жизни). Удача: 1 на d20 можно перебросить." },
 { "name": "Альберт Пепелюк", "kind": "hero", "icon": "🔥", "player": "", "lvl": 3, "hitDie": 6, "ac": 14, "init": 2, "st": { "str": 8, "dex": 13, "con": 15, "int": 17, "wis": 12, "cha": 10 }, "sv": ["int", "wis"], "sk": { "Магия": 2, "История": 1, "Анализ": 1, "Проницательность": 1, "Внимательность": 1 }, "atk": [ { "name": "Огненный снаряд", "st": "int", "prof": true, "dice": "1d10", "dm": false }, { "name": "Луч холода", "st": "int", "prof": true, "dice": "1d8", "dm": false }, { "name": "Волшебная стрела", "st": "int", "prof": false, "dice": "3d4+3", "dm": false, "type": "auto", "cost": "Ячейки 1 круга" }, { "name": "Огненные ладони", "st": "int", "prof": true, "dice": "3d6", "dm": false, "type": "save", "sv": "dex", "half": true, "cost": "Ячейки 1 круга" }, { "name": "Волна грома", "st": "int", "prof": true, "dice": "2d8", "dm": false, "type": "save", "sv": "con", "half": true, "cost": "Ячейки 1 круга" }, { "name": "Дребезги", "st": "int", "prof": true, "dice": "3d8", "dm": false, "type": "save", "sv": "con", "half": true, "cost": "Ячейки 2 круга" }, { "name": "Боевой посох", "st": "str", "prof": true, "dice": "1d6" } ], "ab": [ { "name": "Ячейки 1 круга", "max": 3, "reset": "long" }, { "name": "Ячейки 2 круга", "max": 1, "reset": "long" } ], "note": "Сл заклинаний 13. Доспехи мага всегда на нём (уже в КД 14). Мощные заговоры: промах Огненным снарядом или Лучом холода — цель всё равно получает половину урона (сними руками). Щит (реакция): +5 КД до своего хода." }
];
// Враги из SRD 5.2 (D&D 2024, CC-BY-4.0). Русские названия как на next.dnd.su.
// s = [Сил,Лов,Тел,Инт,Мдр,Хар]; atk = [название, попадание или {sv,dc,half}, урон, доп. урон по галочке]
const PACK='Тактика стаи: преимущество, если союзник рядом с целью.';
const MONSTERS=[
 {name:'Гигантская крыса',icon:'🐀',cr:'1/8',ac:13,hp:7,init:3,s:[7,16,11,2,10,4],sv:['dex'],atk:[['Укус',5,'1d4+3']],note:PACK},
 {name:'Кобольд-воитель',icon:'🦎',cr:'1/8',ac:14,hp:7,init:2,s:[7,15,9,8,7,8],atk:[['Кинжал',4,'1d4+2']],note:PACK+' На солнце помеха на атаки и проверки.'},
 {name:'Бандит',icon:'🗡️',cr:'1/8',ac:12,hp:11,init:1,s:[11,12,12,10,10,10],atk:[['Скимитар',3,'1d6+1'],['Лёгкий арбалет',3,'1d8+1']]},
 {name:'Культист',icon:'🕯️',cr:'1/8',ac:12,hp:9,init:1,s:[11,12,10,10,11,10],sv:['wis'],atk:[['Ритуальный серп',3,'1d4+1+1']],note:'Серп: +1 урон некротической энергией (уже в уроне).'},
 {name:'Страж',icon:'🛡️',cr:'1/8',ac:16,hp:11,init:1,s:[13,12,12,10,11,10],atk:[['Копьё',3,'1d6+1']]},
 {name:'Мастиф',icon:'🐶',cr:'1/8',ac:12,hp:5,init:2,s:[13,14,12,3,12,7],atk:[['Укус',3,'1d6+1']],note:'Укус: цель Средняя или меньше сбита с ног.'},
 {name:'Скелет',icon:'💀',cr:'1/4',ac:14,hp:13,init:3,s:[10,16,15,6,8,5],atk:[['Короткий меч',5,'1d6+3'],['Короткий лук',5,'1d6+3']]},
 {name:'Зомби',icon:'🧟',cr:'1/4',ac:8,hp:15,init:-2,s:[13,6,16,3,6,5],sv:['wis'],atk:[['Удар',3,'1d8+1']],note:'Стойкость нежити: при 0 хитов спасбросок Тел (Сл 5 + урон) — остаётся с 1 хитом. Не работает против излучения и крита.'},
 {name:'Гоблин-воитель',icon:'👺',cr:'1/4',ac:15,hp:10,init:2,s:[8,15,10,10,8,8],atk:[['Скимитар',4,'1d6+2','1d4'],['Короткий лук',4,'1d6+2','1d4']],note:'+1d4 урона, если атаковал с преимуществом (галочка). Бонусным действием: отступить или спрятаться.'},
 {name:'Волк',icon:'🐺',cr:'1/4',ac:12,hp:11,init:2,s:[14,15,12,3,12,6],atk:[['Укус',4,'1d6+2']],note:PACK+' Укус: цель Средняя или меньше сбита с ног.'},
 {name:'Хобгоблин воин',icon:'⚔️',cr:'1/2',ac:18,hp:11,init:3,s:[13,12,12,10,10,9],atk:[['Длинный меч',3,'2d10+1'],['Длинный лук',3,'1d8+1+3d4']],note:PACK+' Лук: +3d4 ядом (уже в уроне).'},
 {name:'Гнолл-воитель',icon:'🐆',cr:'1/2',ac:15,hp:27,init:1,s:[14,12,11,6,10,7],atk:[['Разрыв',4,'1d6+2'],['Костяной лук',3,'1d10+1']],ab:[['Буйство','long',0,1]],note:'Буйство (1/день, бонусное действие): после урона по раненому (≤ половины хитов) — полскорости и ещё один Разрыв.'},
 {name:'Босс гоблинов',icon:'👑',cr:'1',ac:17,hp:21,init:2,s:[10,15,10,10,8,10],atk:[['Скимитар',4,'1d6+2','1d4'],['Короткий лук',4,'1d6+2','1d4']],note:'Мультиатака: 2 атаки (скимитар/лук). +1d4 при преимуществе (галочка). Реакция: меняется местами с союзником рядом, удар идёт в союзника.'},
 {name:'Медвежатник-воин',icon:'🧔',cr:'1',ac:14,hp:33,init:2,s:[15,14,13,8,11,9],atk:[['Хватка',4,'2d6+2'],['Лёгкий молот',4,'3d4+2']],note:'Хватка (досягаемость 10 фт): Средняя или меньше цель схвачена (Сл 12). Молот с преимуществом по схваченному.'},
 {name:'Лютый волк',icon:'🐺',cr:'1',ac:14,hp:22,init:2,s:[17,15,15,3,12,7],atk:[['Укус',5,'1d10+3']],note:PACK+' Укус: цель Большая или меньше сбита с ног.'},
 {name:'Пёс смерти',icon:'🐕',cr:'1',ac:12,hp:39,init:2,s:[15,14,14,3,13,6],atk:[['Укус',4,'1d4+2']],note:'Мультиатака: 2 укуса. Укус: спасбросок Тел Сл 12, провал — отравлен болезнью (макс. хиты падают).'},
 {name:'Упырь',icon:'👻',cr:'1',ac:12,hp:22,init:2,s:[13,15,10,7,10,6],atk:[['Укус',4,'1d6+2+1d6'],['Коготь',4,'1d4+2']],note:'Мультиатака: 2 укуса (укус +1d6 некротической, уже в уроне). Коготь — отдельное действие: не-нежить и не-эльф спасбросок Тел Сл 10 или парализован на 1 ход.'},
 {name:'Бурый медведь',icon:'🐻',cr:'1',ac:11,hp:22,init:1,s:[17,12,15,2,13,7],atk:[['Укус',5,'1d8+3'],['Коготь',5,'1d4+3']],note:'Мультиатака: укус + коготь. Коготь: цель Большая или меньше сбита с ног.'},
 {name:'Гигантский паук',icon:'🕷️',cr:'1',ac:14,hp:26,init:3,s:[14,16,12,2,11,4],atk:[['Укус',5,'1d8+3+2d6']],ab:[['Паутина','recharge',5,1]],note:'Укус +2d6 ядом (уже в уроне). Паутина (перезарядка 5–6): цель в 60 фт, спасбросок Лов Сл 13 или опутана. Ходит по стенам.'},
 {name:'Атаман бандитов',icon:'🎩',cr:'2',ac:15,hp:52,init:3,s:[15,16,14,14,11,14],sv:['str','dex','wis'],atk:[['Скимитар',5,'1d6+3'],['Пистоль',5,'1d10+3']],note:'Мультиатака: 2 атаки (скимитар/пистоль). Реакция «Парирование»: +2 КД против одной атаки вблизи.'},
 {name:'Огр',icon:'👹',cr:'2',ac:11,hp:68,init:-1,s:[19,8,16,5,7,7],atk:[['Палица',6,'2d8+4'],['Метательное копьё',6,'2d6+4']]},
 {name:'Берсерк',icon:'🪓',cr:'2',ac:13,hp:67,init:1,s:[16,12,17,9,11,9],atk:[['Секира',5,'1d12+3']],note:'Кровавое безумие: когда хитов ≤ половины — преимущество на атаки и спасброски.'},
 {name:'Совомедведь',icon:'🦉',cr:'3',ac:13,hp:59,init:1,s:[20,12,17,3,12,7],atk:[['Разрыв',7,'2d8+5']],note:'Мультиатака: 2 Разрыва.'},
 {name:'Адская гончая',icon:'🔥',cr:'3',ac:15,hp:58,init:1,s:[17,12,14,6,13,6],atk:[['Укус',5,'1d8+3+1d6'],['Огненное дыхание',{sv:'dex',dc:12,half:true},'5d6']],ab:[['Огненное дыхание','recharge',5,1]],note:PACK+' Мультиатака: 2 укуса (+1d6 огнём, уже в уроне). Дыхание: конус 15 фт, перезарядка 5–6 — отметь кнопкой ✦.'},
 {name:'Минотавр Бафомета',icon:'🐂',cr:'3',ac:14,hp:85,init:0,s:[18,11,16,6,16,9],atk:[['Глефа Бездны',6,'1d12+4+3d6'],['Бодание',6,'4d6+4','3d6']],ab:[['Бодание','recharge',5,1]],note:'Глефа: досягаемость 10 фт, +3d6 некротической (уже в уроне). Бодание (перезарядка 5–6): после разбега 10 фт по прямой +3d6 и цель сбита с ног (галочка).'},
 {name:'Тролль',icon:'🧌',cr:'5',ac:15,hp:94,init:1,s:[18,13,20,7,9,7],atk:[['Разрыв',7,'2d6+4']],note:'Мультиатака: 3 Разрыва (досягаемость 10 фт). Регенерация: +15 хитов в начале хода, кислота или огонь отключают на ход. Умирает только при 0 хитов без регенерации.'},
].map(mon);
// ---------- Подтверждение и отмена бросков ----------
const snap=()=>S.units.map(u=>[u,u.hp,u.ab.map(a=>[a,a.used,a.cdLeft])]);
function applyHp(map,sign){for(const id in map){const u=byId(id);if(u)u.hp=Math.max(0,Math.min(u.maxHp,u.hp+sign*map[id]))}}
// Выполняет действие и запоминает, что оно изменило. wait — действие игрока: хиты ждут «Принять».
function tracked(by,wait,fn,carry){
  const before=snap(),l0=last;lastEntry=null;pendingRoll=wait;
  try{fn()}finally{pendingRoll=false}
  const e=lastEntry;if(!e)return;
  const hp={},ch=[...(carry||[])];
  before.forEach(([u,h,abs])=>{if(u.hp!==h)hp[u.id]=u.hp-h;abs.forEach(([a,us,cd])=>{if(a.used!==us||a.cdLeft!==cd)ch.push([u.id,a.id,a.used-us,a.cdLeft-cd])})});
  const u=byId(by);
  Object.assign(e,{id:uid(),by:by||'',hp,ch,st:wait?'wait':'ok',mapId:u&&u.onMap?u.mapId:S.mapId});
  if(wait)applyHp(hp,-1);
  if(last&&(last!==l0||carry))last.eid=e.id;
  save();renderAll(true);renderLog();
}
function acceptEntry(e){if(e.st!=='wait')return;applyHp(e.hp,1);e.st='ok';save();renderAll(true);renderLog()}
function cancelEntry(e){
  if(e.st!=='wait'&&e.st!=='ok')return;
  if(e.st==='ok')applyHp(e.hp,-1);
  e.ch.forEach(([uid_,aid,du,dc])=>{const u=byId(uid_),a=u&&u.ab.find(x=>x.id===aid);if(a){a.used=Math.max(0,a.used-du);a.cdLeft=Math.max(0,a.cdLeft-dc)}});
  e.st='no';
  if(last&&last.eid===e.id){const h=byId(last.pid);if(last.paid&&h){h.coins++;logMsg(`🪙 ${h.name}: монета возвращена`)}last=null}
  logMsg(`✕ Отменено: ${e.who?e.who+' — ':''}${e.expr||e.msg||''}`);
  save();renderAll(true);renderCoin();
}
// Переброс за монету заменяет прошлый результат
function reroll(i,wait){
  if(!last||!last.paid)return;
  const old=S.log.find(l=>l.id===last.eid);let carry=[];
  if(old){if(old.st==='ok')applyHp(old.hp,-1);carry=old.ch;old.st='re'}
  const pid=last.pid,h=byId(pid);last.paid=false;logMsg(`🎲 ${h?h.name:''} перебрасывает`);
  tracked(pid,wait,()=>last.redo(i),carry);
}
$('#log').onclick=e=>{
  const b=e.target.closest('button[data-ok],button[data-no]');if(!b||isPlayer)return;
  const entry=S.log.find(l=>l.id===(b.dataset.ok||b.dataset.no));if(!entry)return;
  b.dataset.ok?acceptEntry(entry):cancelEntry(entry);
};

// ---------- Сеть: ведущий — «сервер», игроки шлют команды ----------
const PEERJS='https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',PREFIX='kurnozhka-';
const netText=t=>$('#netinfo').textContent=t;
function loadPeer(){return window.Peer?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement('script');s.src=PEERJS;s.onload=res;s.onerror=()=>{s.remove();rej(new Error('нет интернета'))};document.head.append(s)})}
const clients=new Set(); // подключения игроков (на стороне ведущего)
const imgIds=new Map();  // картинка -> номер, чтобы слать каждую один раз
const locked=id=>S.log.some(l=>l.st==='wait'&&l.by===id);
const mapOf=id=>id===S.mapId?S:S.maps.find(m=>m.id===id);
const heroList=()=>S.units.filter(u=>u.kind==='hero').map(u=>({id:u.id,name:u.name,taken:[...clients].some(c=>c.hero===u.id)}));

// То, что можно видеть игрокам: без заметок мастера, скрытых локаций и запасных врагов
function viewFor(){
  const maps=S.maps.filter(m=>!m.hidden).map(m=>{const src=mapOf(m.id),o={id:m.id,name:m.name};MAPF.forEach(k=>o[k]=src[k]);o.sx=o.sy=0;return o});
  const open=new Set(maps.map(m=>m.id));
  const units=S.units.filter(u=>u.kind==='hero'||(!u.hidden&&u.onMap&&open.has(u.mapId))).map(u=>{
    const c={...u,note:u.kind==='hero'?u.note:''};
    // НПС без «В бой»: игроку уходит только имя и место, цифры и умения остаются у ведущего
    if(masked(u))Object.assign(c,{hp:1,maxHp:1,ac:10,hitDie:0,init:0,cr:'',atk:[],ab:[],sv:[],sk:{},st:Object.fromEntries(STK.map(k=>[k,10])),showStats:false});
    if(c.onMap&&!open.has(c.mapId)){c.onMap=false;c.mapId=''}
    return c});
  const ids=new Set(units.map(u=>u.id));
  return{maps,units,cur:ids.has(S.cur)?S.cur:null,round:S.round,who:'',
    log:S.log.filter(l=>!l.mapId||open.has(l.mapId)),
    last:last&&ids.has(last.pid)?{pid:last.pid,items:last.items,paid:last.paid}:null};
}
function sendState(c){
  if(!c.open)return;
  if(c.hero&&!byId(c.hero)){c.hero=null;return c.send({t:'lobby',heroes:heroList(),msg:'Твоего героя убрали со стола, выбери другого'})}
  if(!c.hero)return c.send({t:'lobby',heroes:heroList()}); // ещё выбирает героя — обновляем список
  const v=viewFor(),imgs={};
  const ref=src=>{if(!src)return src;let id=imgIds.get(src);if(!id){id='@'+uid();imgIds.set(src,id)}if(!c.sent.has(id)){c.sent.add(id);imgs[id]=src}return id};
  v.maps.forEach(m=>m.map=ref(m.map));v.units.forEach(u=>u.img=ref(u.img));
  c.send({t:'state',state:v,imgs,hero:c.hero});
}
function broadcast(){clients.forEach(sendState)}
function onClient(c){
  c.sent=new Set();
  c.on('open',()=>{clients.add(c);c.send({t:'lobby',heroes:heroList()});roomStatus()});
  c.on('data',d=>{if(d&&typeof d==='object')command(c,d)});
  const gone=()=>{clients.delete(c);roomStatus()};
  c.on('close',gone);c.on('error',gone);
}
// Все проверки прав — здесь, на стороне ведущего
function command(c,d){
  if(d.c==='pick'){
    const h=byId(String(d.id));
    if(!h||h.kind!=='hero'||[...clients].some(o=>o!==c&&o.hero===h.id))return c.send({t:'lobby',heroes:heroList(),msg:'Этот герой уже занят'});
    c.hero=h.id;sendState(c);roomStatus();return;
  }
  const u=byId(c.hero);if(!u)return;
  const deny=msg=>{c.send({t:'deny',msg});sendState(c)};
  if(d.c==='move'){
    const m=u.onMap&&mapOf(u.mapId);if(!m||mapHidden(u.mapId))return deny('Героя нет на карте');
    const w=Math.max(m.cols*m.grid,m.map?m.mapX+m.mapW:0),h=Math.max(m.rows*m.grid,m.map?m.mapY+m.mapH:0);
    u.x=Math.max(0,Math.min(w-m.grid,num(d.x,u.x)));u.y=Math.max(0,Math.min(h-m.grid,num(d.y,u.y)));
    save();renderBoard();return;
  }
  if(d.c==='draw'||d.c==='erase'){ // рисовать можно и пока ждёшь ведущего; стереть можно только свои линии
    const id=String(d.map),m=mapOf(id);if(!m||mapHidden(id))return deny('Здесь рисовать нельзя');
    if(d.c==='erase'){m.lines=m.lines.filter(l=>l.by!==u.id);save();renderLines();return}
    const pts=cleanPts(d.pts);if(!pts)return;
    if(!addLine(u.id,pts,m))deny('Слишком много линий — попроси ведущего стереть');return;
  }
  if(d.c==='re'){
    if(!last||!last.paid||last.pid!==u.id)return deny('Переброс недоступен');
    const i=Math.round(num(d.i));if(i<0||i>=last.items.length)return;
    withMode(d.mode,()=>reroll(i,true));return;
  }
  if(locked(u.id))return deny('Подожди: ведущий ещё не принял прошлое действие');
  if(d.c==='die'){
    if(![4,6,8,10,12,20,100].includes(d.d))return;
    withMode(d.mode,()=>rollPanel(d.d,num(d.cnt,1),Math.max(-99,Math.min(99,num(d.mod))),u.name,u.id,true));return;
  }
  if(d.c!=='act')return;
  if(d.type==='sav'&&STK.includes(d.s))return withMode(d.mode,()=>tracked(u.id,true,()=>check(u,`Спасбросок ${stName(d.s)}`,saveB(u,d.s))));
  if(d.type==='skill'&&GROUPS.some(g=>g[0]===d.s))return withMode(d.mode,()=>tracked(u.id,true,()=>check(u,d.s,grB(u,d.s))));
  if(d.type==='ab'){
    const ab=u.ab.find(x=>x.id===d.aid&&!x.use);if(!ab||!abOk(ab))return deny('Нет зарядов');
    return tracked(u.id,true,()=>{spend(ab);logMsg(`${u.name}: «${ab.name}» (${abTxt(ab)})`)});
  }
  if(d.type==='atk'){
    const a=u.atk.find(x=>x.id===d.aid);if(!a)return;
    const t=byId(String(d.target||''));
    if(t&&t.hidden)return deny('Цель не найдена');
    if(t&&t!==u&&!(u.onMap&&t.onMap&&t.mapId===u.mapId))return deny('Цель не на твоей локации');
    if(u.onMap&&mapHidden(u.mapId))return deny('Здесь действовать нельзя');
    const cost=costOf(u,a);if(cost&&!abOk(cost))return deny('Нет зарядов');
    u.target=t?t.id:'';u.wpn=a.id;a.useEx=!!d.useEx;
    const on=Array.isArray(d.abon)?d.abon:[];u.ab.forEach(b=>{if(b.use)b.on=on.includes(b.id)});
    return withMode(d.mode,()=>tracked(u.id,true,()=>attack(u,a)));
  }
}
const mapHidden=id=>!!(S.maps.find(m=>m.id===id)||{}).hidden;
// Режим преим./помеха игрока не должен сбивать то, что выбрано у ведущего
function withMode(m,fn){const m0=mode;setMode(['adv','dis'].includes(m)?m:'norm');try{fn()}finally{setMode(m0)}}

function makeCode(){return Array.from({length:6},()=>'abcdefghjkmnpqrstuvwxyz23456789'[rnd(31)-1]).join('')}
const roomLink=code=>location.href.split(/[?#]/)[0]+'?room='+code;
let host=null,roomCode='';
function roomStatus(){
  if(!roomCode)return;
  const names=[...clients].map(c=>byId(c.hero)).filter(Boolean).map(u=>u.name);
  netText(`Комната ${roomCode} · игроков: ${clients.size}${names.length?' ('+names.join(', ')+')':''}`);
  $('#copylink').hidden=false;
}
function openRoom(code){
  netText('Открываю комнату…');
  loadPeer().then(()=>{
    host=new Peer(PREFIX+code);
    host.on('open',()=>{roomCode=code;sessionStorage.setItem('dnd-room',code);$('#openroom').hidden=true;roomStatus()});
    host.on('connection',onClient);
    host.on('disconnected',()=>{if(!host.destroyed)setTimeout(()=>host.reconnect(),3000)});
    host.on('error',e=>{if(e.type==='unavailable-id'){host.destroy();setTimeout(()=>openRoom(code),3000)}else netText('Связь: '+e.type)});
  }).catch(e=>netText('Не открылась: '+e.message));
}
$('#openroom').onclick=()=>openRoom(makeCode());
$('#copylink').onclick=()=>{const file=location.protocol==='file:',l=file?roomCode:roomLink(roomCode); // из файла ссылка бесполезна другим — даём код
navigator.clipboard.writeText(l).then(()=>netText((file?'Код скопирован: ':'Ссылка скопирована: ')+l),()=>prompt('Для игроков',l))};
$('#joinroom').onclick=()=>{const c=(prompt('Код комнаты от ведущего')||'').trim().toLowerCase();if(c)location.search='?room='+encodeURIComponent(c)};

// ---------- Сторона игрока ----------
let me='',conn=null,viewMap='',myMap='',dragging=false,waiting=null;
const prefs={target:'',wpn:'',abon:[],useEx:{}},pimgs={},pzoom={};
const send=m=>{if(conn&&conn.open)conn.send(m)};
const canAct=()=>{const u=byId(me);return !!u&&here(u)&&!locked(me)};
function lobby(heroes,msg){
  const box=$('#lobby');box.hidden=false;
  box.innerHTML=`<div><h2>Кто ты?</h2>${msg?`<p>${esc(msg)}</p>`:''}${heroes.map(h=>`<button data-h="${esc(h.id)}"${h.taken?' disabled':''}>${esc(h.name)}${h.taken?' (занят)':''}</button>`).join('')||'<p>Ведущий ещё не добавил героев. Обнови страницу позже.</p>'}</div>`;
}
$('#lobby').onclick=e=>{const b=e.target.closest('[data-h]');if(b)send({c:'pick',id:b.dataset.h})};
function onState(d){
  if(dragging){waiting=d;return}
  Object.assign(pimgs,d.imgs);
  const v=d.state;
  v.maps.forEach(m=>{if(m.map)m.map=pimgs[m.map]});v.units.forEach(u=>{if(u.img)u.img=pimgs[u.img]});
  const top=S.log.find(l=>l.id),w=$('#wrap'),sx=w.scrollLeft,sy=w.scrollTop,shown=S.mapId;
  me=d.hero;$('#lobby').hidden=true;
  const mine=v.units.find(u=>u.id===me);
  // герой переехал — показываем его новую локацию
  if(mine&&mine.onMap&&mine.mapId!==myMap){myMap=mine.mapId;viewMap=mine.mapId}
  const s=clean(v);s.maps=s.maps.length?s.maps:blank().maps;
  if(!s.maps.some(m=>m.id===viewMap))viewMap=s.maps[0].id;
  S=s;last=v.last;showMap();
  if(shown===S.mapId){w.scrollLeft=sx;w.scrollTop=sy}
  else if(mine&&here(byId(me))){w.scrollLeft=byId(me).x*S.zoom-w.clientWidth/2;w.scrollTop=byId(me).y*S.zoom-w.clientHeight/2}
  const e=S.log.find(l=>l.id);
  if(e&&(!top||top.id!==e.id)){const r=$('#result');r.textContent=e.total??'–';r.className=e.crit||'';$('#resdet').textContent=e.expr?`${e.who?e.who+' · ':''}${e.expr}: ${e.detail}`:e.msg||''}
  netText(`Ты — ${mine?mine.name:'?'}${locked(me)?' · ждём ведущего…':''}`);
}
function showMap(){
  const m=S.maps.find(x=>x.id===viewMap)||S.maps[0];
  S.mapId=viewMap=m.id;MAPF.forEach(k=>S[k]=m[k]);S.zoom=pzoom[m.id]||1;S.sel=me;
  renderAll(true);renderLog();
}
// Карточка игрока: только свои действия, остальное выключено
function playerCards(){
  const mc=$('#mapcard'),u=byId(me);$('#cards').innerHTML='';
  if(!u){mc.style.display='none';return}
  u.target=prefs.target;u.wpn=prefs.wpn||u.wpn;
  u.ab.forEach(b=>{if(b.use)b.on=prefs.abon.includes(b.id)});u.atk.forEach(a=>{if(a.id in prefs.useEx)a.useEx=prefs.useEx[a.id]});
  mc.style.display='';mc.innerHTML=cardHtml(u,true);
  const allowed=canAct();
  mc.querySelectorAll('input,select,button').forEach(x=>{
    const D=x.dataset,own=D.k==='target'||D.abon||D.f==='useEx'||D.act==='wpn';
    const act=['atk','ab','sav','skill'].includes(D.act);
    if(!own&&!act)x.disabled=true;else if(act&&!allowed)x.disabled=true});
  if(!allowed)mc.insertAdjacentHTML('afterbegin',`<div class="hint">${here(u)?'⏳ Ведущий ещё не принял твоё действие':'Твоего героя здесь нет — только смотри'}</div>`);
}
function playerChange(el){
  const D=el.dataset;
  if(D.k==='target')prefs.target=el.value;
  else if(D.abon)prefs.abon=el.checked?[...prefs.abon,D.abon]:prefs.abon.filter(x=>x!==D.abon);
  else if(D.f==='useEx')prefs.useEx[D.atk]=el.checked;
  setTimeout(()=>renderCards());
}
function playerClick(b){
  const D=b.dataset,a=D.act,u=byId(me);if(!u)return;
  if(a==='wpn'){prefs.wpn=D.aid;return renderCards()}
  if(!['atk','ab','sav','skill'].includes(a)||!canAct())return;
  send({c:'act',type:a,aid:D.aid,s:D.s,mode,target:prefs.target,abon:prefs.abon,useEx:!!(u.atk.find(x=>x.id===D.aid)||{}).useEx});
  if(a==='atk')prefs.abon=[];
  setMode('norm');
}
function join(code){
  document.body.classList.add('player');netText('Подключаюсь…');
  const retry=t=>{netText(t+' Пробую снова…');conn=null;setTimeout(go,4000)};
  let peer=null;
  function go(){
    if(peer)peer.destroy();
    loadPeer().then(()=>{
      peer=new Peer();let done=false;const fail=t=>{if(!done){done=true;retry(t)}};
      peer.on('error',e=>fail(e.type==='peer-unavailable'?'Комната не найдена.':'Связь: '+e.type+'.'));
      peer.on('open',()=>{
        conn=peer.connect(PREFIX+code,{reliable:true});
        Object.keys(pimgs).forEach(k=>delete pimgs[k]);
        conn.on('open',()=>{netText('Подключился. Выбери героя.');if(me)send({c:'pick',id:me})});
        conn.on('data',d=>{if(d.t==='lobby'){if(!me||d.msg){me='';lobby(d.heroes,d.msg)}}else if(d.t==='state')onState(d);else if(d.t==='deny')netText('⚠ '+d.msg)});
        conn.on('close',()=>fail('Связь с ведущим пропала.'));
      });
    }).catch(e=>retry('Не получилось: '+e.message+'.'));
  }
  go();
}

syncInputs();renderAll(true);renderLog();renderBest();
if(isPlayer)join(ROOM);else if(sessionStorage.getItem('dnd-room'))openRoom(sessionStorage.getItem('dnd-room'));
</script>
</body>
</html>
