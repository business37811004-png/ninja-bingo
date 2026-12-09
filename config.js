<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>NINJA BINGO 抽選機</title>
<meta name="robots" content="noindex">
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🥷</text></svg>">
<style>
:root{
  --bg:#fcfaf5;
  --panel:#ffffff;
  --ink:#1e293b;
  --mut:#64748b;
  --gold:#f59e0b;
  --navy:#1b2a4a;
  --line:#cbd5e1;
  --stage1:#243b6b;
  --stage2:#0f172a;
  --stext:#f8fafc;
  color-scheme:light;
  box-sizing:border-box;
  padding-top:env(safe-area-inset-top,0px);
  padding-bottom:env(safe-area-inset-bottom,0px);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    --bg:#0b1120;
    --panel:#131c31;
    --ink:#f8fafc;
    --mut:#94a3b8;
    --gold:#fbbf24;
    --line:#334155;
    color-scheme:dark;
  }
}
:root[data-theme="dark"]{
  --bg:#0b1120;
  --panel:#131c31;
  --ink:#f8fafc;
  --mut:#94a3b8;
  --gold:#fbbf24;
  --line:#334155;
  color-scheme:dark;
}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
*{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}

body{
  background-color:var(--bg);
  color:var(--ink);
  font-family:"Hiragino Maru Gothic ProN","Hiragino Kaku Gothic ProN","Yu Gothic",Meiryo,sans-serif;
  max-width:760px;
  margin:0 auto;
  padding:10px 12px 48px;
  min-height:100dvh;
  background-image:
    radial-gradient(circle at 12% 8%, rgba(244,114,182,.14) 0 18px, transparent 19px),
    radial-gradient(circle at 88% 14%, rgba(244,114,182,.14) 0 14px, transparent 15px),
    radial-gradient(circle at 6% 48%, rgba(27,42,74,.06) 0 12px, transparent 13px),
    radial-gradient(circle at 94% 55%, rgba(244,114,182,.12) 0 16px, transparent 17px),
    radial-gradient(circle at 15% 88%, rgba(244,114,182,.12) 0 15px, transparent 16px);
}

#topPing{
  position:fixed;
  top:0;left:0;right:0;
  z-index:2147483647;
  background:#dc2626;
  color:#fff;
  font-size:12px;
  font-weight:900;
  text-align:center;
  padding:4px 8px;
}

