window.__ModuleLoader__.load({id:"dsh-workbench",factory(qt){const Z=qt("react"),e=Z.createElement,{useCallback:ge,useEffect:J,useState:$,useSyncExternalStore:ye}=Z,Oe="workbench",Yt="api/workbench/overview",Gt="api/workbench/projects/view",Vt="api/workbench/budget/clear",Xt="api/workbench/health",Qt="api/workbench/health/report",Ca="api/workbench/project-files",Zt="api/workbench/projects",za="api/workbench/index-skeleton",Ta="api/workbench/project-file",en="api/workbench/todo",an="api/workbench/notice",Be="api/workbench/settings",ke="dsh-workbench:overview-reload",tn="api/workbench/notice/cancel",Ea="api/workbench/incidents",nn="api/workbench/incidents/add",on="api/workbench/incidents/landed",rn="api/workbench/balance",sn="api/workbench/backups",ln="api/workbench/backups/create",dn="api/workbench/roles",cn="api/workbench/roles/adopt",bn="api/workbench/import/roots",wn="api/workbench/import/browse",hn="api/workbench/import/inspect",un="api/workbench/import/start",Ia="api/workbench/import/onboard",mn="api/workbench/legacy-rules",pn="api/workbench/fill",fn="api/workbench/fill/adopt",gn="api/workbench/fill/discard",vn="api/workbench/relocate",yn="api/workbench/relocate/check",kn="api/workbench/relocate/start",$n="api/workbench/relocate/dismiss",xn="api/workbench/diagnostics",Nn="api/workbench/attention",Sn="api/workbench/cost",Cn="api/workbench/sync/status",zn="api/workbench/sync",Tn="api/workbench/sync/settings",En="api/workbench/sync/init",In="api/workbench/sync/remote",On="api/workbench/git/credentials",Oa="api/workbench/git/credentials/save",Rn="api/workbench/import/job",Mn="api/workbench/setup/templates",Dn="api/workbench/import/plan",An="api/workbench/import/plan-review",Pn="api/workbench/import/copy",_n="api/workbench/import/pause",Ra="api/workbench/import/finish",Ln="api/workbench/import/recheck",Ma="api/workbench/import/recopy",Hn="api/workbench/data/transfer",Bn="api/workbench/data/lfs",Un="api/workbench/data/verify",jn="api/workbench/data/adopt",Fn="api/workbench/data/forget",Wn=6e4,Da=3e4,Kn=5e3,Jn=900*1e3,Ge="workbench.chat.conversation",qn="workbench",Ve="data-workbench-full",Yn=[`html[${Ve}] div[data-sidebar-collapsed]:not([data-sidebar-drawer]):has(> [data-shell-bottom]) > div:has([data-sidebar-toggle]):not([data-rightbar-col]) { display: none; }`,`html[${Ve}] div[data-sidebar-collapsed]:not([data-sidebar-drawer]):has(> [data-shell-bottom]) > div:has(+ [data-rightbar-col]) { grid-column: 1 / 3; }`].join(" "),p={text:"var(--wb-text)",muted:"var(--wb-muted)",faint:"var(--wb-faint)",border:"var(--wb-line-2)",layer:"var(--wb-panel-2)",base:"var(--wb-solid)",hover:"var(--wb-hover)",accent:"var(--wb-accent)",ok:"var(--wb-ok)",warn:"var(--wb-warn)",error:"var(--wb-err)"},a=t=>`calc(var(--wb-u) * ${t})`,Xe="api/workbench/font",Aa="dsh-workbench.display",oa=[{id:"a",name:"深蓝",hint:"圆角玻璃 · 柔和发光"},{id:"hud",name:"指挥舱",hint:"切角面板 · 读数 · 扫描线"}],Gn=[50,75,100,125,150,200],Pa=t=>Math.max(50,Math.min(200,Math.round((Number(t)||100)/5)*5)),Re=(()=>{let n=(()=>{try{const r=JSON.parse(localStorage.getItem(Aa)||"{}");return{theme:oa.some(s=>s.id===r.theme)?r.theme:"a",zoom:Pa(r.zoom??100)}}catch{return{theme:"a",zoom:100}}})();const o=new Set;return{get:()=>n,subscribe:r=>(o.add(r),()=>{o.delete(r)}),set:r=>{const s={...n,...r};if(s.zoom=Pa(s.zoom),!(s.theme===n.theme&&s.zoom===n.zoom)){n=s;try{localStorage.setItem(Aa,JSON.stringify(n))}catch{}for(const i of o)i()}}}})();function Te(){return ye(Re.subscribe,Re.get)}const Me=(()=>{let t=null;const n=new Set;return{get:()=>t,subscribe:o=>(n.add(o),()=>{n.delete(o)}),set:o=>{t=o;for(const r of n)r()},watched:()=>n.size>0}})(),Ue=(()=>{let t=null;const n=new Set;return{get:()=>t,subscribe:o=>(n.add(o),()=>{n.delete(o)}),set:o=>{t=o;for(const r of n)r()}}})(),ra=new Map;function Vn(t,n){const o=ra.get(t);if(!o||typeof n!="string")return;const r=n.replace(/\\/g,"/").replace(/^\.\//,"").replace(/^[@＠]/,"").trim();return o.find(s=>s.name===r||s.id===r)}const ia=new Map,_a="dsh-resource://file/session/";function Xn(t){if(typeof t!="string"||!t.startsWith(_a))return;const n=t.search(/[?#]/),[o,...r]=t.slice(_a.length,n===-1?void 0:n).split("/");if(!(!o||r.length===0))try{return{sessionId:decodeURIComponent(o),path:r.map(decodeURIComponent).join("/")}}catch{return}}function Qn(t,n){const o=n.replace(/\\/g,"/");if(!/^(\/|[A-Za-z]:\/)/.test(o))return o.replace(/^\.\//,"");const r=`/${String(t.dir||"").replace(/^\/+|\/+$/g,"")}/`,s=r==="//"?-1:o.indexOf(r);return s===-1?void 0:o.slice(s+r.length)}function La(t,n=0){try{t()}catch{n<40&&setTimeout(()=>La(t,n+1),100)}}const Zn=`
/* --wb-u is registered so it resolves to px on .wb against the outer container; the inner .wb-zoom
   layer then applies the user's font scale (CSS zoom), which also moves every @container breakpoint. */
@property --wb-u { syntax: '<length>'; inherits: true; initial-value: 14px; }
@font-face { font-family: "Chakra Petch"; font-weight: 500; font-display: swap; src: url("${Xe}?f=chakra-petch-500") format("woff2"); }
@font-face { font-family: "Chakra Petch"; font-weight: 600; font-display: swap; src: url("${Xe}?f=chakra-petch-600") format("woff2"); }
@font-face { font-family: "Chakra Petch"; font-weight: 700; font-display: swap; src: url("${Xe}?f=chakra-petch-700") format("woff2"); }
@font-face { font-family: "Share Tech Mono"; font-weight: 400; font-display: swap; src: url("${Xe}?f=share-tech-mono") format("woff2"); }
[data-dsh-plugin="workbench"] { container-type: inline-size; height: 100%; min-height: 0; }
.wb-zoom { height: 100%; min-height: 0; container-type: inline-size; }
.wb {
  --wb-u: clamp(13px, calc(5px + 0.48cqi), 18px);
  --wb-bg0: #050913; --wb-bg1: #0a1122;
  --wb-panel: rgba(15, 23, 43, 0.64); --wb-panel-2: rgba(24, 35, 62, 0.5); --wb-solid: #0e1629;
  --wb-line: rgba(148, 166, 204, 0.13); --wb-line-2: rgba(148, 166, 204, 0.24); --wb-hover: rgba(148, 166, 204, 0.1);
  --wb-text: #e7edf9; --wb-muted: #94a3c0; --wb-faint: #5d6b88;
  --wb-accent: #5b9dff; --wb-ok: #34d399; --wb-warn: #fbbf24; --wb-err: #f87171; --wb-violet: #a78bfa;
  --wb-radius: ${a(1)}; --wb-radius-s: ${a(.65)}; --wb-gap: clamp(10px, 1.1cqi, 24px);
  --wb-mono: "JetBrains Mono", "Cascadia Code", Consolas, ui-monospace, monospace;
  position: relative; height: 100%; min-height: 0; box-sizing: border-box; overflow: hidden; isolation: isolate;
  font-family: "Inter", "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, sans-serif;
  font-size: var(--wb-u); color: var(--wb-text); color-scheme: dark; -webkit-font-smoothing: antialiased;
  background:
    radial-gradient(60em 36em at 8% -10%, rgba(91, 157, 255, 0.16), transparent 60%),
    radial-gradient(50em 30em at 105% 110%, rgba(192, 132, 252, 0.12), transparent 60%),
    linear-gradient(180deg, var(--wb-bg1), var(--wb-bg0));
}
.wb::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; z-index: -1;
  background-image: linear-gradient(rgba(120, 150, 210, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(120, 150, 210, 0.05) 1px, transparent 1px);
  background-size: ${a(3)} ${a(3)};
  -webkit-mask-image: radial-gradient(ellipse at 40% 30%, #000 30%, transparent 80%); mask-image: radial-gradient(ellipse at 40% 30%, #000 30%, transparent 80%);
}
.wb *, .wb *::before, .wb *::after { box-sizing: border-box; }
.wb ::selection { background: rgba(91, 157, 255, 0.35); }
.wb-page { height: 100%; min-height: 0; display: flex; flex-direction: column; gap: var(--wb-gap); padding: var(--wb-gap); overflow: hidden; }
.wb-glass {
  background: var(--wb-panel); border: 1px solid var(--wb-line); border-radius: var(--wb-radius);
  -webkit-backdrop-filter: blur(14px) saturate(1.2); backdrop-filter: blur(14px) saturate(1.2);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 ${a(1.5)} ${a(3)} ${a(-2)} rgba(0, 0, 0, 0.6);
}
.wb-scroll { overflow: auto; scrollbar-width: thin; scrollbar-color: rgba(148, 166, 204, 0.25) transparent; }
.wb-clamp1 { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb-clamp2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.wb-clamp3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.wb-eyebrow { font-size: ${a(.72)}; letter-spacing: 0.18em; color: var(--wb-accent); font-weight: 600; }
.wb-h { display: flex; align-items: baseline; gap: ${a(.6)}; margin: 0 0 ${a(.75)}; }
.wb-h h2 { font-size: ${a(1.05)}; margin: 0; font-weight: 650; }
.wb-h .hint { font-size: ${a(.8)}; color: var(--wb-faint); }
.wb-h .more { margin-left: auto; }
.wb-spacer { flex: 1; min-width: ${a(.5)}; }
.wb-sep { width: 1px; height: ${a(1.2)}; background: var(--wb-line-2); flex: none; }

/* buttons, chips, tabs */
.wb-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: ${a(.4)}; padding: ${a(.38)} ${a(.8)}; border-radius: ${a(.6)};
  font: inherit; font-size: ${a(.86)}; line-height: 1.4; color: var(--wb-text); background: rgba(148, 166, 204, 0.07);
  border: 1px solid var(--wb-line-2); cursor: pointer; white-space: nowrap; flex: none; transition: background .12s, border-color .12s;
}
.wb-btn:hover:not(:disabled) { background: rgba(148, 166, 204, 0.15); }
.wb-btn:disabled { opacity: 0.5; cursor: default; }
.wb-btn.primary { color: #fff; background: linear-gradient(135deg, #4f8dff, #7c5cff); border-color: transparent; box-shadow: 0 ${a(.4)} ${a(1.4)} ${a(-.5)} #5b7dff; }
.wb-btn.primary:hover:not(:disabled) { filter: brightness(1.1); }
.wb-btn.icon { padding: ${a(.38)}; }
.wb-chip {
  display: inline-flex; align-items: center; gap: ${a(.35)}; padding: ${a(.22)} ${a(.62)}; border-radius: 99em; font: inherit; font-size: ${a(.8)};
  line-height: 1.4; white-space: nowrap; flex: none; color: var(--wb-text); font-variant-numeric: tabular-nums;
  border: 1px solid color-mix(in srgb, var(--t, #94a6cc) 42%, transparent); background: color-mix(in srgb, var(--t, #94a6cc) 9%, transparent);
}
.wb-chip > svg { color: var(--t, var(--wb-muted)); }
button.wb-chip { cursor: pointer; } button.wb-chip:hover { background: color-mix(in srgb, var(--t, #94a6cc) 18%, transparent); }
.wb-tab {
  display: inline-flex; align-items: center; gap: ${a(.45)}; padding: ${a(.38)} ${a(.78)}; border-radius: ${a(.6)}; white-space: nowrap; flex: none;
  font: inherit; font-size: ${a(.92)}; color: var(--wb-muted); background: transparent; border: 1px solid transparent; cursor: pointer; transition: background .15s, color .15s;
}
.wb-tab:hover { color: var(--wb-text); background: rgba(148, 166, 204, 0.08); }
.wb-tab.active { color: var(--wb-text); font-weight: 600; border-color: color-mix(in srgb, var(--c) 55%, transparent); background: color-mix(in srgb, var(--c) 14%, transparent); box-shadow: 0 0 ${a(1.1)} ${a(-.4)} var(--c); }
.wb-tab .n { font-size: ${a(.72)}; color: var(--wb-faint); font-variant-numeric: tabular-nums; font-weight: 500; }
.wb-label {
  display: inline-flex; align-items: center; gap: ${a(.25)}; font-size: ${a(.72)}; font-weight: 650; padding: ${a(.1)} ${a(.45)}; border-radius: ${a(.35)};
  color: var(--t); background: color-mix(in srgb, var(--t) 14%, transparent); white-space: nowrap; flex: none; line-height: 1.5;
}

/* top bar (above the page panels so the display popover drops over them) */
.wb-topbar { display: flex; align-items: center; gap: ${a(.5)}; padding: ${a(.42)} ${a(.6)}; flex: none; min-width: 0; position: relative; z-index: 30; }
.wb-brand { display: inline-flex; align-items: center; gap: ${a(.55)}; padding: ${a(.2)} ${a(.7)} ${a(.2)} ${a(.3)}; font: inherit; font-weight: 700; letter-spacing: 0.04em; white-space: nowrap; color: var(--wb-text); background: none; border: 1px solid transparent; border-radius: ${a(.6)}; cursor: pointer; flex: none; }
.wb-brand.active { border-color: rgba(91, 157, 255, 0.45); background: rgba(91, 157, 255, 0.1); }
.wb-brand .mark { width: ${a(1.9)}; height: ${a(1.9)}; border-radius: ${a(.55)}; display: grid; place-items: center; color: #fff; background: linear-gradient(140deg, #5b9dff, #8b5cf6); box-shadow: 0 0 ${a(1.2)} ${a(-.2)} #5b9dff; }
.wb-navtabs { display: flex; gap: ${a(.25)}; overflow: hidden; min-width: 0; flex: 0 1 auto; }
.wb-navtabs .dot { width: ${a(.5)}; height: ${a(.5)}; border-radius: ${a(.15)}; background: var(--c); box-shadow: 0 0 ${a(.5)} var(--c); flex: none; }
.wb-navtabs .code { font-size: ${a(.74)}; color: var(--wb-faint); font-weight: 600; letter-spacing: 0.03em; }
.wb-navtabs .badge { font-size: ${a(.68)}; padding: 0 ${a(.4)}; border-radius: 99em; color: #fff; background: var(--wb-accent); }
.wb-chips { display: flex; gap: ${a(.4)}; align-items: center; flex: none; }
@container (max-width: 1100px) { .wb-chips .wb-chip:nth-child(n+3) { display: none; } }
@container (max-width: 760px) { .wb-chips { display: none; } }
`,me=[];me.push(`
/* ---------- top bar overflow (更多) and project open / close ---------- */
.wb-navwrap { position: relative; flex: 1 1 0; min-width: 0; display: flex; align-items: center; gap: ${a(.25)}; }
.wb-navtabs .nm { max-width: 7.5em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb-navmeasure { position: absolute; left: 0; top: 0; visibility: hidden; pointer-events: none; overflow: visible; }
.wb-navmore { position: relative; flex: none; display: inline-flex; }
.wb-navmore-btn.on { color: var(--wb-text); background: rgba(148, 166, 204, 0.1); }
.wb-navmore-pop { position: absolute; left: 0; top: calc(100% + ${a(.5)}); z-index: 50; min-width: ${a(15)}; max-width: ${a(24)}; max-height: 70vh; overflow-y: auto;
  padding: ${a(.4)}; background: var(--wb-solid); display: flex; flex-direction: column; gap: ${a(.1)}; }
.wb-navmore-item { display: flex; align-items: center; gap: ${a(.45)}; min-width: 0; padding: ${a(.42)} ${a(.6)}; border-radius: ${a(.45)}; font: inherit; font-size: ${a(.88)};
  color: var(--wb-text); background: none; border: 0; text-align: left; cursor: pointer; }
.wb-navmore-item:hover { background: rgba(148, 166, 204, 0.1); }
.wb-navmore-item.closed { cursor: default; color: var(--wb-muted); }
.wb-navmore-item .dot { width: ${a(.5)}; height: ${a(.5)}; border-radius: ${a(.15)}; background: var(--c); flex: none; }
.wb-navmore-item .code { font-size: ${a(.74)}; color: var(--wb-faint); flex: none; }
.wb-navmore-item .nm { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb-navmore-item .act { flex: none; font: inherit; font-size: ${a(.78)}; padding: ${a(.1)} ${a(.5)}; border-radius: ${a(.35)}; cursor: pointer;
  color: var(--wb-accent); background: none; border: 1px solid color-mix(in srgb, var(--wb-accent) 45%, transparent); }
.wb-navmore-h { font-size: ${a(.74)}; color: var(--wb-faint); padding: ${a(.55)} ${a(.6)} ${a(.2)}; margin-top: ${a(.25)}; border-top: 1px solid var(--wb-line); }
.wb-navmore-empty { font-size: ${a(.8)}; color: var(--wb-faint); padding: ${a(.4)} ${a(.6)}; }
.wb-closed { display: flex; flex-direction: column; gap: ${a(.4)}; }
.wb-closed-head { display: flex; align-items: center; gap: ${a(.5)}; padding: ${a(.5)} ${a(.7)}; font: inherit; font-size: ${a(.9)}; text-align: left; cursor: pointer;
  color: var(--wb-muted); background: var(--wb-panel); border: 1px dashed var(--wb-line); border-radius: var(--wb-radius-s); }
.wb-closed-head:hover { color: var(--wb-text); }
.wb-closed-head svg { transition: transform .15s; }
.wb-closed-head.on svg { transform: rotate(90deg); }
.wb-closed-head .hint { font-size: ${a(.78)}; color: var(--wb-faint); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.wb-closed-list { display: flex; flex-direction: column; gap: ${a(.3)}; }
.wb-closed-row { display: grid; grid-template-columns: auto auto minmax(0, 14em) minmax(0, 1fr) auto; align-items: center; gap: ${a(.6)}; padding: ${a(.45)} ${a(.7)};
  font-size: ${a(.88)}; color: var(--wb-muted); background: var(--wb-panel); border: 1px solid var(--wb-line); border-radius: var(--wb-radius-s); }
.wb-closed-row .dot { width: ${a(.5)}; height: ${a(.5)}; border-radius: ${a(.15)}; background: var(--c); opacity: 0.6; }
.wb-closed-row .code { font-size: ${a(.74)}; color: var(--wb-faint); }
.wb-closed-row .name { color: var(--wb-text); }
.wb-closed-row .summary { font-size: ${a(.8)}; color: var(--wb-faint); }
.wb-closed-err { font-size: ${a(.8)}; }
.wb-card-grip { position: absolute; left: 0; top: 0; z-index: 4; width: ${a(1.3)}; height: ${a(1.3)}; display: grid; place-items: center; cursor: grab;
  color: var(--c, var(--wb-accent)); background: color-mix(in srgb, var(--c, var(--wb-accent)) 26%, transparent); border-bottom-right-radius: ${a(.55)}; opacity: 0.85; transition: opacity .15s, color .15s; }
.wb-home-card:hover .wb-card-grip, .wb-hh-card:hover .wb-card-grip, .wb-manage-row:hover .wb-card-grip, .wb-card-grip:hover { opacity: 1; color: var(--wb-text); background: color-mix(in srgb, var(--c, var(--wb-accent)) 32%, transparent); }
.wb-card-grip:active { cursor: grabbing; }
.wb .wb-home-card.dragging, .wb .wb-hh-card.dragging, .wb-manage-row.dragging { opacity: 0.4; }
.wb .wb-home-card.drop-before, .wb .wb-hh-card.drop-before { box-shadow: inset ${a(.22)} 0 0 var(--wb-accent) !important; }
.wb .wb-home-card.drop-after, .wb .wb-hh-card.drop-after { box-shadow: inset ${a(-.22)} 0 0 var(--wb-accent) !important; }
.wb-card-manage { flex: none; margin-left: auto; padding: ${a(.1)} ${a(.55)}; font: inherit; font-size: ${a(.76)}; line-height: 1.6; cursor: pointer; white-space: nowrap;
  color: var(--wb-muted); background: none; border: 1px solid var(--wb-line); border-radius: ${a(.4)}; position: relative; z-index: 3; }
.wb-card-manage:hover { color: var(--wb-text); border-color: color-mix(in srgb, var(--c, var(--wb-accent)) 60%, transparent); background: color-mix(in srgb, var(--c, var(--wb-accent)) 12%, transparent); }
.wb-switch.sm { min-width: 0; padding: ${a(.1)}; }
.wb-switch.sm i { width: ${a(1.8)}; height: ${a(1)}; }
.wb-switch.sm i::after { top: ${a(.13)}; left: ${a(.13)}; width: ${a(.74)}; height: ${a(.74)}; }
.wb-switch.sm.on i::after { transform: translateX(${a(.8)}); }
.wb-card-switch { flex: none; margin-left: auto; position: relative; z-index: 3; }
.wb-switch.on.wb-card-switch i { background: color-mix(in srgb, var(--c, var(--wb-accent)) 75%, transparent); }
.wb-card-confirm { position: absolute; inset: 0; z-index: 8; display: flex; flex-direction: column; justify-content: center; gap: ${a(.4)}; padding: ${a(1)} ${a(1.2)};
  font-size: ${a(.84)}; line-height: 1.5; color: var(--wb-muted); background: color-mix(in srgb, var(--wb-solid) 94%, transparent); cursor: default; }
.wb-card-confirm b { color: var(--wb-text); font-size: ${a(.95)}; }
.wb-card-confirm .w { color: var(--wb-warn); }
.wb-card-confirm .note { font-size: ${a(.78)}; color: var(--wb-faint); }
.wb-card-confirm .row { display: flex; gap: ${a(.4)}; margin-top: ${a(.3)}; }
/* A workbench chat always runs in its project (or the hub): hide the blank session's workspace chip (dsh hero, aria-label per locale). */
.wb .wb-chat-body button[aria-haspopup="menu"][aria-label="选择工作区"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="Choose workspace"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="ワークスペースを選択"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="Elige espacio de trabajo"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="Choisir un espace de travail"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="Wählen Sie einen Arbeitsbereich"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="Выберите рабочее пространство"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="Escolha o espaço de trabalho"] { display: none !important; }
.wb-filemodal-card.wb-manage { width: min(${a(48)}, 100%); }
.wb-manage-head { display: flex; align-items: flex-start; gap: ${a(.7)}; }
.wb-manage-head b { font-size: ${a(1.05)}; white-space: nowrap; }
.wb-manage-head .hint { flex: 1; font-size: ${a(.78)}; color: var(--wb-faint); line-height: 1.5; }
.wb-manage-list { display: flex; flex-direction: column; gap: ${a(.3)}; min-height: 0; overflow-y: auto; padding: ${a(.1)}; }
.wb-manage-row { position: relative; display: grid; grid-template-columns: auto auto minmax(0, 1fr) auto auto; align-items: center; gap: ${a(.6)};
  padding: ${a(.5)} ${a(.7)} ${a(.5)} ${a(1.9)}; border: 1px solid var(--wb-line); border-radius: var(--wb-radius-s); background: var(--wb-panel); font-size: ${a(.88)}; }
.wb-manage-row .wb-card-grip { height: 100%; border-radius: 0; }
.wb-manage-row.focus { border-color: color-mix(in srgb, var(--c) 65%, transparent); }
.wb-manage-row.off { opacity: 0.55; }
.wb-manage-row.off:hover { opacity: 0.8; }
.wb-manage-row.drop-before { box-shadow: inset 0 ${a(.22)} 0 var(--wb-accent); }
.wb-manage-row.drop-after { box-shadow: inset 0 ${a(-.22)} 0 var(--wb-accent); }
.wb-manage-row .dot { width: ${a(.5)}; height: ${a(.5)}; border-radius: ${a(.15)}; background: var(--c); }
.wb-manage-row .code { font-size: ${a(.76)}; color: var(--wb-faint); min-width: ${a(1.8)}; }
.wb-manage-row .who { display: flex; flex-direction: column; min-width: 0; }
.wb-manage-row .name { color: var(--wb-text); }
.wb-manage-row .summary { font-size: ${a(.76)}; color: var(--wb-faint); }
.wb-manage-row .facts { display: flex; gap: ${a(.6)}; font-size: ${a(.76)}; color: var(--wb-faint); white-space: nowrap; }
.wb-manage-row .facts .live { color: var(--wb-ok); }
.wb-switch { display: inline-flex; align-items: center; gap: ${a(.4)}; min-width: ${a(5)}; padding: ${a(.15)} ${a(.2)}; font: inherit; font-size: ${a(.8)}; cursor: pointer;
  color: var(--wb-faint); background: none; border: 0; }
.wb-switch i { position: relative; width: ${a(2.1)}; height: ${a(1.15)}; border-radius: 99em; background: rgba(148, 166, 204, 0.25); transition: background .15s; flex: none; }
.wb-switch i::after { content: ""; position: absolute; top: ${a(.15)}; left: ${a(.15)}; width: ${a(.85)}; height: ${a(.85)}; border-radius: 50%; background: #fff; transition: transform .15s; }
.wb-switch.on { color: var(--wb-text); }
.wb-switch.on i { background: var(--wb-accent); }
.wb-switch.on i::after { transform: translateX(${a(.95)}); }
.wb-switch:disabled { cursor: not-allowed; opacity: 0.5; }
.wb-manage-warn { display: flex; flex-direction: column; gap: ${a(.25)}; padding: ${a(.5)} ${a(.7)}; font-size: ${a(.82)}; line-height: 1.5; color: var(--wb-warn);
  border: 1px solid color-mix(in srgb, var(--wb-warn) 35%, var(--wb-line)); border-radius: var(--wb-radius-s); background: color-mix(in srgb, var(--wb-warn) 6%, transparent); }
.wb-manage-warn b { color: var(--wb-text); }
.wb-manage-warn .note { color: var(--wb-muted); }
.wb-manage-foot { display: flex; align-items: center; gap: ${a(.5)}; }
.wb-manage-foot .count { flex: 1; font-size: ${a(.8)}; color: var(--wb-muted); }
.wb-manage-foot .count .w { color: var(--wb-warn); }
.wb[data-wb-theme="hud"] .wb-hh-card .name-row { display: flex; align-items: center; gap: ${a(.5)}; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-card .name-row .name { min-width: 0; }
.wb[data-wb-theme="hud"] .wb-card-grip { border-radius: 0; clip-path: polygon(0 0, 100% 0, 0 100%); width: ${a(1.9)}; height: ${a(1.9)}; place-items: start; padding: ${a(.14)}; background: color-mix(in srgb, var(--c, var(--wb-accent)) 45%, transparent); color: var(--wb-bg0, #04080f); }
.wb[data-wb-theme="hud"] .wb-manage-row .wb-card-grip { clip-path: none; height: 100%; width: ${a(1.3)}; place-items: center; padding: 0; }
.wb[data-wb-theme="hud"] .wb-card-manage, .wb[data-wb-theme="hud"] .wb-manage-row, .wb[data-wb-theme="hud"] .wb-manage-warn { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-card-manage { font-family: var(--wb-mono); letter-spacing: 0.04em; }
.wb[data-wb-theme="hud"] .wb-manage-row .dot { border-radius: 0; transform: rotate(45deg); }
.wb[data-wb-theme="hud"] .wb-switch i, .wb[data-wb-theme="hud"] .wb-switch i::after { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-card-confirm { clip-path: inherit; }
.wb[data-wb-theme="hud"] .wb-manage-row .code { font-family: var(--wb-mono); }
.wb[data-wb-theme="hud"] .wb-navmore-item, .wb[data-wb-theme="hud"] .wb-navmore-item .act,
.wb[data-wb-theme="hud"] .wb-closed-head, .wb[data-wb-theme="hud"] .wb-closed-row { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-navmore-item .dot { border-radius: 0; transform: rotate(45deg); width: ${a(.45)}; height: ${a(.45)}; }
.wb[data-wb-theme="hud"] .wb-closed-row .dot { border-radius: 0; transform: rotate(45deg); }
.wb[data-wb-theme="hud"] .wb-closed-row .code, .wb[data-wb-theme="hud"] .wb-navmore-item .code { font-family: var(--wb-mono); }
`),me.push(`
/* ---------- 显示 control ---------- */
.wb-display { position: relative; flex: none; display: inline-flex; }
.wb-display-btn .v { color: var(--wb-accent); font-variant-numeric: tabular-nums; }
.wb-display-btn.on { border-color: color-mix(in srgb, var(--wb-accent) 60%, transparent); background: color-mix(in srgb, var(--wb-accent) 12%, transparent); }
.wb-display-pop { position: absolute; right: 0; top: calc(100% + ${a(.5)}); z-index: 50; width: ${a(22)}; padding: ${a(1)} ${a(1.1)} ${a(1.05)};
  background: var(--wb-solid); display: flex; flex-direction: column; gap: ${a(.55)};
  max-height: calc(100vh - ${a(10)}); overflow-y: auto; overscroll-behavior: contain; }
.wb-display-pop > * { flex: none; }
.wb-display-h { display: flex; align-items: baseline; gap: ${a(.55)}; margin-top: ${a(.2)}; }
.wb-display-h b { font-size: ${a(.95)}; }
.wb-display-h .en { font-size: ${a(.66)}; letter-spacing: 0.22em; color: var(--wb-accent); opacity: 0.75; }
.wb-display-h .val { margin-left: auto; font-size: ${a(1.5)}; font-weight: 700; line-height: 1; color: var(--wb-accent); font-variant-numeric: tabular-nums; }
.wb-display-themes { display: grid; grid-template-columns: 1fr 1fr; gap: ${a(.5)}; }
.wb-theme-card { display: flex; flex-direction: column; align-items: flex-start; gap: ${a(.2)}; padding: ${a(.55)}; font: inherit; color: var(--wb-text); text-align: left; cursor: pointer;
  background: rgba(148, 166, 204, 0.05); border: 1px solid var(--wb-line-2); border-radius: var(--wb-radius-s); }
.wb-theme-card:hover { border-color: color-mix(in srgb, var(--wb-accent) 50%, transparent); }
.wb-theme-card.on { border-color: var(--wb-accent); box-shadow: 0 0 0 1px var(--wb-accent) inset, 0 0 ${a(1)} ${a(-.3)} var(--wb-accent); }
.wb-theme-card b { font-size: ${a(.9)}; }
.wb-theme-card small { font-size: ${a(.72)}; color: var(--wb-muted); }
.wb-theme-swatch { position: relative; width: 100%; height: ${a(3)}; margin-bottom: ${a(.3)}; overflow: hidden; }
.wb-theme-swatch.a { border-radius: ${a(.5)}; background: radial-gradient(circle at 20% 0%, rgba(91, 157, 255, 0.45), transparent 60%), linear-gradient(180deg, #0a1122, #050913); }
.wb-theme-swatch.a i { position: absolute; top: ${a(.6)}; bottom: ${a(.6)}; width: 26%; border-radius: ${a(.35)}; background: rgba(15, 23, 43, 0.85); border: 1px solid rgba(148, 166, 204, 0.3); }
.wb-theme-swatch.hud { background: linear-gradient(rgba(80, 200, 255, 0.12) 1px, transparent 1px) 0 0 / ${a(.6)} ${a(.6)}, linear-gradient(90deg, rgba(80, 200, 255, 0.12) 1px, transparent 1px) 0 0 / ${a(.6)} ${a(.6)}, #03070e;
  clip-path: polygon(0 0, calc(100% - ${a(.5)}) 0, 100% ${a(.5)}, 100% 100%, ${a(.5)} 100%, 0 calc(100% - ${a(.5)})); }
.wb-theme-swatch.hud i { position: absolute; top: ${a(.6)}; bottom: ${a(.6)}; width: 26%; background: #07101d; border: 1px solid rgba(59, 227, 255, 0.55); box-shadow: 0 0 ${a(.5)} rgba(59, 227, 255, 0.4); }
.wb-theme-swatch i:nth-child(1) { left: 6%; } .wb-theme-swatch i:nth-child(2) { left: 37%; } .wb-theme-swatch i:nth-child(3) { left: 68%; }
.wb-display-pop input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: ${a(1.4)}; margin: 0; background: transparent; cursor: pointer; }
.wb-display-pop input[type=range]::-webkit-slider-runnable-track { height: ${a(.35)}; border-radius: 99em; background: linear-gradient(90deg, var(--wb-accent) 0 var(--p), rgba(148, 166, 204, 0.18) var(--p) 100%); }
.wb-display-pop input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: ${a(1)}; height: ${a(1)}; margin-top: ${a(-.33)}; border-radius: 50%; background: #fff; box-shadow: 0 0 ${a(.6)} var(--wb-accent); }
.wb-display-pop input[type=range]::-moz-range-track { height: ${a(.35)}; border-radius: 99em; background: rgba(148, 166, 204, 0.18); }
.wb-display-pop input[type=range]::-moz-range-progress { height: ${a(.35)}; border-radius: 99em; background: var(--wb-accent); }
.wb-display-scale { display: flex; justify-content: space-between; font-size: ${a(.66)}; color: var(--wb-faint); font-variant-numeric: tabular-nums; margin-top: ${a(-.35)}; }
.wb-display-presets { display: grid; grid-template-columns: repeat(6, 1fr); gap: ${a(.3)}; }
.wb-display-presets button { font: inherit; font-size: ${a(.78)}; padding: ${a(.32)} 0; color: var(--wb-muted); background: rgba(148, 166, 204, 0.06); border: 1px solid var(--wb-line); border-radius: ${a(.4)}; cursor: pointer; font-variant-numeric: tabular-nums; }
.wb-display-presets button:hover { color: var(--wb-text); border-color: var(--wb-line-2); }
.wb-display-presets button.on { color: #fff; background: var(--wb-accent); border-color: var(--wb-accent); }
.wb-display-foot { display: flex; align-items: center; gap: ${a(.6)}; margin-top: ${a(.2)}; font-size: ${a(.74)}; color: var(--wb-faint); }
.wb-display-foot .wb-btn { margin-left: auto; }

.wb-display-notice { display: flex; flex-direction: column; gap: ${a(.35)}; font-size: ${a(.82)}; }
.wb-display-notice .row { display: flex; align-items: center; gap: ${a(.45)}; }
.wb-display-notice .row > span:first-child { flex: 1; }
.wb-display-notice input { width: ${a(4.2)}; font: inherit; font-variant-numeric: tabular-nums; text-align: right; padding: ${a(.25)} ${a(.4)}; color: var(--wb-text);
  background: rgba(148, 166, 204, 0.06); border: 1px solid var(--wb-line-2); border-radius: ${a(.4)}; outline: none; }
.wb-display-notice input:focus { border-color: var(--wb-accent); }
.wb-display-notice .hint { font-size: ${a(.72)}; color: var(--wb-faint); }
.wb-display-notice .msg.ok { color: var(--wb-ok); font-size: ${a(.74)}; }
.wb-display-notice .msg.err { color: var(--wb-err); font-size: ${a(.74)}; }
.wb[data-wb-theme="hud"] .wb-display-notice input { border-radius: 0; font-family: var(--wb-mono); }
.wb-git-setting input { width: 62%; text-align: left; }
.wb-relocate { display: flex; flex-direction: column; gap: ${a(.4)}; font-size: ${a(.8)}; }
.wb-relocate code { font-family: var(--wb-mono, monospace); font-size: ${a(.76)}; color: var(--wb-text); overflow-wrap: anywhere; }
.wb-relocate .row { display: flex; align-items: center; gap: ${a(.45)}; }
.wb-relocate input { flex: 1; min-width: 0; font: inherit; font-size: ${a(.8)}; padding: ${a(.25)} ${a(.4)}; color: var(--wb-text); background: rgba(148, 166, 204, 0.06); border: 1px solid var(--wb-line-2); border-radius: ${a(.4)}; outline: none; }
.wb-relocate input:focus { border-color: var(--wb-accent); }
.wb-relocate .chips { display: flex; flex-wrap: wrap; gap: ${a(.3)}; }
.wb-relocate .chips button { font: inherit; font-size: ${a(.72)}; padding: ${a(.15)} ${a(.45)}; color: var(--wb-muted); background: rgba(148, 166, 204, 0.06); border: 1px solid var(--wb-line); border-radius: ${a(.4)}; cursor: pointer; }
.wb-relocate .chips button:hover { color: var(--wb-text); border-color: var(--wb-line-2); }
.wb-relocate .hint { font-size: ${a(.72)}; color: var(--wb-faint); line-height: 1.55; }
.wb-relocate .facts { font-size: ${a(.74)}; color: var(--wb-muted); line-height: 1.6; }
.wb-relocate .msg.ok { color: var(--wb-ok); font-size: ${a(.74)}; line-height: 1.55; }
.wb-relocate .msg.err { color: var(--wb-err); font-size: ${a(.74)}; line-height: 1.55; }
.wb-progress-monthly { display: flex; flex-wrap: wrap; gap: ${a(.3)} ${a(.9)}; padding: ${a(.2)} ${a(.9)} ${a(.5)}; font-size: ${a(.72)}; color: var(--wb-muted, #888); }
.wb-progress-monthly .k { color: var(--wb-muted, #888); }
.wb-progress-monthly b { font-weight: 600; color: var(--wb-text, inherit); }
.wb-attention { display: flex; flex-direction: column; padding: ${a(.3)} ${a(.8)}; }
.wb-attention-row { display: flex; align-items: center; gap: ${a(.55)}; padding: ${a(.4)} 0; font-size: ${a(.8)}; min-width: 0; }
.wb-attention-row + .wb-attention-row { border-top: 1px solid var(--wb-line, rgba(127,127,127,.18)); }
.wb-attention-row b { white-space: nowrap; }
.wb-attention-row .wb-led { width: ${a(.5)}; height: ${a(.5)}; border-radius: 50%; background: var(--t, var(--wb-ok)); flex: none; display: inline-block; }
.wb-attention-row .when { color: var(--wb-muted, #888); font-size: ${a(.72)}; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-relocate input { border-radius: 0; font-family: var(--wb-mono); }
.wb-git-setting .row > span:first-child { flex: none; width: ${a(3.2)}; color: var(--wb-muted); }
.wb-git-setting .row:has(> button) > span:first-child + input { flex: 1; }
.wb-git-setting .row.host > span:first-child { flex: 1; width: auto; color: var(--wb-text); }
.wb-git-setting .sub { margin-top: ${a(.4)}; font-weight: 600; color: var(--wb-text); }

/* ---------- 对话里点开的文件：工作台内预览 ---------- */
.wb-filemodal { position: absolute; inset: 0; z-index: 60; display: flex; align-items: center; justify-content: center; padding: ${a(2)}; background: rgba(2, 5, 11, 0.62); }
.wb-filemodal-card { width: min(${a(62)}, 100%); max-height: 100%; min-height: 0; display: flex; flex-direction: column; gap: ${a(.6)}; padding: ${a(.9)}; background: var(--wb-solid); overflow: hidden; }
.wb .wb-filemodal .wb-filemodal-card > .wb-proj-preview { flex: 1; min-height: 0; display: flex; flex-direction: column; margin: 0; }
.wb .wb-filemodal .wb-filemodal-card > .wb-proj-preview > .content { flex: 1; min-height: 0; max-height: none; overflow: auto; }
.wb-filemodal-miss { display: flex; flex-direction: column; align-items: flex-start; gap: ${a(.6)}; padding: ${a(.6)}; font-size: ${a(.9)}; color: var(--wb-muted); }
.wb-filemodal-miss b { color: var(--wb-text); word-break: break-all; font-weight: 500; }
.wb-rolecard { display: flex; flex-direction: column; min-height: 0; flex: 1; gap: ${a(.6)}; }
.wb-rolecard-head { display: flex; align-items: center; gap: ${a(.5)}; flex-wrap: wrap; padding-bottom: ${a(.5)}; border-bottom: 1px solid var(--wb-line); }
.wb-rolecard-head .code { font-family: var(--wb-mono); font-size: ${a(.8)}; color: var(--c); }
.wb-rolecard-head b { font-size: ${a(1.1)}; }
.wb-rolecard-head .id { font-size: ${a(.78)}; color: var(--wb-faint); }
.wb-rolecard-head .tag { font-size: ${a(.72)}; padding: 0 ${a(.4)}; border-radius: 99em; color: var(--wb-warn); border: 1px solid color-mix(in srgb, var(--wb-warn) 50%, transparent); }
.wb-rolecard-head .sp { flex: 1; }
.wb-rolecard-body { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; display: flex; flex-direction: column; gap: ${a(.8)}; padding-right: ${a(.3)}; font-size: ${a(.88)}; line-height: 1.6; }
.wb-rolecard-body h4 { margin: 0 0 ${a(.25)}; font-size: ${a(.8)}; font-weight: 600; color: var(--c); letter-spacing: 0.04em; }
.wb-rolecard-body p { margin: 0 0 ${a(.2)}; color: var(--wb-text); word-break: break-word; }
.wb-rolecard-body ul { margin: 0; padding-left: ${a(1.2)}; color: var(--wb-text); }
.wb-rolecard-body li { margin: ${a(.15)} 0; word-break: break-word; }
.wb-rolecard-body .dim { color: var(--wb-muted); }
.wb-rolecard-body .lb { display: inline-block; min-width: ${a(3)}; margin-right: ${a(.4)}; font-size: ${a(.75)}; color: var(--wb-muted); }
.wb-rolecard-body p.blk .lb { color: var(--wb-warn); }
.wb-rolecard-body .usage { padding: ${a(.5)} ${a(.7)}; border: 1px dashed var(--wb-line-2); border-radius: ${a(.5)}; }
.wb-rolecard-body code { font-family: var(--wb-mono); font-size: ${a(.82)}; padding: 0 ${a(.3)}; border-radius: ${a(.3)}; background: color-mix(in srgb, var(--c) 14%, transparent); }
.wb-rolecard-foot { display: flex; gap: ${a(.5)}; flex-wrap: wrap; padding-top: ${a(.5)}; border-top: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-rolecard-body .usage { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-rolecard-body h4 { font-family: var(--wb-mono); }

/* ===================================================================== */
/* 指挥舱（HUD）风格 · 通用部分：配色、字体、背景、切角面板、按钮、胶囊、页签、顶栏 */
/* 选择器统一以 .wb[data-wb-theme="hud"] 开头；页面各块的 hud 规则写在各自片段里   */
/* ===================================================================== */
.wb[data-wb-theme="hud"] {
  --wb-bg0: #02050b; --wb-bg1: #050b16;
  --wb-panel: #07101d; --wb-panel-2: #0a1526; --wb-panel-3: #0d1a2e; --wb-solid: #07101d;
  --wb-line: rgba(80, 200, 255, 0.14); --wb-line-2: rgba(80, 200, 255, 0.28); --wb-hover: rgba(59, 227, 255, 0.07);
  --wb-text: #dff6ff; --wb-muted: #8aa6bd; --wb-faint: #4f6a82;
  --wb-accent: #3be3ff; --wb-ok: #3dffb0; --wb-warn: #ffb547; --wb-err: #ff4d63; --wb-violet: #b18cff;
  --wb-radius: 0px; --wb-radius-s: 0px; --wb-cut: ${a(.85)};
  --wb-hud: "Chakra Petch", "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif;
  --wb-mono: "Share Tech Mono", "JetBrains Mono", "Cascadia Code", Consolas, "Microsoft YaHei UI", monospace;
  --hc: var(--wb-accent);
  background:
    radial-gradient(ellipse at center, transparent 55%, rgba(0, 0, 0, 0.42)),
    radial-gradient(55em 30em at 12% -8%, rgba(59, 227, 255, 0.10), transparent 62%),
    radial-gradient(45em 28em at 100% 105%, rgba(59, 140, 255, 0.09), transparent 60%),
    linear-gradient(180deg, var(--wb-bg1), var(--wb-bg0));
}
/* 双层技术网格（细格 + 粗格），中间亮四周暗 */
.wb[data-wb-theme="hud"]::before {
  background-image:
    linear-gradient(rgba(80, 200, 255, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(80, 200, 255, 0.07) 1px, transparent 1px),
    linear-gradient(rgba(80, 200, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(80, 200, 255, 0.03) 1px, transparent 1px);
  background-size: ${a(7.5)} ${a(7.5)}, ${a(7.5)} ${a(7.5)}, ${a(1.5)} ${a(1.5)}, ${a(1.5)} ${a(1.5)};
  -webkit-mask-image: radial-gradient(ellipse at 45% 35%, #000 25%, transparent 85%); mask-image: radial-gradient(ellipse at 45% 35%, #000 25%, transparent 85%);
}
/* 极淡扫描线：盖在内容上但不拦点击，透明度低到不影响阅读 */
.wb[data-wb-theme="hud"]::after {
  content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 40;
  background: repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.016) 0 1px, transparent 1px 3px);
}
.wb[data-wb-theme="hud"] ::selection { background: rgba(59, 227, 255, 0.3); }
.wb[data-wb-theme="hud"] .wb-scroll { scrollbar-color: rgba(59, 227, 255, 0.25) transparent; }

/* 切角面板：右上、左下切角，左上、右下亮色角标（--hc 可由各块改成项目色或琥珀） */
.wb[data-wb-theme="hud"] .wb-glass {
  border-radius: 0; border: 1px solid var(--wb-line); box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none;
  clip-path: polygon(0 0, calc(100% - var(--wb-cut)) 0, 100% var(--wb-cut), 100% 100%, var(--wb-cut) 100%, 0 calc(100% - var(--wb-cut)));
  background:
    linear-gradient(var(--hc), var(--hc)) left top / ${a(1.1)} 2px no-repeat border-box,
    linear-gradient(var(--hc), var(--hc)) left top / 2px ${a(1.1)} no-repeat border-box,
    linear-gradient(var(--hc), var(--hc)) right bottom / ${a(1.1)} 2px no-repeat border-box,
    linear-gradient(var(--hc), var(--hc)) right bottom / 2px ${a(1.1)} no-repeat border-box,
    linear-gradient(45deg, transparent calc(50% - 1px), var(--wb-line-2) 50%, transparent calc(50% + 1px)) right top / var(--wb-cut) var(--wb-cut) no-repeat border-box,
    linear-gradient(45deg, transparent calc(50% - 1px), var(--wb-line-2) 50%, transparent calc(50% + 1px)) left bottom / var(--wb-cut) var(--wb-cut) no-repeat border-box,
    linear-gradient(180deg, color-mix(in srgb, var(--hc) 5%, var(--wb-panel)), var(--wb-panel) 40%) padding-box;
}

/* 字体：标题、数字、英文标签用 Chakra Petch；读数用 Share Tech Mono；中文回落系统字体 */
.wb[data-wb-theme="hud"] .wb-h h2 { font-family: var(--wb-hud); font-weight: 700; letter-spacing: 0.06em; }
.wb[data-wb-theme="hud"] .wb-h .hint { font-family: var(--wb-mono); letter-spacing: 0.03em; }
.wb[data-wb-theme="hud"] .wb-eyebrow { font-family: var(--wb-mono); font-weight: 400; letter-spacing: 0.12em; color: var(--wb-accent); }
.wb[data-wb-theme="hud"] .wb-label { border-radius: 0; font-family: var(--wb-mono); font-weight: 400; letter-spacing: 0.04em; border: 1px solid color-mix(in srgb, var(--t) 45%, transparent); background: color-mix(in srgb, var(--t) 9%, transparent); }

/* 按钮：切角，青色描边；主按钮实心青色 */
.wb[data-wb-theme="hud"] .wb-btn {
  border-radius: 0; font-family: var(--wb-hud); font-weight: 600; letter-spacing: 0.05em; color: var(--wb-accent);
  background: rgba(59, 227, 255, 0.06); border-color: rgba(59, 227, 255, 0.5);
  clip-path: polygon(0 0, calc(100% - ${a(.45)}) 0, 100% ${a(.45)}, 100% 100%, ${a(.45)} 100%, 0 calc(100% - ${a(.45)}));
}
.wb[data-wb-theme="hud"] .wb-btn:hover:not(:disabled) { background: rgba(59, 227, 255, 0.16); color: #fff; }
.wb[data-wb-theme="hud"] .wb-btn.primary { color: var(--wb-bg0); background: var(--wb-accent); border-color: var(--wb-accent); box-shadow: none; }
.wb[data-wb-theme="hud"] .wb-btn.primary:hover:not(:disabled) { background: #8af0ff; filter: none; }
.wb[data-wb-theme="hud"] .wb-btn.icon { color: var(--wb-muted); border-color: var(--wb-line-2); background: transparent; clip-path: none; }
.wb[data-wb-theme="hud"] .wb-btn.icon:hover:not(:disabled) { color: var(--wb-accent); border-color: rgba(59, 227, 255, 0.5); }

/* 胶囊：直角，读数字体 */
.wb[data-wb-theme="hud"] .wb-chip { border-radius: 0; font-family: var(--wb-mono); letter-spacing: 0.03em; }

/* 页签：选中时底部发光线，不再填色块 */
.wb[data-wb-theme="hud"] .wb-tab { position: relative; border-radius: 0; border-color: transparent; }
.wb[data-wb-theme="hud"] .wb-tab:hover { background: rgba(59, 227, 255, 0.04); }
.wb[data-wb-theme="hud"] .wb-tab.active { border-color: transparent; box-shadow: none; background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--c) 16%, transparent)); }
.wb[data-wb-theme="hud"] .wb-tab.active::after { content: ""; position: absolute; left: ${a(.5)}; right: ${a(.5)}; bottom: -1px; height: 2px; background: var(--c); box-shadow: 0 0 ${a(.6)} var(--c); }
.wb[data-wb-theme="hud"] .wb-tab .n { font-family: var(--wb-mono); color: var(--c); }

/* 顶栏：终端状态条（不切角、无角标，底边一条线加刻度） */
.wb[data-wb-theme="hud"] .wb-topbar.wb-glass {
  clip-path: none; border: 0; border-bottom: 1px solid var(--wb-line-2);
  background: linear-gradient(180deg, rgba(7, 16, 29, 0.95), rgba(7, 16, 29, 0.6));
}
.wb[data-wb-theme="hud"] .wb-topbar.wb-glass::after { content: ""; position: absolute; left: 0; right: 0; bottom: ${a(-.45)}; height: ${a(.4)}; pointer-events: none; opacity: 0.6;
  background: repeating-linear-gradient(90deg, var(--wb-line-2) 0 1px, transparent 1px ${a(1.5)});
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent); mask-image: linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent); }
.wb[data-wb-theme="hud"] .wb-brand { font-family: var(--wb-hud); letter-spacing: 0.14em; border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-brand.active { border-color: transparent; background: none; }
.wb[data-wb-theme="hud"] .wb-brand .mark { border-radius: 0; color: var(--wb-bg0); background: var(--wb-accent); box-shadow: none; width: ${a(1.9)}; height: ${a(2.1)};
  clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); filter: drop-shadow(0 0 ${a(.35)} var(--wb-accent)); }
.wb[data-wb-theme="hud"] .wb-sep { background: var(--wb-line); height: ${a(1.8)}; }
.wb[data-wb-theme="hud"] .wb-navtabs .dot { border-radius: 0; transform: rotate(45deg); width: ${a(.45)}; height: ${a(.45)}; }
.wb[data-wb-theme="hud"] .wb-navtabs .code { font-family: var(--wb-mono); font-weight: 400; }
.wb[data-wb-theme="hud"] .wb-navtabs .wb-tab.active .code { color: var(--c); }
.wb[data-wb-theme="hud"] .wb-navtabs .badge { border-radius: 0; font-family: var(--wb-mono); color: var(--wb-bg0); }
.wb[data-wb-theme="hud"] .wb-chips { gap: 0; }
.wb[data-wb-theme="hud"] .wb-chips .wb-chip { border: 0; border-left: 1px solid var(--wb-line); background: none; padding: ${a(.2)} ${a(.75)}; font-size: ${a(.88)}; }
.wb[data-wb-theme="hud"] .wb-chips button.wb-chip:hover { background: rgba(59, 227, 255, 0.07); }

/* 显示控件与浮层 */
.wb[data-wb-theme="hud"] .wb-display-btn .v { font-family: var(--wb-mono); color: #fff; }
.wb[data-wb-theme="hud"] .wb-display-btn.on { background: rgba(59, 227, 255, 0.16); color: #fff; }
.wb[data-wb-theme="hud"] .wb-display-h b { font-family: var(--wb-hud); letter-spacing: 0.06em; }
.wb[data-wb-theme="hud"] .wb-display-h .en { font-family: var(--wb-hud); font-weight: 600; }
.wb[data-wb-theme="hud"] .wb-display-h .val { font-family: var(--wb-hud); text-shadow: 0 0 ${a(.8)} rgba(59, 227, 255, 0.45); }
.wb[data-wb-theme="hud"] .wb-theme-card { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-display-scale, .wb[data-wb-theme="hud"] .wb-display-presets button { font-family: var(--wb-mono); }
.wb[data-wb-theme="hud"] .wb-display-presets { gap: 1px; background: var(--wb-line); border: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-display-presets button { border: 0; border-radius: 0; background: var(--wb-panel); }
.wb[data-wb-theme="hud"] .wb-display-presets button.on { color: var(--wb-bg0); background: var(--wb-accent); }
.wb[data-wb-theme="hud"] .wb-display-pop input[type=range]::-webkit-slider-runnable-track { border-radius: 0; background: linear-gradient(90deg, var(--wb-accent) 0 var(--p), rgba(80, 200, 255, 0.14) var(--p) 100%); }
.wb[data-wb-theme="hud"] .wb-display-pop input[type=range]::-webkit-slider-thumb { border-radius: 0; width: ${a(.8)}; height: ${a(1.3)}; margin-top: ${a(-.48)}; background: #dff6ff;
  clip-path: polygon(0 0, 100% 0, 100% 75%, 50% 100%, 0 75%); box-shadow: none; }

/* 公共小部件：分段条、仪表、面板标题行 */
.wb-hud-seg { display: flex; gap: 2px; height: ${a(.5)}; min-width: ${a(3)}; }
.wb-hud-seg i { flex: 1; background: rgba(80, 200, 255, 0.12); }
.wb-hud-seg i.on { background: var(--t); box-shadow: 0 0 ${a(.35)} var(--t); }
.wb-hud-gauge { flex: none; overflow: visible; }
.wb-hud-gauge .spin { transform-origin: 60px 60px; animation: wb-spin 40s linear infinite; }
.wb-hud-gauge .big { font-family: var(--wb-hud); font-weight: 700; font-size: 22px; fill: #fff; }
.wb-hud-gauge .pct { font-size: 11px; }
.wb-hud-gauge .lab { font-family: var(--wb-mono); font-size: 6.5px; letter-spacing: 1.2px; fill: var(--wb-muted); }
.wb-hud-gauge .sub { font-family: var(--wb-mono); font-size: 6.5px; fill: var(--wb-faint); }
.wb-ph { display: flex; align-items: center; gap: ${a(.6)}; margin-bottom: ${a(.8)}; min-width: 0; }
.wb-ph .idx { font-family: var(--wb-mono); font-size: ${a(.75)}; color: var(--wb-bg0); background: var(--hc); padding: 0 ${a(.3)}; line-height: ${a(1.25)}; flex: none;
  clip-path: polygon(0 0, 100% 0, 100% 70%, 80% 100%, 0 100%); }
.wb-ph .t { font-family: var(--wb-hud); font-weight: 700; font-size: ${a(1.02)}; letter-spacing: 0.06em; white-space: nowrap; }
.wb-ph .en { font-family: var(--wb-hud); font-weight: 600; font-size: ${a(.7)}; letter-spacing: 0.22em; color: var(--hc); opacity: 0.75; white-space: nowrap; }
.wb-ph .rule { flex: 1; min-width: ${a(1.5)}; height: ${a(.4)};
  background: linear-gradient(var(--wb-line-2), var(--wb-line-2)) left center / 100% 1px no-repeat, repeating-linear-gradient(90deg, var(--wb-line-2) 0 1px, transparent 1px ${a(.6)}) left bottom / 100% ${a(.4)} no-repeat;
  -webkit-mask-image: linear-gradient(90deg, #000, transparent); mask-image: linear-gradient(90deg, #000, transparent); }
.wb-ph .meta { font-family: var(--wb-mono); font-size: ${a(.75)}; color: var(--wb-muted); white-space: nowrap; letter-spacing: 0.04em; }
.wb[data-wb-theme="hud"] .wb-led { width: ${a(.5)}; height: ${a(.5)}; border-radius: 50%; background: var(--t, var(--wb-ok)); box-shadow: 0 0 ${a(.35)} var(--t, var(--wb-ok)); flex: none; display: inline-block; }
.wb[data-wb-theme="hud"] .wb-led.blink { animation: wb-blink 1.4s steps(2) infinite; }

/* dsh 给所有元素设了 corner-shape（超椭圆圆角），会把指挥舱里的正圆（雷达、指示灯）变成圆角方形，这里改回正圆 */
.wb[data-wb-theme="hud"] .wb-led, .wb[data-wb-theme="hud"] .wb-chat-orb, .wb[data-wb-theme="hud"] .wb-chat-orb::before { corner-shape: round; }

/* 开场显影：只在切换风格或打开页面时播放一次（页面片段给面板加 .wb-boot 和 --i 序号） */
.wb[data-wb-theme="hud"] .wb-boot { animation: wb-hud-boot 0.5s cubic-bezier(.2, .7, .2, 1) backwards; animation-delay: calc(var(--i, 0) * 70ms); }
@keyframes wb-hud-boot { from { opacity: 0; transform: translateY(${a(.6)}); } to { opacity: 1; transform: none; } }
@keyframes wb-blink { 50% { opacity: 0.25; } }
@keyframes wb-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .wb[data-wb-theme="hud"] *, .wb[data-wb-theme="hud"] *::before, .wb[data-wb-theme="hud"] *::after { animation: none !important; transition: none !important; }
}
`),me.push(`
/*
 * chat-theme.css — 工作台内嵌 dsh 对话的深蓝科技风（A 方案）主题覆盖
 *
 * 挂载点：[data-dsh-plugin="workbench"] .wb-chat（插件包住
 *   renderFactorySlot('conversation.content', { variant: 'embedded' }) 的外层 div）。
 *
 * 来源（dsh 仓库，只读参考）：
 *   - packages/client/ui-theme/src/styles/design-platform.css
 *       --dsw-static-*（基础色板）、--dsw-alias-* / --dsw-specific-* / --dsw-menu-*（语义令牌），
 *       浅色挂在 \`body\`，深色挂在 \`body[data-ds-dark-theme]\`。
 *   - packages/client/ui-theme/src/styles/gradient-shadow-text.css
 *       --dsw-elevation-stroke-color（body 上 = var(--dsw-alias-border-l4)）、--dsw-linear-*、阴影；
 *       --dsw-elevation-stroke/-panel/-prominent/-soft 用 \`body, body *\` 逐元素声明。
 *   - packages/client/ui-theme/src/styles/scrollbar.css
 *       --dsh-scrollbar-thumb(-hover) 在 body 上 = var(--dsw-alias-scrollbar-*-l1)。
 *   - packages/client/ui-theme/src/styles/shiki.css   --shiki-*（代码高亮色）。
 *   - packages/client/ui-theme/src/styles/base.css     --dsw-alias-settings-card-*。
 *
 * 为什么必须重定义 alias 层本身（而不是只改 --dsw-static-*）：
 *   alias 在 body 上写成 var(--dsw-static-xxx)，自定义属性在声明它的元素上就完成 var() 替换，
 *   子元素继承的是 body 上算好的颜色值。所以在 .wb-chat 上改 --dsw-static-* 不会影响任何 alias；
 *   同理 --dsh-scrollbar-thumb、--dsw-elevation-stroke-color、--dsw-alias-button-primary-fill
 *   （= var(--dsw-alias-brand-primary)）、--dsw-specific-menu、--dsw-alias-tooltip-key-bg、
 *   --dsw-alias-turn-trigger-bg、--shiki-foreground/background 等派生值也都要在这里重新声明。
 *   本文件对 design-platform.css 中全部 alias / specific 令牌给出字面量（同一元素上引用本文件的
 *   --wbc-* 调色板变量是安全的，因为它们在 .wb-chat 上一起求值），所以 dsh 浅色/深色都生效。
 *   组件 module.css 里在自身元素上重绑的令牌（如 --dsw-elevation-stroke-color: var(--dsw-alias-border-l2)、
 *   --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2)）在后代元素求值，会自动吃到这里的值。
 *
 * 局限（详见末尾说明）：
 *   1. 通过 createPortal 挂到 document.body 的浮层（Tooltip(portal)、HoverCard、Modal、SubmenuPanel、
 *      Menu(portal)、ModelSelect 下拉、ContextMeter 弹层、Toast、图片灯箱、拖拽遮罩等）不在 .wb-chat 子树里，
 *      靠第 3 节的 body:has() 规则覆盖：只要工作台对话挂载着，body 下其它根节点都会被染色
 *      （包括工作台以外 dsh 自己弹出的浮层）。不需要可整节删除。
 *   2. 写死在 JS/SVG 里的颜色改不了：文件类型图标 artwork（code-file-icon-artwork.ts）、
 *      插件/引导/拖拽插画（plugin-artwork.tsx / guide-artwork.tsx / DropOverlay.tsx）、
 *      KaTeX 解析错误色 #cc0000（markdown/katex.tsx 内联 style）、终端输出里 256 色/真彩色 ANSI（ansi.ts 内联 rgb）。
 *   3. --dsw-static-* 只影响直接引用它的少数地方（FileTypeIcon 默认色、ansi.ts 的 blue 系），本文件不改。
 *   4. 投影里写死的 rgba(0,0,0,…) 软阴影保持原样（深底上几乎不可见，分层主要靠描边）。
 *   5. tertiary 文字、layer-1/2/3、illustration 等 A 方案未给出的中间档为派生值，已在调色板处标注。
 */

/* ===================================================================== */
/* 1. 令牌覆盖：内嵌对话容器 + （第 3 节）portal 浮层根节点              */
/* ===================================================================== */
/* 用 :where() 把特异性压到 0：让第 2 节和 dsh 组件在自身元素上的重绑（如浮层根上的
   --dsh-scrollbar-thumb / --dsw-elevation-stroke-color）都能正常覆盖；:where 的列表是宽容的，
   浏览器不支持 :has() 时只丢弃第二项。 */
:where(
  [data-dsh-plugin="workbench"] .wb-chat,
  body:has([data-dsh-plugin="workbench"] .wb-chat) > :not(:has([data-dsh-plugin="workbench"]))
) {
  /* ---- A 方案调色板（改色只改这里） ---- */
  --wbc-bg: #0a1122;                         /* 页面底 */
  --wbc-panel: rgba(15, 23, 43, 0.64);       /* 面板 */
  --wbc-solid: #0e1629;                      /* 实色面板 */
  --wbc-panel-2: rgba(24, 35, 62, 0.5);      /* 次级面板 */
  --wbc-layer-2: #131c34;                    /* 派生：panel-2 叠在 solid 上的实色 */
  --wbc-layer-3: #18233f;                    /* 派生：再高一层的实色 */
  --wbc-raised: #1a2542;                     /* 派生：tooltip / hovercard / toast 等浮起面 */
  --wbc-line: rgba(148, 166, 204, 0.13);     /* 线条 */
  --wbc-line-2: rgba(148, 166, 204, 0.24);   /* 强线条 */
  --wbc-hover: rgba(148, 166, 204, 0.1);     /* 取自 client.js --wb-hover */
  --wbc-text: #e7edf9;                       /* 文字 */
  --wbc-muted: #94a3c0;                      /* 次要 */
  --wbc-tertiary: #7a88a5;                   /* 派生：次要与弱之间（dsh tertiary 用量最大） */
  --wbc-faint: #5d6b88;                      /* 弱 */
  --wbc-accent: #5b9dff;                     /* 强调 */
  --wbc-accent-hover: #7ab0ff;               /* 派生 */
  --wbc-ok: #34d399;                         /* 成功 */
  --wbc-warn: #fbbf24;                       /* 警告 */
  --wbc-err: #f87171;                        /* 错误 */
  --wbc-violet: #a78bfa;                     /* 取自 client.js --wb-violet，用于 done 态 */
  --wbc-grad: linear-gradient(135deg, #4f8dff, #7c5cff);       /* 主按钮渐变 */
  --wbc-grad-hover: linear-gradient(135deg, #6a9fff, #8f74ff); /* 派生 */
  --wbc-code-bg: #0a1122;

  color-scheme: dark;

  /* ---- 背景层级 ---- */
  /* bg-base 被 ConversationRoot 根背景、sticky 头（代码块 banner、ToolRow、ReasoningRow、
     compaction 按钮）、输入框上方渐隐带共用，必须不透明，否则滚动内容会透出来。 */
  --dsw-alias-bg-base: var(--wbc-solid);
  --dsw-alias-bg-layer-1: var(--wbc-solid);
  --dsw-alias-bg-layer-2: var(--wbc-layer-2);
  --dsw-alias-bg-layer-3: var(--wbc-layer-3);
  --dsw-alias-bg-module-platform: var(--wbc-panel-2);
  --dsw-alias-bg-multi-select: rgba(91, 157, 255, 0.1);
  --dsw-alias-bg-overlay: var(--wbc-raised);
  --dsw-alias-bg-skeleton: rgba(148, 166, 204, 0.08);
  --dsw-alias-bg-document-preview: var(--wbc-solid);
  --dsw-alias-bg-document-selection: rgba(91, 157, 255, 0.35);
  --dsw-alias-label-document-preview: var(--wbc-muted);
  --dsw-alias-bg-mask-1: rgba(3, 6, 14, 0.6);
  --dsw-alias-bg-mask-2: rgba(3, 6, 14, 0.35);
  --dsw-alias-bg-mask-3: rgba(3, 6, 14, 0.7);
  --dsw-alias-bg-mask-photo: rgba(3, 6, 14, 0.9);
  --dsw-alias-bg-mask-drop: rgba(10, 17, 34, 0.7);
  --dsw-alias-card-fill: var(--wbc-panel-2);
  --dsw-alias-card-fill-hover: rgba(36, 50, 86, 0.6);
  --dsw-alias-card-tile-fill: rgba(148, 166, 204, 0.05);
  --dsw-alias-settings-card-fill: var(--wbc-layer-2);
  --dsw-alias-settings-card-stroke: var(--wbc-line-2);

  /* ---- 文字 ---- */
  --dsw-alias-label-primary: var(--wbc-text);
  --dsw-alias-label-primary-bluish: var(--wbc-text);
  --dsw-alias-label-primary-dimmed: #cdd6e8;
  --dsw-alias-label-primary-foreground: #ffffff;   /* 主按钮/开关上的字 */
  --dsw-alias-label-primary-inverted: var(--wbc-bg);
  --dsw-alias-label-secondary: var(--wbc-muted);
  --dsw-alias-label-tertiary: var(--wbc-tertiary);
  --dsw-alias-label-caption: var(--wbc-faint);
  --dsw-alias-label-dimmed: #3b4766;
  --dsw-alias-label-on-color: #ffffff;
  --dsw-alias-label-shimmer: rgba(231, 237, 249, 0.45);
  --dsw-alias-label-deep-diving: #8fb8ff;
  --dsw-alias-label-deep-diving-shimmer: #c3d8ff;
  --dsw-alias-brand-primary: var(--wbc-text);
  --dsw-alias-brand-primary-invert: var(--wbc-text);
  --dsw-alias-brand-text: var(--wbc-text);
  --dsw-alias-brand-primary-new-colorprimary-new-color: var(--wbc-accent);
  --dsw-alias-link: var(--wbc-accent);
  --dsw-alias-menu-icon: #cdd6e8;

  /* ---- 边框 ---- */
  --dsw-alias-border-l1: rgba(148, 166, 204, 0.09);
  --dsw-alias-border-l2: var(--wbc-line);
  --dsw-alias-border-l2-darkmode-thin: rgba(148, 166, 204, 0.09);
  --dsw-alias-border-l3: rgba(148, 166, 204, 0.18);
  --dsw-alias-border-l4: var(--wbc-line-2);
  --dsw-alias-border-inverted: rgba(148, 166, 204, 0.06);
  --dsw-alias-border-inverted2: rgba(148, 166, 204, 0.08);
  --dsw-alias-border-selected: rgba(91, 157, 255, 0.5);
  /* body 上 = var(--dsw-alias-border-l4) 已算好，需重声明 */
  --dsw-elevation-stroke-color: var(--wbc-line-2);

  /* ---- 交互态 ---- */
  --dsw-alias-interactive-bg-hover: var(--wbc-hover);
  --dsw-alias-interactive-bg-active: rgba(148, 166, 204, 0.14);
  --dsw-alias-interactive-bg-hover-accent: rgba(91, 157, 255, 0.2);
  --dsw-alias-interactive-bg-hover-danger: rgba(248, 113, 113, 0.12);
  --dsw-alias-interactive-bg-hover-solid: var(--wbc-layer-3);
  --dsw-alias-turn-trigger-bg: var(--wbc-hover);
  --dsw-alias-turn-trigger-bg-hover: rgba(148, 166, 204, 0.14);

  /* ---- 按钮 ---- */
  /* primary/info 在这里保持纯色：portal 浮层里有 border-color / color / color-mix 消费者，
     渐变会让它们失效。渐变只在第 2 节对 .wb-chat 内部单独开启。 */
  --dsw-alias-button-primary-fill: var(--wbc-accent);
  --dsw-alias-button-primary-hover: var(--wbc-accent-hover);
  --dsw-alias-button-primary-dimmed: rgba(148, 166, 204, 0.16);
  --dsw-alias-button-info-fill: var(--wbc-accent);
  --dsw-alias-button-info-hover: var(--wbc-accent-hover);
  --dsw-alias-button-contrast-fill: var(--wbc-text);
  --dsw-alias-button-elevated-fill: var(--wbc-raised);
  --dsw-alias-button-floating-fill: var(--wbc-solid);
  --dsw-alias-button-floating-hover: var(--wbc-layer-3);
  --dsw-alias-button-ghost-active-border: var(--wbc-line-2);
  --dsw-alias-button-ghost-active-fill: rgba(91, 157, 255, 0.14);
  --dsw-alias-button-ghost-active-hover: rgba(91, 157, 255, 0.2);
  --dsw-alias-button-tool-bar-fill: rgba(24, 35, 62, 0.7);
  --dsw-alias-button-tool-bar-hover: rgba(24, 35, 62, 0.85);
  --dsw-alias-button-tool-bar-fill-invisible: rgba(10, 17, 34, 0.36);
  --dsw-alias-switch-thumb: var(--wbc-text);

  /* ---- 状态色 ---- */
  --dsw-alias-state-business-primary: var(--wbc-accent);   /* 也是 :focus-visible 默认描边色 */
  --dsw-alias-state-business-tertiary: rgba(91, 157, 255, 0.16);
  --dsw-alias-state-success-primary: var(--wbc-ok);
  --dsw-alias-state-success-secondary: #6ee7b7;
  --dsw-alias-state-success-tertiary: rgba(52, 211, 153, 0.14);
  --dsw-alias-state-warn-primary: var(--wbc-warn);
  --dsw-alias-state-warn-secondary: #fcd34d;
  --dsw-alias-state-warn-label: var(--wbc-warn);
  --dsw-alias-state-warn-tertiary: rgba(251, 191, 36, 0.14);
  --dsw-alias-state-error-primary: var(--wbc-err);
  --dsw-alias-state-error-secondary: #fca5a5;
  --dsw-alias-state-done-primary: var(--wbc-violet);
  --dsw-alias-state-idle-primary: #3b4766;
  --dsw-alias-trajectory-accent: var(--wbc-accent);
  --dsw-alias-chart-messages: var(--wbc-accent);
  --dsw-alias-chart-system: var(--wbc-muted);
  --dsw-alias-chart-tools: var(--wbc-violet);

  /* ---- Markdown / 代码块 / diff ---- */
  --dsw-alias-markdown-code-block: var(--wbc-code-bg);
  --dsw-alias-markdown-code-block-banner: #111a2f;
  --dsw-alias-markdown-code-segment-selected: var(--wbc-raised);
  --dsw-alias-markdown-code-segment-unselected: var(--wbc-code-bg);
  --dsw-alias-markdown-inline-code: rgba(148, 166, 204, 0.14);
  --dsw-alias-markdown-citation: rgba(148, 166, 204, 0.14);
  --dsw-alias-markdown-placeholder: var(--wbc-panel-2);
  --dsw-alias-markdown-tag: rgba(148, 166, 204, 0.12);
  --dsw-alias-code-diff-added: rgba(52, 211, 153, 0.12);
  --dsw-alias-code-diff-deleted: rgba(248, 113, 113, 0.12);
  /* 文件 diff 原本是不透明色（可能用于 sticky gutter），这里给叠在代码底上的实色 */
  --dsw-alias-file-diff-added-bg: #102c33;
  --dsw-alias-file-diff-added-gutter: #0d202c;
  --dsw-alias-file-diff-added-marker: var(--wbc-ok);
  --dsw-alias-file-diff-deleted-bg: #2b1e2d;
  --dsw-alias-file-diff-deleted-gutter: #1d1928;
  --dsw-alias-file-diff-deleted-marker: var(--wbc-err);
  --dsw-alias-json-tree-hover: rgba(148, 166, 204, 0.06);
  --dsw-alias-json-tree-icon: var(--wbc-muted);
  --dsw-alias-json-tree-keyword: #8fb8ff;
  --dsw-alias-json-tree-number: #8fb8ff;
  --dsw-alias-json-tree-property: #67e8f9;
  --dsw-alias-json-tree-punctuation: var(--wbc-text);
  --dsw-alias-json-tree-string: #fca5a5;
  /* shiki：:root 上 --shiki-foreground/background 引用的 alias 在 :root 尚未定义，这里直接给值 */
  --shiki-foreground: var(--wbc-text);
  --shiki-background: var(--wbc-code-bg);
  --shiki-token-constant: #67e8f9;
  --shiki-token-string: #7ee2b8;
  --shiki-token-comment: #6b7894;
  --shiki-token-keyword: #c4a1ff;
  --shiki-token-parameter: #fbbf77;
  --shiki-token-function: #8fb8ff;
  --shiki-token-string-expression: #5eead4;
  --shiki-token-punctuation: var(--wbc-muted);
  --shiki-token-link: var(--wbc-accent);

  /* ---- 滚动条 ---- */
  --dsw-alias-scrollbar-bg-l1: rgba(148, 166, 204, 0.22);
  --dsw-alias-scrollbar-bg-l2: rgba(148, 166, 204, 0.28);
  --dsw-alias-scrollbar-hover-l1: rgba(148, 166, 204, 0.36);
  --dsw-alias-scrollbar-hover-l2: rgba(148, 166, 204, 0.42);
  /* body 上已算好的 thumb 色，需重声明（浮层自己会重绑到 l2，自动吃到上面的 l2） */
  --dsh-scrollbar-thumb: rgba(148, 166, 204, 0.22);
  --dsh-scrollbar-thumb-hover: rgba(148, 166, 204, 0.36);

  /* ---- 浮层 / 菜单 / 提示 ---- */
  --dsw-menu-surface-fill: rgba(14, 22, 41, 0.9);
  --dsw-alias-menu-group-header-fill: rgba(14, 22, 41, 0.96);
  --dsw-specific-menu: rgba(14, 22, 41, 0.94);
  --dsw-alias-tooltip-bg: var(--wbc-raised);
  --dsw-alias-tooltip-key-bg: #2a3656;
  --dsw-alias-tooltip-label: var(--wbc-text);
  --dsw-alias-hovercard-bg: var(--wbc-raised);
  --dsw-alias-hovercard-label-primary: var(--wbc-text);
  --dsw-alias-hovercard-label-secondary: var(--wbc-muted);
  --dsw-alias-hovercard-label-tertiary: var(--wbc-faint);
  --dsw-alias-hovercard-state-done: var(--wbc-violet);
  --dsw-alias-hovercard-state-error: var(--wbc-err);
  --dsw-alias-toast-bg: var(--wbc-raised);
  --dsw-alias-toast-label: var(--wbc-text);
  --dsw-alias-toast-action: var(--wbc-accent);

  /* ---- 组件专用（specific） ---- */
  --dsw-specific-bubble: rgba(91, 157, 255, 0.16);           /* 用户消息气泡 */
  --dsw-specific-bubble-highlight: rgba(91, 157, 255, 0.28);
  --dsw-specific-input-major: var(--wbc-layer-2);            /* 输入框卡片、审批/提问面板、附件卡 */
  --dsw-specific-login-input: var(--wbc-bg);
  --dsw-specific-selector: var(--wbc-layer-3);
  --dsw-specific-tip: var(--wbc-panel-2);
  --dsw-specific-file-upload-track: rgba(148, 166, 204, 0.16);
  --dsw-specific-guide-hero: var(--wbc-layer-3);
  --dsw-specific-sidebar-fill: var(--wbc-bg);
  --dsw-specific-sidebar-nav-item-active: rgba(148, 166, 204, 0.14);
  --dsw-specific-sidebar-nav-item-active-accent: rgba(91, 157, 255, 0.16);
  --dsw-specific-sidebar-right-flash: var(--wbc-accent);

  /* ---- 插画 ---- */
  --dsw-alias-illustration-background: var(--wbc-layer-2);
  --dsw-alias-illustration-backing: #24304f;
  --dsw-alias-illustration-detail: #3a4767;
  --dsw-alias-illustration-inset: #24304f;
  --dsw-alias-illustration-shadow: #24304f;
  --dsw-alias-illustration-surface: #2a3656;

  /* ---- 渐变 ---- */
  --dsw-linear-gradient-think: linear-gradient(180deg, #0e1629 20.19%, rgba(14, 22, 41, 0) 100%);
  --dsw-linear-think-select: linear-gradient(180deg, #18233f 20.19%, rgba(24, 35, 63, 0) 100%);
}

/* ===================================================================== */
/* 2. 只在内嵌对话里生效的结构规则                                      */
/* ===================================================================== */
[data-dsh-plugin="workbench"] .wb-chat {
  color: var(--wbc-text);
  /* ui-primitives Button(variant=primary) 用 \`background:\` 简写消费，渐变可直接生效；
     .wb-chat 子树内没有把它当 color / border-color 用的消费者（FeedbackDialog 走 portal，见第 1 节）。 */
  --dsw-alias-button-primary-fill: var(--wbc-grad);
  --dsw-alias-button-primary-hover: var(--wbc-grad-hover);
}

/* 发送/停止按钮：InputBar.module.css \`.primary { background: var(--dsw-alias-button-info-fill) }\`，
   按钮本身只有哈希类名，所以在输入卡片（data-composer-card）范围内把 info-fill 换成渐变。
   副作用：若提问面板（QuestionComposer .badge 用 \`color: var(--dsw-alias-button-info-fill)\`）
   渲染在输入卡片内，该徽标文字会退回继承色（未确认其挂载位置）。 */
[data-dsh-plugin="workbench"] .wb-chat [data-composer-card] {
  --dsw-alias-button-info-fill: var(--wbc-grad);
  --dsw-alias-button-info-hover: var(--wbc-grad-hover);
}

/* 用户消息气泡描边：UserMessageBubble 没有边框令牌，用 UserContent 输出的 data-message-bubble。
   用 inset box-shadow 而非 border，避免改变布局。 */
[data-dsh-plugin="workbench"] .wb-chat [data-message-bubble] {
  box-shadow: inset 0 0 0 1px rgba(91, 157, 255, 0.25);
}

/* ===================================================================== */
/* 3. portal 浮层                                                        */
/* ===================================================================== */
/* 第 1 节选择器的第二项：body:has(工作台对话) > :not(:has(工作台))。
   dsh 的 Menu(portal)、SubmenuPanel、Tooltip(portal)、HoverCard、Modal、ModelSelect 下拉、
   ContextMeter 弹层、MenuSurface 的 macOS backing 等都 createPortal 到 document.body 的直接子节点，
   不在 .wb-chat 里，只能这样命中。代价：工作台对话挂载期间，dsh 其它位置弹出的浮层也会是深蓝配色。
   不想要这个行为：删掉第 1 节 :where() 里的第二项即可。 */

`),me.push(`
/*
 * chat-theme-hud.css — 工作台内嵌 dsh 对话的「指挥舱 / HUD」主题覆盖（第二套风格）
 *
 * 挂载点：.wb[data-wb-theme="hud"] .wb-chat
 *   （插件根 [data-dsh-plugin="workbench"] > .wb[data-wb-theme] > … > .wb-chat，
 *   .wb-chat 包住 renderFactorySlot('conversation.content', { variant: 'embedded' })）。
 *   portal 浮层：body:has(.wb[data-wb-theme="hud"] .wb-chat) > :not(:has([data-dsh-plugin="workbench"]))。
 *
 * 与 A 方案（client-parts/chat-theme.css）的关系：
 *   本文件拼接在 A 方案块之后，必须一起加载。原理、令牌来源和局限与 A 文件头注释完全相同
 *   （alias 在 body 上已求值，所以在 .wb-chat 上重声明整套 alias / specific 令牌、
 *   --dsh-scrollbar-thumb、--dsw-elevation-stroke-color、--shiki-* 等派生值），这里不再重复。
 *   第 1 节逐项对应 A 文件第 1 节的同一份令牌清单 + --wbc-* 调色板变量，只换成 HUD 取值。
 *
 * 优先级（为什么能盖过 A）：
 *   - 第 1 节同样用 :where()，特异性 0，与 A 的第 1 节相同 -> 靠「后出现」取胜。
 *     A 和本文件的 portal 选择器在 HUD 对话挂载时会同时命中 body 下的浮层根节点，同样靠顺序取胜。
 *   - A 第 2 节的结构规则特异性为 (0,2,0) / (0,3,0)：
 *       [data-dsh-plugin="workbench"] .wb-chat                         (0,2,0)
 *       [data-dsh-plugin="workbench"] .wb-chat [data-composer-card]    (0,3,0)
 *       [data-dsh-plugin="workbench"] .wb-chat [data-message-bubble]   (0,3,0)
 *     本文件第 2 节以 .wb[data-wb-theme="hud"] .wb-chat 开头，分别为 (0,3,0) / (0,4,0)，稳赢。
 *
 * 调色板来源：client.js 中 .wb[data-wb-theme="hud"] 的 --wb-* 变量与样稿 _mockups/c.css
 *   （.msg-user / .composer / .send / .msg-ai code）。portal 浮层不在 .wb 子树里，拿不到 --wb-*，
 *   所以 --wbc-* 全部写字面量。
 *
 * 外形处理（只动描边和颜色，无动效、无发光）：
 *   - 切角用 dsh 已在用的 corner-shape（ui-theme/src/styles/corner-shape.css 对所有元素写
 *     corner-shape: var(--dsw-corner-shape)），这里在具体元素上改成 bevel。
 *     corner-shape 不裁剪任何东西：描边 / box-shadow / 焦点框都会沿切角走，溢出内容（菜单、
 *     命令面板、滚动条）不受影响；不支持 corner-shape 的引擎退回为同半径的小圆角。
 *     因此全文件不使用 clip-path。
 *   - 发送按钮只改颜色（info-fill = 青色，label-on-color = 深色箭头）；它没有稳定钩子
 *     （只有哈希类名，aria-busy 还被附件缩略图、ModelSelect 触发器共用），所以不改形状。
 *   - 助手消息左侧青线（样稿 .msg-ai 的 border-left）没有做：需要加左内边距才不压字，属于改布局。
 *   - 行内代码字体保持 dsh 的代码字体（--ds-font-family-code，跟随用户设置；Share Tech Mono
 *     只有拉丁字形），只改颜色和描边。
 *
 * 未映射 / 有意不改的令牌：
 *   - --dsw-specific-sidebar-glass-* / -sidebar-tint / -sidebar-wash-*：侧栏专用，A 方案同样未覆盖。
 *   - --dsw-radius-*：未改（对话里的圆角保持 dsh 原样，只有用户气泡和输入框单独切角）。
 *   - 其余局限（写死在 JS/SVG 的颜色、rgba(0,0,0,…) 软阴影）同 A 文件头第 2–4 条。
 *   - 派生值（tertiary、raised、label-dimmed、illustration、文件 diff 实色、代码高亮）在调色板处标注。
 */

/* ===================================================================== */
/* 1. 令牌覆盖：HUD 内嵌对话容器 + portal 浮层根节点                     */
/* ===================================================================== */
:where(
  .wb[data-wb-theme="hud"] .wb-chat,
  body:has(.wb[data-wb-theme="hud"] .wb-chat) > :not(:has([data-dsh-plugin="workbench"]))
) {
  /* ---- HUD 调色板（改色只改这里） ---- */
  --wbc-bg: #02050b;                         /* --wb-bg0 */
  --wbc-panel: rgba(10, 21, 38, 0.64);       /* --wb-panel-2 的半透明版 */
  --wbc-solid: #07101d;                      /* --wb-panel / --wb-solid：对话底色 */
  --wbc-panel-2: rgba(13, 26, 46, 0.55);     /* --wb-panel-3 的半透明版 */
  --wbc-layer-2: #0a1526;                    /* --wb-panel-2 */
  --wbc-layer-3: #0d1a2e;                    /* --wb-panel-3 */
  --wbc-raised: #10213a;                     /* 派生：tooltip / hovercard / toast 浮起面 */
  --wbc-line: rgba(80, 200, 255, 0.14);      /* --wb-line */
  --wbc-line-2: rgba(80, 200, 255, 0.28);    /* --wb-line-2 */
  --wbc-hover: rgba(59, 227, 255, 0.07);     /* --wb-hover */
  --wbc-text: #dff6ff;                       /* --wb-text */
  --wbc-muted: #8aa6bd;                      /* --wb-muted */
  --wbc-tertiary: #6c889f;                   /* 派生：muted 与 faint 的中点 */
  --wbc-faint: #4f6a82;                      /* --wb-faint */
  --wbc-accent: #3be3ff;                     /* --wb-accent */
  --wbc-accent-hover: #8af0ff;               /* 取自 HUD .wb-btn.primary:hover */
  --wbc-ok: #3dffb0;
  --wbc-warn: #ffb547;
  --wbc-err: #ff4d63;
  --wbc-violet: #b18cff;
  /* HUD 不用渐变：A 第 2 节若仍引用 --wbc-grad，也得到纯青色 */
  --wbc-grad: #3be3ff;
  --wbc-grad-hover: #8af0ff;
  --wbc-code-bg: #040a14;                    /* 派生：比对话底更深一档（样稿 composer 底 rgba(3,8,16)） */

  color-scheme: dark;

  /* ---- 背景层级 ---- */
  --dsw-alias-bg-base: var(--wbc-solid);     /* 必须不透明，见 A 文件说明 */
  --dsw-alias-bg-layer-1: var(--wbc-solid);
  --dsw-alias-bg-layer-2: var(--wbc-layer-2);
  --dsw-alias-bg-layer-3: var(--wbc-layer-3);
  --dsw-alias-bg-module-platform: var(--wbc-panel-2);
  --dsw-alias-bg-multi-select: rgba(59, 227, 255, 0.1);
  --dsw-alias-bg-overlay: var(--wbc-raised);
  --dsw-alias-bg-skeleton: rgba(80, 200, 255, 0.07);
  --dsw-alias-bg-document-preview: var(--wbc-solid);
  --dsw-alias-bg-document-selection: rgba(59, 227, 255, 0.3);
  --dsw-alias-label-document-preview: var(--wbc-muted);
  --dsw-alias-bg-mask-1: rgba(1, 3, 8, 0.62);
  --dsw-alias-bg-mask-2: rgba(1, 3, 8, 0.38);
  --dsw-alias-bg-mask-3: rgba(1, 3, 8, 0.72);
  --dsw-alias-bg-mask-photo: rgba(1, 3, 8, 0.9);
  --dsw-alias-bg-mask-drop: rgba(2, 5, 11, 0.72);
  --dsw-alias-card-fill: var(--wbc-panel-2);
  --dsw-alias-card-fill-hover: rgba(18, 36, 60, 0.62);
  --dsw-alias-card-tile-fill: rgba(80, 200, 255, 0.04);
  --dsw-alias-settings-card-fill: var(--wbc-layer-2);
  --dsw-alias-settings-card-stroke: var(--wbc-line-2);

  /* ---- 文字 ---- */
  --dsw-alias-label-primary: var(--wbc-text);
  --dsw-alias-label-primary-bluish: var(--wbc-text);
  --dsw-alias-label-primary-dimmed: #b9d3e2;       /* 派生 */
  /* 主按钮 / 开关拇指 / 勾选框上的字：填充是青色或浅色，所以用深色（同 dsh 深色模式的取向） */
  --dsw-alias-label-primary-foreground: #02050b;
  --dsw-alias-label-primary-inverted: var(--wbc-bg);
  --dsw-alias-label-secondary: var(--wbc-muted);
  --dsw-alias-label-tertiary: var(--wbc-tertiary);
  --dsw-alias-label-caption: var(--wbc-faint);
  --dsw-alias-label-dimmed: #2c4256;               /* 派生：比 faint 再暗一档 */
  /* 发送按钮箭头（InputBar .primary）与附件删除失败徽标（红底）上的字：青 / 红底配深色 */
  --dsw-alias-label-on-color: #02050b;
  --dsw-alias-label-shimmer: rgba(223, 246, 255, 0.45);
  --dsw-alias-label-deep-diving: #7fe9ff;
  --dsw-alias-label-deep-diving-shimmer: #c4f6ff;
  --dsw-alias-brand-primary: var(--wbc-text);
  --dsw-alias-brand-primary-invert: var(--wbc-text);
  --dsw-alias-brand-text: var(--wbc-text);
  --dsw-alias-brand-primary-new-colorprimary-new-color: var(--wbc-accent);
  --dsw-alias-link: var(--wbc-accent);
  --dsw-alias-menu-icon: #b9d3e2;

  /* ---- 边框 ---- */
  --dsw-alias-border-l1: rgba(80, 200, 255, 0.09);
  --dsw-alias-border-l2: var(--wbc-line);
  --dsw-alias-border-l2-darkmode-thin: rgba(80, 200, 255, 0.09);
  --dsw-alias-border-l3: rgba(80, 200, 255, 0.2);
  --dsw-alias-border-l4: var(--wbc-line-2);
  --dsw-alias-border-inverted: rgba(80, 200, 255, 0.05);
  --dsw-alias-border-inverted2: rgba(80, 200, 255, 0.07);
  --dsw-alias-border-selected: rgba(59, 227, 255, 0.55);
  --dsw-elevation-stroke-color: var(--wbc-line-2);

  /* ---- 交互态 ---- */
  --dsw-alias-interactive-bg-hover: var(--wbc-hover);
  --dsw-alias-interactive-bg-active: rgba(59, 227, 255, 0.12);
  --dsw-alias-interactive-bg-hover-accent: rgba(59, 227, 255, 0.18);
  --dsw-alias-interactive-bg-hover-danger: rgba(255, 77, 99, 0.12);
  --dsw-alias-interactive-bg-hover-solid: var(--wbc-layer-3);
  --dsw-alias-turn-trigger-bg: var(--wbc-hover);
  --dsw-alias-turn-trigger-bg-hover: rgba(59, 227, 255, 0.12);

  /* ---- 按钮 ---- */
  --dsw-alias-button-primary-fill: var(--wbc-accent);
  --dsw-alias-button-primary-hover: var(--wbc-accent-hover);
  --dsw-alias-button-primary-dimmed: rgba(80, 200, 255, 0.16);
  --dsw-alias-button-info-fill: var(--wbc-accent);
  --dsw-alias-button-info-hover: var(--wbc-accent-hover);
  --dsw-alias-button-contrast-fill: var(--wbc-text);
  --dsw-alias-button-elevated-fill: var(--wbc-raised);
  --dsw-alias-button-floating-fill: var(--wbc-solid);
  --dsw-alias-button-floating-hover: var(--wbc-layer-3);
  --dsw-alias-button-ghost-active-border: var(--wbc-line-2);
  --dsw-alias-button-ghost-active-fill: rgba(59, 227, 255, 0.12);
  --dsw-alias-button-ghost-active-hover: rgba(59, 227, 255, 0.18);
  --dsw-alias-button-tool-bar-fill: rgba(13, 26, 46, 0.75);
  --dsw-alias-button-tool-bar-hover: rgba(13, 26, 46, 0.9);
  --dsw-alias-button-tool-bar-fill-invisible: rgba(2, 5, 11, 0.4);
  --dsw-alias-switch-thumb: var(--wbc-text);

  /* ---- 状态色 ---- */
  --dsw-alias-state-business-primary: var(--wbc-accent);   /* 也是 :focus-visible 默认描边色 */
  --dsw-alias-state-business-tertiary: rgba(59, 227, 255, 0.14);
  --dsw-alias-state-success-primary: var(--wbc-ok);
  --dsw-alias-state-success-secondary: #8cffd0;
  --dsw-alias-state-success-tertiary: rgba(61, 255, 176, 0.12);
  --dsw-alias-state-warn-primary: var(--wbc-warn);
  --dsw-alias-state-warn-secondary: #ffcf85;
  --dsw-alias-state-warn-label: var(--wbc-warn);
  --dsw-alias-state-warn-tertiary: rgba(255, 181, 71, 0.12);
  --dsw-alias-state-error-primary: var(--wbc-err);
  --dsw-alias-state-error-secondary: #ff8a99;
  --dsw-alias-state-done-primary: var(--wbc-violet);
  --dsw-alias-state-idle-primary: #2c4256;
  --dsw-alias-trajectory-accent: var(--wbc-accent);
  --dsw-alias-chart-messages: var(--wbc-accent);
  --dsw-alias-chart-system: var(--wbc-muted);
  --dsw-alias-chart-tools: var(--wbc-violet);

  /* ---- Markdown / 代码块 / diff ---- */
  --dsw-alias-markdown-code-block: var(--wbc-code-bg);
  --dsw-alias-markdown-code-block-banner: #081320;          /* 派生 */
  --dsw-alias-markdown-code-segment-selected: var(--wbc-raised);
  --dsw-alias-markdown-code-segment-unselected: var(--wbc-code-bg);
  --dsw-alias-markdown-inline-code: rgba(59, 227, 255, 0.08);   /* 样稿 .msg-ai code 底色 */
  --dsw-alias-markdown-citation: rgba(59, 227, 255, 0.1);
  --dsw-alias-markdown-placeholder: var(--wbc-panel-2);
  --dsw-alias-markdown-tag: rgba(80, 200, 255, 0.1);
  --dsw-alias-code-diff-added: rgba(61, 255, 176, 0.1);
  --dsw-alias-code-diff-deleted: rgba(255, 77, 99, 0.12);
  /* 文件 diff 实色：ok / err 按 12%（底）与 7%（gutter）叠在 --wbc-code-bg 上算出 */
  --dsw-alias-file-diff-added-bg: #0b2727;
  --dsw-alias-file-diff-added-gutter: #081b1f;
  --dsw-alias-file-diff-added-marker: var(--wbc-ok);
  --dsw-alias-file-diff-deleted-bg: #22121e;
  --dsw-alias-file-diff-deleted-gutter: #160f1a;
  --dsw-alias-file-diff-deleted-marker: var(--wbc-err);
  --dsw-alias-json-tree-hover: rgba(80, 200, 255, 0.06);
  --dsw-alias-json-tree-icon: var(--wbc-muted);
  --dsw-alias-json-tree-keyword: #c3a6ff;
  --dsw-alias-json-tree-number: #ffcf85;
  --dsw-alias-json-tree-property: var(--wbc-accent);
  --dsw-alias-json-tree-punctuation: var(--wbc-text);
  --dsw-alias-json-tree-string: #7dffc8;
  /* shiki（派生的 HUD 代码配色：青 / 绿 / 琥珀 / 紫，均在 --wbc-code-bg 上保持 >= 4:1） */
  --shiki-foreground: var(--wbc-text);
  --shiki-background: var(--wbc-code-bg);
  --shiki-token-constant: #ffcf85;
  --shiki-token-string: #7dffc8;
  --shiki-token-comment: #5d7a92;
  --shiki-token-keyword: #c3a6ff;
  --shiki-token-parameter: #ffb88a;
  --shiki-token-function: #7fe9ff;
  --shiki-token-string-expression: #5ef0d8;
  --shiki-token-punctuation: var(--wbc-muted);
  --shiki-token-link: var(--wbc-accent);

  /* ---- 滚动条（同 HUD .wb-scroll 的青色拇指） ---- */
  --dsw-alias-scrollbar-bg-l1: rgba(59, 227, 255, 0.2);
  --dsw-alias-scrollbar-bg-l2: rgba(59, 227, 255, 0.26);
  --dsw-alias-scrollbar-hover-l1: rgba(59, 227, 255, 0.34);
  --dsw-alias-scrollbar-hover-l2: rgba(59, 227, 255, 0.4);
  --dsh-scrollbar-thumb: rgba(59, 227, 255, 0.2);
  --dsh-scrollbar-thumb-hover: rgba(59, 227, 255, 0.34);

  /* ---- 浮层 / 菜单 / 提示 ---- */
  --dsw-menu-surface-fill: rgba(7, 16, 29, 0.92);
  --dsw-alias-menu-group-header-fill: rgba(7, 16, 29, 0.97);
  --dsw-specific-menu: rgba(7, 16, 29, 0.95);
  --dsw-alias-tooltip-bg: var(--wbc-raised);
  --dsw-alias-tooltip-key-bg: #1a3047;
  --dsw-alias-tooltip-label: var(--wbc-text);
  --dsw-alias-hovercard-bg: var(--wbc-raised);
  --dsw-alias-hovercard-label-primary: var(--wbc-text);
  --dsw-alias-hovercard-label-secondary: var(--wbc-muted);
  --dsw-alias-hovercard-label-tertiary: var(--wbc-faint);
  --dsw-alias-hovercard-state-done: var(--wbc-violet);
  --dsw-alias-hovercard-state-error: var(--wbc-err);
  --dsw-alias-toast-bg: var(--wbc-raised);
  --dsw-alias-toast-label: var(--wbc-text);
  --dsw-alias-toast-action: var(--wbc-accent);

  /* ---- 组件专用（specific） ---- */
  --dsw-specific-bubble: rgba(59, 227, 255, 0.09);           /* 用户气泡：样稿 .msg-user 底色 */
  --dsw-specific-bubble-highlight: rgba(59, 227, 255, 0.2);
  --dsw-specific-input-major: #050b16;                       /* 输入框卡片 / 审批提问面板 / 附件卡：--wb-bg1 */
  --dsw-specific-login-input: var(--wbc-bg);
  --dsw-specific-selector: var(--wbc-layer-3);
  --dsw-specific-tip: var(--wbc-panel-2);
  --dsw-specific-file-upload-track: rgba(80, 200, 255, 0.16);
  --dsw-specific-guide-hero: var(--wbc-layer-3);
  --dsw-specific-sidebar-fill: var(--wbc-bg);
  --dsw-specific-sidebar-nav-item-active: rgba(59, 227, 255, 0.1);
  --dsw-specific-sidebar-nav-item-active-accent: rgba(59, 227, 255, 0.14);
  --dsw-specific-sidebar-right-flash: var(--wbc-accent);

  /* ---- 插画（派生） ---- */
  --dsw-alias-illustration-background: var(--wbc-layer-2);
  --dsw-alias-illustration-backing: #12243a;
  --dsw-alias-illustration-detail: #1e3a52;
  --dsw-alias-illustration-inset: #12243a;
  --dsw-alias-illustration-shadow: #12243a;
  --dsw-alias-illustration-surface: #16304a;

  /* ---- 渐变 ---- */
  --dsw-linear-gradient-think: linear-gradient(180deg, #07101d 20.19%, rgba(7, 16, 29, 0) 100%);
  --dsw-linear-think-select: linear-gradient(180deg, #0d1a2e 20.19%, rgba(13, 26, 46, 0) 100%);
}

/* ===================================================================== */
/* 2. 只在 HUD 内嵌对话里生效的结构规则                                  */
/* ===================================================================== */
/* 盖掉 A 第 2 节在 .wb-chat 上开启的渐变主按钮：HUD 主按钮是纯青色 + 深色字。 */
.wb[data-wb-theme="hud"] .wb-chat {
  color: var(--wbc-text);
  --dsw-alias-button-primary-fill: var(--wbc-accent);
  --dsw-alias-button-primary-hover: var(--wbc-accent-hover);
}

/* 输入框卡片（InputBar 的 data-composer-card）：
   - 盖掉 A 在卡片范围内设的渐变 info-fill，发送 / 停止按钮成为纯青色圆钮、深色图标
     （颜色来自第 1 节的 --dsw-alias-label-on-color）；QuestionComposer 徽标的 color 用法也恢复正常。
   - 描边：dsh 原为 0.5px elevation 发丝线 + 软阴影，这里换成 1px HUD 强线条（box-shadow 外扩，不占布局）。
   - 切角：右上、左下两角 bevel（同样稿 .composer 与工作台 .wb-glass 的切角方向）。
     不用 clip-path：命令菜单（MenuView）和 conversation.input.overlay 渲染在卡片内部并向外溢出，裁剪会把它们切掉。 */
.wb[data-wb-theme="hud"] .wb-chat [data-composer-card] {
  --dsw-alias-button-info-fill: var(--wbc-accent);
  --dsw-alias-button-info-hover: var(--wbc-accent-hover);
  border-radius: 0 10px 0 10px;
  corner-shape: bevel;
  box-shadow: 0 0 0 1px var(--wbc-line-2);
}
/* 「未选工作区」状态的虚线框画在 ::after 上，自带 radius-panel 圆角；让它跟随卡片的切角外形。 */
.wb[data-wb-theme="hud"] .wb-chat [data-composer-card]::after {
  border-radius: inherit;
  corner-shape: inherit;
}

/* 用户消息气泡（UserContent 输出的 data-message-bubble）：
   青色淡底（第 1 节 --dsw-specific-bubble）+ 1px 青色描边 + 右下单角切角（样稿 .msg-user）。
   描边沿用 A 的 inset box-shadow，不改变布局；inset 阴影随 corner-shape 走切角。 */
.wb[data-wb-theme="hud"] .wb-chat [data-message-bubble] {
  border-radius: 0 0 9px 0;
  corner-shape: bevel;
  box-shadow: inset 0 0 0 1px rgba(59, 227, 255, 0.28);
}

/* Markdown 行内代码（ui-primitives markdown/render.tsx 输出无 class 的 <code>，父元素不是 <pre>）：
   青色字 + 青色细描边，底色来自第 1 节 --dsw-alias-markdown-inline-code。
   :not([class]) 排除对话里带类名的 <code>（ContextBody 条目名、MessageItem 错误码）。
   代码块里的 <code> 父元素是 <pre>，不受影响。 */
.wb[data-wb-theme="hud"] .wb-chat :not(pre) > code:not([class]) {
  color: var(--wbc-accent);
  border-color: rgba(59, 227, 255, 0.22);
}

/* ===================================================================== */
/* 3. portal 浮层                                                        */
/* ===================================================================== */
/* 第 1 节选择器的第二项：body:has(HUD 工作台对话) > :not(:has(工作台))，与 A 第 3 节一一对应。
   HUD 对话挂载时，A 的 portal 项也会命中同一批节点；两者特异性都为 0，本块在后，所以浮层取 HUD 配色。
   切回 A 方案后 body:has(.wb[data-wb-theme="hud"] …) 不再成立，浮层自动回到 A 配色。
   代价同 A：HUD 对话挂载期间，dsh 其它位置弹出的浮层也是 HUD 配色。
   不想要：删掉第 1 节 :where() 里的第二项即可（A 的第二项若保留，浮层会是 A 的深蓝配色）。 */
`);const ei={ok:"var(--wb-ok)",warn:"var(--wb-warn)",err:"var(--wb-err)",accent:"var(--wb-accent)",violet:"var(--wb-violet)",muted:"var(--wb-muted)"};function eo(t){return{subscribe:()=>()=>{},getSnapshot:()=>t}}function Ha(t,n){const o=t&&t.list;return o?{subscribe:r=>o.subscribe(r),getSnapshot:()=>o.getSnapshot()}:eo(n)}function Ee(t){if(typeof t!="number"||t<=0)return"";const n=Math.floor((Date.now()-t)/6e4);if(n<1)return"刚刚";if(n<60)return`${n} 分钟前`;const o=Math.floor(n/60);return o<24?`${o} 小时前`:`${Math.floor(o/24)} 天前`}function sa(t,n,o){const r=(n.items||[]).find(l=>l.workspaceId===t);if(r===void 0)return[];const s=o.byId||{},i=new Set(n.archivedSessionIds||[]);return r.sessionIds.map(l=>s[l]).filter(l=>l!==void 0&&l.parentId===void 0&&l.origin!=="subagent"&&!l.blank&&!i.has(l.id)).sort((l,d)=>(d.updatedAt||0)-(l.updatedAt||0))}function ao(){const[t,n]=$({data:void 0,error:void 0,loading:!0}),o=ge(async()=>{n(r=>({...r,loading:!0}));try{const r=await fetch(Yt,{headers:{accept:"application/json"},cache:"no-store"}),s=await r.json().catch(()=>{});if(!r.ok)throw new Error(s&&s.error?s.error:`HTTP ${r.status}`);n({data:s,error:void 0,loading:!1})}catch(r){n(s=>({data:s.data,error:r instanceof Error?r.message:String(r),loading:!1}))}},[]);return J(()=>{o();const r=setInterval(()=>{o()},Da),s=()=>{o()};return window.addEventListener(ke,s),()=>{clearInterval(r),window.removeEventListener(ke,s)}},[o]),[t,o]}function x({onClick:t,children:n,primary:o,disabled:r,title:s,attrs:i,icon:l}){return e("button",{...i,type:"button",onClick:t,disabled:r,title:s,className:`wb-btn${o?" primary":""}${l?" icon":""}`},n)}function Ba({tone:t,title:n}){return e("span",{title:n,style:{display:"inline-block",width:8,height:8,borderRadius:4,background:t,flex:"none"}})}const la="var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace)";function ai(t){return{display:"-webkit-box",WebkitLineClamp:t,WebkitBoxOrient:"vertical",overflow:"hidden"}}const Ua={grid:["M2.5 2.5h4.5v4.5h-4.5z","M9 2.5h4.5v4.5h-4.5z","M2.5 9h4.5v4.5h-4.5z","M9 9h4.5v4.5h-4.5z"],chat:["M2.5 3.5h11v7.5h-6.5l-3 2.5v-2.5h-1.5z"],check:["M3 8.5l3 3 7-7"],arrow:["M2.5 8h10","M9 4.5l3.5 3.5-3.5 3.5"],alert:["M8 2.2l6.3 11.3H1.7z","M8 6.5v3.2","M8 11.6v.1"],info:["M8 14a6 6 0 100-12 6 6 0 000 12z","M8 7.2v4","M8 4.9v.1"],progress:["M8 14a6 6 0 100-12 6 6 0 000 12z","M8 2v6l4.2 4.2"],dot:["M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"],doc:["M4 1.5h5.5l3 3v10H4z","M9.5 1.5v3h3","M6 8h4.5","M6 10.5h4.5"],folder:["M1.5 3.5h4.5l1.5 1.5h7v8.5h-13z"],shield:["M8 1.8l5 2v4c0 3-2.2 5.2-5 6.4-2.8-1.2-5-3.4-5-6.4v-4z","M5.8 8l1.6 1.6 3-3"],archive:["M2 3h12v3H2z","M3 6v7.5h10V6","M6.5 8.5h3"],bell:["M4 11V7a4 4 0 018 0v4l1.2 1.5H2.8z","M6.6 14.2h2.8"],wallet:["M2 4.5h11.5v8.5H2z","M2 4.5l9-2.5v2.5","M10.5 8.8h1"],chevron:["M6 4l4 4-4 4"],down:["M4 6l4 4 4-4"],grip:["M5.1 4.5a.9.9 0 101.8 0 .9.9 0 10-1.8 0z","M9.1 4.5a.9.9 0 101.8 0 .9.9 0 10-1.8 0z","M5.1 8a.9.9 0 101.8 0 .9.9 0 10-1.8 0z","M9.1 8a.9.9 0 101.8 0 .9.9 0 10-1.8 0z","M5.1 11.5a.9.9 0 101.8 0 .9.9 0 10-1.8 0z","M9.1 11.5a.9.9 0 101.8 0 .9.9 0 10-1.8 0z"],more:["M3.2 8.6a.6.6 0 100-1.2.6.6 0 000 1.2z","M8 8.6a.6.6 0 100-1.2.6.6 0 000 1.2z","M12.8 8.6a.6.6 0 100-1.2.6.6 0 000 1.2z"],plus:["M8 3v10","M3 8h10"],refresh:["M13 8a5 5 0 11-1.5-3.5","M13 2.5v3h-3"],sidebar:["M2 2.5h12v11H2z","M6 2.5v11"],sliders:["M2.5 4.5h6.5","M12 4.5h1.5","M2.5 11.5h1.5","M7 11.5h6.5","M10.5 6a1.5 1.5 0 100-3 1.5 1.5 0 000 3z","M5.5 13a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"],send:["M8 13V3","M4 7l4-4 4 4"],clock:["M8 14a6 6 0 100-12 6 6 0 000 12z","M8 4.5V8l2.5 1.5"],flag:["M3.5 14V2.5","M3.5 3h8l-1.5 3 1.5 3h-8"],card:["M2 3.5h12v9H2z","M4.5 6.5h3","M4.5 9h6"],panel:["M2 2.5h12v11H2z","M2 6h12","M6 6v7.5"],users:["M6 7.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z","M1.8 13.5c.5-2.4 2.1-3.7 4.2-3.7s3.7 1.3 4.2 3.7","M10.5 2.8a2.3 2.3 0 010 4.4","M12 9.9c1.2.5 2 1.7 2.3 3.6"]};function j({name:t,size:n=14,tone:o}){return e("svg",{viewBox:"0 0 16 16",width:n,height:n,fill:"none",stroke:o||"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,style:{flex:"none"}},...(Ua[t]||Ua.dot).map((r,s)=>e("path",{key:s,d:r})))}function le({children:t,tone:n,title:o,onClick:r,attrs:s}){const i=typeof r=="function";return e(i?"button":"span",{...s,title:o,onClick:r,type:i?"button":void 0,className:"wb-chip",style:n?{"--t":n}:void 0},t)}function ja({active:t,accent:n,onClick:o,children:r,title:s,attrs:i}){return e("button",{...i,type:"button",onClick:o,title:s,className:`wb-tab${t?" active":""}`,style:{"--c":n||p.accent}},r)}const to=/^(?:[-*+]\s*)?(?:\*\*)?(已完成|进行中|下一步|阻塞|卡点|注意|风险|汇报)(?:\*\*)?\s*[：:]\s*(.*)$/;function no(t){const n=[];for(const o of t.split(/\r?\n/)){const r=o.trim();if(r==="")continue;const s=to.exec(r);s!==null?n.push({label:s[1],text:s[2].trim()}):n.length>0?n[n.length-1].text=`${n[n.length-1].text} ${r}`.trim():n.push({label:"",text:r})}return n}const Fa={已完成:{tone:p.ok,icon:"check"},进行中:{tone:p.accent,icon:"progress"},下一步:{tone:p.accent,icon:"arrow"},阻塞:{tone:p.warn,icon:"alert"},卡点:{tone:p.warn,icon:"alert"},风险:{tone:p.warn,icon:"alert"},注意:{tone:p.muted,icon:"info"},汇报:{tone:p.accent,icon:"bell"}};function Qe({label:t}){const n=Fa[t]||{tone:p.muted,icon:"dot"};return e("span",{style:{display:"inline-flex",alignItems:"center",gap:3,flex:"none",fontSize:11,fontWeight:600,lineHeight:"18px",padding:"0 6px",borderRadius:5,color:n.tone,background:`color-mix(in srgb, ${n.tone} 13%, transparent)`}},e(j,{name:n.icon,size:11}),t||"交接")}function pe(t){return typeof t=="string"&&t!==""&&!/^(无|暂无|没有|—|-)([。；;，,（(：:\s]|$)/.test(t)}function Wa(t){const n=t.split(/[；;]\s*(?=\d+\s*[）)])/).map(o=>o.replace(/^\d+\s*[）)]\s*/,"").trim()).filter(Boolean);return{first:n[0]||t,more:Math.max(0,n.length-1)}}function Ka({ledger:t,onCleared:n}){const[o,r]=$(!1),[s,i]=$(!1),[l,d]=$(void 0);if(!t||t.budgetStop===null)return null;const b=async()=>{i(!1),r(!0),d(void 0);try{const w=await fetch(Vt,{method:"POST",headers:{"content-type":"application/json"},body:"{}"});if(!w.ok)throw new Error(`HTTP ${w.status}`);await n()}catch(w){d(w instanceof Error?w.message:String(w))}finally{r(!1)}},m=t.budgetStop;return e("div",{style:{flex:"none"}},e("div",{"data-workbench-budget-stop":"",style:{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",marginBottom:8,borderRadius:8,border:`1px solid ${p.error}`,color:p.error,fontSize:13}},e("span",{style:{flex:1}},`余额不足（${m.code}，${new Date(m.at).toLocaleString()}）：跨项目通知已全部停止。处理好余额后再解除。`),l===void 0?null:e("span",{style:{fontSize:12}},`解除失败：${l}`),s?e("span",{style:{display:"flex",gap:6}},e(x,{primary:!0,onClick:()=>{b()}},"确认已处理余额，解除"),e(x,{onClick:()=>i(!1)},"取消")):e(x,{onClick:()=>i(!0),disabled:o},o?"解除中…":"解除停止")))}async function F(t,n){const o=await fetch(t,{headers:{accept:"application/json","content-type":"application/json"},cache:"no-store",...n}),r=await o.json().catch(()=>{});if(!o.ok)throw new Error(r&&r.error?r.error:`HTTP ${o.status}`);return r}function oo(){const[t,n]=$({result:void 0,latestReport:null,error:void 0,busy:!0}),o=ge(async r=>{n(s=>({...s,busy:!0,error:void 0}));try{const s=r?await F(Qt,{method:"POST",body:"{}"}):await F(Xt);n({result:s.result,latestReport:r?s.file:s.latestReport,error:void 0,busy:!1})}catch(s){n(i=>({...i,error:s instanceof Error?s.message:String(s),busy:!1}))}},[]);return J(()=>{o(!1)},[o]),[t,o]}function Ja({health:t}){const[n,o]=t,[r,s]=$(!1),{result:i,latestReport:l,error:d,busy:b}=n,m={ok:p.ok,warn:p.warn,fail:p.error},w={ok:"√",warn:"Δ",fail:"✗"};return e("div",{"data-workbench-health":""},e("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:8}},e("span",{style:{fontWeight:600,fontSize:14}},"体检"),i?e("span",{style:{fontSize:12,color:p.muted}},e("span",{style:{color:p.ok}},`√ ${i.counts.ok}`),"  ",e("span",{style:{color:p.warn}},`Δ ${i.counts.warn}`),"  ",e("span",{style:{color:p.error}},`✗ ${i.counts.fail}`),` · ${new Date(i.at).toLocaleString()}`):null,e("span",{style:{fontSize:12,color:p.faint}},l?`最近报告：${l}`:"还没有体检报告"),e("span",{style:{flex:1}}),d===void 0?null:e("span",{style:{fontSize:12,color:p.error}},`体检失败：${d}`),e(x,{onClick:()=>s(g=>!g),disabled:!i},r?"只看问题":"显示全部"),e(x,{onClick:()=>{o(!1)},disabled:b},b?"检查中…":"重新体检"),e(x,{onClick:()=>{o(!0)},disabled:b,title:"写入 health/<日期>.md，同一天的报告会被替换"},"生成报告")),i?e("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(320px, 1fr))",gap:"4px 16px"}},...i.sections.map(g=>{const h=r?g.items:g.items.filter(c=>c.level!=="ok"),f=g.items.some(c=>c.level==="fail")?"fail":g.items.some(c=>c.level==="warn")?"warn":"ok";return e("div",{key:g.key,"data-health-section":g.key,style:{fontSize:12,minWidth:0}},e("div",{style:{fontWeight:600,color:m[f]}},`${w[f]} ${g.title}`),...h.map((c,u)=>e("div",{key:u,style:{color:c.level==="ok"?p.muted:m[c.level],paddingLeft:14,wordBreak:"break-word"}},`${w[c.level]} ${c.text}`)))})):null)}function ro(t){return t.renderSlot("conversation.session",{view:"chat"})}function io({sessionId:t,useSession:n,useSessions:o,useConversation:r,renderFactorySlot:s}){const i=n(f=>f),l=typeof r=="function"?r(f=>f):void 0,d=o(f=>f.byId[t]&&f.byId[t].blank);if(i===void 0)return null;const m=l!==void 0&&l.activeTargets&&l.activeTargets.size>0||!i.blank&&!i.awaitingFirstTurn||i.running?"active":i.promptAttempted?"engaging":"blank",w=m==="blank"&&i.openState==="loading"&&d!==!0,g=m==="blank"&&(i.openState==="open"||d===!0);return s("conversation.content",{variant:"embedded",phase:w?"settling":g?"hero":"active",hero:g},{slots:{views:ro}})}function so({sessionId:t,sessionService:n,SessionProvider:o,renderSlot:r}){const[s,i]=$(void 0),[l,d]=$(void 0);return J(()=>{let b;try{b=n.retain(t,{source:qn}),i(b),d(void 0)}catch(m){d(m instanceof Error?m.message:String(m))}return()=>{i(void 0),b!==void 0&&b.release()}},[t,n]),l!==void 0?e("div",{style:{padding:12,fontSize:12,color:p.error}},`打开会话失败：${l}`):s===void 0?e("div",{style:{padding:12,fontSize:12,color:p.muted}},"加载中…"):e(o,{session:s},r(Ge,{}))}function $e(t,n){const o=[],r=/(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\((https?:\/\/[^)\s]+)\))/g;let s=0,i,l=0;for(;(i=r.exec(t))!==null;){i.index>s&&o.push(t.slice(s,i.index));const d=`${n}-${l++}`;i[1]?o.push(e("code",{key:d,style:{fontFamily:"var(--dsw-font-mono, monospace)",fontSize:"0.92em",padding:"0 4px",borderRadius:4,background:p.layer}},i[1].slice(1,-1))):i[2]?o.push(e("strong",{key:d},i[2].slice(2,-2))):o.push(e("a",{key:d,href:i[4],target:"_blank",rel:"noopener noreferrer",style:{color:p.accent}},i[3].slice(1,i[3].indexOf("](")))),s=r.lastIndex}return s<t.length&&o.push(t.slice(s)),o}function da(t){return t.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function De({text:t}){const n=t.replace(/^﻿/,"").split(/\r?\n/),o=[];let r=0;const s={border:`1px solid ${p.border}`,padding:"3px 8px",textAlign:"left",verticalAlign:"top"};for(;r<n.length;){const i=n[r],l=`b${r}`;if(/^\s*```/.test(i)){const w=[];for(r++;r<n.length&&!/^\s*```/.test(n[r]);)w.push(n[r++]);r++,o.push(e("pre",{key:l,style:{background:p.layer,borderRadius:6,padding:"8px 10px",overflow:"auto",fontSize:12,margin:"6px 0"}},w.join(`
`)));continue}const d=/^(#{1,6})\s+(.*)$/.exec(i);if(d){const w=d[1].length;o.push(e(`h${Math.min(w+1,6)}`,{key:l,style:{fontSize:[18,16,14,13,13,13][w-1],fontWeight:600,margin:"12px 0 6px",color:w<=2?p.accent:p.text}},$e(d[2],l))),r++;continue}if(/^\s*\|/.test(i)&&r+1<n.length&&/^\s*\|?\s*:?-{2,}/.test(n[r+1])){const w=da(i);r+=2;const g=[];for(;r<n.length&&/^\s*\|/.test(n[r]);)g.push(da(n[r++]));o.push(e("div",{key:l,style:{overflow:"auto",margin:"6px 0"}},e("table",{style:{borderCollapse:"collapse",fontSize:12}},e("thead",null,e("tr",null,...w.map((h,f)=>e("th",{key:f,style:{...s,background:p.layer}},$e(h,`${l}h${f}`))))),e("tbody",null,...g.map((h,f)=>e("tr",{key:f},...h.map((c,u)=>e("td",{key:u,style:s},$e(c,`${l}r${f}c${u}`)))))))));continue}if(/^(\s*)([-*+]|\d+\.)\s+(\[[ xX]\]\s+)?(.*)$/.exec(i)){const w=[];for(;r<n.length;){const g=/^(\s*)([-*+]|\d+\.)\s+(\[[ xX]\]\s+)?(.*)$/.exec(n[r]);if(!g)break;const h=g[3]===void 0?"":/\[[xX]\]/.test(g[3])?"☑ ":"☐ ";w.push(e("li",{key:r,style:{marginLeft:Math.min(g[1].length,8)*6,listStyle:h?"none":void 0}},h,$e(g[4],`${l}i${r}`))),r++}o.push(e("ul",{key:l,style:{margin:"4px 0",paddingLeft:20}},...w));continue}if(/^\s*>/.test(i)){const w=[];for(;r<n.length&&/^\s*>/.test(n[r]);)w.push(n[r++].replace(/^\s*>\s?/,""));o.push(e("blockquote",{key:l,style:{margin:"6px 0",padding:"2px 10px",borderLeft:`3px solid ${p.border}`,color:p.muted}},$e(w.join(" "),l)));continue}if(i.trim()===""){r++;continue}const m=[];for(;r<n.length&&n[r].trim()!==""&&!/^(#{1,6}\s|\s*```|\s*\||\s*>|\s*([-*+]|\d+\.)\s)/.test(n[r]);)m.push(n[r++]);m.length===0&&m.push(n[r++]),o.push(e("p",{key:l,style:{margin:"4px 0"}},$e(m.join(" "),l)))}return e("div",{style:{fontSize:13,lineHeight:1.6,color:p.text,wordBreak:"break-word"}},...o)}const ca=["#6aa8ff","#2dd4bf","#c084fc","#a78bfa","#34d399","#f59e0b","#facc15","#818cf8","#22d3ee"];function ie(t,n){return t.color||ca[(typeof t.accentIndex=="number"?t.accentIndex:n)%ca.length]}function Ae(t,n){return`color-mix(in srgb, ${t} ${n}%, ${p.base})`}function ti({code:t,accent:n}){return t===null?null:e("span",{style:{fontSize:11,fontWeight:600,padding:"0 6px",borderRadius:4,color:n,border:`1px solid ${n}`,background:Ae(n,10),flex:"none"}},t)}function ce({title:t,accent:n,actions:o,children:r,grow:s,dataKey:i}){return e("div",{"data-workbench-panel":i||"",style:{display:"flex",flexDirection:"column",minWidth:0,minHeight:0,flex:s?1:"none",overflow:"hidden",borderColor:`color-mix(in srgb, ${n} 28%, var(--wb-line))`},className:"wb-glass"},e("div",{style:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:8,rowGap:4,padding:`${a(.55)} ${a(.9)}`,minHeight:a(2.6),borderBottom:"1px solid var(--wb-line)",background:`linear-gradient(90deg, color-mix(in srgb, ${n} 10%, transparent), transparent)`,fontSize:a(.9)}},e("span",{style:{fontWeight:600,whiteSpace:"nowrap"}},t),e("span",{style:{flex:1}}),o),e("div",{style:{flex:1,minHeight:0,display:"flex",flexDirection:"column"}},r))}function Ze({options:t,value:n,onChange:o}){return e("span",{style:{display:"inline-flex",flex:"none",border:`1px solid ${p.border}`,borderRadius:a(.55),overflow:"hidden",background:"rgba(5, 9, 19, 0.35)"}},...t.map(r=>e("button",{key:r.value,type:"button",onClick:()=>o(r.value),style:{font:"inherit",fontSize:a(.8),padding:`${a(.18)} ${a(.6)}`,border:"none",cursor:"pointer",whiteSpace:"nowrap",background:r.value===n?"rgba(91, 157, 255, 0.22)":"transparent",color:r.value===n?p.text:p.muted,fontWeight:r.value===n?600:400}},r.label)))}function we(t,...n){const o=(t.handoffFields||[]).find(r=>n.includes(r.label));return o===void 0?void 0:o.text}const lo=/^[a-z0-9][a-z0-9-]{0,63}$/,ve={font:"inherit",fontSize:13,padding:"3px 8px",borderRadius:6,boxSizing:"border-box",border:`1px solid ${p.border}`,background:p.base,color:p.text,minWidth:0};function co(t){return/^[\x20-\x7e]*$/.test(t)?t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,64).replace(/-+$/,""):""}function qa(t){const n=t.map(r=>/^S(\d+)$/.exec(r.code||"")).filter(Boolean).map(r=>Number(r[1])),o=(n.length===0?0:Math.max(...n))+1;return`S${String(o).padStart(2,"0")}`}function Ya(t){const n={};return t.name.trim()===""&&(n.name="名称不能为空"),t.id===""?n.id="id 不能为空":lo.test(t.id)?t.id==="hub"&&(n.id="hub 是全局会话保留的 id"):n.id="id 只能用小写字母、数字、连字符，且以字母或数字开头（最长 64）",n}function be({label:t,hint:n,error:o,children:r,row:s}){return e("div",{"data-workbench-row":s,style:{display:"grid",gridTemplateColumns:"84px minmax(0, 1fr)",gap:"2px 10px",alignItems:"baseline",fontSize:12}},e("span",{style:{color:p.muted}},t),e("div",{style:{display:"flex",flexDirection:"column",gap:2,minWidth:0}},r,o?e("span",{style:{color:p.error}},o):n?e("span",{style:{color:p.faint}},n):null))}function bo({value:t,onChange:n}){const o=(r,s,i,l)=>e("button",{key:r,type:"button",title:i,onClick:()=>n(r==="auto"?void 0:r),style:{width:r==="auto"?"auto":22,height:22,padding:r==="auto"?"0 8px":0,borderRadius:6,cursor:"pointer",font:"inherit",fontSize:12,color:p.text,background:s,border:`2px solid ${l?p.text:p.border}`}},r==="auto"?"自动":null);return e("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}},o("auto","transparent","不写 color，按项目位置取默认色",t===void 0),...ca.map(r=>o(r,r,r,t===r)))}function Ga({projects:t,onCancel:n,onCreated:o}){const[r,s]=$({name:"",id:"",code:"",summary:"",color:void 0}),[i,l]=$(!1),[d,b]=$(!1),[m,w]=$(!1),[g,h]=$(void 0),f=T=>s(R=>({...R,...T})),c=Ya(r),u={name:d?c.name:void 0,id:d||r.id!==""?c.id:void 0},v="小写字母、数字、连字符，创建后不能改",I=async()=>{if(b(!0),Object.keys(c).length>0||m)return;w(!0),h(void 0);const T={id:r.id,name:r.name.trim()};r.code.trim()!==""&&(T.code=r.code.trim()),r.summary.trim()!==""&&(T.summary=r.summary.trim()),r.color!==void 0&&(T.color=r.color);let R;try{const y=await F(Zt,{method:"POST",body:JSON.stringify(T)});R=y&&y.project&&y.project.id?y.project.id:r.id}catch(y){h(y instanceof Error?y.message:String(y)),w(!1);return}await o(R)};return e("form",{"data-workbench-new-project":"",onSubmit:T=>{T.preventDefault(),I()},style:{marginBottom:12}},e(ce,{dataKey:"new-project",accent:r.color||p.accent,title:"新建项目",actions:e("span",{style:{display:"flex",gap:6,alignItems:"center"}},e(x,{primary:!0,disabled:m,onClick:()=>{I()},attrs:{"data-workbench-new-submit":""}},m?"创建中…":"创建"),e(x,{onClick:n,disabled:m},"取消"))},e("div",{style:{padding:"10px 14px",display:"flex",flexDirection:"column",gap:8}},e(be,{label:"名称 *",error:u.name,row:"new-name"},e("input",{value:r.name,placeholder:"例如 朗辰 OA",style:ve,onChange:T=>{const R=T.target.value;f(i?{name:R}:{name:R,id:co(R)})}})),e(be,{label:"id *",hint:v,error:u.id,row:"new-id"},e("input",{value:r.id,placeholder:"例如 lc-oa",style:{...ve,fontFamily:"var(--dsw-font-mono, monospace)"},onChange:T=>{l(!0),f({id:T.target.value.trim()})}})),e(be,{label:"编号",hint:"可选，首页磁贴上的角标",row:"new-code"},e("input",{value:r.code,placeholder:qa(t),style:{...ve,maxWidth:120},onChange:T=>f({code:T.target.value})})),e(be,{label:"职责",hint:"可选，一行说明",row:"new-summary"},e("input",{value:r.summary,placeholder:"这个项目负责什么",style:ve,onChange:T=>f({summary:T.target.value})})),e(be,{label:"协作",hint:""},e("span",{style:{fontSize:12,color:p.muted}},'新项目默认不和其他项目协作，也不知道其他项目；需要时在全局会话里说"让 A 和 B 协作"，由全局会话添加。')),e(be,{label:"颜色",row:"new-color"},e(bo,{value:r.color,onChange:T=>f({color:T})})),e("div",{style:{fontSize:12,color:p.faint}},`会在 projects/${r.id||"<id>"}/ 下生成项目信息.md（§0–§七 模板）、定位卡.md、_索引.md、工作台面板.json、归档/、旧版存档/、.dsh/skills/ 和各自宪法 AGENTS.md`),g===void 0?null:e("div",{style:{fontSize:12,color:p.error}},`创建失败：${g}`))))}function Pe(t){const n=o=>o/1e4>=10?Math.round(o/1e4):Math.round(o/1e3)/10;return`${n(t.low)}–${n(t.high)} 万`}function Va({projects:t,onCancel:n,onDone:o}){const[r,s]=$("folder"),[i,l]=$(void 0),[d,b]=$(void 0),[m,w]=$(""),[g,h]=$("source"),[f,c]=$(void 0),[u,v]=$([]),[I,T]=$(!1),[R,y]=$({name:"",id:"",code:"",dir:""}),[N,S]=$(void 0),[k,z]=$(!1),[A,W]=$(void 0),O=L=>W(L instanceof Error?L.message:String(L)),P=async L=>{W(void 0);try{b(await F(`${wn}?path=${encodeURIComponent(L)}`))}catch(K){O(K)}};J(()=>{let L=!0;return F(bn).then(K=>{if(!L)return;l(K);const q=K.roots.find(te=>te.exists);q&&P(q.path)},K=>{L&&O(K)}),()=>{L=!1}},[]);const M=async L=>{if(!k){z(!0),W(void 0);try{const K=await F(hn,{method:"POST",body:JSON.stringify(L)});c({...K,request:L}),y({name:K.suggested.name,id:K.suggested.id,code:"",dir:K.suggested.dir}),h("review")}catch(K){O(K)}finally{z(!1)}}},B=async()=>{if(!(k||!f)){z(!0),W(void 0);try{const L={...f.request,id:R.id.trim(),name:R.name.trim(),dir:R.dir.trim()||R.id.trim()};R.code.trim()!==""&&(L.code=R.code.trim()),u.length>0&&!I&&(L.bringIgnored=u),I&&(L.reference=!0),f.attach&&(L.id=f.attach.id||R.id.trim(),L.name=f.attach.name||R.name.trim()),S(await F(un,{method:"POST",body:JSON.stringify(L)})),h("done")}catch(L){O(L)}finally{z(!1)}}},U=async L=>{if(!(k||!N)){z(!0),W(void 0);try{await F(Ia,{method:"POST",body:JSON.stringify({id:N.project.id,depth:L})}),await o(N.project.id)}catch(K){O(K),z(!1)}}},C=L=>e("div",{style:{fontSize:12,color:p.muted,lineHeight:1.6}},L),D=(L,K)=>e(be,{label:L},e("span",{style:{fontSize:12,color:p.text,wordBreak:"break-all"}},K)),E=(L,K)=>e("span",{style:{fontSize:11,padding:"0 6px",borderRadius:4,border:`1px solid ${K||p.border}`,color:K||p.muted,whiteSpace:"nowrap"}},L);let H,G;if(g==="source"){const L=d?d.path:void 0,K=i&&L!==void 0&&i.roots.some(q=>q.path===L);H=[e(be,{key:"mode",label:"来源",row:"import-mode"},e(Ze,{options:[{value:"folder",label:"本地文件夹"},{value:"git",label:"git 地址"}],value:r,onChange:s})),r==="git"?e(be,{key:"url",row:"import-url",label:"git 地址",hint:"插件在容器里克隆；私有仓库需要先配好凭据，否则请在电脑上 clone 到导入区再选文件夹"},e("input",{value:m,placeholder:"https://… 或 git@主机:路径",style:{...ve,fontFamily:"var(--dsw-font-mono, monospace)"},onChange:q=>w(q.target.value),"data-workbench-import-url":""})):e("div",{key:"browser",style:{display:"flex",flexDirection:"column",gap:6}},e("div",{"data-workbench-import-roots":"",style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}},...(i?i.roots:[]).map(q=>e(x,{key:q.path,disabled:!q.exists,onClick:()=>{P(q.path)},title:q.exists?q.path:"这个位置不存在"},q.label))),L===void 0?C(i&&!i.roots.some(q=>q.exists)?"没有可浏览的位置":"读取中…"):e("div",{style:{display:"flex",gap:6,alignItems:"center",fontSize:12,color:p.muted,minWidth:0}},d.parent?e(x,{onClick:()=>{P(d.parent)}},"上一级"):null,e("code",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},L),K?null:e(x,{primary:!0,disabled:k,onClick:()=>{M({path:L})},attrs:{"data-workbench-import-here":""}},"选这个文件夹")),i&&i.anyPath&&We?e("div",{style:{display:"flex",gap:6,alignItems:"center"}},e(x,{disabled:k,attrs:{"data-workbench-import-picker":""},onClick:()=>{(async()=>{try{const q=await We();q&&await M({path:q})}catch(q){O(q)}})()}},"用系统选择框选文件夹…"),C("桌面版可以直接选电脑上任意位置的文件夹")):null,d&&d.entries.length===0?C("（这里没有子文件夹）"):null,d?e("div",{"data-workbench-import-list":"",style:{display:"flex",flexDirection:"column",border:`1px solid ${p.border}`,borderRadius:6,maxHeight:260,overflow:"auto"}},...d.entries.map(q=>e("div",{key:q.path,style:{display:"flex",gap:8,alignItems:"center",padding:"4px 8px",borderBottom:`1px solid ${p.border}`,fontSize:12}},e("button",{type:"button",onClick:()=>{P(q.path)},title:"打开",style:{flex:1,minWidth:0,textAlign:"left",background:"none",border:"none",color:p.text,cursor:"pointer",font:"inherit",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},`📁 ${q.name}`),q.git?E("git"):null,q.workbench?E("已有工作台记忆",p.accent):null,e(x,{disabled:k,onClick:()=>{M({path:q.path})},attrs:{"data-workbench-import-pick":q.name}},"选择")))):null,C(i&&i.anyPath?"老项目原地不动，插件会把它复制（git 仓库是克隆）到 projects/ 下作为新项目。上面可以浏览主目录和各个磁盘。":`老项目原地不动，插件会把它复制（git 克隆）到 projects/ 下作为新项目。Docker 版只能看到上面这几个位置：先把老项目放进导入区${i&&i.importDir?`（容器里是 ${i.importDir}，电脑上是工作台目录下的 _导入 文件夹）`:""}再来选。`))],G=[r==="git"?e(x,{key:"go",primary:!0,disabled:k||m.trim()==="",onClick:()=>{M({url:m.trim()})}},k?"检查中…":"下一步"):null,e(x,{key:"cancel",onClick:n,disabled:k},"取消")]}else if(g==="review"&&f){const L=f.repo,K=f.attach,q=!!f.unsupported||!!(K&&K.conflict),te=K?{}:Ya({name:R.name,id:R.id});H=[D("来源",f.source.type==="git"?f.source.url:f.source.path),D("类型",(f.attach&&f.attach.kind?f.attach.kind:f.kind)==="data"?`数据型${f.kind==="software"?"（项目记忆里记的；来源是 git 仓库，数据不在里面）":"（普通文件夹）"}`:"软件型（git 仓库）"),f.unsupported?e("div",{key:"u",style:{fontSize:12,color:p.warn||p.error}},f.unsupported):null,K?e("div",{key:"a",style:{fontSize:12,color:K.conflict?p.error:p.accent,lineHeight:1.6}},K.conflict?`发现已有工作台记忆（${K.name||K.id}），但${K.conflict}。`:`发现已有工作台记忆：${K.code?`${K.code} · `:""}${K.name||""}（id ${K.id}）。将直接接上${f.kind==="data"?"（整个文件夹原样复制，复制完对照数据清单核对）":""}，不扫描、不唤醒项目经理，不花 token。`):null,L?D("仓库",`分支 ${L.branch||"（游离）"} · 提交 ${L.commits} 次 · 最近 ${L.date?L.date.slice(0,10):"?"} ${L.subject||""}`):null,L?D("远程",L.origin||"（无远程，导入后只能本地提交）"):null,L&&L.dirty>0?e("div",{key:"d",style:{fontSize:12,color:p.warn||p.error}},`老仓库有 ${L.dirty} 个未提交的改动，克隆不会带过来。需要的话先在老仓库提交，再回来导入；也可以仍然继续。`):null,f.ignoredBig&&f.ignoredBig.length>0?e("div",{key:"b","data-workbench-import-ignored":"",style:{fontSize:12,color:p.muted,lineHeight:1.6,display:"flex",flexDirection:"column",gap:2}},`老仓库里有 ${f.ignoredBig.length} 个被 .gitignore 排除的大文件，克隆不会带过来。勾选的会按原路径复制过来（仍不进 git），记进数据清单，换电脑时用 U 盘拷：`,...f.ignoredBig.slice(0,20).map(V=>e("label",{key:V.path,style:{display:"flex",gap:6,alignItems:"center",color:p.text}},e("input",{type:"checkbox",checked:u.includes(V.path),onChange:ee=>v(de=>ee.target.checked?[...de,V.path]:de.filter(he=>he!==V.path))}),e("code",{style:{wordBreak:"break-all"}},V.path),e("span",{style:{color:p.muted}},V.label)))):null,f.data?e("div",{key:"data","data-workbench-import-data":"",style:{display:"flex",flexDirection:"column",gap:4}},D("规模",`${f.data.files} 个文件 · ${f.data.size}${f.data.junkDirs?` · 跳过缓存目录 ${f.data.junkDirs} 个`:""} · 磁盘剩余 ${f.data.free}`),D("分类",e("span",{style:{display:"flex",flexDirection:"column",gap:2}},...f.data.categories.map(V=>e("span",{key:V.key},`${V.label}：${V.files} 个，${V.size}`,e("span",{style:{color:p.faint}},`（如 ${V.examples.join("、")}）`))))),D("最大的文件",f.data.largest.slice(0,5).map(V=>`${V.path}（${V.size}）`).join("；"))):null,q||K?null:e(be,{key:"name",row:"import-name",label:"名称 *",error:te.name},e("input",{value:R.name,style:ve,onChange:V=>y(ee=>({...ee,name:V.target.value}))})),q||K?null:e(be,{key:"id",row:"import-id",label:"id *",hint:"小写字母、数字、连字符，导入后不能改",error:te.id},e("input",{value:R.id,style:{...ve,fontFamily:"var(--dsw-font-mono, monospace)"},onChange:V=>{const ee=V.target.value.trim();y(de=>({...de,id:ee,dir:de.dir===de.id?ee:de.dir}))}})),q||K?null:e(be,{key:"code",row:"import-code",label:"编号",hint:"可选"},e("input",{value:R.code,placeholder:qa(t),style:{...ve,maxWidth:120},onChange:V=>y(ee=>({...ee,code:V.target.value}))})),q?null:e(be,{key:"dir",row:"import-dir",label:"目录名",hint:`放在 projects/${R.dir||"<目录>"}/`},e("input",{value:R.dir,style:{...ve,maxWidth:260},onChange:V=>y(ee=>({...ee,dir:V.target.value.trim()}))})),q||K||f.source.type!=="folder"?null:e("label",{key:"ref","data-workbench-row":"import-reference",style:{display:"flex",gap:6,alignItems:"flex-start",fontSize:12,color:p.text,lineHeight:1.6}},e("input",{type:"checkbox",checked:I,onChange:V=>T(V.target.checked),"data-workbench-import-reference":""}),e("span",null,"只建索引，不复制（资料型）：老文件夹留在原处，项目里只有 .workbench/，项目经理只读参考；以后可以在“数据”页签重新比对、更新索引")),q||K||I?null:C(f.kind==="data"?"数据型导入分两步。现在：建好项目、写分类清单和默认复制计划（数据放进 data/，压缩包和备份不带），不复制文件、不花 token。然后到项目页“数据”页签确认计划（可以先让项目经理看一遍），插件再复制、写数据清单、初始化 git。":"导入只做机械操作、不花 token：克隆、生成 .workbench/ 骨架、统计出“项目概况”。下一步再决定要不要让项目经理入职（会花 token）。")],G=[q?null:e(x,{key:"go",primary:!0,disabled:k||Object.keys(te).length>0,onClick:()=>{B()},attrs:{"data-workbench-import-start":""}},k?"导入中…":K?"接上":"导入"),e(x,{key:"back",onClick:()=>{h("source"),W(void 0)},disabled:k},"返回"),e(x,{key:"cancel",onClick:n,disabled:k},"取消")]}else if(g==="done"&&N){const L=N.overview;H=N.mode==="reference"?[C(`已建资料型项目「${N.project.name}」，放在 ${N.project.dir}；老文件夹没有复制，也没有改动（${N.overview.files} 个文件，${N.overview.size}）。概况在 ${N.overview.file}。`),e("div",{key:"est",style:{fontSize:12,color:p.text,lineHeight:1.7}},"让项目经理入职：读概况、按需打开老文件夹里的关键文件（只读），写项目信息、定位卡、来源索引和岗位建议。",e("br"),`浅扫：约 ${Pe(N.estimate.shallow)} tokens；完整：约 ${Pe(N.estimate.full)} tokens。`)]:N.mode==="data"||N.mode==="data-attach"?[C(N.mode==="data"?`项目「${N.project.name}」已建好，放在 ${N.project.dir}，还没复制文件。到项目页“数据”页签确认复制计划后再复制。`:`已接上「${N.project.name}」，正在把整个文件夹原样复制到 ${N.project.dir}；进度和数据核对在项目页“数据”页签。`)]:N.mode==="attach"?[C(`已接上「${N.project.name}」，放在 ${N.project.dir}。项目记忆、岗位、待办都是仓库里带过来的；岗位第一次被派活时会自动新建子会话。`),N.data&&N.data.missing>0?e("div",{key:"miss",style:{fontSize:12,color:p.warn,lineHeight:1.6}},`数据清单里有 ${N.data.missing} 个文件（${N.data.missingSize}）这台电脑上还没有：用 U 盘把它们拷进项目的 data/，再到“数据”页签点“核对数据”。`):null]:[C(`已导入「${N.project.name}」，放在 ${N.project.dir}；老项目没有动。${N.keptRules?"项目原有的 AGENTS.md 保留了。":""}`),D("项目概况",`${L.files} 个文件 · 约 ${L.lines} 行 · ${L.size} · 提交 ${L.commits} 次${L.languages.length?` · ${L.languages.join("、")}`:""} · TODO ${L.todos} 处`),D("概况文件",L.file),e("div",{key:"est",style:{fontSize:12,color:p.text,lineHeight:1.7}},"让项目经理入职：读概况和关键文件，写项目信息、定位卡、来源索引和岗位建议（只写 .workbench/，不改代码）。",e("br"),`浅扫：约 ${Pe(N.estimate.shallow)} tokens；完整（另写专题文档）：约 ${Pe(N.estimate.full)} tokens。`,e("br"),e("span",{style:{color:p.muted}},"粗估的输入量，大部分能命中缓存；实际以账单为准。"))],G=N.mode==="attach"||N.mode==="data"||N.mode==="data-attach"?[e(x,{key:"enter",primary:!0,onClick:()=>{o(N.project.id)},attrs:{"data-workbench-import-enter":""}},"进入项目")]:[e(x,{key:"shallow",primary:!0,disabled:k,onClick:()=>{U("shallow")},attrs:{"data-workbench-onboard":"shallow"}},"浅扫入职"),e(x,{key:"full",disabled:k,onClick:()=>{U("full")},attrs:{"data-workbench-onboard":"full"}},"完整入职"),e(x,{key:"later",disabled:k,onClick:()=>{o(N.project.id)},attrs:{"data-workbench-onboard":"later"}},"先不入职，进入项目")]}return e("div",{"data-workbench-import":g,style:{marginBottom:12}},e(ce,{dataKey:"import-project",accent:p.accent,title:g==="done"?"导入完成":"导入现有项目",actions:e("span",{style:{display:"flex",gap:6,alignItems:"center"}},...G||[])},e("div",{style:{padding:"10px 14px",display:"flex",flexDirection:"column",gap:8}},...H||[],A===void 0?null:e("div",{style:{fontSize:12,color:p.error,whiteSpace:"pre-wrap"}},A))))}function wo({project:t,suggestions:n,sessionId:o,onChanged:r}){const[s,i]=$(()=>n.map(f=>({...f,on:!0,from:f.name}))),[l,d]=$(!1),[b,m]=$(void 0),w=n.map(f=>f.name).join("|");J(()=>{i(n.map(f=>({...f,on:!0,from:f.name})))},[w]);const g=async()=>{const f=s.filter(c=>c.on).map(c=>({name:c.name.trim(),duty:c.duty.trim(),from:c.from}));if(!(f.length===0||l)){d(!0),m(void 0);try{const c=await F(cn,{method:"POST",body:JSON.stringify({id:t.id,roles:f,sessionId:o})}),u=c.roles.map(v=>v.name).join("、");m(c.wakeError?{tone:"err",text:`已添加 ${u}，但没能唤醒项目经理：${c.wakeError}`}:{tone:"ok",text:`已添加 ${u}，项目经理正在细化它们的职责`}),r()}catch(c){m({tone:"err",text:`采纳失败：${c instanceof Error?c.message:String(c)}`})}finally{d(!1)}}},h=(f,c)=>i(u=>u.map((v,I)=>I===f?{...v,...c}:v));return e("div",{className:"wb-role-suggest","data-workbench-role-suggest":String(n.length)},e("div",{className:"wb-roles-lbl"},e(j,{name:"users",size:a(.85)}),`项目经理建议的岗位（${n.length}）· 勾选后可改名称和职责，再采纳`),...s.map((f,c)=>e("div",{key:c,className:"wb-roles-form"},e("input",{type:"checkbox",checked:f.on,"aria-label":`采纳 ${f.name}`,onChange:u=>h(c,{on:u.target.checked})}),e("input",{value:f.name,maxLength:12,className:"wb-roles-in name","aria-label":"岗位名称",onChange:u=>h(c,{name:u.target.value})}),e("input",{value:f.duty,maxLength:300,className:"wb-roles-in duty","aria-label":"大致职责",onChange:u=>h(c,{duty:u.target.value})}))),e("div",{className:"wb-roles-form"},e(x,{primary:!0,disabled:l||!s.some(f=>f.on),onClick:()=>{g()},attrs:{"data-workbench-role-adopt":""}},l?"采纳中…":`采纳选中的 ${s.filter(f=>f.on).length} 个`),e("span",{className:"wb-roles-msg"},"采纳后项目经理会一次性细化全部新岗位；不想要的取消勾选即可（建议留在 岗位建议.md 里）。")),b===void 0?null:e("div",{className:`wb-roles-msg ${b.tone}`},b.text))}function ho({onClick:t}){const[n,o]=$(void 0);if(J(()=>{let s=!0;const i=async()=>{try{const d=await F(rn);s&&o(d)}catch(d){s&&o({ok:!1,error:d instanceof Error?d.message:String(d)})}};i();const l=setInterval(()=>{i()},Wn);return()=>{s=!1,clearInterval(l)}},[]),n===void 0)return null;const r=n.currency==="CNY"?"¥":n.currency==="USD"?"$":"";return e(le,{attrs:{"data-workbench-balance":n.ok?"ok":"error"},onClick:t,tone:n.ok&&n.available!==!1?p.ok:p.warn,title:n.ok?`DeepSeek 余额 · 赠送 ${n.granted} · 充值 ${n.toppedUp} · ${new Date(n.at).toLocaleTimeString()}（点开看费用与用量）`:n.error},e(j,{name:"wallet",size:12}),n.ok?`${r}${Number(n.total).toFixed(2)}${n.available===!1?"（不可用）":""}`:"余额读取失败")}function uo(){const[t,n]=$({backups:void 0,error:void 0}),o=ge(async()=>{try{const r=await F(sn);n({backups:r.backups,error:void 0})}catch(r){n(s=>({...s,error:r instanceof Error?r.message:String(r)}))}},[]);return J(()=>{o()},[o]),[t,o]}function mo({health:t,onClick:n}){const[o]=t,r=o.result;if(r===void 0)return e(le,{attrs:{"data-workbench-health-chip":"pending"},onClick:n,title:"体检"},e(j,{name:"shield",size:12}),o.busy?"体检中…":"体检");const{ok:s,warn:i,fail:l}=r.counts,d=l>0?p.error:i>0?p.warn:p.ok;return e(le,{attrs:{"data-workbench-health-chip":l>0?"fail":i>0?"warn":"ok"},tone:d,onClick:n,title:`体检 · √ ${s}  Δ ${i}  ✗ ${l} · ${new Date(r.at).toLocaleString()}（点开看详情）`},e(j,{name:"shield",size:12}),l>0?`体检 ✗${l}`:i>0?`体检 Δ${i}`:`体检 √${s}`)}function po({ledger:t}){if(!t)return null;const n=t.todayCount>=t.dailyLimit;return e(le,{attrs:{"data-workbench-notice-chip":""},tone:n?p.warn:void 0,title:`今日跨项目通知 ${t.todayCount}/${t.dailyLimit} 条${n?"（已达上限）":""}`},e(j,{name:"bell",size:12}),`${t.todayCount}/${t.dailyLimit}`)}function fo({backups:t,onClick:n}){const[o]=t,r=o.backups&&o.backups[0];return e(le,{attrs:{"data-workbench-backup-chip":""},onClick:n,tone:o.backups!==void 0&&r===void 0?p.warn:void 0,title:r?`最近备份 ${r.name} · ${r.files} 个文件（点开备份）`:"还没有备份（点开备份）"},e(j,{name:"archive",size:12}),o.backups===void 0?"备份":r?Ee(new Date(r.createdAt).getTime()):"未备份")}function Xa({data:t,health:n,backups:o,onOpen:r}){return e("span",{className:"wb-chips"},e(ho,{onClick:()=>r("cost")}),e(mo,{health:n,onClick:()=>r("health")}),e(po,{ledger:t?t.ledger:void 0}),e(fo,{backups:o,onClick:()=>r("backup")}))}async function je(t){const n=await fetch(Gt,{method:"POST",headers:{accept:"application/json","content-type":"application/json"},cache:"no-store",body:JSON.stringify(t)}),o=await n.json().catch(()=>{});if(n.status===409&&o&&o.needConfirm)return o;if(!n.ok)throw new Error(o&&o.error?o.error:`HTTP ${n.status}`);return window.dispatchEvent(new Event(ke)),o}function go(t,n,o){J(()=>{if(!t)return;const r=i=>{o.current!==null&&!o.current.contains(i.target)&&n()},s=i=>{i.key==="Escape"&&n()};return document.addEventListener("pointerdown",r,!0),document.addEventListener("keydown",s),()=>{document.removeEventListener("pointerdown",r,!0),document.removeEventListener("keydown",s)}},[t])}function ba(t){return`${t.code?`${t.code} `:""}${t.name}`}function _e(t){return t instanceof Error?t.message:String(t)}const Fe=(()=>{let t=null;const n=new Set;return{get:()=>t,subscribe:o=>(n.add(o),()=>{n.delete(o)}),set:o=>{t=o;for(const r of n)r()}}})();function Qa({project:t,label:n="管理"}){const o=r=>r.stopPropagation();return e("button",{type:"button",className:"wb-card-manage",title:"管理项目：调整顺序、打开或关闭",onClick:r=>{o(r),Fe.set({focus:t?t.id:void 0})},onKeyDown:o,"data-workbench-card-manage":t?t.id:""},n)}function Za({project:t,running:n}){const[o,r]=$({busy:!1,warnings:void 0,error:void 0}),s=d=>d.stopPropagation(),i=async d=>{r({...o,busy:!0,error:void 0});try{const b=await je({action:"close",id:t.id,confirm:d});b&&b.needConfirm?r({busy:!1,warnings:b.warnings,error:void 0}):r({busy:!1,warnings:void 0,error:void 0})}catch(b){r({busy:!1,warnings:void 0,error:_e(b)})}},l=()=>r({busy:!1,warnings:void 0,error:void 0});return e(Z.Fragment,null,e("button",{type:"button",role:"switch","aria-checked":!0,className:"wb-switch sm on wb-card-switch",disabled:n||o.busy,title:n?"有会话正在运行，等它结束再关闭":"打开中：点一下关闭项目（收进首页“已关闭”，全局会话看不到它；文件和会话都保留）",onClick:d=>{s(d),i(!1)},onKeyDown:s,"data-workbench-card-switch":t.id},e("i",{"aria-hidden":!0})),o.warnings||o.error!==void 0?e("div",{className:"wb-card-confirm",onClick:s,onKeyDown:s,"data-workbench-card-confirm":t.id},o.warnings?e("b",null,`关闭 ${ba(t)}？`):null,...(o.warnings||[]).map((d,b)=>e("div",{key:b,className:"w"},d.replace(/^[^：]*：/,""))),o.warnings?e("div",{className:"note"},"关闭后全局会话看不到它，也不能派任务；文件和会话都保留，随时可以在“已关闭”或“管理项目”里打开。"):null,o.error===void 0?null:e("div",{style:{color:p.error}},o.error),e("div",{className:"row"},o.warnings?e(x,{onClick:()=>{i(!0)},disabled:o.busy,attrs:{"data-workbench-card-close-confirm":""}},o.busy?"关闭中…":"仍然关闭"):null,e(x,{onClick:l,disabled:o.busy},o.warnings?"取消":"知道了"))):null)}function ea(t,n){const o=t.currentTarget.getBoundingClientRect();return n?t.clientY>o.top+o.height/2:t.clientX>o.left+o.width/2}function et(t,n,o,r){const s=t.filter(l=>l!==n),i=s.indexOf(o);return i===-1?t:(s.splice(r?i+1:i,0,n),s)}function at({id:t,onStart:n,onEnd:o,card:r,title:s="按住拖动，调整项目顺序"}){return e("span",{className:"wb-card-grip",draggable:!0,title:s,"aria-label":"拖动排序","data-workbench-card-grip":t,onClick:i=>i.stopPropagation(),onDragStart:i=>{i.stopPropagation(),i.dataTransfer.effectAllowed="move",i.dataTransfer.setData("text/plain",t);const l=r?i.currentTarget.closest(r):null;l&&i.dataTransfer.setDragImage(l,18,18),setTimeout(()=>n(t),0)},onDragEnd:o},e(j,{name:"grip",size:"0.85em"}))}function vo(t){const[n,o]=$({id:void 0,over:void 0,after:!1}),[r,s]=$(void 0),[i,l]=$(void 0),d=t.map(c=>c.id),b=d.join(`
`),m=i!==void 0&&i.length===d.length&&i.every(c=>d.includes(c));J(()=>{i!==void 0&&(!m||i.join(`
`)===b)&&l(void 0)},[b,i]);const w=()=>m?i.map(c=>d.indexOf(c)):d.map((c,u)=>u),g=m?i:d,h=()=>o({id:void 0,over:void 0,after:!1});return{forCard:c=>({grip:e(at,{id:c.id,card:"[data-workbench-project]",onStart:u=>o({id:u,over:void 0,after:!1}),onEnd:h}),className:n.id===void 0?"":n.id===c.id?" dragging":n.over===c.id?n.after?" drop-after":" drop-before":"",props:{onDragOver:u=>{if(n.id===void 0)return;u.preventDefault(),u.dataTransfer.dropEffect="move";const v=ea(u,!1);(n.over!==c.id||n.after!==v)&&o(I=>({...I,over:c.id,after:v}))},onDrop:u=>{if(n.id===void 0)return;u.preventDefault();const v=et(g,n.id,c.id,ea(u,!1));h(),v.join(`
`)!==g.join(`
`)&&(s(void 0),l(v),je({action:"order",ids:v}).catch(I=>{l(void 0),s(_e(I))}))}}}),error:r,arrange:w}}function yo({data:t,perProject:n,closedSessions:o}){const r=ye(Fe.subscribe,Fe.get);return r===null||!t?null:e(ko,{focus:r.focus,data:t,perProject:n,closedSessions:o})}function ko({focus:t,data:n,perProject:o,closedSessions:r}){const s=n.projects,i=n.closedProjects||[],l=[...s,...i],d=new Map(l.map(O=>[O.id,O])),b=new Map([...s.map((O,P)=>[O.id,o[P]||[]]),...i.map((O,P)=>[O.id,r[P]||[]])]),m=Z.useMemo(()=>({order:l.map(O=>O.id),closed:i.map(O=>O.id)}),[]),[w,g]=$(m),[h,f]=$({id:void 0,over:void 0,after:!1}),[c,u]=$({busy:!1,warnings:void 0,error:void 0}),v=Z.useRef(null),I=()=>Fe.set(null);J(()=>{const O=M=>{M.key==="Escape"&&I()};document.addEventListener("keydown",O);const P=t&&v.current?v.current.querySelector(`[data-workbench-manage-row="${t}"]`):null;return P&&P.scrollIntoView({block:"nearest"}),()=>document.removeEventListener("keydown",O)},[]);const T=[...w.order.filter(O=>d.has(O)),...l.map(O=>O.id).filter(O=>!w.order.includes(O))],R=w.closed.filter(O=>d.has(O)),y=O=>R.includes(O),N=T.join(`
`)!==m.order.join(`
`)||[...R].sort().join(`
`)!==[...m.closed].sort().join(`
`),S=T.filter(O=>!y(O)).length,k=O=>{u({busy:!1,warnings:void 0,error:void 0}),g({order:T,closed:y(O)?R.filter(P=>P!==O):[...R,O]})},z=async O=>{u({...c,busy:!0,error:void 0});try{const P=await je({action:"set",order:T,closed:R,confirm:O});P&&P.needConfirm?u({busy:!1,warnings:P.warnings,error:void 0}):I()}catch(P){u({busy:!1,warnings:void 0,error:_e(P)})}},A=()=>f({id:void 0,over:void 0,after:!1}),W=O=>{const P=d.get(O),M=l.indexOf(P),B=b.get(O)||[],U=B.filter(G=>G.running).length,C=y(O),D=!C&&U>0,E=P.todos?P.todos.openCount+P.todos.doneCount:0,H=h.id===void 0?"":h.id===O?" dragging":h.over===O?h.after?" drop-after":" drop-before":"";return e("div",{key:O,className:`wb-manage-row${C?" off":""}${t===O?" focus":""}${H}`,style:{"--c":ie(P,M)},"data-workbench-manage-row":O,onDragOver:G=>{if(h.id===void 0)return;G.preventDefault();const L=ea(G,!0);(h.over!==O||h.after!==L)&&f(K=>({...K,over:O,after:L}))},onDrop:G=>{h.id!==void 0&&(G.preventDefault(),g({order:et(T,h.id,O,ea(G,!0)),closed:R}),A())}},e(at,{id:O,card:"[data-workbench-manage-row]",onStart:G=>f({id:G,over:void 0,after:!1}),onEnd:A}),e("span",{className:"dot","aria-hidden":!0}),e("span",{className:"code"},P.code||""),e("span",{className:"who"},e("span",{className:"name wb-clamp1",title:P.name},P.name),P.summary?e("span",{className:"summary wb-clamp1",title:P.summary},P.summary):null),e("span",{className:"facts"},e("span",{title:"未完成 / 全部待办"},`待办 ${P.todos?P.todos.openCount:0}/${E}`),e("span",{title:"会话数"},`会话 ${B.length}`),U>0?e("span",{className:"live"},`${U} 运行中`):null),e("button",{type:"button",role:"switch","aria-checked":!C,className:`wb-switch${C?"":" on"}`,disabled:D||c.busy,title:D?"有会话正在运行，等它结束再关闭":C?"已关闭：点一下打开":"打开中：点一下关闭（文件和会话都保留）",onClick:()=>k(O),"data-workbench-manage-switch":O},e("i",{"aria-hidden":!0}),e("span",null,C?"已关闭":"打开")))};return e("div",{className:"wb-filemodal","data-workbench-manage":"",onClick:O=>{O.target===O.currentTarget&&I()}},e("div",{className:"wb-filemodal-card wb-glass wb-manage",role:"dialog","aria-label":"管理项目"},e("div",{className:"wb-manage-head"},e("b",null,"管理项目"),e("span",{className:"hint"},"按住左侧角标拖动调整顺序；打开的项目在顶栏和首页显示，全局会话能看到、能派任务；关闭的收起来，文件和会话都保留。"),e(x,{onClick:I},"关闭")),e("div",{ref:v,className:"wb-manage-list wb-scroll"},...T.map(W)),c.warnings?e("div",{className:"wb-manage-warn"},e("b",null,"这些项目还有没做完的事，确定关闭吗？"),...c.warnings.map((O,P)=>e("div",{key:P},O)),e("div",{className:"note"},"关闭后全局会话看不到它们，也不能派任务；随时可以再打开。")):null,c.error===void 0?null:e("div",{className:"wb-manage-warn",style:{color:p.error}},c.error),e("div",{className:"wb-manage-foot"},e("span",{className:"count"},`打开 ${S} 个 · 关闭 ${T.length-S} 个`,n.openHintCount&&S>n.openHintCount?e("span",{className:"w"}," · 打开的较多，全局简报会变长"):null),c.warnings?e(x,{primary:!0,onClick:()=>{z(!0)},disabled:c.busy,attrs:{"data-workbench-manage-confirm":""}},c.busy?"保存中…":"仍然保存"):e(x,{primary:!0,onClick:()=>{z(!1)},disabled:!N||c.busy,attrs:{"data-workbench-manage-save":""}},c.busy?"保存中…":"保存"),e(x,{onClick:I,disabled:c.busy},"取消"))))}function tt({closed:t}){const[n,o]=$(!1),[r,s]=$(void 0),[i,l]=$(void 0);if(!t||t.length===0)return null;const d=async b=>{s(b),l(void 0);try{await je({action:"open",id:b})}catch(m){l(_e(m))}finally{s(void 0)}};return e("section",{className:"wb-closed","data-workbench-closed":String(t.length)},e("button",{type:"button",className:`wb-closed-head${n?" on":""}`,"aria-expanded":n,onClick:()=>o(!n),"data-workbench-closed-toggle":""},e(j,{name:"chevron",size:"0.95em"}),e("b",null,`已关闭 ${t.length} 个`),e("span",{className:"hint"},"全局会话看不到，也不能派任务；文件和会话都保留，打开即恢复")),n?e("div",{className:"wb-closed-list"},...t.map(b=>e("div",{key:b.id,className:"wb-closed-row","data-workbench-closed-project":b.id,style:{"--c":ie(b,b.accentIndex||0)}},e("span",{className:"dot","aria-hidden":!0}),e("span",{className:"code"},b.code||""),e("span",{className:"name wb-clamp1",title:b.name},b.name),e("span",{className:"summary wb-clamp1",title:b.summary||""},b.summary||""),e(x,{onClick:()=>{d(b.id)},disabled:r!==void 0,attrs:{"data-workbench-reopen":b.id}},r===b.id?"打开中…":"打开")))):null,i===void 0?null:e("div",{className:"wb-closed-err",style:{color:p.error}},i))}function $o({rootRef:t,hidden:n,closed:o,onEnter:r}){const[s,i]=$(!1),[l,d]=$(void 0),[b,m]=$(void 0);go(s,()=>{i(!1),m(void 0)},t);const w=async h=>{d(h),m(void 0);try{await je({action:"open",id:h})}catch(f){m(_e(f))}finally{d(void 0)}},g=n.length>0?`还有 ${n.length} 个打开的项目放不下${o.length>0?`；已关闭 ${o.length} 个`:""}`:o.length>0?`已关闭 ${o.length} 个项目`:"全部项目";return e("span",{ref:t,className:"wb-navmore","data-workbench-nav-more":String(n.length)},e("button",{type:"button",className:`wb-tab wb-navmore-btn${s?" on":""}`,title:g,"aria-haspopup":"menu","aria-expanded":s,onClick:()=>i(!s)},n.length>0?`更多 ${n.length}`:"更多",e(j,{name:"down",size:"0.9em"})),s?e("div",{className:"wb-navmore-pop wb-glass",role:"menu"},n.length===0?e("div",{className:"wb-navmore-empty"},"打开的项目都在顶栏上"):null,...n.map(({project:h,accent:f})=>e("button",{key:h.id,type:"button",role:"menuitem",className:"wb-navmore-item",style:{"--c":f},title:h.summary||h.name,onClick:()=>{i(!1),r(h.id)},"data-workbench-nav-hidden":h.id},e("span",{className:"dot","aria-hidden":!0}),h.code?e("span",{className:"code"},h.code):null,e("span",{className:"nm"},h.name))),o.length===0?null:e("div",{className:"wb-navmore-h"},`已关闭 ${o.length} 个 · 打开后才能进入和派任务`),...o.map(h=>e("div",{key:`c-${h.id}`,className:"wb-navmore-item closed",title:h.summary||h.name,"data-workbench-nav-closed":h.id},h.code?e("span",{className:"code"},h.code):null,e("span",{className:"nm"},h.name),e("button",{type:"button",className:"act",disabled:l!==void 0,onClick:()=>{w(h.id)}},l===h.id?"打开中…":"打开"))),b===void 0?null:e("div",{className:"wb-navmore-empty",style:{color:p.error}},b),e("button",{type:"button",role:"menuitem",className:"wb-navmore-item manage",onClick:()=>{i(!1),Fe.set({})},"data-workbench-nav-manage":""},e(j,{name:"sliders",size:"0.95em"}),e("span",{className:"nm"},"管理项目…"))):null)}function nt({faces:t,projects:n,closed:o=[],perProject:r,activeId:s,onHome:i,onEnter:l,children:d}){const b=Z.useRef(null),m=Z.useRef(null),w=Z.useRef(null),[g,h]=$(n.length),[,f]=$(0);J(()=>{const y=b.current;if(y===null||typeof ResizeObserver!="function")return;const N=new ResizeObserver(()=>f(S=>S+1));return N.observe(y),()=>N.disconnect()},[]),Z.useLayoutEffect(()=>{const y=b.current,N=m.current;if(y===null||N===null)return;const S=parseFloat(getComputedStyle(N).columnGap)||0,k=y.clientWidth-(w.current===null?0:w.current.offsetWidth+S);let z=0,A=0;for(const W of N.children){const O=z+(A>0?S:0)+W.offsetWidth;if(O>k+1)break;z=O,A++}A!==g&&h(A)});const c=n.map((y,N)=>({project:y,index:N,accent:ie(y,N)})),u=c.findIndex(y=>y.project.id===s),v=u>=g&&g>0?[...c.slice(0,g-1),c[u]]:c.slice(0,g),I=new Set(v.map(y=>y.project.id)),T=c.filter(y=>!I.has(y.project.id)),R=({project:y,index:N,accent:S},k)=>{const A=(r[N]||[]).some(O=>O.running),W=y.inbox?y.inbox.unread:0;return e(ja,{key:y.id,active:y.id===s,accent:S,onClick:k?void 0:()=>l(y.id),title:`${ba(y)}${y.summary?` — ${y.summary}`:""}`,attrs:k?{tabIndex:-1}:{"data-workbench-nav":y.id}},e("span",{className:"dot","aria-hidden":!0}),y.code?e("span",{className:"code"},y.code):null,e("span",{className:"nm"},y.name),A?e(Ba,{tone:p.ok,title:"有会话运行中"}):null,W>0?e("span",{className:"badge",title:`待接收任务 ${W} 条：该项目会话下次发言时送达`},W):null)};return e("header",{"data-workbench-topbar":"",className:"wb-topbar wb-glass"},e(x,{icon:!0,attrs:{"data-workbench-sidebar-toggle":""},title:"显示 / 隐藏 dsh 侧栏（Ctrl/⌘+B）",onClick:()=>t.layout.toggleSidebar()},e(j,{name:"sidebar",size:a(1.05)})),e("button",{type:"button",className:`wb-brand${s===void 0?" active":""}`,onClick:i,"data-workbench-nav":"home"},e("span",{className:"mark"},e(j,{name:"grid",size:a(1)})),"工作台"),e("span",{className:"wb-sep"}),e("div",{ref:b,className:"wb-navwrap"},e("nav",{className:"wb-navtabs"},...v.map(y=>R(y,!1))),e("div",{ref:m,className:"wb-navtabs wb-navmeasure","aria-hidden":!0},...c.map(y=>R(y,!0))),n.length+o.length>0?e($o,{rootRef:w,hidden:T,closed:o,onEnter:l}):null),...xo(d))}function xo(t){const n=Z.Children.toArray(t);return[...n.slice(0,1),e(Po,{key:"wb-settings"}),e(Ao,{key:"wb-guide"}),...n.slice(1)]}const X=t=>String(t).padStart(2,"0");function wa({done:t,total:n,tone:o,max:r=24}){const s=Math.min(n,r),i=n===0?0:Math.round(t/n*s);return e("span",{className:"wb-hud-seg",style:{"--t":o||"var(--wb-accent)"},title:`${t}/${n}`,"aria-hidden":!0},...Array.from({length:s},(l,d)=>e("i",{key:d,className:d<i?"on":void 0})))}function ot({done:t,total:n,tone:o,size:r,label:s="TODO·DONE"}){const i=n===0?0:t/n,l=40,d=2*Math.PI*l,b=36,m=1.6,w=d/b-m,g=Math.round(i*b),h=o||"var(--wb-accent)";return e("svg",{className:"wb-hud-gauge",viewBox:"0 0 120 120",width:r||a(9),height:r||a(9),role:"img","aria-label":`完成 ${t}/${n}`},e("circle",{cx:60,cy:60,r:56,fill:"none",stroke:"rgba(80,200,255,.28)",strokeWidth:2,strokeDasharray:"1 4.86"}),e("g",{className:"spin"},e("circle",{cx:60,cy:60,r:50,fill:"none",stroke:h,strokeOpacity:.5,strokeWidth:1,strokeDasharray:"18 6 3 6"})),e("circle",{cx:60,cy:60,r:l,fill:"none",stroke:"rgba(80,200,255,.12)",strokeWidth:7,strokeDasharray:`${w.toFixed(2)} ${m}`,transform:"rotate(-90 60 60)"}),e("circle",{cx:60,cy:60,r:l,fill:"none",stroke:h,strokeWidth:7,transform:"rotate(-90 60 60)",style:{filter:`drop-shadow(0 0 3px ${h})`},strokeDasharray:`${Array.from({length:g},()=>`${w.toFixed(2)} ${m}`).join(" ")} 0 ${d.toFixed(1)}`}),e("text",{x:60,y:62,textAnchor:"middle",className:"big"},Math.round(i*100),e("tspan",{className:"pct",style:{fill:h}},"%")),e("text",{x:60,y:76,textAnchor:"middle",className:"lab"},s),e("text",{x:60,y:86,textAnchor:"middle",className:"sub"},`${t}/${n}`))}function xe({idx:t,title:n,en:o,meta:r,tone:s,children:i}){return e("div",{className:"wb-ph",style:s?{"--hc":s}:void 0},t===void 0?null:e("span",{className:"idx"},t),e("span",{className:"t"},n),o?e("span",{className:"en"},o):null,e("span",{className:"rule","aria-hidden":!0}),r?e("span",{className:"meta"},r):null,i)}function No(){const[t,n]=$({data:void 0,draft:"",busy:!1,message:void 0,failed:!1});J(()=>{let w=!0;return F(Be).then(g=>{w&&n(h=>({...h,data:g,draft:String(g.dailyLimit)}))}).catch(g=>{w&&n(h=>({...h,message:`读取失败：${g instanceof Error?g.message:String(g)}`,failed:!0}))}),()=>{w=!1}},[]);const{data:o,draft:r,busy:s,message:i,failed:l}=t,d=Number(r),b=o!==void 0&&Number.isInteger(d)&&d>=o.min&&d<=o.max,m=async()=>{n(w=>({...w,busy:!0,message:void 0,failed:!1}));try{const w=await F(Be,{method:"POST",body:JSON.stringify({dailyLimit:d})});n({data:w,draft:String(w.dailyLimit),busy:!1,message:"已保存，立即生效",failed:!1}),window.dispatchEvent(new Event(ke))}catch(w){n(g=>({...g,busy:!1,message:w instanceof Error?w.message:String(w),failed:!0}))}};return e("div",{className:"wb-display-notice","data-workbench-notice-limit":o?String(o.dailyLimit):""},e("div",{className:"row"},e("span",null,"每天跨项目通知上限"),e("input",{type:"number",min:o?o.min:1,max:o?o.max:200,step:1,value:r,disabled:o===void 0||s,"aria-label":"每天跨项目通知上限",onChange:w=>n(g=>({...g,draft:w.target.value,message:void 0})),onKeyDown:w=>{w.key==="Enter"&&b&&Number(r)!==o.dailyLimit&&m()}}),e("span",null,"条"),e(x,{onClick:()=>{m()},disabled:!b||s||d===o.dailyLimit},s?"保存中…":"保存")),e("div",{className:"hint"},o===void 0?"读取中…":`今天已用 ${o.todayCount} 条 · 默认 ${o.defaultDailyLimit} · 可设 ${o.min}–${o.max} · 全工作台生效，不用重启`),i===void 0?null:e("div",{className:l?"msg err":"msg ok"},i))}let We=null;const rt="dsh-workbench.setup-dismissed";function it({setup:t,onCreate:n,onImport:o,onDone:r}){const[s,i]=$(()=>{try{return localStorage.getItem(rt)===t.root}catch{return!1}}),[l,d]=$(!1),[b,m]=$(void 0);if(s)return null;const w=()=>{try{localStorage.setItem(rt,t.root)}catch{}i(!0)},g=async()=>{d(!0),m(void 0);try{const f=await F(Mn,{method:"POST",body:"{}"});m({tone:"ok",text:f.written.length>0?`已写入 ${f.written.length} 个文件：${f.written.join("、")}`:"没有缺的文件"}),await r()}catch(f){m({tone:"err",text:f instanceof Error?f.message:String(f)})}d(!1)},h=(f,...c)=>e("div",{key:f,style:{fontSize:12,color:p.text,lineHeight:1.7}},...c);return e("div",{"data-workbench-setup":"",style:{marginBottom:12}},e(ce,{dataKey:"setup",accent:p.accent,title:"开始使用工作台",actions:e("span",{style:{display:"flex",gap:6}},e(x,{onClick:w,title:"在这个浏览器里不再显示（工作台目录变了会再出现）"},"以后再说"))},e("div",{style:{padding:"10px 14px",display:"flex",flexDirection:"column",gap:8}},h("root","工作台目录：",e("code",null,t.root),e("span",{style:{color:p.muted}},"（插件配置里的 root；没配时默认是 文档\\DSH工作台。要换位置就改插件配置再重启 dsh）")),t.missing.length>0?e("div",{key:"missing",style:{display:"flex",flexDirection:"column",gap:4}},h("m",`全局会话还缺 ${t.missing.length} 个文件，可以用插件自带的默认模板补上：`),e("ul",{className:"wb-sync-list"},...t.missing.map(f=>e("li",{key:f.path},`${f.path} · ${f.label}`))),e("span",null,e(x,{primary:!0,disabled:l,onClick:()=>{g()},attrs:{"data-workbench-setup-apply":""}},l?"写入中…":"写入默认模板（只补缺的，不覆盖）"))):h("ok","全局会话的宪法、定位卡、记忆、索引和技能都齐了。"),t.projects===0?e("div",{key:"first",style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",fontSize:12,color:p.text}},"还没有项目：",e(x,{primary:t.missing.length===0,onClick:n},"新建项目"),e(x,{onClick:o},"导入现有项目")):null,h("git",e("span",{style:{color:p.muted}},"要把项目同步到 git 仓库的话，先在右上角“设置” → git 填提交身份；私有仓库再填访问令牌。")),b?e(re,{tone:b.tone,message:b.text}):null)))}const ha=[["copy","原样复制"],["data","放进 data/"],["legacy","放进旧版存档"],["skip","不带"]],So={planning:"等你确认复制计划",copying:"复制中",paused:"已暂停",failed:"复制出错",copied:"复制完成",done:"已完成"};function Co({project:t,accent:n,files:o,reloadFiles:r}){const[s,i]=$(void 0),[l,d]=$(void 0),[b,m]=$({match:"",action:"skip"}),[w,g]=$(void 0),[h,f]=$(void 0),[c,u]=$(void 0),[v,I]=$(!1),[T,R]=$(void 0),y=async()=>{try{const U=await F(`${Rn}?id=${encodeURIComponent(t.id)}`);return i(U),d(C=>C&&C.dirty?C:U.plan?{...U.plan,dirty:!1}:void 0),U}catch(U){R({tone:"err",text:U instanceof Error?U.message:String(U)});return}};J(()=>{y()},[t.id]),J(()=>{if(!o||!o.data)return;let U=!0;return F(`${Hn}?id=${encodeURIComponent(t.id)}`).then(C=>{U&&u(C)},()=>{}),()=>{U=!1}},[t.id,!!(o&&o.data)]);const N=s&&s.job?s.job.state:void 0;J(()=>{if(N!=="copying")return;const U=setInterval(()=>{y().then(C=>{C&&C.job&&C.job.state!=="copying"&&r()})},1e3);return()=>clearInterval(U)},[N]);const S=async(U,C)=>{if(!v){I(!0),R(void 0);try{const D=await U();(C||D)&&R({tone:"ok",text:D||C})}catch(D){R({tone:"err",text:D instanceof Error?D.message:String(D)})}I(!1)}},k=(U,C)=>F(U,{method:"POST",body:JSON.stringify({id:t.id,...C})}),z=async()=>{const U=await k(Dn,{plan:{version:1,defaults:l.defaults,rules:l.rules}});i(U),d({...U.plan,dirty:!1})},A=()=>S(async()=>{l&&l.dirty&&await z(),await k(Pn,{}),await y()}),W=U=>S(async()=>{const C=await k(Un,{deep:U});g(C)}),O=(U,C,D,E)=>e("div",{key:U,className:"wb-sync-row"},e("span",{className:"k"},C),e("span",{className:"v",style:E?{color:E}:void 0},D)),P=(U,C,D)=>C&&C.length>0?e("ul",{key:U,className:"wb-sync-list"},...C.slice(0,50).map((E,H)=>e("li",{key:H},D(E)))):null,M=s?s.job:void 0,B=[];if(M&&M.state!=="done"){if(B.push(e("div",{key:"state",className:"wb-data-head"},e("b",null,"导入"),e("span",{className:"wb-data-state","data-workbench-data-job":M.state},So[M.state]||M.state),e("span",{className:"wb-proj-dim"},`来源 ${M.source}`))),M.error&&B.push(e(re,{key:"err",tone:M.state==="paused"?"warn":"err",message:M.error})),M.result&&M.result.failed&&M.result.failed.length>0&&M.state!=="copied"&&B.push(P("failed",M.result.failed,C=>`${C.path} · ${C.error}`)),(M.state==="planning"||M.state==="paused"||M.state==="failed")&&M.mode!=="attach"&&l&&s.categories){const C=(H,G)=>d(L=>({...L,defaults:{...L.defaults,[H]:G},dirty:!0}));B.push(e("div",{key:"cats",className:"wb-data-cats"},...s.categories.map(H=>e("div",{key:H.key,className:"wb-data-cat"},e("span",{className:"n",title:H.examples.join(`
`)},H.label),e("span",{className:"c"},`${H.files} 个 · ${H.size}`),H.key==="junk"?e("span",{className:"wb-proj-dim"},"不带"):e("select",{value:l.defaults[H.key]||"copy",disabled:v,onChange:G=>C(H.key,G.target.value),"data-workbench-data-default":H.key,"aria-label":`${H.label}的处理方式`},...ha.map(([G,L])=>e("option",{key:G,value:G},L)))))));const D=new Map((s.rules||[]).map(H=>[H.match,H.files]));B.push(e("div",{key:"rules",className:"wb-data-rules"},e("div",{className:"wb-proj-dim"},"规则（按路径覆盖类别默认，先写的优先；目录写成“目录/”，可以用 * 和 **）："),...l.rules.map((H,G)=>e("div",{key:`${H.match}-${G}`,className:"wb-data-rule"},e("code",null,H.match),e("span",null,(ha.find(([L])=>L===H.action)||[])[1]||H.action),e("span",{className:"wb-proj-dim"},`${H.by?`${H.by} · `:""}${H.reason||""}${D.has(H.match)&&!l.dirty?` · 命中 ${D.get(H.match)} 个`:""}`),e(x,{disabled:v,onClick:()=>d(L=>({...L,rules:L.rules.filter((K,q)=>q!==G),dirty:!0}))},"删除"))),e("div",{className:"wb-data-rule add"},e("input",{value:b.match,placeholder:"例如 旧版/ 或 **/*.bak",onChange:H=>m(G=>({...G,match:H.target.value})),"aria-label":"规则路径"}),e("select",{value:b.action,onChange:H=>m(G=>({...G,action:H.target.value})),"aria-label":"规则处理方式"},...ha.map(([H,G])=>e("option",{key:H,value:H},G))),e(x,{disabled:v||b.match.trim()==="",onClick:()=>{d(H=>({...H,rules:[...H.rules,{match:b.match.trim(),action:b.action,by:"使用者"}],dirty:!0})),m({match:"",action:"skip"})}},"加规则"))));const E=s.totals;B.push(O("totals",l.dirty?"合计（保存后更新）":"合计",`原样复制 ${E.copy.files} 个（${E.copy.size}）· 放进 data/ ${E.data.files} 个（${E.data.size}）${E.legacy&&E.legacy.files>0?` · 放进旧版存档 ${E.legacy.files} 个（${E.legacy.size}）`:""} · 不带 ${E.skip.files} 个（${E.skip.size}）${s.free?` · 磁盘剩余 ${s.free}`:""}`,s.enough?void 0:p.error)),B.push(e("div",{key:"acts",className:"wb-sync-actions"},e(x,{primary:!0,disabled:v||!s.enough,onClick:()=>{A()},attrs:{"data-workbench-data-copy":""}},M.state==="planning"?"确认并开始复制":"继续复制"),e(x,{disabled:v||!l.dirty,onClick:()=>{S(z,"计划已保存")}},"保存计划"),M.state==="planning"?e(x,{disabled:v,onClick:()=>{S(async()=>(await k(An,{}),"已唤醒项目经理看复制计划；它在右侧对话里改完 复制计划.json 后，点“刷新”看新规则"))},attrs:{"data-workbench-data-review":""},title:"项目经理读分类清单和概况，按目录写规则、说明原因；一次大约 20–60 万 tokens（实测约 50 万，大部分命中缓存）"},"让项目经理看一遍（约 20–60 万 tokens）"):null,e(x,{disabled:v,onClick:()=>{y()}},"刷新")))}else(M.state==="paused"||M.state==="failed")&&M.mode==="attach"&&B.push(e("div",{key:"acts",className:"wb-sync-actions"},e(x,{primary:!0,disabled:v,onClick:()=>{A()}},"继续复制")));if(M.state==="copying"&&M.progress){const C=M.progress,D=C.totalBytes>0?C.bytes/C.totalBytes:C.total>0?C.done/C.total:0;B.push(e("div",{key:"bar",className:"wb-data-bar","data-workbench-data-progress":String(Math.round(D*100))},e("i",{style:{width:`${Math.min(100,Math.round(D*100))}%`}}))),B.push(O("prog","进度",`${C.done}/${C.total} 个文件 · ${st(C.bytes)} / ${st(C.totalBytes)}`)),C.current&&B.push(O("cur","正在复制",C.current)),B.push(e("div",{key:"acts",className:"wb-sync-actions"},e(x,{disabled:v,onClick:()=>{S(async()=>{await k(_n,{}),await y()})}},"暂停")))}if(M.state==="copied"&&M.result){const C=M.result;if(B.push(O("done","复制",`新复制 ${C.copied} 个，已存在跳过 ${C.kept} 个，共 ${C.bytes}`)),C.dataFiles!==void 0&&B.push(O("df","数据清单",`${C.dataFiles} 个数据文件，已写 .workbench/数据清单.md`)),C.git&&B.push(O("git","git",`已初始化仓库，第一次提交 ${C.git}`)),C.gitNote&&B.push(e(re,{key:"gn",tone:"warn",message:C.gitNote})),C.data&&C.data.missing>0&&B.push(e(re,{key:"dm",tone:"warn",message:`数据清单里有 ${C.data.missing} 个文件（${C.data.missingSize}）这台电脑上还没有，下面“核对数据”能看到清单`})),M.mode==="attach")B.push(e("div",{key:"acts",className:"wb-sync-actions"},e(x,{primary:!0,disabled:v,onClick:()=>{S(async()=>{await k(Ra,{}),await y(),await r()})}},"完成")));else{B.push(e("div",{key:"est",className:"wb-proj-dim wb-sync-note"},"让项目经理入职：读概况、复制计划和数据清单，写项目信息、定位卡、来源索引和岗位建议（只写 .workbench/）。",C.estimate?` 浅扫约 ${Pe(C.estimate.shallow)} tokens，完整约 ${Pe(C.estimate.full)} tokens（粗估，大部分能命中缓存）。`:""));const D=E=>S(async()=>(await F(Ia,{method:"POST",body:JSON.stringify({id:t.id,depth:E})}),await y(),await r(),"已唤醒项目经理入职，进度看右侧对话"));B.push(e("div",{key:"acts",className:"wb-sync-actions"},e(x,{primary:!0,disabled:v,onClick:()=>{D("shallow")},attrs:{"data-workbench-data-onboard":"shallow"}},"浅扫入职"),e(x,{disabled:v,onClick:()=>{D("full")}},"完整入职"),e(x,{disabled:v,onClick:()=>{S(async()=>{await k(Ra,{}),await y(),await r()})}},"先不入职")))}}}if(M&&(M.state==="done"||M.state==="copied")&&M.mode!=="attach"&&(B.push(e("div",{key:"rh",className:"wb-data-head"},e("b",null,M.mode==="reference"?"资料（只读参考）":"来源变化"),e("span",{className:"wb-proj-dim"},`老文件夹 ${M.source}${M.result&&M.result.recopy?` · 上次补复制 ${M.result.recopy.copied} 个`:""}`))),B.push(e("div",{key:"racts",className:"wb-sync-actions"},e(x,{disabled:v,onClick:()=>{S(async()=>{f(await k(Ln,{}))})},attrs:{"data-workbench-data-recheck":""},title:"重新扫描老文件夹，和导入时的分类清单比较"},"重新比对来源"))),h)){const U=h.addedCount===0&&h.changedCount===0&&h.removedCount===0;B.push(e("div",{key:"rres",className:"wb-sync-result","data-workbench-data-recheck-result":U?"same":"diff"},e(re,{tone:U?"ok":"warn",message:U?"老文件夹和导入时一样，没有变化":`老文件夹有变化：新增 ${h.addedCount} 个 · 变化 ${h.changedCount} 个 · 已删除 ${h.removedCount} 个`}),h.addedCount?e("div",{className:"wb-proj-dim"},"新增："):null,P("radd",h.added,C=>`${C.path} · ${C.size}`),h.changedCount?e("div",{className:"wb-proj-dim"},"变化（大小或修改时间不同）："):null,P("rchg",h.changed,C=>`${C.path} · ${C.size}`),h.removedCount?e("div",{className:"wb-proj-dim"},"老文件夹里已删除（只提示，不会删项目里的文件）："):null,P("rdel",h.removed,C=>`${C.path} · ${C.size}`),M.mode==="reference"&&!U?e("div",{className:"wb-sync-actions"},e(x,{primary:!0,disabled:v,onClick:()=>{S(async()=>(await k(Ma,{}),f(void 0),await y(),"索引已更新（分类清单和项目概况）；需要的话让项目经理再看一遍"))},attrs:{"data-workbench-data-reindex":""}},"更新索引")):null,M.mode!=="reference"&&h.copy.files>0?e("div",{className:"wb-sync-actions"},e(x,{primary:!0,disabled:v,onClick:()=>{S(async()=>{await k(Ma,{}),f(void 0),await y()})},attrs:{"data-workbench-data-recopy":""}},`按复制计划补复制 ${h.copy.files} 个（${h.copy.size}）`)):null))}if(o&&o.data){if(B.push(e("div",{key:"mh",className:"wb-data-head"},e("b",null,"数据清单"),e("span",{className:"wb-proj-dim"},`${o.data.files} 个文件 · ${o.data.size} · .workbench/数据清单.md`))),B.push(e("div",{key:"macts",className:"wb-sync-actions"},e(x,{primary:!0,disabled:v||N==="copying",onClick:()=>{W(!1)},attrs:{"data-workbench-data-verify":""},title:"逐个检查文件在不在、大小对不对"},"核对数据"),e(x,{disabled:v||N==="copying",onClick:()=>{W(!0)},title:"再算一遍每个文件的 sha256，大文件会比较慢"},"深度核对"))),w){const U=w.missingCount===0&&w.size.length===0&&w.hash.length===0;B.push(e("div",{key:"check",className:"wb-sync-result","data-workbench-data-check":U?"ok":"diff"},e(re,{tone:U?"ok":"warn",message:`${w.deep?"深度核对":"核对"}：${w.ok}/${w.total} 个正常${w.missingCount?` · 缺 ${w.missingCount} 个（${w.missingSize}）`:""}${w.size.length?` · 大小不符 ${w.size.length} 个`:""}${w.hash.length?` · 内容不符 ${w.hash.length} 个`:""}${w.extraCount?` · 清单外新文件 ${w.extraCount} 个`:""}`}),w.missingCount>0?e("div",{className:"wb-proj-dim"},`缺的文件${w.origin?`原来在 ${w.origin}`:""}；用 U 盘拷进本项目的 data/ 后再核对。确实删掉了的，点“从清单去掉”。`):null,P("miss",w.missing,C=>`${C.path} · ${C.size}${C.source?` · 来源 ${C.source}`:""}`),w.size.length?e("div",{className:"wb-proj-dim"},"大小不符（改过或没拷完整）："):null,P("size",w.size,C=>`${C.path} · 清单里 ${C.size}`),w.hash.length?e("div",{className:"wb-proj-dim"},"内容不符："):null,P("hash",w.hash,C=>C.path),w.extraCount?e("div",{className:"wb-proj-dim"},"data/ 里清单外的新文件（同步前会自动加进清单，也可以现在加）："):null,P("extra",w.extra,C=>`${C.path} · ${C.size}`),e("div",{className:"wb-sync-actions"},w.extraCount||w.size.length||w.hash.length?e(x,{disabled:v,onClick:()=>{S(async()=>{const C=await k(jn,{});return await r(),g(void 0),`清单已更新：新增 ${C.added} 个，更新 ${C.updated} 个`})}},"把新文件和改动记进清单"):null,w.missingCount?e(x,{disabled:v,onClick:()=>{S(async()=>{const C=await k(Fn,{paths:w.missing.map(D=>D.path)});return await r(),g(void 0),`已从清单去掉 ${C.removed} 个`})}},"从清单去掉缺的"):null)))}B.push(e("div",{key:"hint",className:"wb-proj-dim wb-sync-note"},c&&c.transfer==="lfs"?"数据通过 Git LFS 跟着仓库走：同步到仓库时一起推送，另一台电脑同步或克隆后点“核对数据”确认。同步前插件会自动把 data/ 里的新文件和改动记进清单。":"数据文件不进 git。换电脑时用 U 盘把 data/ 拷到新电脑上同一个项目里，再点“核对数据”。同步到仓库前，插件会自动把 data/ 里的新文件和改动记进清单。"))}else M||B.push(e("div",{key:"none",className:"wb-proj-dim"},"这个项目没有数据清单。"));if(o&&o.data&&c&&(B.push(e("div",{key:"th",className:"wb-data-head"},e("b",null,"数据转移方式"),e("span",{className:"wb-proj-dim","data-workbench-data-transfer":c.transfer},c.transfer==="lfs"?`Git LFS（${c.lfs||"本机没检测到 git-lfs"}）`:"U 盘（默认）"))),c.transfer==="usb")){const U=c.lfs?c.repo?void 0:"项目还不是 git 仓库，先在“同步”页签初始化":"运行 dsh 的环境里没有 git-lfs（Docker 镜像要先装；桌面版装 Git for Windows 时勾选 LFS）";B.push(e("div",{key:"tl",className:"wb-proj-dim wb-sync-note"},"也可以改用 Git LFS：data/ 由 LFS 跟踪，同步到仓库时数据跟着推到远程，另一台电脑克隆或同步就能拿到，不用 U 盘。远程要支持 LFS（GitHub、Gitee 等有容量和流量限制）；改回 U 盘要手动操作。")),B.push(e("div",{key:"tb",className:"wb-sync-actions"},e(x,{disabled:v||U!==void 0,title:U,onClick:()=>{S(async()=>(u(await k(Bn,{})),"已改用 Git LFS：下次“同步到仓库”会把 data/ 里的文件通过 LFS 提交并推送"))},attrs:{"data-workbench-data-lfs":""}},"改用 Git LFS"),U?e("span",{className:"wb-proj-dim"},U):null))}return T&&B.push(e(re,{key:"msg",tone:T.tone,message:T.text})),e("div",{"data-workbench-data":t.id,className:"wb-sync",style:{"--c":n}},...s===void 0&&!T?[e("div",{key:"l",className:"wb-proj-dim"},"读取中…")]:B)}function st(t){if(!Number.isFinite(t))return"";const n=["B","KB","MB","GB","TB"];let o=t,r=0;for(;o>=1024&&r<n.length-1;)o/=1024,r+=1;return`${r===0?o:o.toFixed(o>=10?0:1)} ${n[r]}`}const lt={synced:{text:"已同步",tone:"ok"},nothing:{text:"没有变化",tone:"ok"},local:{text:"只做了本地提交",tone:"warn"},blocked:{text:"被拦下",tone:"err"},conflict:{text:"有冲突",tone:"err"},failed:{text:"失败",tone:"err"}};function zo({project:t,accent:n}){const[o,r]=$(void 0),[s,i]=$(void 0),[l,d]=$(!1),[b,m]=$(void 0),[w,g]=$(void 0),[h,f]=$(!1),[c,u]=$(void 0),[v,I]=$(void 0),[T,R]=$(void 0),y=async()=>{try{const D=await F(`${Cn}?id=${encodeURIComponent(t.id)}`);r(D),g(E=>E||D.settings),i(void 0)}catch(D){i(D instanceof Error?D.message:String(D))}};J(()=>{y()},[t.id]);const N=async(D,E)=>{if(!l){d(E),m(void 0),R(void 0);try{m(await F(D,{method:"POST",body:JSON.stringify({id:t.id})}))}catch(H){m({status:"failed",message:H instanceof Error?H.message:String(H)})}d(!1),await y()}},S=async()=>{u(void 0);try{const D=await F(Tn,{method:"POST",body:JSON.stringify({id:t.id,...w})});g(D.settings),f(!1),u({tone:"ok",text:D.settings.auto==="daily"?`已开启：每天 ${D.settings.time} 后自动同步一次（dsh 要在运行）`:"已关闭自动同步"}),await y()}catch(D){u({tone:"err",text:D instanceof Error?D.message:String(D)})}},k=async D=>{if(!l){d("remote"),R(void 0);try{const E=await F(In,{method:"POST",body:JSON.stringify(D?{id:t.id,remove:!0}:{id:t.id,url:v})});I(void 0),R({tone:E.reachable===!1?"warn":"ok",text:E.message})}catch(E){R({tone:"err",text:E instanceof Error?E.message:String(E)})}d(!1),await y()}},z=(D,E,H,G)=>e("div",{key:D,className:"wb-sync-row"},e("span",{className:"k"},E),e("span",{className:"v",style:G?{color:G}:void 0},H));if(o===void 0)return e("div",{"data-workbench-sync":t.id,className:"wb-sync",style:{"--c":n}},s?e(re,{message:`读取失败：${s}`,tone:"err"}):e("div",{className:"wb-proj-dim"},"读取中…"));const{repo:A,last:W,settings:O}=o,P=l||o.running?void 0:b||(W&&W.lastStatus?{status:W.lastStatus,message:W.lastMessage,findings:W.lastFindings,files:W.lastFiles,at:W.lastAt,trigger:W.lastTrigger}:void 0),M=P?lt[P.status]||lt.failed:void 0,B=[];A.repo?(B.push(z("branch","分支",A.branch||"（不在分支上）",A.branch?void 0:p.error)),B.push(e("div",{key:"origin",className:"wb-sync-row"},e("span",{className:"k"},"远程"),e("span",{className:"v wb-sync-remote","data-workbench-sync-origin":A.origin||""},e("span",{style:A.origin?void 0:{color:p.warn}},A.origin||"（没有远程，只能本地提交）"),v===void 0?e(x,{disabled:!!l||o.running,onClick:()=>{I(""),R(void 0)},attrs:{"data-workbench-sync-remote-edit":""}},A.origin?"修改":"设置远程"):null))),v!==void 0&&(B.push(e("div",{key:"remote-edit",className:"wb-sync-remote-edit"},e("input",{value:v,placeholder:"https://github.com/用户/仓库.git、git@主机:路径，或 bare 仓库的路径",onChange:D=>I(D.target.value),onKeyDown:D=>{D.key==="Enter"&&v.trim()&&k(!1)},"aria-label":"远程仓库地址","data-workbench-sync-remote-input":""}),e(x,{primary:!0,disabled:!!l||!v.trim(),onClick:()=>{k(!1)},attrs:{"data-workbench-sync-remote-save":""}},l==="remote"?"检查中…":"保存"),A.origin?e(x,{disabled:!!l,onClick:()=>{k(!0)}},"去掉远程"):null,e(x,{disabled:!!l,onClick:()=>I(void 0)},"取消"))),B.push(e("div",{key:"remote-hint",className:"wb-proj-dim wb-sync-note"},"保存后会试着连一下远程。私有仓库先在设置 → git 凭据 里填访问令牌；地址里不要带令牌。用本机或共享盘上的路径时，那里要是 bare 仓库（git init --bare），不能是带工作区的普通仓库；../ 开头的路径相对项目目录，Docker 和桌面版共用同一个文件夹时两边都能用。"))),T&&B.push(e(re,{key:"remote-msg",tone:T.tone,message:T.text})),B.push(z("dirty","未提交改动",A.dirty===0?"无":`${A.dirty} 个文件`)),A.ahead!==null&&B.push(z("ahead","和远程相比",A.ahead===0&&A.behind===0?"一致（按上次拉取时的记录）":`本地多 ${A.ahead} 个提交 · 远程多 ${A.behind} 个（按上次拉取时的记录）`)),A.busy&&B.push(z("busy","注意",`仓库里有未完成的${A.busy}，先在电脑上处理完`,p.error)),B.push(z("last","上次同步",W&&W.lastSyncAt?`${Ee(Date.parse(W.lastSyncAt))}${W.lastSyncCommit?` · ${W.lastSyncCommit}`:""}`:"还没同步过")),o.changesSinceSync>0&&B.push(z("since","同步后的新提交",`${o.changesSinceSync} 个（已写进项目经理下一轮简报）`,p.warn))):B.push(e(re,{key:"norepo",tone:"warn",message:"项目目录还不是 git 仓库。初始化会写一个 .gitignore（data/ 等不进仓库）并做第一次本地提交；初始化后可以在这里填远程仓库地址。"})),o.identity||B.push(e(re,{key:"id",tone:"warn",message:"提交需要 git 身份：点右上角“设置” → git，填名字和邮箱。"})),P&&M&&B.push(e("div",{key:"result",className:"wb-sync-result","data-workbench-sync-result":P.status},e(re,{tone:M.tone,message:`${M.text}${P.at?`（${Ee(Date.parse(P.at))}${P.trigger==="auto"?" · 自动":""}）`:""}：${P.message}`}),P.findings&&P.findings.length>0?e("ul",{className:"wb-sync-list"},...P.findings.slice(0,20).map((D,E)=>e("li",{key:E},D))):null,P.files&&P.files.length>0?e("ul",{className:"wb-sync-list"},...P.files.slice(0,20).map((D,E)=>e("li",{key:E},D))):null));const U=w&&w.auto==="daily"&&O.auto!=="daily",C=w&&(w.auto!==O.auto||w.time!==O.time);return e("div",{"data-workbench-sync":t.id,className:"wb-sync",style:{"--c":n}},e("div",{className:"wb-sync-actions"},A.repo?e(x,{primary:!0,disabled:!!l||o.running||!!A.busy,onClick:()=>{N(zn,"sync")},attrs:{"data-workbench-sync-run":""},title:"提交 → 扫描密钥和大文件 → 拉取远程 → 推送"},l==="sync"||o.running?"同步中…":"同步到仓库"):e(x,{primary:!0,disabled:!!l||!o.identity,onClick:()=>{N(En,"init")},attrs:{"data-workbench-sync-init":""}},l==="init"?"初始化中…":"初始化仓库"),e(x,{onClick:()=>{y()},disabled:!!l},"刷新")),...B,A.repo?e("div",{className:"wb-sync-auto"},e("span",{className:"k"},"自动同步"),e("select",{value:w?w.auto:"off",onChange:D=>{g(E=>({...E,auto:D.target.value})),u(void 0)},"aria-label":"自动同步","data-workbench-sync-auto":""},e("option",{value:"off"},"关闭"),e("option",{value:"daily"},"每天")),w&&w.auto==="daily"?e("input",{type:"time",value:w.time,onChange:D=>g(E=>({...E,time:D.target.value})),"aria-label":"每天同步时间"}):null,e(x,{onClick:()=>{S()},disabled:!C||U&&A.origin&&!h},"保存")):null,U&&A.origin?e("label",{className:"wb-sync-agree"},e("input",{type:"checkbox",checked:h,onChange:D=>f(D.target.checked)}),`我知道每天会自动提交并推送到 ${A.origin}（推送是对外操作；有密钥、大文件或冲突时会停下，不会硬推）`):null,c?e(re,{tone:c.tone,message:c.text}):null,e("div",{className:"wb-proj-dim wb-sync-note"},"同步会提交项目里 .gitignore 允许的全部改动（代码和 .workbench/ 项目记忆），提交前扫描密钥和超过 50MB 的文件，有问题就停下；然后拉取远程的新提交、推送。冲突不自动解决。data/ 不进仓库，换电脑时用 U 盘拷。"))}function To(){const[t,n]=$(void 0),[o,r]=$(void 0),[s,i]=$({host:"github.com",username:"",token:""}),[l,d]=$(void 0),[b,m]=$(!1);J(()=>{let c=!0;return F(Be).then(u=>{c&&n({name:u.gitName||"",email:u.gitEmail||"",saved:u.gitName||""})},()=>{}),F(On).then(u=>{c&&r(u.hosts)},()=>{c&&r([])}),()=>{c=!1}},[]);const w=async(c,u)=>{m(!0),d(void 0);try{await c(),d({tone:"ok",text:u})}catch(v){d({tone:"err",text:v instanceof Error?v.message:String(v)})}m(!1)},g=()=>w(async()=>{const c=await F(Be,{method:"POST",body:JSON.stringify({gitName:t.name,gitEmail:t.email})});n({name:c.gitName,email:c.gitEmail,saved:c.gitName})},"git 身份已保存"),h=()=>w(async()=>{const c=await F(Oa,{method:"POST",body:JSON.stringify(s)});r(c.hosts),i(u=>({...u,token:""}))},"访问令牌已保存"),f=c=>w(async()=>{const u=await F(Oa,{method:"POST",body:JSON.stringify({host:c,remove:!0})});r(u.hosts)},`已删除 ${c} 的令牌`);return e("div",{className:"wb-display-notice wb-git-setting","data-workbench-git-setting":""},e("div",{className:"row"},e("span",null,"名字"),e("input",{value:t?t.name:"",disabled:!t||b,placeholder:"提交显示的名字",onChange:c=>n(u=>({...u,name:c.target.value})),"aria-label":"git 名字"})),e("div",{className:"row"},e("span",null,"邮箱"),e("input",{value:t?t.email:"",disabled:!t||b,placeholder:"name@example.com",onChange:c=>n(u=>({...u,email:c.target.value})),"aria-label":"git 邮箱"}),e(x,{onClick:()=>{g()},disabled:!t||b||t.name.trim()===""||t.email.trim()===""},"保存")),e("div",{className:"hint"},"“同步到仓库”的提交用这个身份；只存在本机工作台的 ledger/settings.json。"),e("div",{className:"sub"},"推送凭据（HTTPS 访问令牌）"),...(o||[]).map(c=>e("div",{key:c.host,className:"row host"},e("span",null,`${c.host} · ${c.username}`),e(x,{onClick:()=>{f(c.host)},disabled:b},"删除"))),o&&o.length===0?e("div",{className:"hint"},"还没有保存令牌：公开仓库或在电脑上自己 push 的话可以不填。"):null,e("div",{className:"row"},e("span",null,"主机"),e("input",{value:s.host,disabled:b,onChange:c=>i(u=>({...u,host:c.target.value})),"aria-label":"git 主机"})),e("div",{className:"row"},e("span",null,"用户名"),e("input",{value:s.username,disabled:b,onChange:c=>i(u=>({...u,username:c.target.value})),"aria-label":"git 用户名"})),e("div",{className:"row"},e("span",null,"令牌"),e("input",{type:"password",value:s.token,disabled:b,autoComplete:"off",onChange:c=>i(u=>({...u,token:c.target.value})),"aria-label":"访问令牌"}),e(x,{onClick:()=>{h()},disabled:b||s.host.trim()===""||s.username.trim()===""||s.token.trim()===""},"保存")),e("div",{className:"hint"},"令牌存在 dsh 主目录（Docker 数据卷）里，不在工作台文件夹，也不进任何仓库；页面不会再显示它。用 SSH 的话要在 compose.yaml 里把 ~/.ssh 只读挂进容器。"),l?e("div",{className:l.tone==="ok"?"msg ok":"msg err"},l.text):null)}function Eo({projects:t,faces:n}){const o=ye(Ue.subscribe,Ue.get);if(J(()=>{if(o===null)return;const d=b=>{b.key==="Escape"&&Ue.set(null)};return document.addEventListener("keydown",d),()=>document.removeEventListener("keydown",d)},[o]),o===null)return null;const r=()=>Ue.set(null),s=t.findIndex(d=>d.id===o.projectId),i=(ra.get(o.projectId)||[]).find(d=>d.id===o.roleId);if(i===void 0)return null;const l=s===-1?p.accent:ie(t[s],s);return e("div",{className:"wb-filemodal","data-workbench-role-card-modal":i.id,onClick:d=>{d.target===d.currentTarget&&r()}},e("div",{className:"wb-filemodal-card wb-glass",role:"dialog","aria-label":`岗位 ${i.name}`,style:{"--hc":l,"--c":l}},e(dt,{role:i,sessionId:o.sessionId,faces:n,onClose:r})))}function dt({role:t,sessionId:n,faces:o,onClose:r}){const s=n?t.sessions[n]:void 0,i=t.steps||[],l=i.filter(g=>!g.done),d=i.length-l.length,b=t.assigned||[],m=(t.fields||[]).filter(g=>["进行中","下一步","阻塞","卡点","汇报"].includes(g.label)),w=()=>{r(),setTimeout(()=>{Br(null,t.name)},0)};return e("div",{className:"wb-rolecard","data-workbench-role-card":t.id},e("div",{className:"wb-rolecard-head"},t.code?e("span",{className:"code"},t.code):null,e("b",null,t.name),e("span",{className:"id mono"},`@${t.name} · id ${t.id}`),t.pending?e("span",{className:"tag"},"待细化"):null,e("span",{className:"sp"}),e(x,{onClick:r},"关闭")),e("div",{className:"wb-rolecard-body"},e("section",null,e("h4",null,"职责"),e("p",null,t.duty||"（还没写职责）"),t.triggers?e("p",{className:"dim"},`触发词：${t.triggers}`):null),e("section",null,e("h4",null,`负责的项目待办 · ${b.length}`),b.length===0?e("p",{className:"dim"},"项目 §四 里还没有写 @"+t.name+" 的待办"):e("ul",null,...b.map((g,h)=>e("li",{key:h},...Ut(g.text),g.partners.length>0?e("span",{className:"dim"},`（共同负责：${g.partners.join("、")}）`):null)))),e("section",null,e("h4",null,`岗位自己的步骤 · ${l.length}${d>0?`（已完成 ${d}）`:""}`),l.length===0?e("p",{className:"dim"},"没有未完成的步骤"):e("ul",null,...l.map((g,h)=>e("li",{key:h},Io(g.text))))),m.length===0?null:e("section",null,e("h4",null,"最新交接"),...m.map((g,h)=>e("p",{key:h,className:(g.label==="阻塞"||g.label==="卡点")&&!/^(无|暂无|没有)([。；;，,（(：:\s]|$)/.test(g.text)?"blk":void 0},e("span",{className:"lb"},g.label),g.text))),e("section",{className:"usage"},e("h4",null,"使用方式"),e("ul",null,e("li",null,"点名：在对话框输入 ",e("code",null,`@${t.name}`)," 再写任务（或点下面的按钮），项目经理会把原话直接交给它。"),e("li",null,"不点名：直接说事，项目经理按职责和触发词自动分派。"),e("li",null,`dsh 自带 @ 菜单里“子智能体”下的“岗位·${t.name}”也算点名，但它会把${t.name}那段对话的内容快照一起塞给项目经理（多耗 token），一般用 @${t.name} 就够了。`),e("li",null,"不归它的任务：它会转交给真正该做的岗位，或拒绝并说明原因，由你决定。"),e("li",null,"调整职责、触发词、分工：直接在对话里跟项目经理说。")))),e("div",{className:"wb-rolecard-foot"},e(x,{primary:!0,onClick:w,attrs:{"data-workbench-role-mention":t.id}},`@${t.name} 写任务`),s?e(x,{onClick:()=>{r(),o.nav.open(s)},title:"在主区打开这个岗位的子会话，看它做了什么"},"查看它的子会话"):null))}function Io(t){const n=t.search(/（\s*←/);return n===-1?t:[t.slice(0,n),e("span",{key:"t",className:"dim"},t.slice(n))]}function Oo({projects:t,faces:n}){const o=ye(Me.subscribe,Me.get);if(J(()=>{if(o===null)return;const w=g=>{g.key==="Escape"&&Me.set(null)};return document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)},[o]),o===null)return null;const r=()=>Me.set(null),s=ia.get(o.sessionId),i=t.findIndex(w=>w.id===s),l=i===-1?void 0:t[i],d=l===void 0?void 0:Qn(l,o.path),b=l===void 0?void 0:Vn(l.id,o.path);if(b!==void 0)return e("div",{className:"wb-filemodal","data-workbench-role-card-modal":b.id,onClick:w=>{w.target===w.currentTarget&&r()}},e("div",{className:"wb-filemodal-card wb-glass",role:"dialog","aria-label":`岗位 ${b.name}`,style:{"--hc":ie(l,i),"--c":ie(l,i)}},e(dt,{role:b,sessionId:o.sessionId,faces:n,onClose:r})));const m=()=>{r(),n.nav.open(o.sessionId),La(o.reopen)};return e("div",{className:"wb-filemodal","data-workbench-chat-file":o.path,onClick:w=>{w.target===w.currentTarget&&r()}},e("div",{className:"wb-filemodal-card wb-glass",role:"dialog","aria-label":`预览 ${o.path}`,style:l?{"--hc":ie(l,i),"--c":ie(l,i)}:void 0},d!==void 0?e($a,{key:d,project:l,file:d,accent:ie(l,i),onClose:r}):e("div",{className:"wb-filemodal-miss"},e("b",{className:"mono"},o.path),e("span",null,s==="hub"?"全局会话的文件不在项目目录里，工作台预览不了，可以切到会话页用 dsh 自带的预览打开。":"这个文件不在工作台项目目录里，工作台预览不了，可以切到会话页用 dsh 自带的预览打开。"),e("span",{style:{display:"flex",gap:a(.5)}},e(x,{onClick:m,attrs:{"data-workbench-chat-file-main":""},title:"切到这个会话的 dsh 页面，在右侧边栏打开这个文件"},"在主区打开"),e(x,{onClick:r},"关闭")))))}const ct="dsh-workbench.guide",ua={target:'[data-workbench-nav="home"]',until:"[data-workbench-home]",title:"先回到首页",text:"点左上角的“工作台”回到首页。"},Ke={home:{name:"首页引导",page:"home",steps:[{title:"欢迎使用工作台",text:`这里把你的所有项目放在一起：每个项目有一个 AI“项目经理”专门负责，右边的“全局会话”帮你统筹全部。
跟着看几个地方，大约一分钟，随时可以点“跳过”；以后点顶栏的“引导”还能再看。`},{target:"[data-workbench-setup]",optional:!0,title:"第一步：补齐基础文件",text:`第一次用，先点这里的“写入默认模板”，给工作台补上共同规则和常用技能。
只补缺的文件，不会覆盖你已有的内容。`},{target:"[data-workbench-new-open], [data-workbench-import-open]",all:!0,title:"把项目放进来",text:`“新建项目”：从零开始一个新项目。
“导入项目”：把电脑上已有的老项目（代码仓库或普通文件夹）复制进来，原来的文件夹不会被改动。
具体怎么做，点顶栏“引导”选“新建一个项目”或“导入（迁移）老项目”，会一步步带你做完。`},{target:"[data-workbench-project]",fallback:"[data-workbench-projects]",title:"项目卡片",text:`每张卡片是一个项目：在做什么、下一步、待办完成了多少。
点卡片就进入项目页，在那里和它的项目经理对话。卡片右上角的开关可以把暂时不做的项目收起来。`},{target:"[data-workbench-hero]",title:"一眼看全局",text:`这里一句话告诉你整体情况。
哪个项目卡住了、等你做决定，会列在“等你拍板”里，点一下就跳到那个项目。`},{target:'[data-workbench-hub-dock="open"]',fallback:"[data-workbench-hub-toggle]",title:"全局会话：你的总助理",text:`在这里直接说话，比如：
· “现在各项目怎么样？”
· “派给 S02：出本周周报”——马上让那个项目去做，做完会回来汇报；
· “告诉 S03：素材到了”——不打扰它，等它下次干活时带上。`},{target:"[data-workbench-progress]",optional:!0,title:"最近动态",text:`项目的进度一有变化，插件就自动记一笔，不花 token。
想知道最近发生了什么，看这里就行。`},{target:"[data-workbench-system] > .wb-glass",title:"体检、备份、事故复盘",text:`体检每周日自动做一次，备份每天自动做一次。平时看看这里有没有黄色或红色的提醒。
AI 犯了大错，可以在“事故复盘”里记下来，以后避免再犯。`},{target:"[data-workbench-display]",title:"设置",text:"填 git 的名字和邮箱（把项目同步到仓库时要用），也可以换界面风格、调字号、改每天的通知上限。"},{target:"[data-workbench-guide]",title:"首页就这些",text:`点这个“引导”可以重看，也可以选“新建一个项目”“导入（迁移）老项目”“给项目分岗位”“让全局会话派活”，跟着一步步做。
现在可以点一张项目卡片进去，项目页会接着带你看。`}]},project:{name:"项目页引导",page:"project",steps:[{target:"[data-workbench-page] [data-workbench-hero]",title:"这是项目页",text:`上面是项目的名字、编号和进度。
顶栏的页签可以切到别的项目，点最左边的“工作台”回到首页。`},{target:'[data-workbench-page] [data-workbench-panel="chat"]',title:"和项目经理对话",text:`右边就是这个项目的 AI 项目经理，直接告诉它要做什么。
它每次开场都会自己读项目的交接和待办，不用你重新讲背景。`},{target:"[data-workbench-page] [data-workbench-new-session], [data-workbench-page] [data-workbench-new-session-primary], [data-workbench-page] [data-workbench-session-select]",all:!0,title:"开新会话、切换会话",text:`“＋”开一个新会话（换个话题，或者旧会话太长时用）；下拉框切回以前的会话。
换了会话也不会忘事，项目进度都写在项目信息里。`},{target:"[data-workbench-page] [data-workbench-roles]",optional:!0,title:"岗位：给项目分工",text:`项目大了可以分岗位，比如“文案”“数据”。点“添加岗位”写个名字和大致职责，项目经理会补全。
以后在消息里写 @岗位名，就直接交给那个岗位去做。`},{target:"[data-workbench-page] [data-workbench-tab]",all:!0,title:"左边的页签",text:`概览：项目做到哪、下一步、卡在哪。
待办：要做的事，可以直接勾选、添加。
文档、面板、文件：项目的资料。
同步：一键把项目存到 git 仓库。`},{target:"[data-workbench-page] [data-workbench-left]",title:"项目的“记忆”",text:`AI 记不住聊天记录，它靠这份项目信息接着干活。
重要的决定、下一步做什么，让它写进来；写得不对，可以点“编辑”自己改。`},{title:"可以开始了",text:`在右边和项目经理说第一句话试试，比如“介绍一下这个项目现在的情况”。
想再看引导、或者学怎么分岗位，点顶栏的“引导”。`}]},create:{name:"新建一个项目",steps:[ua,{target:"[data-workbench-new-open]",until:"[data-workbench-new-project]",title:"点“新建项目”",text:"点亮的这个按钮，点一下。"},{target:'[data-workbench-row="new-name"]',title:"名称",text:`填项目的名字，比如“销售周报”“公众号运营”。
下面的 id 会跟着自动生成。`},{target:'[data-workbench-row="new-id"]',title:"id",text:`项目的英文代号，只能用小写字母、数字和“-”，创建后不能改。
一般用自动生成的就行；名字是中文时生成不了，自己写一个，比如 sales-weekly。`},{target:'[data-workbench-row="new-code"], [data-workbench-row="new-summary"]',all:!0,title:"编号和职责（可选）",text:`编号如 S07，显示在卡片角上，方便称呼（“派给 S07”）。
职责用一句话说清这个项目管什么，AI 每次开场都会读到。`},{target:'[data-workbench-row="new-color"]',title:"颜色",text:"选一个好认的颜色，卡片和页签会用它。"},{target:"[data-workbench-new-submit]",until:"[data-workbench-page]",title:"点“创建”",text:"插件会建好项目目录和记忆文件，然后直接带你进项目页。"},{target:"[data-workbench-fill]",until:"[data-workbench-fill-result], [data-workbench-fill-draft]",title:"让项目经理补全",text:`点这个按钮，项目经理会按名称和职责起草背景、场景、待办和铁律。
它先写成草稿给你看，不会直接改项目。`},{target:'[data-workbench-page] [data-workbench-panel="chat"]',title:"跟项目经理说清楚",text:"右边能看到它在起草。它会列出拿不准的问题，在这里回答；想改哪里也直接说，它会改草稿。"},{target:"[data-workbench-fill-draft]",fallback:"[data-workbench-page] [data-workbench-left]",title:"看草稿，点采纳",text:`草稿写好后出现在左边“概览”最上面。看过没问题点“采纳，写进项目”，插件把它写进项目信息、定位卡和各自宪法。
以后每次开场，项目经理都记得这些。新项目就建好了。`}]},import:{name:"导入（迁移）老项目",steps:[ua,{target:"[data-workbench-import-open]",until:"[data-workbench-import]",title:"点“导入项目”",text:`点亮的这个按钮，点一下。
老项目原来的文件夹不会被改动，插件会复制一份到工作台里。`},{target:'[data-workbench-row="import-mode"]',title:"老项目在哪",text:`在这台电脑上：选“本地文件夹”。
在 GitHub 等网上仓库里：选“git 地址”，把仓库地址贴进来，再点“下一步”。`},{target:'[data-workbench-import="source"] [data-workbench-import-list], [data-workbench-import="source"] [data-workbench-import-roots], [data-workbench-row="import-url"]',all:!0,until:'[data-workbench-import="review"]',title:"找到老项目，点“选择”",text:`上面的按钮切换位置，点文件夹名进去，“上一级”返回；找到老项目，在它那一行点“选择”（或者进到里面点“选这个文件夹”）。
标着 git 的是代码仓库；标着“已有工作台记忆”的是在别的电脑用过工作台的项目，会直接接上。`},{target:'[data-workbench-panel="import-project"]',title:"看一眼检查结果",text:`插件把老项目检查了一遍，不花 token：是什么类型（代码仓库 / 普通文件夹）、多少文件、有没有要注意的。
有黄字提示的先读一下，比如老仓库还有没提交的改动。`},{target:'[data-workbench-row="import-name"], [data-workbench-row="import-id"], [data-workbench-row="import-code"]',all:!0,optional:!0,title:"名称、id、编号",text:"名称和 id 已经按文件夹名填好，可以改成好认的名字。id 只能用小写字母、数字和“-”，导入后不能改。编号可选，如 S07。"},{target:'[data-workbench-row="import-reference"]',optional:!0,title:"要不要复制（一般不勾）",text:`默认会把老项目复制一份进工作台，AI 在复制品上干活。
如果只想让 AI 参考老文件夹、不想复制，勾“只建索引”。`},{target:"[data-workbench-import-start]",until:'[data-workbench-import="done"]',title:"点“导入”",text:`在别的电脑用过工作台的项目，这里是“接上”。
导入只做复制和统计，不花 token。`},{target:'[data-workbench-panel="import-project"]',until:"[data-workbench-page]",title:"让项目经理“入职”",text:`代码仓库或只建索引的：点“浅扫入职”（快、省，一般选它）或“完整入职”（更细）。项目经理会把项目读一遍，写好交接、定位卡和岗位建议。
普通文件夹：点“进入项目”，到“数据”页签确认哪些文件要复制，复制完再入职。
直接接上的项目：点“进入项目”就行。`},{target:'[data-workbench-page] [data-workbench-panel="chat"]',title:"等它读完",text:`入职时项目经理在右边干活，等它说完就好。
它建议的岗位会出现在对话框上方，勾选后点“采纳”。普通文件夹的项目，左边多一个“数据”页签，在那里确认复制计划。`},{target:"[data-workbench-page] [data-workbench-left]",title:"老项目迁移好了",text:`左边“概览”就是它整理出的项目现状，不对就让它改。
以后就在这里和项目经理对话；要换电脑，先在“同步”页签把项目同步到仓库。`}]},roles:{name:"给项目分岗位",steps:[{target:"[data-workbench-project]",until:"[data-workbench-page]",title:"先进一个项目",text:"点一张项目卡片，进入要分岗位的项目。"},{target:"[data-workbench-page] [data-workbench-role-add]",until:"[data-workbench-role-form]",title:"点“添加岗位”",text:"岗位就是项目里的分工，比如“文案”“数据分析”“推广”。点亮的按钮点一下。"},{target:"[data-workbench-role-form]",title:"写名称和大致职责",text:`名称写短一点，比如“推广”；职责一句话，比如“把新文章推到社交平台并跟踪数据”。
勾上“马上让项目经理细化”，它会按项目背景把职责和规矩补全。填好点“添加”。`},{target:"[data-workbench-page] [data-workbench-roles]",title:"以后怎么用岗位",text:`在消息里写 @岗位名 加上任务，比如“@推广 把这周的文章发出去”，项目经理就直接交给它，做完汇总给你。
点岗位可以看它的职责和进展。`},{target:'[data-workbench-page] [data-workbench-panel="chat"]',title:"也可以让项目经理决定",text:"不确定交给谁，就直接跟项目经理说事情，它会自己判断交给哪个岗位。"}]},dispatch:{name:"让全局会话派活",steps:[ua,{target:'[data-workbench-hub-dock="open"]',fallback:"[data-workbench-hub-toggle]",until:'[data-workbench-hub-dock="open"]',title:"打开全局会话",text:"全局会话在首页右边。看不到的话，点顶栏亮着的“显示全局会话”。"},{target:'[data-workbench-hub-dock="open"] [data-composer-card]',fallback:'[data-workbench-hub-dock="open"]',title:"派单：马上让项目去做",text:`在这里输入，比如：
“派给 S02：出本周周报，周五前给我”
全局会话会马上叫醒 S02 的项目经理去做，做完它会回来向你汇报。`},{target:'[data-workbench-hub-dock="open"] [data-composer-card]',fallback:'[data-workbench-hub-dock="open"]',title:"通知：不打扰，下次带上",text:`只是告诉一声，比如：
“告诉 S03：素材已经放进共享盘了”
不会打断它，等它下次干活时自动带上。说不清是派单还是通知时，全局会话会先问你。`},{target:"[data-workbench-hero]",title:"结果在哪看",text:`项目做完会回报给全局会话；卡住需要你决定的，会出现在“等你拍板”。
同一件事来回最多 3 条，防止项目之间来回打转。`}]}},Ro=["create","import","roles","dispatch"];function bt(t){const n=t.getBoundingClientRect();return n.width>0&&n.height>0&&getComputedStyle(t).visibility!=="hidden"}function wt(t,n){for(const o of[t.target,t.fallback]){if(!o||n===null)continue;const r=[...n.querySelectorAll(o)].filter(bt);if(r.length>0)return t.all?r:[r[0]]}return[]}const oe=(()=>{let t={tour:null,steps:[],step:0},n="home";const o=new Set,r=()=>{for(const d of o)d()},s=()=>{try{return JSON.parse(localStorage.getItem(ct)||"{}")||{}}catch{return{}}},i=d=>{try{localStorage.setItem(ct,JSON.stringify({...s(),...d}))}catch{}},l=()=>document.querySelector('[data-dsh-plugin="workbench"] .wb');return{get:()=>t,subscribe:d=>(o.add(d),()=>{o.delete(d)}),seen:s,get page(){return n},set page(d){n=d},start:d=>{const b=Ke[d],m=l(),w=b.page===void 0?b.steps:b.steps.filter(g=>!g.optional||wt(g,m).length>0);t={tour:d,steps:w,step:0},r()},go:d=>{if(!(t.tour===null||d===t.step)){if(d>=t.steps.length){oe.finish(!1);return}t={...t,step:d},r()}},finish:d=>{const b=t.tour===null?void 0:Ke[t.tour];b!==void 0&&b.page!==void 0&&i(d?{home:!0,project:!0}:{[b.page]:!0}),t={tour:null,steps:[],step:0},r()}}})();me.push(`
.wb .wb-guide { position: absolute; inset: 0; z-index: 60; pointer-events: none; }
.wb .wb-guide-dim { position: absolute; inset: 0; background: rgba(2, 5, 12, 0.62); }
.wb .wb-guide-dim.wait { background: rgba(2, 5, 12, 0.35); }
.wb .wb-guide-spot {
  position: absolute; border-radius: var(--wb-radius-s); box-shadow: 0 0 0 200vmax rgba(2, 5, 12, 0.62), 0 0 ${a(1.2)} ${a(.1)} var(--wb-accent);
  outline: 2px solid var(--wb-accent); outline-offset: 0; transition: left .25s, top .25s, width .25s, height .25s;
  animation: wb-guide-pulse 1.6s ease-in-out infinite;
}
@keyframes wb-guide-pulse { 50% { outline-color: color-mix(in srgb, var(--wb-accent) 45%, transparent); } }
.wb .wb-guide-card {
  position: absolute; pointer-events: auto; box-sizing: border-box; display: flex; flex-direction: column; gap: ${a(.6)};
  padding: ${a(1)} ${a(1.1)} ${a(.9)}; border-radius: var(--wb-radius-s); background: var(--wb-solid); color: var(--wb-text);
  border: 1px solid color-mix(in srgb, var(--wb-accent) 55%, var(--wb-line)); box-shadow: 0 ${a(1)} ${a(3)} rgba(0, 0, 0, 0.6);
  transition: left .25s, top .25s;
}
.wb .wb-guide-card .count { font-size: ${a(.75)}; color: var(--wb-accent); letter-spacing: 0.04em; }
.wb .wb-guide-card h3 { margin: 0; font-size: ${a(1.1)}; font-weight: 680; line-height: 1.35; }
.wb .wb-guide-card p { margin: 0; font-size: ${a(.9)}; line-height: 1.7; color: var(--wb-text); white-space: pre-line; }
.wb .wb-guide-card .wait { display: flex; align-items: center; gap: ${a(.35)}; font-size: ${a(.8)}; color: var(--wb-accent); }
.wb .wb-guide-card .wait i { width: ${a(.5)}; height: ${a(.5)}; border-radius: 50%; background: var(--wb-accent); animation: wb-guide-pulse 1.2s ease-in-out infinite; }
.wb .wb-guide-dots { display: flex; gap: ${a(.3)}; flex-wrap: wrap; }
.wb .wb-guide-dots i { width: ${a(.45)}; height: ${a(.45)}; border-radius: 50%; background: var(--wb-line-2); }
.wb .wb-guide-dots i.on { background: var(--wb-accent); box-shadow: 0 0 ${a(.4)} var(--wb-accent); }
.wb .wb-guide-actions { display: flex; align-items: center; gap: ${a(.45)}; margin-top: ${a(.2)}; }
.wb .wb-guide-actions .skip { margin-right: auto; background: none; border: none; padding: 0; font: inherit; font-size: ${a(.8)}; color: var(--wb-muted); cursor: pointer; }
.wb .wb-guide-actions .skip:hover { color: var(--wb-text); text-decoration: underline; }
.wb .wb-guide-menu { position: relative; display: inline-flex; }
.wb .wb-guide-pop {
  position: absolute; right: 0; top: calc(100% + ${a(.4)}); z-index: 70; min-width: ${a(15)}; display: flex; flex-direction: column; gap: ${a(.15)};
  padding: ${a(.45)}; border-radius: var(--wb-radius-s); background: var(--wb-solid); border: 1px solid var(--wb-line-2); box-shadow: 0 ${a(.8)} ${a(2.4)} rgba(0, 0, 0, 0.55);
}
.wb .wb-guide-pop .h { padding: ${a(.3)} ${a(.55)} ${a(.15)}; font-size: ${a(.72)}; color: var(--wb-faint); }
.wb .wb-guide-pop button {
  display: flex; flex-direction: column; align-items: flex-start; gap: ${a(.1)}; width: 100%; padding: ${a(.45)} ${a(.55)}; border: none; border-radius: ${a(.4)};
  background: none; color: var(--wb-text); font: inherit; font-size: ${a(.86)}; text-align: left; cursor: pointer;
}
.wb .wb-guide-pop button:hover, .wb .wb-guide-pop button:focus-visible { background: var(--wb-hover); outline: none; }
.wb .wb-guide-pop button small { font-size: ${a(.74)}; color: var(--wb-muted); }
`);function Mo(t,n){for(let o=t.parentElement;o!==null&&o!==n;o=o.parentElement){const r=getComputedStyle(o);if(!/(auto|scroll)/.test(r.overflowY)||o.scrollHeight<=o.clientHeight)continue;const s=o.getBoundingClientRect(),i=t.getBoundingClientRect();if(i.top>=s.top&&i.bottom<=s.bottom)continue;const l=Math.max(16,(s.height-i.height)/2);o.scrollTo({top:Math.max(0,o.scrollTop+i.top-s.top-l),behavior:"smooth"})}}function Do({page:t,ready:n}){const o=ye(oe.subscribe,oe.get),r=Z.useRef(null),s=Z.useRef(null),[i,l]=$(null),[d,b]=$({w:0,h:0,card:200});oe.page=t;const m=o.tour===null?void 0:Ke[o.tour];J(()=>{if(!n||o.tour!==null||oe.seen()[t])return;const R=setTimeout(()=>{oe.get().tour===null&&!oe.seen()[t]&&oe.start(t)},800);return()=>clearTimeout(R)},[t,n,o.tour]),J(()=>{m!==void 0&&m.page!==void 0&&m.page!==t&&oe.finish(!1)},[t]);const w=o.tour===null?void 0:o.steps[o.step];if(J(()=>{if(w===void 0)return;let R=!1;const y=Date.now(),N=()=>{const k=r.current;if(k===null)return;const z=k.parentElement;if(w.until&&z!==null&&[...z.querySelectorAll(w.until)].some(bt)){oe.go(o.step+1);return}const A=k.getBoundingClientRect(),W=wt(w,z);if(w.optional&&W.length===0&&Date.now()-y>1e3){oe.go(o.step+1);return}!R&&W.length>0&&(R=!0,Mo(W[0],z));let O=null;if(W.length>0){const M=W.map(E=>E.getBoundingClientRect()),B=Math.max(A.left,Math.min(...M.map(E=>E.left))),U=Math.max(A.top,Math.min(...M.map(E=>E.top))),C=Math.min(A.right,Math.max(...M.map(E=>E.right))),D=Math.min(A.bottom,Math.max(...M.map(E=>E.bottom)));C>B&&D>U&&(O={x:B-A.left,y:U-A.top,w:C-B,h:D-U})}l(M=>M===null&&O===null||M!==null&&O!==null&&M.x===O.x&&M.y===O.y&&M.w===O.w&&M.h===O.h?M:O);const P=s.current===null?200:s.current.offsetHeight;b(M=>M.w===A.width&&M.h===A.height&&M.card===P?M:{w:A.width,h:A.height,card:P})};N();const S=setInterval(N,200);return()=>clearInterval(S)},[o.tour,o.step]),w===void 0)return e("div",{ref:r,className:"wb-guide","aria-hidden":!0});const g=o.step===o.steps.length-1,h=!!w.until,f=6,c=14,u=12,v=Math.max(220,Math.min(380,d.w-u*2)),I=d.card;let T;if(i===null)T={left:(d.w-v)/2,top:Math.max(u,(d.h-I)/2)};else{const R=N=>Math.max(u,Math.min(d.w-v-u,N)),y=N=>Math.max(u,Math.min(d.h-I-u,N));i.y+i.h+f+c+I<=d.h-u?T={left:R(i.x),top:i.y+i.h+f+c}:i.y-f-c-I>=u?T={left:R(i.x),top:i.y-f-c-I}:i.x+i.w+f+c+v<=d.w-u?T={left:i.x+i.w+f+c,top:y(i.y)}:i.x-f-c-v>=u?T={left:i.x-f-c-v,top:y(i.y)}:T={left:R(i.x+i.w-v),top:y(i.y+i.h-I-u)}}return e("div",{ref:r,className:"wb-guide","data-workbench-guide-layer":o.tour,"data-workbench-guide-step":String(o.step)},i===null?e("div",{className:`wb-guide-dim${h?" wait":""}`}):e("div",{className:"wb-guide-spot",style:{left:i.x-f,top:i.y-f,width:i.w+f*2,height:i.h+f*2}}),e("div",{ref:s,className:"wb-guide-card",role:"dialog","aria-label":`引导：${w.title}`,style:{left:T.left,top:T.top,width:v}},e("span",{className:"count"},`${m.name} · ${o.step+1} / ${o.steps.length}`),e("h3",null,w.title),e("p",null,w.text),h?e("span",{className:"wait"},e("i"),"照着做完，引导会自动往下走"):null,e("div",{className:"wb-guide-actions"},g?e("span",{className:"skip"}):e("button",{type:"button",className:"skip",onClick:()=>oe.finish(!0),"data-workbench-guide-skip":"",title:m.page===void 0?"结束这个引导":"关掉引导，首页和项目页都不再自动出现；点顶栏“引导”还能再看"},m.page===void 0?"结束引导":"跳过引导"),e("span",{className:"wb-guide-dots","aria-hidden":!0},...o.steps.map((R,y)=>e("i",{key:y,className:y===o.step?"on":""}))),o.step>0?e(x,{onClick:()=>oe.go(o.step-1),attrs:{"data-workbench-guide-prev":""}},"上一步"):null,e(x,{primary:!h,onClick:()=>g?oe.finish(!1):oe.go(o.step+1),attrs:{"data-workbench-guide-next":""},title:h?"已经做过这一步，或者想先往下看":void 0},g?"完成":h?"跳过这步":"下一步"))))}function Ao(){const[t,n]=$(!1),o=Z.useRef(null);J(()=>{if(!t)return;const i=d=>{o.current!==null&&!o.current.contains(d.target)&&n(!1)},l=d=>{d.key==="Escape"&&n(!1)};return document.addEventListener("pointerdown",i,!0),document.addEventListener("keydown",l),()=>{document.removeEventListener("pointerdown",i,!0),document.removeEventListener("keydown",l)}},[t]);const r=i=>{n(!1),oe.start(i)},s={create:"从零开始一个项目，填表、创建、交代背景",import:"把电脑上或 git 上的老项目搬进来，再让 AI 入职",roles:"给项目加“文案”“数据”这类分工，用 @ 交派",dispatch:"在全局会话里派单或通知，让项目去做事"};return e("span",{ref:o,className:"wb-guide-menu"},e(x,{onClick:()=>n(!t),title:"一步步带你用：这个页面有什么，以及新建、导入、分岗位、派活怎么做",attrs:{"data-workbench-guide":"","aria-expanded":t,"aria-haspopup":"menu"}},e(j,{name:"info",size:"1em"}),"引导"),t?e("div",{className:"wb-guide-pop",role:"menu","data-workbench-guide-menu":""},e("span",{className:"h"},"这个页面"),e("button",{type:"button",role:"menuitem",onClick:()=>r(oe.page),"data-workbench-guide-start":oe.page},Ke[oe.page].name,e("small",null,oe.page==="home"?"首页上每块是什么、怎么用":"项目页上每块是什么、怎么用")),e("span",{className:"h"},"跟着做"),...Ro.map(i=>e("button",{key:i,type:"button",role:"menuitem",onClick:()=>r(i),"data-workbench-guide-start":i},Ke[i].name,e("small",null,s[i])))):null)}function Po(){const{theme:t,zoom:n}=Te(),[o,r]=$(!1),s=Z.useRef(null);return J(()=>{if(!o)return;const i=d=>{s.current!==null&&!s.current.contains(d.target)&&r(!1)},l=d=>{d.key==="Escape"&&r(!1)};return document.addEventListener("pointerdown",i,!0),document.addEventListener("keydown",l),()=>{document.removeEventListener("pointerdown",i,!0),document.removeEventListener("keydown",l)}},[o]),e("span",{ref:s,className:"wb-display","data-workbench-display":""},e("button",{type:"button",className:`wb-btn wb-display-btn${o?" on":""}`,"aria-expanded":o,"aria-haspopup":"dialog",title:`设置：界面风格与字号（当前${oa.find(i=>i.id===t)?.name??""} · ${n}%）`,onClick:()=>r(!o)},e(j,{name:"sliders",size:a(.95)}),"设置",n===100?null:e("span",{className:"v"},`· ${n}%`)),o?e("div",{className:"wb-display-pop wb-glass",role:"dialog","aria-label":"设置",style:n===100?void 0:{zoom:100/n}},e("div",{className:"wb-display-h"},e("b",null,"风格"),e("span",{className:"en"},"STYLE")),e("div",{className:"wb-display-themes"},...oa.map(i=>e("button",{key:i.id,type:"button",className:`wb-theme-card${t===i.id?" on":""}`,"data-theme-option":i.id,"aria-pressed":t===i.id,onClick:()=>Re.set({theme:i.id})},e("span",{className:`wb-theme-swatch ${i.id}`,"aria-hidden":!0},e("i"),e("i"),e("i")),e("b",null,i.name),e("small",null,i.hint)))),e("div",{className:"wb-display-h"},e("b",null,"字号"),e("span",{className:"en"},"FONT SCALE"),e("span",{className:"val"},`${n}%`)),e("input",{type:"range",min:50,max:200,step:5,value:n,"aria-label":"字号",style:{"--p":`${(n-50)/150*100}%`},onChange:i=>Re.set({zoom:Number(i.target.value)})}),e("div",{className:"wb-display-scale","aria-hidden":!0},...["50%","100%","150%","200%"].map(i=>e("span",{key:i},i))),e("div",{className:"wb-display-presets"},...Gn.map(i=>e("button",{key:i,type:"button",className:i===n?"on":"",onClick:()=>Re.set({zoom:i})},i))),e("div",{className:"wb-display-foot"},e("span",null,"整个工作台按比例缩放 · 只记在本浏览器"),e(x,{onClick:()=>Re.set({zoom:100}),disabled:n===100,attrs:{"data-workbench-zoom-reset":""}},"恢复 100%")),e("div",{className:"wb-display-h"},e("b",null,"通知"),e("span",{className:"en"},"NOTICES")),e(No,null),e("div",{className:"wb-display-h"},e("b",null,"git"),e("span",{className:"en"},"SYNC")),e(To,null),e("div",{className:"wb-display-h"},e("b",null,"工作台目录"),e("span",{className:"en"},"LOCATION")),e(Ho,null),e("div",{className:"wb-display-h"},e("b",null,"系统通知"),e("span",{className:"en"},"ALERTS")),e(Fo,null),e("div",{className:"wb-display-h"},e("b",null,"诊断"),e("span",{className:"en"},"DIAGNOSTICS")),e(_o,null)):null)}function _o(){const[t,n]=$({}),o=async()=>{n({busy:!0});try{const s=await F(xn,{method:"POST",body:JSON.stringify({reveal:!0})});n({result:s})}catch(s){n({error:s instanceof Error?s.message:String(s)})}},r=t.result;return e("div",{className:"wb-relocate","data-workbench-diagnostics":""},e("div",{className:"row"},e("span",{className:"hint",style:{flex:1}},"遇到问题时导出一份，发给帮你看问题的人。里面有版本、配置、体检结果和 dsh 的崩溃报告，不含会话内容，疑似密钥的值会遮掉。"),e(x,{onClick:()=>{o()},disabled:t.busy===!0,attrs:{"data-workbench-diagnostics-run":""}},t.busy?"生成中…":"导出诊断包")),r?e("div",{className:"msg ok","data-workbench-diagnostics-result":""},r.revealed?"已生成，文件夹已经打开：":"已生成：",e("code",null,r.canReveal?r.file:`工作台目录/${r.relative}`),r.revealed?null:r.canReveal?"（在文件管理器里按这个路径找）":"（在电脑上的工作台目录里找）"):null,t.error?e("div",{className:"msg err"},t.error):null)}function Lo(t){return t>=1024**3?`${(t/1024**3).toFixed(1)} GB`:`${Math.max(1,Math.round(t/1024**2))} MB`}function Ho(){const[t,n]=$(void 0),[o,r]=$(!1),[s,i]=$(""),[l,d]=$(void 0),[b,m]=$({busy:void 0,message:void 0,failed:!1,armed:!1,started:!1});J(()=>{let c=!0;return F(vn).then(u=>{c&&(n(u),u.suggestions&&u.suggestions[0]&&i(u.suggestions[0].path))}).catch(u=>{c&&m(v=>({...v,message:`读取失败：${u instanceof Error?u.message:String(u)}`,failed:!0}))}),()=>{c=!1}},[]),J(()=>{if(!b.armed)return;const c=setTimeout(()=>m(u=>({...u,armed:!1})),6e3);return()=>clearTimeout(c)},[b.armed]);const w=async(c=s)=>{m(u=>({...u,busy:"check",message:void 0,failed:!1,armed:!1})),d(void 0);try{const u=await F(yn,{method:"POST",body:JSON.stringify({target:c})});u.target&&u.target!==c&&i(u.target),d(u),m(v=>({...v,busy:void 0}))}catch(u){m(v=>({...v,busy:void 0,message:u instanceof Error?u.message:String(u),failed:!0}))}},g=async()=>{try{const c=await We();if(!c)return;const u=String(c).replace(/[\\/]+$/,""),v=/(^|[\\/])DSH工作台$/.test(u)?u:`${u}\\DSH工作台`;i(v),await w(v)}catch(c){m(u=>({...u,message:c instanceof Error?c.message:String(c),failed:!0}))}},h=async()=>{if(!b.armed){m(c=>({...c,armed:!0}));return}m(c=>({...c,busy:"start",armed:!1,message:void 0,failed:!1}));try{const c=await F(kn,{method:"POST",body:JSON.stringify({target:l.target})});m(u=>({...u,busy:void 0,started:!0,message:`迁移助手已启动（会话 ${c.sessions} 个会跟着搬）。dsh 几秒后会关闭，弹出的窗口里能看到进度，完成后 dsh 会自动重新打开。`}))}catch(c){m(u=>({...u,busy:void 0,message:c instanceof Error?c.message:String(c),failed:!0}))}},f=t?t.root:void 0;return e("div",{className:"wb-relocate","data-workbench-relocate":""},e("div",null,"现在在 ",f===void 0?"…":e("code",null,f)),t===void 0||t.available?o?e(Z.Fragment,null,e("div",{className:"hint"},"整个工作台目录连同各项目的会话一起搬到新位置。可以直接粘贴路径（带引号、用 / 都行）；填的是一个盘或已经有文件的文件夹时，工作台放在它下面的 DSH工作台 里。旧目录会改名留着，确认没问题后自己删。"),e("div",{className:"row"},e("input",{value:s,placeholder:"例如 D:\\DSH工作台","aria-label":"新位置",disabled:b.busy!==void 0||b.started,onChange:c=>{i(c.target.value),d(void 0)},onKeyDown:c=>{c.key==="Enter"&&s.trim()!==""&&w()}}),e(x,{onClick:()=>{w()},disabled:s.trim()===""||b.busy!==void 0||b.started,attrs:{"data-workbench-relocate-check":""}},b.busy==="check"?"检查中…":"检查")),We?e("div",{className:"row"},e(x,{onClick:()=>{g()},disabled:b.busy!==void 0||b.started,attrs:{"data-workbench-relocate-picker":""}},"用系统选择框选位置…"),e("span",{className:"hint",style:{flex:1}},"选一个文件夹（或一个盘），工作台放在它下面的 DSH工作台 里")):null,t&&t.suggestions.length>0?e("div",{className:"chips"},...t.suggestions.map(c=>e("button",{key:c.path,type:"button",disabled:b.started,onClick:()=>{i(c.path),d(void 0)}},`${c.path}（剩 ${Lo(c.free)}）`))):null,l===void 0?null:e("div",{className:"facts","data-workbench-relocate-facts":l.ok?"ok":"blocked"},l.placed?e("div",{key:"placed"},`这个位置已经有文件（或是一个盘），工作台会放在它下面：${l.target}`):null,l.size===void 0?null:`要搬 ${l.files} 个文件、${l.size}；目标盘剩 ${l.free??"未知"}；会话 ${l.sessions} 个、工作区 ${l.workspaces} 个会跟着改路径。`,...(l.problems||[]).map(c=>e("div",{key:c,className:"msg err"},c))),l&&l.ok&&!b.started?e(x,{primary:!0,disabled:b.busy!==void 0,onClick:()=>{h()},attrs:{"data-workbench-relocate-start":b.armed?"armed":""},title:"dsh 会关闭，迁移完成后自动重新打开"},b.busy==="start"?"启动中…":b.armed?"再点一次确认：dsh 会关闭再自动打开":"开始迁移"):null):e("div",{className:"row"},e("span",{className:"hint",style:{flex:1}},"放在 C 盘、空间紧张时，可以整体搬到别的盘，会话也跟着走。"),e(x,{onClick:()=>r(!0),disabled:t===void 0,attrs:{"data-workbench-relocate-open":""}},"迁移到别的位置…")):e("div",{className:"hint"},t.reason),b.message===void 0?null:e("div",{className:b.failed?"msg err":"msg ok","data-workbench-relocate-result":""},b.message))}function ht({result:t,onDone:n}){const[o,r]=$(!1);if(!t)return null;const s=t.status==="done",i=async()=>{r(!0);try{await F($n,{method:"POST",body:JSON.stringify({id:t.id})})}catch{}r(!1),n()},l=s?[`工作台目录已经搬到 ${t.to}，${t.sessions} 个会话、${t.workspaces} 个工作区跟着改好了路径。`,t.archived?`旧目录改名为 ${t.archived}，确认各项目和会话都正常后可以删掉它。`:null,t.rewritten&&t.rewritten.length>0?`工作台文件里写着旧路径的 ${t.rewritten.length} 处已改成新路径。`:null,...t.warnings||[]]:[t.status==="rolled-back"?`迁移中途出错，已经恢复到迁移前：${t.error}`:`迁移没有进行：${t.error}`,...(t.restoreProblems||[]).map(d=>`恢复时没做完：${d}`),`详细过程见 ${t.log}`];return e("div",{"data-workbench-relocate-banner":t.status,style:{marginBottom:12}},e(ce,{dataKey:"relocate",accent:s?p.ok:p.error,title:s?"工作台目录已迁移":"工作台目录没有迁移",actions:e(x,{onClick:()=>{i()},disabled:o},"知道了")},e("div",{style:{padding:"10px 14px",display:"flex",flexDirection:"column",gap:4,fontSize:12,lineHeight:1.6,color:p.muted}},...l.filter(Boolean).map((d,b)=>e("div",{key:b},d)))))}const Bo=5e3,ma="dsh-workbench.notify",Uo=2*3600*1e3,Ne=(()=>{let t={seq:0,waiting:[],events:[],sessions:{},dismissed:Number(sessionStorage.getItem("dsh-workbench.attention-dismissed")||0)};const n=new Set;return{get:()=>t,subscribe:o=>(n.add(o),()=>{n.delete(o)}),set:o=>{t={...t,...o};for(const r of n)r()},dismiss:()=>{sessionStorage.setItem("dsh-workbench.attention-dismissed",String(t.seq)),Ne.set({dismissed:t.seq})}}})();function ut(){return typeof Notification<"u"&&Notification.permission==="granted"&&localStorage.getItem(ma)==="on"}function pa(t,n,o){return t==="waiting"?n==="approval"?`等你确认${o?`（${o}）`:""}`:"在问你问题，等你回答":t==="error"?`出错停下了${o?`：${o}`:""}`:"这一轮跑完了"}function jo(t){let n=!1,o=!1,r;const s=async()=>{try{const i=Ne.get().seq,l=await F(`${Nn}?since=${o?i:0}`);if(n)return;const d=o?Ne.get().events:[],b=o?l.events.filter(w=>w.seq>i):[],m=l.seq<i;if(Ne.set({seq:l.seq,waiting:l.waiting,events:m||!o?l.events:[...d,...b].slice(-50),sessions:{...Ne.get().sessions,...l.sessions},...m?{dismissed:0}:{}}),o&&!m&&ut()&&(document.hidden||!document.hasFocus()))for(const w of b){const g=(l.sessions[w.sessionId]||{}).label||"工作台会话";try{const h=new Notification(`DSH 工作台 · ${g}`,{body:pa(w.kind,w.wait,w.detail),tag:`dsh-workbench-${w.sessionId}`});h.onclick=()=>{window.focus(),t(),h.close()}}catch(h){console.warn("[dsh-workbench] notification failed:",h)}}o=!0}catch{}n||(r=setTimeout(()=>{s()},Bo))};return s(),()=>{n=!0,clearTimeout(r)}}function mt({onEnter:t}){const n=ye(Ne.subscribe,Ne.get),[,o]=$(0);J(()=>{const b=setInterval(()=>o(m=>m+1),6e4);return()=>clearInterval(b)},[]);const r=Date.now(),s=new Set(n.waiting.map(b=>b.sessionId)),i=[],l=new Set;for(const b of[...n.events].reverse())b.kind==="waiting"||b.seq<=n.dismissed||s.has(b.sessionId)||l.has(b.sessionId)||r-Date.parse(b.at)>Uo||(l.add(b.sessionId),i.push(b));if(n.waiting.length===0&&i.length===0)return null;const d=(b,m,w,g,h)=>{const f=n.sessions[m]||{};return e("div",{key:b,className:"wb-attention-row","data-workbench-attention-row":w},e("span",{className:`wb-led${w==="warn"?" blink":""}`,style:{"--t":w==="warn"?"var(--wb-warn)":w==="err"?"var(--wb-err)":"var(--wb-ok)"},"aria-hidden":!0}),e("b",null,f.label||"工作台会话"),e("span",{className:"wb-clamp1",style:{flex:1}},g),e("span",{className:"when"},Ee(Date.parse(h))),f.projectId?e(x,{onClick:()=>t(f.projectId)},"进入项目"):null)};return e("div",{"data-workbench-attention":"",style:{marginBottom:12}},e(ce,{dataKey:"attention",accent:n.waiting.length>0?p.warn:p.ok,title:n.waiting.length>0?`${n.waiting.length} 个会话在等你`:"刚结束的会话",actions:i.length>0?e(x,{onClick:()=>Ne.dismiss()},"知道了"):null},e("div",{className:"wb-attention"},...n.waiting.map(b=>d(`w-${b.sessionId}`,b.sessionId,"warn",pa("waiting",b.kind,b.tool),b.since)),...i.map(b=>d(`e-${b.seq}`,b.sessionId,b.kind==="error"?"err":"ok",pa(b.kind,b.wait,b.detail),b.at)))))}function Fo(){const t=typeof Notification<"u",[n,o]=$(()=>ut()),[r,s]=$(void 0),i=async()=>{if(n){localStorage.setItem(ma,"off"),o(!1),s(void 0);return}if((Notification.permission==="granted"?"granted":await Notification.requestPermission())!=="granted"){s("浏览器没有允许通知：在地址栏左边的网站设置里把“通知”改成允许，再点一次。");return}localStorage.setItem(ma,"on"),o(!0),s("已开启。工作台的会话等你确认、问你问题、跑完或出错时，窗口不在前台就会弹系统通知。");try{new Notification("DSH 工作台",{body:"系统通知已开启"})}catch{}};return e("div",{className:"wb-relocate","data-workbench-notify":n?"on":"off"},e("div",{className:"row"},e("span",{className:"hint",style:{flex:1}},t?"会话等你确认、问你问题、跑完或出错时弹系统通知（窗口在前台时只在首页显示）。只对这个浏览器生效。":"这个浏览器不支持系统通知；首页仍会显示等你的会话。"),t?e(x,{onClick:()=>{i()},attrs:{"data-workbench-notify-toggle":""}},n?"关闭":"开启"):null),r===void 0?null:e("div",{className:"msg ok"},r))}function pt({backups:t}){const[n,o]=t,[r,s]=$({busy:!1,message:void 0,failed:!1}),i=async()=>{s({busy:!0,message:void 0,failed:!1});try{const d=await F(ln,{method:"POST",body:"{}"});s({busy:!1,message:`已备份到 _backup/${d.name}（${d.manifest.files} 个文件，${(d.manifest.bytes/1024).toFixed(0)}KB）`,failed:!1}),await o()}catch(d){s({busy:!1,message:`备份失败：${d instanceof Error?d.message:String(d)}`,failed:!0})}},l=n.backups&&n.backups[0];return e("div",{"data-workbench-backup":"",style:{display:"flex",flexDirection:"column",gap:8,fontSize:12,color:p.muted}},e("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}},e("span",null,n.error?`读取备份失败：${n.error}`:n.backups===void 0?"…":l?`最近：${l.name} · ${l.files} 个文件 · ${new Date(l.createdAt).toLocaleString()}`:"还没有备份"),r.message===void 0?null:e("span",{style:{color:r.failed?p.error:p.ok}},r.message),e("span",{style:{flex:1}}),e(x,{onClick:()=>{i()},disabled:r.busy,title:"复制 hub、ledger、health 和各项目的 .workbench、AGENTS.md、技能到 _backup/（不含项目工作文件）"},r.busy?"备份中…":"立即备份")),n.backups&&n.backups.length>1?e("div",{style:{display:"flex",flexDirection:"column",gap:2}},...n.backups.slice(1,6).map(d=>e("div",{key:d.name,style:{color:p.faint,fontFamily:la,fontSize:11}},`${d.name} · ${d.files} 个文件 · ${new Date(d.createdAt).toLocaleString()}`))):null)}const Wo=[{key:"title",label:"标题",required:!0,rows:1},{key:"entries",label:"归档条目",rows:1},{key:"nature",label:"失控定性",rows:1},{key:"rounds",label:"轮数",rows:1},{key:"cost",label:"代价",rows:2},{key:"rootCause",label:"根因",required:!0,rows:2},{key:"countermeasure",label:"对策",required:!0,rows:2}];function ft({projects:t}){const[n,o]=$({incidents:void 0,error:void 0}),[r,s]=$(!1),[i,l]=$(!1),[d,b]=$({}),[m,w]=$(!1),[g,h]=$(void 0),[f,c]=$(void 0),[u,v]=$(void 0),I=ge(async()=>{try{const k=await F(Ea);o({incidents:k.incidents,error:void 0})}catch(k){o({incidents:void 0,error:k instanceof Error?k.message:String(k)})}},[]);J(()=>{I()},[I]);const T=async()=>{w(!0),h(void 0);try{await F(nn,{method:"POST",body:JSON.stringify(d)}),b({}),l(!1),await I()}catch(k){h(k instanceof Error?k.message:String(k))}finally{w(!1)}},R=async()=>{if(f!==void 0){w(!0),v(void 0);try{await F(on,{method:"POST",body:JSON.stringify({id:f.id,where:f.where})}),c(void 0),await I()}catch(k){v(k instanceof Error?k.message:String(k))}finally{w(!1)}}},y=n.incidents||[],N=y.filter(k=>!k.landed).length,S=k=>{const z=t.find(A=>A.id===k);return z?z.name:k};return e("div",{"data-workbench-incidents":""},e("div",{style:{display:"flex",alignItems:"center",gap:8}},e("span",{style:{fontWeight:600,fontSize:13}},"事故复盘台账"),e("span",{style:{fontSize:12,color:p.muted}},n.incidents===void 0?n.error?`读取失败：${n.error}`:"…":`${y.length} 条${N>0?`，${N} 条对策待落地`:""}`),e("span",{style:{flex:1}}),y.length===0?null:e(x,{onClick:()=>s(k=>!k)},r?"收起":"展开"),e(x,{onClick:()=>{l(k=>!k),h(void 0)}},i?"取消登记":"登记事故")),i?e("div",{style:{display:"grid",gridTemplateColumns:"90px 1fr",gap:"6px 8px",marginTop:10,fontSize:12,alignItems:"start"}},...Wo.flatMap(k=>[e("span",{key:`${k.key}-label`,style:{color:p.muted,paddingTop:4}},`${k.label}${k.required?" *":""}`),k.rows===1?e("input",{key:k.key,value:d[k.key]||"",onChange:z=>b({...d,[k.key]:z.target.value}),style:Se}):e("textarea",{key:k.key,rows:k.rows,value:d[k.key]||"",onChange:z=>b({...d,[k.key]:z.target.value}),style:{...Se,resize:"vertical"}})]),e("span",{style:{color:p.muted,paddingTop:4}},"相关项目"),e("select",{value:d.projectId||"",onChange:k=>b({...d,projectId:k.target.value||void 0}),style:Se},e("option",{value:""},"（不限）"),...t.map(k=>e("option",{key:k.id,value:k.id},k.name))),e("span",null),e("span",{style:{display:"flex",gap:8,alignItems:"center"}},e(x,{primary:!0,onClick:()=>{T()},disabled:m||!d.title||!d.rootCause||!d.countermeasure},m?"保存中…":"保存"),g===void 0?null:e("span",{style:{color:p.error}},g))):null,r||y.length>0&&y.length<=2?e("div",{style:{marginTop:8,display:"flex",flexDirection:"column",gap:8}},...y.map(k=>e("div",{key:k.id,"data-incident-landed":k.landed?"yes":"no",style:{fontSize:12,borderLeft:`3px solid ${k.landed?p.ok:p.warn}`,paddingLeft:8}},e("div",{style:{fontWeight:600}},`${k.title}`,e("span",{style:{fontWeight:400,color:p.faint}},` · ${new Date(k.at).toLocaleString()}${k.projectId?` · ${S(k.projectId)}`:""}`)),...[["归档条目",k.entries],["失控定性",k.nature],["轮数",k.rounds],["代价",k.cost],["根因",k.rootCause],["对策",k.countermeasure]].filter(([,z])=>z!==void 0&&z!=="").map(([z,A])=>e("div",{key:z,style:{color:p.muted,whiteSpace:"pre-wrap",wordBreak:"break-word"}},e("span",{style:{color:p.text}},`${z}：`),A)),e("div",{style:{display:"flex",alignItems:"center",gap:8,marginTop:4,flexWrap:"wrap"}},e("span",{style:{color:p.text}},"对策落地："),k.landed?e("span",{style:{color:p.ok}},`已落地 · ${k.landed.where} · ${new Date(k.landed.at).toLocaleDateString()}`):f!==void 0&&f.id===k.id?e(Z.Fragment,null,e("input",{autoFocus:!0,placeholder:"写进了哪里，例如：共同宪法第 6 条 / 技能 project-dispatch / 插件闸门",value:f.where,onChange:z=>c({id:k.id,where:z.target.value}),onKeyDown:z=>{z.key==="Enter"&&f.where.trim()!==""&&R()},style:{...Se,flex:1,minWidth:220}}),e(x,{primary:!0,disabled:m||f.where.trim()==="",onClick:()=>{R()}},m?"保存中…":"保存"),e(x,{onClick:()=>{c(void 0),v(void 0)}},"取消"),u===void 0?null:e("span",{style:{color:p.error}},u)):e(Z.Fragment,null,e("span",{style:{color:p.warn}},"待落地"),e(x,{onClick:()=>{c({id:k.id,where:""}),v(void 0)}},"标记已落地")))))):null)}let fa=null;function gt(t){const[n,o]=$({files:void 0,error:void 0,loading:!0}),r=ge(async()=>{o(i=>({...i,loading:!0}));try{const i=await F(`${Ca}?id=${encodeURIComponent(t)}`);o({files:i,error:void 0,loading:!1})}catch(i){o(l=>({...l,error:i instanceof Error?i.message:String(i),loading:!1}))}},[t]),s=ge(async()=>{try{const i=await F(`${Ca}?id=${encodeURIComponent(t)}`);o(l=>l.loading||l.files!==void 0&&JSON.stringify(l.files)===JSON.stringify(i)?l:{files:i,error:void 0,loading:!1})}catch{}},[t]);return J(()=>{r()},[r]),J(()=>{const i=setInterval(()=>{s()},Da),l=()=>{s()};return window.addEventListener(ke,l),()=>{clearInterval(i),window.removeEventListener(ke,l)}},[s]),[n,r]}const Ko={flex:1,minHeight:240,width:"100%",boxSizing:"border-box",resize:"none",padding:"8px 10px",font:"inherit",fontSize:12,lineHeight:1.6,fontFamily:"var(--dsw-font-mono, monospace)",border:`1px solid ${p.border}`,borderRadius:6,background:p.base,color:p.text,outline:"none"};function Jo(t){const n=[],o=[];let r=null;for(const s of t.replace(/^\uFEFF/,"").split(/\r?\n/)){const i=/^##\s+(.*)$/.exec(s);i?(r={title:i[1].trim(),body:[]},o.push(r)):/^#\s/.test(s)||(r?r.body:n).push(s)}return{intro:n.join(`
`).trim(),sections:o.map(s=>({title:s.title,body:s.body.join(`
`).trim()}))}}function vt(t){const n=t.split(/\r?\n/).map(d=>d.trim()).filter(d=>d!==""&&!/^\|?\s*:?-{2,}/.test(d)),o=d=>d.replace(/^([-*+]|\d+\.)\s+(\[[ xX]\]\s+)?/,"").replace(/^>\s*/,"").replace(/\*\*|`/g,"").replace(/^\||\|$/g,"").replace(/\s*\|\s*/g," · ").trim(),r=n.filter(d=>/^[-*+]\s+\[[ xX]\]/.test(d));if(r.length>0){const d=r.find(b=>/\[ \]/.test(b));return{text:d?o(d):"全部完成",badge:`${r.length-r.filter(b=>/\[ \]/.test(b)).length}/${r.length}`}}const s=n.filter(d=>d.startsWith("|")),i=n.filter(d=>/^([-*+]|\d+\.)\s/.test(d)),l=s.length>1?s[1]:n[0];return{text:l?o(l):"（空）",badge:s.length>1?`${s.length-1} 行`:i.length>1?`${i.length} 条`:null}}function ga(t,n){t(o=>{const r=new Set(o);return r.has(n)?r.delete(n):r.add(n),r})}function yt(t){const n=[];let o=null;for(const r of t.split(/\r?\n/)){if(!/^\s*\|/.test(r)){o=null;continue}if(/^\s*\|?\s*:?-{2,}/.test(r))continue;const s=da(r);if(o===null){o=s;continue}const i=s[0]||"";if(!/\.[A-Za-z0-9]+$/.test(i))continue;const l=b=>o.findIndex(m=>b.test(m)),d=b=>b>=0&&s[b]?s[b]:void 0;n.push({name:i,topic:d(l(/主题|关键词|说明/)),path:d(l(/路径/))||i,date:d(l(/更新|日期/))})}return n}function kt(t){const n=String(t).replace(/\\/g,"/").replace(/^(\.\/)+/,"").replace(/^\.workbench\//,""),o=[];for(const r of`.workbench/${n}`.split("/"))r===""||r==="."||(r===".."?o.pop():o.push(r));return o.join("/")}const fe={memory:"项目信息.md",index:"_索引.md",panels:"工作台面板.json",card:"定位卡.md"};function va({project:t,accent:n,filesState:o,reloadFiles:r}){const[s,i]=$("overview"),l=s==="overview"?"memory":s,[d,b]=$("rendered"),[m,w]=$(void 0),[g,h]=$({busy:!1,message:void 0,failed:!1});J(()=>{if(g.message===void 0||g.failed)return;const S=setTimeout(()=>h(k=>({...k,message:void 0})),6e3);return()=>clearTimeout(S)},[g.message,g.failed]);const f=()=>{const S=o.files?o.files[l]:void 0;S===void 0||S!==null&&S.truncated||(h({busy:!1,message:void 0,failed:!1}),w({file:l,text:S===null?"":S.text,hash:S===null?"":S.hash}))},c=async()=>{h({busy:!0,message:void 0,failed:!1});try{const S=await F(Ta,{method:"POST",body:JSON.stringify({id:t.id,file:m.file,text:m.text,hash:m.hash})});w(void 0),h({busy:!1,message:S.warning?`已保存。${S.warning}`:"已保存",failed:!!S.warning}),await r()}catch(S){h({busy:!1,message:`保存失败：${S instanceof Error?S.message:String(S)}（你的修改还在编辑框里）`,failed:!0})}},[u,v]=$({busy:!1,message:void 0,failed:!1});J(()=>{if(u.message===void 0||u.failed)return;const S=setTimeout(()=>v(k=>({...k,message:void 0})),8e3);return()=>clearTimeout(S)},[u.message,u.failed]);const I=async()=>{v({busy:!0,message:void 0,failed:!1});try{const S=await F(za,{method:"POST",body:JSON.stringify({id:t.id})}),k=S.created?"已新建 _索引.md，":"",z=S.added>0?`${k}新增 ${S.added} 条（共 ${S.total} 份文档）`:`${k}已是最新（共 ${S.total} 份文档）`;v({busy:!1,message:z,failed:!1}),await r()}catch(S){v({busy:!1,message:`失败：${S instanceof Error?S.message:String(S)}`,failed:!0})}},T=o.files?o.files[l]:void 0,R=fe[l],y=m!==void 0,N=T&&T.truncated?"文件超过 256KB，请在编辑器里改":`在页面里直接改 ${R}；保存时如果 agent 刚改过这个文件，会提示你先刷新，不会覆盖`;return y?e(ce,{dataKey:"memory",accent:n,grow:!0,title:e("span",null,e("span",{style:{fontSize:10,fontWeight:700,color:"#fff",background:n,borderRadius:3,padding:"0 4px",marginRight:6}},"MD"),`编辑 ${fe[m.file]}`),actions:e("span",{style:{display:"flex",gap:6,alignItems:"center"}},e(x,{primary:!0,attrs:{"data-workbench-save":""},onClick:()=>{c()},disabled:g.busy},g.busy?"保存中…":"保存"),e(x,{onClick:()=>{w(void 0),h({busy:!1,message:void 0,failed:!1})},disabled:g.busy},"取消"))},e("div",{style:{flex:1,minHeight:0,display:"flex",flexDirection:"column",gap:6,padding:"8px 14px"}},g.message===void 0?null:e("div",{"data-workbench-save-result":"",style:{fontSize:12,color:g.failed?p.error:p.ok}},g.message),e("textarea",{"data-workbench-editor":m.file,value:m.text,spellCheck:!1,onChange:S=>{const k=S.target.value;w(z=>({...z,text:k}))},onKeyDown:S=>{(S.ctrlKey||S.metaKey)&&S.key==="s"&&(S.preventDefault(),c())},style:Ko}),e("div",{style:{fontSize:11,color:p.faint}},"Ctrl/⌘+S 保存。§0 当前交接 ≤4KB、全文 ≤25KB，超出部分移入 .workbench/归档/。"))):e(ce,{dataKey:"memory",accent:n,grow:!0,title:e("span",null,e("span",{style:{fontSize:10,fontWeight:700,color:"#fff",background:n,borderRadius:3,padding:"0 4px",marginRight:6}},"MD"),s==="overview"?"项目概览":R),actions:e("span",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}},e(Ze,{options:[{value:"overview",label:"概览"},{value:"memory",label:"项目信息"},{value:"card",label:"定位卡"},{value:"index",label:"索引"},...t.id==="hub"?[]:[{value:"panels",label:"面板"}]],value:s,onChange:i}),s==="overview"||s==="panels"?null:e(Ze,{options:[{value:"rendered",label:"渲染"},{value:"raw",label:"原文"}],value:d,onChange:b}),e(x,{attrs:{"data-workbench-edit":s},onClick:f,disabled:T===void 0||!!(T&&T.truncated),title:N},"编辑"),s==="index"&&t.id!=="hub"?e(x,{attrs:{"data-workbench-index-skeleton":""},onClick:()=>{I()},disabled:u.busy,title:"把 .workbench/ 里未登记的文档补进 _索引.md，关键词留给 agent 填"},u.busy?"生成中…":"补登记"):null,e(x,{onClick:()=>{r()},disabled:o.loading,title:"重新读取文件"},o.loading?"…":e(j,{name:"refresh",size:12})))},e("div",{style:{flex:1,minHeight:0,overflow:"auto",padding:"8px 14px"}},g.message===void 0?null:e("div",{"data-workbench-save-result":"",style:{fontSize:12,marginBottom:6,color:g.failed?p.warn:p.ok}},g.message),s==="index"&&u.message!==void 0?e("div",{"data-workbench-index-skeleton-result":"",style:{fontSize:12,marginBottom:6,color:u.failed?p.error:p.ok}},u.message):null,o.error!==void 0?e("div",{style:{fontSize:12,color:p.error}},`读取失败：${o.error}`):null,o.files===void 0?e("div",{style:{fontSize:12,color:p.muted}},"加载中…"):T===null?e("div",{style:{fontSize:12,color:p.faint}},`（还没有 .workbench/${R}）`):s==="overview"?e(Ft,{key:t.id,text:T.text,accent:n}):e("div",null,e("div",{style:{fontSize:11,color:p.faint,marginBottom:6,fontFamily:la}},`${T.path} · ${(T.bytes/1024).toFixed(1)}KB${T.truncated?" · 只显示前 256KB":""} · AI 可读的纯文本`),d==="raw"||s==="panels"?e("pre",{style:{margin:0,fontSize:12,lineHeight:1.6,whiteSpace:"pre-wrap",wordBreak:"break-word",fontFamily:la}},T.text):s==="index"?e(Wt,{key:t.id,text:T.text,project:t,accent:n}):e(De,{text:T.text}))))}const Se={font:"inherit",fontSize:12,padding:"3px 6px",borderRadius:6,border:`1px solid ${p.border}`,background:p.base,color:p.text,outline:"none",boxSizing:"border-box"};function ya({project:t,accent:n,projects:o,filesState:r,reloadFiles:s,reloadOverview:i}){const l=r.files?r.files.memory:void 0,d=l?l.todos:[],[b,m]=$(!1),[w,g]=$(void 0),[h,f]=$(""),[c,u]=$(void 0),[v,I]=$(!1),[T,R]=$(!1),[y,N]=$({to:t.id,thread:"",text:"",direct:!1}),[S,k]=$(void 0),z=async E=>{m(!0),g(void 0);try{await E()}catch(H){g(H instanceof Error?H.message:String(H))}finally{m(!1)}},A=E=>z(async()=>{try{await F(en,{method:"POST",body:JSON.stringify({id:t.id,hash:l.hash,...E})})}finally{await s(),i()}}),W=()=>{h.trim()===""||!l||A({action:"add",text:h}).then(()=>f(""))},O=()=>z(async()=>{const E=y.direct&&y.to!=="hub",H=await F(an,{method:"POST",body:JSON.stringify({...y,direct:E})});k(E?`已派单：已唤醒该项目的会话开始处理（事项第 ${H.seq}/3 条${H.final?"，已【结束】":""}）`:`已发出（事项第 ${H.seq}/3 条${H.final?"，已【结束】":""}），对方下次在会话里发言时送达`),N({to:y.to,thread:"",text:"",direct:y.direct}),R(!1),await i()}),P=E=>z(async()=>{await F(tn,{method:"POST",body:JSON.stringify({id:E})}),await i()}),M=d.filter(E=>!E.done),B=d.filter(E=>E.done),U=v?d:M,C=t.inbox,D=t.id==="hub";return e(ce,{dataKey:"status",accent:n,title:D?"待办与新进展":"待办与任务",actions:e("span",{style:{display:"flex",gap:6,alignItems:"center"}},B.length===0?null:e(x,{onClick:()=>I(E=>!E)},v?"隐藏已完成":`显示已完成 ${B.length}`),e(x,{attrs:{"data-workbench-compose":""},onClick:()=>{R(E=>!E),k(void 0)}},T?"收起":"发通知"))},e("div",{style:{padding:"8px 12px",maxHeight:300,overflow:"auto",display:"flex",flexDirection:"column",gap:6,fontSize:12}},w===void 0?null:e("div",{style:{color:p.error}},w),S===void 0?null:e("div",{style:{color:p.ok}},S),T?e("div",{"data-workbench-notice-form":"",style:{display:"flex",flexDirection:"column",gap:6,padding:8,borderRadius:8,border:`1px dashed ${p.border}`}},e("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}},e("span",{style:{color:p.muted}},"发给"),e("select",{value:y.to,onChange:E=>N({...y,to:E.target.value}),style:Se},...o.map(E=>e("option",{key:E.id,value:E.id},`${E.code?`${E.code} `:""}${E.name}${E.id===t.id?"（本项目）":""}`)),e("option",{value:"hub"},"全局会话")),e("input",{placeholder:"事项标题（60 字内）",value:y.thread,maxLength:60,onChange:E=>N({...y,thread:E.target.value}),style:{...Se,flex:1,minWidth:120}})),e("textarea",{placeholder:"正文：要对方做什么、完成标准",value:y.text,rows:3,onChange:E=>N({...y,text:E.target.value}),style:{...Se,resize:"vertical"}}),y.to==="hub"?null:e("label",{style:{display:"flex",gap:6,alignItems:"center",color:p.text,cursor:"pointer"}},e("input",{type:"checkbox","data-workbench-notice-direct":"",checked:y.direct,onChange:E=>N({...y,direct:E.target.checked})}),"立即送达：直接送进该项目最近的会话并唤醒它处理（会消耗该项目的 token）"),e("div",{style:{display:"flex",gap:6,alignItems:"center"}},e("span",{style:{flex:1,color:p.faint}},y.direct&&y.to!=="hub"?'以"使用者"身份派单，受每日上限、同一事项 3 条、负载 90% 的闸门约束；送达失败会自动撤回。':'以"使用者"身份记入通知台账，受每日上限和同一事项 3 条的闸门约束；对方下次在会话里发言时送达。'),e(x,{primary:!0,onClick:()=>{O()},disabled:b||y.thread.trim()===""||y.text.trim()===""},"发送"))):null,e("div",{style:{color:p.muted}},l===void 0?"待办加载中…":l===null?"还没有项目信息.md，无法记待办":`待办 ${M.length} 项${B.length>0?`（已完成 ${B.length}）`:""}`),...U.map(E=>e("div",{key:`${E.line}:${E.text}`,"data-workbench-todo":E.done?"done":"open",style:{display:"flex",alignItems:"flex-start",gap:6}},e("input",{type:"checkbox",checked:E.done,disabled:b,onChange:()=>{A({action:"toggle",line:E.line,text:E.text,done:!E.done})},style:{marginTop:2,cursor:"pointer"}}),e("span",{style:{flex:1,color:E.done?p.faint:p.text,textDecoration:E.done?"line-through":"none",wordBreak:"break-word"}},...Ut(E.text)),c===E.line?e("span",{style:{display:"flex",gap:4}},e(x,{onClick:()=>{u(void 0),A({action:"remove",line:E.line,text:E.text})},disabled:b},"删除"),e(x,{onClick:()=>u(void 0)},"不删")):e("button",{type:"button",title:"删除这条待办",onClick:()=>u(E.line),style:{border:"none",background:"transparent",color:p.faint,cursor:"pointer",padding:"0 4px",font:"inherit"}},"×"))),l?e("div",{style:{display:"flex",gap:6}},e("input",{"data-workbench-todo-input":"",placeholder:"新待办，回车添加（写进 §四 待办）",value:h,maxLength:200,onChange:E=>f(E.target.value),onKeyDown:E=>{E.key==="Enter"&&W()},style:{...Se,flex:1}}),e(x,{onClick:W,disabled:b||h.trim()===""},"添加")):null,C&&C.unread>0?e("div",{"data-workbench-inbox":D?"progress":"tasks",style:{borderLeft:`3px solid ${p.accent}`,paddingLeft:8,marginTop:4}},e("div",{style:{color:p.accent,fontWeight:600,marginBottom:2},title:D?"各项目推给全局会话的新进展；全局会话下一轮自动带上，一轮最多 5 条":"派给本项目的任务；本项目会话下一次发言时自动带上"},D?`新进展 ${C.unread} 条`:`待接收任务 ${C.unread} 条`),...C.items.map(E=>e("div",{key:E.id,style:{display:"flex",gap:6,alignItems:"center"}},e("span",{title:E.excerpt,style:{flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},e("span",{style:{color:p.muted}},`${E.from} · 「${E.thread}」${E.seq}/3${E.final?" 【结束】":""}：`),E.excerpt),e("span",{style:{color:p.faint,whiteSpace:"nowrap",flex:"none"},title:D?"全局会话下一次发言时带进对话":"本项目会话下一次发言时带进对话"},"下轮送达"),D?null:e(x,{attrs:{"data-workbench-notice-cancel":E.id},onClick:()=>{P(E.id)},disabled:b,title:"撤回：派错了或内容有误时用，本项目会话不会再收到"},"撤回"))),C.unread>C.items.length?e("div",{style:{color:p.faint}},"…"):null):null))}const qo="api/workbench/panels",Yo="api/workbench/panel/files",$t="api/workbench/panel/preview",Go="api/workbench/panel/raw",xt="api/workbench/panel/media",Vo="api/workbench/panel/open",Xo="api/workbench/panel/url-status",Qo="api/workbench/panel/server-status",Zo=1e4,er=6e4,Ce="var(--dsw-font-mono, ui-monospace, monospace)";function ze(t,n){return`${t}?${Object.entries(n).map(([o,r])=>`${o}=${encodeURIComponent(r)}`).join("&")}`}function Ie(t){return t instanceof Error?t.message:String(t)}function Je(t){return typeof t!="number"?"":t<1024?`${t}B`:t<1024**2?`${(t/1024).toFixed(1)}KB`:t<1024**3?`${(t/1024**2).toFixed(1)}MB`:`${(t/1024**3).toFixed(1)}GB`}function ar(t){if(typeof t!="number")return"";const n=new Date(t),o=r=>String(r).padStart(2,"0");return`${n.getFullYear()}-${o(n.getMonth()+1)}-${o(n.getDate())} ${o(n.getHours())}:${o(n.getMinutes())}`}function tr(t){const n=Math.floor(t/86400),o=Math.floor(t%86400/3600),r=Math.floor(t%3600/60);return`${n>0?`${n} 天 `:""}${o} 时 ${r} 分`}function Nt(t,n){return t==="."?n:`${t}/${n}`}async function nr(t){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(t),!0}catch{}const n=document.createElement("textarea");n.value=t,n.setAttribute("readonly",""),n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select();let o=!1;try{o=document.execCommand("copy")}catch{o=!1}return n.remove(),o}function St({text:t,label:n,attrs:o}){const[r,s]=$("idle");J(()=>{if(r==="idle")return;const l=setTimeout(()=>s("idle"),2e3);return()=>clearTimeout(l)},[r]);const i=async()=>s(await nr(t)?"done":"failed");return e(x,{attrs:o,title:t,onClick:()=>{i()}},r==="done"?"已复制":r==="failed"?"复制失败":n||"复制路径")}function or({panel:t,on:n,accent:o,onChange:r}){return e("button",{type:"button",role:"switch","aria-checked":n,"data-workbench-panel-switch":t.id,title:`${n?"关闭":"打开"}「${t.title}」`,onClick:()=>r(!n),style:{display:"inline-flex",alignItems:"center",gap:6,font:"inherit",fontSize:12,lineHeight:"20px",padding:"1px 8px 1px 4px",borderRadius:999,cursor:"pointer",whiteSpace:"nowrap",border:`1px solid ${n?o:p.border}`,background:n?Ae(o,14):"transparent",color:n?p.text:p.muted}},e("span",{"aria-hidden":!0,style:{position:"relative",width:24,height:14,borderRadius:7,background:n?o:p.border,flex:"none",transition:"background 120ms"}},e("span",{style:{position:"absolute",top:2,left:n?12:2,width:10,height:10,borderRadius:5,background:"#fff",transition:"left 120ms"}})),t.title)}function rr({kind:t}){const n={viewBox:"0 0 16 16",width:14,height:14,"aria-hidden":!0,style:{flex:"none"}};return t==="dir"?e("svg",n,e("path",{d:"M1.5 3.5h4.5l1.5 1.5h7v8.5h-13z",fill:"#e3b341"})):t==="file"?e("svg",n,e("path",{d:"M3.5 1.5h6l3 3v10h-9z",fill:"none",stroke:"currentColor",strokeWidth:1.1}),e("path",{d:"M9.5 1.5v3h3",fill:"none",stroke:"currentColor",strokeWidth:1.1})):e("svg",n,e("circle",{cx:8,cy:8,r:2.5,fill:"currentColor"}))}function Ct({project:t,file:n,data:o}){const r={display:"flex",alignItems:"center",justifyContent:"center",padding:10,minHeight:"100%",boxSizing:"border-box",background:p.layer},s={maxWidth:"100%",maxHeight:"100%",objectFit:"contain"};return o.kind==="image"?e("div",{style:r},e("img",{src:ze(Go,{id:t.id,path:n}),alt:n,style:s})):o.kind==="video"?e("div",{style:r},e("video",{"data-workbench-media":n,src:ze(xt,{id:t.id,path:n}),controls:!0,preload:"metadata",style:{...s,background:"#000"}})):o.kind==="audio"?e("div",{style:r},e("audio",{"data-workbench-media":n,src:ze(xt,{id:t.id,path:n}),controls:!0,preload:"metadata",style:{width:"100%"}})):null}function zt({project:t,file:n,data:o}){const[r,s]=$({busy:void 0,message:void 0,tone:void 0});if(J(()=>{if(r.message===void 0)return;const l=setTimeout(()=>s({busy:void 0,message:void 0,tone:void 0}),r.tone==="error"?6e3:2e3);return()=>clearTimeout(l)},[r.message,r.tone]),!o||!o.canOpen)return null;const i=async l=>{s({busy:l,message:void 0,tone:void 0});try{await F(Vo,{method:"POST",body:JSON.stringify({id:t.id,path:n,action:l})}),s({busy:void 0,message:l==="open"?"已打开":"已定位",tone:"ok"})}catch(d){s({busy:void 0,message:Ie(d),tone:"error"})}};return e("span",{style:{display:"inline-flex",alignItems:"center",gap:6}},r.message===void 0?null:e("span",{title:r.message,style:{fontSize:11,maxWidth:220,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",color:r.tone==="error"?p.error:p.ok}},r.message),e(x,{attrs:{"data-workbench-open-file":n},onClick:()=>{i("open")},disabled:r.busy!==void 0||o.executable,title:o.executable?"可执行文件或脚本，系统打开会直接运行它；请用“定位”":"用电脑上的默认程序打开"},r.busy==="open"?"…":"系统打开"),e(x,{attrs:{"data-workbench-reveal-file":n},onClick:()=>{i("reveal")},disabled:r.busy!==void 0,title:"在文件夹里选中这个文件"},r.busy==="reveal"?"…":"定位"))}function ir({project:t,file:n,accent:o,onClose:r}){const[s,i]=$({data:void 0,error:void 0});J(()=>{let m=!0;return i({data:void 0,error:void 0}),F(ze($t,{id:t.id,path:n})).then(w=>{m&&i({data:w,error:void 0})}).catch(w=>{m&&i({data:void 0,error:Ie(w)})}),()=>{m=!1}},[t.id,n]);const{data:l,error:d}=s;let b;return d!==void 0?b=e("div",{style:{fontSize:12,color:p.error,padding:10}},`预览失败：${d}`):l===void 0?b=e("div",{style:{fontSize:12,color:p.muted,padding:10}},"加载中…"):l.kind==="text"?b=e("pre",{style:{margin:0,padding:"8px 10px",fontSize:12,lineHeight:1.55,whiteSpace:"pre-wrap",wordBreak:"break-word",fontFamily:Ce,color:p.text}},l.text):l.kind==="image"||l.kind==="video"||l.kind==="audio"?b=e(Ct,{project:t,file:n,data:l}):b=e("div",{style:{fontSize:12,color:p.muted,padding:10}},`二进制文件（${Je(l.size)}），不预览`),e("div",{"data-workbench-panel-preview":n,style:{display:"flex",flexDirection:"column",minWidth:0,minHeight:0,borderLeft:`1px solid ${Ae(o,35)}`}},e("div",{style:{display:"flex",alignItems:"center",gap:6,padding:"4px 8px",borderBottom:`1px solid ${p.border}`,fontSize:12}},e("span",{title:n,style:{flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:600}},n.split("/").pop()),e(zt,{project:t,file:n,data:l}),e(St,{text:n,attrs:{"data-workbench-panel-copy":n}}),e(x,{onClick:r,title:"关闭预览"},"关闭")),e("div",{style:{flex:1,minHeight:0,overflow:"auto"}},b),e("div",{style:{padding:"2px 8px",fontSize:11,color:p.faint,borderTop:`1px solid ${p.border}`,fontFamily:Ce,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},`${n}${l?` · ${Je(l.size)}`:""}${l&&l.truncated?" · 只显示前 256KB":""}`))}function sr({panel:t,project:n,accent:o}){const r=t.path,[s,i]=$(r),[l,d]=$(void 0),[b,m]=$(0),[w,g]=$({data:void 0,error:void 0,loading:!0});J(()=>{let y=!0;return g(N=>({...N,loading:!0})),F(ze(Yo,{id:n.id,path:s})).then(N=>{y&&g({data:N,error:void 0,loading:!1})}).catch(N=>{y&&g({data:void 0,error:Ie(N),loading:!1})}),()=>{y=!1}},[n.id,s,b]);const h=r==="."?n.name:r,f=s===r?[]:(r==="."?s:s.slice(r.length+1)).split("/"),c=[{label:h,path:r},...f.map((y,N)=>({label:y,path:Nt(r,f.slice(0,N+1).join("/"))}))],u=s===r?void 0:c[c.length-2].path,{data:v,error:I,loading:T}=w,R=e("div",{style:{flex:1,minHeight:0,overflow:"auto",padding:"2px 0"}},I!==void 0?e("div",{style:{fontSize:12,color:p.error,padding:"6px 10px"}},`读取失败：${I}`):null,v===void 0&&I===void 0?e("div",{style:{fontSize:12,color:p.muted,padding:"6px 10px"}},"加载中…"):null,v!==void 0&&v.entries.length===0?e("div",{style:{fontSize:12,color:p.faint,padding:"6px 10px"}},"（空目录）"):null,...v===void 0?[]:v.entries.map(y=>{const N=Nt(v.path,y.name),S=y.kind==="file"&&N===l;return e("div",{key:y.name,role:"button",tabIndex:0,"data-workbench-panel-entry":y.name,title:N,onClick:()=>{y.kind==="dir"?i(N):y.kind==="file"&&d(N)},onKeyDown:k=>{k.key==="Enter"&&k.currentTarget.click()},style:{display:"flex",alignItems:"center",gap:6,padding:"2px 10px",fontSize:12,lineHeight:"20px",cursor:y.kind==="other"?"default":"pointer",background:S?Ae(o,18):"transparent",color:y.kind==="other"?p.faint:p.text}},e(rr,{kind:y.kind}),e("span",{style:{flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:y.kind==="dir"?600:400}},y.name),y.kind==="file"?e("span",{style:{color:p.faint,fontSize:11,flex:"none"}},Je(y.size)):null,e("span",{style:{color:p.faint,fontSize:11,fontFamily:Ce,flex:"none"}},ar(y.mtime)))}),v!==void 0&&v.truncated?e("div",{style:{fontSize:11,color:p.warn,padding:"4px 10px"}},`只显示前 ${v.entries.length} 项（共 ${v.total} 项）`):null);return e(ce,{dataKey:t.id,accent:o,grow:!0,title:t.title,actions:e("span",{style:{display:"flex",gap:6,alignItems:"center"}},e(x,{onClick:()=>i(u),disabled:u===void 0,title:"上一级目录"},"↑ 上级"),e(x,{onClick:()=>m(y=>y+1),disabled:T},T?"…":"刷新"))},e("div",{style:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:2,padding:"4px 10px",fontSize:12,borderBottom:`1px solid ${p.border}`}},...c.map((y,N)=>e("span",{key:y.path,style:{display:"inline-flex",alignItems:"center",gap:2}},N===0?null:e("span",{style:{color:p.faint}},"/"),e("button",{type:"button","data-workbench-panel-crumb":y.path,onClick:()=>i(y.path),disabled:y.path===s,style:{font:"inherit",border:"none",background:"transparent",padding:"0 3px",borderRadius:4,cursor:y.path===s?"default":"pointer",color:y.path===s?p.text:p.accent,fontWeight:y.path===s?600:400}},y.label)))),e("div",{style:{flex:1,minHeight:0,display:"grid",gridTemplateColumns:l===void 0?"1fr":"minmax(200px, 2fr) minmax(0, 3fr)"}},e("div",{style:{display:"flex",flexDirection:"column",minWidth:0,minHeight:0}},R),l===void 0?null:e(ir,{key:l,project:n,file:l,accent:o,onClose:()=>d(void 0)})))}function lr({panel:t,project:n,accent:o}){const[r,s]=$({result:void 0,error:void 0,busy:!0}),i=ge(async()=>{s(g=>({...g,busy:!0}));try{const g=await F(ze(Xo,{id:n.id,panel:t.id}));s({result:g,error:void 0,busy:!1})}catch(g){s({result:void 0,error:Ie(g),busy:!1})}},[n.id,t.id]);J(()=>{i();const g=setInterval(()=>{i()},er);return()=>clearInterval(g)},[i]);const{result:l,error:d,busy:b}=r,m=l===void 0?d===void 0?p.faint:p.error:l.ok?p.ok:p.error,w=d!==void 0?`检查失败：${d}`:l===void 0?"检查中…":"status"in l?`HTTP ${l.status} · ${l.ms}ms${l.ok?" · 在线":""}`:l.error;return e(ce,{dataKey:t.id,accent:o,grow:!0,title:t.title,actions:e("span",{style:{display:"flex",gap:6}},e(x,{onClick:()=>{i()},disabled:b,title:"重新检查"},b?"…":"检查"),e(x,{primary:!0,onClick:()=>window.open(t.url,"_blank","noopener,noreferrer"),title:t.url},"打开"))},e("div",{style:{padding:"10px 12px",display:"flex",flexDirection:"column",gap:4}},e("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13}},e(Ba,{tone:m,title:w}),e("span",{"data-workbench-panel-url-status":l===void 0?d===void 0?"pending":"error":"status"in l?String(l.status):"error",style:{color:m===p.faint?p.muted:m,fontFamily:Ce,fontSize:12}},w)),e("div",{title:t.url,style:{fontSize:11,color:p.faint,fontFamily:Ce,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},t.url)))}function dr({panel:t,accent:n}){const[o,r]=$({data:void 0,error:void 0,at:0}),s=ge(async()=>{try{const b=await F(Qo);r({data:b,error:void 0,at:Date.now()})}catch(b){r(m=>({...m,error:Ie(b)}))}},[]);J(()=>{s();const b=setInterval(()=>{s()},Zo);return()=>clearInterval(b)},[s]);const{data:i,error:l,at:d}=o;return e(ce,{dataKey:t.id,accent:n,grow:!0,title:t.title,actions:d>0?e("span",{style:{fontSize:11,color:p.faint}},`每 10 秒刷新 · ${new Date(d).toLocaleTimeString()}`):null},e("div",{style:{padding:"10px 12px",display:"flex",flexDirection:"column",gap:8}},l!==void 0?e("div",{style:{fontSize:12,color:p.error}},`读取失败：${l}`):null,i===void 0?l===void 0?e("div",{style:{fontSize:12,color:p.muted}},"加载中…"):null:e("div",{style:{display:"flex",flexDirection:"column",gap:8}},e("div",{style:{fontSize:12,color:p.muted,display:"flex",gap:8,flexWrap:"wrap"}},e("span",{style:{fontWeight:600,color:p.text,fontFamily:Ce}},i.hostname),e("span",null,`${i.platform} ${i.release||""}`.trim()),e("span",null,`运行 ${tr(i.uptimeSec)}`)),e(Na,{label:"CPU",percent:i.cpuPercent,detail:i.cpuCount?`${i.cpuCount} 核`:""}),e(Na,{label:"内存",percent:i.memPercent}),i.disk===null?e("div",{style:{fontSize:12,color:p.faint}},"磁盘：无法读取"):e(Na,{label:"磁盘",percent:i.disk.percent,detail:`剩余 ${Je(i.disk.freeBytes)} / ${Je(i.disk.totalBytes)}`}))))}function Tt(t){let n=!1;try{n=new URL(t,window.location.href).origin===window.location.origin}catch{n=!1}return`allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox${n?"":" allow-same-origin"}`}function cr({panel:t,accent:n}){const[o,r]=$(0);return e(ce,{dataKey:t.id,accent:n,grow:!0,title:t.title,actions:e("span",{style:{display:"flex",gap:6}},e(x,{onClick:()=>r(s=>s+1)},"重载"),e(x,{primary:!0,onClick:()=>window.open(t.url,"_blank","noopener,noreferrer"),title:t.url},"打开"))},e("div",{style:{flex:1,minHeight:0,display:"flex",flexDirection:"column"}},e("iframe",{key:o,src:t.url,title:t.title,sandbox:Tt(t.url),referrerPolicy:"no-referrer",loading:"lazy",style:{flex:1,minHeight:0,width:"100%",border:"none",background:"#fff"}}),e("div",{style:{padding:"2px 10px",fontSize:11,color:p.faint,borderTop:`1px solid ${p.border}`}},"页面空白时，多半是对方禁止嵌入，点“打开”在新标签页查看。")))}function br({panel:t,accent:n}){const[o,r]=$("0.6"),[s,i]=$(0),l=Number(o);return e(ce,{dataKey:t.id,accent:n,title:`${t.title} · ${t.width}×${t.height}`,actions:e("span",{style:{display:"flex",gap:6,alignItems:"center"}},e(Ze,{options:[{value:"0.5",label:"50%"},{value:"0.6",label:"60%"},{value:"0.8",label:"80%"},{value:"1",label:"100%"}],value:o,onChange:r}),e(x,{onClick:()=>i(b=>b+1)},"重载"),e(x,{primary:!0,onClick:()=>window.open(t.url,"_blank","noopener,noreferrer"),title:t.url},"打开"))},e("div",{style:{padding:12,display:"flex",justifyContent:"center",overflow:"auto"}},e("div",{style:{width:t.width*l,height:t.height*l,padding:10,borderRadius:28,flex:"none",background:"#111",border:`1px solid ${Ae(n,50)}`,boxShadow:`0 0 0 3px ${Ae(n,12)}`}},e("div",{style:{width:t.width*l,height:t.height*l,overflow:"hidden",borderRadius:18,background:"#fff"}},e("iframe",{key:s,src:t.url,title:t.title,sandbox:Tt(t.url),referrerPolicy:"no-referrer",loading:"lazy",style:{width:t.width,height:t.height,border:"none",transform:`scale(${l})`,transformOrigin:"0 0"}})))))}function wr({panel:t,accent:n}){return e(ce,{dataKey:t.id,accent:n,grow:!0,title:t.title},e("div",{style:{padding:"10px 12px",display:"flex",alignItems:"center",gap:8}},e("code",{title:t.path,style:{flex:1,minWidth:0,fontFamily:Ce,fontSize:12,padding:"2px 6px",borderRadius:4,background:p.layer,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},t.path),e(St,{text:t.path,label:"复制",attrs:{"data-workbench-panel-copy":t.id}})))}const hr={files:{gridColumn:"1 / -1",height:380},iframe:{gridColumn:"1 / -1",height:480},"phone-preview":{},"quick-link":{},"server-status":{},"copy-path":{}};function ur({panel:t,project:n,accent:o}){return t.type==="files"?e(sr,{panel:t,project:n,accent:o}):t.type==="quick-link"?e(lr,{panel:t,project:n,accent:o}):t.type==="server-status"?e(dr,{panel:t,accent:o}):t.type==="iframe"?e(cr,{panel:t,accent:o}):t.type==="phone-preview"?e(br,{panel:t,accent:o}):t.type==="copy-path"?e(wr,{panel:t,accent:o}):null}function mr({project:t,accent:n}){const[o,r]=$({data:void 0,error:void 0,loading:!0}),[s,i]=$({}),[l,d]=$(!1),b=ge(async()=>{r(u=>({...u,loading:!0}));try{const u=await F(ze(qo,{id:t.id}));r({data:u,error:void 0,loading:!1}),i(v=>Object.fromEntries(u.panels.map(I=>[I.id,I.id in v?v[I.id]:I.enabled])))}catch(u){r(v=>({...v,error:Ie(u),loading:!1}))}},[t.id]);J(()=>{r({data:void 0,error:void 0,loading:!0}),i({}),b()},[b]);const{data:m,error:w,loading:g}=o,h=m?m.panels:[],f=h.filter(u=>s[u.id]),c=m?m.problems:[];return e("div",{"data-workbench-panels":t.id,style:{display:"flex",flexDirection:"column",gap:10,minWidth:0}},e("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}},e("span",{style:{fontSize:13,fontWeight:600,marginRight:4}},"面板"),...h.map(u=>e(or,{key:u.id,panel:u,accent:n,on:!!s[u.id],onChange:v=>i(I=>({...I,[u.id]:v}))})),e("span",{style:{flex:1}}),m&&m.source==="default"?e("span",{style:{fontSize:11,color:p.faint},title:`在项目里新建 ${m.file} 可自定义面板`},"默认面板"):null,c.length>0?e(x,{onClick:()=>d(u=>!u),attrs:{"data-workbench-panel-problems":String(c.length)}},`配置问题 ${c.length}`):null,e(x,{onClick:()=>{b()},disabled:g,title:"重新读取面板配置"},g?"…":"重读配置")),w!==void 0?e("div",{style:{fontSize:12,color:p.error}},`面板配置读取失败：${w}`):null,l&&c.length>0?e("div",{style:{fontSize:12,color:p.warn,borderLeft:`3px solid ${p.warn}`,paddingLeft:8}},e("div",{style:{color:p.muted}},m?m.file:""),...c.map((u,v)=>e("div",{key:v},`Δ ${u}`))):null,m!==void 0&&h.length===0?e("div",{style:{fontSize:12,color:p.faint}},"没有可用的面板。"):null,m!==void 0&&h.length>0&&f.length===0?e("div",{style:{fontSize:12,color:p.faint}},"面板都已关闭，点上方开关打开。"):null,f.length===0?null:e("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))",gap:12,alignItems:"stretch"}},...f.map(u=>{const v=hr[u.type]||{};return e("div",{key:`${t.id}:${u.id}`,"data-workbench-panel-type":u.type,style:{display:"flex",flexDirection:"column",minWidth:0,gridColumn:v.gridColumn,height:v.height}},e(ur,{panel:u,project:t,accent:n}))})))}const Et=new Map;let It={kind:"home"};function pr({faces:t,SessionProvider:n,renderSlot:o}){const[{data:r,error:s,loading:i},l]=ao(),[d,b]=$(It),m=z=>{It=z,b(z)},w=ye(t.workspaces.subscribe,t.workspaces.getSnapshot),g=ye(t.sessions.subscribe,t.sessions.getSnapshot),h=r?r.projects:[],f=h.map(z=>sa(z.workspaceId,w,g)),c=(r&&r.closedProjects?r.closedProjects:[]).map(z=>sa(z.workspaceId,w,g)),u=f.reduce((z,A)=>z+A.filter(W=>W.running).length,0),v=r&&r.hub?sa(r.hub.workspaceId,w,g):[],I=d.kind==="project"?h.findIndex(z=>z.id===d.id):-1,T=oo(),R=uo(),y=z=>{fa=z,m({kind:"home"})},{theme:N,zoom:S}=Te();ia.clear();const k=(z,A)=>{const W=(w.items||[]).find(O=>O.workspaceId===z);if(W!==void 0)for(const O of W.sessionIds)ia.set(O,A)};for(const z of h)k(z.workspaceId,z.id);return r&&r.hub&&k(r.hub.workspaceId,"hub"),e("div",{"data-dsh-plugin":"workbench",translate:"no",className:"notranslate"},e("div",{className:"wb","data-wb-theme":N},e("div",{className:"wb-zoom",style:S===100?void 0:{zoom:S/100}},I===-1?e(Pr,{data:r,projects:h,perProject:f,running:u,hubSessions:v,faces:t,reload:l,error:s,loading:i,SessionProvider:n,renderSlot:o,health:T,backups:R,onEnter:z=>m({kind:"project",id:z})}):e(Wr,{project:h[I],index:I,projects:h,perProject:f,faces:t,SessionProvider:n,renderSlot:o,data:r,health:T,backups:R,openSystem:y,onHome:()=>m({kind:"home"}),onEnter:z=>m({kind:"project",id:z}),reloadOverview:l}),e(Oo,{projects:h,faces:t}),e(Eo,{projects:h,faces:t}),e(yo,{data:r,perProject:f,closedSessions:c})),e(Do,{page:I===-1?"home":"project",ready:r!==void 0})))}me.push(`
/* home: page frame — only the left column scrolls, the page itself never does */
.wb .wb-home-shell { flex: 1; min-height: 0; min-width: 0; display: grid; gap: var(--wb-gap); grid-template-columns: minmax(0, 1fr) clamp(${a(22)}, 27cqi, ${a(36)}); }
.wb .wb-home.no-hub .wb-home-shell, .wb .wb-home.hub-hidden .wb-home-shell { grid-template-columns: minmax(0, 1fr); }
.wb .wb-home.hub-hidden .wb-chat { display: none; }
.wb .wb-home-left { position: relative; min-height: 0; min-width: 0; display: flex; flex-direction: column; gap: var(--wb-gap); padding-right: ${a(.25)}; }
.wb .wb-home-left > * { flex: none; }
.wb .wb-chat { min-height: 0; min-width: 0; display: flex; flex-direction: column; }
.wb .wb-home-error { display: inline-flex; align-items: center; gap: ${a(.3)}; min-width: 0; max-width: ${a(18)}; font-size: ${a(.8)}; color: var(--wb-err); }
.wb .wb-home-empty { font-size: ${a(.88)}; color: var(--wb-muted); padding: ${a(.9)} ${a(1.1)}; }
.wb .wb-home-hint { font-size: ${a(.86)}; color: var(--wb-faint); }

/* home: command deck header */
.wb .wb-home-hero { position: relative; overflow: hidden; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--wb-gap); align-items: center; padding: ${a(1.4)} ${a(1.6)}; }
.wb .wb-home-hero::after { content: ""; position: absolute; right: ${a(-6)}; top: ${a(-8)}; width: ${a(22)}; height: ${a(22)}; border-radius: 50%; background: radial-gradient(circle, rgba(91, 157, 255, 0.22), transparent 65%); pointer-events: none; }
.wb .wb-home-hero-text { position: relative; z-index: 1; min-width: 0; }
.wb .wb-home-hero h1 { font-size: ${a(1.7)}; line-height: 1.3; margin: ${a(.35)} 0 ${a(.3)}; font-weight: 700; letter-spacing: 0.01em; }
.wb .wb-home-hero h1 em { font-style: normal; display: inline-flex; align-items: center; gap: ${a(.25)}; color: var(--wb-warn); text-shadow: 0 0 ${a(1.2)} rgba(251, 191, 36, 0.35); }
.wb .wb-home-hero h1 em.ok { color: var(--wb-ok); text-shadow: 0 0 ${a(1.2)} rgba(52, 211, 153, 0.3); }
.wb .wb-home-hero h1 em svg { width: 0.8em; height: 0.8em; }
.wb .wb-home-hero .sub { color: var(--wb-muted); font-size: ${a(.92)}; }
.wb .wb-home-kpis { position: relative; z-index: 1; display: flex; align-items: center; gap: clamp(${a(1)}, 2cqi, ${a(2.4)}); }
.wb .wb-home-kpis .wb-sep { height: ${a(2.6)}; }
.wb .wb-home-kpi { display: flex; flex-direction: column; gap: ${a(.2)}; min-width: ${a(4.5)}; }
.wb .wb-home-kpi b { font-size: ${a(2.2)}; font-weight: 650; line-height: 1; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; color: var(--wb-text); }
.wb .wb-home-kpi > span { display: inline-flex; align-items: center; gap: ${a(.3)}; font-size: ${a(.8)}; color: var(--wb-muted); white-space: nowrap; }
.wb .wb-home-kpi.warn b { color: var(--wb-warn); text-shadow: 0 0 ${a(1)} rgba(251, 191, 36, 0.35); }
.wb .wb-home-kpi.warn > span svg { color: var(--wb-warn); }
.wb .wb-home-kpi.ok > span svg { color: var(--wb-ok); }
.wb .wb-home-ring { width: ${a(3.6)}; height: ${a(3.6)}; flex: none; }
.wb .wb-home-ring .track { stroke: rgba(148, 166, 204, 0.15); }
.wb .wb-home-ring .value { stroke: var(--wb-accent); filter: drop-shadow(0 0 ${a(.2)} var(--wb-accent)); }
.wb .wb-home-ring text { fill: var(--wb-text); font-weight: 600; }

/* home: waiting for your decision */
.wb .wb-home-decide { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${a(19)}), 1fr)); gap: ${a(.75)}; }
.wb .wb-home-decision {
  position: relative; display: flex; flex-direction: column; gap: ${a(.5)}; min-width: 0; padding: ${a(.9)} ${a(1)} ${a(.85)} ${a(1.15)}; border-radius: var(--wb-radius-s); cursor: pointer; color: var(--wb-text);
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.09), rgba(15, 23, 43, 0.5) 60%); border: 1px solid rgba(251, 191, 36, 0.22); transition: border-color .15s, transform .15s;
}
.wb .wb-home-decision:hover, .wb .wb-home-decision:focus-visible { border-color: rgba(251, 191, 36, 0.5); transform: translateY(${a(-.08)}); outline: none; }
.wb .wb-home-decision::before { content: ""; position: absolute; left: 0; top: ${a(.8)}; bottom: ${a(.8)}; width: ${a(.2)}; border-radius: 0 ${a(.2)} ${a(.2)} 0; background: var(--wb-warn); box-shadow: 0 0 ${a(.6)} var(--wb-warn); }
.wb .wb-home-decision .who { display: flex; align-items: center; gap: ${a(.45)}; min-width: 0; font-size: ${a(.8)}; color: var(--wb-muted); }
.wb .wb-home-decision .who i { width: ${a(.5)}; height: ${a(.5)}; border-radius: ${a(.15)}; background: var(--c); box-shadow: 0 0 ${a(.5)} var(--c); flex: none; }
.wb .wb-home-decision .what { font-size: ${a(.92)}; line-height: 1.55; }
.wb .wb-home-decision .go { display: inline-flex; align-items: center; gap: ${a(.2)}; margin-top: auto; font-size: ${a(.78)}; color: var(--wb-warn); }

/* home: project scene cards */
.wb .wb-home-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${a(20)}), 1fr)); gap: var(--wb-gap); }
.wb .wb-home-card {
  position: relative; display: flex; flex-direction: column; gap: ${a(.85)}; min-width: 0; min-height: ${a(15)}; padding: ${a(1.15)} ${a(1.2)} ${a(1)}; border-radius: var(--wb-radius); cursor: pointer; overflow: hidden; color: var(--wb-text);
  background: radial-gradient(${a(18)} ${a(10)} at 100% 0%, color-mix(in srgb, var(--c) 20%, transparent), transparent 70%), var(--wb-panel);
  border: 1px solid color-mix(in srgb, var(--c) 28%, var(--wb-line)); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  transition: border-color .18s, transform .18s, box-shadow .18s;
}
.wb .wb-home-card:hover, .wb .wb-home-card:focus-visible { border-color: color-mix(in srgb, var(--c) 70%, transparent); transform: translateY(${a(-.14)}); box-shadow: 0 ${a(1.2)} ${a(2.6)} ${a(-1.4)} var(--c); outline: none; }
.wb .wb-home-enter { position: absolute; right: ${a(1)}; top: ${a(1.2)}; display: inline-flex; align-items: center; gap: ${a(.2)}; font-size: ${a(.78)}; color: var(--wb-text); opacity: 0; transition: opacity .18s; }
.wb .wb-home-enter svg { color: var(--c); }
.wb .wb-home-card:hover .wb-home-enter, .wb .wb-home-card:focus-visible .wb-home-enter { opacity: 1; }
.wb .wb-home-card-top { display: flex; align-items: center; gap: ${a(.75)}; min-width: 0; padding-right: ${a(3)}; }
.wb .wb-home-badge {
  width: ${a(2.7)}; height: ${a(2.7)}; border-radius: ${a(.75)}; display: grid; place-items: center; flex: none; font-family: var(--wb-mono); font-weight: 700; font-size: ${a(.85)};
  color: color-mix(in srgb, var(--c) 75%, var(--wb-text)); border: 1px solid color-mix(in srgb, var(--c) 50%, transparent);
  background: linear-gradient(145deg, color-mix(in srgb, var(--c) 26%, transparent), color-mix(in srgb, var(--c) 6%, transparent)); box-shadow: 0 0 ${a(1.2)} ${a(-.4)} var(--c);
}
.wb .wb-home-card-id { min-width: 0; }
.wb .wb-home-card-name { font-size: ${a(1.2)}; font-weight: 680; }
.wb .wb-home-card-summary { font-size: ${a(.82)}; color: var(--wb-muted); margin-top: ${a(.15)}; }
.wb .wb-home-report { display: flex; align-items: center; gap: ${a(.5)}; min-width: 0; font-size: ${a(.86)}; }
.wb .wb-home-next { display: flex; gap: ${a(.55)}; align-items: flex-start; min-width: 0; font-size: ${a(.9)}; line-height: 1.55; padding: ${a(.7)} ${a(.8)}; border-radius: ${a(.6)}; background: rgba(5, 9, 19, 0.35); border: 1px solid var(--wb-line); }
.wb .wb-home-next > svg { color: var(--wb-accent); margin-top: ${a(.3)}; flex: none; }
.wb .wb-home-next .more, .wb .wb-home-next.empty { color: var(--wb-faint); }
.wb .wb-home-warning { display: flex; align-items: center; gap: ${a(.3)}; font-size: ${a(.8)}; color: var(--wb-warn); }
.wb .wb-home-foot { margin-top: auto; display: flex; align-items: center; flex-wrap: wrap; gap: ${a(.4)} ${a(.9)}; font-size: ${a(.8)}; color: var(--wb-muted); }
.wb .wb-home-foot .item { display: inline-flex; align-items: center; gap: ${a(.3)}; white-space: nowrap; }
.wb .wb-home-foot .item.warn { color: var(--wb-warn); }
.wb .wb-home-foot .live { width: ${a(.45)}; height: ${a(.45)}; border-radius: 50%; background: var(--wb-ok); box-shadow: 0 0 ${a(.4)} var(--wb-ok); flex: none; }
.wb .wb-home-bar { flex: 1 1 ${a(3)}; min-width: ${a(3)}; height: ${a(.28)}; border-radius: ${a(.14)}; background: rgba(148, 166, 204, 0.14); overflow: hidden; }
.wb .wb-home-bar i { display: block; height: 100%; border-radius: ${a(.14)}; background: var(--c); box-shadow: 0 0 ${a(.5)} var(--c); }

/* home: unregistered project directories */
.wb .wb-home-problems { padding: ${a(.8)} ${a(1)}; border-radius: var(--wb-radius-s); border: 1px solid color-mix(in srgb, var(--wb-warn) 30%, var(--wb-line)); background: color-mix(in srgb, var(--wb-warn) 6%, transparent); }
.wb .wb-home-problems .head { display: flex; align-items: center; gap: ${a(.35)}; margin-bottom: ${a(.4)}; font-size: ${a(.9)}; font-weight: 600; color: var(--wb-warn); }
.wb .wb-home-problems .row { font-size: ${a(.82)}; color: var(--wb-muted); padding: ${a(.15)} 0; word-break: break-word; }
.wb .wb-home-problems code { font-family: var(--wb-mono); color: var(--wb-text); }

/* home: recent progress + system */
.wb .wb-home-lower { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: var(--wb-gap); min-width: 0; }
.wb .wb-home-system { display: contents; }
.wb .wb-home-feed, .wb .wb-home-sys { padding: ${a(1)} ${a(1.2)}; min-width: 0; }
.wb .wb-home-tl { position: relative; display: flex; flex-direction: column; gap: ${a(.9)}; padding-left: ${a(1.2)}; }
.wb .wb-home-tl::before { content: ""; position: absolute; left: ${a(.3)}; top: ${a(.4)}; bottom: ${a(.4)}; width: 1px; background: linear-gradient(var(--wb-line-2), transparent); }
.wb .wb-home-ev { position: relative; display: grid; grid-template-columns: ${a(5.2)} auto minmax(0, 1fr); gap: ${a(.7)}; align-items: baseline; font-size: ${a(.86)}; }
.wb .wb-home-ev.link { cursor: pointer; }
.wb .wb-home-ev.link:hover .p, .wb .wb-home-ev.link:focus-visible .p { text-decoration: underline; text-underline-offset: ${a(.2)}; }
.wb .wb-home-ev:focus-visible { outline: none; }
.wb .wb-home-ev::before { content: ""; position: absolute; left: ${a(-1.08)}; top: ${a(.38)}; width: ${a(.5)}; height: ${a(.5)}; border-radius: 50%; background: var(--c); box-shadow: 0 0 ${a(.6)} var(--c); }
.wb .wb-home-ev .t { color: var(--wb-faint); font-variant-numeric: tabular-nums; font-size: ${a(.8)}; white-space: nowrap; }
.wb .wb-home-ev .p { font-weight: 600; white-space: nowrap; }
.wb .wb-home-ev .d { display: flex; flex-wrap: wrap; gap: ${a(.3)} ${a(.7)}; min-width: 0; align-items: baseline; color: var(--wb-text); }
.wb .wb-home-ev .part { display: inline-flex; align-items: baseline; gap: ${a(.4)}; min-width: 0; max-width: 100%; }
.wb .wb-home-sys { display: flex; flex-direction: column; gap: ${a(.55)}; }
.wb .wb-home-sys .wb-h { margin-bottom: ${a(.35)}; }
.wb .wb-home-sysrow {
  display: flex; align-items: center; gap: ${a(.75)}; width: 100%; min-width: 0; padding: ${a(.6)} ${a(.75)}; border-radius: ${a(.6)}; cursor: pointer; text-align: left;
  font: inherit; font-size: ${a(.88)}; color: var(--wb-text); background: var(--wb-panel-2); border: 1px solid var(--wb-line); transition: border-color .15s, background .15s;
}
.wb .wb-home-sysrow:hover { border-color: var(--wb-line-2); }
.wb .wb-home-sysrow.active { border-color: color-mix(in srgb, var(--t) 50%, transparent); background: color-mix(in srgb, var(--t) 9%, var(--wb-panel-2)); }
.wb .wb-home-sysrow .ic { width: ${a(2)}; height: ${a(2)}; border-radius: ${a(.55)}; display: grid; place-items: center; flex: none; color: var(--t); background: color-mix(in srgb, var(--t) 14%, transparent); }
.wb .wb-home-sysrow .name { white-space: nowrap; flex: none; }
.wb .wb-home-sysrow .v { margin-left: auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: ${a(.8)}; color: var(--wb-muted); }
.wb .wb-home-sysrow .chev { display: inline-flex; flex: none; color: var(--wb-faint); transition: transform .15s; }
.wb .wb-home-sysrow.active .chev { transform: rotate(90deg); }
.wb .wb-home-sysbody { grid-column: 1 / -1; min-width: 0; padding: ${a(1)} ${a(1.2)}; }
.wb .wb-home-sysbody-head { display: flex; align-items: center; gap: ${a(.5)}; margin-bottom: ${a(.75)}; font-size: ${a(.95)}; font-weight: 650; }
.wb .wb-home-sysbody-head > svg { color: var(--wb-accent); }
.wb .wb-home-sysnote { font-size: ${a(.82)}; color: var(--wb-muted); margin-bottom: ${a(.6)}; }
.wb .wb-home-hubgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, ${a(22)}), 1fr)); gap: ${a(.9)}; align-items: start; }
.wb .wb-home-hubmem { height: ${a(28)}; min-height: 0; display: flex; flex-direction: column; }

@container (max-width: 1280px) { .wb .wb-home-lower { grid-template-columns: minmax(0, 1fr); } }
/* narrower than 1100: the hub chat becomes a drawer sliding in from the right edge of .wb (position: relative) */
@container (max-width: 1100px) {
  .wb .wb-home .wb-home-shell { grid-template-columns: minmax(0, 1fr); }
  .wb .wb-home .wb-chat, .wb .wb-home.hub-hidden .wb-chat {
    display: flex; position: absolute; z-index: 5; right: var(--wb-gap); bottom: var(--wb-gap);
    top: calc(var(--wb-home-drawer-top, ${a(4)}) + var(--wb-gap)); width: min(${a(30)}, calc(100% - var(--wb-gap) * 2));
    transform: translateX(calc(100% + var(--wb-gap) + ${a(1)})); visibility: hidden; transition: transform .25s, visibility 0s linear .25s;
  }
  .wb .wb-home.hub-open .wb-chat { transform: none; visibility: visible; transition: transform .25s; }
  .wb .wb-home .wb-chat > .wb-glass { background: color-mix(in srgb, var(--wb-solid) 92%, transparent); box-shadow: 0 ${a(1)} ${a(3)} rgba(0, 0, 0, 0.6); }
}
@container (max-width: 760px) {
  .wb .wb-home-hero { grid-template-columns: minmax(0, 1fr); }
  .wb .wb-home-kpis { flex-wrap: wrap; }
}
`);let Ot=!1;const fr=1100;function aa({title:t,hint:n,children:o}){return e("div",{className:"wb-h"},e("h2",null,t),n?e("span",{className:"hint"},n):null,o?e("span",{className:"more"},o):null)}function qe({value:t,label:n,icon:o,tone:r,hint:s}){return e("div",{className:`wb-home-kpi${r?` ${r}`:""}`,title:s},e("b",null,t),e("span",null,e(j,{name:o,size:"1em"}),n))}function gr({done:t,total:n}){const o=n===0?0:t/n,r=15.5,s=2*Math.PI*r;return e("svg",{className:"wb-home-ring",viewBox:"0 0 36 36",role:"img","aria-label":`待办完成 ${Math.round(o*100)}%`},e("title",null,`待办完成 ${t} / ${n}`),e("circle",{className:"track",cx:18,cy:18,r,fill:"none",strokeWidth:3}),e("circle",{className:"value",cx:18,cy:18,r,fill:"none",strokeWidth:3,strokeLinecap:"round",strokeDasharray:`${(s*o).toFixed(1)} ${s.toFixed(1)}`,transform:"rotate(-90 18 18)"}),e("text",{x:18,y:21,textAnchor:"middle",fontSize:9},`${Math.round(o*100)}%`))}function vr(t){return`${t.getMonth()+1} 月 ${t.getDate()} 日 · 周${"日一二三四五六"[t.getDay()]}`}function yr({projects:t,totals:n,running:o,blockedNames:r,hubHere:s}){const i=t.length,l=n.blocked,d=s?"在右侧全局会话":"在全局会话里";let b,m;return i===0?(b="还没有项目",m="点右上角「新建项目」，或在 projects/<目录>/.workbench/project.json 声明一个项目后刷新。"):l>0?(b=[`${i} 个项目在推进，`,e("em",{key:"n"},e(j,{name:"alert",size:"1em"}),`${l} 处`),"等你拍板"],m=`全局会话开场会读到全部交接；需要哪个项目动手，${d}直接派单。`):(b=[`${i} 个项目在推进，`,e("em",{key:"n",className:"ok"},e(j,{name:"check",size:"1em"}),"一切顺利")],m=`各项目 §0 里没有阻塞；需要哪个项目动手，${d}直接派单。`),e("section",{className:"wb-home-hero wb-glass","data-workbench-hero":""},e("div",{className:"wb-home-hero-text"},e("div",{className:"wb-eyebrow"},`指挥舱 · ${vr(new Date)}`),e("h1",null,b),e("div",{className:"sub"},m)),e("div",{className:"wb-home-kpis","data-workbench-stats":""},e(qe,{value:i,label:"项目",icon:"grid"}),e("span",{className:"wb-sep"}),e(qe,{value:n.open,label:"未完成待办",icon:"check",hint:`已完成 ${n.done} 项`}),e("span",{className:"wb-sep"}),e(qe,{value:l,label:"阻塞",icon:"alert",tone:l>0?"warn":void 0,hint:r||"没有阻塞"}),e("span",{className:"wb-sep"}),e(qe,{value:o,label:"运行中会话",icon:"chat",tone:o>0?"ok":void 0}),n.unread>0?e("span",{className:"wb-sep"}):null,n.unread>0?e(qe,{value:n.unread,label:"新进展",icon:"bell",hint:"项目推给全局会话的新进展，全局会话下一轮自动带上"}):null,e(gr,{done:n.done,total:n.open+n.done})))}function Le(t){return n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),t())}}function kr({projects:t,onEnter:n}){const o=t.map((r,s)=>({project:r,index:s,block:we(r,"阻塞","卡点")})).filter(r=>pe(r.block));return o.length===0?null:e("section",{"data-workbench-decisions":String(o.length)},e(aa,{title:"等你拍板",hint:"各项目 §0 里的阻塞，处理掉就从这里消失"}),e("div",{className:"wb-home-decide"},...o.map(({project:r,index:s,block:i})=>e("div",{key:r.id,role:"button",tabIndex:0,title:i,className:"wb-home-decision",style:{"--c":ie(r,s)},"data-workbench-decision":r.id,onClick:()=>n(r.id),onKeyDown:Le(()=>n(r.id))},e("div",{className:"who"},e("i",{"aria-hidden":!0}),e("span",{className:"wb-clamp1"},r.code?`${r.code} · ${r.name}`:r.name),e("span",{className:"wb-spacer"}),e(Qe,{label:"阻塞"})),e("div",{className:"what wb-clamp2"},i),e("div",{className:"go"},"进入项目处理",e(j,{name:"chevron",size:"0.9em"}))))))}function $r({project:t,accent:n,sessions:o,onEnter:r,menu:s,drag:i}){const l=o||[],d=l[0],b=l.filter(N=>N.running).length,m=we(t,"汇报"),w=we(t,"进行中"),g=we(t,"下一步"),h=we(t,"阻塞","卡点"),f=pe(h),c=g===void 0||g===""?void 0:Wa(g),u=t.todos.doneCount,v=t.todos.openCount+u,I=v===0?0:Math.round(u/v*100),T=t.inbox?t.inbox.unread:0,R=(t.handoffFields||[]).some(N=>N.label!=="");let y;return c!==void 0?y=e("div",{className:"wb-home-next"},e(j,{name:"arrow",size:"1em"}),e("span",{className:"wb-clamp2"},c.first,c.more>0?e("span",{className:"more"},`（另 ${c.more} 项）`):null)):w!==void 0&&w!==""?y=e("div",{className:"wb-home-next"},e(Qe,{label:"进行中"}),e("span",{className:"wb-clamp2"},w)):R||t.handoff===""?y=e("div",{className:"wb-home-next empty"},t.handoff===""?"（§0 交接为空）":"（§0 里没写下一步）"):y=e("div",{className:"wb-home-next"},e("span",{className:"wb-clamp3"},t.handoff)),e("div",{"data-workbench-project":t.id,role:"button",tabIndex:0,title:t.handoff||t.name,className:`wb-home-card${i?i.className:""}`,style:{"--c":n},onClick:r,onKeyDown:Le(r),...i?i.props:{}},i?i.grip:null,e("span",{className:"wb-home-enter","aria-hidden":!0},"进入",e(j,{name:"chevron",size:"0.9em"})),e("div",{className:"wb-home-card-top"},e("span",{className:"wb-home-badge","aria-hidden":!0},t.code||t.name.slice(0,1)),e("div",{className:"wb-home-card-id"},e("div",{className:"wb-home-card-name wb-clamp1"},t.name),t.summary?e("div",{className:"wb-home-card-summary wb-clamp1"},t.summary):null),s||null),pe(m)?e("div",{className:"wb-home-report"},e(Qe,{label:"汇报"}),e("span",{className:"wb-clamp1"},m)):null,y,...(t.warnings||[]).map((N,S)=>e("div",{key:`w${S}`,className:"wb-home-warning"},e(j,{name:"alert",size:"1em"}),N)),e("div",{className:"wb-home-foot"},e("span",{className:"wb-home-bar",title:`待办 ${t.todos.openCount} 项未完成，${u} 项已完成`},e("i",{style:{width:`${I}%`}})),e("span",{className:"item",title:"已完成 / 全部待办"},e(j,{name:"check",size:"1em"}),`${u}/${v}`),f?e("span",{className:"item warn",title:h},e(j,{name:"alert",size:"1em"}),"阻塞"):null,T>0?e("span",{className:"item",title:`待接收任务 ${T} 条：该项目会话下次发言时送达`},e(j,{name:"bell",size:"1em"}),T):null,b>0?e("span",{className:"item",title:`${b} 个会话运行中`},e("i",{className:"live","aria-hidden":!0}),"运行中"):null,e("span",{className:"item",title:d?d.displayTitle||"":"暂无会话"},e(j,{name:"chat",size:"1em"}),l.length===0?"0":`${l.length} · ${Ee(d.updatedAt)}`)))}function Rt({monthly:t,projects:n}){if(!t||t.rows.length===0)return null;const o=s=>{const i=n.find(l=>l.id===s);return i?ba(i):s},r=t.months.map(s=>`${Number(s.slice(5))}月`);return e("div",{className:"wb-progress-monthly","data-workbench-progress-monthly":"",title:"每个项目每月记了几条动态（§0 有变化的轮数），看哪个项目最近在推进"},e("span",{className:"k"},`动态条数（${r.join(" / ")}）`),...t.rows.map(s=>e("span",{key:s.id,className:"v"},e("b",null,o(s.id)),` ${s.counts.join(" / ")}`)))}function xr({entries:t,projects:n,onEnter:o}){return!t||t.length===0?e("div",{className:"wb-home-hint"},"还没有动态：项目会话每轮结束、岗位每次答完时，§0 有变化就会记一条。"):e("div",{className:"wb-home-tl","data-workbench-progress":String(t.length)},...t.slice(0,8).map(r=>{const s=n.findIndex(w=>w.id===r.projectId),i=n[s],l=i?ie(i,s):p.muted,d=r.parts||[],b=r.by==="user"?"页面修改":r.by==="external"?"文件被直接修改":"",m=i?()=>o(i.id):void 0;return e("div",{key:`${r.at}-${r.projectId}-${r.role||""}`,className:`wb-home-ev${m?" link":""}`,style:{"--c":l},title:[d.join(`
`),b].filter(Boolean).join(`
`),role:m?"button":void 0,tabIndex:m?0:void 0,onClick:m,onKeyDown:m?Le(m):void 0},e("span",{className:"t"},r.time),e("span",{className:"p"},`${i?i.name:r.projectId}${r.role?` · 岗位·${r.role}`:""}`),e("span",{className:"d"},...d.map((w,g)=>{const h=/^([^：]{1,4})(：|已解除|已清空)(.*)$/.exec(w);return e("span",{key:g,className:"part"},h?e(Qe,{label:h[1]}):null,e("span",{className:"wb-clamp1"},h?h[2]==="："?h[3]:h[2]:w))})))}))}function Mt(t){const[n,o]=$(void 0),[r,s]=$(0);return J(()=>{let i=!0;return F(Sn).then(l=>{i&&o(l)},()=>{i&&o(null)}),()=>{i=!1}},[t,r]),[n,()=>s(i=>i+1)]}function He(t,n){return`${n==="CNY"?"¥":n==="USD"?"$":""}${Number(t||0).toFixed(2)}`}function ka(t){return t>=1e8?`${(t/1e8).toFixed(1)}亿`:t>=1e4?`${(t/1e4).toFixed(1)}万`:String(t)}function Nr(t){return t===void 0?"…":t===null?"读取失败":t.since?`今天 ${He(t.estimate.today,"CNY")} · 本月 ${He(t.estimate.month,"CNY")}`:"从现在开始记录"}function Sr({cost:t,onSaved:n}){const[o,r]=$(!1),[s,i]=$(void 0),[l,d]=$({}),b=t.prices,m=()=>{i(JSON.parse(JSON.stringify(b))),d({}),r(!0)},w=async c=>{d({busy:!0});try{await F(Be,{method:"POST",body:JSON.stringify({prices:c})}),r(!1),d({}),n()}catch(u){d({error:_e(u)})}},g=c=>`缓存命中 ${c.hit} · 未命中 ${c.miss} · 输出 ${c.output}`,h=`单价（元/百万 token，空闲时段）：Flash ${g(b.flash)}；Pro ${g(b.pro)}；高峰时段 ×${b.peakMultiplier}${t.pricesCustom?"（自定义）":"（DeepSeek 官网 2026-12-08 的价格）"}`;if(!o)return e("div",{className:"wb-home-sysnote",style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}},e("span",{style:{flex:1,minWidth:0}},h),e(x,{onClick:m,attrs:{"data-workbench-price-edit":""}},"改单价"));const f=(c,u)=>e("input",{key:`${c}-${u}`,type:"number",min:0,step:"any",value:s[c][u],style:{width:72},"aria-label":`${c} ${u}`,onChange:v=>i(I=>({...I,[c]:{...I[c],[u]:v.target.value===""?"":Number(v.target.value)}}))});return e("div",{className:"wb-relocate","data-workbench-price-form":"",style:{fontSize:12}},e("div",{className:"hint"},"按 DeepSeek 官网价格页填空闲时段的价格（元/百万 token）；高峰时段（工作日 9–12 点、14–18 点）按倍数算。"),...["flash","pro"].map(c=>e("div",{key:c,className:"row",style:{gap:6,alignItems:"center",flexWrap:"wrap"}},e("b",{style:{width:44}},c==="flash"?"Flash":"Pro"),"命中",f(c,"hit"),"未命中",f(c,"miss"),"输出",f(c,"output"))),e("div",{className:"row",style:{gap:6,alignItems:"center"}},"高峰倍数",e("input",{type:"number",min:1,max:10,step:"any",value:s.peakMultiplier,style:{width:60},"aria-label":"高峰倍数",onChange:c=>i(u=>({...u,peakMultiplier:c.target.value===""?"":Number(c.target.value)}))})),e("div",{className:"row",style:{gap:6}},e(x,{primary:!0,disabled:l.busy===!0,onClick:()=>{w(s)}},"保存"),e(x,{disabled:l.busy===!0,onClick:()=>{w(null)}},"恢复默认"),e(x,{disabled:l.busy===!0,onClick:()=>r(!1)},"取消")),l.error?e("div",{className:"msg err"},l.error):null)}function Dt({cost:t,onReload:n}){if(t===void 0)return e("div",{className:"wb-home-sysnote"},"读取中…");if(t===null)return e("div",{className:"wb-home-sysnote"},"读取失败，稍后再打开一次。");const o=h=>He(h,"CNY"),r=h=>He(h,t.currency),s={padding:"4px 10px",textAlign:"right",whiteSpace:"nowrap"},i={...s,color:p.muted,fontWeight:500},l={...s,textAlign:"left"},d=(h,f)=>e("div",{style:{overflowX:"auto"}},e("table",{style:{borderCollapse:"collapse",fontSize:12,width:"100%"}},e("thead",null,e("tr",null,...h.map((c,u)=>e("th",{key:u,style:u===0?{...i,textAlign:"left"}:i},c)))),e("tbody",null,...f.map((c,u)=>e("tr",{key:u},...c.map((v,I)=>e("td",{key:I,style:I===0?l:s},v))))))),b=(h,f)=>h==null?"—":h-f>.005?r(h-f):"—",m=!!t.balanceSince,w=[["今天","today"],["近 7 天","last7"],["本月","month"],["上月","lastMonth"]],g=`${t.today.slice(0,7)}-01`;return e("div",{className:"wb-cost","data-workbench-cost":"",style:{display:"flex",flexDirection:"column",gap:12,padding:"4px 2px"}},e("div",{className:"wb-home-sysnote"},t.since?`从 ${t.since} 开始记录。“工作台”按每次模型回复的 token 和下面的单价算（区分模型、缓存命中和高峰时段；法定节假日按高峰算，会略高）；“账号实际扣费”是 DeepSeek 余额每小时的变化，包括这个 Key 在别处的用量，两者的差就是工作台以外用掉的。`:"还没有记录：每次模型回复的 token 会按项目记下来，按单价算成金额；插件每小时读一次余额，算账号实际扣费。"),e("div",{style:{display:"flex",gap:20,flexWrap:"wrap",fontSize:13}},...w.map(([h,f])=>e("div",{key:f},e("div",{style:{color:p.muted,fontSize:11}},h),e("b",{style:{fontSize:16}},o(t.estimate[f])),m?e("div",{style:{color:p.muted,fontSize:11}},`实际扣费 ${f==="lastMonth"&&t.balanceSince>=g?"—":r(t.spent[f])}`):null))),e(Sr,{cost:t,onSaved:n}),t.projects.length===0?null:e("div",null,e("div",{style:{fontWeight:600,fontSize:12,margin:"4px 0"}},"各项目"),d(["项目","本月金额","本月 token","其中缓存命中","回复次数","上月金额"],t.projects.map(h=>[h.label,o(h.month.cost),ka(h.month.tokens),ka(h.month.cached),String(h.month.replies),o(h.lastMonth.cost)]))),t.daily.length===0?null:e("div",null,e("div",{style:{fontWeight:600,fontSize:12,margin:"4px 0"}},"按天"),d(["日期","工作台","token","账号实际扣费","工作台以外","充值"],t.daily.map(h=>[h.day,o(h.estimate),ka(h.tokens),h.spent===null?"—":r(h.spent),b(h.spent,h.estimate),h.toppedUp>0?r(h.toppedUp):"—"]))))}function At(t){const[n,o]=$(void 0);return J(()=>{let r=!0;return F(Ea).then(s=>{r&&o(Array.isArray(s&&s.incidents)?{total:s.incidents.length,open:s.incidents.filter(i=>!i.landed).length}:null)},()=>{r&&o(null)}),()=>{r=!1}},[t]),n}function Cr({tab:t,onTab:n,hubOwner:o,hubFiles:r,reloadHubFiles:s,projects:i,reload:l,health:d,backups:b}){const m=At(t),[w,g]=Mt(t),[h]=d,f=h.result,[c]=b,u=c.backups&&c.backups[0],v=r&&r.files?r.files.memory:void 0,I=v&&Array.isArray(v.todos)?v.todos.filter(S=>!S.done).length:void 0,T=o&&o.inbox?o.inbox.unread:0,R=[{key:"health",label:"体检",icon:"shield",title:"项目目录、宪法、技能等的检查结果",tone:f?f.counts.fail>0?p.error:f.counts.warn>0?p.warn:p.ok:p.muted,value:f?`√${f.counts.ok} · Δ${f.counts.warn} · ✗${f.counts.fail}`:h.busy?"体检中…":h.error?"体检失败":"未体检"},{key:"backup",label:"备份",icon:"archive",title:"工作台资产备份到 _backup/",tone:c.backups!==void 0&&u===void 0?p.warn:p.accent,value:c.error?"读取失败":c.backups===void 0?"…":u?`${Ee(new Date(u.createdAt).getTime())} · ${u.files} 个文件`:"还没有备份"},o===void 0?null:{key:"hub",label:"全局信息",icon:"card",title:"全局会话自己的记忆、定位卡和待办（hub/.workbench/）",tone:"var(--wb-violet)",value:[I===void 0?"…":`待办 ${I}`,T>0?`新进展 ${T}`:null].filter(Boolean).join(" · ")},{key:"cost",label:"费用与用量",icon:"wallet",title:"各项目按 token 和单价算的金额，对照账号实际扣费",tone:p.accent,value:Nr(w)},{key:"incidents",label:"事故复盘",icon:"flag",title:"事故复盘台账",tone:m&&m.open>0?p.warn:p.muted,value:m===void 0?"…":m===null?"读取失败":`${m.total} 条${m.open>0?` · ${m.open} 待落地`:""}`}].filter(Boolean),y=R.find(S=>S.key===t);let N=null;return t==="hub"&&o!==void 0?N=e("div",{"data-workbench-hub-info":""},e("div",{className:"wb-home-sysnote"},"全局会话自己的记忆、定位卡和待办（hub/.workbench/），开场注入全局会话。"),e("div",{className:"wb-home-hubgrid"},e("div",{className:"wb-home-hubmem"},e(va,{key:"hub",project:o,accent:p.accent,filesState:r,reloadFiles:s})),e(ya,{key:"hub-status",project:o,accent:p.accent,projects:i,filesState:r,reloadFiles:s,reloadOverview:l}))):t==="health"?N=e(Ja,{health:d}):t==="backup"?N=e(pt,{backups:b}):t==="incidents"?N=e(ft,{projects:i}):t==="cost"&&(N=e(Dt,{cost:w,onReload:g})),e("div",{className:"wb-home-system","data-workbench-system":t||""},e("div",{className:"wb-home-sys wb-glass"},e(aa,{title:"系统",hint:N?"再点一次收起":"点一行展开"}),...R.map(S=>e("button",{key:S.key,type:"button",title:S.title,className:`wb-home-sysrow${t===S.key?" active":""}`,style:{"--t":S.tone},"data-workbench-system-tab":S.key,"aria-expanded":t===S.key,onClick:()=>n(t===S.key?null:S.key)},e("span",{className:"ic"},e(j,{name:S.icon,size:"1.15em"})),e("span",{className:"name"},S.label),e("span",{className:"v"},S.value),e("span",{className:"chev","aria-hidden":!0},e(j,{name:"chevron",size:"0.9em"}))))),N===null?null:e("div",{className:"wb-home-sysbody wb-glass","data-workbench-system-body":t},e("div",{className:"wb-home-sysbody-head"},e(j,{name:y?y.icon:"info",size:"1.05em"}),y?y.label:"",e("span",{className:"wb-spacer"}),e(x,{onClick:()=>n(null),attrs:{"data-workbench-system-close":""}},"收起")),N))}me.push(`
/* ===================================================================== */
/* 指挥舱（HUD）风格 · 首页：信息条、头部仪表、拍板行、项目卡、日志、系统矩阵、全局会话 */
/* ===================================================================== */

/* LIVE 信息条：顶栏下一条细带，CSS 跑马灯；悬停暂停；减少动效时静止从头显示 */
.wb[data-wb-theme="hud"] .wb-hh-ticker { display: flex; align-items: center; height: ${a(1.9)}; flex: none; min-width: 0; overflow: hidden;
  font-family: var(--wb-mono); font-size: ${a(.8)}; color: var(--wb-muted); border: 1px solid var(--wb-line); background: rgba(7, 16, 29, 0.6); }
.wb[data-wb-theme="hud"] .wb-hh-ticker .live { display: flex; align-items: center; gap: ${a(.45)}; height: 100%; flex: none; padding: 0 ${a(1.2)} 0 ${a(.8)};
  color: var(--wb-bg0); background: var(--wb-accent); font-family: var(--wb-hud); font-weight: 700; letter-spacing: 0.18em; font-size: ${a(.72)};
  clip-path: polygon(0 0, 100% 0, calc(100% - ${a(.6)}) 100%, 0 100%); }
.wb[data-wb-theme="hud"] .wb-hh-ticker .live::before { content: ""; width: ${a(.45)}; height: ${a(.45)}; border-radius: 50%; background: var(--wb-bg0); animation: wb-blink 1.2s steps(2) infinite; }
.wb[data-wb-theme="hud"] .wb-hh-ticker .track { flex: 1; min-width: 0; overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 3%, #000 95%, transparent); mask-image: linear-gradient(90deg, transparent, #000 3%, #000 95%, transparent); }
.wb[data-wb-theme="hud"] .wb-hh-ticker .run { display: inline-flex; gap: ${a(2.5)}; white-space: nowrap; padding-left: 100%; animation: wb-hh-marquee var(--wb-hh-dur, 60s) linear infinite; }
.wb[data-wb-theme="hud"] .wb-hh-ticker .run.idle { padding-left: ${a(1)}; animation: none; }
.wb[data-wb-theme="hud"] .wb-hh-ticker:hover .run { animation-play-state: paused; }
.wb[data-wb-theme="hud"] .wb-hh-ticker .run i { font-style: normal; color: var(--wb-faint); }
.wb[data-wb-theme="hud"] .wb-hh-ticker .run b { font-weight: 400; }
.wb[data-wb-theme="hud"] .wb-hh-ticker .run .x { color: var(--wb-text); font-family: var(--wb-mono); }
@keyframes wb-hh-marquee { to { transform: translateX(-100%); } }
@media (prefers-reduced-motion: reduce) { .wb[data-wb-theme="hud"] .wb-hh-ticker .run { padding-left: ${a(1)}; } }

/* 头部：仪表 | 状态行 + 一句话 + 各项目分段条 | 2×2 读数格 */
.wb[data-wb-theme="hud"] .wb-hh-hero { position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: clamp(${a(1)}, 2cqi, ${a(2.4)}); align-items: center; padding: ${a(1.3)} ${a(1.6)}; }
.wb[data-wb-theme="hud"] .wb-hh-hero .wb-hud-gauge { width: ${a(9.5)}; height: ${a(9.5)}; display: block; }
.wb[data-wb-theme="hud"] .wb-hh-hero-text { min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-eyebrow { display: flex; flex-wrap: wrap; align-items: center; gap: ${a(.2)} ${a(.8)}; font-family: var(--wb-mono); font-size: ${a(.78)}; letter-spacing: 0.12em; color: var(--wb-accent); }
.wb[data-wb-theme="hud"] .wb-hh-eyebrow .sep { color: var(--wb-faint); }
.wb[data-wb-theme="hud"] .wb-hh-eyebrow .st { color: var(--t); }
.wb[data-wb-theme="hud"] .wb-hh-hero h1 { font-family: var(--wb-hud); font-size: ${a(1.85)}; line-height: 1.3; margin: ${a(.45)} 0 ${a(.35)}; font-weight: 700; letter-spacing: 0.02em; }
.wb[data-wb-theme="hud"] .wb-hh-hero h1 em { font-style: normal; color: var(--wb-warn); text-shadow: 0 0 ${a(1)} rgba(255, 181, 71, 0.45); }
.wb[data-wb-theme="hud"] .wb-hh-hero h1 em.ok { color: var(--wb-ok); text-shadow: 0 0 ${a(1)} rgba(61, 255, 176, 0.35); }
.wb[data-wb-theme="hud"] .wb-hh-hero .sub { color: var(--wb-muted); font-size: ${a(.9)}; }
.wb[data-wb-theme="hud"] .wb-hh-hero .sub .msg { margin-left: ${a(.8)}; font-family: var(--wb-mono); font-size: ${a(.78)}; color: var(--wb-accent); white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-bars { display: grid; grid-template-columns: auto minmax(0, ${a(9)}) minmax(${a(4)}, 1fr) auto; gap: ${a(.35)} ${a(.7)}; align-items: center;
  margin-top: ${a(1)}; max-width: ${a(40)}; font-family: var(--wb-mono); font-size: ${a(.78)}; }
.wb[data-wb-theme="hud"] .wb-hh-bars .c { color: var(--t); white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-bars .n { color: var(--wb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-bars .v { color: var(--wb-text); text-align: right; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-bars .more { grid-column: 1 / -1; color: var(--wb-faint); }
.wb[data-wb-theme="hud"] .wb-hh-kpis { display: grid; grid-template-columns: repeat(2, minmax(${a(6.5)}, auto)); padding: 1px 0 0 1px; }
.wb[data-wb-theme="hud"] .wb-hh-kpi { display: flex; flex-direction: column; gap: ${a(.15)}; min-width: 0; margin: -1px 0 0 -1px; padding: ${a(.6)} ${a(.9)} ${a(.65)};
  border: 1px solid var(--wb-line); background: var(--wb-panel); }
.wb[data-wb-theme="hud"] .wb-hh-kpi .l { display: flex; justify-content: space-between; gap: ${a(.6)}; font-family: var(--wb-hud); font-weight: 600; font-size: ${a(.66)}; letter-spacing: 0.2em; color: var(--wb-faint); white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-kpi .l span { font-family: "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif; font-weight: 400; letter-spacing: 0.05em; color: var(--wb-muted); }
.wb[data-wb-theme="hud"] .wb-hh-kpi b { font-family: var(--wb-hud); font-weight: 700; font-size: ${a(2.4)}; line-height: 1; letter-spacing: 0.02em; font-variant-numeric: tabular-nums; color: var(--wb-text); }
.wb[data-wb-theme="hud"] .wb-hh-kpi.cy b { color: var(--wb-accent); text-shadow: 0 0 ${a(1)} rgba(59, 227, 255, 0.35); }
.wb[data-wb-theme="hud"] .wb-hh-kpi.warn b { color: var(--wb-warn); text-shadow: 0 0 ${a(1)} rgba(255, 181, 71, 0.4); }
.wb[data-wb-theme="hud"] .wb-hh-kpi.ok b { color: var(--wb-ok); text-shadow: 0 0 ${a(1)} rgba(61, 255, 176, 0.3); }

/* 小标签：英文代号 + 中文，读数字体 */
.wb[data-wb-theme="hud"] .wb-hh-tag { display: inline-flex; align-items: center; gap: ${a(.3)}; flex: none; justify-self: start; padding: ${a(.05)} ${a(.4)}; white-space: nowrap;
  font-family: var(--wb-mono); font-size: ${a(.74)}; line-height: 1.5; letter-spacing: 0.05em; color: var(--t, var(--wb-accent));
  border: 1px solid color-mix(in srgb, var(--t, var(--wb-accent)) 45%, transparent); background: color-mix(in srgb, var(--t, var(--wb-accent)) 9%, transparent); }
.wb[data-wb-theme="hud"] .wb-hh-tag .wb-led { width: ${a(.4)}; height: ${a(.4)}; }

/* 等你拍板：一行一条，终端密度 */
.wb[data-wb-theme="hud"] .wb-hh-decide { --hc: var(--wb-warn); padding: ${a(1)} ${a(1.2)} ${a(.8)}; }
.wb[data-wb-theme="hud"] .wb-hh-drow { display: grid; grid-template-columns: auto ${a(3.4)} ${a(6.5)} minmax(0, 1fr) auto; gap: ${a(.8)}; align-items: center; min-width: 0;
  padding: ${a(.55)} ${a(.6)}; font-size: ${a(.9)}; color: var(--wb-text); cursor: pointer; transition: background .12s; }
.wb[data-wb-theme="hud"] .wb-hh-drow + .wb-hh-drow { border-top: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hh-drow:hover, .wb[data-wb-theme="hud"] .wb-hh-drow:focus-visible { outline: none; background: linear-gradient(90deg, rgba(255, 181, 71, 0.1), transparent 70%); }
.wb[data-wb-theme="hud"] .wb-hh-drow .code { font-family: var(--wb-mono); color: var(--c); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-drow .p { color: var(--wb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-drow .go { font-family: var(--wb-hud); font-weight: 600; font-size: ${a(.78)}; letter-spacing: 0.1em; color: var(--wb-warn); opacity: 0.6; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-drow:hover .go, .wb[data-wb-theme="hud"] .wb-hh-drow:focus-visible .go { opacity: 1; }

/* 项目卡：发光代号、状态标签、NEXT / BLOCK 行、分段条、读数页脚；悬停一道扫光 */
.wb[data-wb-theme="hud"] .wb-hh-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${a(19.5)}), 1fr)); gap: var(--wb-gap); }
.wb[data-wb-theme="hud"] .wb-hh-card { position: relative; display: flex; flex-direction: column; gap: ${a(.75)}; min-width: 0; min-height: ${a(15.5)};
  padding: ${a(1.05)} ${a(1.15)} ${a(.95)}; overflow: hidden; cursor: pointer; color: var(--wb-text); transition: border-color .15s, box-shadow .15s; }
.wb[data-wb-theme="hud"] .wb-hh-card:hover, .wb[data-wb-theme="hud"] .wb-hh-card:focus-visible { outline: none; border-color: color-mix(in srgb, var(--c) 55%, transparent);
  box-shadow: inset 0 0 ${a(2.4)} ${a(-1)} color-mix(in srgb, var(--c) 55%, transparent); }
.wb[data-wb-theme="hud"] .wb-hh-card .shine { position: absolute; inset: 0; pointer-events: none; z-index: 2; overflow: hidden; }
.wb[data-wb-theme="hud"] .wb-hh-card .shine::before { content: ""; position: absolute; top: 0; bottom: 0; width: 40%; left: -45%;
  background: linear-gradient(100deg, transparent, color-mix(in srgb, var(--c) 14%, transparent), transparent); }
.wb[data-wb-theme="hud"] .wb-hh-card:hover .shine::before { left: 110%; transition: left .7s ease-out; }
.wb[data-wb-theme="hud"] .wb-hh-card .top { display: flex; align-items: flex-start; gap: ${a(.8)}; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-card .code { flex: none; max-width: ${a(6.5)}; overflow: hidden; font-family: var(--wb-hud); font-weight: 700; font-size: ${a(1.75)}; line-height: 1; letter-spacing: 0.02em;
  color: var(--c); text-shadow: 0 0 ${a(1)} color-mix(in srgb, var(--c) 60%, transparent); }
.wb[data-wb-theme="hud"] .wb-hh-card .id { flex: 1; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-card .name { font-size: ${a(1.12)}; font-weight: 650; }
.wb[data-wb-theme="hud"] .wb-hh-card .summary { font-size: ${a(.8)}; color: var(--wb-muted); margin-top: ${a(.15)}; }
.wb[data-wb-theme="hud"] .wb-hh-card .state { flex: none; }
.wb[data-wb-theme="hud"] .wb-hh-line { display: grid; grid-template-columns: ${a(3.2)} minmax(0, 1fr); gap: ${a(.5)}; min-width: 0; font-size: ${a(.88)}; line-height: 1.55; }
.wb[data-wb-theme="hud"] .wb-hh-line .k { font-family: var(--wb-hud); font-weight: 600; font-size: ${a(.68)}; letter-spacing: 0.16em; color: var(--t, var(--wb-accent)); padding-top: ${a(.25)}; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-line .v { min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-line .more, .wb[data-wb-theme="hud"] .wb-hh-line.empty .v { color: var(--wb-faint); }
.wb[data-wb-theme="hud"] .wb-hh-line.blk .v { color: #ffd9a0; }
.wb[data-wb-theme="hud"] .wb-hh-line.warn .v { color: var(--wb-warn); }
.wb[data-wb-theme="hud"] .wb-hh-card .foot { margin-top: auto; display: flex; flex-direction: column; gap: ${a(.45)}; }
.wb[data-wb-theme="hud"] .wb-hh-card .meta { display: flex; flex-wrap: wrap; align-items: center; gap: ${a(.3)} ${a(1)}; font-family: var(--wb-mono); font-size: ${a(.76)}; letter-spacing: 0.04em; color: var(--wb-muted); }
.wb[data-wb-theme="hud"] .wb-hh-card .meta > span { display: inline-flex; align-items: center; gap: ${a(.35)}; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-card .meta b { font-weight: 400; color: var(--wb-text); }
.wb[data-wb-theme="hud"] .wb-hh-card .meta .warn b { color: var(--wb-warn); }
.wb[data-wb-theme="hud"] .wb-hh-card .meta .live b { color: var(--wb-ok); }
.wb[data-wb-theme="hud"] .wb-hh-card .enter { margin-left: auto; font-family: var(--wb-hud); font-weight: 600; letter-spacing: 0.1em; color: var(--c); opacity: 0; transition: opacity .15s; }
.wb[data-wb-theme="hud"] .wb-hh-card:hover .enter, .wb[data-wb-theme="hud"] .wb-hh-card:focus-visible .enter { opacity: 1; }

/* 底部：日志控制台 + 系统矩阵（展开内容占满整行） */
.wb[data-wb-theme="hud"] .wb-hh-lower { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: var(--wb-gap); min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-system { display: contents; }
.wb[data-wb-theme="hud"] .wb-hh-log, .wb[data-wb-theme="hud"] .wb-hh-sys { padding: ${a(1)} ${a(1.2)}; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-console { font-family: var(--wb-mono); font-size: ${a(.84)}; line-height: 1.95; padding: ${a(.6)} ${a(.85)}; background: rgba(2, 6, 12, 0.55); border: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hh-ln { display: grid; grid-template-columns: ${a(6)} ${a(3.2)} ${a(5.6)} minmax(0, 1fr); gap: ${a(.7)}; align-items: center; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-ev { padding: ${a(.15)} 0; }
.wb[data-wb-theme="hud"] .wb-hh-ev + .wb-hh-ev { border-top: 1px dashed rgba(59, 227, 255, 0.1); }
.wb[data-wb-theme="hud"] .wb-hh-ev.newest { box-shadow: inset 2px 0 0 var(--c, var(--wb-accent)); background: rgba(59, 227, 255, 0.035); }
.wb[data-wb-theme="hud"] .wb-hh-ev.link { cursor: pointer; }
.wb[data-wb-theme="hud"] .wb-hh-ev.link:hover, .wb[data-wb-theme="hud"] .wb-hh-ev.link:focus-visible { outline: none; background: rgba(59, 227, 255, 0.05); }
.wb[data-wb-theme="hud"] .wb-hh-ev.link:hover .d, .wb[data-wb-theme="hud"] .wb-hh-ev.link:focus-visible .d { color: var(--wb-text); }
.wb[data-wb-theme="hud"] .wb-hh-ln.sub { line-height: 1.7; }
.wb[data-wb-theme="hud"] .wb-hh-ln.sub .c { color: var(--wb-faint); text-align: right; }
.wb[data-wb-theme="hud"] .wb-hh-ln.sub .d { color: #9fb7c9; }
.wb[data-wb-theme="hud"] .wb-hh-ln .d .lb { display: none; color: var(--wb-muted); }
.wb[data-wb-theme="hud"] .wb-hh-ln .t { color: var(--wb-faint); white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-ln .c { color: var(--c, var(--wb-accent)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-ln .wb-hh-tag { font-size: ${a(.72)}; }
.wb[data-wb-theme="hud"] .wb-hh-ln .d { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #c6dceb;
  font-family: "Inter", "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif; font-size: ${a(.86)}; }
.wb[data-wb-theme="hud"] .wb-hh-ln .d.hint { grid-column: 3 / -1; color: var(--wb-muted); }
.wb[data-wb-theme="hud"] .wb-hh-ln .cur { grid-column: 3 / -1; color: var(--wb-accent); }
.wb[data-wb-theme="hud"] .wb-hh-ln .cur::after { content: "\\2588"; margin-left: ${a(.2)}; animation: wb-blink 1s steps(2) infinite; }
.wb[data-wb-theme="hud"] .wb-hh-matrix { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 1px 0 0 1px; }
.wb[data-wb-theme="hud"] .wb-hh-cell { position: relative; display: flex; flex-direction: column; gap: ${a(.35)}; min-width: 0; margin: -1px 0 0 -1px; padding: ${a(.75)} ${a(.85)};
  font: inherit; text-align: left; color: var(--wb-text); background: var(--wb-panel); border: 1px solid var(--wb-line); cursor: pointer; transition: background .12s; }
.wb[data-wb-theme="hud"] .wb-hh-cell:hover { background: var(--wb-panel-3); }
.wb[data-wb-theme="hud"] .wb-hh-cell:focus-visible { outline: 1px solid var(--t); outline-offset: -2px; z-index: 2; }
.wb[data-wb-theme="hud"] .wb-hh-cell.active { z-index: 1; border-color: color-mix(in srgb, var(--t) 55%, transparent); background: color-mix(in srgb, var(--t) 9%, var(--wb-panel)); box-shadow: inset 0 2px 0 var(--t); }
.wb[data-wb-theme="hud"] .wb-hh-cell .h { display: flex; align-items: center; gap: ${a(.45)}; min-width: 0; font-size: ${a(.9)}; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-cell .h .id { margin-left: auto; font-family: var(--wb-mono); font-size: ${a(.68)}; color: var(--wb-faint); }
.wb[data-wb-theme="hud"] .wb-hh-cell.active .h .id { color: var(--t); }
.wb[data-wb-theme="hud"] .wb-hh-cell .v { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--wb-mono); font-size: ${a(.82)}; color: var(--wb-muted); }
.wb[data-wb-theme="hud"] .wb-hh-cell .v b { font-weight: 400; color: var(--t); }
.wb[data-wb-theme="hud"] .wb-hh-sysbody { grid-column: 1 / -1; min-width: 0; padding: ${a(1)} ${a(1.2)}; }

/* 全局会话：紫色角标的外框 + CH-00 标题；内嵌 ChatDockPanel 去掉自己的框，抽屉模式下跟随外框 */
.wb[data-wb-theme="hud"] .wb-home .wb-hh-dock { --hc: var(--wb-violet); }
.wb[data-wb-theme="hud"] .wb-hh-hubhead { position: relative; flex: none; display: flex; align-items: center; gap: ${a(.6)}; min-width: 0; padding: ${a(.7)} ${a(1)} ${a(.6)}; border-bottom: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hh-hubhead::after { content: ""; position: absolute; left: ${a(1)}; bottom: -1px; width: ${a(3.5)}; height: 1px; background: var(--hc); box-shadow: 0 0 ${a(.5)} var(--hc); }
.wb[data-wb-theme="hud"] .wb-hh-hubhead .ch { font-family: var(--wb-mono); font-size: ${a(.75)}; color: var(--hc); }
.wb[data-wb-theme="hud"] .wb-hh-hubhead .t { font-family: var(--wb-hud); font-weight: 700; letter-spacing: 0.06em; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-hubhead .en { font-family: var(--wb-hud); font-weight: 600; font-size: ${a(.66)}; letter-spacing: 0.22em; color: var(--hc); opacity: 0.75; }
.wb[data-wb-theme="hud"] .wb-hh-hubhead .meta { margin-left: auto; font-family: var(--wb-mono); font-size: ${a(.75)}; color: var(--wb-muted); white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-home .wb-hh-dock > section.wb-chat {
  flex: 1; min-height: 0; display: flex; position: relative; inset: auto; width: auto; z-index: auto; transform: none; visibility: inherit; transition: none;
  clip-path: none; border: 0; background: none; box-shadow: none;
}
.wb[data-wb-theme="hud"] .wb-home .wb-hh-dock .wb-chat-title { display: none; }

@container (max-width: 1280px) {
  .wb[data-wb-theme="hud"] .wb-hh-lower { grid-template-columns: minmax(0, 1fr); }
  .wb[data-wb-theme="hud"] .wb-hh-hero { grid-template-columns: auto minmax(0, 1fr); }
  .wb[data-wb-theme="hud"] .wb-hh-kpis { grid-column: 1 / -1; grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@container (max-width: 1100px) {
  .wb[data-wb-theme="hud"] .wb-home .wb-hh-dock { box-shadow: 0 ${a(1)} ${a(3)} rgba(0, 0, 0, 0.6); }
}
@container (max-width: 760px) {
  .wb[data-wb-theme="hud"] .wb-hh-hero { grid-template-columns: minmax(0, 1fr); }
  .wb[data-wb-theme="hud"] .wb-hh-gauge { display: none; }
  .wb[data-wb-theme="hud"] .wb-hh-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .wb[data-wb-theme="hud"] .wb-hh-drow { grid-template-columns: auto ${a(3)} minmax(0, 1fr); }
  .wb[data-wb-theme="hud"] .wb-hh-drow .p, .wb[data-wb-theme="hud"] .wb-hh-drow .go { display: none; }
  .wb[data-wb-theme="hud"] .wb-hh-ln { grid-template-columns: ${a(6)} ${a(3.2)} minmax(0, 1fr); }
  .wb[data-wb-theme="hud"] .wb-hh-ln .wb-hh-tag { display: none; }
  .wb[data-wb-theme="hud"] .wb-hh-ln .d .lb { display: inline; }
  .wb[data-wb-theme="hud"] .wb-hh-ln .d.hint, .wb[data-wb-theme="hud"] .wb-hh-ln .cur { grid-column: 3 / -1; }
}
`);const zr={已完成:["var(--wb-ok)","DONE"],进行中:["var(--wb-accent)","RUN"],下一步:["var(--wb-accent)","NEXT"],阻塞:["var(--wb-warn)","BLK"],卡点:["var(--wb-warn)","BLK"],风险:["var(--wb-warn)","RISK"],注意:["var(--wb-muted)","NOTE"],汇报:["var(--wb-violet)","RPT"]};function Pt(t){if(typeof t!="number"||t<=0)return"--";const n=Math.max(0,Math.floor((Date.now()-t)/6e4));if(n<1)return"NOW";if(n<60)return`${X(n)}M`;const o=Math.floor(n/60);return o<24?`${X(o)}H`:`${X(Math.floor(o/24))}D`}function _t(){const t=new Date;return`${X(t.getMonth()+1)}-${X(t.getDate())} ${X(t.getHours())}:${X(t.getMinutes())}`}function Tr(t){const n=/^([^：]{1,4})(：|已解除|已清空)(.*)$/.exec(t);if(n===null)return{label:void 0,text:t};const o=zr[n[1]]||["var(--wb-muted)","INFO"];return{label:n[1],en:o[1],tone:n[2]==="已解除"||n[2]==="："&&/^(无|暂无|没有)([。；;，,（(：:\s]|$)/.test(n[3].trim())?"var(--wb-ok)":o[0],text:n[2]==="："?n[3]:n[2]}}function Er({entries:t,projects:n}){const o=(t||[]).slice(0,12);return e("div",{className:"wb-hh-ticker",role:"marquee","aria-label":"实时动态"},e("span",{className:"live"},"LIVE"),e("div",{className:"track"},o.length===0?e("div",{className:"run idle"},e("span",null,e("i",null,_t())," ",e("b",{style:{color:"var(--wb-accent)"}},"SYS")," ",e("span",{className:"x"},"等待新事件"))):e("div",{className:"run",style:{"--wb-hh-dur":`${Math.max(30,o.length*10)}s`}},...o.map(r=>{const s=n.findIndex(d=>d.id===r.projectId),i=n[s],l=i?i.code||i.name:r.projectId;return e("span",{key:`${r.at}-${r.projectId}-${r.role||""}`},e("i",null,r.time)," ",e("b",{style:{color:i?ie(i,s):"var(--wb-muted)"}},r.role?`${l}·${r.role}`:l)," ",e("span",{className:"x"},(r.parts||[]).join("；")))}))))}function ta({en:t,label:n,value:o,tone:r,hint:s}){return e("div",{className:`wb-hh-kpi${r?` ${r}`:""}`,title:s},e("div",{className:"l"},t,e("span",null,n)),e("b",null,X(o)))}function Ir({projects:t,totals:n,running:o,blockedNames:r,hubHere:s,error:i}){const l=t.length,d=n.blocked,b=s?"在右侧全局会话":"在全局会话里",m=new Date,w=`${m.getFullYear()}-${X(m.getMonth()+1)}-${X(m.getDate())} ${["SUN","MON","TUE","WED","THU","FRI","SAT"][m.getDay()]}`,g=i!==void 0?["LINK DEGRADED","var(--wb-err)"]:d>0?[`${X(d)} AWAITING DECISION`,"var(--wb-warn)"]:["ALL LINKS NOMINAL","var(--wb-ok)"];let h,f;l===0?(h="还没有项目",f="点右上角「新建项目」，或在 projects/<目录>/.workbench/project.json 声明一个项目后刷新。"):d>0?(h=[`${l} 个项目在推进，`,e("em",{key:"n"},`${d} 处`),"等你拍板"],f=`全局会话开场会读到全部交接；需要哪个项目动手，${b}直接派单。`):(h=[`${l} 个项目在推进，`,e("em",{key:"n",className:"ok"},"一切顺利")],f=`各项目 §0 里没有阻塞；需要哪个项目动手，${b}直接派单。`);const c=t.slice(0,8);return e("section",{className:"wb-glass wb-hh-hero wb-boot",style:{"--i":0},"data-workbench-hero":""},e("div",{className:"wb-hh-gauge"},e(ot,{done:n.done,total:n.open+n.done})),e("div",{className:"wb-hh-hero-text"},e("div",{className:"wb-hh-eyebrow"},e("span",null,"SYS.STATUS"),e("span",{className:"sep"},"//"),e("span",null,w),e("span",{className:"sep"},"//"),e("span",{className:"st",style:{"--t":g[1]}},g[0])),e("h1",null,h),e("div",{className:"sub"},f,n.unread>0?e("span",{className:"msg",title:"项目推给全局会话的新进展，全局会话下一轮自动带上"},`NEW ${X(n.unread)} 新进展`):null),c.length===0?null:e("div",{className:"wb-hh-bars"},...c.flatMap((u,v)=>{const I=ie(u,v),T=u.todos.doneCount,R=u.todos.openCount+T;return[e("span",{key:`${u.id}-c`,className:"c",style:{"--t":I}},u.code||"—"),e("span",{key:`${u.id}-n`,className:"n",title:u.name},u.name),e(wa,{key:`${u.id}-s`,done:T,total:R,tone:I}),e("span",{key:`${u.id}-v`,className:"v"},`${X(T)}/${X(R)}`)]}),t.length>c.length?e("span",{key:"more",className:"more"},`+${t.length-c.length} 个项目`):null)),e("div",{className:"wb-hh-kpis","data-workbench-stats":""},e(ta,{en:"PROJ",label:"项目",value:l,tone:"cy"}),e(ta,{en:"TODO",label:"未完成",value:n.open,hint:`已完成 ${n.done} 项`}),e(ta,{en:"BLOCK",label:"阻塞",value:d,tone:d>0?"warn":void 0,hint:r||"没有阻塞"}),e(ta,{en:"RUN",label:"运行中",value:o,tone:o>0?"ok":void 0,hint:"运行中会话"})))}function Or({projects:t,onEnter:n,idx:o}){const r=t.map((s,i)=>({project:s,index:i,block:we(s,"阻塞","卡点")})).filter(s=>pe(s.block));return r.length===0?null:e("section",{className:"wb-glass wb-hh-decide wb-boot",style:{"--i":1},"data-workbench-decisions":String(r.length)},e(xe,{idx:o,title:"等你拍板",en:"DECISIONS",meta:`SRC §0 阻塞 · ${X(r.length)} 条`}),...r.map(({project:s,index:i,block:l})=>e("div",{key:s.id,role:"button",tabIndex:0,title:l,className:"wb-hh-drow",style:{"--c":ie(s,i)},"data-workbench-decision":s.id,onClick:()=>n(s.id),onKeyDown:Le(()=>n(s.id))},e("span",{className:"wb-led blink",style:{"--t":"var(--wb-warn)"},"aria-hidden":!0}),e("span",{className:"code"},s.code||"—"),e("span",{className:"p"},s.name),e("span",{className:"wb-clamp1"},l),e("span",{className:"go","aria-hidden":!0},"处理 ›"))))}function Rr({project:t,accent:n,sessions:o,onEnter:r,order:s,menu:i,drag:l,boot:d=!0}){const b=o||[],m=b[0],w=b.filter(k=>k.running).length,g=we(t,"汇报"),h=we(t,"进行中"),f=we(t,"下一步"),c=we(t,"阻塞","卡点"),u=pe(c),v=f===void 0||f===""?void 0:Wa(f),I=t.todos.doneCount,T=t.todos.openCount+I,R=t.inbox?t.inbox.unread:0,y=(t.handoffFields||[]).some(k=>k.label!==""),N=(k,z,A,W,O)=>e("div",{key:k,className:`wb-hh-line${O?` ${O}`:""}`},e("span",{className:"k",style:A?{"--t":A}:void 0},z),W);let S;return v!==void 0?S=N("lead","NEXT",void 0,e("span",{className:"v wb-clamp2"},v.first,v.more>0?e("span",{className:"more"},`（另 ${v.more} 项）`):null)):h!==void 0&&h!==""?S=N("lead","RUN",void 0,e("span",{className:"v wb-clamp2"},h)):y||t.handoff===""?S=N("lead","NEXT","var(--wb-faint)",e("span",{className:"v"},t.handoff===""?"（§0 交接为空）":"（§0 里没写下一步）"),"empty"):S=N("lead","§0",void 0,e("span",{className:"v wb-clamp3"},t.handoff)),e("div",{"data-workbench-project":t.id,role:"button",tabIndex:0,title:t.handoff||t.name,className:`wb-glass wb-hh-card${d?" wb-boot":""}${l?l.className:""}`,style:{"--c":n,"--hc":n,"--i":2+Math.min(s,6)},onClick:r,onKeyDown:Le(r),...l?l.props:{}},e("span",{className:"shine","aria-hidden":!0}),l?l.grip:null,e("div",{className:"top"},e("span",{className:"code","aria-hidden":!0},t.code||t.name.slice(0,1)),e("div",{className:"id"},e("div",{className:"name-row"},e("div",{className:"name wb-clamp1"},t.name),u?e("span",{className:"wb-hh-tag",style:{"--t":"var(--wb-warn)"},title:c},e("span",{className:"wb-led blink",style:{"--t":"var(--wb-warn)"}}),"BLOCKED"):e("span",{className:"wb-hh-tag",style:{"--t":"var(--wb-ok)"}},"NOMINAL")),t.summary?e("div",{className:"summary wb-clamp1"},t.summary):null),i||null),pe(g)?N("rpt","RPT","var(--wb-violet)",e("span",{className:"v wb-clamp1"},g)):null,S,u?N("blk","BLOCK","var(--wb-warn)",e("span",{className:"v wb-clamp1"},c),"blk"):null,...(t.warnings||[]).map((k,z)=>N(`w${z}`,"WARN","var(--wb-warn)",e("span",{className:"v wb-clamp2"},k),"warn")),e("div",{className:"foot"},e(wa,{done:I,total:T,tone:n}),e("div",{className:"meta"},e("span",{title:`待办 ${t.todos.openCount} 项未完成，${I} 项已完成`},"TODO",e("b",null,`${X(I)}/${X(T)}`)),e("span",{title:m?m.displayTitle||"":"暂无会话"},"SES",e("b",null,X(b.length))),e("span",{title:m?`最近会话 ${new Date(m.updatedAt).toLocaleString()}`:"暂无会话"},"LAST",e("b",null,m?Pt(m.updatedAt):"--")),R>0?e("span",{className:"warn",title:`待接收任务 ${R} 条：该项目会话下次发言时送达`},"TASK",e("b",null,X(R))):null,w>0?e("span",{className:"live",title:`${w} 个会话运行中`},e("span",{className:"wb-led",style:{"--t":"var(--wb-ok)"},"aria-hidden":!0}),"LIVE",e("b",null,X(w))):null,e("span",{className:"enter","aria-hidden":!0},"ENTER ›"))))}function Mr({entries:t,projects:n,onEnter:o}){const r=t||[],s=e("div",{key:"cursor",className:"wb-hh-ln"},e("span",{className:"t"},_t()),e("span",{className:"c",style:{"--c":"var(--wb-accent)"}},"SYS"),e("span",{className:"cur"},"等待新事件"));if(r.length===0)return e("div",{className:"wb-hh-console"},e("div",{className:"wb-hh-ln"},e("span",{className:"t"},"--"),e("span",{className:"c",style:{"--c":"var(--wb-faint)"}},"SYS"),e("span",{className:"d hint"},"还没有动态：项目会话每轮结束时，§0 有变化就会记一条。")),s);const i=r.slice(0,8).reverse();return e("div",{className:"wb-hh-console","data-workbench-progress":String(r.length)},...i.map((l,d)=>{const b=n.findIndex(c=>c.id===l.projectId),m=n[b],w=(l.parts||[]).length===0?[""]:l.parts,g=l.by==="user"?"页面修改":l.by==="external"?"文件被直接修改":"",h=m?()=>o(m.id):void 0,f=(c,u)=>{const v=Tr(c);return e("div",{key:u,className:`wb-hh-ln${u===0?"":" sub"}`},e("span",{className:"t"},u===0?l.time:""),e("span",{className:"c"},u===0?`${m?m.code||m.name:l.projectId}${l.role?`·${l.role}`:""}`:"└"),v.label===void 0?e("span",{className:"wb-hh-tag",style:{"--t":"var(--wb-muted)"}},"INFO"):e("span",{className:"wb-hh-tag",style:{"--t":v.tone}},`${v.en}·${v.label}`),e("span",{className:"d"},v.label===void 0?null:e("span",{className:"lb"},`${v.label}：`),v.text))};return e("div",{key:`${l.at}-${l.projectId}-${l.role||""}`,className:`wb-hh-ev${h?" link":""}${d===i.length-1?" newest":""}`,style:{"--c":m?ie(m,b):"var(--wb-muted)"},title:[m?m.name:l.projectId,w.join(`
`),g].filter(Boolean).join(`
`),role:h?"button":void 0,tabIndex:h?0:void 0,onClick:h,onKeyDown:h?Le(h):void 0},...w.map(f))}),s)}function Dr({tab:t,onTab:n,hubOwner:o,hubFiles:r,reloadHubFiles:s,projects:i,reload:l,health:d,backups:b,idx:m}){const w=At(t),[g,h]=Mt(t),[f]=d,c=f.result,[u]=b,v=u.backups&&u.backups[0],I=r&&r.files?r.files.memory:void 0,T=I&&Array.isArray(I.todos)?I.todos.filter(z=>!z.done).length:void 0,R=o&&o.inbox?o.inbox.unread:0,N=[{key:"health",id:"HC-01",en:"HEALTH",label:"体检",title:"项目目录、宪法、技能等的检查结果",tone:c?c.counts.fail>0?p.error:c.counts.warn>0?p.warn:p.ok:p.muted,blink:!!c&&(c.counts.fail>0||c.counts.warn>0),main:c?`√${c.counts.ok}`:f.busy?"体检中…":f.error?"体检失败":"未体检",rest:c?`Δ${c.counts.warn} · ✗${c.counts.fail}`:""},{key:"backup",id:"BK-02",en:"BACKUP",label:"备份",title:"工作台资产备份到 _backup/",tone:u.backups!==void 0&&v===void 0?p.warn:p.accent,blink:u.backups!==void 0&&v===void 0,main:u.error?"读取失败":u.backups===void 0?"…":v?`-${Pt(new Date(v.createdAt).getTime())}`:"还没有备份",rest:!u.error&&v?`${v.files} 个文件`:""},o===void 0?null:{key:"hub",id:"GL-03",en:"GLOBAL",label:"全局信息",title:"全局会话自己的记忆、定位卡和待办（hub/.workbench/）",tone:"var(--wb-violet)",blink:!1,main:T===void 0?"…":`待办 ${X(T)}`,rest:R>0?`新进展 ${R}`:""},{key:"cost",id:"CO-05",en:"COST",label:"费用与用量",title:"各项目按 token 和单价算的金额，对照账号实际扣费",tone:p.accent,blink:!1,main:g&&g.since?He(g.estimate.today,"CNY"):g===null?"读取失败":g===void 0?"…":"开始记录",rest:g&&g.since?`今天 · 本月 ${He(g.estimate.month,"CNY")}`:""},{key:"incidents",id:"IN-04",en:"INCIDENTS",label:"事故复盘",title:"事故复盘台账",tone:w&&w.open>0?p.warn:p.muted,blink:!!(w&&w.open>0),main:w===void 0?"…":w===null?"读取失败":X(w.total),rest:w?w.open>0?`条 · ${w.open} 待落地`:"条":""}].filter(Boolean),S=N.find(z=>z.key===t);let k=null;return t==="hub"&&o!==void 0?k=e("div",{"data-workbench-hub-info":""},e("div",{className:"wb-home-sysnote"},"全局会话自己的记忆、定位卡和待办（hub/.workbench/），开场注入全局会话。"),e("div",{className:"wb-home-hubgrid"},e("div",{className:"wb-home-hubmem"},e(va,{key:"hub",project:o,accent:p.accent,filesState:r,reloadFiles:s})),e(ya,{key:"hub-status",project:o,accent:p.accent,projects:i,filesState:r,reloadFiles:s,reloadOverview:l}))):t==="health"?k=e(Ja,{health:d}):t==="backup"?k=e(pt,{backups:b}):t==="incidents"?k=e(ft,{projects:i}):t==="cost"&&(k=e(Dt,{cost:g,onReload:h})),e("div",{className:"wb-hh-system","data-workbench-system":t||""},e("div",{className:"wb-glass wb-hh-sys wb-boot",style:{"--i":7}},e(xe,{idx:m,title:"系统",en:"SYSTEMS",meta:k?"再点一次收起":"点开看详情"}),e("div",{className:"wb-hh-matrix"},...N.map(z=>e("button",{key:z.key,type:"button",title:z.title,className:`wb-hh-cell${t===z.key?" active":""}`,style:{"--t":z.tone},"data-workbench-system-tab":z.key,"aria-expanded":t===z.key,onClick:()=>n(t===z.key?null:z.key)},e("span",{className:"h"},e("span",{className:`wb-led${z.blink?" blink":""}`,"aria-hidden":!0}),z.label,e("span",{className:"id"},z.id)),e("span",{className:"v"},e("b",null,z.main),z.rest?` ${z.rest}`:""))))),k===null?null:e("div",{className:"wb-glass wb-hh-sysbody",style:S?{"--hc":S.tone}:void 0,"data-workbench-system-body":t},e(xe,{idx:S?S.id:void 0,title:S?S.label:"",en:S?S.en:void 0},e(x,{onClick:()=>n(null),attrs:{"data-workbench-system-close":""}},"收起")),k))}function Ar({rootRef:t,leftRef:n,rootClass:o,topBar:r,data:s,projects:i,perProject:l,running:d,error:b,loading:m,onEnter:w,creating:g,setCreating:h,onCreated:f,reload:c,totals:u,blockedNames:v,docked:I,hub:T,hubSessions:R,hubShown:y,unread:N,hubFiles:S,reloadHubFiles:k,hubOwner:z,systemTab:A,pickSystem:W,health:O,backups:P,faces:M,SessionProvider:B,renderSlot:U,cardDrag:C}){const D=Z.useRef(!0);J(()=>{const te=setTimeout(()=>{D.current=!1},1500);return()=>clearTimeout(te)},[]);let E=0;const H=()=>X(++E),G=u.blocked>0?H():void 0,L=H(),K=H(),q=H();return e("div",{ref:t,className:o,"data-workbench-home":""},r,e(Er,{entries:s?s.progress:void 0,projects:i}),e("div",{className:"wb-home-shell"},e("div",{ref:n,className:"wb-home-left wb-scroll","data-workbench-home-left":""},g==="import"?e(Va,{projects:i,onCancel:()=>h(!1),onDone:f}):g?e(Ga,{projects:i,onCancel:()=>h(!1),onCreated:f}):null,s&&s.relocate?e(ht,{key:"relocate",result:s.relocate,onDone:c}):null,e(mt,{key:"attention",onEnter:w}),!g&&s&&s.setup&&!s.setup.complete?e(it,{key:"setup",setup:s.setup,onCreate:()=>h("new"),onImport:()=>h("import"),onDone:c}):null,s?e(Ka,{ledger:s.ledger,onCleared:c}):null,s===void 0?e("div",{className:"wb-home-empty wb-glass"},m?"加载中…":"没有数据"):e(Ir,{projects:i,totals:u,running:d,blockedNames:v,hubHere:I,error:b}),s===void 0?null:e(Or,{projects:i,onEnter:w,idx:G}),s===void 0?null:e("section",{"data-workbench-projects":String(i.length)},e(xe,{idx:L,title:"项目",en:"OPERATIONS",meta:i.length===0?"":Lt(s,i)||(C.error?`排序没保存：${C.error}`:"悬停看完整交接 · 点击进入 · 按住左上角拖动排序")},e(Qa,{label:"管理项目"})),i.length===0?e("div",{className:"wb-home-empty wb-glass"},"还没有项目。点右上角“新建项目”，或在 projects/<目录>/.workbench/project.json 声明一个项目后刷新。"):e("div",{className:"wb-hh-cards"},...C.arrange().map((te,V)=>{const ee=i[te];return e(Rr,{key:ee.id,project:ee,accent:ie(ee,te),sessions:l[te]||[],order:V,boot:D.current,onEnter:()=>w(ee.id),menu:e(Za,{project:ee,running:(l[te]||[]).some(de=>de.running)}),drag:C.forCard(ee)})})),e(tt,{closed:s.closedProjects})),s&&s.problems&&s.problems.length>0?e("section",{className:"wb-home-problems","data-workbench-problems":String(s.problems.length)},e("div",{className:"head"},e(j,{name:"alert",size:"1em"}),`问题项目 ${s.problems.length} 个（未注册）`),...s.problems.map((te,V)=>e("div",{key:V,className:"row"},e("code",null,te.dir),`：${te.message}`))):null,e("section",{className:"wb-hh-lower"},e("div",{className:"wb-glass wb-hh-log wb-boot",style:{"--i":6}},e(xe,{idx:K,title:"最近动态",en:"EVENT LOG",meta:"每轮结束自动记录 §0 变化 · 最新在下"}),e(Rt,{monthly:s?s.progressMonthly:void 0,projects:i}),e(Mr,{entries:s?s.progress:void 0,projects:i,onEnter:w})),e(Dr,{tab:A,onTab:W,hubOwner:z,hubFiles:S,reloadHubFiles:k,projects:i,reload:c,health:O,backups:P,idx:q}))),I?e("div",{className:"wb-chat wb-glass wb-hh-dock","data-workbench-hub-dock":y?"open":"closed"},e("div",{className:"wb-hh-hubhead"},e("span",{className:"ch"},"CH-00"),e("span",{className:"t"},"全局会话"),e("span",{className:"en"},"GLOBAL"),e("span",{className:"meta",title:N>0?`新进展 ${N} 条，全局会话下一轮自动带上`:"全局会话的会话数"},N>0?`NEW ${X(N)}`:`SES ${X(R.length)}`)),e(xa,{key:"hub",project:T,accent:"var(--wb-violet)",sessions:R,faces:M,SessionProvider:B,renderSlot:U})):null))}function Lt(t,n){const o=t&&t.openHintCount;return o&&n.length>o?`打开了 ${n.length} 个项目，全局简报会变长；不常用的可以在“管理项目”里关闭`:""}function Pr({data:t,projects:n,perProject:o,running:r,hubSessions:s,faces:i,reload:l,error:d,loading:b,onEnter:m,SessionProvider:w,renderSlot:g,health:h,backups:f}){const{theme:c}=Te(),[u,v]=$(!1),[I,T]=$(Ot),R=Y=>{Ot=Y,T(Y)},[y,N]=$(!1),[S,k]=$(!1),[z,A]=$(()=>{const Y=fa;return fa=null,Y}),[W,O]=$(0),P=Z.useRef(z!==null?"force":null),M=Z.useRef(null),B=Z.useRef(null);J(()=>{const Y=M.current;if(Y===null||typeof ResizeObserver!="function")return;const ae=()=>Y.querySelector(".wb-hh-ticker")||Y.querySelector("[data-workbench-topbar]"),se=()=>{k(Y.getBoundingClientRect().width<=fr);const ne=ae();ne!==null&&Y.style.setProperty("--wb-home-drawer-top",`${ne.offsetTop+ne.offsetHeight}px`)},_=new ResizeObserver(se);_.observe(Y);const Q=ae();return Q!==null&&_.observe(Q),se(),()=>_.disconnect()},[c]),J(()=>{const Y=P.current;if(P.current=null,Y===null)return;const ae=requestAnimationFrame(()=>{const se=B.current;if(se===null)return;const _=se.querySelector("[data-workbench-system-body]")||se.querySelector(".wb-home-sys, .wb-hh-sys");if(_===null)return;const Q=_.getBoundingClientRect().top-se.getBoundingClientRect().top;Y==="force"?se.scrollTo({top:Math.max(0,se.scrollTop+Q-8),behavior:"smooth"}):Q>se.clientHeight*.7&&se.scrollTo({top:Math.max(0,se.scrollTop+Q-se.clientHeight*.3),behavior:"smooth"})});return()=>cancelAnimationFrame(ae)},[z,W]);const U=Y=>{P.current="force",A(Y),O(ae=>ae+1)},C=Y=>{P.current=Y===null?null:"nearest",A(Y),O(ae=>ae+1)},D=async Y=>{v(!1),await l(),m(Y)},E=typeof w=="function"&&i.sessionService&&typeof i.sessionService.retain=="function",H=t&&t.hub?{id:"hub",name:"全局会话",code:null,workspaceId:t.hub.workspaceId}:void 0,G=H!==void 0&&E,L=t&&t.hub&&t.hub.inbox?t.hub.inbox.unread:0,[K,q]=gt("hub"),te=vo(n),V=H===void 0?void 0:{...H,inbox:t.hub.inbox},ee=n.reduce((Y,ae)=>({open:Y.open+ae.todos.openCount,done:Y.done+ae.todos.doneCount,blocked:Y.blocked+(pe(we(ae,"阻塞","卡点"))?1:0),tasks:Y.tasks+(ae.inbox?ae.inbox.unread:0)}),{open:0,done:0,blocked:0,unread:L,tasks:0}),de=n.filter(Y=>pe(we(Y,"阻塞","卡点"))).map(Y=>Y.name).join("、"),he=S?y:!I,ue=()=>S?N(!y):R(!I),na=["wb-page","wb-home",G?"":"no-hub",I?"hub-hidden":"",y?"hub-open":""].filter(Boolean).join(" "),Ye=e(nt,{faces:i,projects:n,closed:t?t.closedProjects||[]:[],perProject:o,activeId:void 0,onHome:()=>{},onEnter:m},e(Xa,{data:t,health:h,backups:f,onOpen:U}),d===void 0?null:e("span",{className:"wb-home-error",title:d},e(j,{name:"alert",size:"1em"}),e("span",{className:"wb-clamp1"},`读取失败：${d}`)),e("span",{className:"wb-sep"}),G?e(x,{attrs:{"data-workbench-hub-toggle":"","aria-pressed":he},onClick:ue,title:S?"打开或收起右侧滑出的全局会话":"显示或收起右侧的全局会话"},e(j,{name:"chat",size:"1em"}),`${he?"收起":S?"打开":"显示"}全局会话${L>0?`（新进展 ${L}）`:""}`):null,H&&!E?e(x,{onClick:()=>s.length>0?i.nav.open(s[0].id):i.nav.start(H.workspaceId)},e(j,{name:"chat",size:"1em"}),"全局会话"):null,e(x,{icon:!0,onClick:()=>{window.dispatchEvent(new Event(ke))},disabled:b,title:b?"读取中…":"重新读取项目",attrs:{"aria-label":"刷新"}},e(j,{name:"refresh",size:"1.05em"})),e(x,{onClick:()=>v(Y=>Y==="import"?!1:"import"),title:"把电脑上已有的项目（git 仓库）复制进工作台；带工作台记忆的项目直接接上",attrs:{"data-workbench-import-open":""}},e(j,{name:"plus",size:"1em"}),"导入项目"),e(x,{primary:!0,onClick:()=>v(Y=>Y==="new"?!1:"new"),title:"在 projects/ 下新建并注册一个项目",attrs:{"data-workbench-new-open":""}},e(j,{name:"plus",size:"1em"}),"新建项目"));return c==="hud"?e(Ar,{rootRef:M,leftRef:B,rootClass:na,topBar:Ye,data:t,projects:n,perProject:o,running:r,error:d,loading:b,onEnter:m,creating:u,setCreating:v,onCreated:D,reload:l,totals:ee,blockedNames:de,docked:G,hub:H,hubSessions:s,hubShown:he,unread:L,hubFiles:K,reloadHubFiles:q,hubOwner:V,systemTab:z,pickSystem:C,health:h,backups:f,faces:i,SessionProvider:w,renderSlot:g,cardDrag:te}):e("div",{ref:M,className:na,"data-workbench-home":""},Ye,e("div",{className:"wb-home-shell"},e("div",{ref:B,className:"wb-home-left wb-scroll","data-workbench-home-left":""},u==="import"?e(Va,{projects:n,onCancel:()=>v(!1),onDone:D}):u?e(Ga,{projects:n,onCancel:()=>v(!1),onCreated:D}):null,t&&t.relocate?e(ht,{key:"relocate",result:t.relocate,onDone:l}):null,e(mt,{key:"attention",onEnter:m}),!u&&t&&t.setup&&!t.setup.complete?e(it,{key:"setup",setup:t.setup,onCreate:()=>v("new"),onImport:()=>v("import"),onDone:l}):null,t?e(Ka,{ledger:t.ledger,onCleared:l}):null,t===void 0?e("div",{className:"wb-home-empty wb-glass"},b?"加载中…":"没有数据"):e(yr,{projects:n,totals:ee,running:r,blockedNames:de,hubHere:G}),t===void 0?null:e(kr,{projects:n,onEnter:m}),t===void 0?null:e("section",{"data-workbench-projects":String(n.length)},e(aa,{title:"项目",hint:n.length===0?"":Lt(t,n)||(te.error?`排序没保存：${te.error}`:"悬停看完整交接，点击进入；按住左上角角标拖动排序")},e(Qa,{label:"管理项目"})),n.length===0?e("div",{className:"wb-home-empty wb-glass"},"还没有项目。点右上角“新建项目”，或在 projects/<目录>/.workbench/project.json 声明一个项目后刷新。"):e("div",{className:"wb-home-cards"},...te.arrange().map(Y=>{const ae=n[Y];return e($r,{key:ae.id,project:ae,accent:ie(ae,Y),sessions:o[Y]||[],onEnter:()=>m(ae.id),menu:e(Za,{project:ae,running:(o[Y]||[]).some(se=>se.running)}),drag:te.forCard(ae)})})),e(tt,{closed:t.closedProjects})),t&&t.problems&&t.problems.length>0?e("section",{className:"wb-home-problems","data-workbench-problems":String(t.problems.length)},e("div",{className:"head"},e(j,{name:"alert",size:"1em"}),`问题项目 ${t.problems.length} 个（未注册）`),...t.problems.map((Y,ae)=>e("div",{key:ae,className:"row"},e("code",null,Y.dir),`：${Y.message}`))):null,e("section",{className:"wb-home-lower"},e("div",{className:"wb-home-feed wb-glass"},e(aa,{title:"最近动态",hint:"插件每轮结束自动记录 §0 变化，全局会话开场也会读到"}),e(Rt,{monthly:t?t.progressMonthly:void 0,projects:n}),e(xr,{entries:t?t.progress:void 0,projects:n,onEnter:m})),e(Cr,{tab:z,onTab:C,hubOwner:V,hubFiles:K,reloadHubFiles:q,projects:n,reload:l,health:h,backups:f}))),G?e("div",{className:"wb-chat","data-workbench-hub-dock":he?"open":"closed"},e(xa,{key:"hub",project:H,accent:p.accent,sessions:s,faces:i,SessionProvider:w,renderSlot:g})):null))}me.push(`
/* project page · head */
.wb .wb-proj-hero { display: flex; align-items: center; gap: ${a(1.1)}; row-gap: ${a(.6)}; padding: ${a(.2)} ${a(.4)}; flex: none; flex-wrap: wrap; min-width: 0; }
.wb .wb-proj-big {
  width: ${a(3.6)}; height: ${a(3.6)}; border-radius: ${a(1)}; display: grid; place-items: center; flex: none;
  font-family: var(--wb-mono); font-weight: 700; font-size: ${a(1.05)}; color: var(--c);
  background: linear-gradient(145deg, color-mix(in srgb, var(--c) 30%, transparent), color-mix(in srgb, var(--c) 6%, transparent));
  border: 1px solid color-mix(in srgb, var(--c) 55%, transparent); box-shadow: 0 0 ${a(2)} ${a(-.5)} var(--c);
}
.wb .wb-proj-title { min-width: 0; flex: 1 1 ${a(14)}; }
.wb .wb-proj-title h1 { margin: 0; font-size: ${a(1.65)}; font-weight: 700; line-height: 1.25; color: var(--wb-text); }
.wb .wb-proj-title .summary { color: var(--wb-muted); font-size: ${a(.9)}; margin-top: ${a(.2)}; }
.wb .wb-proj-meta { display: flex; gap: ${a(.45)}; flex-wrap: wrap; align-items: center; margin-left: auto; min-width: 0; }

/* project page · two columns: only the left body scrolls */
.wb .wb-proj-grid { flex: 1; min-height: 0; display: grid; gap: var(--wb-gap); grid-template-columns: minmax(0, 5fr) minmax(0, 6.5fr); grid-template-rows: minmax(0, 1fr); }
.wb .wb-proj-left { min-height: 0; min-width: 0; display: flex; flex-direction: column; overflow: hidden; border-color: color-mix(in srgb, var(--c) 22%, var(--wb-line)); }
.wb .wb-proj-tabs { display: flex; align-items: center; gap: ${a(.25)}; padding: ${a(.55)} ${a(.6)}; border-bottom: 1px solid var(--wb-line); overflow-x: auto; scrollbar-width: none; flex: none; }
.wb .wb-proj-tools { margin-left: auto; display: flex; gap: ${a(.3)}; align-items: center; flex: none; padding-left: ${a(.5)}; }
.wb .wb-proj-tools .wb-btn { font-size: ${a(.8)}; }
.wb .wb-proj-body { flex: 1; min-height: 0; padding: ${a(1.1)} ${a(1.2)}; display: flex; flex-direction: column; gap: ${a(.9)}; }
.wb .wb-proj-body.wb-scroll { overflow-x: hidden; overflow-y: auto; }
.wb .wb-proj-body.wb-scroll > * { flex: none; }
.wb .wb-proj-body.fill { overflow: hidden; }
.wb .wb-proj-body.fill > * { flex: 1 1 auto; min-height: 0; }
.wb .wb-proj-files { padding: 0; }
.wb .wb-proj-files > .wb-glass { border: none; border-radius: 0; background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
.wb .wb-proj-dim { font-size: ${a(.85)}; color: var(--wb-faint); }
.wb .wb-fill-ask { display: flex; align-items: center; gap: ${a(.6)}; flex-wrap: wrap; padding: ${a(.6)} ${a(.75)}; border: 1px dashed color-mix(in srgb, var(--c, var(--wb-accent)) 45%, var(--wb-line)); border-radius: ${a(.6)}; font-size: ${a(.85)}; color: var(--wb-muted); line-height: 1.6; }
.wb .wb-fill-ask > span { flex: 1 1 16em; min-width: 0; }
.wb .wb-fill { display: flex; flex-direction: column; gap: ${a(.55)}; padding: ${a(.75)} ${a(.85)}; border: 1px solid color-mix(in srgb, var(--c, var(--wb-accent)) 55%, var(--wb-line)); border-radius: ${a(.6)}; background: color-mix(in srgb, var(--c, var(--wb-accent)) 6%, transparent); }
.wb .wb-fill-head { display: flex; align-items: center; gap: ${a(.5)}; flex-wrap: wrap; }
.wb .wb-fill-head b { color: var(--wb-text); font-size: ${a(.95)}; flex: 1 1 auto; }
.wb .wb-fill-note { font-size: ${a(.8)}; color: var(--wb-muted); line-height: 1.6; }
.wb .wb-fill-q { font-size: ${a(.82)}; color: var(--wb-warn); line-height: 1.6; white-space: pre-wrap; }
.wb .wb-fill-body { max-height: ${a(26)}; overflow: auto; padding: ${a(.4)} ${a(.6)}; border: 1px solid var(--wb-line); border-radius: ${a(.45)}; background: var(--wb-solid); font-size: ${a(.85)}; }
.wb .wb-sync { display: flex; flex-direction: column; gap: ${a(.5)}; padding: ${a(.2)} 0; }
.wb .wb-sync-actions { display: flex; gap: ${a(.45)}; }
.wb .wb-sync-row { display: grid; grid-template-columns: ${a(6.5)} minmax(0, 1fr); gap: ${a(.6)}; font-size: ${a(.82)}; line-height: 1.5; }
.wb .wb-sync-row .k, .wb .wb-sync-auto .k { color: var(--wb-muted); }
.wb .wb-sync-row .v { color: var(--wb-text); overflow-wrap: anywhere; }
.wb .wb-sync-remote { display: flex; align-items: center; gap: ${a(.5)}; flex-wrap: wrap; }
.wb .wb-sync-remote-edit { display: flex; gap: ${a(.45)}; align-items: center; }
.wb .wb-sync-remote-edit input { flex: 1 1 auto; min-width: 0; font: inherit; font-size: ${a(.8)}; color: var(--wb-text); background: var(--wb-solid); border: 1px solid var(--wb-line-2); border-radius: ${a(.35)}; padding: ${a(.25)} ${a(.45)}; }
.wb .wb-sync-result { display: flex; flex-direction: column; gap: ${a(.3)}; padding: ${a(.5)} ${a(.6)}; border: 1px solid var(--wb-line); border-radius: ${a(.5)}; background: color-mix(in srgb, var(--c, var(--wb-accent)) 5%, transparent); }
.wb .wb-sync-list { margin: 0; padding-left: ${a(1.2)}; font-size: ${a(.76)}; color: var(--wb-muted); font-family: var(--wb-mono, monospace); overflow-wrap: anywhere; }
.wb .wb-sync-auto { display: flex; align-items: center; gap: ${a(.5)}; font-size: ${a(.82)}; flex-wrap: wrap; }
.wb .wb-sync-auto select, .wb .wb-sync-auto input { font: inherit; color: var(--wb-text); background: var(--wb-solid); border: 1px solid var(--wb-line-2); border-radius: ${a(.35)}; padding: ${a(.15)} ${a(.35)}; }
.wb .wb-sync-agree { display: flex; align-items: flex-start; gap: ${a(.4)}; font-size: ${a(.76)}; color: var(--wb-warn); line-height: 1.5; }
.wb .wb-sync-note { line-height: 1.6; font-size: ${a(.76)}; }
.wb .wb-data-head { display: flex; align-items: baseline; gap: ${a(.6)}; flex-wrap: wrap; font-size: ${a(.86)}; margin-top: ${a(.3)}; }
.wb .wb-data-head b { color: var(--wb-text); }
.wb .wb-data-state { color: var(--c, var(--wb-accent)); font-weight: 600; }
.wb .wb-data-cats { display: flex; flex-direction: column; border: 1px solid var(--wb-line); border-radius: ${a(.5)}; }
.wb .wb-data-cat { display: grid; grid-template-columns: minmax(0, 1fr) auto ${a(7.5)}; gap: ${a(.6)}; align-items: center; padding: ${a(.35)} ${a(.6)}; font-size: ${a(.82)}; border-bottom: 1px solid var(--wb-line); }
.wb .wb-data-cat:last-child { border-bottom: none; }
.wb .wb-data-cat .c { color: var(--wb-muted); font-variant-numeric: tabular-nums; }
.wb .wb-data-cat select, .wb .wb-data-rule select, .wb .wb-data-rule input { font: inherit; font-size: ${a(.8)}; color: var(--wb-text); background: var(--wb-solid); border: 1px solid var(--wb-line-2); border-radius: ${a(.35)}; padding: ${a(.15)} ${a(.35)}; min-width: 0; }
.wb .wb-data-rules { display: flex; flex-direction: column; gap: ${a(.3)}; }
.wb .wb-data-rule { display: grid; grid-template-columns: minmax(0, 1.2fr) auto minmax(0, 1.5fr) auto; gap: ${a(.5)}; align-items: center; font-size: ${a(.8)}; }
.wb .wb-data-rule.add { grid-template-columns: minmax(0, 1fr) auto auto; }
.wb .wb-data-rule code { overflow-wrap: anywhere; }
.wb .wb-data-bar { height: ${a(.5)}; border-radius: ${a(.25)}; background: var(--wb-line); overflow: hidden; }
.wb .wb-data-bar > i { display: block; height: 100%; background: var(--c, var(--wb-accent)); transition: width 0.4s; }
.wb[data-wb-theme="hud"] .wb-data-cats, .wb[data-wb-theme="hud"] .wb-data-cat select, .wb[data-wb-theme="hud"] .wb-data-rule select, .wb[data-wb-theme="hud"] .wb-data-rule input, .wb[data-wb-theme="hud"] .wb-data-bar { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-sync-result, .wb[data-wb-theme="hud"] .wb-sync-auto select, .wb[data-wb-theme="hud"] .wb-sync-auto input { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-sync-row { font-family: var(--wb-mono); }
.wb .wb-proj-result { display: flex; align-items: flex-start; gap: ${a(.4)}; font-size: ${a(.82)}; line-height: 1.5; color: var(--wb-text); }
.wb .wb-proj-result > svg { margin-top: ${a(.15)}; color: var(--t, var(--wb-ok)); }

/* overview · §0 vertical steps + section tiles */
.wb .wb-proj-ov { display: flex; flex-direction: column; gap: ${a(1)}; min-width: 0; }
.wb .wb-proj-ov > * { flex: none; }
.wb .wb-proj-intro { font-size: ${a(.85)}; color: var(--wb-muted); line-height: 1.6; }
.wb .wb-proj-handoff {
  position: relative; padding: ${a(1)} ${a(1.1)}; border-radius: var(--wb-radius-s);
  background: linear-gradient(160deg, color-mix(in srgb, var(--c) 10%, transparent), color-mix(in srgb, var(--wb-bg0) 30%, transparent) 70%);
  border: 1px solid color-mix(in srgb, var(--c) 30%, var(--wb-line));
}
.wb .wb-proj-handoff .hd { display: flex; align-items: center; gap: ${a(.5)}; margin-bottom: ${a(.9)}; flex-wrap: wrap; }
.wb .wb-proj-handoff .hd b { font-family: var(--wb-mono); color: var(--c); font-size: ${a(1.05)}; }
.wb .wb-proj-handoff .hd .name { font-weight: 650; }
.wb .wb-proj-handoff .hd .hint { margin-left: auto; font-size: ${a(.75)}; color: var(--wb-faint); }
.wb .wb-proj-steps { position: relative; display: flex; flex-direction: column; gap: ${a(.95)}; }
.wb .wb-proj-steps::before { content: ""; position: absolute; left: ${a(.85)}; top: ${a(.9)}; bottom: ${a(.9)}; width: 1px; background: var(--wb-line-2); }
.wb .wb-proj-step { position: relative; display: grid; grid-template-columns: ${a(1.75)} minmax(0, 1fr); gap: ${a(.75)}; cursor: pointer; border-radius: ${a(.5)}; outline: none; }
.wb .wb-proj-step:focus-visible { box-shadow: 0 0 0 1px color-mix(in srgb, var(--c) 60%, transparent); }
.wb .wb-proj-step .node {
  width: ${a(1.75)}; height: ${a(1.75)}; border-radius: 50%; display: grid; place-items: center; z-index: 1; color: var(--t);
  background: color-mix(in srgb, var(--t) 16%, var(--wb-solid)); border: 1px solid color-mix(in srgb, var(--t) 55%, transparent); box-shadow: 0 0 ${a(.8)} ${a(-.2)} var(--t);
}
.wb .wb-proj-step .k { font-size: ${a(.78)}; font-weight: 650; color: var(--t); margin-bottom: ${a(.15)}; }
.wb .wb-proj-step .v { font-size: ${a(.92)}; line-height: 1.65; color: var(--wb-text); word-break: break-word; }
.wb .wb-proj-secs-h { font-size: ${a(.78)}; color: var(--wb-faint); margin-bottom: ${a(-.4)}; }
.wb .wb-proj-secs { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${a(15)}), 1fr)); gap: ${a(.6)}; }
.wb .wb-proj-sec {
  display: flex; flex-direction: column; gap: ${a(.3)}; min-width: 0; padding: ${a(.7)} ${a(.85)}; border-radius: ${a(.6)};
  font: inherit; text-align: left; color: var(--wb-text); background: var(--wb-panel-2); border: 1px solid var(--wb-line); cursor: pointer; transition: border-color .15s, background .15s;
}
.wb .wb-proj-sec:hover { border-color: var(--wb-line-2); }
.wb .wb-proj-sec.active { border-color: color-mix(in srgb, var(--c) 60%, transparent); background: color-mix(in srgb, var(--c) 10%, var(--wb-panel-2)); }
.wb .wb-proj-sec .t { display: flex; align-items: center; gap: ${a(.45)}; font-weight: 600; font-size: ${a(.9)}; min-width: 0; }
.wb .wb-proj-sec .t .m { font-family: var(--wb-mono); color: var(--c); font-size: ${a(.8)}; flex: none; }
.wb .wb-proj-sec .t .name { min-width: 0; }
.wb .wb-proj-sec .t .b { margin-left: auto; font-size: ${a(.72)}; color: var(--wb-faint); font-weight: 500; flex: none; font-variant-numeric: tabular-nums; }
.wb .wb-proj-sec .s { font-size: ${a(.8)}; color: var(--wb-muted); line-height: 1.5; }

/* detail card: an opened section or a previewed document */
.wb .wb-proj-preview { flex: none; min-width: 0; border-radius: ${a(.65)}; overflow: hidden; border: 1px solid color-mix(in srgb, var(--c) 40%, var(--wb-line)); background: color-mix(in srgb, var(--wb-solid) 55%, transparent); }
.wb .wb-proj-preview .bar { display: flex; align-items: center; gap: ${a(.5)}; padding: ${a(.4)} ${a(.5)} ${a(.4)} ${a(.8)}; background: color-mix(in srgb, var(--c) 8%, transparent); border-bottom: 1px solid color-mix(in srgb, var(--c) 25%, var(--wb-line)); }
.wb .wb-proj-preview .bar > svg { color: var(--c); }
.wb .wb-proj-preview .bar .file { flex: 1; min-width: 0; font-size: ${a(.82)}; font-weight: 600; }
.wb .wb-proj-preview .bar .file.mono { font-family: var(--wb-mono); font-weight: 500; }
.wb .wb-proj-preview .content { padding: ${a(.5)} ${a(.9)} ${a(.7)}; }
.wb .wb-proj-preview pre { margin: 0; font-size: ${a(.8)}; line-height: 1.55; white-space: pre-wrap; word-break: break-word; font-family: var(--wb-mono); }

/* documents */
.wb .wb-proj-docs-h { display: flex; align-items: center; gap: ${a(.5)}; }
.wb .wb-proj-docs-h > svg { color: var(--wb-warn); }
.wb .wb-proj-docs-h .count { margin-left: auto; font-weight: 700; font-size: ${a(1.2)}; font-variant-numeric: tabular-nums; }
.wb .wb-proj-docs-h .hint { color: var(--wb-muted); font-size: ${a(.85)}; }
.wb .wb-proj-docs { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${a(9.5)}), 1fr)); gap: ${a(.6)}; }
.wb .wb-proj-doc {
  display: flex; flex-direction: column; align-items: flex-start; gap: ${a(.4)}; min-width: 0; padding: ${a(.8)}; border-radius: ${a(.65)};
  font: inherit; text-align: left; color: var(--wb-text); background: var(--wb-panel-2); border: 1px solid var(--wb-line); cursor: pointer; transition: border-color .15s, background .15s;
}
.wb .wb-proj-doc:disabled { cursor: default; }
.wb .wb-proj-doc:hover:not(:disabled), .wb .wb-proj-doc.active { border-color: color-mix(in srgb, var(--c) 60%, transparent); background: color-mix(in srgb, var(--c) 10%, var(--wb-panel-2)); }
.wb .wb-proj-doc > svg { color: var(--c); }
.wb .wb-proj-doc .n { font-size: ${a(.85)}; font-weight: 600; line-height: 1.35; word-break: break-all; }
.wb .wb-proj-doc .k { font-size: ${a(.72)}; line-height: 1.4; color: var(--wb-faint); }

/* todos: summary ring over the reused StatusPanel */
.wb .wb-proj-todohead { display: flex; align-items: center; gap: ${a(1)}; }
.wb .wb-proj-todohead .big { font-weight: 650; }
.wb .wb-proj-todohead .sub { color: var(--wb-muted); font-size: ${a(.85)}; margin-top: ${a(.15)}; }
.wb .wb-proj-ring { width: ${a(3.4)}; height: ${a(3.4)}; flex: none; }
.wb .wb-proj-ring .arc { filter: drop-shadow(0 0 ${a(.2)} var(--c)); }
.wb .wb-proj-wrap > .wb-glass { box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; background: color-mix(in srgb, var(--wb-panel-2) 60%, transparent); }
.wb .wb-proj-todos [data-workbench-panel="status"] > div:last-child > div:first-child { max-height: none !important; overflow: visible !important; }

/* in-page editor of 项目信息.md */
.wb .wb-proj-editor { display: flex; flex-direction: column; gap: ${a(.5)}; min-height: 0; }
.wb .wb-proj-editor .bar { display: flex; align-items: center; gap: ${a(.5)}; flex: none; flex-wrap: wrap; }
.wb .wb-proj-editor .bar .name { font-weight: 600; font-size: ${a(.9)}; }
.wb .wb-proj-editor textarea {
  flex: 1; min-height: ${a(14)}; width: 100%; resize: none; padding: ${a(.6)} ${a(.75)}; font-family: var(--wb-mono); font-size: ${a(.82)}; line-height: 1.6;
  color: var(--wb-text); background: color-mix(in srgb, var(--wb-solid) 85%, transparent); border: 1px solid var(--wb-line-2); border-radius: ${a(.6)}; outline: none;
}
.wb .wb-proj-editor textarea:focus { border-color: color-mix(in srgb, var(--c) 60%, transparent); }
.wb .wb-proj-editor .tip { font-size: ${a(.75)}; color: var(--wb-faint); flex: none; line-height: 1.5; }

@container (max-width: 1100px) {
  .wb .wb-proj-grid { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) minmax(0, 1fr); }
}
@container (max-width: 760px) {
  .wb .wb-proj-meta { margin-left: 0; }
  .wb .wb-proj-big { width: ${a(2.8)}; height: ${a(2.8)}; }
}

/* chat panel (project page and home hub dock) */
.wb .wb-chat { display: flex; flex-direction: column; min-height: 0; min-width: 0; overflow: hidden; border-color: color-mix(in srgb, var(--c) 22%, var(--wb-line)); }
.wb .wb-chat-head {
  display: flex; align-items: center; gap: ${a(.5)}; row-gap: ${a(.4)}; padding: ${a(.7)} ${a(1)}; flex: none; flex-wrap: wrap; min-width: 0;
  border-bottom: 1px solid var(--wb-line); background: linear-gradient(90deg, color-mix(in srgb, var(--c) 8%, transparent), transparent 60%);
}
.wb .wb-chat-title { font-weight: 650; font-size: ${a(.98)}; min-width: 0; flex: 0 1 auto; }
.wb .wb-chat-tools { margin-left: auto; display: flex; align-items: center; gap: ${a(.4)}; min-width: 0; flex-wrap: wrap; justify-content: flex-end; }
.wb .wb-chat-select {
  font: inherit; font-size: ${a(.82)}; max-width: ${a(15)}; min-width: 0; padding: ${a(.3)} ${a(.5)}; border-radius: ${a(.6)};
  border: 1px solid var(--wb-line-2); background: var(--wb-solid); color: var(--wb-text); cursor: pointer;
}
.wb .wb-chat-fail { display: inline-flex; align-items: center; gap: ${a(.3)}; font-size: ${a(.8)}; color: var(--wb-text); min-width: 0; }
.wb .wb-chat-fail > svg { color: var(--wb-err); }
/* 岗位 row under a project chat header */
.wb .wb-roles { flex: none; display: flex; flex-direction: column; gap: ${a(.45)}; padding: ${a(.5)} ${a(1)}; border-bottom: 1px solid var(--wb-line); min-width: 0; }
.wb .wb-roles-row { display: flex; align-items: center; gap: ${a(.4)}; flex-wrap: wrap; min-width: 0; }
.wb .wb-roles-lbl { display: inline-flex; align-items: center; gap: ${a(.3)}; font-size: ${a(.8)}; color: var(--wb-muted); margin-right: ${a(.2)}; }
.wb .wb-roles-lbl > svg { color: var(--c); }
.wb .wb-roles-none { font-size: ${a(.8)}; color: var(--wb-faint); }
.wb .wb-role {
  display: inline-flex; align-items: center; gap: ${a(.35)}; padding: ${a(.2)} ${a(.6)}; border-radius: 99em; font: inherit; font-size: ${a(.8)}; line-height: 1.4;
  color: var(--wb-text); white-space: nowrap; cursor: pointer; border: 1px solid color-mix(in srgb, var(--c) 40%, transparent); background: color-mix(in srgb, var(--c) 9%, transparent);
}
.wb .wb-role:hover { background: color-mix(in srgb, var(--c) 18%, transparent); }
.wb .wb-role .code { font-family: var(--wb-mono, var(--dsw-font-mono, monospace)); font-size: ${a(.72)}; color: var(--c); }
.wb .wb-role .tag { font-size: ${a(.7)}; padding: 0 ${a(.35)}; border-radius: 99em; color: var(--wb-warn, #f5b84a); border: 1px solid color-mix(in srgb, var(--wb-warn, #f5b84a) 50%, transparent); }
.wb .wb-role.pending { border-style: dashed; }
.wb .wb-role .n { font-size: ${a(.7)}; min-width: ${a(1.1)}; text-align: center; padding: 0 ${a(.3)}; border-radius: 99em; background: color-mix(in srgb, var(--c) 25%, transparent); }
.wb .wb-todo-owner { display: inline-block; margin: 0 ${a(.15)}; padding: 0 ${a(.4)}; border-radius: 99em; font-size: ${a(.75)}; line-height: 1.5; text-decoration: none; color: var(--wb-text); border: 1px solid color-mix(in srgb, var(--c, var(--wb-accent)) 45%, transparent); background: color-mix(in srgb, var(--c, var(--wb-accent)) 12%, transparent); }
.wb[data-wb-theme="hud"] .wb-todo-owner { border-radius: 0; font-family: var(--wb-mono); }
.wb .wb-role.add { color: var(--wb-muted); border-style: dashed; border-color: var(--wb-line-2); background: transparent; }
.wb .wb-role.add:hover { color: var(--wb-text); border-color: var(--c); }
.wb .wb-roles-form { display: flex; align-items: center; gap: ${a(.4)}; flex-wrap: wrap; min-width: 0; }
.wb .wb-roles-in {
  font: inherit; font-size: ${a(.82)}; padding: ${a(.3)} ${a(.55)}; border-radius: ${a(.5)}; min-width: 0; box-sizing: border-box;
  border: 1px solid var(--wb-line-2); background: var(--wb-solid); color: var(--wb-text); outline: none;
}
.wb .wb-roles-in:focus { border-color: var(--c); }
.wb .wb-roles-in.name { flex: 0 1 ${a(9)}; }
.wb .wb-roles-in.duty { flex: 1 1 ${a(16)}; }
.wb .wb-roles-check { display: inline-flex; align-items: center; gap: ${a(.3)}; font-size: ${a(.78)}; color: var(--wb-muted); cursor: pointer; white-space: nowrap; }
.wb .wb-roles-msg { font-size: ${a(.78)}; color: var(--wb-muted); }
.wb .wb-role-suggest { flex: none; display: flex; flex-direction: column; gap: ${a(.35)}; padding: ${a(.45)} ${a(.8)}; border-bottom: 1px solid var(--wb-line); background: color-mix(in srgb, var(--c, var(--wb-accent)) 6%, transparent); }
.wb .wb-role-suggest .wb-roles-lbl { display: inline-flex; align-items: center; gap: ${a(.3)}; font-size: ${a(.8)}; color: var(--wb-muted); }
.wb .wb-roles-msg.ok { color: var(--wb-ok, #3ddc97); }
.wb .wb-roles-msg.err { color: var(--wb-err, #ff6b6b); }
.wb[data-wb-theme="hud"] .wb-role, .wb[data-wb-theme="hud"] .wb-roles-in { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-role .name { font-family: var(--wb-mono); }
.wb .wb-chat-body { flex: 1; min-height: 0; display: flex; }
.wb .wb-chat-empty { flex: 1; min-height: 0; display: flex; flex-direction: column; overflow-x: hidden; overflow-y: auto; scrollbar-width: thin; }
.wb .wb-chat-empty-in { margin: auto; display: flex; flex-direction: column; align-items: center; gap: ${a(.9)}; text-align: center; padding: ${a(2)}; }
.wb .wb-chat-orb {
  width: ${a(5)}; height: ${a(5)}; border-radius: ${a(1.4)}; display: grid; place-items: center; flex: none; color: var(--c);
  background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--c) 35%, transparent), color-mix(in srgb, var(--c) 6%, transparent));
  border: 1px solid color-mix(in srgb, var(--c) 50%, transparent); box-shadow: 0 0 ${a(3)} ${a(-.6)} var(--c);
}
.wb .wb-chat-empty h3 { margin: 0; font-size: ${a(1.15)}; font-weight: 650; color: var(--wb-text); }
.wb .wb-chat-empty p { margin: 0; color: var(--wb-muted); font-size: ${a(.9)}; max-width: ${a(26)}; line-height: 1.7; }
.wb .wb-chat-facts { display: flex; gap: ${a(.5)}; flex-wrap: wrap; justify-content: center; }
.wb .wb-chat-fallback { padding: ${a(1.2)}; font-size: ${a(.9)}; color: var(--wb-muted); }
`);const Ht=new Map;function _r(t){if(t)for(let n=t.parentElement;n&&!n.classList.contains("wb");n=n.parentElement){const o=getComputedStyle(n).overflowY;if(o!=="auto"&&o!=="scroll"||n.scrollHeight<=n.clientHeight)continue;const r=n.getBoundingClientRect(),s=t.getBoundingClientRect(),i=8;let l=0;s.top<r.top?l=s.top-r.top-i:s.bottom>r.bottom&&(l=Math.min(s.top-r.top-i,s.bottom-r.bottom+i)),l!==0&&n.scrollTo({top:n.scrollTop+l,behavior:"smooth"});return}}function Bt(t){const n=Z.useRef(null);return J(()=>{if(t===void 0)return;const o=requestAnimationFrame(()=>_r(n.current));return()=>cancelAnimationFrame(o)},[t]),n}function re({message:t,tone:n,attrs:o}){if(t===void 0)return null;const r=n==="err"?{t:p.error,icon:"alert"}:n==="warn"?{t:p.warn,icon:"alert"}:{t:p.ok,icon:"check"};return e("div",{...o,className:"wb-proj-result",style:{"--t":r.t}},e(j,{name:r.icon,size:a(.9)}),e("span",null,t))}function Lr({done:t,total:n}){const o=n===0?0:Math.round(t/n*100),r=15.5,s=2*Math.PI*r;return e("svg",{viewBox:"0 0 36 36",className:"wb-proj-ring",role:"img","aria-label":`已完成 ${o}%`},e("circle",{cx:18,cy:18,r,fill:"none",strokeWidth:3,style:{stroke:"var(--wb-line-2)"}}),e("circle",{cx:18,cy:18,r,fill:"none",strokeWidth:3,strokeLinecap:"round",className:"arc",strokeDasharray:`${(s*o/100).toFixed(1)} ${s.toFixed(1)}`,transform:"rotate(-90 18 18)",style:{stroke:"var(--c)"}}),e("text",{x:18,y:21,textAnchor:"middle",fontSize:9,fontWeight:600,style:{fill:"var(--wb-text)"}},`${o}%`))}function $a({project:t,file:n,accent:o,onClose:r}){const[s,i]=$({data:void 0,error:void 0});J(()=>{let m=!0;return i({data:void 0,error:void 0}),F(ze($t,{id:t.id,path:n})).then(w=>{m&&i({data:w,error:void 0})}).catch(w=>{m&&i({data:void 0,error:Ie(w)})}),()=>{m=!1}},[t.id,n]);const{data:l,error:d}=s;let b;return d!==void 0?b=e(re,{message:`预览失败：${d}`,tone:"err"}):l===void 0?b=e("div",{className:"wb-proj-dim"},"加载中…"):l.kind==="image"||l.kind==="video"||l.kind==="audio"?b=e(Ct,{project:t,file:n,data:l}):l.kind!=="text"?b=e("div",{className:"wb-proj-dim"},"不是文本文件，不预览"):/\.md$/i.test(n)?b=e(De,{text:l.text}):b=e("pre",null,l.text),e("div",{"data-workbench-doc-preview":n,className:"wb-proj-preview",style:{"--c":o}},e("div",{className:"bar"},e(j,{name:"doc",size:a(.9)}),e("span",{className:"file mono wb-clamp1",title:n},n),e(zt,{project:t,file:n,data:l}),e(x,{onClick:r},"关闭")),e("div",{className:"content"},b))}function Hr({project:t,roles:n,sessionId:o,faces:r,onChanged:s}){ra.set(t.id,n);const[i,l]=$(!1),[d,b]=$({name:"",duty:"",refine:!0}),[m,w]=$(!1),[g,h]=$(void 0),f=async()=>{if(!m){if(d.name.trim()===""||d.duty.trim()===""){h({tone:"err",text:"岗位名称和大致职责都要填"});return}w(!0),h(void 0);try{const c=await F(dn,{method:"POST",body:JSON.stringify({id:t.id,name:d.name.trim(),duty:d.duty.trim(),sessionId:o,refine:d.refine})}),u=`${c.role.name}${c.role.code?`（${c.role.code}）`:""}`;h(c.wakeError?{tone:"err",text:`已添加${u}，但没能唤醒项目经理：${c.wakeError}。可以在对话里说“细化一下新岗位”。`}:c.woke?{tone:"ok",text:`已添加${u}，项目经理正在根据项目背景细化它的职责`,roleId:c.role.id,label:u}:{tone:"ok",text:`已添加${u}；项目经理下次发言时会先细化它`}),b({name:"",duty:"",refine:!0}),l(!1),s()}catch(c){h({tone:"err",text:`添加失败：${c instanceof Error?c.message:String(c)}`})}finally{w(!1)}}};return e("div",{className:"wb-roles","data-workbench-roles":""},e("div",{className:"wb-roles-row"},e("span",{className:"wb-roles-lbl",title:"项目经理（这个会话）会按岗位职责自动把问题交给对应岗位；点岗位可以 @ 它直接点名"},e(j,{name:"users",size:a(.85)}),"岗位"),n.length===0?e("span",{className:"wb-roles-none"},"还没有岗位，项目经理自己做"):null,...n.map(c=>{const u=o===void 0?void 0:c.sessions[o],v=[`${c.name}${c.code?`（${c.code}）`:""} · id ${c.id}`,`职责：${c.duty||"（未写）"}`,c.pending?"状态：待项目经理细化":c.triggers?`触发词：${c.triggers}`:"",c.handoff?`交接：${c.handoff}`:"",`负责的项目待办：${c.projectTodos||0} 项 · 岗位自己的步骤：${c.openTodos} 项`,"点击查看职责、待办和使用方式"].filter(Boolean).join(`
`);return e("button",{key:c.id,type:"button",title:v,className:`wb-role${c.pending?" pending":""}`,onClick:()=>Ue.set({projectId:t.id,roleId:c.id,sessionId:o}),"data-workbench-role":c.id},c.code?e("span",{className:"code"},c.code):null,e("span",{className:"name"},c.name),c.pending?e("span",{className:"tag"},"待细化"):null,c.projectTodos>0?e("span",{className:"n",title:`负责 ${c.projectTodos} 项项目待办`},c.projectTodos):null)}),e("button",{type:"button",className:"wb-role add",onClick:()=>{l(c=>!c),h(void 0)},"data-workbench-role-add":"",title:"只填名称和大致职责，项目经理会根据项目背景细化"},e(j,{name:"plus",size:a(.8)}),i?"收起":"添加岗位")),i?e("form",{className:"wb-roles-form","data-workbench-role-form":"",onSubmit:c=>{c.preventDefault(),f()}},e("input",{value:d.name,maxLength:12,placeholder:"岗位名称，如 推广","aria-label":"岗位名称",className:"wb-roles-in name",onChange:c=>b(u=>({...u,name:c.target.value}))}),e("input",{value:d.duty,maxLength:300,placeholder:"大致职责，一句话，如 把新文章推到社交平台并跟踪数据","aria-label":"大致职责",className:"wb-roles-in duty",onChange:c=>b(u=>({...u,duty:c.target.value}))}),e("label",{className:"wb-roles-check",title:"勾选后立即唤醒当前的项目经理会话去细化（会消耗 token）；不勾则等它下次发言时再细化"},e("input",{type:"checkbox",checked:d.refine,onChange:c=>b(u=>({...u,refine:c.target.checked}))}),"马上让项目经理细化"),e(x,{primary:!0,disabled:m,onClick:()=>{f()},attrs:{"data-workbench-role-submit":""}},m?"添加中…":"添加")):null,g===void 0?null:e("div",{className:`wb-roles-msg ${g.tone}`},Ur(g,n)))}function Ut(t){return t.split(/([@＠][^\s@＠，。；、,;:：（）()【】]+)/).filter(n=>n!=="").map((n,o)=>/^[@＠]/.test(n)?e("span",{key:o,className:"wb-todo-owner",title:"负责岗位"},n.replace("＠","@")):n)}function Br(t,n){const o=t?t.closest('[data-workbench-panel="chat"]'):document.querySelector('[data-workbench-panel="chat"]'),r=o&&o.querySelector('[contenteditable="true"]');if(!r)return!1;const s=r.textContent||"";if(r.focus(),[`@${n} `,`＠${n} `].some(d=>s.includes(d))||s.endsWith(`@${n}`))return!0;const i=window.getSelection();if(i){const d=document.createRange();d.selectNodeContents(r),d.collapse(!1),i.removeAllRanges(),i.addRange(d)}const l=`${s===""||/\s$/.test(s)?"":" "}@${n} `;return document.execCommand("insertText",!1,l)||(r.textContent=s+l),!0}function Ur(t,n){if(t.roleId===void 0)return t.text;const o=n.find(r=>r.id===t.roleId);return o!==void 0&&!o.pending?`${t.label}已由项目经理细化完成，鼠标停在岗位上可以看职责和触发词`:t.text}function xa({project:t,accent:n,sessions:o,faces:r,SessionProvider:s,renderSlot:i,roles:l,suggestions:d,onRolesChanged:b}){const[m,w]=$(()=>Et.get(t.id)),[g,h]=$(!1),[f,c]=$(void 0),u=r.sessions.getSnapshot().byId||{},v=r.workspaces.getSnapshot().archivedSessionIds||[],I=m!==void 0&&u[m]!==void 0&&!v.includes(m)?m:void 0,T=I!==void 0?I:o[0]?o[0].id:void 0,R=t.id==="hub",y=O=>{Et.set(t.id,O),w(O)},N=async()=>{h(!0),c(void 0);try{y(await r.nav.connect(t.workspaceId))}catch(O){c(O instanceof Error?O.message:String(O))}finally{h(!1)}},S=o.some(O=>O.id===T),k=T===void 0?void 0:u[T],z=k!==void 0&&!k.blank,A=e("select",{className:"wb-chat-select",value:T||"",onChange:O=>y(O.target.value),title:"切换会话","aria-label":"切换会话","data-workbench-session-select":""},T!==void 0&&!S?e("option",{value:T},k&&!k.blank?k.displayTitle||"未命名":"新会话（未发送）"):null,...o.map(O=>e("option",{key:O.id,value:O.id},`${O.running?"● ":""}${O.displayTitle||"未命名"} · ${Ee(O.updatedAt)}`))),W=R?[["grid","所有项目交接"],["shield","共同宪法"],["send","可派单"]]:[["check","§0 交接"],["card","定位卡"],["shield","共同宪法"]];return e("section",{"data-workbench-panel":"chat",className:"wb-glass wb-chat",style:{"--c":n}},e("div",{className:"wb-chat-head"},e("span",{className:"wb-chat-title wb-clamp1",title:`AI · ${t.name}`},`AI · ${t.name}`),R?e(le,{tone:n,title:"不属于任何项目；开场知道所有项目的交接，可以用 dispatch_to_project 把任务直接派给项目会话（立即唤醒对方）"},e(j,{key:"i",name:"grid",size:a(.8)}),"全局 · 可派单"):e(le,{tone:n,title:"这个会话的工作目录就是本项目，开场自动认领身份"},e(j,{key:"i",name:"flag",size:a(.8)}),`已绑定 ${t.code||t.id}`),T===void 0?null:e(le,{tone:z?p.ok:p.muted,attrs:{"data-workbench-briefed":z?"yes":"no"},title:"开场简报：§0 当前交接、定位卡、共同宪法和各自宪法、工作台共享区"},e(j,{key:"i",name:z?"check":"clock",size:a(.8)}),z?"交接已注入":"首轮发言时注入交接"),e("span",{className:"wb-chat-tools"},f===void 0?null:e("span",{className:"wb-chat-fail",title:f},e(j,{key:"i",name:"alert",size:a(.85)}),e("span",{key:"t",className:"wb-clamp1"},`新建失败：${f}`)),T===void 0?null:A,e(x,{icon:!0,onClick:()=>{N()},disabled:g,title:g?"创建中…":"新会话",attrs:{"data-workbench-new-session":"","aria-label":"新会话"}},e(j,{name:g?"clock":"plus",size:a(1)})),T===void 0?null:e(x,{onClick:()=>r.nav.open(T),title:"在 dsh 主对话区打开这个会话",attrs:{"data-workbench-open-main":""}},e(j,{key:"i",name:"arrow",size:a(.85)}),"在主区打开"))),R||l===void 0?null:e(Hr,{project:t,roles:l,sessionId:T,faces:r,onChanged:b||(()=>{})}),R||!d||d.length===0?null:e(wo,{project:t,suggestions:d,sessionId:T,onChanged:b||(()=>{})}),T===void 0?e("div",{className:"wb-chat-empty","data-workbench-chat-empty":""},e("div",{className:"wb-chat-empty-in"},e("span",{className:"wb-chat-orb","aria-hidden":!0},e(j,{name:"chat",size:a(2.2)})),e("h3",null,"还没有会话"),e("p",null,R?"全局会话不属于任何项目，开场会读到所有项目的交接，可以直接把任务派给项目会话。":"新会话的工作目录就是本项目，开场自动读取 §0 交接、定位卡和宪法，不用你再交代背景。"),e("div",{className:"wb-chat-facts"},...W.map(([O,P])=>e(le,{key:P},e(j,{key:"i",name:O,size:a(.8)}),P))),e(x,{primary:!0,onClick:()=>{N()},disabled:g,attrs:{"data-workbench-new-session-primary":""}},e(j,{key:"i",name:"plus",size:a(.9)}),g?"创建中…":"新会话"))):e("div",{className:"wb-chat-body"},e(so,{key:T,sessionId:T,sessionService:r.sessionService,SessionProvider:s,renderSlot:i})))}function jr({project:t,accent:n,files:o,reloadFiles:r,reloadOverview:s}){const[i,l]=$({busy:void 0,message:void 0,tone:"ok",armed:!1,waiting:!1}),d=o?o.fill:void 0;if(J(()=>{if(!i.armed)return;const g=setTimeout(()=>l(h=>({...h,armed:!1})),5e3);return()=>clearTimeout(g)},[i.armed]),J(()=>{if(!i.waiting)return;if(d){l(f=>({...f,waiting:!1,message:void 0}));return}const g=Date.now(),h=setInterval(()=>{Date.now()-g>Jn?l(f=>({...f,waiting:!1})):window.dispatchEvent(new Event(ke))},Kn);return()=>clearInterval(h)},[i.waiting,!!d]),t.id==="hub"||!o)return null;const b=async(g,h,f,c)=>{l({busy:g,message:void 0,tone:"ok",armed:!1,waiting:!1});try{const u=await F(h,{method:"POST",body:JSON.stringify(f)});l({busy:void 0,message:c(u),tone:"ok",armed:!1,waiting:g==="start"}),await r(),s&&s()}catch(u){l({busy:void 0,message:`失败：${u instanceof Error?u.message:String(u)}`,tone:"err",armed:!1,waiting:!1}),r()}},m=e(re,{key:"fill-result",message:i.message,tone:i.tone,attrs:{"data-workbench-fill-result":""}});if(!d)return o.needsFill?e(Z.Fragment,null,m,e("div",{className:"wb-fill-ask","data-workbench-fill-ask":"",style:{"--c":n}},e("span",null,"项目信息和定位卡里还有没填的地方。可以让项目经理按项目名称和职责起草背景、场景、待办和铁律，你看过、点“采纳”才写进项目（会唤醒项目经理，花一些 token）。"),e(x,{primary:!0,disabled:i.busy!==void 0||i.waiting,attrs:{"data-workbench-fill":""},onClick:()=>{b("start",pn,{id:t.id},()=>"已唤醒项目经理起草，进度看右侧对话；草稿写好后会出现在这里")}},i.busy==="start"?"唤醒中…":i.waiting?"起草中…":"让项目经理补全"))):i.message===void 0?null:m;const w=d.targets||[];return e(Z.Fragment,null,m,e("section",{className:"wb-fill","data-workbench-fill-draft":"",style:{"--c":n}},e("div",{className:"wb-fill-head"},e("b",null,"项目经理的补全草稿"),e(x,{primary:!0,disabled:i.busy!==void 0||w.length===0,attrs:{"data-workbench-fill-adopt":""},title:w.length===0?"草稿里还没有能写进项目的小节":`写入：${w.join("、")}`,onClick:()=>{b("adopt",fn,{id:t.id,hash:d.hash},g=>`已写进项目：${(g.applied||[]).join("、")}。草稿移到了 ${g.archived}`)}},i.busy==="adopt"?"写入中…":"采纳，写进项目"),e(x,{disabled:i.busy!==void 0,primary:i.armed,attrs:{"data-workbench-fill-discard":i.armed?"armed":""},onClick:()=>{if(!i.armed){l(g=>({...g,armed:!0}));return}b("discard",gn,{id:t.id},g=>`已放弃，草稿移到了 ${g.archived}`)}},i.busy==="discard"?"处理中…":i.armed?"再点一次确认":"放弃")),e("div",{className:"wb-fill-note"},w.length===0?"草稿里还没有能写进项目的小节，项目经理可能还在写。":`采纳后写入：${w.join("、")}。想改哪里，直接在右边对话里告诉项目经理，它改完这里会自动更新。`),d.questions?e("div",{className:"wb-fill-q","data-workbench-fill-questions":""},`需要你确认：
${d.questions}`):null,e("div",{className:"wb-fill-body wb-scroll"},e(De,{text:d.text}))))}function Fr({draft:t,onChange:n,onSave:o,onCancel:r}){return e("div",{className:"wb-proj-editor"},e("div",{className:"bar"},e("span",{className:"wb-label",style:{"--t":"var(--c)"}},"MD"),e("span",{className:"name"},`编辑 ${fe.memory}`),e("span",{className:"wb-spacer"}),e(x,{primary:!0,attrs:{"data-workbench-save":""},onClick:o,disabled:t.busy},t.busy?"保存中…":"保存"),e(x,{onClick:r,disabled:t.busy},"取消")),t.failure===void 0?null:e(re,{message:t.failure,tone:"err",attrs:{"data-workbench-save-result":""}}),e("textarea",{"data-workbench-editor":"memory",value:t.text,spellCheck:!1,onChange:s=>n(s.target.value),onKeyDown:s=>{(s.ctrlKey||s.metaKey)&&(s.key==="s"||s.key==="S")&&(s.preventDefault(),o())}}),e("div",{className:"tip"},"Ctrl/⌘+S 保存；保存时如果 agent 刚改过这个文件，会提示你先刷新，不会覆盖。§0 当前交接 ≤4KB、全文 ≤25KB，超出部分移入 .workbench/归档/。"))}function Wr({project:t,index:n,projects:o,perProject:r,faces:s,SessionProvider:i,renderSlot:l,onHome:d,onEnter:b,reloadOverview:m,data:w,health:g,backups:h,openSystem:f}){const c=ie(t,n),u=r[n]||[],v=typeof i=="function"&&s.sessionService&&typeof s.sessionService.retain=="function";return e("div",{"data-workbench-page":t.id,className:"wb-page wb-proj-page"},e(nt,{faces:s,projects:o,closed:w?w.closedProjects||[]:[],perProject:r,activeId:t.id,onHome:d,onEnter:b},e(Xa,{data:w,health:g,backups:h,onOpen:f})),e(Gr,{key:t.id,project:t,accent:c,sessions:u,projects:o,faces:s,SessionProvider:i,renderSlot:l,reloadOverview:m,canEmbed:v}))}me.push(`
/* ===================================================================== */
/* 指挥舱（HUD）风格 · 项目页                                             */
/* ===================================================================== */

/* 头部：六边形代号 + 名称 + 读数条 */
.wb[data-wb-theme="hud"] .wb-hp-hero { display: flex; align-items: center; gap: ${a(1.2)}; row-gap: ${a(.7)}; padding: ${a(.3)} ${a(.2)} 0; flex: none; flex-wrap: wrap; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-hex {
  position: relative; width: ${a(4.4)}; height: ${a(4.9)}; display: grid; place-items: center; flex: none;
  font-family: var(--wb-hud); font-weight: 700; font-size: ${a(1.25)}; color: var(--c); letter-spacing: 0.04em;
}
.wb[data-wb-theme="hud"] .wb-hp-hex svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.wb[data-wb-theme="hud"] .wb-hp-hex polygon { fill: color-mix(in srgb, var(--c) 12%, transparent); stroke: var(--c); stroke-width: 1.5; filter: drop-shadow(0 0 ${a(.4)} var(--c)); }
.wb[data-wb-theme="hud"] .wb-hp-hex .spin { transform-origin: 44px 49px; animation: wb-spin 30s linear infinite; }
.wb[data-wb-theme="hud"] .wb-hp-hex .spin circle { fill: none; stroke: var(--c); stroke-opacity: 0.4; stroke-width: 1; stroke-dasharray: 14 8 2 8; }
.wb[data-wb-theme="hud"] .wb-hp-hex b { position: relative; font-weight: 700; }
.wb[data-wb-theme="hud"] .wb-hp-title { min-width: 0; flex: 1 1 ${a(14)}; }
.wb[data-wb-theme="hud"] .wb-hp-title h1 { margin: 0; display: flex; align-items: baseline; gap: ${a(.8)}; min-width: 0; font-family: var(--wb-hud); font-size: ${a(1.75)}; font-weight: 700; line-height: 1.25; letter-spacing: 0.04em; color: var(--wb-text); }
.wb[data-wb-theme="hud"] .wb-hp-title h1 .name { min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-title h1 small { flex: none; font-family: var(--wb-mono); font-weight: 400; font-size: ${a(.78)}; color: var(--c); letter-spacing: 0.12em; }
.wb[data-wb-theme="hud"] .wb-hp-title .summary { color: var(--wb-muted); font-size: ${a(.9)}; margin-top: ${a(.3)}; }
.wb[data-wb-theme="hud"] .wb-hp-meta { margin-left: auto; display: flex; align-items: center; justify-content: flex-end; gap: ${a(.5)}; flex-wrap: wrap; min-width: 0; }
/* 读数条：每格自带边框（相邻边重叠 1px），换行时不露底色 */
.wb[data-wb-theme="hud"] .wb-hp-ro { display: flex; flex-wrap: wrap; padding: 1px 0 0 1px; min-width: 0; max-width: 100%; }
.wb[data-wb-theme="hud"] .wb-hp-ro > span {
  display: flex; flex-direction: column; gap: ${a(.1)}; min-width: ${a(5.5)}; max-width: ${a(14)}; margin: -1px 0 0 -1px; padding: ${a(.45)} ${a(.85)};
  background: var(--wb-panel); border: 1px solid var(--wb-line); cursor: default;
}
.wb[data-wb-theme="hud"] .wb-hp-ro i { font-style: normal; font-family: var(--wb-hud); font-weight: 600; font-size: ${a(.62)}; letter-spacing: 0.2em; color: var(--wb-faint); white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hp-ro b { font-family: var(--wb-mono); font-weight: 400; font-size: ${a(1)}; line-height: 1.3; color: var(--t, var(--wb-text)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.wb[data-wb-theme="hud"] .wb-hp-ro b small { font-size: ${a(.72)}; color: var(--wb-ok); margin-left: ${a(.3)}; }

/* 左栏：方括号页签 */
.wb[data-wb-theme="hud"] .wb-hp-left { --hc: var(--c); border-color: var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hp-tabs { display: flex; align-items: stretch; padding: 0 ${a(.6)}; border-bottom: 1px solid var(--wb-line); overflow-x: auto; scrollbar-width: none; flex: none; }
.wb[data-wb-theme="hud"] .wb-hp-tabs .wb-proj-tools { align-self: center; }
.wb[data-wb-theme="hud"] .wb-hp-tab {
  position: relative; display: inline-flex; align-items: center; gap: ${a(.4)}; padding: ${a(.8)} ${a(.7)}; flex: none; white-space: nowrap;
  font: inherit; font-size: ${a(.93)}; color: var(--wb-muted); background: none; border: 0; border-radius: 0; cursor: pointer; transition: color .15s;
}
.wb[data-wb-theme="hud"] .wb-hp-tab::before, .wb[data-wb-theme="hud"] .wb-hp-tab::after { font-family: var(--wb-mono); color: transparent; transition: color .15s; }
.wb[data-wb-theme="hud"] .wb-hp-tab::before { content: "["; }
.wb[data-wb-theme="hud"] .wb-hp-tab::after { content: "]"; }
.wb[data-wb-theme="hud"] .wb-hp-tab:hover { color: var(--wb-text); }
.wb[data-wb-theme="hud"] .wb-hp-tab:focus-visible { outline: 1px solid color-mix(in srgb, var(--c) 60%, transparent); outline-offset: -2px; }
.wb[data-wb-theme="hud"] .wb-hp-tab.active { color: var(--wb-text); font-weight: 600; }
.wb[data-wb-theme="hud"] .wb-hp-tab.active::before, .wb[data-wb-theme="hud"] .wb-hp-tab.active::after { color: var(--c); text-shadow: 0 0 ${a(.5)} var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-tab .n { font-family: var(--wb-mono); font-size: ${a(.72)}; font-weight: 400; color: var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-left .wb-proj-body { padding: ${a(1.1)} ${a(1.3)} ${a(1.3)}; }
.wb[data-wb-theme="hud"] .wb-hp-left .wb-proj-body.wb-proj-files { padding: 0; }
.wb[data-wb-theme="hud"] .wb-hp-left .wb-ph { margin-bottom: 0; }
.wb[data-wb-theme="hud"] .wb-hp-left .wb-ph .meta { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.wb[data-wb-theme="hud"] .wb-proj-intro { padding-left: ${a(.7)}; border-left: 2px solid var(--wb-line-2); }
.wb[data-wb-theme="hud"] .wb-proj-result { font-family: var(--wb-mono); letter-spacing: 0.02em; }

/* 概览 · §0 流水线 */
.wb[data-wb-theme="hud"] .wb-hp-ov { gap: ${a(1.1)}; }
.wb[data-wb-theme="hud"] .wb-hp-handoff { display: flex; flex-direction: column; gap: ${a(.8)}; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-pipe { position: relative; display: flex; flex-direction: column; gap: ${a(.2)}; padding-left: ${a(1.6)}; }
.wb[data-wb-theme="hud"] .wb-hp-pipe::before { content: ""; position: absolute; left: ${a(.45)}; top: ${a(.5)}; bottom: ${a(.5)}; width: 1px; background: linear-gradient(var(--c), var(--wb-line) 80%); }
.wb[data-wb-theme="hud"] .wb-hp-stage { position: relative; padding: ${a(.55)} ${a(.8)}; cursor: pointer; border: 1px solid transparent; outline: none; transition: background .12s, border-color .12s; }
.wb[data-wb-theme="hud"] .wb-hp-stage:hover { background: rgba(59, 227, 255, 0.035); border-color: var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hp-stage:focus-visible { border-color: color-mix(in srgb, var(--c) 60%, transparent); }
.wb[data-wb-theme="hud"] .wb-hp-stage::before {
  content: ""; position: absolute; left: ${a(-1.43)}; top: ${a(.95)}; width: ${a(.55)}; height: ${a(.55)}; transform: rotate(45deg);
  background: var(--wb-panel); border: 1px solid var(--t); box-shadow: 0 0 ${a(.4)} var(--t);
}
.wb[data-wb-theme="hud"] .wb-hp-stage.open::before { background: var(--t); }
.wb[data-wb-theme="hud"] .wb-hp-stage .k { display: flex; align-items: center; gap: ${a(.6)}; margin-bottom: ${a(.25)}; }
.wb[data-wb-theme="hud"] .wb-hp-stage .v { font-size: ${a(.9)}; line-height: 1.7; color: #cfe2ee; word-break: break-word; }
.wb[data-wb-theme="hud"] .wb-hp-stage.blk { background: linear-gradient(90deg, rgba(255, 181, 71, 0.08), transparent 70%); }
.wb[data-wb-theme="hud"] .wb-hp-stage.blk .v { color: #ffe0b0; }
.wb[data-wb-theme="hud"] .wb-hp-tag {
  display: inline-flex; align-items: center; gap: ${a(.3)}; padding: ${a(.05)} ${a(.4)}; flex: none; white-space: nowrap;
  font-family: var(--wb-mono); font-size: ${a(.74)}; letter-spacing: 0.05em; line-height: 1.5;
  color: var(--t); border: 1px solid color-mix(in srgb, var(--t) 45%, transparent); background: color-mix(in srgb, var(--t) 9%, transparent);
}

/* 数据格：每格自带边框（相邻边重叠 1px），最后一行没排满时不露底色 */
.wb[data-wb-theme="hud"] .wb-hp-cells { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${a(15)}), 1fr)); padding: 1px 0 0 1px; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-cells.docs { grid-template-columns: repeat(auto-fill, minmax(min(100%, ${a(11.5)}), 1fr)); }
.wb[data-wb-theme="hud"] .wb-hp-cells > * { margin: -1px 0 0 -1px; border: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hp-cell, .wb[data-wb-theme="hud"] .wb-hp-doc {
  position: relative; display: flex; flex-direction: column; min-width: 0; font: inherit; text-align: left; color: var(--wb-text);
  background: var(--wb-panel); border-radius: 0; cursor: pointer; transition: background .12s;
}
.wb[data-wb-theme="hud"] .wb-hp-cell { gap: ${a(.3)}; padding: ${a(.75)} ${a(.9)}; }
.wb[data-wb-theme="hud"] .wb-hp-cell:hover, .wb[data-wb-theme="hud"] .wb-hp-doc:hover:not(:disabled) { background: var(--wb-panel-3); }
.wb[data-wb-theme="hud"] .wb-hp-cell:focus-visible, .wb[data-wb-theme="hud"] .wb-hp-doc:focus-visible { outline: 1px solid color-mix(in srgb, var(--c) 60%, transparent); outline-offset: -2px; }
.wb[data-wb-theme="hud"] .wb-hp-cell.active { z-index: 1; background: color-mix(in srgb, var(--c) 9%, var(--wb-panel-3)); border-color: color-mix(in srgb, var(--c) 55%, transparent); }
.wb[data-wb-theme="hud"] .wb-hp-cell .t { display: flex; align-items: center; gap: ${a(.5)}; min-width: 0; font-size: ${a(.9)}; font-weight: 600; }
.wb[data-wb-theme="hud"] .wb-hp-cell .t .m { flex: none; font-family: var(--wb-mono); font-weight: 400; color: var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-cell .t .name { min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-cell .t .b { flex: none; margin-left: auto; font-family: var(--wb-mono); font-size: ${a(.72)}; font-weight: 400; color: var(--wb-faint); }
.wb[data-wb-theme="hud"] .wb-hp-cell .s { font-size: ${a(.8)}; line-height: 1.55; color: var(--wb-muted); }

/* 文档格 */
.wb[data-wb-theme="hud"] .wb-hp-doc { gap: ${a(.35)}; padding: ${a(.85)} ${a(.9)}; }
.wb[data-wb-theme="hud"] .wb-hp-doc:disabled { cursor: default; }
.wb[data-wb-theme="hud"] .wb-hp-doc.active { z-index: 1; background: var(--wb-panel-3); }
.wb[data-wb-theme="hud"] .wb-hp-doc.active::after { content: ""; position: absolute; left: -1px; top: -1px; bottom: -1px; width: 2px; background: var(--c); box-shadow: 0 0 ${a(.5)} var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-doc .id { font-family: var(--wb-mono); font-size: ${a(.72)}; color: var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-doc .n { font-size: ${a(.92)}; font-weight: 600; line-height: 1.35; word-break: break-all; }
.wb[data-wb-theme="hud"] .wb-hp-doc .k { font-size: ${a(.78)}; line-height: 1.5; color: var(--wb-muted); }

/* 展开的章节 / 文档预览 */
.wb[data-wb-theme="hud"] .wb-proj-preview { border-radius: 0; border-color: color-mix(in srgb, var(--c) 40%, var(--wb-line)); background: var(--wb-panel); }
.wb[data-wb-theme="hud"] .wb-proj-preview .bar { position: relative; background: color-mix(in srgb, var(--c) 7%, transparent); border-bottom-color: color-mix(in srgb, var(--c) 25%, var(--wb-line)); }
.wb[data-wb-theme="hud"] .wb-proj-preview .bar::after { content: ""; position: absolute; left: 0; bottom: -1px; width: ${a(3)}; height: 1px; background: var(--c); box-shadow: 0 0 ${a(.5)} var(--c); }
.wb[data-wb-theme="hud"] .wb-proj-preview .bar .file.mono { font-family: var(--wb-mono); letter-spacing: 0.02em; }
.wb[data-wb-theme="hud"] .wb-proj-preview pre { font-family: var(--wb-mono); }

/* 编辑项目信息.md */
.wb[data-wb-theme="hud"] .wb-proj-editor .bar .name { font-family: var(--wb-hud); letter-spacing: 0.04em; }
.wb[data-wb-theme="hud"] .wb-proj-editor textarea { border-radius: 0; font-family: var(--wb-mono); background: rgba(3, 8, 16, 0.7); }
.wb[data-wb-theme="hud"] .wb-proj-editor .tip { font-family: var(--wb-mono); letter-spacing: 0.02em; }

/* 待办：仪表 + 分段条 + StatusPanel 换皮（T-01 编号、方形勾选框） */
.wb[data-wb-theme="hud"] .wb-hp-todohead { display: flex; align-items: center; gap: ${a(1.3)}; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-todohead .txt { flex: 1; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-todohead .big { font-family: var(--wb-hud); font-weight: 700; font-size: ${a(1.1)}; letter-spacing: 0.04em; }
.wb[data-wb-theme="hud"] .wb-hp-todohead .sub { font-family: var(--wb-mono); color: var(--wb-muted); font-size: ${a(.8)}; margin: ${a(.25)} 0 ${a(.6)}; }
.wb[data-wb-theme="hud"] .wb-hp-todos > .wb-glass { clip-path: none; background: var(--wb-panel); border: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-panel="status"] > div:first-child { background: none !important; }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-panel="status"] > div:last-child > div:first-child { counter-reset: wb-hp-todo; gap: ${a(.45)} !important; font-size: ${a(.85)} !important; }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] {
  display: grid !important; grid-template-columns: ${a(2.6)} ${a(1.1)} minmax(0, 1fr) auto; align-items: start; gap: ${a(.6)} !important;
  padding: ${a(.55)} ${a(.8)}; border: 1px solid var(--wb-line); line-height: 1.55; counter-increment: wb-hp-todo;
}
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] + [data-workbench-todo] { margin-top: calc(${a(-.45)} - 1px); }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo]::before { content: "T-" counter(wb-hp-todo, decimal-leading-zero); font-family: var(--wb-mono); font-size: ${a(.78)}; color: var(--wb-faint); padding-top: ${a(.12)}; }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] input[type="checkbox"] {
  -webkit-appearance: none; appearance: none; display: grid; place-content: center; width: ${a(.95)}; height: ${a(.95)}; margin: ${a(.25)} 0 0 !important;
  border: 1px solid var(--c); border-radius: 0; background: transparent; cursor: pointer;
}
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] input[type="checkbox"]:checked { background: var(--c); box-shadow: 0 0 ${a(.4)} var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] input[type="checkbox"]:checked::before {
  content: ""; width: ${a(.5)}; height: ${a(.26)}; margin-top: ${a(-.12)}; border-left: 2px solid var(--wb-bg0); border-bottom: 2px solid var(--wb-bg0); transform: rotate(-45deg);
}
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] input[type="checkbox"]:disabled { opacity: 0.5; cursor: default; }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] > button { font-family: var(--wb-mono) !important; }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] > button:hover { color: var(--wb-err) !important; }
.wb[data-wb-theme="hud"] .wb-hp-todos input:not([type="checkbox"]), .wb[data-wb-theme="hud"] .wb-hp-todos select, .wb[data-wb-theme="hud"] .wb-hp-todos textarea { background: rgba(3, 8, 16, 0.7) !important; }
.wb[data-wb-theme="hud"] .wb-hp-todos input:not([type="checkbox"]):focus, .wb[data-wb-theme="hud"] .wb-hp-todos select:focus, .wb[data-wb-theme="hud"] .wb-hp-todos textarea:focus { border-color: color-mix(in srgb, var(--c) 60%, transparent) !important; }

/* 面板 / 文件：直角、细线、等宽读数 */
.wb[data-wb-theme="hud"] .wb-hp-left [data-workbench-panels] *, .wb[data-wb-theme="hud"] .wb-hp-left [data-workbench-panel="memory"] *, .wb[data-wb-theme="hud"] .wb-hp-todos * { border-radius: 0 !important; }
.wb[data-wb-theme="hud"] .wb-hp-left [data-workbench-panels] .wb-glass { --hc: var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-left [data-workbench-panels] pre, .wb[data-wb-theme="hud"] .wb-hp-left [data-workbench-panels] code,
.wb[data-wb-theme="hud"] .wb-hp-left [data-workbench-panel="memory"] pre { font-family: var(--wb-mono) !important; }
.wb[data-wb-theme="hud"] .wb-hp-left [data-workbench-panel-switch] { font-family: var(--wb-mono); }
.wb[data-wb-theme="hud"] .wb-proj-files > .wb-glass { clip-path: none; }
/* 服务器状态：弧形表排成数据格 */
.wb[data-wb-theme="hud"] div:has(> [data-workbench-panel-meter]) { display: grid !important; grid-template-columns: repeat(auto-fit, minmax(min(100%, ${a(6.5)}), 1fr)); gap: 0 !important; padding: 1px 0 0 1px; }
.wb[data-wb-theme="hud"] div:has(> [data-workbench-panel-meter]) > :not([data-workbench-panel-meter]) { grid-column: 1 / -1; margin-bottom: ${a(.6)}; font-family: var(--wb-mono); }
.wb[data-wb-theme="hud"] .wb-hp-arc { margin: -1px 0 0 -1px; padding: ${a(.7)} ${a(.5)} ${a(.55)}; border: 1px solid var(--wb-line); background: var(--wb-panel); min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-arc svg { display: block; width: 100%; max-width: ${a(7.5)}; margin: 0 auto; overflow: visible; }
.wb[data-wb-theme="hud"] .wb-hp-arc .track { fill: none; stroke: rgba(80, 200, 255, 0.12); stroke-width: 6; stroke-dasharray: 2 1.4; }
.wb[data-wb-theme="hud"] .wb-hp-arc .value { fill: none; stroke: var(--t); stroke-width: 6; filter: drop-shadow(0 0 3px var(--t)); transition: stroke-dasharray .3s; }
.wb[data-wb-theme="hud"] .wb-hp-arc .num { font-family: var(--wb-hud); font-weight: 700; font-size: 16px; fill: #fff; }
.wb[data-wb-theme="hud"] .wb-hp-arc .num tspan { font-size: 8px; fill: var(--t); }
.wb[data-wb-theme="hud"] .wb-hp-arc .lab { font-family: var(--wb-mono); font-size: 7px; letter-spacing: 1px; fill: var(--wb-muted); }
.wb[data-wb-theme="hud"] .wb-hp-arc .d { margin-top: ${a(.2)}; text-align: center; font-family: var(--wb-mono); font-size: ${a(.7)}; color: var(--wb-faint); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* 对话栏：项目色角标、CH-代号、雷达空状态（只作用于 hud 项目页的网格） */
.wb[data-wb-theme="hud"] .wb-hp-grid > .wb-chat { --hc: var(--c); border-color: var(--wb-line); animation: wb-hud-boot 0.5s cubic-bezier(.2, .7, .2, 1) backwards; animation-delay: 140ms; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-head { position: relative; gap: ${a(.6)}; padding: ${a(.8)} ${a(1)}; background: none; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-head::before { content: var(--wb-hp-ch, "CH"); flex: none; font-family: var(--wb-mono); font-size: ${a(.75)}; letter-spacing: 0.06em; color: var(--hc); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-head::after { content: ""; position: absolute; left: ${a(1)}; bottom: -1px; width: ${a(3.5)}; height: 1px; background: var(--hc); box-shadow: 0 0 ${a(.5)} var(--hc); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-title { font-family: var(--wb-hud); font-weight: 700; letter-spacing: 0.06em; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-select { border-radius: 0; font-family: var(--wb-mono); background: var(--wb-panel-2); border-color: var(--wb-line-2); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-fail { font-family: var(--wb-mono); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-fallback { font-family: var(--wb-mono); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-empty-in { gap: ${a(1)}; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-orb {
  position: relative; width: ${a(9)}; height: ${a(9)}; border-radius: 50%; overflow: hidden; color: var(--c);
  background:
    repeating-radial-gradient(circle, transparent 0 ${a(1.4)}, color-mix(in srgb, var(--c) 30%, transparent) ${a(1.4)} calc(${a(1.4)} + 1px)),
    linear-gradient(color-mix(in srgb, var(--c) 22%, transparent), color-mix(in srgb, var(--c) 22%, transparent)) center / 1px 100% no-repeat,
    linear-gradient(color-mix(in srgb, var(--c) 22%, transparent), color-mix(in srgb, var(--c) 22%, transparent)) center / 100% 1px no-repeat;
  border: 1px solid color-mix(in srgb, var(--c) 50%, transparent); box-shadow: 0 0 ${a(2.8)} ${a(-.7)} var(--c), inset 0 0 ${a(2)} ${a(-.8)} var(--c);
}
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-orb::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(from 0deg, color-mix(in srgb, var(--c) 45%, transparent), transparent 22%); animation: wb-spin 4s linear infinite; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-orb > svg { position: relative; filter: drop-shadow(0 0 ${a(.4)} var(--c)); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-empty h3 { font-family: var(--wb-hud); font-size: ${a(1.15)}; font-weight: 700; letter-spacing: 0.08em; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-empty h3::before { content: "NO ACTIVE SESSION"; display: block; margin-bottom: ${a(.3)}; font-family: var(--wb-mono); font-weight: 400; font-size: ${a(.72)}; letter-spacing: 0.2em; color: var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-empty p { max-width: ${a(27)}; line-height: 1.75; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-facts .wb-chip { --t: var(--c); color: var(--c); padding: ${a(.05)} ${a(.45)}; font-size: ${a(.76)}; }

@container (max-width: 760px) {
  .wb[data-wb-theme="hud"] .wb-hp-meta { margin-left: 0; justify-content: flex-start; }
  .wb[data-wb-theme="hud"] .wb-hp-hex { width: ${a(3.4)}; height: ${a(3.8)}; font-size: ${a(1)}; }
  .wb[data-wb-theme="hud"] .wb-hp-title h1 { flex-wrap: wrap; row-gap: 0; }
  .wb[data-wb-theme="hud"] .wb-hp-todohead { flex-wrap: wrap; }
}
`);const jt={已完成:{en:"DONE",tone:p.ok},进行中:{en:"RUN",tone:p.accent},下一步:{en:"NEXT",tone:p.accent},阻塞:{en:"BLK",tone:p.warn},卡点:{en:"BLK",tone:p.warn},风险:{en:"RISK",tone:p.warn},注意:{en:"NOTE",tone:p.muted},汇报:{en:"RPT",tone:"var(--wb-violet)"}};function Kr({label:t}){const n=jt[t]||{en:"INFO",tone:p.muted};return e("span",{className:"wb-hp-tag",style:{"--t":n.tone}},`${n.en}·${t||"交接"}`)}function Ft({text:t,accent:n}){const{theme:o}=Te(),[r,s]=$(()=>new Set),[i,l]=$(void 0),d=Bt(i),{intro:b,sections:m}=Jo(t),w=m.findIndex(v=>/§\s*0/.test(v.title)),g=w===-1?[]:no(m[w].body),h=b.replace(/^>\s*/gm,"").replace(/\*\*/g,"").trim(),f=m.map((v,I)=>({section:v,index:I})).filter(v=>v.index!==w),c=i===void 0||i===w?void 0:m[i],u=(v,I)=>{v.target&&typeof v.target.closest=="function"&&v.target.closest("a")||ga(s,I)};return o==="hud"?e(Jr,{accent:n,introText:h,fields:g,handoffIndex:w,others:f,opened:c,openIndex:i,setOpenIndex:l,expanded:r,setExpanded:s,toggleField:u,detailRef:d}):e("div",{"data-workbench-overview":"",className:"wb-proj-ov",style:{"--c":n}},h?e("div",{className:"wb-proj-intro wb-clamp2",title:h},h):null,e("div",{"data-workbench-handoff":"",className:"wb-proj-handoff"},e("div",{className:"hd"},e("b",null,"§0"),e("span",{className:"name"},"当前交接"),e("span",{className:"hint"},"新会话开场读取 · 点一行看全文")),g.length===0?e("div",{className:"wb-proj-dim"},w===-1?"（没有 §0 当前交接）":"（§0 为空）"):e("div",{className:"wb-proj-steps"},...g.map((v,I)=>{const T=Fa[v.label]||{tone:p.muted,icon:"info"},R=r.has(I);return e("div",{key:I,role:"button",tabIndex:0,"aria-expanded":R,"data-workbench-handoff-field":v.label||"交接",className:`wb-proj-step${R?" open":""}`,style:{"--t":T.tone},onClick:y=>u(y,I),onKeyDown:y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),ga(s,I))}},e("span",{className:"node"},e(j,{name:T.icon,size:a(.85)})),e("div",{style:{minWidth:0}},e("div",{className:"k"},v.label||"交接"),e("div",{className:R?"v":"v wb-clamp3"},$e(v.text,`f${I}`))))}))),f.length===0?null:e("div",{className:"wb-proj-secs-h"},`其他章节 ${f.length} 个 · 点格子看内容`),f.length===0?null:e("div",{className:"wb-proj-secs"},...f.map(({section:v,index:I})=>{const T=/^(§\s*\S+)\s*(.*)$/.exec(v.title),R=vt(v.body),y=i===I;return e("button",{key:I,type:"button","data-workbench-outline":v.title,"aria-expanded":y,className:`wb-proj-sec${y?" active":""}`,title:R.text,onClick:()=>l(y?void 0:I)},e("span",{className:"t"},T?e("span",{className:"m"},T[1]):null,e("span",{className:"name wb-clamp1"},T?T[2]:v.title),R.badge?e("span",{className:"b"},R.badge):null),e("span",{className:"s wb-clamp2"},R.text))})),c===void 0?null:e("div",{ref:d,className:"wb-proj-preview","data-workbench-section":c.title},e("div",{className:"bar"},e(j,{name:"doc",size:a(.9)}),e("span",{className:"file wb-clamp1"},c.title),e(x,{onClick:()=>l(void 0)},"收起")),e("div",{className:"content"},c.body?e(De,{text:c.body}):e("div",{className:"wb-proj-dim"},"（空）"))))}function Jr({accent:t,introText:n,fields:o,handoffIndex:r,others:s,opened:i,openIndex:l,setOpenIndex:d,expanded:b,setExpanded:m,toggleField:w,detailRef:g}){return e("div",{"data-workbench-overview":"",className:"wb-proj-ov wb-hp-ov",style:{"--c":t}},n?e("div",{className:"wb-proj-intro wb-clamp2",title:n},n):null,e("div",{"data-workbench-handoff":"",className:"wb-hp-handoff"},e(xe,{idx:"§0",title:"当前交接",en:"HANDOFF",meta:"新会话开场读取 · 点一行看全文",tone:t}),o.length===0?e("div",{className:"wb-proj-dim"},r===-1?"（没有 §0 当前交接）":"（§0 为空）"):e("div",{className:"wb-hp-pipe"},...o.map((h,f)=>{const c=jt[h.label]||{tone:p.muted},u=b.has(f),v=(h.label==="阻塞"||h.label==="卡点")&&pe(h.text);return e("div",{key:f,role:"button",tabIndex:0,"aria-expanded":u,"data-workbench-handoff-field":h.label||"交接",className:`wb-hp-stage${u?" open":""}${v?" blk":""}`,style:{"--t":c.tone},onClick:I=>w(I,f),onKeyDown:I=>{(I.key==="Enter"||I.key===" ")&&(I.preventDefault(),ga(m,f))}},e("div",{className:"k"},e(Kr,{label:h.label})),e("div",{className:u?"v":"v wb-clamp3"},$e(h.text,`f${f}`)))}))),s.length===0?null:e(xe,{idx:"§",title:"其他章节",en:"SECTIONS",meta:`${X(s.length)} 个 · 点格子看内容`,tone:t}),s.length===0?null:e("div",{className:"wb-hp-cells"},...s.map(({section:h,index:f})=>{const c=/^(§\s*\S+)\s*(.*)$/.exec(h.title),u=vt(h.body),v=l===f;return e("button",{key:f,type:"button","data-workbench-outline":h.title,"aria-expanded":v,className:`wb-hp-cell${v?" active":""}`,title:u.text,onClick:()=>d(v?void 0:f)},e("span",{className:"t"},c?e("span",{className:"m"},c[1]):null,e("span",{className:"name wb-clamp1"},c?c[2]:h.title),u.badge?e("span",{className:"b"},u.badge):null),e("span",{className:"s wb-clamp2"},u.text))})),i===void 0?null:e("div",{ref:g,className:"wb-proj-preview","data-workbench-section":i.title},e("div",{className:"bar"},e(j,{name:"doc",size:a(.9)}),e("span",{className:"file wb-clamp1"},i.title),e(x,{onClick:()=>d(void 0)},"收起")),e("div",{className:"content"},i.body?e(De,{text:i.body}):e("div",{className:"wb-proj-dim"},"（空）"))))}function Wt({text:t,project:n,accent:o}){const{theme:r}=Te(),[s,i]=$(void 0),l=Bt(s),d=yt(t);if(d.length===0)return e(De,{text:t});const b=n.id!=="hub";return r==="hud"?e(qr,{docs:d,canPreview:b,selected:s,setSelected:i,previewRef:l,project:n,accent:o}):e("div",{"data-workbench-index-grid":String(d.length),className:"wb-proj-ov",style:{"--c":o}},e("div",{className:"wb-proj-docs-h"},e(j,{name:"folder",size:a(1.1)}),e("b",null,".workbench"),e("span",{className:"count"},d.length),e("span",{className:"hint"},`份文档${b?" · 点开预览":""}`)),e("div",{className:"wb-proj-docs"},...d.map(m=>{const w=s===m.path;return e("button",{key:m.path,type:"button","data-workbench-doc":m.path,disabled:!b,"aria-pressed":w,className:`wb-proj-doc${w?" active":""}`,title:[m.name,m.topic,m.date?`更新 ${m.date}`:""].filter(Boolean).join(`
`),onClick:()=>i(w?void 0:m.path)},e(j,{name:"doc",size:a(1.3)}),e("span",{className:"n wb-clamp2"},m.name.replace(/\.md$/i,"")),m.topic?e("span",{className:"k wb-clamp2"},m.topic):null)})),s===void 0?null:e("div",{ref:l},e($a,{key:s,project:n,file:kt(s),accent:o,onClose:()=>i(void 0)})))}function qr({docs:t,canPreview:n,selected:o,setSelected:r,previewRef:s,project:i,accent:l}){return e("div",{"data-workbench-index-grid":String(t.length),className:"wb-proj-ov wb-hp-ov",style:{"--c":l}},e(xe,{idx:"IDX",title:".workbench",en:"DOCUMENTS",meta:`${X(t.length)} 份${n?" · 点开预览":""}`,tone:l}),e("div",{className:"wb-hp-cells docs"},...t.map((d,b)=>{const m=o===d.path;return e("button",{key:d.path,type:"button","data-workbench-doc":d.path,disabled:!n,"aria-pressed":m,className:`wb-hp-doc${m?" active":""}`,title:[d.name,d.topic,d.date?`更新 ${d.date}`:""].filter(Boolean).join(`
`),onClick:()=>r(m?void 0:d.path)},e("span",{className:"id"},`D-${X(b+1)}`),e("span",{className:"n wb-clamp2"},d.name.replace(/\.md$/i,"")),d.topic?e("span",{className:"k wb-clamp2"},d.topic):null)})),o===void 0?null:e("div",{ref:s},e($a,{key:o,project:i,file:kt(o),accent:l,onClose:()=>r(void 0)})))}function Yr({project:t,accent:n,openTodos:o,doneTodos:r,blocks:s,sessions:i,running:l,collaborators:d,nameOf:b}){const m=o+r,w=d.map(b);return e("section",{className:"wb-hp-hero wb-boot","data-workbench-hero":t.id,style:{"--c":n,"--i":0}},e("span",{className:"wb-hp-hex","aria-hidden":!0},e("svg",{viewBox:"0 0 88 98"},e("polygon",{points:"44,3 85,26 85,72 44,95 3,72 3,26"}),e("g",{className:"spin"},e("circle",{cx:44,cy:49,r:47}))),e("b",null,t.code||t.name.slice(0,1))),e("div",{className:"wb-hp-title"},e("h1",{title:t.name},e("span",{className:"name wb-clamp1"},t.name),e("small",null,`PROJECT//${String(t.id).toUpperCase()}`)),t.summary?e("div",{className:"summary wb-clamp1",title:t.summary},t.summary):null),e("div",{className:"wb-hp-meta"},e("span",{className:"wb-hp-ro"},e("span",{title:s.length===0?"§0 没有阻塞":s.join(`
`),...s.length===0?{}:{"data-workbench-blocked":String(s.length)}},e("i",null,"STATE 状态"),e("b",{style:{"--t":s.length===0?p.ok:p.warn}},s.length===0?"NOMINAL":`BLOCKED ${X(s.length)}`)),e("span",{title:`${fe.memory} 里的任务项：${o} 项未完成，${r} 项已完成`},e("i",null,"TODO 待办"),e("b",null,`${X(o)}/${X(m)}`)),e("span",{title:l>0?`${i.length} 个会话 · ${l} 个运行中`:`${i.length} 个会话`},e("i",null,"SES 会话"),e("b",null,X(i.length),l>0?e("small",null,`${l} RUN`):null)),e("span",{title:`${w.length===0?"不与其他项目协作":`协作：${w.join("、")}`}
项目之间默认不协作；需要时在全局会话里让它用 set_collaboration 建立`},e("i",null,"LINK 协作"),e("b",{style:w.length===0?{"--t":p.faint}:void 0},w.length===0?"NONE":w.join("、")))),...t.warnings.map((g,h)=>e(le,{key:`w${h}`,tone:p.warn},e(j,{key:"i",name:"alert",size:a(.85)}),g))))}function Gr({project:t,accent:n,sessions:o,projects:r,faces:s,SessionProvider:i,renderSlot:l,reloadOverview:d,canEmbed:b}){const{theme:m}=Te(),w=m==="hud",[g,h]=gt(t.id),[f,c]=$(()=>Ht.get(t.id)||"overview"),u=_=>{Ht.set(t.id,_),c(_)},[v,I]=$(void 0),[T,R]=$({message:void 0,tone:"ok"}),[y,N]=$({busy:!1,message:void 0,failed:!1}),[S,k]=$({armed:!1,busy:!1,message:void 0,failed:!1});J(()=>{if(!S.armed)return;const _=setTimeout(()=>k(Q=>({...Q,armed:!1})),5e3);return()=>clearTimeout(_)},[S.armed]),J(()=>{if(T.message===void 0||T.tone!=="ok")return;const _=setTimeout(()=>R(Q=>({...Q,message:void 0})),6e3);return()=>clearTimeout(_)},[T.message,T.tone]),J(()=>{if(y.message===void 0||y.failed)return;const _=setTimeout(()=>N(Q=>({...Q,message:void 0})),8e3);return()=>clearTimeout(_)},[y.message,y.failed]);const z=g.files,A=z?z.memory:void 0,W=z?z.index:void 0,O=A?A.todos:void 0,P=O?O.filter(_=>!_.done).length:t.todos.openCount,M=O?O.filter(_=>_.done).length:t.todos.doneCount,B=W?yt(W.text).length:void 0,U=(t.handoffFields||[]).filter(_=>(_.label==="阻塞"||_.label==="卡点")&&pe(_.text)).map(_=>_.text),C=o.filter(_=>_.running).length,D=t.collaborators||[],E=_=>{const Q=r.find(ne=>ne.id===_);return Q?Q.name:_},H=()=>{A===void 0||A!==null&&A.truncated||(R({message:void 0,tone:"ok"}),I({text:A===null?"":A.text,hash:A===null?"":A.hash,busy:!1,failure:void 0}))},G=async()=>{if(v===void 0||v.busy)return;const{text:_,hash:Q}=v;I(ne=>ne===void 0?ne:{...ne,busy:!0,failure:void 0});try{const ne=await F(Ta,{method:"POST",body:JSON.stringify({id:t.id,file:"memory",text:_,hash:Q})});I(void 0),R({message:ne.warning?`已保存。${ne.warning}`:"已保存",tone:ne.warning?"warn":"ok"}),await h(),d()}catch(ne){const Zr=ne instanceof Error?ne.message:String(ne);I(Sa=>Sa===void 0?Sa:{...Sa,busy:!1,failure:`保存失败：${Zr}（你的修改还在编辑框里）`})}},L=async()=>{N({busy:!0,message:void 0,failed:!1});try{const _=await F(za,{method:"POST",body:JSON.stringify({id:t.id})}),Q=_.created?"已新建 _索引.md，":"",ne=_.added>0?`${Q}新增 ${_.added} 条（共 ${_.total} 份文档）`:`${Q}已是最新（共 ${_.total} 份文档）`;N({busy:!1,message:ne,failed:!1}),await h()}catch(_){N({busy:!1,message:`失败：${_ instanceof Error?_.message:String(_)}`,failed:!0})}},K=async()=>{if(!S.armed){k({armed:!0,busy:!1,message:void 0,failed:!1});return}k({armed:!1,busy:!0,message:void 0,failed:!1});try{const _=await F(mn,{method:"POST",body:JSON.stringify({id:t.id})}),Q=[];_.moved.length>0&&Q.push(`${_.moved.length} 个会被自动加载的老规则已移进 .workbench/旧版存档/老项目/`),_.kept.length>0&&Q.push(`仓库自带的 ${_.kept.length} 个规则文件保留原处`),_.hints>0&&Q.push(`另有 ${_.hints} 份疑似 Agent 定义或经验文档`),_.failed.length>0&&Q.push(`${_.failed.length} 个没移动成功（见日志）`);const ne=_.sessionId===null?"没有找到老规则、Agent 定义或经验文件":`${Q.join("；")}。已唤醒项目经理整理，进度看右侧对话`;k({armed:!1,busy:!1,message:ne,failed:_.failed.length>0}),await h()}catch(_){k({armed:!1,busy:!1,message:`失败：${_ instanceof Error?_.message:String(_)}`,failed:!0})}},q=[{key:"overview",label:"概览"},{key:"todos",label:"待办",count:P},{key:"docs",label:"文档",count:B},{key:"panels",label:"面板"},{key:"files",label:"文件"},...z&&(z.data||z.importJob||z.imported&&(z.imported.kind==="data"||z.imported.kind==="reference"))?[{key:"data",label:"数据"}]:[],{key:"sync",label:"同步"}],te=A&&A.truncated?"文件超过 256KB，请在编辑器里改":`在页面里直接改 ${fe.memory}；保存时如果 agent 刚改过这个文件，会提示你先刷新，不会覆盖`,V=[];f==="overview"&&v===void 0&&V.push(e(x,{key:"edit",attrs:{"data-workbench-edit":"overview"},onClick:H,disabled:A===void 0||!!(A&&A.truncated),title:te},"编辑")),f==="docs"&&t.id!=="hub"&&V.push(e(x,{key:"skeleton",attrs:{"data-workbench-index-skeleton":""},onClick:()=>{L()},disabled:y.busy,title:"把 .workbench/ 里未登记的文档补进 _索引.md，关键词留给 agent 填"},y.busy?"生成中…":"补登记")),(f==="overview"&&v===void 0||f==="todos"||f==="docs")&&V.push(e(x,{key:"reload",icon:!0,onClick:()=>{h()},disabled:g.loading,title:"重新读取文件",attrs:{"aria-label":"重新读取文件"}},e(j,{name:"refresh",size:a(.9)})));const ee=g.error===void 0?null:e(re,{key:"error",message:`读取失败：${g.error}`,tone:"err"}),de=e("div",{key:"loading",className:"wb-proj-dim"},"加载中…");let he=!1,ue;if(f==="overview"&&v!==void 0)he=!0,ue=[e(Fr,{key:"editor",draft:v,onChange:_=>I(Q=>Q===void 0?Q:{...Q,text:_}),onSave:()=>{G()},onCancel:()=>I(void 0)})];else if(f==="overview")ue=[e(re,{key:"saved",message:T.message,tone:T.tone,attrs:{"data-workbench-save-result":""}}),ee,e(jr,{key:`fill-${t.id}`,project:t,accent:n,files:z,reloadFiles:h,reloadOverview:d}),z===void 0?de:A===null?e("div",{key:"none",className:"wb-proj-dim"},`（还没有 .workbench/${fe.memory}，点右上角“编辑”新建）`):e(Ft,{key:`overview-${t.id}`,text:A.text,accent:n})];else if(f==="todos"){const _=e(ya,{key:`status-${t.id}`,project:t,accent:n,projects:r,filesState:g,reloadFiles:h,reloadOverview:d});ue=w?[e("div",{key:"head",className:"wb-hp-todohead"},e(ot,{done:M,total:P+M,tone:n,size:a(6.5)}),e("div",{className:"txt"},e("div",{className:"big"},`待办 ${P} 项未完成`),e("div",{className:"sub"},`DONE ${X(M)}/${X(P+M)} · 写在 ${fe.memory} 的任务项里`),e(wa,{done:M,total:P+M,tone:n}))),ee,e("div",{key:"status",className:"wb-proj-wrap wb-proj-todos wb-hp-todos"},_)]:[e("div",{key:"head",className:"wb-proj-todohead"},e(Lr,{done:M,total:P+M}),e("div",{style:{minWidth:0}},e("div",{className:"big"},`待办 ${P} 项未完成`),e("div",{className:"sub"},`已完成 ${M} 项 · 写在 ${fe.memory} 的任务项里；打勾的每轮结束后移进 归档/已完成待办.md`))),ee,e("div",{key:"status",className:"wb-proj-wrap wb-proj-todos"},_)]}else f==="docs"?ue=[y.message===void 0?null:e(re,{key:"skeleton",message:y.message,tone:y.failed?"err":"ok",attrs:{"data-workbench-index-skeleton-result":""}}),S.message===void 0?null:e(re,{key:"legacy",message:S.message,tone:S.failed?"err":"ok",attrs:{"data-workbench-legacy-rules-result":""}}),ee,z===void 0?de:W===null?e("div",{key:"none",className:"wb-proj-dim"},`（还没有 .workbench/${fe.index}，点右上角“补登记”生成）`):e(Wt,{key:`index-${t.id}`,text:W.text,project:t,accent:n}),t.id==="hub"?null:e("div",{key:"legacy-row",className:"wb-proj-dim",style:{display:"flex",alignItems:"center",gap:a(.6),flexWrap:"wrap",marginTop:a(.8)}},e("span",{style:{flex:"1 1 16em",minWidth:0}},"老项目带来的 CLAUDE.md、Agent 定义、经验文件，可以让项目经理按工作台的方式整理（会唤醒项目经理，花一些 token）"),e(x,{attrs:{"data-workbench-legacy-rules":S.armed?"armed":""},onClick:()=>{K()},disabled:S.busy,primary:S.armed,title:"把会被 dsh 自动当规则加载的老 CLAUDE.md / AGENTS.md 移进 .workbench/旧版存档/，再让项目经理把有效规矩写进各自宪法、经验做成技能、Agent 定义转成岗位建议、旧待办并进 §四"},S.busy?"整理中…":S.armed?"再点一次确认":"整理老规则"))]:f==="sync"?ue=[e(zo,{key:`sync-${t.id}`,project:t,accent:n})]:f==="data"?ue=[e(Co,{key:`data-${t.id}`,project:t,accent:n,files:z,reloadFiles:h})]:f==="panels"?ue=[e(mr,{key:`panels-${t.id}-${z&&z.panels?z.panels.hash:"default"}`,project:t,accent:n})]:(he=!0,ue=[e(va,{key:t.id,project:t,accent:n,filesState:g,reloadFiles:h})]);const na=w?e(Yr,{key:"hero",project:t,accent:n,openTodos:P,doneTodos:M,blocks:U,sessions:o,running:C,collaborators:D,nameOf:E}):e("section",{key:"hero",className:"wb-proj-hero","data-workbench-hero":t.id,style:{"--c":n}},e("span",{className:"wb-proj-big","aria-hidden":!0},t.code||t.name.slice(0,1)),e("div",{className:"wb-proj-title"},e("h1",{className:"wb-clamp1",title:t.name},t.name),t.summary?e("div",{className:"summary wb-clamp1",title:t.summary},t.summary):null),e("div",{className:"wb-proj-meta"},e(le,{title:"项目之间默认不协作；需要时在全局会话里让它用 set_collaboration 建立"},e(j,{key:"i",name:"users",size:a(.85)}),D.length===0?"不与其他项目协作":`协作：${D.map(E).join("、")}`),e(le,{title:`${fe.memory} 里的任务项：${P} 项未完成，${M} 项已完成`},e(j,{key:"i",name:"check",size:a(.85)}),`待办 ${P}/${P+M}`),U.length===0?null:e(le,{tone:p.warn,title:U.join(`
`),attrs:{"data-workbench-blocked":String(U.length)}},e(j,{key:"i",name:"alert",size:a(.85)}),`${U.length} 处阻塞`),e(le,{tone:C>0?p.ok:void 0,title:C>0?`${C} 个会话运行中`:void 0},e(j,{key:"i",name:"chat",size:a(.85)}),`${o.length} 个会话${C>0?` · ${C} 运行中`:""}`),...t.warnings.map((_,Q)=>e(le,{key:`w${Q}`,tone:p.warn},e(j,{key:"i",name:"alert",size:a(.85)}),_)))),Ye=e("div",{key:`${f}${he?"-fill":""}`,"data-workbench-left-body":f,className:he?`wb-proj-body fill${f==="files"?" wb-proj-files":""}`:"wb-proj-body wb-scroll"},...ue),Y=w?e("section",{"data-workbench-left":"",className:"wb-glass wb-proj-left wb-hp-left wb-boot",style:{"--i":1}},e("div",{className:"wb-hp-tabs",role:"tablist"},...q.map(_=>e("button",{key:_.key,type:"button",role:"tab","aria-selected":f===_.key,"data-workbench-tab":_.key,className:`wb-hp-tab${f===_.key?" active":""}`,onClick:()=>u(_.key)},_.label,_.count===void 0?null:e("span",{key:"n",className:"n"},X(_.count)))),e("span",{className:"wb-proj-tools"},...V)),Ye):e("section",{"data-workbench-left":"",className:"wb-glass wb-proj-left"},e("div",{className:"wb-proj-tabs",role:"tablist"},...q.map(_=>e(ja,{key:_.key,active:f===_.key,accent:n,onClick:()=>u(_.key),attrs:{"data-workbench-tab":_.key,role:"tab","aria-selected":f===_.key}},_.label,_.count===void 0?null:e("span",{key:"n",className:"n"},_.count))),e("span",{className:"wb-proj-tools"},...V)),Ye),ae=b?e(xa,{key:t.id,project:t,accent:n,sessions:o,faces:s,SessionProvider:i,renderSlot:l,roles:g.files?g.files.roles||[]:void 0,suggestions:g.files?g.files.suggestions||[]:void 0,onRolesChanged:()=>{h()}}):e("section",{"data-workbench-panel":"chat",className:"wb-glass wb-chat",style:{"--c":n}},e("div",{className:"wb-chat-head"},e("span",{className:"wb-chat-title wb-clamp1"},`AI · ${t.name}`)),e("div",{className:"wb-chat-fallback"},"当前 dsh 版本不支持嵌入对话，请从左侧会话列表进入。")),se=w?{"--c":n,"--wb-hp-ch":JSON.stringify(`CH-${t.code||String(t.id).toUpperCase()}`)}:{"--c":n};return e(Z.Fragment,null,na,e("div",{key:"grid",className:w?"wb-proj-grid wb-hp-grid":"wb-proj-grid",style:se},Y,ae))}function Vr({label:t,percent:n,detail:o,tone:r}){const s=Math.max(0,Math.min(100,n)),i=Math.PI*1.5*30,l={内存:"MEM",磁盘:"DISK"}[t]||t,d="M14.8 61.2A30 30 0 1 1 65.2 61.2";return e("div",{"data-workbench-panel-meter":t,className:"wb-hp-arc",style:{"--t":r},title:`${t} ${n.toFixed(1)}%${o?` · ${o}`:""}`},e("svg",{viewBox:"0 0 80 72",role:"img","aria-label":`${t} ${n.toFixed(1)}%`},e("path",{d,className:"track"}),e("path",{d,className:"value",strokeDasharray:`${(i*s/100).toFixed(1)} 999`}),e("text",{x:40,y:44,textAnchor:"middle",className:"num"},s>=10?Math.round(s):s.toFixed(1),e("tspan",null,"%")),e("text",{x:40,y:68,textAnchor:"middle",className:"lab"},l)),o?e("div",{className:"d"},o):null)}function Na({label:t,percent:n,detail:o}){const{theme:r}=Te(),s=n>=90?p.error:n>=70?p.warn:p.ok;return r==="hud"?e(Vr,{label:t,percent:n,detail:o,tone:s}):e("div",{"data-workbench-panel-meter":t,style:{fontSize:12}},e("div",{style:{display:"flex",gap:6,marginBottom:2}},e("span",{style:{color:p.muted,width:36,flex:"none"}},t),e("span",{style:{fontWeight:600,color:s,fontFamily:Ce}},`${n.toFixed(1)}%`),e("span",{style:{flex:1}}),o?e("span",{style:{color:p.faint,fontSize:11}},o):null),e("div",{style:{height:6,borderRadius:3,background:p.layer,border:`1px solid ${p.border}`,overflow:"hidden"}},e("div",{style:{width:`${Math.max(0,Math.min(100,n))}%`,height:"100%",background:s,transition:"width 300ms"}})))}function Xr({size:t}){return e("svg",{"data-dsh-panel-entry":Oe,viewBox:"0 0 16 16",width:t,height:t,fill:"none",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},e("rect",{x:2,y:2,width:5,height:5,rx:1}),e("rect",{x:9,y:2,width:5,height:5,rx:1}),e("rect",{x:2,y:9,width:5,height:5,rx:1}),e("rect",{x:9,y:9,width:5,height:5,rx:1}))}return{inject:["slots","sessions","workspaces","uiWorkspace","layout"],apply(t){try{const n={sessions:Ha(t.get("sessions"),{byId:{}}),sessionService:t.get("sessions"),workspaces:Ha(t.get("workspaces"),{items:[]}),nav:{open:l=>t.get("uiWorkspace").openSession(l),start:l=>t.get("uiWorkspace").startSession(l),connect:l=>t.get("uiWorkspace").connectWorkspace(l)}},o=t.get("layout");n.layout={toggleSidebar:()=>o.toggleSidebar()};const r=globalThis.__DSH_DIRECTORY_PICKER__,s=t.get("uiWorkspace");We=r&&typeof r.pick=="function"?()=>r.pick():s&&typeof s.pickDirectory=="function"?()=>s.pickDirectory():null,t.effect(()=>{let l=()=>{},d;const b=(m=0)=>{const w=t.get("sidebarRight");if(w==null||typeof w.openResource!="function"){m<50&&(d=setTimeout(()=>b(m+1),200));return}const g=w.openResource,h=function(f,c){try{return g.call(this,f,c)}catch(u){if(!(u instanceof Error)||!u.message.includes("no session surface is mounted"))throw u;const v=Xn(f);if(v===void 0||!Me.watched())throw u;Me.set({...v,reopen:()=>g.call(w,f,c)});return}};w.openResource=h,l=()=>{w.openResource===h&&(w.openResource=g)}};return b(),()=>{clearTimeout(d),l()}},"workbench: preview files opened from an embedded conversation");const i=t.slots;t.effect(()=>{const l=document.createElement("style");return l.setAttribute("data-workbench-style",""),l.textContent=[Yn,Zn,...me].join(`
`),document.head.appendChild(l),()=>l.remove()},"workbench: full-width style"),t.effect(()=>i.inject("sidebar.panellist",()=>i.register({name:"sidebar.panellist",id:Oe,order:-10,label:()=>"工作台"},Xr)),"workbench: sidebar row"),t.effect(()=>i.inject("main",()=>i.register({name:"main",key:Oe,inject:()=>({faces:n}),children:{[Ge]:{kind:"single",scope:"session"}}},pr)),"workbench: main panel"),t.effect(()=>i.inject(Ge,()=>i.register({name:Ge},io)),"workbench: embedded conversation"),t.effect(()=>{let l=!1;const d=o.panelInfo.subscribe(()=>{const b=o.panelInfo.getSnapshot().activePanelId===Oe,m=b&&!l;l=b,document.documentElement.toggleAttribute(Ve,b),m&&requestAnimationFrame(()=>Kt(o))});return()=>{d(),document.documentElement.removeAttribute(Ve)}},"workbench: fold sidebar on entry"),t.effect(()=>jo(()=>{try{o.selectPanel(Oe)}catch{}}),"workbench: attention watch"),Jt(o)}catch(n){console.error("[dsh-workbench] client registration failed:",n)}}};function Qr(){const t=document.querySelector("[data-shell-bottom]");return t===null?null:t.parentElement}function Kt(t,n=0){const o=Qr();if(o===null){n<30&&requestAnimationFrame(()=>Kt(t,n+1));return}o.hasAttribute("data-sidebar-collapsed")||o.hasAttribute("data-sidebar-drawer")||t.toggleSidebar()}function Jt(t,n=0){try{t.panelInfo.getSnapshot().activePanelId===null&&t.selectPanel(Oe)}catch(o){n<30?setTimeout(()=>Jt(t,n+1),100):console.warn("[dsh-workbench] could not open the workbench on load:",o)}}}});