#startScreen{
  position:fixed;
  inset:0;
  z-index:500;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  padding:20px;
  text-align:center;
  background:
    radial-gradient(circle at 15% 15%, rgba(244,114,182,.22) 0 24px, transparent 25px),
    radial-gradient(circle at 85% 20%, rgba(251,191,36,.22) 0 20px, transparent 21px),
    radial-gradient(circle at 20% 85%, rgba(56,189,248,.18) 0 22px, transparent 23px),
    var(--bg);
}
#startScreen.hide{display:none!important;pointer-events:none!important}
.start-box{
  position:relative;
  z-index:501;
  width:100%;
  max-width:420px;
  background:var(--panel);
  border:3px solid #1e293b;
  box-shadow:0 0 0 3px var(--gold), 0 14px 32px rgba(15,23,42,.22);
  border-radius:24px;
  padding:24px 20px;
}
.start-ninjas{
  display:flex;
  justify-content:center;
  gap:10px;
  margin-bottom:14px;
}
.start-ninjas svg{animation:jmp .7s ease-in-out infinite alternate}
.start-ninjas svg:nth-child(2){animation-delay:.15s}
.start-ninjas svg:nth-child(3){animation-delay:.3s}
.start-ninjas svg:nth-child(4){animation-delay:.45s}
.start-title{
  font-size:clamp(1.7rem,7.5vw,2.5rem);
  font-weight:900;
  letter-spacing:.08em;
  color:var(--navy);
  line-height:1.15;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .start-title{color:#fde68a}}
.start-sub{
  margin-top:8px;
  font-size:.86rem;
  color:var(--mut);
  font-weight:700;
  line-height:1.5;
}
#startBtn{
  position:relative;
  z-index:502;
  margin-top:20px;
  width:100%;
  height:60px;
  border:3px solid #1e293b;
  border-radius:18px;
  background:linear-gradient(180deg,#fbbf24,#f59e0b);
  color:#1e293b;
  font-size:1.3rem;
  font-weight:900;
  letter-spacing:.06em;
  cursor:pointer;
  touch-action:manipulation;
  box-shadow:0 5px 0 #1e293b;
}
#startBtn:active{transform:translateY(4px);box-shadow:0 1px 0 #1e293b}

.scroll-wrap{padding:0 12px;margin-top:24px}
.title{
  background:linear-gradient(180deg,#253963 0%,#162340 100%);
  border:3px solid #0f172a;
  border-radius:6px;
  color:#fff;
  text-align:center;
  padding:8px 12px 10px;
  position:relative;
  box-shadow:0 4px 0 rgba(15,23,42,.22);
}
.title:before,.title:after{
  content:"";
  position:absolute;
  top:-6px;bottom:-6px;width:15px;
  background:linear-gradient(90deg,#9a6b32,#d4a359 45%,#7c5221);
  border:2.5px solid #0f172a;border-radius:6px;
}
.title:before{left:-10px}.title:after{right:-10px}
.title h1{font-size:clamp(1.45rem,6.5vw,2.25rem);letter-spacing:.1em;font-weight:900;line-height:1.1}
.title small{display:block;color:#fde68a;font-weight:800;font-size:.65rem;letter-spacing:.2em;margin-bottom:2px}

.stage{
  margin-top:10px;
  position:relative;
  height:clamp(260px,44vh,370px);
  border-radius:20px;
  overflow:hidden;
  background:
    radial-gradient(circle at 84% 18%,#fef08a 0 16px,rgba(254,240,138,.2) 17px 26px,transparent 27px),
    linear-gradient(180deg,var(--stage1),var(--stage2));
  border:3px solid #1e293b;
  box-shadow:0 0 0 3px #fbbf24, 0 8px 20px rgba(15,23,42,.18);
}
.stage:after{
  content:"";
  position:absolute;left:0;right:0;bottom:0;height:22%;
  background:
    radial-gradient(circle at 100% 150%, transparent 24%, rgba(255,255,255,.16) 25%, rgba(255,255,255,.16) 28%, transparent 29%, transparent 36%, rgba(56,189,248,.25) 37%, rgba(56,189,248,.25) 40%, transparent 41%) 0 0 / 40px 20px,
    radial-gradient(circle at 0 150%, transparent 24%, rgba(255,255,255,.16) 25%, rgba(255,255,255,.16) 28%, transparent 29%, transparent 36%, rgba(56,189,248,.25) 37%, rgba(56,189,248,.25) 40%, transparent 41%) 20px 10px / 40px 20px;
  opacity:.85;pointer-events:none;
}
#fx,#idle{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
#idle{flex-direction:column;gap:8px;color:var(--stext);font-weight:800;text-align:center;font-size:.95rem;text-shadow:0 2px 4px rgba(0,0,0,.5)}
#idle svg{width:76px;animation:spin 8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.abs{position:absolute}
.boom{position:absolute;font-weight:900;font-size:2rem;color:#fde047;-webkit-text-stroke:1.5px #7c2d12;paint-order:stroke fill;pointer-events:none;z-index:5}

.card{
  position:absolute;z-index:6;width:min(90%,360px);
  background:var(--panel);color:var(--ink);
  border:3.5px solid var(--c,#fbbf24);
  box-shadow:inset 0 0 0 3px var(--bg-soft,rgba(251,191,36,.15)), 0 12px 28px rgba(0,0,0,.45);
  border-radius:18px;padding:14px;display:none;align-items:center;gap:12px;
}
.card .nin{width:74px;flex-shrink:0}
.card .uni{font-weight:900;font-size:1.25rem;color:var(--c)}
.card .en{font-size:.68rem;color:var(--mut);line-height:1.25;font-weight:700}
.card .nat{font-size:clamp(1.35rem,6.2vw,1.95rem);font-weight:900;line-height:1.15;margin-top:3px}

.ctrl{margin-top:10px;display:flex;flex-direction:column;gap:8px}
.row{display:flex;gap:8px;align-items:stretch;justify-content:center}
.row button{min-width:0;cursor:pointer;font-weight:900;touch-action:manipulation}
#go{
  flex:1.4;height:56px;
  border:3px solid #1e293b;border-radius:16px;
  background:linear-gradient(180deg,#fbbf24,#f59e0b);
  color:#1e293b;font-size:1.6rem;
  box-shadow:0 4px 0 #1e293b;
}
#go:active:not(:disabled){transform:translateY(3px);box-shadow:0 1px 0 #1e293b}
#go:disabled{opacity:.55}
#cg{
  width:54px;height:56px;flex-shrink:0;
  border:3px solid #1e293b;border-radius:16px;
  background:linear-gradient(135deg,#f472b6,#ec4899);
  color:#fff;font-size:1.35rem;
  box-shadow:0 4px 0 #1e293b;
}
#cg:active{transform:translateY(3px);box-shadow:0 1px 0 #1e293b}
#gear{
  width:52px;height:56px;flex-shrink:0;
  border-radius:16px;border:2.5px solid #1e293b;
  background:var(--panel);font-size:1.25rem;
  box-shadow:0 3px 0 rgba(30,41,59,.2);
}
#reset{
  width:52px;height:56px;flex-shrink:0;
  border-radius:16px;border:2.5px solid #1e293b;
  background:var(--panel);color:#dc2626;font-size:1.1rem;
  box-shadow:0 3px 0 rgba(30,41,59,.2);
}

.stat-line{
  display:flex;justify-content:space-between;align-items:center;
  font-size:.8rem;color:var(--mut);font-weight:800;padding:0 2px;
}
.stat-line b{
  color:var(--navy);background:#fef3c7;padding:1px 8px;
  border-radius:999px;border:1.5px solid #f59e0b;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .stat-line b{color:#fbbf24;background:rgba(251,191,36,.15)}}

.board{margin-top:8px;display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media (min-width:600px){.board{grid-template-columns:repeat(4,1fr)}}
.pn{
  background:var(--bg-soft,var(--panel));
  border:3px solid var(--c);
  box-shadow:inset 0 0 0 2px #fff, 0 3px 0 rgba(15,23,42,.12);
  border-radius:16px;padding:8px;
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]) .pn{box-shadow:inset 0 0 0 2px rgba(255,255,255,.12), 0 3px 0 rgba(0,0,0,.3)}
}
.pn h3{
  font-size:.85rem;color:#fff;background:var(--c);
  border:2px solid rgba(15,23,42,.25);border-radius:10px;
  padding:4px 8px;display:flex;justify-content:space-between;align-items:center;
  font-weight:900;text-shadow:0 1px 2px rgba(0,0,0,.45);
}
.chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
.chips i{
  font-style:normal;min-width:34px;height:30px;
  display:grid;place-items:center;font-size:.74rem;font-weight:900;
  color:var(--ink);background:rgba(255,255,255,.8);
  border-radius:8px;border:1.5px solid var(--c);opacity:.58;transition:.25s;
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]) .chips i{background:rgba(15,23,42,.6)}
}
.chips i.d{
  color:#fff;opacity:1;background:var(--c);border-color:#0f172a;
  text-shadow:0 1px 2px rgba(0,0,0,.55);box-shadow:0 2px 0 rgba(15,23,42,.25);
}
.chips i.l{animation:pl 1.2s infinite;box-shadow:0 0 0 2px #fbbf24, 0 3px 8px rgba(0,0,0,.3)}
@keyframes pl{50%{transform:scale(1.22)}}

body:not(.host) .host-only{display:none!important}
body.host:not(.authed) .host-only{display:none!important}
body.host .viewer-only{display:none}
.vnote{
  text-align:center;font-size:.82rem;font-weight:800;color:var(--ink);
  background:var(--panel);padding:8px 10px;border:2px solid #1e293b;
  border-radius:12px;box-shadow:0 3px 0 rgba(30,41,59,.15);
}

.ov{position:fixed;inset:0;background:rgba(15,23,42,.65);display:none;align-items:center;justify-content:center;padding:16px;z-index:50}
.ov.open{display:flex!important;pointer-events:auto!important}

body.host #startScreen{display:none!important;pointer-events:none!important}
body.host:not(.authed) #login{
  display:flex!important;
  position:fixed!important;
  inset:0!important;
  z-index:2147483646!important;
  background:#0f172a!important;
  pointer-events:auto!important;
}
body.host.authed #login{display:none!important;pointer-events:none!important}

#login .sheet{
  position:relative!important;
  z-index:2147483647!important;
  pointer-events:auto!important;
  touch-action:manipulation!important;
}
#login input,
#login button{
  position:relative!important;
  z-index:2147483647!important;
  pointer-events:auto!important;
  touch-action:manipulation!important;
}
.sheet{background:var(--panel);color:var(--ink);border:3px solid #1e293b;box-shadow:0 0 0 3px var(--gold),0 16px 32px rgba(0,0,0,.3);border-radius:20px;padding:18px;width:100%;max-width:380px}
.sheet-top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}
.sheet h2{font-size:1.05rem;font-weight:900}
.ver-badge{font-size:.7rem;font-weight:900;background:#fde68a;color:#1e293b;padding:2px 7px;border-radius:999px}
.sheet p{font-size:.78rem;color:var(--mut);margin-bottom:12px}
.modes{display:flex;flex-direction:column;gap:6px;max-height:50vh;overflow-y:auto}
.modes button{text-align:left;padding:10px 12px;border-radius:12px;border:2px solid var(--line);background:var(--panel);color:var(--ink);font-weight:800;font-size:.86rem;cursor:pointer}
.modes button.on{border-color:var(--gold);background:rgba(251,191,36,.2)}
.skip-box{
  margin-top:12px;padding:10px 12px;border-radius:12px;
  border:2px solid var(--line);background:rgba(251,191,36,.08);
  display:flex;align-items:center;justify-content:space-between;gap:10px;
}
.skip-label{font-size:.84rem;font-weight:900;line-height:1.3}
.skip-sub{display:block;font-size:.7rem;font-weight:700;color:var(--mut)}
.skip-box input[type="checkbox"]{width:22px;height:22px;accent-color:#f59e0b;cursor:pointer;flex-shrink:0}
.sheet .x{margin-top:12px;width:100%;height:48px;border:2.5px solid #1e293b;border-radius:12px;background:#fbbf24;color:#1e293b;font-weight:900;font-size:1rem;cursor:pointer;touch-action:manipulation;box-shadow:0 3px 0 #1e293b}
.sheet .x:active{transform:translateY(2px);box-shadow:0 1px 0 #1e293b}
.ov input{width:100%;height:48px;border-radius:12px;border:2px solid #1e293b;padding:0 12px;font-size:1rem;background:var(--bg);color:var(--ink);touch-action:manipulation}
.ov .row2{display:flex;gap:8px;margin-top:12px}.ov .row2 .x{margin-top:0}
#loginMsg{color:#dc2626;font-size:.82rem;font-weight:800;min-height:1.4em;margin-top:8px;word-break:break-word;line-height:1.35}

#party{position:fixed;inset:0;z-index:90;background:radial-gradient(circle,rgba(36,59,107,.95),rgba(11,18,36,.98));display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;overflow:hidden;padding:16px;cursor:pointer}
#party.on{display:flex}
#party .bn{font-size:clamp(3.2rem,18vw,7.2rem);font-weight:900;color:#fde047;-webkit-text-stroke:3px #b45309;paint-order:stroke fill;animation:bn 1s ease-in-out infinite alternate}
@keyframes bn{from{transform:scale(.92) rotate(-3deg)}to{transform:scale(1.08) rotate(3deg)}}
#party .sub{font-size:1.3rem;font-weight:900;color:#fbcfe8;margin-top:8px}
#party .ns{display:flex;gap:10px;margin-top:22px}
#party .ns svg{animation:jmp .6s ease-in-out infinite alternate}
#party .ns svg:nth-child(2){animation-delay:.15s}#party .ns svg:nth-child(3){animation-delay:.3s}#party .ns svg:nth-child(4){animation-delay:.45s}
@keyframes jmp{to{transform:translateY(-28px) rotate(8deg)}}
#party small{margin-top:24px;opacity:.75;font-size:.78rem}

#debugBar{
  position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483647;
  background:#111827;color:#fde047;font-size:12px;font-weight:700;
  padding:6px 10px;border-radius:8px;display:none;word-break:break-all;
  box-shadow:0 4px 12px rgba(0,0,0,.35);
}

@media (prefers-reduced-motion:reduce){#idle svg,.start-ninjas svg,#party .ns svg,#party .bn{animation:none}}
</style>
</head>
<body>

<div id="topPing">変更反映テストOK</div>
<div id="debugBar"></div>
<script>
if (window.location.hash.includes('host')) {
  document.body.classList.add('host');
}
window.__showErr = function(msg){
  const el = document.getElementById('debugBar');
  if(!el) return;
  if(!msg){ el.style.display = 'none'; el.textContent = ''; return; }
  el.style.display = 'block';
  el.textContent = msg;
};
window.addEventListener('error', function(e){
  window.__showErr('JS Error: ' + (e.message || '') + ' @' + (e.lineno || ''));
});
window.addEventListener('unhandledrejection', function(e){
  const r = e.reason;
  window.__showErr('Promise Error: ' + (r?.message || String(r)));
});
</script>

<div id="startScreen">
  <div class="start-box">
    <div class="start-ninjas" id="startNinjas"></div>
    <div class="start-title">NINJA BINGO</div>
    <div class="start-sub">大学 × 国籍の忍者を集めてビンゴを目指そう！</div>
    <button type="button" id="startBtn" onclick="window.__dismissStartScreen && window.__dismissStartScreen()">Let's Bingo!</button>
  </div>
</div>

<div class="scroll-wrap">
  <div class="title"><small>SHINOBI DRAW MACHINE</small><h1>NINJA BINGO</h1></div>
</div>

<div class="stage" id="stage">
  <div id="idle"><svg viewBox="0 0 64 64"><use href="#star"/></svg>忍者を呼び出すのを待っています</div>
  <div id="fx"></div>
  <div class="card" id="card"></div>
</div>

<div class="ctrl">
  <div class="row host-only">
    <button type="button" id="go" aria-label="抽選" title="抽選">🥷</button>
    <button type="button" id="cg" aria-label="ビンゴお祝い" title="ビンゴお祝い">🎁</button>
    <button type="button" id="gear" aria-label="設定" title="設定">⚙️</button>
    <button type="button" id="reset" aria-label="リセット" title="リセット">🔄</button>
  </div>
  <div class="vnote viewer-only">運営の抽選とパネルがリアルタイムで同期されます</div>
  <div class="stat-line">
    <span>出た人数 <b id="cnt">0</b> / <span id="tot"></span></span>
    <span id="st">初期化中...</span>
  </div>
</div>

<div class="board" id="board"></div>

<div class="ov" id="ov">
  <div class="sheet">
    <h2>⚙️ 設定</h2>
    <p>抽選演出の選択と、演出スキップの切り替えができます。</p>
    <div class="modes" id="modes">
      <button type="button" data-m="rand" class="on">🎲 おまかせ（毎回ランダム）</button>
      <button type="button" data-m="star">🌀 手裏剣を投げる</button>
      <button type="button" data-m="chest">🎁 宝箱を開ける</button>
      <button type="button" data-m="smoke">💨 巻物と煙</button>
      <button type="button" data-m="fight">⚔️ 忍者バトル</button>
      <button type="button" data-m="fire">🔥 火遁の術</button>
      <button type="button" data-m="thunder">⚡ 稲妻</button>
      <button type="button" data-m="drum">🥁 和太鼓</button>
      <button type="button" data-m="clone">👥 分身の術</button>
    </div>
    <div class="skip-box">
      <label for="skipAnim" class="skip-label">
        ⚡ 抽選・お祝い演出をスキップ
        <span class="skip-sub">オンにすると演出を飛ばして即座に表示します</span>
      </label>
      <input type="checkbox" id="skipAnim">
    </div>
    <button type="button" class="x" id="closeOv">とじる</button>
  </div>
</div>

<div class="ov" id="login">
  <form class="sheet" id="loginForm" onsubmit="return false;">
    <div class="sheet-top">
      <h2>🔒 運営ログイン</h2>
      <span class="ver-badge">v4</span>
    </div>
    <p>運営用パスワードを入力してください（host@ninja-bingo.example）。</p>
    <input type="password" id="pw" autocomplete="current-password" placeholder="パスワード">
    <div id="loginMsg"></div>
    <div class="row2">
      <button type="submit" id="loginGo" class="x">ログイン</button>
    </div>
  </form>
</div>

<script>
(function(){
  function setStatusText(msg){
    var m = document.getElementById('loginMsg');
    if(m){ m.style.display = 'block'; m.style.color = '#dc2626'; m.textContent = msg; }
    if(window.__showErr){ window.__showErr(msg); }
  }

  var running = false;
  window.__doHostLogin = async function(e){
    if(e && e.preventDefault) e.preventDefault();
    if(running) return;
    running = true;

    var pwEl = document.getElementById('pw');
    var btnEl = document.getElementById('loginGo');
    var pw = pwEl ? pwEl.value : '';
    setStatusText('押されました / 文字数:' + pw.length);

    if(!pw){
      setStatusText('パスワードを入力してください');
      running = false;
      return;
    }

    var cfg = window.__APPWRITE_CFG;
    if(!cfg || !cfg.endpoint || !cfg.projectId || !cfg.hostEmail){
      setStatusText('設定（config.js）が読み込まれていません');
      running = false;
      return;
    }

    try{
      if(btnEl){ btnEl.disabled = true; btnEl.textContent = 'ログイン中...'; }
      setStatusText('Appwrite SDK 読み込み中...');
      var appwrite = await import('https://cdn.jsdelivr.net/npm/appwrite@16.0.2/+esm');
      var client = new appwrite.Client()
        .setEndpoint(cfg.endpoint)
        .setProject(cfg.projectId);
      var account = new appwrite.Account(client);

      setStatusText('セッション作成中...');
      try{ await account.deleteSession('current'); }catch(_){}
      await account.createEmailPasswordSession(cfg.hostEmail, pw);

      if(pwEl) pwEl.value = '';
      if(window.__onHostLoginSuccess){
        await window.__onHostLoginSuccess(client, account, appwrite);
      } else {
        document.body.classList.add('authed');
        var loginOv = document.getElementById('login');
        if(loginOv) loginOv.classList.remove('open');
      }
      setStatusText('');
      if(window.__showErr) window.__showErr('');
    }catch(err){
      setStatusText('ログイン失敗: ' + (err && (err.message || err.code) ? (err.message || err.code) : String(err)));
    }finally{
      running = false;
      if(btnEl){ btnEl.disabled = false; btnEl.textContent = 'ログイン'; }
    }
  };

  var form = document.getElementById('loginForm');
  if(form){
    form.addEventListener('submit', window.__doHostLogin);
  }
  var loginBtn = document.getElementById('loginGo');
  if(loginBtn){
    loginBtn.addEventListener('click', window.__doHostLogin);
    loginBtn.addEventListener('pointerup', window.__doHostLogin);
  }
})();
</script>

<div id="party">
  <div class="bn">BINGO!!</div>
  <div class="sub">🎉 おめでとうございます！ 🎉</div>
  <div class="ns" id="ns"></div>
  <small>タップで閉じる</small>
</div>

<svg width="0" height="0" style="position:absolute">
  <defs>
    <g id="star">
      <path d="M32 2L38 26L62 32L38 38L32 62L26 38L2 32L26 26Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="6" fill="#0f172a"/>
    </g>
  </defs>
</svg>

<script>
window.__dismissStartScreen = function() {
  const s = document.getElementById('startScreen');
  if (s) {
    s.classList.add('hide');
    s.style.display = 'none';
    s.style.pointerEvents = 'none';
  }
  if (window.location.hash.includes('host') && !document.body.classList.contains('authed')) {
    const l = document.getElementById('login');
    if (l) {
      l.style.zIndex = '2147483647';
      l.style.pointerEvents = 'auto';
      l.classList.add('open');
      const pw = document.getElementById('pw');
      if (pw) setTimeout(() => pw.focus(), 60);
    }
  }
};
(function bindImmediateStart(){
  const btn = document.getElementById('startBtn');
  if (btn) {
    btn.addEventListener('click', window.__dismissStartScreen);
  }
})();
</script>

<script type="module">
import APPWRITE_CFG from './config.js';
window.__APPWRITE_CFG = APPWRITE_CFG;

const HOST = window.location.hash.includes('host');
document.body.classList.remove('host', 'viewer');
document.body.classList.add(HOST ? 'host' : 'viewer');

const D = [
  ['南山','Nanzan University','#e11d48','Malaysia,Japan,USA,Peru','rgba(244,63,94,.11)'],
  ['名工大','Nagoya Institute of Technology','#2563eb','China,Cambodia,South Africa,Japan,Nigeria,China,Pakistan,Pakistan,Japan,Japan,Bangladesh,Bangladesh,China,Indonesia,Gambia,Uganda,Morocco,China,Malaysia,Malaysia,China,France,Brazil,Japan,Japan','rgba(59,130,246,.11)'],
  ['名大','Nagoya University','#16a34a','China,Bangladesh,Poland,China,Philippines,South Korea,USA,Germany,Indonesia,South Korea,Pakistan,Uzbekistan,Mongolia,Indonesia,Vietnam,USA,Holland,Kazakhstan,Mongolia,Italy,China','rgba(34,197,94,.11)'],
  ['岐阜＆豊橋','Gifu Univ. & Toyohashi Univ. of Technology','#d97706','Ghana,Philippines,India,Tanzania,Indonesia,Indonesia,Indonesia,China,Timor Leste,Bangladesh,China,Bangladesh,Ethiopia,Malaysia','rgba(234,179,8,.14)']
];
const B = D.flatMap((d,k) => [...new Set(d[3].split(','))].map((n,i) => ({k,n,id:k+'-'+i})));
let drawn = [], busy = false, mode = 'rand', skipMode = false;
const $ = s => document.querySelector(s), stage = $('#stage'), fx = $('#fx'), card = $('#card'), idle = $('#idle');

const I = {China:'CN',Cambodia:'KH','South Africa':'ZA',Japan:'JP',Nigeria:'NG',Pakistan:'PK',Bangladesh:'BD',Indonesia:'ID',Gambia:'GM',Uganda:'UG',Morocco:'MA',Malaysia:'MY',France:'FR',Brazil:'BR',USA:'US',Peru:'PE',Ghana:'GH',Philippines:'PH',India:'IN',Tanzania:'TZ','Timor Leste':'TL',Ethiopia:'ET',Poland:'PL','South Korea':'KR',Germany:'DE',Uzbekistan:'UZ',Mongolia:'MN',Vietnam:'VN',Holland:'NL',Kazakhstan:'KZ',Italy:'IT'};
const R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const Hs=(...c)=>c.map((f,i)=>R(0,i*20/c.length,30,20/c.length+.1,f)).join('');
const Vs=(...c)=>c.map((f,i)=>R(i*30/c.length,0,30/c.length+.1,20,f)).join('');
const Ci=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const S=(x,y,r,f,e='')=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.4:r;p+=(x+Math.cos(a)*q).toFixed(1)+','+(y+Math.sin(a)*q).toFixed(1)+' '}return `<polygon points="${p}" fill="${f}" ${e}/>`};
const P=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const L=(d,s,w)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"/>`;
const ST=(n,a,b)=>Array.from({length:n},(_,i)=>R(0,i*20/n,30,20/n+.1,i%2?b:a)).join('');
const FL={
CN:R(0,0,30,20,'#de2910')+S(5,5,3.4,'#ffde00')+S(10,2,1,'#ffde00')+S(12,4.5,1,'#ffde00')+S(12,7.5,1,'#ffde00')+S(10,10,1,'#ffde00'),
KH:R(0,0,30,20,'#032ea1')+R(0,5,30,10,'#e00025')+P('M8 14V11H10V9H12V7H14V5H16V7H18V9H20V11H22V14Z','#fff'),
ZA:R(0,0,30,10,'#de3831')+R(0,10,30,10,'#002395')+L('M0 1L11 10L0 19M11 10H30','#fff',6.5)+L('M0 1L11 10L0 19M11 10H30','#007a4d',3.6)+P('M0 4V16L8 10Z','#000'),
JP:R(0,0,30,20,'#fff')+Ci(15,10,6,'#bc002d'),
NG:Vs('#008751','#fff','#008751'),
PK:R(0,0,30,20,'#01411c')+R(0,0,7.5,20,'#fff')+Ci(19,10,5.2,'#fff')+Ci(20.6,9,4.4,'#01411c')+S(23,7.5,2,'#fff'),
BD:R(0,0,30,20,'#006a4e')+Ci(13,10,6,'#f42a41'),
ID:Hs('#ce1126','#fff'),
GM:R(0,0,30,6.6,'#ce1126')+R(0,6.6,30,6.8,'#fff')+R(0,7.6,30,4.8,'#0c1c8c')+R(0,13.4,30,6.6,'#3a7728'),
UG:Hs('#000','#fcdc04','#d90000','#000','#fcdc04','#d90000')+Ci(15,10,4.5,'#fff')+Ci(15,10,2.2,'#000'),
MA:R(0,0,30,20,'#c1272d')+S(15,10,5.5,'none','stroke="#006233" stroke-width="1"'),
MY:ST(14,'#cc0001','#fff')+R(0,0,15,10.7,'#010066')+Ci(5.5,5.3,3.3,'#fc0')+Ci(6.5,5.3,2.7,'#010066')+S(10.5,5.3,2.2,'#fc0'),
FR:Vs('#0055a4','#fff','#ef4135'),
BR:R(0,0,30,20,'#009c3b')+P('M15 1.5L28 10L15 18.5L2 10Z','#ffdf00')+Ci(15,10,4.6,'#002776'),
US:ST(13,'#b22234','#fff')+R(0,0,12,10.8,'#3c3b6e')+[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>Ci(1.6+c*2.2,1.6+r*2.4,.55,'#fff')).join('')).join(''),
PE:R(0,0,30,20,'#d91023')+R(7.5,0,15,20,'#fff'),
GH:Hs('#ce1126','#fcd116','#006b3f')+S(15,10.3,3.6,'#000'),
PH:R(0,0,30,10,'#0038a8')+R(0,10,30,10,'#ce1126')+P('M0 0L17 10L0 20Z','#fff')+Ci(5,10,2.2,'#fcd116'),
IN:Hs('#ff9933','#fff','#138808')+Ci(15,10,2.4,'none','stroke="#000080" stroke-width=".5"'),
TZ:R(0,0,30,20,'#1eb53a')+P('M0 20L30 0V20Z','#00a3dd')+L('M0 20L30 0','#fcd116',7)+L('M0 20L30 0','#000',4.6),
TL:R(0,0,30,20,'#dc241f')+P('M0 0L19 10L0 20Z','#ffc726')+P('M0 0L9.5 10L0 20Z','#000')+S(3.2,10,2,'#fff'),
ET:Hs('#078930','#fcdd09','#da121a')+Ci(15,10,4.2,'#0f47af')+S(15,10,3,'#fcdd09'),
PL:Hs('#fff','#dc143c'),
KR:R(0,0,30,20,'#fff')+Ci(15,10,4,'#cd2e3a')+P('M11 10A4 4 0 0 0 19 10A2 2 0 0 0 15 10A2 2 0 0 1 11 10Z','#0047a0')+L('M3 3.5L6 2M3.8 5L6.8 3.5M24 17.5L27 16M23.2 16L26.2 14.5','#000',1),
DE:Hs('#000','#d00','#ffce00'),
UZ:R(0,0,30,6.4,'#0099b5')+R(0,6.4,30,.5,'#ce1126')+R(0,6.9,30,6.2,'#fff')+R(0,13.1,30,.5,'#ce1126')+R(0,13.6,30,6.4,'#1eb53a')+Ci(4,3.2,2,'#fff')+Ci(4.8,3.2,1.7,'#0099b5'),
MN:Vs('#c4272f','#015197','#c4272f')+R(4.5,6,1.5,8,'#f9cf02')+Ci(5.25,5,1,'#f9cf02'),
VN:R(0,0,30,20,'#da251d')+S(15,10.5,6.5,'#ff0'),
NL:Hs('#ae1c28','#fff','#21468b'),
KZ:R(0,0,30,20,'#00afca')+Ci(15,8,3.6,'#fec50c')+P('M7 14Q15 11 23 14Q15 17 7 14Z','#fec50c'),
IT:Vs('#009246','#fff','#ce2b37')};
const flag=(n,w=34)=>`<svg viewBox="0 0 30 20" width="${w}" height="${w*2/3}" style="vertical-align:middle;border-radius:3px;border:1px solid rgba(0,0,0,.3);box-shadow:0 1px 3px rgba(0,0,0,.3)">${FL[I[n]]||''}</svg>`;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const ninja=(c,s=64)=>`<svg class="nin" width="${s}" viewBox="0 0 64 64"><circle cx="32" cy="34" r="26" fill="${c}" stroke="#0a1228" stroke-width="3"/><rect x="10" y="26" width="44" height="16" rx="8" fill="#f3d9b1" stroke="#0a1228" stroke-width="2"/><circle cx="23" cy="34" r="3.5" fill="#0a1228"/><circle cx="41" cy="34" r="3.5" fill="#0a1228"/><circle cx="24" cy="33" r="1.1" fill="#fff"/><circle cx="42" cy="33" r="1.1" fill="#fff"/><rect x="8" y="17" width="48" height="6" fill="#e5e7eb" stroke="#0a1228" stroke-width="2"/><path d="M56 20l7 -5M56 20l6 6" stroke="#e5e7eb" stroke-width="3" stroke-linecap="round"/></svg>`;
const star=(c='#cbd5e1',s=46)=>`<svg width="${s}" height="${s}" viewBox="0 0 64 64"><path d="M32 2L38 26L62 32L38 38L32 62L26 38L2 32L26 26Z" fill="${c}" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="32" r="6" fill="#0f172a"/></svg>`;
function put(html,css){const d=document.createElement('div');d.className='abs';d.style.cssText=css||'';d.innerHTML=html;fx.appendChild(d);return d}
function boom(t,x,y){const b=document.createElement('div');b.className='boom';b.textContent=t;b.style.left=x;b.style.top=y;fx.appendChild(b);b.animate([{transform:'scale(.2) rotate(-12deg)',opacity:0},{transform:'scale(1.3) rotate(-6deg)',opacity:1,offset:.4},{transform:'scale(1) rotate(-6deg)',opacity:1}],{duration:380,fill:'forwards'});return b}
const dist=(a,b)=>{const p=a.getBoundingClientRect(),q=b.getBoundingClientRect();return[q.left+q.width/2-p.left-p.width/2,q.top+q.height/2-p.top-p.height/2]};

const A = {
async star(b){
  const t=put('<div style="width:104px;height:104px;border-radius:50%;background:radial-gradient(#ef4444 0 14%,#fff 15% 30%,#ef4444 31% 46%,#fff 47% 62%,#7c4a1d 63%);border:4px solid #3b2410;box-shadow:0 6px 0 #3b2410"></div>','right:9%;top:30%');
  const s=put(star(),'left:6%;top:48%');
  await wait(250);
  const [dx,dy]=dist(s,t);
  await s.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${dx*.5}px,${dy*.5-50}px) rotate(540deg)`},{transform:`translate(${dx}px,${dy}px) rotate(1080deg)`}],{duration:850,easing:'ease-in',fill:'forwards'}).finished;
  t.animate([{transform:'translateX(0)'},{transform:'translateX(-10px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:300});
  boom('ドスッ！','38%','18%');await wait(650);
},
async chest(b){
  const c=put('<svg width="150" viewBox="0 0 100 80"><rect x="10" y="34" width="80" height="40" rx="6" fill="#92400e" stroke="#3b2410" stroke-width="3"/><rect x="10" y="48" width="80" height="6" fill="#fbbf24"/><rect x="44" y="44" width="12" height="14" rx="3" fill="#fde68a" stroke="#3b2410" stroke-width="2"/></svg>','left:50%;top:48%;transform:translateX(-50%)');
  const lid=put('<svg width="150" viewBox="0 0 100 80"><path d="M10 34 Q10 6 50 6 Q90 6 90 34Z" fill="#b45309" stroke="#3b2410" stroke-width="3"/><rect x="10" y="26" width="80" height="6" fill="#fbbf24"/></svg>','left:50%;top:48%;transform:translateX(-50%);transform-origin:12% 100%');
  const g=[c,lid];
  await Promise.all(g.map(e=>e.animate([{transform:'translateX(-50%) rotate(0)'},{transform:'translateX(-56%) rotate(-5deg)'},{transform:'translateX(-44%) rotate(5deg)'},{transform:'translateX(-50%) rotate(0)'}],{duration:260,iterations:3}).finished));
  const ray=put('','left:50%;top:50%;width:420px;height:420px;margin:-210px;border-radius:50%;background:repeating-conic-gradient(rgba(253,224,71,.8) 0 8deg,transparent 8deg 20deg);mask:radial-gradient(circle,#000,transparent 70%);-webkit-mask:radial-gradient(circle,#000,transparent 70%);z-index:1');
  ray.animate([{transform:'scale(.1) rotate(0)',opacity:1},{transform:'scale(1.2) rotate(90deg)',opacity:0}],{duration:900});
  lid.animate([{transform:'translateX(-50%) rotate(0)'},{transform:'translateX(-50%) rotate(-65deg)'}],{duration:350,fill:'forwards'});
  boom('パカッ！','40%','10%');await wait(750);
},
async smoke(b){
  const sc=put('<div style="width:200px;height:64px;border-radius:12px;background:#f5e6bd;border:3px solid #7c4a1d;display:grid;place-items:center;font-weight:900;color:#7c2d12;letter-spacing:.3em">忍 術</div>','left:50%;top:44%;transform:translateX(-50%)');
  await sc.animate([{transform:'translateX(-50%) scaleX(.05)'},{transform:'translateX(-50%) scaleX(1)'}],{duration:500,fill:'forwards'}).finished;
  await wait(200);
  for(let i=0;i<11;i++){const s=put('','left:50%;top:50%;width:90px;height:90px;border-radius:50%;background:radial-gradient(#fff,#cbd5e1);z-index:4');const a=i/11*6.28,r=70+Math.random()*50;
    s.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r*.7}px)) scale(1.9)`,opacity:.95,offset:.55},{transform:`translate(calc(-50% + ${Math.cos(a)*r*1.4}px),calc(-50% + ${Math.sin(a)*r}px)) scale(2.4)`,opacity:0}],{duration:1100,fill:'forwards'})}
  sc.style.opacity=0;boom('ドロン！','38%','12%');await wait(650);
},
async fight(b){
  const col=D[b.k][2];
  const l=put(ninja('#1f2937',92),'left:-100px;top:42%'),r=put(ninja(col,92),'right:-100px;top:42%;transform:scaleX(-1)');
  await Promise.all([l.animate([{left:'-100px'},{left:'22%'}],{duration:450,easing:'ease-out',fill:'forwards'}).finished,r.animate([{right:'-100px'},{right:'22%'}],{duration:450,easing:'ease-out',fill:'forwards'}).finished]);
  const sp=put('<svg width="110" viewBox="0 0 64 64"><path d="M32 0L38 24L64 32L38 40L32 64L26 40L0 32L26 24Z" fill="#fde047" stroke="#f97316" stroke-width="3"/></svg>','left:50%;top:44%;margin-left:-55px;z-index:4');
  sp.animate([{transform:'scale(.1) rotate(0)'},{transform:'scale(1.4) rotate(90deg)',offset:.5},{transform:'scale(.4) rotate(180deg)',opacity:0}],{duration:600});
  boom('キィン！','36%','12%');
  stage.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:260,iterations:2});
  await wait(500);l.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX(-120px) rotate(-30deg)',opacity:0}],{duration:400,fill:'forwards'});await wait(550);
},
async fire(b){
  for(let i=0;i<16;i++){const f=put('🔥',`left:${4+Math.random()*88}%;bottom:-40px;font-size:${28+Math.random()*34}px;z-index:2`);f.animate([{transform:'translateY(0) scale(.6)',opacity:1},{transform:`translateY(-${120+Math.random()*120}px) scale(1.3)`,opacity:0}],{duration:900+Math.random()*500,delay:i*50,fill:'forwards',easing:'ease-out'})}
  boom('火遁！','40%','18%');await wait(1300);
},
async thunder(b){
  const bolt=put('<svg width="90" height="220" viewBox="0 0 60 150"><path d="M38 0L8 80H28L14 150L52 60H32Z" fill="#fde047" stroke="#fff" stroke-width="3"/></svg>','left:50%;top:-10px;margin-left:-45px;z-index:3;opacity:0');
  const fl=put('','inset:0;background:#fff;opacity:0;z-index:4');
  for(let i=0;i<3;i++){fl.animate([{opacity:0},{opacity:.9},{opacity:0}],{duration:180});bolt.animate([{opacity:0},{opacity:1},{opacity:0}],{duration:180});await wait(260)}
  boom('ピシャーン！','30%','50%');stage.animate([{transform:'translateX(0)'},{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'translateX(0)'}],{duration:260,iterations:2});await wait(550);
},
async drum(b){
  const d=put('<svg width="150" viewBox="0 0 100 90"><ellipse cx="50" cy="20" rx="42" ry="14" fill="#f5e6bd" stroke="#3b2410" stroke-width="3"/><path d="M8 20V62Q50 82 92 62V20Q50 40 8 20Z" fill="#b91c1c" stroke="#3b2410" stroke-width="3"/><circle cx="50" cy="20" r="6" fill="#d97706"/></svg>','left:50%;top:40%;margin-left:-75px');
  const w=['ドン！','ドン！','ドドン！'];
  for(let i=0;i<3;i++){d.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:240});
    const r=put('','left:50%;top:48%;width:120px;height:120px;margin:-60px;border:5px solid #fde047;border-radius:50%');r.animate([{transform:'scale(.4)',opacity:1},{transform:'scale(3)',opacity:0}],{duration:700});
    boom(w[i],`${14+i*26}%`,`${8+(i%2)*60}%`);await wait(420)}
  await wait(300);
},
async clone(b){
  const ring=put('','left:50%;top:50%;width:0;height:0'),cols=['#e11d48','#2563eb','#16a34a','#d97706'];
  for(let i=0;i<8;i++){const a=i/8*360,n=document.createElement('div');n.style.cssText=`position:absolute;left:-30px;top:-30px;transform:rotate(${a}deg) translateY(-85px) rotate(${-a}deg)`;n.innerHTML=ninja(cols[i%4],60);ring.appendChild(n)}
  ring.animate([{transform:'rotate(0) scale(.2)',opacity:0},{transform:'rotate(360deg) scale(1)',opacity:1,offset:.4},{transform:'rotate(1080deg) scale(1)',opacity:1,offset:.85},{transform:'rotate(1260deg) scale(.1)',opacity:0}],{duration:1900,fill:'forwards'});
  await wait(700);boom('分身の術！','30%','10%');await wait(1300);
}};

function reveal(b,quiet){
  const d=D[b.k];card.style.setProperty('--c',d[2]);card.style.setProperty('--bg-soft',d[4]);
  card.innerHTML=`${ninja(d[2],74)}<div><div class="uni">${d[0]}</div><div class="en">${d[1]}</div><div class="nat">${flag(b.n,36)} ${b.n}</div></div>`;
  card.style.display='flex';
  if(!quiet){
    card.animate([{transform:'scale(.2) rotate(-8deg)',opacity:0},{transform:'scale(1.12) rotate(2deg)',opacity:1,offset:.6},{transform:'scale(1) rotate(0)',opacity:1}],{duration:450,easing:'cubic-bezier(.2,.9,.3,1)'});
    confetti();
  }
}
function confetti(){
  for(let i=0;i<22;i++){
    const p=document.createElement('div');p.className='abs';p.textContent=['🌸','✨','⭐'][i%3];
    p.style.cssText=`left:${Math.random()*100}%;top:-10px;font-size:${14+Math.random()*12}px;z-index:7`;fx.appendChild(p);
    p.animate([{transform:'translateY(0) rotate(0)',opacity:1},{transform:`translateY(${stage.clientHeight+30}px) rotate(${Math.random()*360}deg)`,opacity:.8}],{duration:1400+Math.random()*900,fill:'forwards'}).onfinish=()=>p.remove();
  }
}

const byId = Object.fromEntries(B.map(b => [b.id,b]));
const STORAGE_KEY = `NINJA_BINGO_STATE_${APPWRITE_CFG.roomId || 'BUS2026'}`;
let seq = 0, cg = 0, first = true, pending = null, isHost = false, partyT, partyX;
let client = null, account = null, store = null, useTables = false, hasRow = false, lastPayloadRaw = '';
const st = t => { if ($('#st')) $('#st').textContent = t };

function normalizeState(raw){
  if(!raw || typeof raw !== 'object') return { drawn:[], seq:0, ball:null, anim:null, skip:false, cg:{ n:0, skip:false } };
  return {
    drawn: Array.isArray(raw.drawn) ? raw.drawn : [],
    seq: Number(raw.seq) || 0,
    ball: raw.ball ?? null,
    anim: raw.anim ?? null,
    skip: !!raw.skip,
    cg: {
      n: Number(raw.cg?.n) || 0,
      skip: !!raw.cg?.skip
    }
  };
}

function saveLocalState(obj){
  try{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeState(obj)));
  }catch(_){}
}

function loadLocalState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeState(JSON.parse(raw)) : null;
  }catch(_){
    return null;
  }
}

function showLoginModal(){
  const loginEl = $('#login');
  if(!HOST || isHost || !loginEl) return;
  loginEl.style.zIndex = '2147483646';
  loginEl.style.pointerEvents = 'auto';
  loginEl.classList.add('open');
}

function setAuthed(ok){
  isHost = HOST && !!ok;
  document.body.classList.toggle('authed', isHost);
  const loginEl = $('#login');
  if(loginEl){
    if(isHost){
      loginEl.classList.remove('open');
      loginEl.style.pointerEvents = 'none';
    } else if(HOST){
      showLoginModal();
    } else {
      loginEl.classList.remove('open');
    }
  }
  if(!isHost && $('#ov')) $('#ov').classList.remove('open');
}

async function readRoomRow(){
  if(!store) throw new Error('Store not initialized');
  if(useTables){
    try{
      return await store.getRow({
        databaseId: APPWRITE_CFG.databaseId,
        tableId: APPWRITE_CFG.tableId,
        rowId: APPWRITE_CFG.roomId
      });
    }catch(_){
      return await store.getRow(
        APPWRITE_CFG.databaseId,
        APPWRITE_CFG.tableId,
        APPWRITE_CFG.roomId
      );
    }
  }
  return await store.getDocument(
    APPWRITE_CFG.databaseId,
    APPWRITE_CFG.tableId,
    APPWRITE_CFG.roomId
  );
}

async function createRoomRow(payload){
  if(useTables){
    try{
      return await store.createRow({
        databaseId: APPWRITE_CFG.databaseId,
        tableId: APPWRITE_CFG.tableId,
        rowId: APPWRITE_CFG.roomId,
        data: payload
      });
    }catch(_){
      return await store.createRow(
        APPWRITE_CFG.databaseId,
        APPWRITE_CFG.tableId,
        APPWRITE_CFG.roomId,
        payload
      );
    }
  }
  return await store.createDocument(
    APPWRITE_CFG.databaseId,
    APPWRITE_CFG.tableId,
    APPWRITE_CFG.roomId,
    payload
  );
}

async function updateRoomRow(payload){
  if(useTables){
    try{
      return await store.updateRow({
        databaseId: APPWRITE_CFG.databaseId,
        tableId: APPWRITE_CFG.tableId,
        rowId: APPWRITE_CFG.roomId,
        data: payload
      });
    }catch(_){
      return await store.updateRow(
        APPWRITE_CFG.databaseId,
        APPWRITE_CFG.tableId,
        APPWRITE_CFG.roomId,
        payload
      );
    }
  }
  return await store.updateDocument(
    APPWRITE_CFG.databaseId,
    APPWRITE_CFG.tableId,
    APPWRITE_CFG.roomId,
    payload
  );
}

async function writeRoomState(nextObj){
  saveLocalState(nextObj);
  if(!store || !HOST || !isHost) return;
  const payload = {
    data: JSON.stringify(nextObj),
    updatedAt: new Date().toISOString()
  };
  try{
    if(!hasRow){
      await createRoomRow(payload);
      hasRow = true;
    } else {
      await updateRoomRow(payload);
    }
    st('運営モード');
  }catch(e){
    const msg = String(e?.message || e?.code || '');
    if(msg.includes('already exists') || msg.includes('409')){
      hasRow = true;
      try{
        await updateRoomRow(payload);
        st('運営モード');
      }catch(_){
        st('運営モード（保存済）');
      }
    } else if(msg.includes('not found') || msg.includes('404')){
      try{
        await createRoomRow(payload);
        hasRow = true;
        st('運営モード');
      }catch(_){
        st('運営モード（保存済）');
      }
    } else {
      st('運営モード（保存済）');
    }
  }
}

function push(partial){
  if(!HOST || !isHost) return;
  const merged = normalizeState({
    drawn: drawn.map(x => x.id),
    seq,
    ball: drawn.length ? drawn[drawn.length - 1].id : null,
    anim: null,
    skip: skipMode,
    cg: { n: cg, skip: skipMode },
    ...partial,
    cg: partial.cg ? { n: partial.cg.n, skip: !!partial.cg.skip } : { n: cg, skip: skipMode }
  });
  writeRoomState(merged);
}

async function play(b, m, instant = false){
  busy = true; $('#go').disabled = true; idle.style.display = 'none'; card.style.display = 'none'; fx.innerHTML = '';
  if(!instant && !skipMode){
    try{ await A[m](b) }catch(e){}
  }
  drawn.push(b);
  saveLocalState({
    drawn: drawn.map(x => x.id),
    seq,
    ball: b.id,
    anim: m,
    skip: skipMode,
    cg: { n: cg, skip: skipMode }
  });
  reveal(b, instant || skipMode);
  render();
  busy = false;
  done();
}

function done(){
  const f = drawn.length >= B.length;
  $('#go').disabled = f || (HOST && !isHost);
  $('#go').textContent = f ? '✨' : '🥷';
  if(pending){ const d = pending; pending = null; handle(d); }
}

async function draw(){
  if(busy || !HOST || !isHost) return;
  const rem = B.filter(b => !drawn.includes(b));
  if(!rem.length) return;
  const a = new Uint32Array(1); crypto.getRandomValues(a);
  const b = rem[a[0] % rem.length];
  const m = mode === 'rand' ? Object.keys(A)[Math.floor(Math.random()*Object.keys(A).length)] : mode;
  seq++;
  const nextObj = normalizeState({
    drawn: [...drawn.map(x => x.id), b.id],
    seq,
    ball: b.id,
    anim: m,
    skip: skipMode,
    cg: { n: cg, skip: skipMode }
  });
  saveLocalState(nextObj);
  writeRoomState(nextObj);
  await play(b, m, skipMode);
}

function restore(d){
  const norm = normalizeState(d);
  saveLocalState(norm);
  drawn = norm.drawn.map(i => byId[i]).filter(Boolean);
  seq = norm.seq || 0;
  cg = norm.cg?.n || 0;
  fx.innerHTML = '';
  if(drawn.length){ idle.style.display='none'; reveal(drawn[drawn.length-1], true); }
  else { card.style.display='none'; idle.style.display='flex'; }
  render();
  done();
}

function handle(d){
  const ids = d.drawn || [];
  if(d.ball && ids.length === drawn.length+1 && ids[ids.length-1] === d.ball && !drawn.some(x=>x.id===d.ball)){
    seq = d.seq;
    play(byId[d.ball], d.anim||'star', !!d.skip || skipMode);
  } else {
    restore(d);
  }
}

function onRemote(d){
  if(first){
    first = false;
    cg = d.cg?.n || 0;
    const local = loadLocalState();
    if(HOST && isHost && local && (local.seq || 0) > (d.seq || 0)){
      restore(local);
      writeRoomState(local);
      return;
    }
    restore(d);
    return;
  }
  if(HOST && isHost) return;
  const c = d.cg?.n || 0;
  if(c > cg){ cg = c; celebrate(!!d.cg?.skip || skipMode); }
  if((d.seq||0) === seq) return;
  if(busy){ pending = d; return; }
  handle(d);
}

function applyRow(row){
  if(!row || !row.data) return;
  if(row.data === lastPayloadRaw) return;
  lastPayloadRaw = row.data;
  hasRow = true;
  try{
    onRemote(normalizeState(JSON.parse(row.data)));
  }catch(e){
    console.error('JSON parse error:', e);
  }
}

function celebrate(instant = false){
  if(instant) return;
  const p = $('#party');
  $('#ns').innerHTML = D.map(d => ninja(d[2], 64)).join('');
  p.classList.add('on');
  if(navigator.vibrate) navigator.vibrate([200,100,200]);
  clearInterval(partyT); clearTimeout(partyX);
  let n = 0;
  const burst = () => {
    const x = 10+Math.random()*80, y = 12+Math.random()*50, c = ['#fde047','#f472b6','#38bdf8','#4ade80','#fb923c'][n%5];
    for(let i=0;i<18;i++){
      const d=document.createElement('i');
      d.style.cssText=`position:absolute;left:${x}%;top:${y}%;width:9px;height:9px;border-radius:50%;background:${c}`;
      p.appendChild(d);
      const a=i/18*6.28, r=60+Math.random()*70;
      d.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px)`,opacity:0}],{duration:900,fill:'forwards'}).onfinish=()=>d.remove();
    }
    for(let i=0;i<4;i++){
      const e=document.createElement('div');
      e.textContent=['🌸','🎉','⭐','🥷'][(n+i)%4];
      e.style.cssText=`position:absolute;top:-30px;left:${Math.random()*95}%;font-size:${20+Math.random()*16}px`;
      p.appendChild(e);
      e.animate([{transform:'translateY(0) rotate(0)'},{transform:`translateY(${innerHeight+60}px) rotate(${Math.random()*540}deg)`}],{duration:2200+Math.random()*1200,fill:'forwards'}).onfinish=()=>e.remove();
    }
  };
  burst();
  partyT = setInterval(()=>{ burst(); if(++n>14) clearInterval(partyT); }, 450);
  partyX = setTimeout(closeParty, 10000);
}
function closeParty(){ $('#party').classList.remove('on'); clearInterval(partyT); clearTimeout(partyX); }

async function refreshRoomOnce(){
  if(!store) return;
  try{
    const row = await readRoomRow();
    applyRow(row);
    if(!HOST) st('同期中');
  }catch(e){
    const msg = String(e?.message || e?.code || '');
    if(msg.includes('404') || msg.includes('not found')){
      hasRow = false;
      if(first){
        first = false;
        const local = loadLocalState();
        restore(local || {});
      }
      if(!HOST) st('同期中');
    } else {
      if(first){
        first = false;
        const local = loadLocalState();
        if(local && (local.drawn?.length || local.seq)) restore(local);
      }
      if(!HOST) st('同期中');
    }
  }
}

async function ensureAuthClient(){
  if(client && account) return { client, account };
  const urls = [
    "https://cdn.jsdelivr.net/npm/appwrite@16.0.2/+esm",
    "https://esm.sh/appwrite@16.0.2?bundle",
    "https://cdn.jsdelivr.net/npm/appwrite/+esm",
    "https://esm.sh/appwrite?bundle"
  ];
  let lastErr = null;
  for (const u of urls) {
    try {
      const m = await import(u);
      if (m?.Client && m?.Account) {
        client = new m.Client()
          .setEndpoint(APPWRITE_CFG.endpoint)
          .setProject(APPWRITE_CFG.projectId);
        account = new m.Account(client);
        if (!store) {
          if (m.TablesDB) {
            store = new m.TablesDB(client);
            useTables = true;
          } else if (m.Databases) {
            store = new m.Databases(client);
            useTables = false;
          }
        }
        return { client, account };
      }
    } catch (e) {
      lastErr = e;
    }
  }
  return { client: null, account: null, error: lastErr };
}

window.__onHostLoginSuccess = async function(c, acc, mod) {
  client = c;
  account = acc;
  if (!store && mod) {
    if (mod.TablesDB) { store = new mod.TablesDB(c); useTables = true; }
    else if (mod.Databases) { store = new mod.Databases(c); useTables = false; }
  }
  setAuthed(true);
  done();
  st('運営モード');
  if (store) await refreshRoomOnce();
};

async function startCloud(){
  if(HOST){
    setAuthed(false);
    st('未ログイン');
  } else {
    st('同期中');
  }

  const { client: c, account: acc, error } = await ensureAuthClient();
  if (!c || !acc) {
    st(HOST ? '未ログイン' : '同期中');
    if(HOST){
      showLoginModal();
      if(error && window.__showErr){
        window.__showErr('SDK読込エラー: ' + (error?.message || String(error)));
      }
    }
    return;
  }

  try{
    if(store){
      const channel = useTables
        ? `databases.${APPWRITE_CFG.databaseId}.tables.${APPWRITE_CFG.tableId}.rows.${APPWRITE_CFG.roomId}`
        : `databases.${APPWRITE_CFG.databaseId}.collections.${APPWRITE_CFG.tableId}.documents.${APPWRITE_CFG.roomId}`;
      c.subscribe(channel, res => {
        if(res?.payload) applyRow(res.payload);
      });
    }
  }catch(e){
    console.error('Realtime subscribe error:', e);
  }

  if(HOST){
    let ok = false;
    try{
      const u = await acc.get();
      ok = !!u && u.email === APPWRITE_CFG.hostEmail;
    }catch(_){
      ok = false;
    }
    setAuthed(ok);
    if(!isHost){
      showLoginModal();
    }
    done();
    st(isHost ? '運営モード' : '未ログイン');
    await refreshRoomOnce();
  } else {
    setAuthed(false);
    st('同期中');
    await refreshRoomOnce();
    setInterval(refreshRoomOnce, 3000);
  }
}

function render(){
  $('#cnt').textContent = drawn.length;
  const last = drawn[drawn.length-1];
  document.querySelectorAll('.chips i').forEach(i => {
    i.classList.toggle('d', drawn.some(b => b.id === i.dataset.id));
    i.classList.toggle('l', !!last && last.id === i.dataset.id);
  });
}

function bindUI(){
  $('#startNinjas').innerHTML = D.map(d => ninja(d[2], 46)).join('');
  $('#startBtn').onclick = window.__dismissStartScreen;
  $('#tot').textContent = B.length;
  $('#board').innerHTML = D.map((d,k) => `<div class="pn" style="--c:${d[2]};--bg-soft:${d[4]}"><h3><span>${d[0]}</span><span>${B.filter(b=>b.k===k).length}</span></h3><div class="chips">${B.filter(b=>b.k===k).map(b=>`<i data-id="${b.id}" title="${b.n}">${I[b.n]}</i>`).join('')}</div></div>`).join('');
  $('#go').onclick = draw;
  $('#gear').onclick = () => { if(HOST && isHost) $('#ov').classList.add('open'); };
  $('#closeOv').onclick = () => $('#ov').classList.remove('open');
  $('#ov').onclick = e => { if(e.target === $('#ov')) $('#ov').classList.remove('open'); };
  $('#modes').onclick = e => {
    if(!HOST || !isHost) return;
    const t = e.target.closest('button'); if(!t) return;
    mode = t.dataset.m;
    document.querySelectorAll('#modes button').forEach(x => x.classList.toggle('on', x===t));
  };
  $('#skipAnim').onchange = e => {
    if(!HOST || !isHost) return;
    skipMode = !!e.target.checked;
  };
  $('#reset').onclick = () => {
    if(busy || !HOST || !isHost || !drawn.length) return;
    if(!confirm('抽選結果をすべてリセットしますか？')) return;
    seq++;
    const resetObj = normalizeState({drawn:[], seq, ball:null, anim:null, skip:false, cg:{ n:cg, skip:false }});
    saveLocalState(resetObj);
    writeRoomState(resetObj);
    drawn = []; fx.innerHTML = ''; card.style.display = 'none'; idle.style.display = 'flex';
    render(); done();
  };
  $('#cg').onclick = () => {
    if(!HOST || !isHost) return;
    cg++;
    push({cg:{n:cg, skip:skipMode}});
    celebrate(skipMode);
  };
  $('#party').onclick = closeParty;
}

bindUI();
const initialLocal = loadLocalState();
if(initialLocal && (initialLocal.drawn?.length || initialLocal.seq)){
  restore(initialLocal);
} else {
  done();
}
if(HOST){
  showLoginModal();
}
startCloud();
</script>
</body>
</html>
