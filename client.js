window.__ModuleLoader__.load({id:"dsh-workbench",factory(Va){const Z=Va("react"),e=Z.createElement,{useCallback:ge,useEffect:K,useState:x,useSyncExternalStore:ye}=Z,Oe="workbench",Xa="api/workbench/overview",Qa="api/workbench/projects/view",Za="api/workbench/budget/clear",en="api/workbench/health",tn="api/workbench/health/report",zt="api/workbench/project-files",an="api/workbench/projects",Tt="api/workbench/index-skeleton",Et="api/workbench/project-file",nn="api/workbench/todo",on="api/workbench/notice",Be="api/workbench/settings",ke="dsh-workbench:overview-reload",rn="api/workbench/notice/cancel",It="api/workbench/incidents",sn="api/workbench/incidents/add",ln="api/workbench/incidents/landed",dn="api/workbench/balance",cn="api/workbench/backups",bn="api/workbench/backups/create",wn="api/workbench/roles",hn="api/workbench/roles/adopt",un="api/workbench/import/roots",mn="api/workbench/import/browse",pn="api/workbench/import/inspect",fn="api/workbench/import/start",Ot="api/workbench/import/onboard",gn="api/workbench/legacy-rules",vn="api/workbench/fill",yn="api/workbench/fill/adopt",kn="api/workbench/fill/discard",$n="api/workbench/relocate",xn="api/workbench/relocate/check",Nn="api/workbench/relocate/start",Sn="api/workbench/relocate/dismiss",Cn="api/workbench/diagnostics",zn="api/workbench/attention",Tn="api/workbench/role-progress",En=1500,In=5e3,On="api/workbench/cost",Rn="api/workbench/sync/status",Mn="api/workbench/sync",Dn="api/workbench/sync/settings",An="api/workbench/sync/init",_n="api/workbench/sync/remote",Pn="api/workbench/git/credentials",Rt="api/workbench/git/credentials/save",Ln="api/workbench/import/job",Hn="api/workbench/setup/templates",Bn="api/workbench/import/plan",Un="api/workbench/import/plan-review",jn="api/workbench/import/copy",Fn="api/workbench/import/pause",Mt="api/workbench/import/finish",Wn="api/workbench/import/recheck",Dt="api/workbench/import/recopy",Kn="api/workbench/data/transfer",Jn="api/workbench/data/lfs",qn="api/workbench/data/verify",Yn="api/workbench/data/adopt",Gn="api/workbench/data/forget",Vn=6e4,At=3e4,Xn=5e3,Qn=900*1e3,Ge="workbench.chat.conversation",Zn="workbench",Ve="data-workbench-full",eo=[`html[${Ve}] div[data-sidebar-collapsed]:not([data-sidebar-drawer]):has(> [data-shell-bottom]) > div:has([data-sidebar-toggle]):not([data-rightbar-col]) { display: none; }`,`html[${Ve}] div[data-sidebar-collapsed]:not([data-sidebar-drawer]):has(> [data-shell-bottom]) > div:has(+ [data-rightbar-col]) { grid-column: 1 / 3; }`].join(" "),f={text:"var(--wb-text)",muted:"var(--wb-muted)",faint:"var(--wb-faint)",border:"var(--wb-line-2)",layer:"var(--wb-panel-2)",base:"var(--wb-solid)",hover:"var(--wb-hover)",accent:"var(--wb-accent)",ok:"var(--wb-ok)",warn:"var(--wb-warn)",error:"var(--wb-err)"},t=a=>`calc(var(--wb-u) * ${a})`,Xe="api/workbench/font",_t="dsh-workbench.display",rt=[{id:"a",name:"深蓝",hint:"圆角玻璃 · 柔和发光"},{id:"hud",name:"指挥舱",hint:"切角面板 · 读数 · 扫描线"}],to=[50,75,100,125,150,200],Pt=a=>Math.max(50,Math.min(200,Math.round((Number(a)||100)/5)*5)),Re=(()=>{let n=(()=>{try{const r=JSON.parse(localStorage.getItem(_t)||"{}");return{theme:rt.some(s=>s.id===r.theme)?r.theme:"a",zoom:Pt(r.zoom??100)}}catch{return{theme:"a",zoom:100}}})();const o=new Set;return{get:()=>n,subscribe:r=>(o.add(r),()=>{o.delete(r)}),set:r=>{const s={...n,...r};if(s.zoom=Pt(s.zoom),!(s.theme===n.theme&&s.zoom===n.zoom)){n=s;try{localStorage.setItem(_t,JSON.stringify(n))}catch{}for(const i of o)i()}}}})();function Te(){return ye(Re.subscribe,Re.get)}const Me=(()=>{let a=null;const n=new Set;return{get:()=>a,subscribe:o=>(n.add(o),()=>{n.delete(o)}),set:o=>{a=o;for(const r of n)r()},watched:()=>n.size>0}})(),Ue=(()=>{let a=null;const n=new Set;return{get:()=>a,subscribe:o=>(n.add(o),()=>{n.delete(o)}),set:o=>{a=o;for(const r of n)r()}}})(),it=new Map;function ao(a,n){const o=it.get(a);if(!o||typeof n!="string")return;const r=n.replace(/\\/g,"/").replace(/^\.\//,"").replace(/^[@＠]/,"").trim();return o.find(s=>s.name===r||s.id===r)}const st=new Map,Lt="dsh-resource://file/session/";function no(a){if(typeof a!="string"||!a.startsWith(Lt))return;const n=a.search(/[?#]/),[o,...r]=a.slice(Lt.length,n===-1?void 0:n).split("/");if(!(!o||r.length===0))try{return{sessionId:decodeURIComponent(o),path:r.map(decodeURIComponent).join("/")}}catch{return}}function oo(a,n){const o=n.replace(/\\/g,"/");if(!/^(\/|[A-Za-z]:\/)/.test(o))return o.replace(/^\.\//,"");const r=`/${String(a.dir||"").replace(/^\/+|\/+$/g,"")}/`,s=r==="//"?-1:o.indexOf(r);return s===-1?void 0:o.slice(s+r.length)}function Ht(a,n=0){try{a()}catch{n<40&&setTimeout(()=>Ht(a,n+1),100)}}const ro=`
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
  --wb-radius: ${t(1)}; --wb-radius-s: ${t(.65)}; --wb-gap: clamp(10px, 1.1cqi, 24px);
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
  background-size: ${t(3)} ${t(3)};
  -webkit-mask-image: radial-gradient(ellipse at 40% 30%, #000 30%, transparent 80%); mask-image: radial-gradient(ellipse at 40% 30%, #000 30%, transparent 80%);
}
.wb *, .wb *::before, .wb *::after { box-sizing: border-box; }
.wb ::selection { background: rgba(91, 157, 255, 0.35); }
.wb-page { height: 100%; min-height: 0; display: flex; flex-direction: column; gap: var(--wb-gap); padding: var(--wb-gap); overflow: hidden; }
.wb-glass {
  background: var(--wb-panel); border: 1px solid var(--wb-line); border-radius: var(--wb-radius);
  -webkit-backdrop-filter: blur(14px) saturate(1.2); backdrop-filter: blur(14px) saturate(1.2);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 ${t(1.5)} ${t(3)} ${t(-2)} rgba(0, 0, 0, 0.6);
}
.wb-scroll { overflow: auto; scrollbar-width: thin; scrollbar-color: rgba(148, 166, 204, 0.25) transparent; }
.wb-clamp1 { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb-clamp2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.wb-clamp3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.wb-eyebrow { font-size: ${t(.72)}; letter-spacing: 0.18em; color: var(--wb-accent); font-weight: 600; }
.wb-h { display: flex; align-items: baseline; gap: ${t(.6)}; margin: 0 0 ${t(.75)}; }
.wb-h h2 { font-size: ${t(1.05)}; margin: 0; font-weight: 650; }
.wb-h .hint { font-size: ${t(.8)}; color: var(--wb-faint); }
.wb-h .more { margin-left: auto; }
.wb-spacer { flex: 1; min-width: ${t(.5)}; }
.wb-sep { width: 1px; height: ${t(1.2)}; background: var(--wb-line-2); flex: none; }

/* buttons, chips, tabs */
.wb-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: ${t(.4)}; padding: ${t(.38)} ${t(.8)}; border-radius: ${t(.6)};
  font: inherit; font-size: ${t(.86)}; line-height: 1.4; color: var(--wb-text); background: rgba(148, 166, 204, 0.07);
  border: 1px solid var(--wb-line-2); cursor: pointer; white-space: nowrap; flex: none; transition: background .12s, border-color .12s;
}
.wb-btn:hover:not(:disabled) { background: rgba(148, 166, 204, 0.15); }
.wb-btn:disabled { opacity: 0.5; cursor: default; }
.wb-btn.primary { color: #fff; background: linear-gradient(135deg, #4f8dff, #7c5cff); border-color: transparent; box-shadow: 0 ${t(.4)} ${t(1.4)} ${t(-.5)} #5b7dff; }
.wb-btn.primary:hover:not(:disabled) { filter: brightness(1.1); }
.wb-btn.icon { padding: ${t(.38)}; }
.wb-chip {
  display: inline-flex; align-items: center; gap: ${t(.35)}; padding: ${t(.22)} ${t(.62)}; border-radius: 99em; font: inherit; font-size: ${t(.8)};
  line-height: 1.4; white-space: nowrap; flex: none; color: var(--wb-text); font-variant-numeric: tabular-nums;
  border: 1px solid color-mix(in srgb, var(--t, #94a6cc) 42%, transparent); background: color-mix(in srgb, var(--t, #94a6cc) 9%, transparent);
}
.wb-chip > svg { color: var(--t, var(--wb-muted)); }
button.wb-chip { cursor: pointer; } button.wb-chip:hover { background: color-mix(in srgb, var(--t, #94a6cc) 18%, transparent); }
.wb-tab {
  display: inline-flex; align-items: center; gap: ${t(.45)}; padding: ${t(.38)} ${t(.78)}; border-radius: ${t(.6)}; white-space: nowrap; flex: none;
  font: inherit; font-size: ${t(.92)}; color: var(--wb-muted); background: transparent; border: 1px solid transparent; cursor: pointer; transition: background .15s, color .15s;
}
.wb-tab:hover { color: var(--wb-text); background: rgba(148, 166, 204, 0.08); }
.wb-tab.active { color: var(--wb-text); font-weight: 600; border-color: color-mix(in srgb, var(--c) 55%, transparent); background: color-mix(in srgb, var(--c) 14%, transparent); box-shadow: 0 0 ${t(1.1)} ${t(-.4)} var(--c); }
.wb-tab .n { font-size: ${t(.72)}; color: var(--wb-faint); font-variant-numeric: tabular-nums; font-weight: 500; }
.wb-label {
  display: inline-flex; align-items: center; gap: ${t(.25)}; font-size: ${t(.72)}; font-weight: 650; padding: ${t(.1)} ${t(.45)}; border-radius: ${t(.35)};
  color: var(--t); background: color-mix(in srgb, var(--t) 14%, transparent); white-space: nowrap; flex: none; line-height: 1.5;
}

/* top bar (above the page panels so the display popover drops over them) */
.wb-topbar { display: flex; align-items: center; gap: ${t(.5)}; padding: ${t(.42)} ${t(.6)}; flex: none; min-width: 0; position: relative; z-index: 30; }
.wb-brand { display: inline-flex; align-items: center; gap: ${t(.55)}; padding: ${t(.2)} ${t(.7)} ${t(.2)} ${t(.3)}; font: inherit; font-weight: 700; letter-spacing: 0.04em; white-space: nowrap; color: var(--wb-text); background: none; border: 1px solid transparent; border-radius: ${t(.6)}; cursor: pointer; flex: none; }
.wb-brand.active { border-color: rgba(91, 157, 255, 0.45); background: rgba(91, 157, 255, 0.1); }
.wb-brand .mark { width: ${t(1.9)}; height: ${t(1.9)}; border-radius: ${t(.55)}; display: grid; place-items: center; color: #fff; background: linear-gradient(140deg, #5b9dff, #8b5cf6); box-shadow: 0 0 ${t(1.2)} ${t(-.2)} #5b9dff; }
.wb-navtabs { display: flex; gap: ${t(.25)}; overflow: hidden; min-width: 0; flex: 0 1 auto; }
.wb-navtabs .dot { width: ${t(.5)}; height: ${t(.5)}; border-radius: ${t(.15)}; background: var(--c); box-shadow: 0 0 ${t(.5)} var(--c); flex: none; }
.wb-navtabs .code { font-size: ${t(.74)}; color: var(--wb-faint); font-weight: 600; letter-spacing: 0.03em; }
.wb-navtabs .badge { font-size: ${t(.68)}; padding: 0 ${t(.4)}; border-radius: 99em; color: #fff; background: var(--wb-accent); }
.wb-chips { display: flex; gap: ${t(.4)}; align-items: center; flex: none; }
@container (max-width: 1100px) { .wb-chips .wb-chip:nth-child(n+3) { display: none; } }
@container (max-width: 760px) { .wb-chips { display: none; } }
`,me=[];me.push(`
/* ---------- top bar overflow (更多) and project open / close ---------- */
.wb-navwrap { position: relative; flex: 1 1 0; min-width: 0; display: flex; align-items: center; gap: ${t(.25)}; }
.wb-navtabs .nm { max-width: 7.5em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb-navmeasure { position: absolute; left: 0; top: 0; visibility: hidden; pointer-events: none; overflow: visible; }
.wb-navmore { position: relative; flex: none; display: inline-flex; }
.wb-navmore-btn.on { color: var(--wb-text); background: rgba(148, 166, 204, 0.1); }
.wb-navmore-pop { position: absolute; left: 0; top: calc(100% + ${t(.5)}); z-index: 50; min-width: ${t(15)}; max-width: ${t(24)}; max-height: 70vh; overflow-y: auto;
  padding: ${t(.4)}; background: var(--wb-solid); display: flex; flex-direction: column; gap: ${t(.1)}; }
.wb-navmore-item { display: flex; align-items: center; gap: ${t(.45)}; min-width: 0; padding: ${t(.42)} ${t(.6)}; border-radius: ${t(.45)}; font: inherit; font-size: ${t(.88)};
  color: var(--wb-text); background: none; border: 0; text-align: left; cursor: pointer; }
.wb-navmore-item:hover { background: rgba(148, 166, 204, 0.1); }
.wb-navmore-item.closed { cursor: default; color: var(--wb-muted); }
.wb-navmore-item .dot { width: ${t(.5)}; height: ${t(.5)}; border-radius: ${t(.15)}; background: var(--c); flex: none; }
.wb-navmore-item .code { font-size: ${t(.74)}; color: var(--wb-faint); flex: none; }
.wb-navmore-item .nm { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb-navmore-item .act { flex: none; font: inherit; font-size: ${t(.78)}; padding: ${t(.1)} ${t(.5)}; border-radius: ${t(.35)}; cursor: pointer;
  color: var(--wb-accent); background: none; border: 1px solid color-mix(in srgb, var(--wb-accent) 45%, transparent); }
.wb-navmore-h { font-size: ${t(.74)}; color: var(--wb-faint); padding: ${t(.55)} ${t(.6)} ${t(.2)}; margin-top: ${t(.25)}; border-top: 1px solid var(--wb-line); }
.wb-navmore-empty { font-size: ${t(.8)}; color: var(--wb-faint); padding: ${t(.4)} ${t(.6)}; }
.wb-closed { display: flex; flex-direction: column; gap: ${t(.4)}; }
.wb-closed-head { display: flex; align-items: center; gap: ${t(.5)}; padding: ${t(.5)} ${t(.7)}; font: inherit; font-size: ${t(.9)}; text-align: left; cursor: pointer;
  color: var(--wb-muted); background: var(--wb-panel); border: 1px dashed var(--wb-line); border-radius: var(--wb-radius-s); }
.wb-closed-head:hover { color: var(--wb-text); }
.wb-closed-head svg { transition: transform .15s; }
.wb-closed-head.on svg { transform: rotate(90deg); }
.wb-closed-head .hint { font-size: ${t(.78)}; color: var(--wb-faint); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.wb-closed-list { display: flex; flex-direction: column; gap: ${t(.3)}; }
.wb-closed-row { display: grid; grid-template-columns: auto auto minmax(0, 14em) minmax(0, 1fr) auto; align-items: center; gap: ${t(.6)}; padding: ${t(.45)} ${t(.7)};
  font-size: ${t(.88)}; color: var(--wb-muted); background: var(--wb-panel); border: 1px solid var(--wb-line); border-radius: var(--wb-radius-s); }
.wb-closed-row .dot { width: ${t(.5)}; height: ${t(.5)}; border-radius: ${t(.15)}; background: var(--c); opacity: 0.6; }
.wb-closed-row .code { font-size: ${t(.74)}; color: var(--wb-faint); }
.wb-closed-row .name { color: var(--wb-text); }
.wb-closed-row .summary { font-size: ${t(.8)}; color: var(--wb-faint); }
.wb-closed-err { font-size: ${t(.8)}; }
.wb-card-grip { position: absolute; left: 0; top: 0; z-index: 4; width: ${t(1.3)}; height: ${t(1.3)}; display: grid; place-items: center; cursor: grab;
  color: var(--c, var(--wb-accent)); background: color-mix(in srgb, var(--c, var(--wb-accent)) 26%, transparent); border-bottom-right-radius: ${t(.55)}; opacity: 0.85; transition: opacity .15s, color .15s; }
.wb-home-card:hover .wb-card-grip, .wb-hh-card:hover .wb-card-grip, .wb-manage-row:hover .wb-card-grip, .wb-card-grip:hover { opacity: 1; color: var(--wb-text); background: color-mix(in srgb, var(--c, var(--wb-accent)) 32%, transparent); }
.wb-card-grip:active { cursor: grabbing; }
.wb .wb-home-card.dragging, .wb .wb-hh-card.dragging, .wb-manage-row.dragging { opacity: 0.4; }
.wb .wb-home-card.drop-before, .wb .wb-hh-card.drop-before { box-shadow: inset ${t(.22)} 0 0 var(--wb-accent) !important; }
.wb .wb-home-card.drop-after, .wb .wb-hh-card.drop-after { box-shadow: inset ${t(-.22)} 0 0 var(--wb-accent) !important; }
.wb-card-manage { flex: none; margin-left: auto; padding: ${t(.1)} ${t(.55)}; font: inherit; font-size: ${t(.76)}; line-height: 1.6; cursor: pointer; white-space: nowrap;
  color: var(--wb-muted); background: none; border: 1px solid var(--wb-line); border-radius: ${t(.4)}; position: relative; z-index: 3; }
.wb-card-manage:hover { color: var(--wb-text); border-color: color-mix(in srgb, var(--c, var(--wb-accent)) 60%, transparent); background: color-mix(in srgb, var(--c, var(--wb-accent)) 12%, transparent); }
.wb-switch.sm { min-width: 0; padding: ${t(.1)}; }
.wb-switch.sm i { width: ${t(1.8)}; height: ${t(1)}; }
.wb-switch.sm i::after { top: ${t(.13)}; left: ${t(.13)}; width: ${t(.74)}; height: ${t(.74)}; }
.wb-switch.sm.on i::after { transform: translateX(${t(.8)}); }
.wb-card-switch { flex: none; margin-left: auto; position: relative; z-index: 3; }
.wb-switch.on.wb-card-switch i { background: color-mix(in srgb, var(--c, var(--wb-accent)) 75%, transparent); }
.wb-card-confirm { position: absolute; inset: 0; z-index: 8; display: flex; flex-direction: column; justify-content: center; gap: ${t(.4)}; padding: ${t(1)} ${t(1.2)};
  font-size: ${t(.84)}; line-height: 1.5; color: var(--wb-muted); background: color-mix(in srgb, var(--wb-solid) 94%, transparent); cursor: default; }
.wb-card-confirm b { color: var(--wb-text); font-size: ${t(.95)}; }
.wb-card-confirm .w { color: var(--wb-warn); }
.wb-card-confirm .note { font-size: ${t(.78)}; color: var(--wb-faint); }
.wb-card-confirm .row { display: flex; gap: ${t(.4)}; margin-top: ${t(.3)}; }
/* A workbench chat always runs in its project (or the hub): hide the blank session's workspace chip (dsh hero, aria-label per locale). */
.wb .wb-chat-body button[aria-haspopup="menu"][aria-label="选择工作区"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="Choose workspace"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="ワークスペースを選択"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="Elige espacio de trabajo"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="Choisir un espace de travail"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="Wählen Sie einen Arbeitsbereich"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="Выберите рабочее пространство"], .wb .wb-chat-body button[aria-haspopup="menu"][aria-label="Escolha o espaço de trabalho"] { display: none !important; }
.wb-filemodal-card.wb-manage { width: min(${t(48)}, 100%); }
.wb-manage-head { display: flex; align-items: flex-start; gap: ${t(.7)}; }
.wb-manage-head b { font-size: ${t(1.05)}; white-space: nowrap; }
.wb-manage-head .hint { flex: 1; font-size: ${t(.78)}; color: var(--wb-faint); line-height: 1.5; }
.wb-manage-list { display: flex; flex-direction: column; gap: ${t(.3)}; min-height: 0; overflow-y: auto; padding: ${t(.1)}; }
.wb-manage-row { position: relative; display: grid; grid-template-columns: auto auto minmax(0, 1fr) auto auto; align-items: center; gap: ${t(.6)};
  padding: ${t(.5)} ${t(.7)} ${t(.5)} ${t(1.9)}; border: 1px solid var(--wb-line); border-radius: var(--wb-radius-s); background: var(--wb-panel); font-size: ${t(.88)}; }
.wb-manage-row .wb-card-grip { height: 100%; border-radius: 0; }
.wb-manage-row.focus { border-color: color-mix(in srgb, var(--c) 65%, transparent); }
.wb-manage-row.off { opacity: 0.55; }
.wb-manage-row.off:hover { opacity: 0.8; }
.wb-manage-row.drop-before { box-shadow: inset 0 ${t(.22)} 0 var(--wb-accent); }
.wb-manage-row.drop-after { box-shadow: inset 0 ${t(-.22)} 0 var(--wb-accent); }
.wb-manage-row .dot { width: ${t(.5)}; height: ${t(.5)}; border-radius: ${t(.15)}; background: var(--c); }
.wb-manage-row .code { font-size: ${t(.76)}; color: var(--wb-faint); min-width: ${t(1.8)}; }
.wb-manage-row .who { display: flex; flex-direction: column; min-width: 0; }
.wb-manage-row .name { color: var(--wb-text); }
.wb-manage-row .summary { font-size: ${t(.76)}; color: var(--wb-faint); }
.wb-manage-row .facts { display: flex; gap: ${t(.6)}; font-size: ${t(.76)}; color: var(--wb-faint); white-space: nowrap; }
.wb-manage-row .facts .live { color: var(--wb-ok); }
.wb-switch { display: inline-flex; align-items: center; gap: ${t(.4)}; min-width: ${t(5)}; padding: ${t(.15)} ${t(.2)}; font: inherit; font-size: ${t(.8)}; cursor: pointer;
  color: var(--wb-faint); background: none; border: 0; }
.wb-switch i { position: relative; width: ${t(2.1)}; height: ${t(1.15)}; border-radius: 99em; background: rgba(148, 166, 204, 0.25); transition: background .15s; flex: none; }
.wb-switch i::after { content: ""; position: absolute; top: ${t(.15)}; left: ${t(.15)}; width: ${t(.85)}; height: ${t(.85)}; border-radius: 50%; background: #fff; transition: transform .15s; }
.wb-switch.on { color: var(--wb-text); }
.wb-switch.on i { background: var(--wb-accent); }
.wb-switch.on i::after { transform: translateX(${t(.95)}); }
.wb-switch:disabled { cursor: not-allowed; opacity: 0.5; }
.wb-manage-warn { display: flex; flex-direction: column; gap: ${t(.25)}; padding: ${t(.5)} ${t(.7)}; font-size: ${t(.82)}; line-height: 1.5; color: var(--wb-warn);
  border: 1px solid color-mix(in srgb, var(--wb-warn) 35%, var(--wb-line)); border-radius: var(--wb-radius-s); background: color-mix(in srgb, var(--wb-warn) 6%, transparent); }
.wb-manage-warn b { color: var(--wb-text); }
.wb-manage-warn .note { color: var(--wb-muted); }
.wb-manage-foot { display: flex; align-items: center; gap: ${t(.5)}; }
.wb-manage-foot .count { flex: 1; font-size: ${t(.8)}; color: var(--wb-muted); }
.wb-manage-foot .count .w { color: var(--wb-warn); }
.wb[data-wb-theme="hud"] .wb-hh-card .name-row { display: flex; align-items: center; gap: ${t(.5)}; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-card .name-row .name { min-width: 0; }
.wb[data-wb-theme="hud"] .wb-card-grip { border-radius: 0; clip-path: polygon(0 0, 100% 0, 0 100%); width: ${t(1.9)}; height: ${t(1.9)}; place-items: start; padding: ${t(.14)}; background: color-mix(in srgb, var(--c, var(--wb-accent)) 45%, transparent); color: var(--wb-bg0, #04080f); }
.wb[data-wb-theme="hud"] .wb-manage-row .wb-card-grip { clip-path: none; height: 100%; width: ${t(1.3)}; place-items: center; padding: 0; }
.wb[data-wb-theme="hud"] .wb-card-manage, .wb[data-wb-theme="hud"] .wb-manage-row, .wb[data-wb-theme="hud"] .wb-manage-warn { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-card-manage { font-family: var(--wb-mono); letter-spacing: 0.04em; }
.wb[data-wb-theme="hud"] .wb-manage-row .dot { border-radius: 0; transform: rotate(45deg); }
.wb[data-wb-theme="hud"] .wb-switch i, .wb[data-wb-theme="hud"] .wb-switch i::after { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-card-confirm { clip-path: inherit; }
.wb[data-wb-theme="hud"] .wb-manage-row .code { font-family: var(--wb-mono); }
.wb[data-wb-theme="hud"] .wb-navmore-item, .wb[data-wb-theme="hud"] .wb-navmore-item .act,
.wb[data-wb-theme="hud"] .wb-closed-head, .wb[data-wb-theme="hud"] .wb-closed-row { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-navmore-item .dot { border-radius: 0; transform: rotate(45deg); width: ${t(.45)}; height: ${t(.45)}; }
.wb[data-wb-theme="hud"] .wb-closed-row .dot { border-radius: 0; transform: rotate(45deg); }
.wb[data-wb-theme="hud"] .wb-closed-row .code, .wb[data-wb-theme="hud"] .wb-navmore-item .code { font-family: var(--wb-mono); }
`),me.push(`
/* ---------- 显示 control ---------- */
.wb-display { position: relative; flex: none; display: inline-flex; }
.wb-display-btn .v { color: var(--wb-accent); font-variant-numeric: tabular-nums; }
.wb-display-btn.on { border-color: color-mix(in srgb, var(--wb-accent) 60%, transparent); background: color-mix(in srgb, var(--wb-accent) 12%, transparent); }
.wb-display-pop { position: absolute; right: 0; top: calc(100% + ${t(.5)}); z-index: 50; width: ${t(22)}; padding: ${t(1)} ${t(1.1)} ${t(1.05)};
  background: var(--wb-solid); display: flex; flex-direction: column; gap: ${t(.55)};
  max-height: calc(100vh - ${t(10)}); overflow-y: auto; overscroll-behavior: contain; }
.wb-display-pop > * { flex: none; }
.wb-display-h { display: flex; align-items: baseline; gap: ${t(.55)}; margin-top: ${t(.2)}; }
.wb-display-h b { font-size: ${t(.95)}; }
.wb-display-h .en { font-size: ${t(.66)}; letter-spacing: 0.22em; color: var(--wb-accent); opacity: 0.75; }
.wb-display-h .val { margin-left: auto; font-size: ${t(1.5)}; font-weight: 700; line-height: 1; color: var(--wb-accent); font-variant-numeric: tabular-nums; }
.wb-display-themes { display: grid; grid-template-columns: 1fr 1fr; gap: ${t(.5)}; }
.wb-theme-card { display: flex; flex-direction: column; align-items: flex-start; gap: ${t(.2)}; padding: ${t(.55)}; font: inherit; color: var(--wb-text); text-align: left; cursor: pointer;
  background: rgba(148, 166, 204, 0.05); border: 1px solid var(--wb-line-2); border-radius: var(--wb-radius-s); }
.wb-theme-card:hover { border-color: color-mix(in srgb, var(--wb-accent) 50%, transparent); }
.wb-theme-card.on { border-color: var(--wb-accent); box-shadow: 0 0 0 1px var(--wb-accent) inset, 0 0 ${t(1)} ${t(-.3)} var(--wb-accent); }
.wb-theme-card b { font-size: ${t(.9)}; }
.wb-theme-card small { font-size: ${t(.72)}; color: var(--wb-muted); }
.wb-theme-swatch { position: relative; width: 100%; height: ${t(3)}; margin-bottom: ${t(.3)}; overflow: hidden; }
.wb-theme-swatch.a { border-radius: ${t(.5)}; background: radial-gradient(circle at 20% 0%, rgba(91, 157, 255, 0.45), transparent 60%), linear-gradient(180deg, #0a1122, #050913); }
.wb-theme-swatch.a i { position: absolute; top: ${t(.6)}; bottom: ${t(.6)}; width: 26%; border-radius: ${t(.35)}; background: rgba(15, 23, 43, 0.85); border: 1px solid rgba(148, 166, 204, 0.3); }
.wb-theme-swatch.hud { background: linear-gradient(rgba(80, 200, 255, 0.12) 1px, transparent 1px) 0 0 / ${t(.6)} ${t(.6)}, linear-gradient(90deg, rgba(80, 200, 255, 0.12) 1px, transparent 1px) 0 0 / ${t(.6)} ${t(.6)}, #03070e;
  clip-path: polygon(0 0, calc(100% - ${t(.5)}) 0, 100% ${t(.5)}, 100% 100%, ${t(.5)} 100%, 0 calc(100% - ${t(.5)})); }
.wb-theme-swatch.hud i { position: absolute; top: ${t(.6)}; bottom: ${t(.6)}; width: 26%; background: #07101d; border: 1px solid rgba(59, 227, 255, 0.55); box-shadow: 0 0 ${t(.5)} rgba(59, 227, 255, 0.4); }
.wb-theme-swatch i:nth-child(1) { left: 6%; } .wb-theme-swatch i:nth-child(2) { left: 37%; } .wb-theme-swatch i:nth-child(3) { left: 68%; }
.wb-display-pop input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: ${t(1.4)}; margin: 0; background: transparent; cursor: pointer; }
.wb-display-pop input[type=range]::-webkit-slider-runnable-track { height: ${t(.35)}; border-radius: 99em; background: linear-gradient(90deg, var(--wb-accent) 0 var(--p), rgba(148, 166, 204, 0.18) var(--p) 100%); }
.wb-display-pop input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: ${t(1)}; height: ${t(1)}; margin-top: ${t(-.33)}; border-radius: 50%; background: #fff; box-shadow: 0 0 ${t(.6)} var(--wb-accent); }
.wb-display-pop input[type=range]::-moz-range-track { height: ${t(.35)}; border-radius: 99em; background: rgba(148, 166, 204, 0.18); }
.wb-display-pop input[type=range]::-moz-range-progress { height: ${t(.35)}; border-radius: 99em; background: var(--wb-accent); }
.wb-display-scale { display: flex; justify-content: space-between; font-size: ${t(.66)}; color: var(--wb-faint); font-variant-numeric: tabular-nums; margin-top: ${t(-.35)}; }
.wb-display-presets { display: grid; grid-template-columns: repeat(6, 1fr); gap: ${t(.3)}; }
.wb-display-presets button { font: inherit; font-size: ${t(.78)}; padding: ${t(.32)} 0; color: var(--wb-muted); background: rgba(148, 166, 204, 0.06); border: 1px solid var(--wb-line); border-radius: ${t(.4)}; cursor: pointer; font-variant-numeric: tabular-nums; }
.wb-display-presets button:hover { color: var(--wb-text); border-color: var(--wb-line-2); }
.wb-display-presets button.on { color: #fff; background: var(--wb-accent); border-color: var(--wb-accent); }
.wb-display-foot { display: flex; align-items: center; gap: ${t(.6)}; margin-top: ${t(.2)}; font-size: ${t(.74)}; color: var(--wb-faint); }
.wb-display-foot .wb-btn { margin-left: auto; }

.wb-display-notice { display: flex; flex-direction: column; gap: ${t(.35)}; font-size: ${t(.82)}; }
.wb-display-notice .row { display: flex; align-items: center; gap: ${t(.45)}; }
.wb-display-notice .row > span:first-child { flex: 1; }
.wb-display-notice input { width: ${t(4.2)}; font: inherit; font-variant-numeric: tabular-nums; text-align: right; padding: ${t(.25)} ${t(.4)}; color: var(--wb-text);
  background: rgba(148, 166, 204, 0.06); border: 1px solid var(--wb-line-2); border-radius: ${t(.4)}; outline: none; }
.wb-display-notice input:focus { border-color: var(--wb-accent); }
.wb-display-notice .hint { font-size: ${t(.72)}; color: var(--wb-faint); }
.wb-display-notice .msg.ok { color: var(--wb-ok); font-size: ${t(.74)}; }
.wb-display-notice .msg.err { color: var(--wb-err); font-size: ${t(.74)}; }
.wb[data-wb-theme="hud"] .wb-display-notice input { border-radius: 0; font-family: var(--wb-mono); }
.wb-git-setting input { width: 62%; text-align: left; }
.wb-relocate { display: flex; flex-direction: column; gap: ${t(.4)}; font-size: ${t(.8)}; }
.wb-relocate code { font-family: var(--wb-mono, monospace); font-size: ${t(.76)}; color: var(--wb-text); overflow-wrap: anywhere; }
.wb-relocate .row { display: flex; align-items: center; gap: ${t(.45)}; }
.wb-relocate input { flex: 1; min-width: 0; font: inherit; font-size: ${t(.8)}; padding: ${t(.25)} ${t(.4)}; color: var(--wb-text); background: rgba(148, 166, 204, 0.06); border: 1px solid var(--wb-line-2); border-radius: ${t(.4)}; outline: none; }
.wb-relocate input:focus { border-color: var(--wb-accent); }
.wb-relocate .chips { display: flex; flex-wrap: wrap; gap: ${t(.3)}; }
.wb-relocate .chips button { font: inherit; font-size: ${t(.72)}; padding: ${t(.15)} ${t(.45)}; color: var(--wb-muted); background: rgba(148, 166, 204, 0.06); border: 1px solid var(--wb-line); border-radius: ${t(.4)}; cursor: pointer; }
.wb-relocate .chips button:hover { color: var(--wb-text); border-color: var(--wb-line-2); }
.wb-relocate .hint { font-size: ${t(.72)}; color: var(--wb-faint); line-height: 1.55; }
.wb-relocate .facts { font-size: ${t(.74)}; color: var(--wb-muted); line-height: 1.6; }
.wb-relocate .msg.ok { color: var(--wb-ok); font-size: ${t(.74)}; line-height: 1.55; }
.wb-relocate .msg.err { color: var(--wb-err); font-size: ${t(.74)}; line-height: 1.55; }
.wb-progress-monthly { display: flex; flex-wrap: wrap; gap: ${t(.3)} ${t(.9)}; padding: ${t(.2)} ${t(.9)} ${t(.5)}; font-size: ${t(.72)}; color: var(--wb-muted, #888); }
.wb-progress-monthly .k { color: var(--wb-muted, #888); }
.wb-progress-monthly b { font-weight: 600; color: var(--wb-text, inherit); }
.wb-attention { display: flex; flex-direction: column; padding: ${t(.3)} ${t(.8)}; }
.wb-attention-row { display: flex; align-items: center; gap: ${t(.55)}; padding: ${t(.4)} 0; font-size: ${t(.8)}; min-width: 0; }
.wb-attention-row + .wb-attention-row { border-top: 1px solid var(--wb-line, rgba(127,127,127,.18)); }
.wb-attention-row b { white-space: nowrap; }
.wb-attention-row .wb-led { width: ${t(.5)}; height: ${t(.5)}; border-radius: 50%; background: var(--t, var(--wb-ok)); flex: none; display: inline-block; }
.wb-attention-row .when { color: var(--wb-muted, #888); font-size: ${t(.72)}; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-relocate input { border-radius: 0; font-family: var(--wb-mono); }
.wb-git-setting .row > span:first-child { flex: none; width: ${t(3.2)}; color: var(--wb-muted); }
.wb-git-setting .row:has(> button) > span:first-child + input { flex: 1; }
.wb-git-setting .row.host > span:first-child { flex: 1; width: auto; color: var(--wb-text); }
.wb-git-setting .sub { margin-top: ${t(.4)}; font-weight: 600; color: var(--wb-text); }

/* ---------- 对话里点开的文件：工作台内预览 ---------- */
.wb-filemodal { position: absolute; inset: 0; z-index: 60; display: flex; align-items: center; justify-content: center; padding: ${t(2)}; background: rgba(2, 5, 11, 0.62); }
.wb-filemodal-card { width: min(${t(62)}, 100%); max-height: 100%; min-height: 0; display: flex; flex-direction: column; gap: ${t(.6)}; padding: ${t(.9)}; background: var(--wb-solid); overflow: hidden; }
.wb .wb-filemodal .wb-filemodal-card > .wb-proj-preview { flex: 1; min-height: 0; display: flex; flex-direction: column; margin: 0; }
.wb .wb-filemodal .wb-filemodal-card > .wb-proj-preview > .content { flex: 1; min-height: 0; max-height: none; overflow: auto; }
.wb-filemodal-miss { display: flex; flex-direction: column; align-items: flex-start; gap: ${t(.6)}; padding: ${t(.6)}; font-size: ${t(.9)}; color: var(--wb-muted); }
.wb-filemodal-miss b { color: var(--wb-text); word-break: break-all; font-weight: 500; }
.wb-rolecard { display: flex; flex-direction: column; min-height: 0; flex: 1; gap: ${t(.6)}; }
.wb-rolecard-head { display: flex; align-items: center; gap: ${t(.5)}; flex-wrap: wrap; padding-bottom: ${t(.5)}; border-bottom: 1px solid var(--wb-line); }
.wb-rolecard-head .code { font-family: var(--wb-mono); font-size: ${t(.8)}; color: var(--c); }
.wb-rolecard-head b { font-size: ${t(1.1)}; }
.wb-rolecard-head .id { font-size: ${t(.78)}; color: var(--wb-faint); }
.wb-rolecard-head .tag { font-size: ${t(.72)}; padding: 0 ${t(.4)}; border-radius: 99em; color: var(--wb-warn); border: 1px solid color-mix(in srgb, var(--wb-warn) 50%, transparent); }
.wb-rolecard-head .sp { flex: 1; }
.wb-rolecard-body { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; display: flex; flex-direction: column; gap: ${t(.8)}; padding-right: ${t(.3)}; font-size: ${t(.88)}; line-height: 1.6; }
.wb-rolecard-body h4 { margin: 0 0 ${t(.25)}; font-size: ${t(.8)}; font-weight: 600; color: var(--c); letter-spacing: 0.04em; }
.wb-rolecard-body p { margin: 0 0 ${t(.2)}; color: var(--wb-text); word-break: break-word; }
.wb-rolecard-body ul { margin: 0; padding-left: ${t(1.2)}; color: var(--wb-text); }
.wb-rolecard-body li { margin: ${t(.15)} 0; word-break: break-word; }
.wb-rolecard-body .dim { color: var(--wb-muted); }
.wb-rolecard-body .lb { display: inline-block; min-width: ${t(3)}; margin-right: ${t(.4)}; font-size: ${t(.75)}; color: var(--wb-muted); }
.wb-rolecard-body p.blk .lb { color: var(--wb-warn); }
.wb-rolecard-body .usage { padding: ${t(.5)} ${t(.7)}; border: 1px dashed var(--wb-line-2); border-radius: ${t(.5)}; }
.wb-rolecard-body code { font-family: var(--wb-mono); font-size: ${t(.82)}; padding: 0 ${t(.3)}; border-radius: ${t(.3)}; background: color-mix(in srgb, var(--c) 14%, transparent); }
.wb-rolecard-foot { display: flex; gap: ${t(.5)}; flex-wrap: wrap; padding-top: ${t(.5)}; border-top: 1px solid var(--wb-line); }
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
  --wb-radius: 0px; --wb-radius-s: 0px; --wb-cut: ${t(.85)};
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
  background-size: ${t(7.5)} ${t(7.5)}, ${t(7.5)} ${t(7.5)}, ${t(1.5)} ${t(1.5)}, ${t(1.5)} ${t(1.5)};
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
    linear-gradient(var(--hc), var(--hc)) left top / ${t(1.1)} 2px no-repeat border-box,
    linear-gradient(var(--hc), var(--hc)) left top / 2px ${t(1.1)} no-repeat border-box,
    linear-gradient(var(--hc), var(--hc)) right bottom / ${t(1.1)} 2px no-repeat border-box,
    linear-gradient(var(--hc), var(--hc)) right bottom / 2px ${t(1.1)} no-repeat border-box,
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
  clip-path: polygon(0 0, calc(100% - ${t(.45)}) 0, 100% ${t(.45)}, 100% 100%, ${t(.45)} 100%, 0 calc(100% - ${t(.45)}));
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
.wb[data-wb-theme="hud"] .wb-tab.active::after { content: ""; position: absolute; left: ${t(.5)}; right: ${t(.5)}; bottom: -1px; height: 2px; background: var(--c); box-shadow: 0 0 ${t(.6)} var(--c); }
.wb[data-wb-theme="hud"] .wb-tab .n { font-family: var(--wb-mono); color: var(--c); }

/* 顶栏：终端状态条（不切角、无角标，底边一条线加刻度） */
.wb[data-wb-theme="hud"] .wb-topbar.wb-glass {
  clip-path: none; border: 0; border-bottom: 1px solid var(--wb-line-2);
  background: linear-gradient(180deg, rgba(7, 16, 29, 0.95), rgba(7, 16, 29, 0.6));
}
.wb[data-wb-theme="hud"] .wb-topbar.wb-glass::after { content: ""; position: absolute; left: 0; right: 0; bottom: ${t(-.45)}; height: ${t(.4)}; pointer-events: none; opacity: 0.6;
  background: repeating-linear-gradient(90deg, var(--wb-line-2) 0 1px, transparent 1px ${t(1.5)});
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent); mask-image: linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent); }
.wb[data-wb-theme="hud"] .wb-brand { font-family: var(--wb-hud); letter-spacing: 0.14em; border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-brand.active { border-color: transparent; background: none; }
.wb[data-wb-theme="hud"] .wb-brand .mark { border-radius: 0; color: var(--wb-bg0); background: var(--wb-accent); box-shadow: none; width: ${t(1.9)}; height: ${t(2.1)};
  clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); filter: drop-shadow(0 0 ${t(.35)} var(--wb-accent)); }
.wb[data-wb-theme="hud"] .wb-sep { background: var(--wb-line); height: ${t(1.8)}; }
.wb[data-wb-theme="hud"] .wb-navtabs .dot { border-radius: 0; transform: rotate(45deg); width: ${t(.45)}; height: ${t(.45)}; }
.wb[data-wb-theme="hud"] .wb-navtabs .code { font-family: var(--wb-mono); font-weight: 400; }
.wb[data-wb-theme="hud"] .wb-navtabs .wb-tab.active .code { color: var(--c); }
.wb[data-wb-theme="hud"] .wb-navtabs .badge { border-radius: 0; font-family: var(--wb-mono); color: var(--wb-bg0); }
.wb[data-wb-theme="hud"] .wb-chips { gap: 0; }
.wb[data-wb-theme="hud"] .wb-chips .wb-chip { border: 0; border-left: 1px solid var(--wb-line); background: none; padding: ${t(.2)} ${t(.75)}; font-size: ${t(.88)}; }
.wb[data-wb-theme="hud"] .wb-chips button.wb-chip:hover { background: rgba(59, 227, 255, 0.07); }

/* 显示控件与浮层 */
.wb[data-wb-theme="hud"] .wb-display-btn .v { font-family: var(--wb-mono); color: #fff; }
.wb[data-wb-theme="hud"] .wb-display-btn.on { background: rgba(59, 227, 255, 0.16); color: #fff; }
.wb[data-wb-theme="hud"] .wb-display-h b { font-family: var(--wb-hud); letter-spacing: 0.06em; }
.wb[data-wb-theme="hud"] .wb-display-h .en { font-family: var(--wb-hud); font-weight: 600; }
.wb[data-wb-theme="hud"] .wb-display-h .val { font-family: var(--wb-hud); text-shadow: 0 0 ${t(.8)} rgba(59, 227, 255, 0.45); }
.wb[data-wb-theme="hud"] .wb-theme-card { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-display-scale, .wb[data-wb-theme="hud"] .wb-display-presets button { font-family: var(--wb-mono); }
.wb[data-wb-theme="hud"] .wb-display-presets { gap: 1px; background: var(--wb-line); border: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-display-presets button { border: 0; border-radius: 0; background: var(--wb-panel); }
.wb[data-wb-theme="hud"] .wb-display-presets button.on { color: var(--wb-bg0); background: var(--wb-accent); }
.wb[data-wb-theme="hud"] .wb-display-pop input[type=range]::-webkit-slider-runnable-track { border-radius: 0; background: linear-gradient(90deg, var(--wb-accent) 0 var(--p), rgba(80, 200, 255, 0.14) var(--p) 100%); }
.wb[data-wb-theme="hud"] .wb-display-pop input[type=range]::-webkit-slider-thumb { border-radius: 0; width: ${t(.8)}; height: ${t(1.3)}; margin-top: ${t(-.48)}; background: #dff6ff;
  clip-path: polygon(0 0, 100% 0, 100% 75%, 50% 100%, 0 75%); box-shadow: none; }

/* 公共小部件：分段条、仪表、面板标题行 */
.wb-hud-seg { display: flex; gap: 2px; height: ${t(.5)}; min-width: ${t(3)}; }
.wb-hud-seg i { flex: 1; background: rgba(80, 200, 255, 0.12); }
.wb-hud-seg i.on { background: var(--t); box-shadow: 0 0 ${t(.35)} var(--t); }
.wb-hud-gauge { flex: none; overflow: visible; }
.wb-hud-gauge .spin { transform-origin: 60px 60px; animation: wb-spin 40s linear infinite; }
.wb-hud-gauge .big { font-family: var(--wb-hud); font-weight: 700; font-size: 22px; fill: #fff; }
.wb-hud-gauge .pct { font-size: 11px; }
.wb-hud-gauge .lab { font-family: var(--wb-mono); font-size: 6.5px; letter-spacing: 1.2px; fill: var(--wb-muted); }
.wb-hud-gauge .sub { font-family: var(--wb-mono); font-size: 6.5px; fill: var(--wb-faint); }
.wb-ph { display: flex; align-items: center; gap: ${t(.6)}; margin-bottom: ${t(.8)}; min-width: 0; }
.wb-ph .idx { font-family: var(--wb-mono); font-size: ${t(.75)}; color: var(--wb-bg0); background: var(--hc); padding: 0 ${t(.3)}; line-height: ${t(1.25)}; flex: none;
  clip-path: polygon(0 0, 100% 0, 100% 70%, 80% 100%, 0 100%); }
.wb-ph .t { font-family: var(--wb-hud); font-weight: 700; font-size: ${t(1.02)}; letter-spacing: 0.06em; white-space: nowrap; }
.wb-ph .en { font-family: var(--wb-hud); font-weight: 600; font-size: ${t(.7)}; letter-spacing: 0.22em; color: var(--hc); opacity: 0.75; white-space: nowrap; }
.wb-ph .rule { flex: 1; min-width: ${t(1.5)}; height: ${t(.4)};
  background: linear-gradient(var(--wb-line-2), var(--wb-line-2)) left center / 100% 1px no-repeat, repeating-linear-gradient(90deg, var(--wb-line-2) 0 1px, transparent 1px ${t(.6)}) left bottom / 100% ${t(.4)} no-repeat;
  -webkit-mask-image: linear-gradient(90deg, #000, transparent); mask-image: linear-gradient(90deg, #000, transparent); }
.wb-ph .meta { font-family: var(--wb-mono); font-size: ${t(.75)}; color: var(--wb-muted); white-space: nowrap; letter-spacing: 0.04em; }
.wb[data-wb-theme="hud"] .wb-led { width: ${t(.5)}; height: ${t(.5)}; border-radius: 50%; background: var(--t, var(--wb-ok)); box-shadow: 0 0 ${t(.35)} var(--t, var(--wb-ok)); flex: none; display: inline-block; }
.wb[data-wb-theme="hud"] .wb-led.blink { animation: wb-blink 1.4s steps(2) infinite; }

/* dsh 给所有元素设了 corner-shape（超椭圆圆角），会把指挥舱里的正圆（雷达、指示灯）变成圆角方形，这里改回正圆 */
.wb[data-wb-theme="hud"] .wb-led, .wb[data-wb-theme="hud"] .wb-chat-orb, .wb[data-wb-theme="hud"] .wb-chat-orb::before { corner-shape: round; }

/* 开场显影：只在切换风格或打开页面时播放一次（页面片段给面板加 .wb-boot 和 --i 序号） */
.wb[data-wb-theme="hud"] .wb-boot { animation: wb-hud-boot 0.5s cubic-bezier(.2, .7, .2, 1) backwards; animation-delay: calc(var(--i, 0) * 70ms); }
@keyframes wb-hud-boot { from { opacity: 0; transform: translateY(${t(.6)}); } to { opacity: 1; transform: none; } }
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
`);const wi={ok:"var(--wb-ok)",warn:"var(--wb-warn)",err:"var(--wb-err)",accent:"var(--wb-accent)",violet:"var(--wb-violet)",muted:"var(--wb-muted)"};function io(a){return{subscribe:()=>()=>{},getSnapshot:()=>a}}function Bt(a,n){const o=a&&a.list;return o?{subscribe:r=>o.subscribe(r),getSnapshot:()=>o.getSnapshot()}:io(n)}function Ee(a){if(typeof a!="number"||a<=0)return"";const n=Math.floor((Date.now()-a)/6e4);if(n<1)return"刚刚";if(n<60)return`${n} 分钟前`;const o=Math.floor(n/60);return o<24?`${o} 小时前`:`${Math.floor(o/24)} 天前`}function lt(a,n,o){const r=(n.items||[]).find(l=>l.workspaceId===a);if(r===void 0)return[];const s=o.byId||{},i=new Set(n.archivedSessionIds||[]);return r.sessionIds.map(l=>s[l]).filter(l=>l!==void 0&&l.parentId===void 0&&l.origin!=="subagent"&&!l.blank&&!i.has(l.id)).sort((l,d)=>(d.updatedAt||0)-(l.updatedAt||0))}function so(){const[a,n]=x({data:void 0,error:void 0,loading:!0}),o=ge(async()=>{n(r=>({...r,loading:!0}));try{const r=await fetch(Xa,{headers:{accept:"application/json"},cache:"no-store"}),s=await r.json().catch(()=>{});if(!r.ok)throw new Error(s&&s.error?s.error:`HTTP ${r.status}`);n({data:s,error:void 0,loading:!1})}catch(r){n(s=>({data:s.data,error:r instanceof Error?r.message:String(r),loading:!1}))}},[]);return K(()=>{o();const r=setInterval(()=>{o()},At),s=()=>{o()};return window.addEventListener(ke,s),()=>{clearInterval(r),window.removeEventListener(ke,s)}},[o]),[a,o]}function S({onClick:a,children:n,primary:o,disabled:r,title:s,attrs:i,icon:l}){return e("button",{...i,type:"button",onClick:a,disabled:r,title:s,className:`wb-btn${o?" primary":""}${l?" icon":""}`},n)}function Ut({tone:a,title:n}){return e("span",{title:n,style:{display:"inline-block",width:8,height:8,borderRadius:4,background:a,flex:"none"}})}const dt="var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace)";function hi(a){return{display:"-webkit-box",WebkitLineClamp:a,WebkitBoxOrient:"vertical",overflow:"hidden"}}const jt={grid:["M2.5 2.5h4.5v4.5h-4.5z","M9 2.5h4.5v4.5h-4.5z","M2.5 9h4.5v4.5h-4.5z","M9 9h4.5v4.5h-4.5z"],chat:["M2.5 3.5h11v7.5h-6.5l-3 2.5v-2.5h-1.5z"],check:["M3 8.5l3 3 7-7"],arrow:["M2.5 8h10","M9 4.5l3.5 3.5-3.5 3.5"],alert:["M8 2.2l6.3 11.3H1.7z","M8 6.5v3.2","M8 11.6v.1"],info:["M8 14a6 6 0 100-12 6 6 0 000 12z","M8 7.2v4","M8 4.9v.1"],progress:["M8 14a6 6 0 100-12 6 6 0 000 12z","M8 2v6l4.2 4.2"],dot:["M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"],doc:["M4 1.5h5.5l3 3v10H4z","M9.5 1.5v3h3","M6 8h4.5","M6 10.5h4.5"],folder:["M1.5 3.5h4.5l1.5 1.5h7v8.5h-13z"],shield:["M8 1.8l5 2v4c0 3-2.2 5.2-5 6.4-2.8-1.2-5-3.4-5-6.4v-4z","M5.8 8l1.6 1.6 3-3"],archive:["M2 3h12v3H2z","M3 6v7.5h10V6","M6.5 8.5h3"],bell:["M4 11V7a4 4 0 018 0v4l1.2 1.5H2.8z","M6.6 14.2h2.8"],wallet:["M2 4.5h11.5v8.5H2z","M2 4.5l9-2.5v2.5","M10.5 8.8h1"],chevron:["M6 4l4 4-4 4"],down:["M4 6l4 4 4-4"],grip:["M5.1 4.5a.9.9 0 101.8 0 .9.9 0 10-1.8 0z","M9.1 4.5a.9.9 0 101.8 0 .9.9 0 10-1.8 0z","M5.1 8a.9.9 0 101.8 0 .9.9 0 10-1.8 0z","M9.1 8a.9.9 0 101.8 0 .9.9 0 10-1.8 0z","M5.1 11.5a.9.9 0 101.8 0 .9.9 0 10-1.8 0z","M9.1 11.5a.9.9 0 101.8 0 .9.9 0 10-1.8 0z"],more:["M3.2 8.6a.6.6 0 100-1.2.6.6 0 000 1.2z","M8 8.6a.6.6 0 100-1.2.6.6 0 000 1.2z","M12.8 8.6a.6.6 0 100-1.2.6.6 0 000 1.2z"],plus:["M8 3v10","M3 8h10"],refresh:["M13 8a5 5 0 11-1.5-3.5","M13 2.5v3h-3"],sidebar:["M2 2.5h12v11H2z","M6 2.5v11"],sliders:["M2.5 4.5h6.5","M12 4.5h1.5","M2.5 11.5h1.5","M7 11.5h6.5","M10.5 6a1.5 1.5 0 100-3 1.5 1.5 0 000 3z","M5.5 13a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"],send:["M8 13V3","M4 7l4-4 4 4"],clock:["M8 14a6 6 0 100-12 6 6 0 000 12z","M8 4.5V8l2.5 1.5"],flag:["M3.5 14V2.5","M3.5 3h8l-1.5 3 1.5 3h-8"],card:["M2 3.5h12v9H2z","M4.5 6.5h3","M4.5 9h6"],panel:["M2 2.5h12v11H2z","M2 6h12","M6 6v7.5"],users:["M6 7.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z","M1.8 13.5c.5-2.4 2.1-3.7 4.2-3.7s3.7 1.3 4.2 3.7","M10.5 2.8a2.3 2.3 0 010 4.4","M12 9.9c1.2.5 2 1.7 2.3 3.6"]};function j({name:a,size:n=14,tone:o}){return e("svg",{viewBox:"0 0 16 16",width:n,height:n,fill:"none",stroke:o||"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,style:{flex:"none"}},...(jt[a]||jt.dot).map((r,s)=>e("path",{key:s,d:r})))}function le({children:a,tone:n,title:o,onClick:r,attrs:s}){const i=typeof r=="function";return e(i?"button":"span",{...s,title:o,onClick:r,type:i?"button":void 0,className:"wb-chip",style:n?{"--t":n}:void 0},a)}function Ft({active:a,accent:n,onClick:o,children:r,title:s,attrs:i}){return e("button",{...i,type:"button",onClick:o,title:s,className:`wb-tab${a?" active":""}`,style:{"--c":n||f.accent}},r)}const lo=/^(?:[-*+]\s*)?(?:\*\*)?(已完成|进行中|下一步|阻塞|卡点|注意|风险|汇报)(?:\*\*)?\s*[：:]\s*(.*)$/;function co(a){const n=[];for(const o of a.split(/\r?\n/)){const r=o.trim();if(r==="")continue;const s=lo.exec(r);s!==null?n.push({label:s[1],text:s[2].trim()}):n.length>0?n[n.length-1].text=`${n[n.length-1].text} ${r}`.trim():n.push({label:"",text:r})}return n}const Wt={已完成:{tone:f.ok,icon:"check"},进行中:{tone:f.accent,icon:"progress"},下一步:{tone:f.accent,icon:"arrow"},阻塞:{tone:f.warn,icon:"alert"},卡点:{tone:f.warn,icon:"alert"},风险:{tone:f.warn,icon:"alert"},注意:{tone:f.muted,icon:"info"},汇报:{tone:f.accent,icon:"bell"}};function Qe({label:a}){const n=Wt[a]||{tone:f.muted,icon:"dot"};return e("span",{style:{display:"inline-flex",alignItems:"center",gap:3,flex:"none",fontSize:11,fontWeight:600,lineHeight:"18px",padding:"0 6px",borderRadius:5,color:n.tone,background:`color-mix(in srgb, ${n.tone} 13%, transparent)`}},e(j,{name:n.icon,size:11}),a||"交接")}function pe(a){return typeof a=="string"&&a!==""&&!/^(无|暂无|没有|—|-)([。；;，,（(：:\s]|$)/.test(a)}function Kt(a){const n=a.split(/[；;]\s*(?=\d+\s*[）)])/).map(o=>o.replace(/^\d+\s*[）)]\s*/,"").trim()).filter(Boolean);return{first:n[0]||a,more:Math.max(0,n.length-1)}}function Jt({ledger:a,onCleared:n}){const[o,r]=x(!1),[s,i]=x(!1),[l,d]=x(void 0);if(!a||a.budgetStop===null)return null;const c=async()=>{i(!1),r(!0),d(void 0);try{const b=await fetch(Za,{method:"POST",headers:{"content-type":"application/json"},body:"{}"});if(!b.ok)throw new Error(`HTTP ${b.status}`);await n()}catch(b){d(b instanceof Error?b.message:String(b))}finally{r(!1)}},m=a.budgetStop;return e("div",{style:{flex:"none"}},e("div",{"data-workbench-budget-stop":"",style:{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",marginBottom:8,borderRadius:8,border:`1px solid ${f.error}`,color:f.error,fontSize:13}},e("span",{style:{flex:1}},`余额不足（${m.code}，${new Date(m.at).toLocaleString()}）：跨项目通知已全部停止。处理好余额后再解除。`),l===void 0?null:e("span",{style:{fontSize:12}},`解除失败：${l}`),s?e("span",{style:{display:"flex",gap:6}},e(S,{primary:!0,onClick:()=>{c()}},"确认已处理余额，解除"),e(S,{onClick:()=>i(!1)},"取消")):e(S,{onClick:()=>i(!0),disabled:o},o?"解除中…":"解除停止")))}async function F(a,n){const o=await fetch(a,{headers:{accept:"application/json","content-type":"application/json"},cache:"no-store",...n}),r=await o.json().catch(()=>{});if(!o.ok)throw new Error(r&&r.error?r.error:`HTTP ${o.status}`);return r}function bo(){const[a,n]=x({result:void 0,latestReport:null,error:void 0,busy:!0}),o=ge(async r=>{n(s=>({...s,busy:!0,error:void 0}));try{const s=r?await F(tn,{method:"POST",body:"{}"}):await F(en);n({result:s.result,latestReport:r?s.file:s.latestReport,error:void 0,busy:!1})}catch(s){n(i=>({...i,error:s instanceof Error?s.message:String(s),busy:!1}))}},[]);return K(()=>{o(!1)},[o]),[a,o]}function qt({health:a}){const[n,o]=a,[r,s]=x(!1),{result:i,latestReport:l,error:d,busy:c}=n,m={ok:f.ok,warn:f.warn,fail:f.error},b={ok:"√",warn:"Δ",fail:"✗"};return e("div",{"data-workbench-health":""},e("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:8}},e("span",{style:{fontWeight:600,fontSize:14}},"体检"),i?e("span",{style:{fontSize:12,color:f.muted}},e("span",{style:{color:f.ok}},`√ ${i.counts.ok}`),"  ",e("span",{style:{color:f.warn}},`Δ ${i.counts.warn}`),"  ",e("span",{style:{color:f.error}},`✗ ${i.counts.fail}`),` · ${new Date(i.at).toLocaleString()}`):null,e("span",{style:{fontSize:12,color:f.faint}},l?`最近报告：${l}`:"还没有体检报告"),e("span",{style:{flex:1}}),d===void 0?null:e("span",{style:{fontSize:12,color:f.error}},`体检失败：${d}`),e(S,{onClick:()=>s(g=>!g),disabled:!i},r?"只看问题":"显示全部"),e(S,{onClick:()=>{o(!1)},disabled:c},c?"检查中…":"重新体检"),e(S,{onClick:()=>{o(!0)},disabled:c,title:"写入 health/<日期>.md，同一天的报告会被替换"},"生成报告")),i?e("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(320px, 1fr))",gap:"4px 16px"}},...i.sections.map(g=>{const h=r?g.items:g.items.filter(w=>w.level!=="ok"),u=g.items.some(w=>w.level==="fail")?"fail":g.items.some(w=>w.level==="warn")?"warn":"ok";return e("div",{key:g.key,"data-health-section":g.key,style:{fontSize:12,minWidth:0}},e("div",{style:{fontWeight:600,color:m[u]}},`${b[u]} ${g.title}`),...h.map((w,p)=>e("div",{key:p,style:{color:w.level==="ok"?f.muted:m[w.level],paddingLeft:14,wordBreak:"break-word"}},`${b[w.level]} ${w.text}`)))})):null)}function wo(a){return a.renderSlot("conversation.session",{view:"chat"})}function ho({sessionId:a,useSession:n,useSessions:o,useConversation:r,renderFactorySlot:s}){const i=n(u=>u),l=typeof r=="function"?r(u=>u):void 0,d=o(u=>u.byId[a]&&u.byId[a].blank);if(i===void 0)return null;const m=l!==void 0&&l.activeTargets&&l.activeTargets.size>0||!i.blank&&!i.awaitingFirstTurn||i.running?"active":i.promptAttempted?"engaging":"blank",b=m==="blank"&&i.openState==="loading"&&d!==!0,g=m==="blank"&&(i.openState==="open"||d===!0);return s("conversation.content",{variant:"embedded",phase:b?"settling":g?"hero":"active",hero:g},{slots:{views:wo}})}function uo({sessionId:a,sessionService:n,SessionProvider:o,renderSlot:r}){const[s,i]=x(void 0),[l,d]=x(void 0);return K(()=>{let c;try{c=n.retain(a,{source:Zn}),i(c),d(void 0)}catch(m){d(m instanceof Error?m.message:String(m))}return()=>{i(void 0),c!==void 0&&c.release()}},[a,n]),l!==void 0?e("div",{style:{padding:12,fontSize:12,color:f.error}},`打开会话失败：${l}`):s===void 0?e("div",{style:{padding:12,fontSize:12,color:f.muted}},"加载中…"):e(o,{session:s},r(Ge,{}))}function $e(a,n){const o=[],r=/(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\((https?:\/\/[^)\s]+)\))/g;let s=0,i,l=0;for(;(i=r.exec(a))!==null;){i.index>s&&o.push(a.slice(s,i.index));const d=`${n}-${l++}`;i[1]?o.push(e("code",{key:d,style:{fontFamily:"var(--dsw-font-mono, monospace)",fontSize:"0.92em",padding:"0 4px",borderRadius:4,background:f.layer}},i[1].slice(1,-1))):i[2]?o.push(e("strong",{key:d},i[2].slice(2,-2))):o.push(e("a",{key:d,href:i[4],target:"_blank",rel:"noopener noreferrer",style:{color:f.accent}},i[3].slice(1,i[3].indexOf("](")))),s=r.lastIndex}return s<a.length&&o.push(a.slice(s)),o}function ct(a){return a.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function De({text:a}){const n=a.replace(/^﻿/,"").split(/\r?\n/),o=[];let r=0;const s={border:`1px solid ${f.border}`,padding:"3px 8px",textAlign:"left",verticalAlign:"top"};for(;r<n.length;){const i=n[r],l=`b${r}`;if(/^\s*```/.test(i)){const b=[];for(r++;r<n.length&&!/^\s*```/.test(n[r]);)b.push(n[r++]);r++,o.push(e("pre",{key:l,style:{background:f.layer,borderRadius:6,padding:"8px 10px",overflow:"auto",fontSize:12,margin:"6px 0"}},b.join(`
`)));continue}const d=/^(#{1,6})\s+(.*)$/.exec(i);if(d){const b=d[1].length;o.push(e(`h${Math.min(b+1,6)}`,{key:l,style:{fontSize:[18,16,14,13,13,13][b-1],fontWeight:600,margin:"12px 0 6px",color:b<=2?f.accent:f.text}},$e(d[2],l))),r++;continue}if(/^\s*\|/.test(i)&&r+1<n.length&&/^\s*\|?\s*:?-{2,}/.test(n[r+1])){const b=ct(i);r+=2;const g=[];for(;r<n.length&&/^\s*\|/.test(n[r]);)g.push(ct(n[r++]));o.push(e("div",{key:l,style:{overflow:"auto",margin:"6px 0"}},e("table",{style:{borderCollapse:"collapse",fontSize:12}},e("thead",null,e("tr",null,...b.map((h,u)=>e("th",{key:u,style:{...s,background:f.layer}},$e(h,`${l}h${u}`))))),e("tbody",null,...g.map((h,u)=>e("tr",{key:u},...h.map((w,p)=>e("td",{key:p,style:s},$e(w,`${l}r${u}c${p}`)))))))));continue}if(/^(\s*)([-*+]|\d+\.)\s+(\[[ xX]\]\s+)?(.*)$/.exec(i)){const b=[];for(;r<n.length;){const g=/^(\s*)([-*+]|\d+\.)\s+(\[[ xX]\]\s+)?(.*)$/.exec(n[r]);if(!g)break;const h=g[3]===void 0?"":/\[[xX]\]/.test(g[3])?"☑ ":"☐ ";b.push(e("li",{key:r,style:{marginLeft:Math.min(g[1].length,8)*6,listStyle:h?"none":void 0}},h,$e(g[4],`${l}i${r}`))),r++}o.push(e("ul",{key:l,style:{margin:"4px 0",paddingLeft:20}},...b));continue}if(/^\s*>/.test(i)){const b=[];for(;r<n.length&&/^\s*>/.test(n[r]);)b.push(n[r++].replace(/^\s*>\s?/,""));o.push(e("blockquote",{key:l,style:{margin:"6px 0",padding:"2px 10px",borderLeft:`3px solid ${f.border}`,color:f.muted}},$e(b.join(" "),l)));continue}if(i.trim()===""){r++;continue}const m=[];for(;r<n.length&&n[r].trim()!==""&&!/^(#{1,6}\s|\s*```|\s*\||\s*>|\s*([-*+]|\d+\.)\s)/.test(n[r]);)m.push(n[r++]);m.length===0&&m.push(n[r++]),o.push(e("p",{key:l,style:{margin:"4px 0"}},$e(m.join(" "),l)))}return e("div",{style:{fontSize:13,lineHeight:1.6,color:f.text,wordBreak:"break-word"}},...o)}const bt=["#6aa8ff","#2dd4bf","#c084fc","#a78bfa","#34d399","#f59e0b","#facc15","#818cf8","#22d3ee"];function ie(a,n){return a.color||bt[(typeof a.accentIndex=="number"?a.accentIndex:n)%bt.length]}function Ae(a,n){return`color-mix(in srgb, ${a} ${n}%, ${f.base})`}function ui({code:a,accent:n}){return a===null?null:e("span",{style:{fontSize:11,fontWeight:600,padding:"0 6px",borderRadius:4,color:n,border:`1px solid ${n}`,background:Ae(n,10),flex:"none"}},a)}function ce({title:a,accent:n,actions:o,children:r,grow:s,dataKey:i}){return e("div",{"data-workbench-panel":i||"",style:{display:"flex",flexDirection:"column",minWidth:0,minHeight:0,flex:s?1:"none",overflow:"hidden",borderColor:`color-mix(in srgb, ${n} 28%, var(--wb-line))`},className:"wb-glass"},e("div",{style:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:8,rowGap:4,padding:`${t(.55)} ${t(.9)}`,minHeight:t(2.6),borderBottom:"1px solid var(--wb-line)",background:`linear-gradient(90deg, color-mix(in srgb, ${n} 10%, transparent), transparent)`,fontSize:t(.9)}},e("span",{style:{fontWeight:600,whiteSpace:"nowrap"}},a),e("span",{style:{flex:1}}),o),e("div",{style:{flex:1,minHeight:0,display:"flex",flexDirection:"column"}},r))}function Ze({options:a,value:n,onChange:o}){return e("span",{style:{display:"inline-flex",flex:"none",border:`1px solid ${f.border}`,borderRadius:t(.55),overflow:"hidden",background:"rgba(5, 9, 19, 0.35)"}},...a.map(r=>e("button",{key:r.value,type:"button",onClick:()=>o(r.value),style:{font:"inherit",fontSize:t(.8),padding:`${t(.18)} ${t(.6)}`,border:"none",cursor:"pointer",whiteSpace:"nowrap",background:r.value===n?"rgba(91, 157, 255, 0.22)":"transparent",color:r.value===n?f.text:f.muted,fontWeight:r.value===n?600:400}},r.label)))}function we(a,...n){const o=(a.handoffFields||[]).find(r=>n.includes(r.label));return o===void 0?void 0:o.text}const mo=/^[a-z0-9][a-z0-9-]{0,63}$/,ve={font:"inherit",fontSize:13,padding:"3px 8px",borderRadius:6,boxSizing:"border-box",border:`1px solid ${f.border}`,background:f.base,color:f.text,minWidth:0};function po(a){return/^[\x20-\x7e]*$/.test(a)?a.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,64).replace(/-+$/,""):""}function Yt(a){const n=a.map(r=>/^S(\d+)$/.exec(r.code||"")).filter(Boolean).map(r=>Number(r[1])),o=(n.length===0?0:Math.max(...n))+1;return`S${String(o).padStart(2,"0")}`}function Gt(a){const n={};return a.name.trim()===""&&(n.name="名称不能为空"),a.id===""?n.id="id 不能为空":mo.test(a.id)?a.id==="hub"&&(n.id="hub 是全局会话保留的 id"):n.id="id 只能用小写字母、数字、连字符，且以字母或数字开头（最长 64）",n}function be({label:a,hint:n,error:o,children:r,row:s}){return e("div",{"data-workbench-row":s,style:{display:"grid",gridTemplateColumns:"84px minmax(0, 1fr)",gap:"2px 10px",alignItems:"baseline",fontSize:12}},e("span",{style:{color:f.muted}},a),e("div",{style:{display:"flex",flexDirection:"column",gap:2,minWidth:0}},r,o?e("span",{style:{color:f.error}},o):n?e("span",{style:{color:f.faint}},n):null))}function fo({value:a,onChange:n}){const o=(r,s,i,l)=>e("button",{key:r,type:"button",title:i,onClick:()=>n(r==="auto"?void 0:r),style:{width:r==="auto"?"auto":22,height:22,padding:r==="auto"?"0 8px":0,borderRadius:6,cursor:"pointer",font:"inherit",fontSize:12,color:f.text,background:s,border:`2px solid ${l?f.text:f.border}`}},r==="auto"?"自动":null);return e("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}},o("auto","transparent","不写 color，按项目位置取默认色",a===void 0),...bt.map(r=>o(r,r,r,a===r)))}function Vt({projects:a,onCancel:n,onCreated:o}){const[r,s]=x({name:"",id:"",code:"",summary:"",color:void 0}),[i,l]=x(!1),[d,c]=x(!1),[m,b]=x(!1),[g,h]=x(void 0),u=$=>s(I=>({...I,...$})),w=Gt(r),p={name:d?w.name:void 0,id:d||r.id!==""?w.id:void 0},v="小写字母、数字、连字符，创建后不能改",y=async()=>{if(c(!0),Object.keys(w).length>0||m)return;b(!0),h(void 0);const $={id:r.id,name:r.name.trim()};r.code.trim()!==""&&($.code=r.code.trim()),r.summary.trim()!==""&&($.summary=r.summary.trim()),r.color!==void 0&&($.color=r.color);let I;try{const k=await F(an,{method:"POST",body:JSON.stringify($)});I=k&&k.project&&k.project.id?k.project.id:r.id}catch(k){h(k instanceof Error?k.message:String(k)),b(!1);return}await o(I)};return e("form",{"data-workbench-new-project":"",onSubmit:$=>{$.preventDefault(),y()},style:{marginBottom:12}},e(ce,{dataKey:"new-project",accent:r.color||f.accent,title:"新建项目",actions:e("span",{style:{display:"flex",gap:6,alignItems:"center"}},e(S,{primary:!0,disabled:m,onClick:()=>{y()},attrs:{"data-workbench-new-submit":""}},m?"创建中…":"创建"),e(S,{onClick:n,disabled:m},"取消"))},e("div",{style:{padding:"10px 14px",display:"flex",flexDirection:"column",gap:8}},e(be,{label:"名称 *",error:p.name,row:"new-name"},e("input",{value:r.name,placeholder:"例如 朗辰 OA",style:ve,onChange:$=>{const I=$.target.value;u(i?{name:I}:{name:I,id:po(I)})}})),e(be,{label:"id *",hint:v,error:p.id,row:"new-id"},e("input",{value:r.id,placeholder:"例如 lc-oa",style:{...ve,fontFamily:"var(--dsw-font-mono, monospace)"},onChange:$=>{l(!0),u({id:$.target.value.trim()})}})),e(be,{label:"编号",hint:"可选，首页磁贴上的角标",row:"new-code"},e("input",{value:r.code,placeholder:Yt(a),style:{...ve,maxWidth:120},onChange:$=>u({code:$.target.value})})),e(be,{label:"职责",hint:"可选，一行说明",row:"new-summary"},e("input",{value:r.summary,placeholder:"这个项目负责什么",style:ve,onChange:$=>u({summary:$.target.value})})),e(be,{label:"协作",hint:""},e("span",{style:{fontSize:12,color:f.muted}},'新项目默认不和其他项目协作，也不知道其他项目；需要时在全局会话里说"让 A 和 B 协作"，由全局会话添加。')),e(be,{label:"颜色",row:"new-color"},e(fo,{value:r.color,onChange:$=>u({color:$})})),e("div",{style:{fontSize:12,color:f.faint}},`会在 projects/${r.id||"<id>"}/ 下生成项目信息.md（§0–§七 模板）、定位卡.md、_索引.md、工作台面板.json、归档/、旧版存档/、.dsh/skills/ 和各自宪法 AGENTS.md`),g===void 0?null:e("div",{style:{fontSize:12,color:f.error}},`创建失败：${g}`))))}function _e(a){const n=o=>o/1e4>=10?Math.round(o/1e4):Math.round(o/1e3)/10;return`${n(a.low)}–${n(a.high)} 万`}function Xt({projects:a,onCancel:n,onDone:o}){const[r,s]=x("folder"),[i,l]=x(void 0),[d,c]=x(void 0),[m,b]=x(""),[g,h]=x("source"),[u,w]=x(void 0),[p,v]=x([]),[y,$]=x(!1),[I,k]=x({name:"",id:"",code:"",dir:""}),[C,z]=x(void 0),[N,T]=x(!1),[A,W]=x(void 0),R=L=>W(L instanceof Error?L.message:String(L)),M=async L=>{W(void 0);try{c(await F(`${mn}?path=${encodeURIComponent(L)}`))}catch(J){R(J)}};K(()=>{let L=!0;return F(un).then(J=>{if(!L)return;l(J);const q=J.roots.find(ae=>ae.exists);q&&M(q.path)},J=>{L&&R(J)}),()=>{L=!1}},[]);const D=async L=>{if(!N){T(!0),W(void 0);try{const J=await F(pn,{method:"POST",body:JSON.stringify(L)});w({...J,request:L}),k({name:J.suggested.name,id:J.suggested.id,code:"",dir:J.suggested.dir}),h("review")}catch(J){R(J)}finally{T(!1)}}},B=async()=>{if(!(N||!u)){T(!0),W(void 0);try{const L={...u.request,id:I.id.trim(),name:I.name.trim(),dir:I.dir.trim()||I.id.trim()};I.code.trim()!==""&&(L.code=I.code.trim()),p.length>0&&!y&&(L.bringIgnored=p),y&&(L.reference=!0),u.attach&&(L.id=u.attach.id||I.id.trim(),L.name=u.attach.name||I.name.trim()),z(await F(fn,{method:"POST",body:JSON.stringify(L)})),h("done")}catch(L){R(L)}finally{T(!1)}}},U=async L=>{if(!(N||!C)){T(!0),W(void 0);try{await F(Ot,{method:"POST",body:JSON.stringify({id:C.project.id,depth:L})}),await o(C.project.id)}catch(J){R(J),T(!1)}}},E=L=>e("div",{style:{fontSize:12,color:f.muted,lineHeight:1.6}},L),_=(L,J)=>e(be,{label:L},e("span",{style:{fontSize:12,color:f.text,wordBreak:"break-all"}},J)),O=(L,J)=>e("span",{style:{fontSize:11,padding:"0 6px",borderRadius:4,border:`1px solid ${J||f.border}`,color:J||f.muted,whiteSpace:"nowrap"}},L);let H,G;if(g==="source"){const L=d?d.path:void 0,J=i&&L!==void 0&&i.roots.some(q=>q.path===L);H=[e(be,{key:"mode",label:"来源",row:"import-mode"},e(Ze,{options:[{value:"folder",label:"本地文件夹"},{value:"git",label:"git 地址"}],value:r,onChange:s})),r==="git"?e(be,{key:"url",row:"import-url",label:"git 地址",hint:"插件在容器里克隆；私有仓库需要先配好凭据，否则请在电脑上 clone 到导入区再选文件夹"},e("input",{value:m,placeholder:"https://… 或 git@主机:路径",style:{...ve,fontFamily:"var(--dsw-font-mono, monospace)"},onChange:q=>b(q.target.value),"data-workbench-import-url":""})):e("div",{key:"browser",style:{display:"flex",flexDirection:"column",gap:6}},e("div",{"data-workbench-import-roots":"",style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}},...(i?i.roots:[]).map(q=>e(S,{key:q.path,disabled:!q.exists,onClick:()=>{M(q.path)},title:q.exists?q.path:"这个位置不存在"},q.label))),L===void 0?E(i&&!i.roots.some(q=>q.exists)?"没有可浏览的位置":"读取中…"):e("div",{style:{display:"flex",gap:6,alignItems:"center",fontSize:12,color:f.muted,minWidth:0}},d.parent?e(S,{onClick:()=>{M(d.parent)}},"上一级"):null,e("code",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},L),J?null:e(S,{primary:!0,disabled:N,onClick:()=>{D({path:L})},attrs:{"data-workbench-import-here":""}},"选这个文件夹")),i&&i.anyPath&&We?e("div",{style:{display:"flex",gap:6,alignItems:"center"}},e(S,{disabled:N,attrs:{"data-workbench-import-picker":""},onClick:()=>{(async()=>{try{const q=await We();q&&await D({path:q})}catch(q){R(q)}})()}},"用系统选择框选文件夹…"),E("桌面版可以直接选电脑上任意位置的文件夹")):null,d&&d.entries.length===0?E("（这里没有子文件夹）"):null,d?e("div",{"data-workbench-import-list":"",style:{display:"flex",flexDirection:"column",border:`1px solid ${f.border}`,borderRadius:6,maxHeight:260,overflow:"auto"}},...d.entries.map(q=>e("div",{key:q.path,style:{display:"flex",gap:8,alignItems:"center",padding:"4px 8px",borderBottom:`1px solid ${f.border}`,fontSize:12}},e("button",{type:"button",onClick:()=>{M(q.path)},title:"打开",style:{flex:1,minWidth:0,textAlign:"left",background:"none",border:"none",color:f.text,cursor:"pointer",font:"inherit",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},`📁 ${q.name}`),q.git?O("git"):null,q.workbench?O("已有工作台记忆",f.accent):null,e(S,{disabled:N,onClick:()=>{D({path:q.path})},attrs:{"data-workbench-import-pick":q.name}},"选择")))):null,E(i&&i.anyPath?"老项目原地不动，插件会把它复制（git 仓库是克隆）到 projects/ 下作为新项目。上面可以浏览主目录和各个磁盘。":`老项目原地不动，插件会把它复制（git 克隆）到 projects/ 下作为新项目。Docker 版只能看到上面这几个位置：先把老项目放进导入区${i&&i.importDir?`（容器里是 ${i.importDir}，电脑上是工作台目录下的 _导入 文件夹）`:""}再来选。`))],G=[r==="git"?e(S,{key:"go",primary:!0,disabled:N||m.trim()==="",onClick:()=>{D({url:m.trim()})}},N?"检查中…":"下一步"):null,e(S,{key:"cancel",onClick:n,disabled:N},"取消")]}else if(g==="review"&&u){const L=u.repo,J=u.attach,q=!!u.unsupported||!!(J&&J.conflict),ae=J?{}:Gt({name:I.name,id:I.id});H=[_("来源",u.source.type==="git"?u.source.url:u.source.path),_("类型",(u.attach&&u.attach.kind?u.attach.kind:u.kind)==="data"?`数据型${u.kind==="software"?"（项目记忆里记的；来源是 git 仓库，数据不在里面）":"（普通文件夹）"}`:"软件型（git 仓库）"),u.unsupported?e("div",{key:"u",style:{fontSize:12,color:f.warn||f.error}},u.unsupported):null,J?e("div",{key:"a",style:{fontSize:12,color:J.conflict?f.error:f.accent,lineHeight:1.6}},J.conflict?`发现已有工作台记忆（${J.name||J.id}），但${J.conflict}。`:`发现已有工作台记忆：${J.code?`${J.code} · `:""}${J.name||""}（id ${J.id}）。将直接接上${u.kind==="data"?"（整个文件夹原样复制，复制完对照数据清单核对）":""}，不扫描、不唤醒项目经理，不花 token。`):null,L?_("仓库",`分支 ${L.branch||"（游离）"} · 提交 ${L.commits} 次 · 最近 ${L.date?L.date.slice(0,10):"?"} ${L.subject||""}`):null,L?_("远程",L.origin||"（无远程，导入后只能本地提交）"):null,L&&L.dirty>0?e("div",{key:"d",style:{fontSize:12,color:f.warn||f.error}},`老仓库有 ${L.dirty} 个未提交的改动，克隆不会带过来。需要的话先在老仓库提交，再回来导入；也可以仍然继续。`):null,u.ignoredBig&&u.ignoredBig.length>0?e("div",{key:"b","data-workbench-import-ignored":"",style:{fontSize:12,color:f.muted,lineHeight:1.6,display:"flex",flexDirection:"column",gap:2}},`老仓库里有 ${u.ignoredBig.length} 个被 .gitignore 排除的大文件，克隆不会带过来。勾选的会按原路径复制过来（仍不进 git），记进数据清单，换电脑时用 U 盘拷：`,...u.ignoredBig.slice(0,20).map(V=>e("label",{key:V.path,style:{display:"flex",gap:6,alignItems:"center",color:f.text}},e("input",{type:"checkbox",checked:p.includes(V.path),onChange:ee=>v(de=>ee.target.checked?[...de,V.path]:de.filter(he=>he!==V.path))}),e("code",{style:{wordBreak:"break-all"}},V.path),e("span",{style:{color:f.muted}},V.label)))):null,u.data?e("div",{key:"data","data-workbench-import-data":"",style:{display:"flex",flexDirection:"column",gap:4}},_("规模",`${u.data.files} 个文件 · ${u.data.size}${u.data.junkDirs?` · 跳过缓存目录 ${u.data.junkDirs} 个`:""} · 磁盘剩余 ${u.data.free}`),_("分类",e("span",{style:{display:"flex",flexDirection:"column",gap:2}},...u.data.categories.map(V=>e("span",{key:V.key},`${V.label}：${V.files} 个，${V.size}`,e("span",{style:{color:f.faint}},`（如 ${V.examples.join("、")}）`))))),_("最大的文件",u.data.largest.slice(0,5).map(V=>`${V.path}（${V.size}）`).join("；"))):null,q||J?null:e(be,{key:"name",row:"import-name",label:"名称 *",error:ae.name},e("input",{value:I.name,style:ve,onChange:V=>k(ee=>({...ee,name:V.target.value}))})),q||J?null:e(be,{key:"id",row:"import-id",label:"id *",hint:"小写字母、数字、连字符，导入后不能改",error:ae.id},e("input",{value:I.id,style:{...ve,fontFamily:"var(--dsw-font-mono, monospace)"},onChange:V=>{const ee=V.target.value.trim();k(de=>({...de,id:ee,dir:de.dir===de.id?ee:de.dir}))}})),q||J?null:e(be,{key:"code",row:"import-code",label:"编号",hint:"可选"},e("input",{value:I.code,placeholder:Yt(a),style:{...ve,maxWidth:120},onChange:V=>k(ee=>({...ee,code:V.target.value}))})),q?null:e(be,{key:"dir",row:"import-dir",label:"目录名",hint:`放在 projects/${I.dir||"<目录>"}/`},e("input",{value:I.dir,style:{...ve,maxWidth:260},onChange:V=>k(ee=>({...ee,dir:V.target.value.trim()}))})),q||J||u.source.type!=="folder"?null:e("label",{key:"ref","data-workbench-row":"import-reference",style:{display:"flex",gap:6,alignItems:"flex-start",fontSize:12,color:f.text,lineHeight:1.6}},e("input",{type:"checkbox",checked:y,onChange:V=>$(V.target.checked),"data-workbench-import-reference":""}),e("span",null,"只建索引，不复制（资料型）：老文件夹留在原处，项目里只有 .workbench/，项目经理只读参考；以后可以在“数据”页签重新比对、更新索引")),q||J||y?null:E(u.kind==="data"?"数据型导入分两步。现在：建好项目、写分类清单和默认复制计划（数据放进 data/，压缩包和备份不带），不复制文件、不花 token。然后到项目页“数据”页签确认计划（可以先让项目经理看一遍），插件再复制、写数据清单、初始化 git。":"导入只做机械操作、不花 token：克隆、生成 .workbench/ 骨架、统计出“项目概况”。下一步再决定要不要让项目经理入职（会花 token）。")],G=[q?null:e(S,{key:"go",primary:!0,disabled:N||Object.keys(ae).length>0,onClick:()=>{B()},attrs:{"data-workbench-import-start":""}},N?"导入中…":J?"接上":"导入"),e(S,{key:"back",onClick:()=>{h("source"),W(void 0)},disabled:N},"返回"),e(S,{key:"cancel",onClick:n,disabled:N},"取消")]}else if(g==="done"&&C){const L=C.overview;H=C.mode==="reference"?[E(`已建资料型项目「${C.project.name}」，放在 ${C.project.dir}；老文件夹没有复制，也没有改动（${C.overview.files} 个文件，${C.overview.size}）。概况在 ${C.overview.file}。`),e("div",{key:"est",style:{fontSize:12,color:f.text,lineHeight:1.7}},"让项目经理入职：读概况、按需打开老文件夹里的关键文件（只读），写项目信息、定位卡、来源索引和岗位建议。",e("br"),`浅扫：约 ${_e(C.estimate.shallow)} tokens；完整：约 ${_e(C.estimate.full)} tokens。`)]:C.mode==="data"||C.mode==="data-attach"?[E(C.mode==="data"?`项目「${C.project.name}」已建好，放在 ${C.project.dir}，还没复制文件。到项目页“数据”页签确认复制计划后再复制。`:`已接上「${C.project.name}」，正在把整个文件夹原样复制到 ${C.project.dir}；进度和数据核对在项目页“数据”页签。`)]:C.mode==="attach"?[E(`已接上「${C.project.name}」，放在 ${C.project.dir}。项目记忆、岗位、待办都是仓库里带过来的；岗位第一次被派活时会自动新建子会话。`),C.data&&C.data.missing>0?e("div",{key:"miss",style:{fontSize:12,color:f.warn,lineHeight:1.6}},`数据清单里有 ${C.data.missing} 个文件（${C.data.missingSize}）这台电脑上还没有：用 U 盘把它们拷进项目的 data/，再到“数据”页签点“核对数据”。`):null]:[E(`已导入「${C.project.name}」，放在 ${C.project.dir}；老项目没有动。${C.keptRules?"项目原有的 AGENTS.md 保留了。":""}`),_("项目概况",`${L.files} 个文件 · 约 ${L.lines} 行 · ${L.size} · 提交 ${L.commits} 次${L.languages.length?` · ${L.languages.join("、")}`:""} · TODO ${L.todos} 处`),_("概况文件",L.file),e("div",{key:"est",style:{fontSize:12,color:f.text,lineHeight:1.7}},"让项目经理入职：读概况和关键文件，写项目信息、定位卡、来源索引和岗位建议（只写 .workbench/，不改代码）。",e("br"),`浅扫：约 ${_e(C.estimate.shallow)} tokens；完整（另写专题文档）：约 ${_e(C.estimate.full)} tokens。`,e("br"),e("span",{style:{color:f.muted}},"粗估的输入量，大部分能命中缓存；实际以账单为准。"))],G=C.mode==="attach"||C.mode==="data"||C.mode==="data-attach"?[e(S,{key:"enter",primary:!0,onClick:()=>{o(C.project.id)},attrs:{"data-workbench-import-enter":""}},"进入项目")]:[e(S,{key:"shallow",primary:!0,disabled:N,onClick:()=>{U("shallow")},attrs:{"data-workbench-onboard":"shallow"}},"浅扫入职"),e(S,{key:"full",disabled:N,onClick:()=>{U("full")},attrs:{"data-workbench-onboard":"full"}},"完整入职"),e(S,{key:"later",disabled:N,onClick:()=>{o(C.project.id)},attrs:{"data-workbench-onboard":"later"}},"先不入职，进入项目")]}return e("div",{"data-workbench-import":g,style:{marginBottom:12}},e(ce,{dataKey:"import-project",accent:f.accent,title:g==="done"?"导入完成":"导入现有项目",actions:e("span",{style:{display:"flex",gap:6,alignItems:"center"}},...G||[])},e("div",{style:{padding:"10px 14px",display:"flex",flexDirection:"column",gap:8}},...H||[],A===void 0?null:e("div",{style:{fontSize:12,color:f.error,whiteSpace:"pre-wrap"}},A))))}function go({project:a,suggestions:n,sessionId:o,onChanged:r}){const[s,i]=x(()=>n.map(u=>({...u,on:!0,from:u.name}))),[l,d]=x(!1),[c,m]=x(void 0),b=n.map(u=>u.name).join("|");K(()=>{i(n.map(u=>({...u,on:!0,from:u.name})))},[b]);const g=async()=>{const u=s.filter(w=>w.on).map(w=>({name:w.name.trim(),duty:w.duty.trim(),from:w.from}));if(!(u.length===0||l)){d(!0),m(void 0);try{const w=await F(hn,{method:"POST",body:JSON.stringify({id:a.id,roles:u,sessionId:o})}),p=w.roles.map(v=>v.name).join("、");m(w.wakeError?{tone:"err",text:`已添加 ${p}，但没能唤醒项目经理：${w.wakeError}`}:{tone:"ok",text:`已添加 ${p}，项目经理正在细化它们的职责`}),r()}catch(w){m({tone:"err",text:`采纳失败：${w instanceof Error?w.message:String(w)}`})}finally{d(!1)}}},h=(u,w)=>i(p=>p.map((v,y)=>y===u?{...v,...w}:v));return e("div",{className:"wb-role-suggest","data-workbench-role-suggest":String(n.length)},e("div",{className:"wb-roles-lbl"},e(j,{name:"users",size:t(.85)}),`项目经理建议的岗位（${n.length}）· 勾选后可改名称和职责，再采纳`),...s.map((u,w)=>e("div",{key:w,className:"wb-roles-form"},e("input",{type:"checkbox",checked:u.on,"aria-label":`采纳 ${u.name}`,onChange:p=>h(w,{on:p.target.checked})}),e("input",{value:u.name,maxLength:12,className:"wb-roles-in name","aria-label":"岗位名称",onChange:p=>h(w,{name:p.target.value})}),e("input",{value:u.duty,maxLength:300,className:"wb-roles-in duty","aria-label":"大致职责",onChange:p=>h(w,{duty:p.target.value})}))),e("div",{className:"wb-roles-form"},e(S,{primary:!0,disabled:l||!s.some(u=>u.on),onClick:()=>{g()},attrs:{"data-workbench-role-adopt":""}},l?"采纳中…":`采纳选中的 ${s.filter(u=>u.on).length} 个`),e("span",{className:"wb-roles-msg"},"采纳后项目经理会一次性细化全部新岗位；不想要的取消勾选即可（建议留在 岗位建议.md 里）。")),c===void 0?null:e("div",{className:`wb-roles-msg ${c.tone}`},c.text))}function vo({onClick:a}){const[n,o]=x(void 0);if(K(()=>{let s=!0;const i=async()=>{try{const d=await F(dn);s&&o(d)}catch(d){s&&o({ok:!1,error:d instanceof Error?d.message:String(d)})}};i();const l=setInterval(()=>{i()},Vn);return()=>{s=!1,clearInterval(l)}},[]),n===void 0)return null;const r=n.currency==="CNY"?"¥":n.currency==="USD"?"$":"";return e(le,{attrs:{"data-workbench-balance":n.ok?"ok":"error"},onClick:a,tone:n.ok&&n.available!==!1?f.ok:f.warn,title:n.ok?`DeepSeek 余额 · 赠送 ${n.granted} · 充值 ${n.toppedUp} · ${new Date(n.at).toLocaleTimeString()}（点开看费用与用量）`:n.error},e(j,{name:"wallet",size:12}),n.ok?`${r}${Number(n.total).toFixed(2)}${n.available===!1?"（不可用）":""}`:"余额读取失败")}function yo(){const[a,n]=x({backups:void 0,error:void 0}),o=ge(async()=>{try{const r=await F(cn);n({backups:r.backups,error:void 0})}catch(r){n(s=>({...s,error:r instanceof Error?r.message:String(r)}))}},[]);return K(()=>{o()},[o]),[a,o]}function ko({health:a,onClick:n}){const[o]=a,r=o.result;if(r===void 0)return e(le,{attrs:{"data-workbench-health-chip":"pending"},onClick:n,title:"体检"},e(j,{name:"shield",size:12}),o.busy?"体检中…":"体检");const{ok:s,warn:i,fail:l}=r.counts,d=l>0?f.error:i>0?f.warn:f.ok;return e(le,{attrs:{"data-workbench-health-chip":l>0?"fail":i>0?"warn":"ok"},tone:d,onClick:n,title:`体检 · √ ${s}  Δ ${i}  ✗ ${l} · ${new Date(r.at).toLocaleString()}（点开看详情）`},e(j,{name:"shield",size:12}),l>0?`体检 ✗${l}`:i>0?`体检 Δ${i}`:`体检 √${s}`)}function $o({ledger:a}){if(!a)return null;const n=a.todayCount>=a.dailyLimit;return e(le,{attrs:{"data-workbench-notice-chip":""},tone:n?f.warn:void 0,title:`今日跨项目通知 ${a.todayCount}/${a.dailyLimit} 条${n?"（已达上限）":""}`},e(j,{name:"bell",size:12}),`${a.todayCount}/${a.dailyLimit}`)}function xo({backups:a,onClick:n}){const[o]=a,r=o.backups&&o.backups[0];return e(le,{attrs:{"data-workbench-backup-chip":""},onClick:n,tone:o.backups!==void 0&&r===void 0?f.warn:void 0,title:r?`最近备份 ${r.name} · ${r.files} 个文件（点开备份）`:"还没有备份（点开备份）"},e(j,{name:"archive",size:12}),o.backups===void 0?"备份":r?Ee(new Date(r.createdAt).getTime()):"未备份")}function Qt({data:a,health:n,backups:o,onOpen:r}){return e("span",{className:"wb-chips"},e(vo,{onClick:()=>r("cost")}),e(ko,{health:n,onClick:()=>r("health")}),e($o,{ledger:a?a.ledger:void 0}),e(xo,{backups:o,onClick:()=>r("backup")}))}async function je(a){const n=await fetch(Qa,{method:"POST",headers:{accept:"application/json","content-type":"application/json"},cache:"no-store",body:JSON.stringify(a)}),o=await n.json().catch(()=>{});if(n.status===409&&o&&o.needConfirm)return o;if(!n.ok)throw new Error(o&&o.error?o.error:`HTTP ${n.status}`);return window.dispatchEvent(new Event(ke)),o}function No(a,n,o){K(()=>{if(!a)return;const r=i=>{o.current!==null&&!o.current.contains(i.target)&&n()},s=i=>{i.key==="Escape"&&n()};return document.addEventListener("pointerdown",r,!0),document.addEventListener("keydown",s),()=>{document.removeEventListener("pointerdown",r,!0),document.removeEventListener("keydown",s)}},[a])}function wt(a){return`${a.code?`${a.code} `:""}${a.name}`}function Pe(a){return a instanceof Error?a.message:String(a)}const Fe=(()=>{let a=null;const n=new Set;return{get:()=>a,subscribe:o=>(n.add(o),()=>{n.delete(o)}),set:o=>{a=o;for(const r of n)r()}}})();function Zt({project:a,label:n="管理"}){const o=r=>r.stopPropagation();return e("button",{type:"button",className:"wb-card-manage",title:"管理项目：调整顺序、打开或关闭",onClick:r=>{o(r),Fe.set({focus:a?a.id:void 0})},onKeyDown:o,"data-workbench-card-manage":a?a.id:""},n)}function ea({project:a,running:n}){const[o,r]=x({busy:!1,warnings:void 0,error:void 0}),s=d=>d.stopPropagation(),i=async d=>{r({...o,busy:!0,error:void 0});try{const c=await je({action:"close",id:a.id,confirm:d});c&&c.needConfirm?r({busy:!1,warnings:c.warnings,error:void 0}):r({busy:!1,warnings:void 0,error:void 0})}catch(c){r({busy:!1,warnings:void 0,error:Pe(c)})}},l=()=>r({busy:!1,warnings:void 0,error:void 0});return e(Z.Fragment,null,e("button",{type:"button",role:"switch","aria-checked":!0,className:"wb-switch sm on wb-card-switch",disabled:n||o.busy,title:n?"有会话正在运行，等它结束再关闭":"打开中：点一下关闭项目（收进首页“已关闭”，全局会话看不到它；文件和会话都保留）",onClick:d=>{s(d),i(!1)},onKeyDown:s,"data-workbench-card-switch":a.id},e("i",{"aria-hidden":!0})),o.warnings||o.error!==void 0?e("div",{className:"wb-card-confirm",onClick:s,onKeyDown:s,"data-workbench-card-confirm":a.id},o.warnings?e("b",null,`关闭 ${wt(a)}？`):null,...(o.warnings||[]).map((d,c)=>e("div",{key:c,className:"w"},d.replace(/^[^：]*：/,""))),o.warnings?e("div",{className:"note"},"关闭后全局会话看不到它，也不能派任务；文件和会话都保留，随时可以在“已关闭”或“管理项目”里打开。"):null,o.error===void 0?null:e("div",{style:{color:f.error}},o.error),e("div",{className:"row"},o.warnings?e(S,{onClick:()=>{i(!0)},disabled:o.busy,attrs:{"data-workbench-card-close-confirm":""}},o.busy?"关闭中…":"仍然关闭"):null,e(S,{onClick:l,disabled:o.busy},o.warnings?"取消":"知道了"))):null)}function et(a,n){const o=a.currentTarget.getBoundingClientRect();return n?a.clientY>o.top+o.height/2:a.clientX>o.left+o.width/2}function ta(a,n,o,r){const s=a.filter(l=>l!==n),i=s.indexOf(o);return i===-1?a:(s.splice(r?i+1:i,0,n),s)}function aa({id:a,onStart:n,onEnd:o,card:r,title:s="按住拖动，调整项目顺序"}){return e("span",{className:"wb-card-grip",draggable:!0,title:s,"aria-label":"拖动排序","data-workbench-card-grip":a,onClick:i=>i.stopPropagation(),onDragStart:i=>{i.stopPropagation(),i.dataTransfer.effectAllowed="move",i.dataTransfer.setData("text/plain",a);const l=r?i.currentTarget.closest(r):null;l&&i.dataTransfer.setDragImage(l,18,18),setTimeout(()=>n(a),0)},onDragEnd:o},e(j,{name:"grip",size:"0.85em"}))}function So(a){const[n,o]=x({id:void 0,over:void 0,after:!1}),[r,s]=x(void 0),[i,l]=x(void 0),d=a.map(w=>w.id),c=d.join(`
`),m=i!==void 0&&i.length===d.length&&i.every(w=>d.includes(w));K(()=>{i!==void 0&&(!m||i.join(`
`)===c)&&l(void 0)},[c,i]);const b=()=>m?i.map(w=>d.indexOf(w)):d.map((w,p)=>p),g=m?i:d,h=()=>o({id:void 0,over:void 0,after:!1});return{forCard:w=>({grip:e(aa,{id:w.id,card:"[data-workbench-project]",onStart:p=>o({id:p,over:void 0,after:!1}),onEnd:h}),className:n.id===void 0?"":n.id===w.id?" dragging":n.over===w.id?n.after?" drop-after":" drop-before":"",props:{onDragOver:p=>{if(n.id===void 0)return;p.preventDefault(),p.dataTransfer.dropEffect="move";const v=et(p,!1);(n.over!==w.id||n.after!==v)&&o(y=>({...y,over:w.id,after:v}))},onDrop:p=>{if(n.id===void 0)return;p.preventDefault();const v=ta(g,n.id,w.id,et(p,!1));h(),v.join(`
`)!==g.join(`
`)&&(s(void 0),l(v),je({action:"order",ids:v}).catch(y=>{l(void 0),s(Pe(y))}))}}}),error:r,arrange:b}}function Co({data:a,perProject:n,closedSessions:o}){const r=ye(Fe.subscribe,Fe.get);return r===null||!a?null:e(zo,{focus:r.focus,data:a,perProject:n,closedSessions:o})}function zo({focus:a,data:n,perProject:o,closedSessions:r}){const s=n.projects,i=n.closedProjects||[],l=[...s,...i],d=new Map(l.map(R=>[R.id,R])),c=new Map([...s.map((R,M)=>[R.id,o[M]||[]]),...i.map((R,M)=>[R.id,r[M]||[]])]),m=Z.useMemo(()=>({order:l.map(R=>R.id),closed:i.map(R=>R.id)}),[]),[b,g]=x(m),[h,u]=x({id:void 0,over:void 0,after:!1}),[w,p]=x({busy:!1,warnings:void 0,error:void 0}),v=Z.useRef(null),y=()=>Fe.set(null);K(()=>{const R=D=>{D.key==="Escape"&&y()};document.addEventListener("keydown",R);const M=a&&v.current?v.current.querySelector(`[data-workbench-manage-row="${a}"]`):null;return M&&M.scrollIntoView({block:"nearest"}),()=>document.removeEventListener("keydown",R)},[]);const $=[...b.order.filter(R=>d.has(R)),...l.map(R=>R.id).filter(R=>!b.order.includes(R))],I=b.closed.filter(R=>d.has(R)),k=R=>I.includes(R),C=$.join(`
`)!==m.order.join(`
`)||[...I].sort().join(`
`)!==[...m.closed].sort().join(`
`),z=$.filter(R=>!k(R)).length,N=R=>{p({busy:!1,warnings:void 0,error:void 0}),g({order:$,closed:k(R)?I.filter(M=>M!==R):[...I,R]})},T=async R=>{p({...w,busy:!0,error:void 0});try{const M=await je({action:"set",order:$,closed:I,confirm:R});M&&M.needConfirm?p({busy:!1,warnings:M.warnings,error:void 0}):y()}catch(M){p({busy:!1,warnings:void 0,error:Pe(M)})}},A=()=>u({id:void 0,over:void 0,after:!1}),W=R=>{const M=d.get(R),D=l.indexOf(M),B=c.get(R)||[],U=B.filter(G=>G.running).length,E=k(R),_=!E&&U>0,O=M.todos?M.todos.openCount+M.todos.doneCount:0,H=h.id===void 0?"":h.id===R?" dragging":h.over===R?h.after?" drop-after":" drop-before":"";return e("div",{key:R,className:`wb-manage-row${E?" off":""}${a===R?" focus":""}${H}`,style:{"--c":ie(M,D)},"data-workbench-manage-row":R,onDragOver:G=>{if(h.id===void 0)return;G.preventDefault();const L=et(G,!0);(h.over!==R||h.after!==L)&&u(J=>({...J,over:R,after:L}))},onDrop:G=>{h.id!==void 0&&(G.preventDefault(),g({order:ta($,h.id,R,et(G,!0)),closed:I}),A())}},e(aa,{id:R,card:"[data-workbench-manage-row]",onStart:G=>u({id:G,over:void 0,after:!1}),onEnd:A}),e("span",{className:"dot","aria-hidden":!0}),e("span",{className:"code"},M.code||""),e("span",{className:"who"},e("span",{className:"name wb-clamp1",title:M.name},M.name),M.summary?e("span",{className:"summary wb-clamp1",title:M.summary},M.summary):null),e("span",{className:"facts"},e("span",{title:"未完成 / 全部待办"},`待办 ${M.todos?M.todos.openCount:0}/${O}`),e("span",{title:"会话数"},`会话 ${B.length}`),U>0?e("span",{className:"live"},`${U} 运行中`):null),e("button",{type:"button",role:"switch","aria-checked":!E,className:`wb-switch${E?"":" on"}`,disabled:_||w.busy,title:_?"有会话正在运行，等它结束再关闭":E?"已关闭：点一下打开":"打开中：点一下关闭（文件和会话都保留）",onClick:()=>N(R),"data-workbench-manage-switch":R},e("i",{"aria-hidden":!0}),e("span",null,E?"已关闭":"打开")))};return e("div",{className:"wb-filemodal","data-workbench-manage":"",onClick:R=>{R.target===R.currentTarget&&y()}},e("div",{className:"wb-filemodal-card wb-glass wb-manage",role:"dialog","aria-label":"管理项目"},e("div",{className:"wb-manage-head"},e("b",null,"管理项目"),e("span",{className:"hint"},"按住左侧角标拖动调整顺序；打开的项目在顶栏和首页显示，全局会话能看到、能派任务；关闭的收起来，文件和会话都保留。"),e(S,{onClick:y},"关闭")),e("div",{ref:v,className:"wb-manage-list wb-scroll"},...$.map(W)),w.warnings?e("div",{className:"wb-manage-warn"},e("b",null,"这些项目还有没做完的事，确定关闭吗？"),...w.warnings.map((R,M)=>e("div",{key:M},R)),e("div",{className:"note"},"关闭后全局会话看不到它们，也不能派任务；随时可以再打开。")):null,w.error===void 0?null:e("div",{className:"wb-manage-warn",style:{color:f.error}},w.error),e("div",{className:"wb-manage-foot"},e("span",{className:"count"},`打开 ${z} 个 · 关闭 ${$.length-z} 个`,n.openHintCount&&z>n.openHintCount?e("span",{className:"w"}," · 打开的较多，全局简报会变长"):null),w.warnings?e(S,{primary:!0,onClick:()=>{T(!0)},disabled:w.busy,attrs:{"data-workbench-manage-confirm":""}},w.busy?"保存中…":"仍然保存"):e(S,{primary:!0,onClick:()=>{T(!1)},disabled:!C||w.busy,attrs:{"data-workbench-manage-save":""}},w.busy?"保存中…":"保存"),e(S,{onClick:y,disabled:w.busy},"取消"))))}function na({closed:a}){const[n,o]=x(!1),[r,s]=x(void 0),[i,l]=x(void 0);if(!a||a.length===0)return null;const d=async c=>{s(c),l(void 0);try{await je({action:"open",id:c})}catch(m){l(Pe(m))}finally{s(void 0)}};return e("section",{className:"wb-closed","data-workbench-closed":String(a.length)},e("button",{type:"button",className:`wb-closed-head${n?" on":""}`,"aria-expanded":n,onClick:()=>o(!n),"data-workbench-closed-toggle":""},e(j,{name:"chevron",size:"0.95em"}),e("b",null,`已关闭 ${a.length} 个`),e("span",{className:"hint"},"全局会话看不到，也不能派任务；文件和会话都保留，打开即恢复")),n?e("div",{className:"wb-closed-list"},...a.map(c=>e("div",{key:c.id,className:"wb-closed-row","data-workbench-closed-project":c.id,style:{"--c":ie(c,c.accentIndex||0)}},e("span",{className:"dot","aria-hidden":!0}),e("span",{className:"code"},c.code||""),e("span",{className:"name wb-clamp1",title:c.name},c.name),e("span",{className:"summary wb-clamp1",title:c.summary||""},c.summary||""),e(S,{onClick:()=>{d(c.id)},disabled:r!==void 0,attrs:{"data-workbench-reopen":c.id}},r===c.id?"打开中…":"打开")))):null,i===void 0?null:e("div",{className:"wb-closed-err",style:{color:f.error}},i))}function To({rootRef:a,hidden:n,closed:o,onEnter:r}){const[s,i]=x(!1),[l,d]=x(void 0),[c,m]=x(void 0);No(s,()=>{i(!1),m(void 0)},a);const b=async h=>{d(h),m(void 0);try{await je({action:"open",id:h})}catch(u){m(Pe(u))}finally{d(void 0)}},g=n.length>0?`还有 ${n.length} 个打开的项目放不下${o.length>0?`；已关闭 ${o.length} 个`:""}`:o.length>0?`已关闭 ${o.length} 个项目`:"全部项目";return e("span",{ref:a,className:"wb-navmore","data-workbench-nav-more":String(n.length)},e("button",{type:"button",className:`wb-tab wb-navmore-btn${s?" on":""}`,title:g,"aria-haspopup":"menu","aria-expanded":s,onClick:()=>i(!s)},n.length>0?`更多 ${n.length}`:"更多",e(j,{name:"down",size:"0.9em"})),s?e("div",{className:"wb-navmore-pop wb-glass",role:"menu"},n.length===0?e("div",{className:"wb-navmore-empty"},"打开的项目都在顶栏上"):null,...n.map(({project:h,accent:u})=>e("button",{key:h.id,type:"button",role:"menuitem",className:"wb-navmore-item",style:{"--c":u},title:h.summary||h.name,onClick:()=>{i(!1),r(h.id)},"data-workbench-nav-hidden":h.id},e("span",{className:"dot","aria-hidden":!0}),h.code?e("span",{className:"code"},h.code):null,e("span",{className:"nm"},h.name))),o.length===0?null:e("div",{className:"wb-navmore-h"},`已关闭 ${o.length} 个 · 打开后才能进入和派任务`),...o.map(h=>e("div",{key:`c-${h.id}`,className:"wb-navmore-item closed",title:h.summary||h.name,"data-workbench-nav-closed":h.id},h.code?e("span",{className:"code"},h.code):null,e("span",{className:"nm"},h.name),e("button",{type:"button",className:"act",disabled:l!==void 0,onClick:()=>{b(h.id)}},l===h.id?"打开中…":"打开"))),c===void 0?null:e("div",{className:"wb-navmore-empty",style:{color:f.error}},c),e("button",{type:"button",role:"menuitem",className:"wb-navmore-item manage",onClick:()=>{i(!1),Fe.set({})},"data-workbench-nav-manage":""},e(j,{name:"sliders",size:"0.95em"}),e("span",{className:"nm"},"管理项目…"))):null)}function oa({faces:a,projects:n,closed:o=[],perProject:r,activeId:s,onHome:i,onEnter:l,children:d}){const c=Z.useRef(null),m=Z.useRef(null),b=Z.useRef(null),[g,h]=x(n.length),[,u]=x(0);K(()=>{const k=c.current;if(k===null||typeof ResizeObserver!="function")return;const C=new ResizeObserver(()=>u(z=>z+1));return C.observe(k),()=>C.disconnect()},[]),Z.useLayoutEffect(()=>{const k=c.current,C=m.current;if(k===null||C===null)return;const z=parseFloat(getComputedStyle(C).columnGap)||0,N=k.clientWidth-(b.current===null?0:b.current.offsetWidth+z);let T=0,A=0;for(const W of C.children){const R=T+(A>0?z:0)+W.offsetWidth;if(R>N+1)break;T=R,A++}A!==g&&h(A)});const w=n.map((k,C)=>({project:k,index:C,accent:ie(k,C)})),p=w.findIndex(k=>k.project.id===s),v=p>=g&&g>0?[...w.slice(0,g-1),w[p]]:w.slice(0,g),y=new Set(v.map(k=>k.project.id)),$=w.filter(k=>!y.has(k.project.id)),I=({project:k,index:C,accent:z},N)=>{const A=(r[C]||[]).some(R=>R.running),W=k.inbox?k.inbox.unread:0;return e(Ft,{key:k.id,active:k.id===s,accent:z,onClick:N?void 0:()=>l(k.id),title:`${wt(k)}${k.summary?` — ${k.summary}`:""}`,attrs:N?{tabIndex:-1}:{"data-workbench-nav":k.id}},e("span",{className:"dot","aria-hidden":!0}),k.code?e("span",{className:"code"},k.code):null,e("span",{className:"nm"},k.name),A?e(Ut,{tone:f.ok,title:"有会话运行中"}):null,W>0?e("span",{className:"badge",title:`待接收任务 ${W} 条：该项目会话下次发言时送达`},W):null)};return e("header",{"data-workbench-topbar":"",className:"wb-topbar wb-glass"},e(S,{icon:!0,attrs:{"data-workbench-sidebar-toggle":""},title:"显示 / 隐藏 dsh 侧栏（Ctrl/⌘+B）",onClick:()=>a.layout.toggleSidebar()},e(j,{name:"sidebar",size:t(1.05)})),e("button",{type:"button",className:`wb-brand${s===void 0?" active":""}`,onClick:i,"data-workbench-nav":"home"},e("span",{className:"mark"},e(j,{name:"grid",size:t(1)})),"工作台"),e("span",{className:"wb-sep"}),e("div",{ref:c,className:"wb-navwrap"},e("nav",{className:"wb-navtabs"},...v.map(k=>I(k,!1))),e("div",{ref:m,className:"wb-navtabs wb-navmeasure","aria-hidden":!0},...w.map(k=>I(k,!0))),n.length+o.length>0?e(To,{rootRef:b,hidden:$,closed:o,onEnter:l}):null),...Eo(d))}function Eo(a){const n=Z.Children.toArray(a);return[...n.slice(0,1),e(jo,{key:"wb-settings"}),e(Uo,{key:"wb-guide"}),...n.slice(1)]}const X=a=>String(a).padStart(2,"0");function ht({done:a,total:n,tone:o,max:r=24}){const s=Math.min(n,r),i=n===0?0:Math.round(a/n*s);return e("span",{className:"wb-hud-seg",style:{"--t":o||"var(--wb-accent)"},title:`${a}/${n}`,"aria-hidden":!0},...Array.from({length:s},(l,d)=>e("i",{key:d,className:d<i?"on":void 0})))}function ra({done:a,total:n,tone:o,size:r,label:s="TODO·DONE"}){const i=n===0?0:a/n,l=40,d=2*Math.PI*l,c=36,m=1.6,b=d/c-m,g=Math.round(i*c),h=o||"var(--wb-accent)";return e("svg",{className:"wb-hud-gauge",viewBox:"0 0 120 120",width:r||t(9),height:r||t(9),role:"img","aria-label":`完成 ${a}/${n}`},e("circle",{cx:60,cy:60,r:56,fill:"none",stroke:"rgba(80,200,255,.28)",strokeWidth:2,strokeDasharray:"1 4.86"}),e("g",{className:"spin"},e("circle",{cx:60,cy:60,r:50,fill:"none",stroke:h,strokeOpacity:.5,strokeWidth:1,strokeDasharray:"18 6 3 6"})),e("circle",{cx:60,cy:60,r:l,fill:"none",stroke:"rgba(80,200,255,.12)",strokeWidth:7,strokeDasharray:`${b.toFixed(2)} ${m}`,transform:"rotate(-90 60 60)"}),e("circle",{cx:60,cy:60,r:l,fill:"none",stroke:h,strokeWidth:7,transform:"rotate(-90 60 60)",style:{filter:`drop-shadow(0 0 3px ${h})`},strokeDasharray:`${Array.from({length:g},()=>`${b.toFixed(2)} ${m}`).join(" ")} 0 ${d.toFixed(1)}`}),e("text",{x:60,y:62,textAnchor:"middle",className:"big"},Math.round(i*100),e("tspan",{className:"pct",style:{fill:h}},"%")),e("text",{x:60,y:76,textAnchor:"middle",className:"lab"},s),e("text",{x:60,y:86,textAnchor:"middle",className:"sub"},`${a}/${n}`))}function xe({idx:a,title:n,en:o,meta:r,tone:s,children:i}){return e("div",{className:"wb-ph",style:s?{"--hc":s}:void 0},a===void 0?null:e("span",{className:"idx"},a),e("span",{className:"t"},n),o?e("span",{className:"en"},o):null,e("span",{className:"rule","aria-hidden":!0}),r?e("span",{className:"meta"},r):null,i)}function Io(){const[a,n]=x({data:void 0,draft:"",busy:!1,message:void 0,failed:!1});K(()=>{let b=!0;return F(Be).then(g=>{b&&n(h=>({...h,data:g,draft:String(g.dailyLimit)}))}).catch(g=>{b&&n(h=>({...h,message:`读取失败：${g instanceof Error?g.message:String(g)}`,failed:!0}))}),()=>{b=!1}},[]);const{data:o,draft:r,busy:s,message:i,failed:l}=a,d=Number(r),c=o!==void 0&&Number.isInteger(d)&&d>=o.min&&d<=o.max,m=async()=>{n(b=>({...b,busy:!0,message:void 0,failed:!1}));try{const b=await F(Be,{method:"POST",body:JSON.stringify({dailyLimit:d})});n({data:b,draft:String(b.dailyLimit),busy:!1,message:"已保存，立即生效",failed:!1}),window.dispatchEvent(new Event(ke))}catch(b){n(g=>({...g,busy:!1,message:b instanceof Error?b.message:String(b),failed:!0}))}};return e("div",{className:"wb-display-notice","data-workbench-notice-limit":o?String(o.dailyLimit):""},e("div",{className:"row"},e("span",null,"每天跨项目通知上限"),e("input",{type:"number",min:o?o.min:1,max:o?o.max:200,step:1,value:r,disabled:o===void 0||s,"aria-label":"每天跨项目通知上限",onChange:b=>n(g=>({...g,draft:b.target.value,message:void 0})),onKeyDown:b=>{b.key==="Enter"&&c&&Number(r)!==o.dailyLimit&&m()}}),e("span",null,"条"),e(S,{onClick:()=>{m()},disabled:!c||s||d===o.dailyLimit},s?"保存中…":"保存")),e("div",{className:"hint"},o===void 0?"读取中…":`今天已用 ${o.todayCount} 条 · 默认 ${o.defaultDailyLimit} · 可设 ${o.min}–${o.max} · 全工作台生效，不用重启`),i===void 0?null:e("div",{className:l?"msg err":"msg ok"},i))}let We=null;const ia="dsh-workbench.setup-dismissed";function sa({setup:a,onCreate:n,onImport:o,onDone:r}){const[s,i]=x(()=>{try{return localStorage.getItem(ia)===a.root}catch{return!1}}),[l,d]=x(!1),[c,m]=x(void 0);if(s)return null;const b=()=>{try{localStorage.setItem(ia,a.root)}catch{}i(!0)},g=async()=>{d(!0),m(void 0);try{const u=await F(Hn,{method:"POST",body:"{}"});m({tone:"ok",text:u.written.length>0?`已写入 ${u.written.length} 个文件：${u.written.join("、")}`:"没有缺的文件"}),await r()}catch(u){m({tone:"err",text:u instanceof Error?u.message:String(u)})}d(!1)},h=(u,...w)=>e("div",{key:u,style:{fontSize:12,color:f.text,lineHeight:1.7}},...w);return e("div",{"data-workbench-setup":"",style:{marginBottom:12}},e(ce,{dataKey:"setup",accent:f.accent,title:"开始使用工作台",actions:e("span",{style:{display:"flex",gap:6}},e(S,{onClick:b,title:"在这个浏览器里不再显示（工作台目录变了会再出现）"},"以后再说"))},e("div",{style:{padding:"10px 14px",display:"flex",flexDirection:"column",gap:8}},h("root","工作台目录：",e("code",null,a.root),e("span",{style:{color:f.muted}},"（插件配置里的 root；没配时默认是 文档\\DSH工作台。要换位置就改插件配置再重启 dsh）")),a.missing.length>0?e("div",{key:"missing",style:{display:"flex",flexDirection:"column",gap:4}},h("m",`全局会话还缺 ${a.missing.length} 个文件，可以用插件自带的默认模板补上：`),e("ul",{className:"wb-sync-list"},...a.missing.map(u=>e("li",{key:u.path},`${u.path} · ${u.label}`))),e("span",null,e(S,{primary:!0,disabled:l,onClick:()=>{g()},attrs:{"data-workbench-setup-apply":""}},l?"写入中…":"写入默认模板（只补缺的，不覆盖）"))):h("ok","全局会话的宪法、定位卡、记忆、索引和技能都齐了。"),a.projects===0?e("div",{key:"first",style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",fontSize:12,color:f.text}},"还没有项目：",e(S,{primary:a.missing.length===0,onClick:n},"新建项目"),e(S,{onClick:o},"导入现有项目")):null,h("git",e("span",{style:{color:f.muted}},"要把项目同步到 git 仓库的话，先在右上角“设置” → git 填提交身份；私有仓库再填访问令牌。")),c?e(re,{tone:c.tone,message:c.text}):null)))}const ut=[["copy","原样复制"],["data","放进 data/"],["legacy","放进旧版存档"],["skip","不带"]],Oo={planning:"等你确认复制计划",copying:"复制中",paused:"已暂停",failed:"复制出错",copied:"复制完成",done:"已完成"};function Ro({project:a,accent:n,files:o,reloadFiles:r}){const[s,i]=x(void 0),[l,d]=x(void 0),[c,m]=x({match:"",action:"skip"}),[b,g]=x(void 0),[h,u]=x(void 0),[w,p]=x(void 0),[v,y]=x(!1),[$,I]=x(void 0),k=async()=>{try{const U=await F(`${Ln}?id=${encodeURIComponent(a.id)}`);return i(U),d(E=>E&&E.dirty?E:U.plan?{...U.plan,dirty:!1}:void 0),U}catch(U){I({tone:"err",text:U instanceof Error?U.message:String(U)});return}};K(()=>{k()},[a.id]),K(()=>{if(!o||!o.data)return;let U=!0;return F(`${Kn}?id=${encodeURIComponent(a.id)}`).then(E=>{U&&p(E)},()=>{}),()=>{U=!1}},[a.id,!!(o&&o.data)]);const C=s&&s.job?s.job.state:void 0;K(()=>{if(C!=="copying")return;const U=setInterval(()=>{k().then(E=>{E&&E.job&&E.job.state!=="copying"&&r()})},1e3);return()=>clearInterval(U)},[C]);const z=async(U,E)=>{if(!v){y(!0),I(void 0);try{const _=await U();(E||_)&&I({tone:"ok",text:_||E})}catch(_){I({tone:"err",text:_ instanceof Error?_.message:String(_)})}y(!1)}},N=(U,E)=>F(U,{method:"POST",body:JSON.stringify({id:a.id,...E})}),T=async()=>{const U=await N(Bn,{plan:{version:1,defaults:l.defaults,rules:l.rules}});i(U),d({...U.plan,dirty:!1})},A=()=>z(async()=>{l&&l.dirty&&await T(),await N(jn,{}),await k()}),W=U=>z(async()=>{const E=await N(qn,{deep:U});g(E)}),R=(U,E,_,O)=>e("div",{key:U,className:"wb-sync-row"},e("span",{className:"k"},E),e("span",{className:"v",style:O?{color:O}:void 0},_)),M=(U,E,_)=>E&&E.length>0?e("ul",{key:U,className:"wb-sync-list"},...E.slice(0,50).map((O,H)=>e("li",{key:H},_(O)))):null,D=s?s.job:void 0,B=[];if(D&&D.state!=="done"){if(B.push(e("div",{key:"state",className:"wb-data-head"},e("b",null,"导入"),e("span",{className:"wb-data-state","data-workbench-data-job":D.state},Oo[D.state]||D.state),e("span",{className:"wb-proj-dim"},`来源 ${D.source}`))),D.error&&B.push(e(re,{key:"err",tone:D.state==="paused"?"warn":"err",message:D.error})),D.result&&D.result.failed&&D.result.failed.length>0&&D.state!=="copied"&&B.push(M("failed",D.result.failed,E=>`${E.path} · ${E.error}`)),(D.state==="planning"||D.state==="paused"||D.state==="failed")&&D.mode!=="attach"&&l&&s.categories){const E=(H,G)=>d(L=>({...L,defaults:{...L.defaults,[H]:G},dirty:!0}));B.push(e("div",{key:"cats",className:"wb-data-cats"},...s.categories.map(H=>e("div",{key:H.key,className:"wb-data-cat"},e("span",{className:"n",title:H.examples.join(`
`)},H.label),e("span",{className:"c"},`${H.files} 个 · ${H.size}`),H.key==="junk"?e("span",{className:"wb-proj-dim"},"不带"):e("select",{value:l.defaults[H.key]||"copy",disabled:v,onChange:G=>E(H.key,G.target.value),"data-workbench-data-default":H.key,"aria-label":`${H.label}的处理方式`},...ut.map(([G,L])=>e("option",{key:G,value:G},L)))))));const _=new Map((s.rules||[]).map(H=>[H.match,H.files]));B.push(e("div",{key:"rules",className:"wb-data-rules"},e("div",{className:"wb-proj-dim"},"规则（按路径覆盖类别默认，先写的优先；目录写成“目录/”，可以用 * 和 **）："),...l.rules.map((H,G)=>e("div",{key:`${H.match}-${G}`,className:"wb-data-rule"},e("code",null,H.match),e("span",null,(ut.find(([L])=>L===H.action)||[])[1]||H.action),e("span",{className:"wb-proj-dim"},`${H.by?`${H.by} · `:""}${H.reason||""}${_.has(H.match)&&!l.dirty?` · 命中 ${_.get(H.match)} 个`:""}`),e(S,{disabled:v,onClick:()=>d(L=>({...L,rules:L.rules.filter((J,q)=>q!==G),dirty:!0}))},"删除"))),e("div",{className:"wb-data-rule add"},e("input",{value:c.match,placeholder:"例如 旧版/ 或 **/*.bak",onChange:H=>m(G=>({...G,match:H.target.value})),"aria-label":"规则路径"}),e("select",{value:c.action,onChange:H=>m(G=>({...G,action:H.target.value})),"aria-label":"规则处理方式"},...ut.map(([H,G])=>e("option",{key:H,value:H},G))),e(S,{disabled:v||c.match.trim()==="",onClick:()=>{d(H=>({...H,rules:[...H.rules,{match:c.match.trim(),action:c.action,by:"使用者"}],dirty:!0})),m({match:"",action:"skip"})}},"加规则"))));const O=s.totals;B.push(R("totals",l.dirty?"合计（保存后更新）":"合计",`原样复制 ${O.copy.files} 个（${O.copy.size}）· 放进 data/ ${O.data.files} 个（${O.data.size}）${O.legacy&&O.legacy.files>0?` · 放进旧版存档 ${O.legacy.files} 个（${O.legacy.size}）`:""} · 不带 ${O.skip.files} 个（${O.skip.size}）${s.free?` · 磁盘剩余 ${s.free}`:""}`,s.enough?void 0:f.error)),B.push(e("div",{key:"acts",className:"wb-sync-actions"},e(S,{primary:!0,disabled:v||!s.enough,onClick:()=>{A()},attrs:{"data-workbench-data-copy":""}},D.state==="planning"?"确认并开始复制":"继续复制"),e(S,{disabled:v||!l.dirty,onClick:()=>{z(T,"计划已保存")}},"保存计划"),D.state==="planning"?e(S,{disabled:v,onClick:()=>{z(async()=>(await N(Un,{}),"已唤醒项目经理看复制计划；它在右侧对话里改完 复制计划.json 后，点“刷新”看新规则"))},attrs:{"data-workbench-data-review":""},title:"项目经理读分类清单和概况，按目录写规则、说明原因；一次大约 20–60 万 tokens（实测约 50 万，大部分命中缓存）"},"让项目经理看一遍（约 20–60 万 tokens）"):null,e(S,{disabled:v,onClick:()=>{k()}},"刷新")))}else(D.state==="paused"||D.state==="failed")&&D.mode==="attach"&&B.push(e("div",{key:"acts",className:"wb-sync-actions"},e(S,{primary:!0,disabled:v,onClick:()=>{A()}},"继续复制")));if(D.state==="copying"&&D.progress){const E=D.progress,_=E.totalBytes>0?E.bytes/E.totalBytes:E.total>0?E.done/E.total:0;B.push(e("div",{key:"bar",className:"wb-data-bar","data-workbench-data-progress":String(Math.round(_*100))},e("i",{style:{width:`${Math.min(100,Math.round(_*100))}%`}}))),B.push(R("prog","进度",`${E.done}/${E.total} 个文件 · ${la(E.bytes)} / ${la(E.totalBytes)}`)),E.current&&B.push(R("cur","正在复制",E.current)),B.push(e("div",{key:"acts",className:"wb-sync-actions"},e(S,{disabled:v,onClick:()=>{z(async()=>{await N(Fn,{}),await k()})}},"暂停")))}if(D.state==="copied"&&D.result){const E=D.result;if(B.push(R("done","复制",`新复制 ${E.copied} 个，已存在跳过 ${E.kept} 个，共 ${E.bytes}`)),E.dataFiles!==void 0&&B.push(R("df","数据清单",`${E.dataFiles} 个数据文件，已写 .workbench/数据清单.md`)),E.git&&B.push(R("git","git",`已初始化仓库，第一次提交 ${E.git}`)),E.gitNote&&B.push(e(re,{key:"gn",tone:"warn",message:E.gitNote})),E.data&&E.data.missing>0&&B.push(e(re,{key:"dm",tone:"warn",message:`数据清单里有 ${E.data.missing} 个文件（${E.data.missingSize}）这台电脑上还没有，下面“核对数据”能看到清单`})),D.mode==="attach")B.push(e("div",{key:"acts",className:"wb-sync-actions"},e(S,{primary:!0,disabled:v,onClick:()=>{z(async()=>{await N(Mt,{}),await k(),await r()})}},"完成")));else{B.push(e("div",{key:"est",className:"wb-proj-dim wb-sync-note"},"让项目经理入职：读概况、复制计划和数据清单，写项目信息、定位卡、来源索引和岗位建议（只写 .workbench/）。",E.estimate?` 浅扫约 ${_e(E.estimate.shallow)} tokens，完整约 ${_e(E.estimate.full)} tokens（粗估，大部分能命中缓存）。`:""));const _=O=>z(async()=>(await F(Ot,{method:"POST",body:JSON.stringify({id:a.id,depth:O})}),await k(),await r(),"已唤醒项目经理入职，进度看右侧对话"));B.push(e("div",{key:"acts",className:"wb-sync-actions"},e(S,{primary:!0,disabled:v,onClick:()=>{_("shallow")},attrs:{"data-workbench-data-onboard":"shallow"}},"浅扫入职"),e(S,{disabled:v,onClick:()=>{_("full")}},"完整入职"),e(S,{disabled:v,onClick:()=>{z(async()=>{await N(Mt,{}),await k(),await r()})}},"先不入职")))}}}if(D&&(D.state==="done"||D.state==="copied")&&D.mode!=="attach"&&(B.push(e("div",{key:"rh",className:"wb-data-head"},e("b",null,D.mode==="reference"?"资料（只读参考）":"来源变化"),e("span",{className:"wb-proj-dim"},`老文件夹 ${D.source}${D.result&&D.result.recopy?` · 上次补复制 ${D.result.recopy.copied} 个`:""}`))),B.push(e("div",{key:"racts",className:"wb-sync-actions"},e(S,{disabled:v,onClick:()=>{z(async()=>{u(await N(Wn,{}))})},attrs:{"data-workbench-data-recheck":""},title:"重新扫描老文件夹，和导入时的分类清单比较"},"重新比对来源"))),h)){const U=h.addedCount===0&&h.changedCount===0&&h.removedCount===0;B.push(e("div",{key:"rres",className:"wb-sync-result","data-workbench-data-recheck-result":U?"same":"diff"},e(re,{tone:U?"ok":"warn",message:U?"老文件夹和导入时一样，没有变化":`老文件夹有变化：新增 ${h.addedCount} 个 · 变化 ${h.changedCount} 个 · 已删除 ${h.removedCount} 个`}),h.addedCount?e("div",{className:"wb-proj-dim"},"新增："):null,M("radd",h.added,E=>`${E.path} · ${E.size}`),h.changedCount?e("div",{className:"wb-proj-dim"},"变化（大小或修改时间不同）："):null,M("rchg",h.changed,E=>`${E.path} · ${E.size}`),h.removedCount?e("div",{className:"wb-proj-dim"},"老文件夹里已删除（只提示，不会删项目里的文件）："):null,M("rdel",h.removed,E=>`${E.path} · ${E.size}`),D.mode==="reference"&&!U?e("div",{className:"wb-sync-actions"},e(S,{primary:!0,disabled:v,onClick:()=>{z(async()=>(await N(Dt,{}),u(void 0),await k(),"索引已更新（分类清单和项目概况）；需要的话让项目经理再看一遍"))},attrs:{"data-workbench-data-reindex":""}},"更新索引")):null,D.mode!=="reference"&&h.copy.files>0?e("div",{className:"wb-sync-actions"},e(S,{primary:!0,disabled:v,onClick:()=>{z(async()=>{await N(Dt,{}),u(void 0),await k()})},attrs:{"data-workbench-data-recopy":""}},`按复制计划补复制 ${h.copy.files} 个（${h.copy.size}）`)):null))}if(o&&o.data){if(B.push(e("div",{key:"mh",className:"wb-data-head"},e("b",null,"数据清单"),e("span",{className:"wb-proj-dim"},`${o.data.files} 个文件 · ${o.data.size} · .workbench/数据清单.md`))),B.push(e("div",{key:"macts",className:"wb-sync-actions"},e(S,{primary:!0,disabled:v||C==="copying",onClick:()=>{W(!1)},attrs:{"data-workbench-data-verify":""},title:"逐个检查文件在不在、大小对不对"},"核对数据"),e(S,{disabled:v||C==="copying",onClick:()=>{W(!0)},title:"再算一遍每个文件的 sha256，大文件会比较慢"},"深度核对"))),b){const U=b.missingCount===0&&b.size.length===0&&b.hash.length===0;B.push(e("div",{key:"check",className:"wb-sync-result","data-workbench-data-check":U?"ok":"diff"},e(re,{tone:U?"ok":"warn",message:`${b.deep?"深度核对":"核对"}：${b.ok}/${b.total} 个正常${b.missingCount?` · 缺 ${b.missingCount} 个（${b.missingSize}）`:""}${b.size.length?` · 大小不符 ${b.size.length} 个`:""}${b.hash.length?` · 内容不符 ${b.hash.length} 个`:""}${b.extraCount?` · 清单外新文件 ${b.extraCount} 个`:""}`}),b.missingCount>0?e("div",{className:"wb-proj-dim"},`缺的文件${b.origin?`原来在 ${b.origin}`:""}；用 U 盘拷进本项目的 data/ 后再核对。确实删掉了的，点“从清单去掉”。`):null,M("miss",b.missing,E=>`${E.path} · ${E.size}${E.source?` · 来源 ${E.source}`:""}`),b.size.length?e("div",{className:"wb-proj-dim"},"大小不符（改过或没拷完整）："):null,M("size",b.size,E=>`${E.path} · 清单里 ${E.size}`),b.hash.length?e("div",{className:"wb-proj-dim"},"内容不符："):null,M("hash",b.hash,E=>E.path),b.extraCount?e("div",{className:"wb-proj-dim"},"data/ 里清单外的新文件（同步前会自动加进清单，也可以现在加）："):null,M("extra",b.extra,E=>`${E.path} · ${E.size}`),e("div",{className:"wb-sync-actions"},b.extraCount||b.size.length||b.hash.length?e(S,{disabled:v,onClick:()=>{z(async()=>{const E=await N(Yn,{});return await r(),g(void 0),`清单已更新：新增 ${E.added} 个，更新 ${E.updated} 个`})}},"把新文件和改动记进清单"):null,b.missingCount?e(S,{disabled:v,onClick:()=>{z(async()=>{const E=await N(Gn,{paths:b.missing.map(_=>_.path)});return await r(),g(void 0),`已从清单去掉 ${E.removed} 个`})}},"从清单去掉缺的"):null)))}B.push(e("div",{key:"hint",className:"wb-proj-dim wb-sync-note"},w&&w.transfer==="lfs"?"数据通过 Git LFS 跟着仓库走：同步到仓库时一起推送，另一台电脑同步或克隆后点“核对数据”确认。同步前插件会自动把 data/ 里的新文件和改动记进清单。":"数据文件不进 git。换电脑时用 U 盘把 data/ 拷到新电脑上同一个项目里，再点“核对数据”。同步到仓库前，插件会自动把 data/ 里的新文件和改动记进清单。"))}else D||B.push(e("div",{key:"none",className:"wb-proj-dim"},"这个项目没有数据清单。"));if(o&&o.data&&w&&(B.push(e("div",{key:"th",className:"wb-data-head"},e("b",null,"数据转移方式"),e("span",{className:"wb-proj-dim","data-workbench-data-transfer":w.transfer},w.transfer==="lfs"?`Git LFS（${w.lfs||"本机没检测到 git-lfs"}）`:"U 盘（默认）"))),w.transfer==="usb")){const U=w.lfs?w.repo?void 0:"项目还不是 git 仓库，先在“同步”页签初始化":"运行 dsh 的环境里没有 git-lfs（Docker 镜像要先装；桌面版装 Git for Windows 时勾选 LFS）";B.push(e("div",{key:"tl",className:"wb-proj-dim wb-sync-note"},"也可以改用 Git LFS：data/ 由 LFS 跟踪，同步到仓库时数据跟着推到远程，另一台电脑克隆或同步就能拿到，不用 U 盘。远程要支持 LFS（GitHub、Gitee 等有容量和流量限制）；改回 U 盘要手动操作。")),B.push(e("div",{key:"tb",className:"wb-sync-actions"},e(S,{disabled:v||U!==void 0,title:U,onClick:()=>{z(async()=>(p(await N(Jn,{})),"已改用 Git LFS：下次“同步到仓库”会把 data/ 里的文件通过 LFS 提交并推送"))},attrs:{"data-workbench-data-lfs":""}},"改用 Git LFS"),U?e("span",{className:"wb-proj-dim"},U):null))}return $&&B.push(e(re,{key:"msg",tone:$.tone,message:$.text})),e("div",{"data-workbench-data":a.id,className:"wb-sync",style:{"--c":n}},...s===void 0&&!$?[e("div",{key:"l",className:"wb-proj-dim"},"读取中…")]:B)}function la(a){if(!Number.isFinite(a))return"";const n=["B","KB","MB","GB","TB"];let o=a,r=0;for(;o>=1024&&r<n.length-1;)o/=1024,r+=1;return`${r===0?o:o.toFixed(o>=10?0:1)} ${n[r]}`}const da={synced:{text:"已同步",tone:"ok"},nothing:{text:"没有变化",tone:"ok"},local:{text:"只做了本地提交",tone:"warn"},blocked:{text:"被拦下",tone:"err"},conflict:{text:"有冲突",tone:"err"},failed:{text:"失败",tone:"err"}};function Mo({project:a,accent:n}){const[o,r]=x(void 0),[s,i]=x(void 0),[l,d]=x(!1),[c,m]=x(void 0),[b,g]=x(void 0),[h,u]=x(!1),[w,p]=x(void 0),[v,y]=x(void 0),[$,I]=x(void 0),k=async()=>{try{const _=await F(`${Rn}?id=${encodeURIComponent(a.id)}`);r(_),g(O=>O||_.settings),i(void 0)}catch(_){i(_ instanceof Error?_.message:String(_))}};K(()=>{k()},[a.id]);const C=async(_,O)=>{if(!l){d(O),m(void 0),I(void 0);try{m(await F(_,{method:"POST",body:JSON.stringify({id:a.id})}))}catch(H){m({status:"failed",message:H instanceof Error?H.message:String(H)})}d(!1),await k()}},z=async()=>{p(void 0);try{const _=await F(Dn,{method:"POST",body:JSON.stringify({id:a.id,...b})});g(_.settings),u(!1),p({tone:"ok",text:_.settings.auto==="daily"?`已开启：每天 ${_.settings.time} 后自动同步一次（dsh 要在运行）`:"已关闭自动同步"}),await k()}catch(_){p({tone:"err",text:_ instanceof Error?_.message:String(_)})}},N=async _=>{if(!l){d("remote"),I(void 0);try{const O=await F(_n,{method:"POST",body:JSON.stringify(_?{id:a.id,remove:!0}:{id:a.id,url:v})});y(void 0),I({tone:O.reachable===!1?"warn":"ok",text:O.message})}catch(O){I({tone:"err",text:O instanceof Error?O.message:String(O)})}d(!1),await k()}},T=(_,O,H,G)=>e("div",{key:_,className:"wb-sync-row"},e("span",{className:"k"},O),e("span",{className:"v",style:G?{color:G}:void 0},H));if(o===void 0)return e("div",{"data-workbench-sync":a.id,className:"wb-sync",style:{"--c":n}},s?e(re,{message:`读取失败：${s}`,tone:"err"}):e("div",{className:"wb-proj-dim"},"读取中…"));const{repo:A,last:W,settings:R}=o,M=l||o.running?void 0:c||(W&&W.lastStatus?{status:W.lastStatus,message:W.lastMessage,findings:W.lastFindings,files:W.lastFiles,at:W.lastAt,trigger:W.lastTrigger}:void 0),D=M?da[M.status]||da.failed:void 0,B=[];A.repo?(B.push(T("branch","分支",A.branch||"（不在分支上）",A.branch?void 0:f.error)),B.push(e("div",{key:"origin",className:"wb-sync-row"},e("span",{className:"k"},"远程"),e("span",{className:"v wb-sync-remote","data-workbench-sync-origin":A.origin||""},e("span",{style:A.origin?void 0:{color:f.warn}},A.origin||"（没有远程，只能本地提交）"),v===void 0?e(S,{disabled:!!l||o.running,onClick:()=>{y(""),I(void 0)},attrs:{"data-workbench-sync-remote-edit":""}},A.origin?"修改":"设置远程"):null))),v!==void 0&&(B.push(e("div",{key:"remote-edit",className:"wb-sync-remote-edit"},e("input",{value:v,placeholder:"https://github.com/用户/仓库.git、git@主机:路径，或 bare 仓库的路径",onChange:_=>y(_.target.value),onKeyDown:_=>{_.key==="Enter"&&v.trim()&&N(!1)},"aria-label":"远程仓库地址","data-workbench-sync-remote-input":""}),e(S,{primary:!0,disabled:!!l||!v.trim(),onClick:()=>{N(!1)},attrs:{"data-workbench-sync-remote-save":""}},l==="remote"?"检查中…":"保存"),A.origin?e(S,{disabled:!!l,onClick:()=>{N(!0)}},"去掉远程"):null,e(S,{disabled:!!l,onClick:()=>y(void 0)},"取消"))),B.push(e("div",{key:"remote-hint",className:"wb-proj-dim wb-sync-note"},"保存后会试着连一下远程。私有仓库先在设置 → git 凭据 里填访问令牌；地址里不要带令牌。用本机或共享盘上的路径时，那里要是 bare 仓库（git init --bare），不能是带工作区的普通仓库；../ 开头的路径相对项目目录，Docker 和桌面版共用同一个文件夹时两边都能用。"))),$&&B.push(e(re,{key:"remote-msg",tone:$.tone,message:$.text})),B.push(T("dirty","未提交改动",A.dirty===0?"无":`${A.dirty} 个文件`)),A.ahead!==null&&B.push(T("ahead","和远程相比",A.ahead===0&&A.behind===0?"一致（按上次拉取时的记录）":`本地多 ${A.ahead} 个提交 · 远程多 ${A.behind} 个（按上次拉取时的记录）`)),A.busy&&B.push(T("busy","注意",`仓库里有未完成的${A.busy}，先在电脑上处理完`,f.error)),B.push(T("last","上次同步",W&&W.lastSyncAt?`${Ee(Date.parse(W.lastSyncAt))}${W.lastSyncCommit?` · ${W.lastSyncCommit}`:""}`:"还没同步过")),o.changesSinceSync>0&&B.push(T("since","同步后的新提交",`${o.changesSinceSync} 个（已写进项目经理下一轮简报）`,f.warn))):B.push(e(re,{key:"norepo",tone:"warn",message:"项目目录还不是 git 仓库。初始化会写一个 .gitignore（data/ 等不进仓库）并做第一次本地提交；初始化后可以在这里填远程仓库地址。"})),o.identity||B.push(e(re,{key:"id",tone:"warn",message:"提交需要 git 身份：点右上角“设置” → git，填名字和邮箱。"})),M&&D&&B.push(e("div",{key:"result",className:"wb-sync-result","data-workbench-sync-result":M.status},e(re,{tone:D.tone,message:`${D.text}${M.at?`（${Ee(Date.parse(M.at))}${M.trigger==="auto"?" · 自动":""}）`:""}：${M.message}`}),M.findings&&M.findings.length>0?e("ul",{className:"wb-sync-list"},...M.findings.slice(0,20).map((_,O)=>e("li",{key:O},_))):null,M.files&&M.files.length>0?e("ul",{className:"wb-sync-list"},...M.files.slice(0,20).map((_,O)=>e("li",{key:O},_))):null));const U=b&&b.auto==="daily"&&R.auto!=="daily",E=b&&(b.auto!==R.auto||b.time!==R.time);return e("div",{"data-workbench-sync":a.id,className:"wb-sync",style:{"--c":n}},e("div",{className:"wb-sync-actions"},A.repo?e(S,{primary:!0,disabled:!!l||o.running||!!A.busy,onClick:()=>{C(Mn,"sync")},attrs:{"data-workbench-sync-run":""},title:"提交 → 扫描密钥和大文件 → 拉取远程 → 推送"},l==="sync"||o.running?"同步中…":"同步到仓库"):e(S,{primary:!0,disabled:!!l||!o.identity,onClick:()=>{C(An,"init")},attrs:{"data-workbench-sync-init":""}},l==="init"?"初始化中…":"初始化仓库"),e(S,{onClick:()=>{k()},disabled:!!l},"刷新")),...B,A.repo?e("div",{className:"wb-sync-auto"},e("span",{className:"k"},"自动同步"),e("select",{value:b?b.auto:"off",onChange:_=>{g(O=>({...O,auto:_.target.value})),p(void 0)},"aria-label":"自动同步","data-workbench-sync-auto":""},e("option",{value:"off"},"关闭"),e("option",{value:"daily"},"每天")),b&&b.auto==="daily"?e("input",{type:"time",value:b.time,onChange:_=>g(O=>({...O,time:_.target.value})),"aria-label":"每天同步时间"}):null,e(S,{onClick:()=>{z()},disabled:!E||U&&A.origin&&!h},"保存")):null,U&&A.origin?e("label",{className:"wb-sync-agree"},e("input",{type:"checkbox",checked:h,onChange:_=>u(_.target.checked)}),`我知道每天会自动提交并推送到 ${A.origin}（推送是对外操作；有密钥、大文件或冲突时会停下，不会硬推）`):null,w?e(re,{tone:w.tone,message:w.text}):null,e("div",{className:"wb-proj-dim wb-sync-note"},"同步会提交项目里 .gitignore 允许的全部改动（代码和 .workbench/ 项目记忆），提交前扫描密钥和超过 50MB 的文件，有问题就停下；然后拉取远程的新提交、推送。冲突不自动解决。data/ 不进仓库，换电脑时用 U 盘拷。"))}function Do(){const[a,n]=x(void 0),[o,r]=x(void 0),[s,i]=x({host:"github.com",username:"",token:""}),[l,d]=x(void 0),[c,m]=x(!1);K(()=>{let w=!0;return F(Be).then(p=>{w&&n({name:p.gitName||"",email:p.gitEmail||"",saved:p.gitName||""})},()=>{}),F(Pn).then(p=>{w&&r(p.hosts)},()=>{w&&r([])}),()=>{w=!1}},[]);const b=async(w,p)=>{m(!0),d(void 0);try{await w(),d({tone:"ok",text:p})}catch(v){d({tone:"err",text:v instanceof Error?v.message:String(v)})}m(!1)},g=()=>b(async()=>{const w=await F(Be,{method:"POST",body:JSON.stringify({gitName:a.name,gitEmail:a.email})});n({name:w.gitName,email:w.gitEmail,saved:w.gitName})},"git 身份已保存"),h=()=>b(async()=>{const w=await F(Rt,{method:"POST",body:JSON.stringify(s)});r(w.hosts),i(p=>({...p,token:""}))},"访问令牌已保存"),u=w=>b(async()=>{const p=await F(Rt,{method:"POST",body:JSON.stringify({host:w,remove:!0})});r(p.hosts)},`已删除 ${w} 的令牌`);return e("div",{className:"wb-display-notice wb-git-setting","data-workbench-git-setting":""},e("div",{className:"row"},e("span",null,"名字"),e("input",{value:a?a.name:"",disabled:!a||c,placeholder:"提交显示的名字",onChange:w=>n(p=>({...p,name:w.target.value})),"aria-label":"git 名字"})),e("div",{className:"row"},e("span",null,"邮箱"),e("input",{value:a?a.email:"",disabled:!a||c,placeholder:"name@example.com",onChange:w=>n(p=>({...p,email:w.target.value})),"aria-label":"git 邮箱"}),e(S,{onClick:()=>{g()},disabled:!a||c||a.name.trim()===""||a.email.trim()===""},"保存")),e("div",{className:"hint"},"“同步到仓库”的提交用这个身份；只存在本机工作台的 ledger/settings.json。"),e("div",{className:"sub"},"推送凭据（HTTPS 访问令牌）"),...(o||[]).map(w=>e("div",{key:w.host,className:"row host"},e("span",null,`${w.host} · ${w.username}`),e(S,{onClick:()=>{u(w.host)},disabled:c},"删除"))),o&&o.length===0?e("div",{className:"hint"},"还没有保存令牌：公开仓库或在电脑上自己 push 的话可以不填。"):null,e("div",{className:"row"},e("span",null,"主机"),e("input",{value:s.host,disabled:c,onChange:w=>i(p=>({...p,host:w.target.value})),"aria-label":"git 主机"})),e("div",{className:"row"},e("span",null,"用户名"),e("input",{value:s.username,disabled:c,onChange:w=>i(p=>({...p,username:w.target.value})),"aria-label":"git 用户名"})),e("div",{className:"row"},e("span",null,"令牌"),e("input",{type:"password",value:s.token,disabled:c,autoComplete:"off",onChange:w=>i(p=>({...p,token:w.target.value})),"aria-label":"访问令牌"}),e(S,{onClick:()=>{h()},disabled:c||s.host.trim()===""||s.username.trim()===""||s.token.trim()===""},"保存")),e("div",{className:"hint"},"令牌存在 dsh 主目录（Docker 数据卷）里，不在工作台文件夹，也不进任何仓库；页面不会再显示它。用 SSH 的话要在 compose.yaml 里把 ~/.ssh 只读挂进容器。"),l?e("div",{className:l.tone==="ok"?"msg ok":"msg err"},l.text):null)}function Ao({projects:a,faces:n}){const o=ye(Ue.subscribe,Ue.get);if(K(()=>{if(o===null)return;const d=c=>{c.key==="Escape"&&Ue.set(null)};return document.addEventListener("keydown",d),()=>document.removeEventListener("keydown",d)},[o]),o===null)return null;const r=()=>Ue.set(null),s=a.findIndex(d=>d.id===o.projectId),i=(it.get(o.projectId)||[]).find(d=>d.id===o.roleId);if(i===void 0)return null;const l=s===-1?f.accent:ie(a[s],s);return e("div",{className:"wb-filemodal","data-workbench-role-card-modal":i.id,onClick:d=>{d.target===d.currentTarget&&r()}},e("div",{className:"wb-filemodal-card wb-glass",role:"dialog","aria-label":`岗位 ${i.name}`,style:{"--hc":l,"--c":l}},e(ca,{role:i,sessionId:o.sessionId,faces:n,onClose:r})))}function ca({role:a,sessionId:n,faces:o,onClose:r}){const s=n?a.sessions[n]:void 0,i=a.steps||[],l=i.filter(g=>!g.done),d=i.length-l.length,c=a.assigned||[],m=(a.fields||[]).filter(g=>["进行中","下一步","阻塞","卡点","汇报"].includes(g.label)),b=()=>{r(),setTimeout(()=>{Qr(null,a.name)},0)};return e("div",{className:"wb-rolecard","data-workbench-role-card":a.id},e("div",{className:"wb-rolecard-head"},a.code?e("span",{className:"code"},a.code):null,e("b",null,a.name),e("span",{className:"id mono"},`@${a.name} · id ${a.id}`),a.pending?e("span",{className:"tag"},"待细化"):null,e("span",{className:"sp"}),e(S,{onClick:r},"关闭")),e("div",{className:"wb-rolecard-body"},e("section",null,e("h4",null,"职责"),e("p",null,a.duty||"（还没写职责）"),a.triggers?e("p",{className:"dim"},`触发词：${a.triggers}`):null),e("section",null,e("h4",null,`负责的项目待办 · ${c.length}`),c.length===0?e("p",{className:"dim"},"项目 §四 里还没有写 @"+a.name+" 的待办"):e("ul",null,...c.map((g,h)=>e("li",{key:h},...Wa(g.text),g.partners.length>0?e("span",{className:"dim"},`（共同负责：${g.partners.join("、")}）`):null)))),e("section",null,e("h4",null,`岗位自己的步骤 · ${l.length}${d>0?`（已完成 ${d}）`:""}`),l.length===0?e("p",{className:"dim"},"没有未完成的步骤"):e("ul",null,...l.map((g,h)=>e("li",{key:h},_o(g.text))))),m.length===0?null:e("section",null,e("h4",null,"最新交接"),...m.map((g,h)=>e("p",{key:h,className:(g.label==="阻塞"||g.label==="卡点")&&!/^(无|暂无|没有)([。；;，,（(：:\s]|$)/.test(g.text)?"blk":void 0},e("span",{className:"lb"},g.label),g.text))),e("section",{className:"usage"},e("h4",null,"使用方式"),e("ul",null,e("li",null,"点名：在对话框输入 ",e("code",null,`@${a.name}`)," 再写任务（或点下面的按钮），项目经理会把原话直接交给它。"),e("li",null,"不点名：直接说事，项目经理按职责和触发词自动分派。"),e("li",null,`dsh 自带 @ 菜单里“子智能体”下的“岗位·${a.name}”也算点名，但它会把${a.name}那段对话的内容快照一起塞给项目经理（多耗 token），一般用 @${a.name} 就够了。`),e("li",null,"不归它的任务：它会转交给真正该做的岗位，或拒绝并说明原因，由你决定。"),e("li",null,"调整职责、触发词、分工：直接在对话里跟项目经理说。")))),e("div",{className:"wb-rolecard-foot"},e(S,{primary:!0,onClick:b,attrs:{"data-workbench-role-mention":a.id}},`@${a.name} 写任务`),s?e(S,{onClick:()=>{r(),o.nav.open(s)},title:"在主区打开这个岗位的子会话，看它做了什么"},"查看它的子会话"):null))}function _o(a){const n=a.search(/（\s*←/);return n===-1?a:[a.slice(0,n),e("span",{key:"t",className:"dim"},a.slice(n))]}function Po({projects:a,faces:n}){const o=ye(Me.subscribe,Me.get);if(K(()=>{if(o===null)return;const b=g=>{g.key==="Escape"&&Me.set(null)};return document.addEventListener("keydown",b),()=>document.removeEventListener("keydown",b)},[o]),o===null)return null;const r=()=>Me.set(null),s=st.get(o.sessionId),i=a.findIndex(b=>b.id===s),l=i===-1?void 0:a[i],d=l===void 0?void 0:oo(l,o.path),c=l===void 0?void 0:ao(l.id,o.path);if(c!==void 0)return e("div",{className:"wb-filemodal","data-workbench-role-card-modal":c.id,onClick:b=>{b.target===b.currentTarget&&r()}},e("div",{className:"wb-filemodal-card wb-glass",role:"dialog","aria-label":`岗位 ${c.name}`,style:{"--hc":ie(l,i),"--c":ie(l,i)}},e(ca,{role:c,sessionId:o.sessionId,faces:n,onClose:r})));const m=()=>{r(),n.nav.open(o.sessionId),Ht(o.reopen)};return e("div",{className:"wb-filemodal","data-workbench-chat-file":o.path,onClick:b=>{b.target===b.currentTarget&&r()}},e("div",{className:"wb-filemodal-card wb-glass",role:"dialog","aria-label":`预览 ${o.path}`,style:l?{"--hc":ie(l,i),"--c":ie(l,i)}:void 0},d!==void 0?e(xt,{key:d,project:l,file:d,accent:ie(l,i),onClose:r}):e("div",{className:"wb-filemodal-miss"},e("b",{className:"mono"},o.path),e("span",null,s==="hub"?"全局会话的文件不在项目目录里，工作台预览不了，可以切到会话页用 dsh 自带的预览打开。":"这个文件不在工作台项目目录里，工作台预览不了，可以切到会话页用 dsh 自带的预览打开。"),e("span",{style:{display:"flex",gap:t(.5)}},e(S,{onClick:m,attrs:{"data-workbench-chat-file-main":""},title:"切到这个会话的 dsh 页面，在右侧边栏打开这个文件"},"在主区打开"),e(S,{onClick:r},"关闭")))))}const ba="dsh-workbench.guide",mt={target:'[data-workbench-nav="home"]',until:"[data-workbench-home]",title:"先回到首页",text:"点左上角的“工作台”回到首页。"},Ke={home:{name:"首页引导",page:"home",steps:[{title:"欢迎使用工作台",text:`这里把你的所有项目放在一起：每个项目有一个 AI“项目经理”专门负责，右边的“全局会话”帮你统筹全部。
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
想再看引导、或者学怎么分岗位，点顶栏的“引导”。`}]},create:{name:"新建一个项目",steps:[mt,{target:"[data-workbench-new-open]",until:"[data-workbench-new-project]",title:"点“新建项目”",text:"点亮的这个按钮，点一下。"},{target:'[data-workbench-row="new-name"]',title:"名称",text:`填项目的名字，比如“销售周报”“公众号运营”。
下面的 id 会跟着自动生成。`},{target:'[data-workbench-row="new-id"]',title:"id",text:`项目的英文代号，只能用小写字母、数字和“-”，创建后不能改。
一般用自动生成的就行；名字是中文时生成不了，自己写一个，比如 sales-weekly。`},{target:'[data-workbench-row="new-code"], [data-workbench-row="new-summary"]',all:!0,title:"编号和职责（可选）",text:`编号如 S07，显示在卡片角上，方便称呼（“派给 S07”）。
职责用一句话说清这个项目管什么，AI 每次开场都会读到。`},{target:'[data-workbench-row="new-color"]',title:"颜色",text:"选一个好认的颜色，卡片和页签会用它。"},{target:"[data-workbench-new-submit]",until:"[data-workbench-page]",title:"点“创建”",text:"插件会建好项目目录和记忆文件，然后直接带你进项目页。"},{target:"[data-workbench-fill]",until:"[data-workbench-fill-result], [data-workbench-fill-draft]",title:"让项目经理补全",text:`点这个按钮，项目经理会按名称和职责起草背景、场景、待办和铁律。
它先写成草稿给你看，不会直接改项目。`},{target:'[data-workbench-page] [data-workbench-panel="chat"]',title:"跟项目经理说清楚",text:"右边能看到它在起草。它会列出拿不准的问题，在这里回答；想改哪里也直接说，它会改草稿。"},{target:"[data-workbench-fill-draft]",fallback:"[data-workbench-page] [data-workbench-left]",title:"看草稿，点采纳",text:`草稿写好后出现在左边“概览”最上面。看过没问题点“采纳，写进项目”，插件把它写进项目信息、定位卡和各自宪法。
以后每次开场，项目经理都记得这些。新项目就建好了。`}]},import:{name:"导入（迁移）老项目",steps:[mt,{target:"[data-workbench-import-open]",until:"[data-workbench-import]",title:"点“导入项目”",text:`点亮的这个按钮，点一下。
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
点岗位可以看它的职责和进展。`},{target:'[data-workbench-page] [data-workbench-panel="chat"]',title:"也可以让项目经理决定",text:"不确定交给谁，就直接跟项目经理说事情，它会自己判断交给哪个岗位。"}]},dispatch:{name:"让全局会话派活",steps:[mt,{target:'[data-workbench-hub-dock="open"]',fallback:"[data-workbench-hub-toggle]",until:'[data-workbench-hub-dock="open"]',title:"打开全局会话",text:"全局会话在首页右边。看不到的话，点顶栏亮着的“显示全局会话”。"},{target:'[data-workbench-hub-dock="open"] [data-composer-card]',fallback:'[data-workbench-hub-dock="open"]',title:"派单：马上让项目去做",text:`在这里输入，比如：
“派给 S02：出本周周报，周五前给我”
全局会话会马上叫醒 S02 的项目经理去做，做完它会回来向你汇报。`},{target:'[data-workbench-hub-dock="open"] [data-composer-card]',fallback:'[data-workbench-hub-dock="open"]',title:"通知：不打扰，下次带上",text:`只是告诉一声，比如：
“告诉 S03：素材已经放进共享盘了”
不会打断它，等它下次干活时自动带上。说不清是派单还是通知时，全局会话会先问你。`},{target:"[data-workbench-hero]",title:"结果在哪看",text:`项目做完会回报给全局会话；卡住需要你决定的，会出现在“等你拍板”。
同一件事来回最多 3 条，防止项目之间来回打转。`}]}},Lo=["create","import","roles","dispatch"];function wa(a){const n=a.getBoundingClientRect();return n.width>0&&n.height>0&&getComputedStyle(a).visibility!=="hidden"}function ha(a,n){for(const o of[a.target,a.fallback]){if(!o||n===null)continue;const r=[...n.querySelectorAll(o)].filter(wa);if(r.length>0)return a.all?r:[r[0]]}return[]}const oe=(()=>{let a={tour:null,steps:[],step:0},n="home";const o=new Set,r=()=>{for(const d of o)d()},s=()=>{try{return JSON.parse(localStorage.getItem(ba)||"{}")||{}}catch{return{}}},i=d=>{try{localStorage.setItem(ba,JSON.stringify({...s(),...d}))}catch{}},l=()=>document.querySelector('[data-dsh-plugin="workbench"] .wb');return{get:()=>a,subscribe:d=>(o.add(d),()=>{o.delete(d)}),seen:s,get page(){return n},set page(d){n=d},start:d=>{const c=Ke[d],m=l(),b=c.page===void 0?c.steps:c.steps.filter(g=>!g.optional||ha(g,m).length>0);a={tour:d,steps:b,step:0},r()},go:d=>{if(!(a.tour===null||d===a.step)){if(d>=a.steps.length){oe.finish(!1);return}a={...a,step:d},r()}},finish:d=>{const c=a.tour===null?void 0:Ke[a.tour];c!==void 0&&c.page!==void 0&&i(d?{home:!0,project:!0}:{[c.page]:!0}),a={tour:null,steps:[],step:0},r()}}})();me.push(`
.wb .wb-guide { position: absolute; inset: 0; z-index: 60; pointer-events: none; }
.wb .wb-guide-dim { position: absolute; inset: 0; background: rgba(2, 5, 12, 0.62); }
.wb .wb-guide-dim.wait { background: rgba(2, 5, 12, 0.35); }
.wb .wb-guide-spot {
  position: absolute; border-radius: var(--wb-radius-s); box-shadow: 0 0 0 200vmax rgba(2, 5, 12, 0.62), 0 0 ${t(1.2)} ${t(.1)} var(--wb-accent);
  outline: 2px solid var(--wb-accent); outline-offset: 0; transition: left .25s, top .25s, width .25s, height .25s;
  animation: wb-guide-pulse 1.6s ease-in-out infinite;
}
@keyframes wb-guide-pulse { 50% { outline-color: color-mix(in srgb, var(--wb-accent) 45%, transparent); } }
.wb .wb-guide-card {
  position: absolute; pointer-events: auto; box-sizing: border-box; display: flex; flex-direction: column; gap: ${t(.6)};
  padding: ${t(1)} ${t(1.1)} ${t(.9)}; border-radius: var(--wb-radius-s); background: var(--wb-solid); color: var(--wb-text);
  border: 1px solid color-mix(in srgb, var(--wb-accent) 55%, var(--wb-line)); box-shadow: 0 ${t(1)} ${t(3)} rgba(0, 0, 0, 0.6);
  transition: left .25s, top .25s;
}
.wb .wb-guide-card .count { font-size: ${t(.75)}; color: var(--wb-accent); letter-spacing: 0.04em; }
.wb .wb-guide-card h3 { margin: 0; font-size: ${t(1.1)}; font-weight: 680; line-height: 1.35; }
.wb .wb-guide-card p { margin: 0; font-size: ${t(.9)}; line-height: 1.7; color: var(--wb-text); white-space: pre-line; }
.wb .wb-guide-card .wait { display: flex; align-items: center; gap: ${t(.35)}; font-size: ${t(.8)}; color: var(--wb-accent); }
.wb .wb-guide-card .wait i { width: ${t(.5)}; height: ${t(.5)}; border-radius: 50%; background: var(--wb-accent); animation: wb-guide-pulse 1.2s ease-in-out infinite; }
.wb .wb-guide-dots { display: flex; gap: ${t(.3)}; flex-wrap: wrap; }
.wb .wb-guide-dots i { width: ${t(.45)}; height: ${t(.45)}; border-radius: 50%; background: var(--wb-line-2); }
.wb .wb-guide-dots i.on { background: var(--wb-accent); box-shadow: 0 0 ${t(.4)} var(--wb-accent); }
.wb .wb-guide-actions { display: flex; align-items: center; gap: ${t(.45)}; margin-top: ${t(.2)}; }
.wb .wb-guide-actions .skip { margin-right: auto; background: none; border: none; padding: 0; font: inherit; font-size: ${t(.8)}; color: var(--wb-muted); cursor: pointer; }
.wb .wb-guide-actions .skip:hover { color: var(--wb-text); text-decoration: underline; }
.wb .wb-guide-menu { position: relative; display: inline-flex; }
.wb .wb-guide-pop {
  position: absolute; right: 0; top: calc(100% + ${t(.4)}); z-index: 70; min-width: ${t(15)}; display: flex; flex-direction: column; gap: ${t(.15)};
  padding: ${t(.45)}; border-radius: var(--wb-radius-s); background: var(--wb-solid); border: 1px solid var(--wb-line-2); box-shadow: 0 ${t(.8)} ${t(2.4)} rgba(0, 0, 0, 0.55);
}
.wb .wb-guide-pop .h { padding: ${t(.3)} ${t(.55)} ${t(.15)}; font-size: ${t(.72)}; color: var(--wb-faint); }
.wb .wb-guide-pop button {
  display: flex; flex-direction: column; align-items: flex-start; gap: ${t(.1)}; width: 100%; padding: ${t(.45)} ${t(.55)}; border: none; border-radius: ${t(.4)};
  background: none; color: var(--wb-text); font: inherit; font-size: ${t(.86)}; text-align: left; cursor: pointer;
}
.wb .wb-guide-pop button:hover, .wb .wb-guide-pop button:focus-visible { background: var(--wb-hover); outline: none; }
.wb .wb-guide-pop button small { font-size: ${t(.74)}; color: var(--wb-muted); }
`);function Ho(a,n){for(let o=a.parentElement;o!==null&&o!==n;o=o.parentElement){const r=getComputedStyle(o);if(!/(auto|scroll)/.test(r.overflowY)||o.scrollHeight<=o.clientHeight)continue;const s=o.getBoundingClientRect(),i=a.getBoundingClientRect();if(i.top>=s.top&&i.bottom<=s.bottom)continue;const l=Math.max(16,(s.height-i.height)/2);o.scrollTo({top:Math.max(0,o.scrollTop+i.top-s.top-l),behavior:"smooth"})}}function Bo({page:a,ready:n}){const o=ye(oe.subscribe,oe.get),r=Z.useRef(null),s=Z.useRef(null),[i,l]=x(null),[d,c]=x({w:0,h:0,card:200});oe.page=a;const m=o.tour===null?void 0:Ke[o.tour];K(()=>{if(!n||o.tour!==null||oe.seen()[a])return;const I=setTimeout(()=>{oe.get().tour===null&&!oe.seen()[a]&&oe.start(a)},800);return()=>clearTimeout(I)},[a,n,o.tour]),K(()=>{m!==void 0&&m.page!==void 0&&m.page!==a&&oe.finish(!1)},[a]);const b=o.tour===null?void 0:o.steps[o.step];if(K(()=>{if(b===void 0)return;let I=!1;const k=Date.now(),C=()=>{const N=r.current;if(N===null)return;const T=N.parentElement;if(b.until&&T!==null&&[...T.querySelectorAll(b.until)].some(wa)){oe.go(o.step+1);return}const A=N.getBoundingClientRect(),W=ha(b,T);if(b.optional&&W.length===0&&Date.now()-k>1e3){oe.go(o.step+1);return}!I&&W.length>0&&(I=!0,Ho(W[0],T));let R=null;if(W.length>0){const D=W.map(O=>O.getBoundingClientRect()),B=Math.max(A.left,Math.min(...D.map(O=>O.left))),U=Math.max(A.top,Math.min(...D.map(O=>O.top))),E=Math.min(A.right,Math.max(...D.map(O=>O.right))),_=Math.min(A.bottom,Math.max(...D.map(O=>O.bottom)));E>B&&_>U&&(R={x:B-A.left,y:U-A.top,w:E-B,h:_-U})}l(D=>D===null&&R===null||D!==null&&R!==null&&D.x===R.x&&D.y===R.y&&D.w===R.w&&D.h===R.h?D:R);const M=s.current===null?200:s.current.offsetHeight;c(D=>D.w===A.width&&D.h===A.height&&D.card===M?D:{w:A.width,h:A.height,card:M})};C();const z=setInterval(C,200);return()=>clearInterval(z)},[o.tour,o.step]),b===void 0)return e("div",{ref:r,className:"wb-guide","aria-hidden":!0});const g=o.step===o.steps.length-1,h=!!b.until,u=6,w=14,p=12,v=Math.max(220,Math.min(380,d.w-p*2)),y=d.card;let $;if(i===null)$={left:(d.w-v)/2,top:Math.max(p,(d.h-y)/2)};else{const I=C=>Math.max(p,Math.min(d.w-v-p,C)),k=C=>Math.max(p,Math.min(d.h-y-p,C));i.y+i.h+u+w+y<=d.h-p?$={left:I(i.x),top:i.y+i.h+u+w}:i.y-u-w-y>=p?$={left:I(i.x),top:i.y-u-w-y}:i.x+i.w+u+w+v<=d.w-p?$={left:i.x+i.w+u+w,top:k(i.y)}:i.x-u-w-v>=p?$={left:i.x-u-w-v,top:k(i.y)}:$={left:I(i.x+i.w-v),top:k(i.y+i.h-y-p)}}return e("div",{ref:r,className:"wb-guide","data-workbench-guide-layer":o.tour,"data-workbench-guide-step":String(o.step)},i===null?e("div",{className:`wb-guide-dim${h?" wait":""}`}):e("div",{className:"wb-guide-spot",style:{left:i.x-u,top:i.y-u,width:i.w+u*2,height:i.h+u*2}}),e("div",{ref:s,className:"wb-guide-card",role:"dialog","aria-label":`引导：${b.title}`,style:{left:$.left,top:$.top,width:v}},e("span",{className:"count"},`${m.name} · ${o.step+1} / ${o.steps.length}`),e("h3",null,b.title),e("p",null,b.text),h?e("span",{className:"wait"},e("i"),"照着做完，引导会自动往下走"):null,e("div",{className:"wb-guide-actions"},g?e("span",{className:"skip"}):e("button",{type:"button",className:"skip",onClick:()=>oe.finish(!0),"data-workbench-guide-skip":"",title:m.page===void 0?"结束这个引导":"关掉引导，首页和项目页都不再自动出现；点顶栏“引导”还能再看"},m.page===void 0?"结束引导":"跳过引导"),e("span",{className:"wb-guide-dots","aria-hidden":!0},...o.steps.map((I,k)=>e("i",{key:k,className:k===o.step?"on":""}))),o.step>0?e(S,{onClick:()=>oe.go(o.step-1),attrs:{"data-workbench-guide-prev":""}},"上一步"):null,e(S,{primary:!h,onClick:()=>g?oe.finish(!1):oe.go(o.step+1),attrs:{"data-workbench-guide-next":""},title:h?"已经做过这一步，或者想先往下看":void 0},g?"完成":h?"跳过这步":"下一步"))))}function Uo(){const[a,n]=x(!1),o=Z.useRef(null);K(()=>{if(!a)return;const i=d=>{o.current!==null&&!o.current.contains(d.target)&&n(!1)},l=d=>{d.key==="Escape"&&n(!1)};return document.addEventListener("pointerdown",i,!0),document.addEventListener("keydown",l),()=>{document.removeEventListener("pointerdown",i,!0),document.removeEventListener("keydown",l)}},[a]);const r=i=>{n(!1),oe.start(i)},s={create:"从零开始一个项目，填表、创建、交代背景",import:"把电脑上或 git 上的老项目搬进来，再让 AI 入职",roles:"给项目加“文案”“数据”这类分工，用 @ 交派",dispatch:"在全局会话里派单或通知，让项目去做事"};return e("span",{ref:o,className:"wb-guide-menu"},e(S,{onClick:()=>n(!a),title:"一步步带你用：这个页面有什么，以及新建、导入、分岗位、派活怎么做",attrs:{"data-workbench-guide":"","aria-expanded":a,"aria-haspopup":"menu"}},e(j,{name:"info",size:"1em"}),"引导"),a?e("div",{className:"wb-guide-pop",role:"menu","data-workbench-guide-menu":""},e("span",{className:"h"},"这个页面"),e("button",{type:"button",role:"menuitem",onClick:()=>r(oe.page),"data-workbench-guide-start":oe.page},Ke[oe.page].name,e("small",null,oe.page==="home"?"首页上每块是什么、怎么用":"项目页上每块是什么、怎么用")),e("span",{className:"h"},"跟着做"),...Lo.map(i=>e("button",{key:i,type:"button",role:"menuitem",onClick:()=>r(i),"data-workbench-guide-start":i},Ke[i].name,e("small",null,s[i])))):null)}function jo(){const{theme:a,zoom:n}=Te(),[o,r]=x(!1),s=Z.useRef(null);return K(()=>{if(!o)return;const i=d=>{s.current!==null&&!s.current.contains(d.target)&&r(!1)},l=d=>{d.key==="Escape"&&r(!1)};return document.addEventListener("pointerdown",i,!0),document.addEventListener("keydown",l),()=>{document.removeEventListener("pointerdown",i,!0),document.removeEventListener("keydown",l)}},[o]),e("span",{ref:s,className:"wb-display","data-workbench-display":""},e("button",{type:"button",className:`wb-btn wb-display-btn${o?" on":""}`,"aria-expanded":o,"aria-haspopup":"dialog",title:`设置：界面风格与字号（当前${rt.find(i=>i.id===a)?.name??""} · ${n}%）`,onClick:()=>r(!o)},e(j,{name:"sliders",size:t(.95)}),"设置",n===100?null:e("span",{className:"v"},`· ${n}%`)),o?e("div",{className:"wb-display-pop wb-glass",role:"dialog","aria-label":"设置",style:n===100?void 0:{zoom:100/n}},e("div",{className:"wb-display-h"},e("b",null,"风格"),e("span",{className:"en"},"STYLE")),e("div",{className:"wb-display-themes"},...rt.map(i=>e("button",{key:i.id,type:"button",className:`wb-theme-card${a===i.id?" on":""}`,"data-theme-option":i.id,"aria-pressed":a===i.id,onClick:()=>Re.set({theme:i.id})},e("span",{className:`wb-theme-swatch ${i.id}`,"aria-hidden":!0},e("i"),e("i"),e("i")),e("b",null,i.name),e("small",null,i.hint)))),e("div",{className:"wb-display-h"},e("b",null,"字号"),e("span",{className:"en"},"FONT SCALE"),e("span",{className:"val"},`${n}%`)),e("input",{type:"range",min:50,max:200,step:5,value:n,"aria-label":"字号",style:{"--p":`${(n-50)/150*100}%`},onChange:i=>Re.set({zoom:Number(i.target.value)})}),e("div",{className:"wb-display-scale","aria-hidden":!0},...["50%","100%","150%","200%"].map(i=>e("span",{key:i},i))),e("div",{className:"wb-display-presets"},...to.map(i=>e("button",{key:i,type:"button",className:i===n?"on":"",onClick:()=>Re.set({zoom:i})},i))),e("div",{className:"wb-display-foot"},e("span",null,"整个工作台按比例缩放 · 只记在本浏览器"),e(S,{onClick:()=>Re.set({zoom:100}),disabled:n===100,attrs:{"data-workbench-zoom-reset":""}},"恢复 100%")),e("div",{className:"wb-display-h"},e("b",null,"通知"),e("span",{className:"en"},"NOTICES")),e(Io,null),e("div",{className:"wb-display-h"},e("b",null,"git"),e("span",{className:"en"},"SYNC")),e(Do,null),e("div",{className:"wb-display-h"},e("b",null,"工作台目录"),e("span",{className:"en"},"LOCATION")),e(Ko,null),e("div",{className:"wb-display-h"},e("b",null,"系统通知"),e("span",{className:"en"},"ALERTS")),e(Go,null),e("div",{className:"wb-display-h"},e("b",null,"诊断"),e("span",{className:"en"},"DIAGNOSTICS")),e(Fo,null)):null)}function Fo(){const[a,n]=x({}),o=async()=>{n({busy:!0});try{const s=await F(Cn,{method:"POST",body:JSON.stringify({reveal:!0})});n({result:s})}catch(s){n({error:s instanceof Error?s.message:String(s)})}},r=a.result;return e("div",{className:"wb-relocate","data-workbench-diagnostics":""},e("div",{className:"row"},e("span",{className:"hint",style:{flex:1}},"遇到问题时导出一份，发给帮你看问题的人。里面有版本、配置、体检结果和 dsh 的崩溃报告，不含会话内容，疑似密钥的值会遮掉。"),e(S,{onClick:()=>{o()},disabled:a.busy===!0,attrs:{"data-workbench-diagnostics-run":""}},a.busy?"生成中…":"导出诊断包")),r?e("div",{className:"msg ok","data-workbench-diagnostics-result":""},r.revealed?"已生成，文件夹已经打开：":"已生成：",e("code",null,r.canReveal?r.file:`工作台目录/${r.relative}`),r.revealed?null:r.canReveal?"（在文件管理器里按这个路径找）":"（在电脑上的工作台目录里找）"):null,a.error?e("div",{className:"msg err"},a.error):null)}function Wo(a){return a>=1024**3?`${(a/1024**3).toFixed(1)} GB`:`${Math.max(1,Math.round(a/1024**2))} MB`}function Ko(){const[a,n]=x(void 0),[o,r]=x(!1),[s,i]=x(""),[l,d]=x(void 0),[c,m]=x({busy:void 0,message:void 0,failed:!1,armed:!1,started:!1});K(()=>{let w=!0;return F($n).then(p=>{w&&(n(p),p.suggestions&&p.suggestions[0]&&i(p.suggestions[0].path))}).catch(p=>{w&&m(v=>({...v,message:`读取失败：${p instanceof Error?p.message:String(p)}`,failed:!0}))}),()=>{w=!1}},[]),K(()=>{if(!c.armed)return;const w=setTimeout(()=>m(p=>({...p,armed:!1})),6e3);return()=>clearTimeout(w)},[c.armed]);const b=async(w=s)=>{m(p=>({...p,busy:"check",message:void 0,failed:!1,armed:!1})),d(void 0);try{const p=await F(xn,{method:"POST",body:JSON.stringify({target:w})});p.target&&p.target!==w&&i(p.target),d(p),m(v=>({...v,busy:void 0}))}catch(p){m(v=>({...v,busy:void 0,message:p instanceof Error?p.message:String(p),failed:!0}))}},g=async()=>{try{const w=await We();if(!w)return;const p=String(w).replace(/[\\/]+$/,""),v=/(^|[\\/])DSH工作台$/.test(p)?p:`${p}\\DSH工作台`;i(v),await b(v)}catch(w){m(p=>({...p,message:w instanceof Error?w.message:String(w),failed:!0}))}},h=async()=>{if(!c.armed){m(w=>({...w,armed:!0}));return}m(w=>({...w,busy:"start",armed:!1,message:void 0,failed:!1}));try{const w=await F(Nn,{method:"POST",body:JSON.stringify({target:l.target})});m(p=>({...p,busy:void 0,started:!0,message:`迁移助手已启动（会话 ${w.sessions} 个会跟着搬）。dsh 几秒后会关闭，弹出的窗口里能看到进度，完成后 dsh 会自动重新打开。`}))}catch(w){m(p=>({...p,busy:void 0,message:w instanceof Error?w.message:String(w),failed:!0}))}},u=a?a.root:void 0;return e("div",{className:"wb-relocate","data-workbench-relocate":""},e("div",null,"现在在 ",u===void 0?"…":e("code",null,u)),a===void 0||a.available?o?e(Z.Fragment,null,e("div",{className:"hint"},"整个工作台目录连同各项目的会话一起搬到新位置。可以直接粘贴路径（带引号、用 / 都行）；填的是一个盘或已经有文件的文件夹时，工作台放在它下面的 DSH工作台 里。旧目录会改名留着，确认没问题后自己删。"),e("div",{className:"row"},e("input",{value:s,placeholder:"例如 D:\\DSH工作台","aria-label":"新位置",disabled:c.busy!==void 0||c.started,onChange:w=>{i(w.target.value),d(void 0)},onKeyDown:w=>{w.key==="Enter"&&s.trim()!==""&&b()}}),e(S,{onClick:()=>{b()},disabled:s.trim()===""||c.busy!==void 0||c.started,attrs:{"data-workbench-relocate-check":""}},c.busy==="check"?"检查中…":"检查")),We?e("div",{className:"row"},e(S,{onClick:()=>{g()},disabled:c.busy!==void 0||c.started,attrs:{"data-workbench-relocate-picker":""}},"用系统选择框选位置…"),e("span",{className:"hint",style:{flex:1}},"选一个文件夹（或一个盘），工作台放在它下面的 DSH工作台 里")):null,a&&a.suggestions.length>0?e("div",{className:"chips"},...a.suggestions.map(w=>e("button",{key:w.path,type:"button",disabled:c.started,onClick:()=>{i(w.path),d(void 0)}},`${w.path}（剩 ${Wo(w.free)}）`))):null,l===void 0?null:e("div",{className:"facts","data-workbench-relocate-facts":l.ok?"ok":"blocked"},l.placed?e("div",{key:"placed"},`这个位置已经有文件（或是一个盘），工作台会放在它下面：${l.target}`):null,l.size===void 0?null:`要搬 ${l.files} 个文件、${l.size}；目标盘剩 ${l.free??"未知"}；会话 ${l.sessions} 个、工作区 ${l.workspaces} 个会跟着改路径。`,...(l.problems||[]).map(w=>e("div",{key:w,className:"msg err"},w))),l&&l.ok&&!c.started?e(S,{primary:!0,disabled:c.busy!==void 0,onClick:()=>{h()},attrs:{"data-workbench-relocate-start":c.armed?"armed":""},title:"dsh 会关闭，迁移完成后自动重新打开"},c.busy==="start"?"启动中…":c.armed?"再点一次确认：dsh 会关闭再自动打开":"开始迁移"):null):e("div",{className:"row"},e("span",{className:"hint",style:{flex:1}},"放在 C 盘、空间紧张时，可以整体搬到别的盘，会话也跟着走。"),e(S,{onClick:()=>r(!0),disabled:a===void 0,attrs:{"data-workbench-relocate-open":""}},"迁移到别的位置…")):e("div",{className:"hint"},a.reason),c.message===void 0?null:e("div",{className:c.failed?"msg err":"msg ok","data-workbench-relocate-result":""},c.message))}function ua({result:a,onDone:n}){const[o,r]=x(!1);if(!a)return null;const s=a.status==="done",i=async()=>{r(!0);try{await F(Sn,{method:"POST",body:JSON.stringify({id:a.id})})}catch{}r(!1),n()},l=s?[`工作台目录已经搬到 ${a.to}，${a.sessions} 个会话、${a.workspaces} 个工作区跟着改好了路径。`,a.archived?`旧目录改名为 ${a.archived}，确认各项目和会话都正常后可以删掉它。`:null,a.rewritten&&a.rewritten.length>0?`工作台文件里写着旧路径的 ${a.rewritten.length} 处已改成新路径。`:null,...a.warnings||[]]:[a.status==="rolled-back"?`迁移中途出错，已经恢复到迁移前：${a.error}`:`迁移没有进行：${a.error}`,...(a.restoreProblems||[]).map(d=>`恢复时没做完：${d}`),`详细过程见 ${a.log}`];return e("div",{"data-workbench-relocate-banner":a.status,style:{marginBottom:12}},e(ce,{dataKey:"relocate",accent:s?f.ok:f.error,title:s?"工作台目录已迁移":"工作台目录没有迁移",actions:e(S,{onClick:()=>{i()},disabled:o},"知道了")},e("div",{style:{padding:"10px 14px",display:"flex",flexDirection:"column",gap:4,fontSize:12,lineHeight:1.6,color:f.muted}},...l.filter(Boolean).map((d,c)=>e("div",{key:c},d)))))}const Jo=5e3,pt="dsh-workbench.notify",qo=2*3600*1e3,Ne=(()=>{let a={seq:0,waiting:[],events:[],sessions:{},dismissed:Number(sessionStorage.getItem("dsh-workbench.attention-dismissed")||0)};const n=new Set;return{get:()=>a,subscribe:o=>(n.add(o),()=>{n.delete(o)}),set:o=>{a={...a,...o};for(const r of n)r()},dismiss:()=>{sessionStorage.setItem("dsh-workbench.attention-dismissed",String(a.seq)),Ne.set({dismissed:a.seq})}}})();function ma(){return typeof Notification<"u"&&Notification.permission==="granted"&&localStorage.getItem(pt)==="on"}function ft(a,n,o){return a==="waiting"?n==="approval"?`等你确认${o?`（${o}）`:""}`:"在问你问题，等你回答":a==="error"?`出错停下了${o?`：${o}`:""}`:"这一轮跑完了"}function Yo(a){let n=!1,o=!1,r;const s=async()=>{try{const i=Ne.get().seq,l=await F(`${zn}?since=${o?i:0}`);if(n)return;const d=o?Ne.get().events:[],c=o?l.events.filter(b=>b.seq>i):[],m=l.seq<i;if(Ne.set({seq:l.seq,waiting:l.waiting,events:m||!o?l.events:[...d,...c].slice(-50),sessions:{...Ne.get().sessions,...l.sessions},...m?{dismissed:0}:{}}),o&&!m&&ma()&&(document.hidden||!document.hasFocus()))for(const b of c){const g=(l.sessions[b.sessionId]||{}).label||"工作台会话";try{const h=new Notification(`DSH 工作台 · ${g}`,{body:ft(b.kind,b.wait,b.detail),tag:`dsh-workbench-${b.sessionId}`});h.onclick=()=>{window.focus(),a(),h.close()}}catch(h){console.warn("[dsh-workbench] notification failed:",h)}}o=!0}catch{}n||(r=setTimeout(()=>{s()},Jo))};return s(),()=>{n=!0,clearTimeout(r)}}function pa({onEnter:a}){const n=ye(Ne.subscribe,Ne.get),[,o]=x(0);K(()=>{const c=setInterval(()=>o(m=>m+1),6e4);return()=>clearInterval(c)},[]);const r=Date.now(),s=new Set(n.waiting.map(c=>c.sessionId)),i=[],l=new Set;for(const c of[...n.events].reverse())c.kind==="waiting"||c.seq<=n.dismissed||s.has(c.sessionId)||l.has(c.sessionId)||r-Date.parse(c.at)>qo||(l.add(c.sessionId),i.push(c));if(n.waiting.length===0&&i.length===0)return null;const d=(c,m,b,g,h)=>{const u=n.sessions[m]||{};return e("div",{key:c,className:"wb-attention-row","data-workbench-attention-row":b},e("span",{className:`wb-led${b==="warn"?" blink":""}`,style:{"--t":b==="warn"?"var(--wb-warn)":b==="err"?"var(--wb-err)":"var(--wb-ok)"},"aria-hidden":!0}),e("b",null,u.label||"工作台会话"),e("span",{className:"wb-clamp1",style:{flex:1}},g),e("span",{className:"when"},Ee(Date.parse(h))),u.projectId?e(S,{onClick:()=>a(u.projectId)},"进入项目"):null)};return e("div",{"data-workbench-attention":"",style:{marginBottom:12}},e(ce,{dataKey:"attention",accent:n.waiting.length>0?f.warn:f.ok,title:n.waiting.length>0?`${n.waiting.length} 个会话在等你`:"刚结束的会话",actions:i.length>0?e(S,{onClick:()=>Ne.dismiss()},"知道了"):null},e("div",{className:"wb-attention"},...n.waiting.map(c=>d(`w-${c.sessionId}`,c.sessionId,"warn",ft("waiting",c.kind,c.tool),c.since)),...i.map(c=>d(`e-${c.seq}`,c.sessionId,c.kind==="error"?"err":"ok",ft(c.kind,c.wait,c.detail),c.at)))))}function Go(){const a=typeof Notification<"u",[n,o]=x(()=>ma()),[r,s]=x(void 0),i=async()=>{if(n){localStorage.setItem(pt,"off"),o(!1),s(void 0);return}if((Notification.permission==="granted"?"granted":await Notification.requestPermission())!=="granted"){s("浏览器没有允许通知：在地址栏左边的网站设置里把“通知”改成允许，再点一次。");return}localStorage.setItem(pt,"on"),o(!0),s("已开启。工作台的会话等你确认、问你问题、跑完或出错时，窗口不在前台就会弹系统通知。");try{new Notification("DSH 工作台",{body:"系统通知已开启"})}catch{}};return e("div",{className:"wb-relocate","data-workbench-notify":n?"on":"off"},e("div",{className:"row"},e("span",{className:"hint",style:{flex:1}},a?"会话等你确认、问你问题、跑完或出错时弹系统通知（窗口在前台时只在首页显示）。只对这个浏览器生效。":"这个浏览器不支持系统通知；首页仍会显示等你的会话。"),a?e(S,{onClick:()=>{i()},attrs:{"data-workbench-notify-toggle":""}},n?"关闭":"开启"):null),r===void 0?null:e("div",{className:"msg ok"},r))}function fa({backups:a}){const[n,o]=a,[r,s]=x({busy:!1,message:void 0,failed:!1}),i=async()=>{s({busy:!0,message:void 0,failed:!1});try{const d=await F(bn,{method:"POST",body:"{}"});s({busy:!1,message:`已备份到 _backup/${d.name}（${d.manifest.files} 个文件，${(d.manifest.bytes/1024).toFixed(0)}KB）`,failed:!1}),await o()}catch(d){s({busy:!1,message:`备份失败：${d instanceof Error?d.message:String(d)}`,failed:!0})}},l=n.backups&&n.backups[0];return e("div",{"data-workbench-backup":"",style:{display:"flex",flexDirection:"column",gap:8,fontSize:12,color:f.muted}},e("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}},e("span",null,n.error?`读取备份失败：${n.error}`:n.backups===void 0?"…":l?`最近：${l.name} · ${l.files} 个文件 · ${new Date(l.createdAt).toLocaleString()}`:"还没有备份"),r.message===void 0?null:e("span",{style:{color:r.failed?f.error:f.ok}},r.message),e("span",{style:{flex:1}}),e(S,{onClick:()=>{i()},disabled:r.busy,title:"复制 hub、ledger、health 和各项目的 .workbench、AGENTS.md、技能到 _backup/（不含项目工作文件）"},r.busy?"备份中…":"立即备份")),n.backups&&n.backups.length>1?e("div",{style:{display:"flex",flexDirection:"column",gap:2}},...n.backups.slice(1,6).map(d=>e("div",{key:d.name,style:{color:f.faint,fontFamily:dt,fontSize:11}},`${d.name} · ${d.files} 个文件 · ${new Date(d.createdAt).toLocaleString()}`))):null)}const Vo=[{key:"title",label:"标题",required:!0,rows:1},{key:"entries",label:"归档条目",rows:1},{key:"nature",label:"失控定性",rows:1},{key:"rounds",label:"轮数",rows:1},{key:"cost",label:"代价",rows:2},{key:"rootCause",label:"根因",required:!0,rows:2},{key:"countermeasure",label:"对策",required:!0,rows:2}];function ga({projects:a}){const[n,o]=x({incidents:void 0,error:void 0}),[r,s]=x(!1),[i,l]=x(!1),[d,c]=x({}),[m,b]=x(!1),[g,h]=x(void 0),[u,w]=x(void 0),[p,v]=x(void 0),y=ge(async()=>{try{const N=await F(It);o({incidents:N.incidents,error:void 0})}catch(N){o({incidents:void 0,error:N instanceof Error?N.message:String(N)})}},[]);K(()=>{y()},[y]);const $=async()=>{b(!0),h(void 0);try{await F(sn,{method:"POST",body:JSON.stringify(d)}),c({}),l(!1),await y()}catch(N){h(N instanceof Error?N.message:String(N))}finally{b(!1)}},I=async()=>{if(u!==void 0){b(!0),v(void 0);try{await F(ln,{method:"POST",body:JSON.stringify({id:u.id,where:u.where})}),w(void 0),await y()}catch(N){v(N instanceof Error?N.message:String(N))}finally{b(!1)}}},k=n.incidents||[],C=k.filter(N=>!N.landed).length,z=N=>{const T=a.find(A=>A.id===N);return T?T.name:N};return e("div",{"data-workbench-incidents":""},e("div",{style:{display:"flex",alignItems:"center",gap:8}},e("span",{style:{fontWeight:600,fontSize:13}},"事故复盘台账"),e("span",{style:{fontSize:12,color:f.muted}},n.incidents===void 0?n.error?`读取失败：${n.error}`:"…":`${k.length} 条${C>0?`，${C} 条对策待落地`:""}`),e("span",{style:{flex:1}}),k.length===0?null:e(S,{onClick:()=>s(N=>!N)},r?"收起":"展开"),e(S,{onClick:()=>{l(N=>!N),h(void 0)}},i?"取消登记":"登记事故")),i?e("div",{style:{display:"grid",gridTemplateColumns:"90px 1fr",gap:"6px 8px",marginTop:10,fontSize:12,alignItems:"start"}},...Vo.flatMap(N=>[e("span",{key:`${N.key}-label`,style:{color:f.muted,paddingTop:4}},`${N.label}${N.required?" *":""}`),N.rows===1?e("input",{key:N.key,value:d[N.key]||"",onChange:T=>c({...d,[N.key]:T.target.value}),style:Se}):e("textarea",{key:N.key,rows:N.rows,value:d[N.key]||"",onChange:T=>c({...d,[N.key]:T.target.value}),style:{...Se,resize:"vertical"}})]),e("span",{style:{color:f.muted,paddingTop:4}},"相关项目"),e("select",{value:d.projectId||"",onChange:N=>c({...d,projectId:N.target.value||void 0}),style:Se},e("option",{value:""},"（不限）"),...a.map(N=>e("option",{key:N.id,value:N.id},N.name))),e("span",null),e("span",{style:{display:"flex",gap:8,alignItems:"center"}},e(S,{primary:!0,onClick:()=>{$()},disabled:m||!d.title||!d.rootCause||!d.countermeasure},m?"保存中…":"保存"),g===void 0?null:e("span",{style:{color:f.error}},g))):null,r||k.length>0&&k.length<=2?e("div",{style:{marginTop:8,display:"flex",flexDirection:"column",gap:8}},...k.map(N=>e("div",{key:N.id,"data-incident-landed":N.landed?"yes":"no",style:{fontSize:12,borderLeft:`3px solid ${N.landed?f.ok:f.warn}`,paddingLeft:8}},e("div",{style:{fontWeight:600}},`${N.title}`,e("span",{style:{fontWeight:400,color:f.faint}},` · ${new Date(N.at).toLocaleString()}${N.projectId?` · ${z(N.projectId)}`:""}`)),...[["归档条目",N.entries],["失控定性",N.nature],["轮数",N.rounds],["代价",N.cost],["根因",N.rootCause],["对策",N.countermeasure]].filter(([,T])=>T!==void 0&&T!=="").map(([T,A])=>e("div",{key:T,style:{color:f.muted,whiteSpace:"pre-wrap",wordBreak:"break-word"}},e("span",{style:{color:f.text}},`${T}：`),A)),e("div",{style:{display:"flex",alignItems:"center",gap:8,marginTop:4,flexWrap:"wrap"}},e("span",{style:{color:f.text}},"对策落地："),N.landed?e("span",{style:{color:f.ok}},`已落地 · ${N.landed.where} · ${new Date(N.landed.at).toLocaleDateString()}`):u!==void 0&&u.id===N.id?e(Z.Fragment,null,e("input",{autoFocus:!0,placeholder:"写进了哪里，例如：共同宪法第 6 条 / 技能 project-dispatch / 插件闸门",value:u.where,onChange:T=>w({id:N.id,where:T.target.value}),onKeyDown:T=>{T.key==="Enter"&&u.where.trim()!==""&&I()},style:{...Se,flex:1,minWidth:220}}),e(S,{primary:!0,disabled:m||u.where.trim()==="",onClick:()=>{I()}},m?"保存中…":"保存"),e(S,{onClick:()=>{w(void 0),v(void 0)}},"取消"),p===void 0?null:e("span",{style:{color:f.error}},p)):e(Z.Fragment,null,e("span",{style:{color:f.warn}},"待落地"),e(S,{onClick:()=>{w({id:N.id,where:""}),v(void 0)}},"标记已落地")))))):null)}let gt=null;function va(a){const[n,o]=x({files:void 0,error:void 0,loading:!0}),r=ge(async()=>{o(i=>({...i,loading:!0}));try{const i=await F(`${zt}?id=${encodeURIComponent(a)}`);o({files:i,error:void 0,loading:!1})}catch(i){o(l=>({...l,error:i instanceof Error?i.message:String(i),loading:!1}))}},[a]),s=ge(async()=>{try{const i=await F(`${zt}?id=${encodeURIComponent(a)}`);o(l=>l.loading||l.files!==void 0&&JSON.stringify(l.files)===JSON.stringify(i)?l:{files:i,error:void 0,loading:!1})}catch{}},[a]);return K(()=>{r()},[r]),K(()=>{const i=setInterval(()=>{s()},At),l=()=>{s()};return window.addEventListener(ke,l),()=>{clearInterval(i),window.removeEventListener(ke,l)}},[s]),[n,r]}const Xo={flex:1,minHeight:240,width:"100%",boxSizing:"border-box",resize:"none",padding:"8px 10px",font:"inherit",fontSize:12,lineHeight:1.6,fontFamily:"var(--dsw-font-mono, monospace)",border:`1px solid ${f.border}`,borderRadius:6,background:f.base,color:f.text,outline:"none"};function Qo(a){const n=[],o=[];let r=null;for(const s of a.replace(/^\uFEFF/,"").split(/\r?\n/)){const i=/^##\s+(.*)$/.exec(s);i?(r={title:i[1].trim(),body:[]},o.push(r)):/^#\s/.test(s)||(r?r.body:n).push(s)}return{intro:n.join(`
`).trim(),sections:o.map(s=>({title:s.title,body:s.body.join(`
`).trim()}))}}function ya(a){const n=a.split(/\r?\n/).map(d=>d.trim()).filter(d=>d!==""&&!/^\|?\s*:?-{2,}/.test(d)),o=d=>d.replace(/^([-*+]|\d+\.)\s+(\[[ xX]\]\s+)?/,"").replace(/^>\s*/,"").replace(/\*\*|`/g,"").replace(/^\||\|$/g,"").replace(/\s*\|\s*/g," · ").trim(),r=n.filter(d=>/^[-*+]\s+\[[ xX]\]/.test(d));if(r.length>0){const d=r.find(c=>/\[ \]/.test(c));return{text:d?o(d):"全部完成",badge:`${r.length-r.filter(c=>/\[ \]/.test(c)).length}/${r.length}`}}const s=n.filter(d=>d.startsWith("|")),i=n.filter(d=>/^([-*+]|\d+\.)\s/.test(d)),l=s.length>1?s[1]:n[0];return{text:l?o(l):"（空）",badge:s.length>1?`${s.length-1} 行`:i.length>1?`${i.length} 条`:null}}function vt(a,n){a(o=>{const r=new Set(o);return r.has(n)?r.delete(n):r.add(n),r})}function ka(a){const n=[];let o=null;for(const r of a.split(/\r?\n/)){if(!/^\s*\|/.test(r)){o=null;continue}if(/^\s*\|?\s*:?-{2,}/.test(r))continue;const s=ct(r);if(o===null){o=s;continue}const i=s[0]||"";if(!/\.[A-Za-z0-9]+$/.test(i))continue;const l=c=>o.findIndex(m=>c.test(m)),d=c=>c>=0&&s[c]?s[c]:void 0;n.push({name:i,topic:d(l(/主题|关键词|说明/)),path:d(l(/路径/))||i,date:d(l(/更新|日期/))})}return n}function $a(a){const n=String(a).replace(/\\/g,"/").replace(/^(\.\/)+/,"").replace(/^\.workbench\//,""),o=[];for(const r of`.workbench/${n}`.split("/"))r===""||r==="."||(r===".."?o.pop():o.push(r));return o.join("/")}const fe={memory:"项目信息.md",index:"_索引.md",panels:"工作台面板.json",card:"定位卡.md"};function yt({project:a,accent:n,filesState:o,reloadFiles:r}){const[s,i]=x("overview"),l=s==="overview"?"memory":s,[d,c]=x("rendered"),[m,b]=x(void 0),[g,h]=x({busy:!1,message:void 0,failed:!1});K(()=>{if(g.message===void 0||g.failed)return;const z=setTimeout(()=>h(N=>({...N,message:void 0})),6e3);return()=>clearTimeout(z)},[g.message,g.failed]);const u=()=>{const z=o.files?o.files[l]:void 0;z===void 0||z!==null&&z.truncated||(h({busy:!1,message:void 0,failed:!1}),b({file:l,text:z===null?"":z.text,hash:z===null?"":z.hash}))},w=async()=>{h({busy:!0,message:void 0,failed:!1});try{const z=await F(Et,{method:"POST",body:JSON.stringify({id:a.id,file:m.file,text:m.text,hash:m.hash})});b(void 0),h({busy:!1,message:z.warning?`已保存。${z.warning}`:"已保存",failed:!!z.warning}),await r()}catch(z){h({busy:!1,message:`保存失败：${z instanceof Error?z.message:String(z)}（你的修改还在编辑框里）`,failed:!0})}},[p,v]=x({busy:!1,message:void 0,failed:!1});K(()=>{if(p.message===void 0||p.failed)return;const z=setTimeout(()=>v(N=>({...N,message:void 0})),8e3);return()=>clearTimeout(z)},[p.message,p.failed]);const y=async()=>{v({busy:!0,message:void 0,failed:!1});try{const z=await F(Tt,{method:"POST",body:JSON.stringify({id:a.id})}),N=z.created?"已新建 _索引.md，":"",T=z.added>0?`${N}新增 ${z.added} 条（共 ${z.total} 份文档）`:`${N}已是最新（共 ${z.total} 份文档）`;v({busy:!1,message:T,failed:!1}),await r()}catch(z){v({busy:!1,message:`失败：${z instanceof Error?z.message:String(z)}`,failed:!0})}},$=o.files?o.files[l]:void 0,I=fe[l],k=m!==void 0,C=$&&$.truncated?"文件超过 256KB，请在编辑器里改":`在页面里直接改 ${I}；保存时如果 agent 刚改过这个文件，会提示你先刷新，不会覆盖`;return k?e(ce,{dataKey:"memory",accent:n,grow:!0,title:e("span",null,e("span",{style:{fontSize:10,fontWeight:700,color:"#fff",background:n,borderRadius:3,padding:"0 4px",marginRight:6}},"MD"),`编辑 ${fe[m.file]}`),actions:e("span",{style:{display:"flex",gap:6,alignItems:"center"}},e(S,{primary:!0,attrs:{"data-workbench-save":""},onClick:()=>{w()},disabled:g.busy},g.busy?"保存中…":"保存"),e(S,{onClick:()=>{b(void 0),h({busy:!1,message:void 0,failed:!1})},disabled:g.busy},"取消"))},e("div",{style:{flex:1,minHeight:0,display:"flex",flexDirection:"column",gap:6,padding:"8px 14px"}},g.message===void 0?null:e("div",{"data-workbench-save-result":"",style:{fontSize:12,color:g.failed?f.error:f.ok}},g.message),e("textarea",{"data-workbench-editor":m.file,value:m.text,spellCheck:!1,onChange:z=>{const N=z.target.value;b(T=>({...T,text:N}))},onKeyDown:z=>{(z.ctrlKey||z.metaKey)&&z.key==="s"&&(z.preventDefault(),w())},style:Xo}),e("div",{style:{fontSize:11,color:f.faint}},"Ctrl/⌘+S 保存。§0 当前交接 ≤4KB、全文 ≤25KB，超出部分移入 .workbench/归档/。"))):e(ce,{dataKey:"memory",accent:n,grow:!0,title:e("span",null,e("span",{style:{fontSize:10,fontWeight:700,color:"#fff",background:n,borderRadius:3,padding:"0 4px",marginRight:6}},"MD"),s==="overview"?"项目概览":I),actions:e("span",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}},e(Ze,{options:[{value:"overview",label:"概览"},{value:"memory",label:"项目信息"},{value:"card",label:"定位卡"},{value:"index",label:"索引"},...a.id==="hub"?[]:[{value:"panels",label:"面板"}]],value:s,onChange:i}),s==="overview"||s==="panels"?null:e(Ze,{options:[{value:"rendered",label:"渲染"},{value:"raw",label:"原文"}],value:d,onChange:c}),e(S,{attrs:{"data-workbench-edit":s},onClick:u,disabled:$===void 0||!!($&&$.truncated),title:C},"编辑"),s==="index"&&a.id!=="hub"?e(S,{attrs:{"data-workbench-index-skeleton":""},onClick:()=>{y()},disabled:p.busy,title:"把 .workbench/ 里未登记的文档补进 _索引.md，关键词留给 agent 填"},p.busy?"生成中…":"补登记"):null,e(S,{onClick:()=>{r()},disabled:o.loading,title:"重新读取文件"},o.loading?"…":e(j,{name:"refresh",size:12})))},e("div",{style:{flex:1,minHeight:0,overflow:"auto",padding:"8px 14px"}},g.message===void 0?null:e("div",{"data-workbench-save-result":"",style:{fontSize:12,marginBottom:6,color:g.failed?f.warn:f.ok}},g.message),s==="index"&&p.message!==void 0?e("div",{"data-workbench-index-skeleton-result":"",style:{fontSize:12,marginBottom:6,color:p.failed?f.error:f.ok}},p.message):null,o.error!==void 0?e("div",{style:{fontSize:12,color:f.error}},`读取失败：${o.error}`):null,o.files===void 0?e("div",{style:{fontSize:12,color:f.muted}},"加载中…"):$===null?e("div",{style:{fontSize:12,color:f.faint}},`（还没有 .workbench/${I}）`):s==="overview"?e(Ja,{key:a.id,text:$.text,accent:n}):e("div",null,e("div",{style:{fontSize:11,color:f.faint,marginBottom:6,fontFamily:dt}},`${$.path} · ${($.bytes/1024).toFixed(1)}KB${$.truncated?" · 只显示前 256KB":""} · AI 可读的纯文本`),d==="raw"||s==="panels"?e("pre",{style:{margin:0,fontSize:12,lineHeight:1.6,whiteSpace:"pre-wrap",wordBreak:"break-word",fontFamily:dt}},$.text):s==="index"?e(qa,{key:a.id,text:$.text,project:a,accent:n}):e(De,{text:$.text}))))}const Se={font:"inherit",fontSize:12,padding:"3px 6px",borderRadius:6,border:`1px solid ${f.border}`,background:f.base,color:f.text,outline:"none",boxSizing:"border-box"};function kt({project:a,accent:n,projects:o,filesState:r,reloadFiles:s,reloadOverview:i}){const l=r.files?r.files.memory:void 0,d=l?l.todos:[],[c,m]=x(!1),[b,g]=x(void 0),[h,u]=x(""),[w,p]=x(void 0),[v,y]=x(!1),[$,I]=x(!1),[k,C]=x({to:a.id,thread:"",text:"",direct:!1}),[z,N]=x(void 0),T=async O=>{m(!0),g(void 0);try{await O()}catch(H){g(H instanceof Error?H.message:String(H))}finally{m(!1)}},A=O=>T(async()=>{try{await F(nn,{method:"POST",body:JSON.stringify({id:a.id,hash:l.hash,...O})})}finally{await s(),i()}}),W=()=>{h.trim()===""||!l||A({action:"add",text:h}).then(()=>u(""))},R=()=>T(async()=>{const O=k.direct&&k.to!=="hub",H=await F(on,{method:"POST",body:JSON.stringify({...k,direct:O})});N(O?`已派单：已唤醒该项目的会话开始处理（事项第 ${H.seq}/3 条${H.final?"，已【结束】":""}）`:`已发出（事项第 ${H.seq}/3 条${H.final?"，已【结束】":""}），对方下次在会话里发言时送达`),C({to:k.to,thread:"",text:"",direct:k.direct}),I(!1),await i()}),M=O=>T(async()=>{await F(rn,{method:"POST",body:JSON.stringify({id:O})}),await i()}),D=d.filter(O=>!O.done),B=d.filter(O=>O.done),U=v?d:D,E=a.inbox,_=a.id==="hub";return e(ce,{dataKey:"status",accent:n,title:_?"待办与新进展":"待办与任务",actions:e("span",{style:{display:"flex",gap:6,alignItems:"center"}},B.length===0?null:e(S,{onClick:()=>y(O=>!O)},v?"隐藏已完成":`显示已完成 ${B.length}`),e(S,{attrs:{"data-workbench-compose":""},onClick:()=>{I(O=>!O),N(void 0)}},$?"收起":"发通知"))},e("div",{style:{padding:"8px 12px",maxHeight:300,overflow:"auto",display:"flex",flexDirection:"column",gap:6,fontSize:12}},b===void 0?null:e("div",{style:{color:f.error}},b),z===void 0?null:e("div",{style:{color:f.ok}},z),$?e("div",{"data-workbench-notice-form":"",style:{display:"flex",flexDirection:"column",gap:6,padding:8,borderRadius:8,border:`1px dashed ${f.border}`}},e("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}},e("span",{style:{color:f.muted}},"发给"),e("select",{value:k.to,onChange:O=>C({...k,to:O.target.value}),style:Se},...o.map(O=>e("option",{key:O.id,value:O.id},`${O.code?`${O.code} `:""}${O.name}${O.id===a.id?"（本项目）":""}`)),e("option",{value:"hub"},"全局会话")),e("input",{placeholder:"事项标题（60 字内）",value:k.thread,maxLength:60,onChange:O=>C({...k,thread:O.target.value}),style:{...Se,flex:1,minWidth:120}})),e("textarea",{placeholder:"正文：要对方做什么、完成标准",value:k.text,rows:3,onChange:O=>C({...k,text:O.target.value}),style:{...Se,resize:"vertical"}}),k.to==="hub"?null:e("label",{style:{display:"flex",gap:6,alignItems:"center",color:f.text,cursor:"pointer"}},e("input",{type:"checkbox","data-workbench-notice-direct":"",checked:k.direct,onChange:O=>C({...k,direct:O.target.checked})}),"立即送达：直接送进该项目最近的会话并唤醒它处理（会消耗该项目的 token）"),e("div",{style:{display:"flex",gap:6,alignItems:"center"}},e("span",{style:{flex:1,color:f.faint}},k.direct&&k.to!=="hub"?'以"使用者"身份派单，受每日上限、同一事项 3 条、负载 90% 的闸门约束；送达失败会自动撤回。':'以"使用者"身份记入通知台账，受每日上限和同一事项 3 条的闸门约束；对方下次在会话里发言时送达。'),e(S,{primary:!0,onClick:()=>{R()},disabled:c||k.thread.trim()===""||k.text.trim()===""},"发送"))):null,e("div",{style:{color:f.muted}},l===void 0?"待办加载中…":l===null?"还没有项目信息.md，无法记待办":`待办 ${D.length} 项${B.length>0?`（已完成 ${B.length}）`:""}`),...U.map(O=>e("div",{key:`${O.line}:${O.text}`,"data-workbench-todo":O.done?"done":"open",style:{display:"flex",alignItems:"flex-start",gap:6}},e("input",{type:"checkbox",checked:O.done,disabled:c,onChange:()=>{A({action:"toggle",line:O.line,text:O.text,done:!O.done})},style:{marginTop:2,cursor:"pointer"}}),e("span",{style:{flex:1,color:O.done?f.faint:f.text,textDecoration:O.done?"line-through":"none",wordBreak:"break-word"}},...Wa(O.text)),w===O.line?e("span",{style:{display:"flex",gap:4}},e(S,{onClick:()=>{p(void 0),A({action:"remove",line:O.line,text:O.text})},disabled:c},"删除"),e(S,{onClick:()=>p(void 0)},"不删")):e("button",{type:"button",title:"删除这条待办",onClick:()=>p(O.line),style:{border:"none",background:"transparent",color:f.faint,cursor:"pointer",padding:"0 4px",font:"inherit"}},"×"))),l?e("div",{style:{display:"flex",gap:6}},e("input",{"data-workbench-todo-input":"",placeholder:"新待办，回车添加（写进 §四 待办）",value:h,maxLength:200,onChange:O=>u(O.target.value),onKeyDown:O=>{O.key==="Enter"&&W()},style:{...Se,flex:1}}),e(S,{onClick:W,disabled:c||h.trim()===""},"添加")):null,E&&E.unread>0?e("div",{"data-workbench-inbox":_?"progress":"tasks",style:{borderLeft:`3px solid ${f.accent}`,paddingLeft:8,marginTop:4}},e("div",{style:{color:f.accent,fontWeight:600,marginBottom:2},title:_?"各项目推给全局会话的新进展；全局会话下一轮自动带上，一轮最多 5 条":"派给本项目的任务；本项目会话下一次发言时自动带上"},_?`新进展 ${E.unread} 条`:`待接收任务 ${E.unread} 条`),...E.items.map(O=>e("div",{key:O.id,style:{display:"flex",gap:6,alignItems:"center"}},e("span",{title:O.excerpt,style:{flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},e("span",{style:{color:f.muted}},`${O.from} · 「${O.thread}」${O.seq}/3${O.final?" 【结束】":""}：`),O.excerpt),e("span",{style:{color:f.faint,whiteSpace:"nowrap",flex:"none"},title:_?"全局会话下一次发言时带进对话":"本项目会话下一次发言时带进对话"},"下轮送达"),_?null:e(S,{attrs:{"data-workbench-notice-cancel":O.id},onClick:()=>{M(O.id)},disabled:c,title:"撤回：派错了或内容有误时用，本项目会话不会再收到"},"撤回"))),E.unread>E.items.length?e("div",{style:{color:f.faint}},"…"):null):null))}const Zo="api/workbench/panels",er="api/workbench/panel/files",xa="api/workbench/panel/preview",tr="api/workbench/panel/raw",Na="api/workbench/panel/media",ar="api/workbench/panel/open",nr="api/workbench/panel/url-status",or="api/workbench/panel/server-status",rr=1e4,ir=6e4,Ce="var(--dsw-font-mono, ui-monospace, monospace)";function ze(a,n){return`${a}?${Object.entries(n).map(([o,r])=>`${o}=${encodeURIComponent(r)}`).join("&")}`}function Ie(a){return a instanceof Error?a.message:String(a)}function Je(a){return typeof a!="number"?"":a<1024?`${a}B`:a<1024**2?`${(a/1024).toFixed(1)}KB`:a<1024**3?`${(a/1024**2).toFixed(1)}MB`:`${(a/1024**3).toFixed(1)}GB`}function sr(a){if(typeof a!="number")return"";const n=new Date(a),o=r=>String(r).padStart(2,"0");return`${n.getFullYear()}-${o(n.getMonth()+1)}-${o(n.getDate())} ${o(n.getHours())}:${o(n.getMinutes())}`}function lr(a){const n=Math.floor(a/86400),o=Math.floor(a%86400/3600),r=Math.floor(a%3600/60);return`${n>0?`${n} 天 `:""}${o} 时 ${r} 分`}function Sa(a,n){return a==="."?n:`${a}/${n}`}async function dr(a){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(a),!0}catch{}const n=document.createElement("textarea");n.value=a,n.setAttribute("readonly",""),n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select();let o=!1;try{o=document.execCommand("copy")}catch{o=!1}return n.remove(),o}function Ca({text:a,label:n,attrs:o}){const[r,s]=x("idle");K(()=>{if(r==="idle")return;const l=setTimeout(()=>s("idle"),2e3);return()=>clearTimeout(l)},[r]);const i=async()=>s(await dr(a)?"done":"failed");return e(S,{attrs:o,title:a,onClick:()=>{i()}},r==="done"?"已复制":r==="failed"?"复制失败":n||"复制路径")}function cr({panel:a,on:n,accent:o,onChange:r}){return e("button",{type:"button",role:"switch","aria-checked":n,"data-workbench-panel-switch":a.id,title:`${n?"关闭":"打开"}「${a.title}」`,onClick:()=>r(!n),style:{display:"inline-flex",alignItems:"center",gap:6,font:"inherit",fontSize:12,lineHeight:"20px",padding:"1px 8px 1px 4px",borderRadius:999,cursor:"pointer",whiteSpace:"nowrap",border:`1px solid ${n?o:f.border}`,background:n?Ae(o,14):"transparent",color:n?f.text:f.muted}},e("span",{"aria-hidden":!0,style:{position:"relative",width:24,height:14,borderRadius:7,background:n?o:f.border,flex:"none",transition:"background 120ms"}},e("span",{style:{position:"absolute",top:2,left:n?12:2,width:10,height:10,borderRadius:5,background:"#fff",transition:"left 120ms"}})),a.title)}function br({kind:a}){const n={viewBox:"0 0 16 16",width:14,height:14,"aria-hidden":!0,style:{flex:"none"}};return a==="dir"?e("svg",n,e("path",{d:"M1.5 3.5h4.5l1.5 1.5h7v8.5h-13z",fill:"#e3b341"})):a==="file"?e("svg",n,e("path",{d:"M3.5 1.5h6l3 3v10h-9z",fill:"none",stroke:"currentColor",strokeWidth:1.1}),e("path",{d:"M9.5 1.5v3h3",fill:"none",stroke:"currentColor",strokeWidth:1.1})):e("svg",n,e("circle",{cx:8,cy:8,r:2.5,fill:"currentColor"}))}function za({project:a,file:n,data:o}){const r={display:"flex",alignItems:"center",justifyContent:"center",padding:10,minHeight:"100%",boxSizing:"border-box",background:f.layer},s={maxWidth:"100%",maxHeight:"100%",objectFit:"contain"};return o.kind==="image"?e("div",{style:r},e("img",{src:ze(tr,{id:a.id,path:n}),alt:n,style:s})):o.kind==="video"?e("div",{style:r},e("video",{"data-workbench-media":n,src:ze(Na,{id:a.id,path:n}),controls:!0,preload:"metadata",style:{...s,background:"#000"}})):o.kind==="audio"?e("div",{style:r},e("audio",{"data-workbench-media":n,src:ze(Na,{id:a.id,path:n}),controls:!0,preload:"metadata",style:{width:"100%"}})):null}function Ta({project:a,file:n,data:o}){const[r,s]=x({busy:void 0,message:void 0,tone:void 0});if(K(()=>{if(r.message===void 0)return;const l=setTimeout(()=>s({busy:void 0,message:void 0,tone:void 0}),r.tone==="error"?6e3:2e3);return()=>clearTimeout(l)},[r.message,r.tone]),!o||!o.canOpen)return null;const i=async l=>{s({busy:l,message:void 0,tone:void 0});try{await F(ar,{method:"POST",body:JSON.stringify({id:a.id,path:n,action:l})}),s({busy:void 0,message:l==="open"?"已打开":"已定位",tone:"ok"})}catch(d){s({busy:void 0,message:Ie(d),tone:"error"})}};return e("span",{style:{display:"inline-flex",alignItems:"center",gap:6}},r.message===void 0?null:e("span",{title:r.message,style:{fontSize:11,maxWidth:220,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",color:r.tone==="error"?f.error:f.ok}},r.message),e(S,{attrs:{"data-workbench-open-file":n},onClick:()=>{i("open")},disabled:r.busy!==void 0||o.executable,title:o.executable?"可执行文件或脚本，系统打开会直接运行它；请用“定位”":"用电脑上的默认程序打开"},r.busy==="open"?"…":"系统打开"),e(S,{attrs:{"data-workbench-reveal-file":n},onClick:()=>{i("reveal")},disabled:r.busy!==void 0,title:"在文件夹里选中这个文件"},r.busy==="reveal"?"…":"定位"))}function wr({project:a,file:n,accent:o,onClose:r}){const[s,i]=x({data:void 0,error:void 0});K(()=>{let m=!0;return i({data:void 0,error:void 0}),F(ze(xa,{id:a.id,path:n})).then(b=>{m&&i({data:b,error:void 0})}).catch(b=>{m&&i({data:void 0,error:Ie(b)})}),()=>{m=!1}},[a.id,n]);const{data:l,error:d}=s;let c;return d!==void 0?c=e("div",{style:{fontSize:12,color:f.error,padding:10}},`预览失败：${d}`):l===void 0?c=e("div",{style:{fontSize:12,color:f.muted,padding:10}},"加载中…"):l.kind==="text"?c=e("pre",{style:{margin:0,padding:"8px 10px",fontSize:12,lineHeight:1.55,whiteSpace:"pre-wrap",wordBreak:"break-word",fontFamily:Ce,color:f.text}},l.text):l.kind==="image"||l.kind==="video"||l.kind==="audio"?c=e(za,{project:a,file:n,data:l}):c=e("div",{style:{fontSize:12,color:f.muted,padding:10}},`二进制文件（${Je(l.size)}），不预览`),e("div",{"data-workbench-panel-preview":n,style:{display:"flex",flexDirection:"column",minWidth:0,minHeight:0,borderLeft:`1px solid ${Ae(o,35)}`}},e("div",{style:{display:"flex",alignItems:"center",gap:6,padding:"4px 8px",borderBottom:`1px solid ${f.border}`,fontSize:12}},e("span",{title:n,style:{flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:600}},n.split("/").pop()),e(Ta,{project:a,file:n,data:l}),e(Ca,{text:n,attrs:{"data-workbench-panel-copy":n}}),e(S,{onClick:r,title:"关闭预览"},"关闭")),e("div",{style:{flex:1,minHeight:0,overflow:"auto"}},c),e("div",{style:{padding:"2px 8px",fontSize:11,color:f.faint,borderTop:`1px solid ${f.border}`,fontFamily:Ce,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},`${n}${l?` · ${Je(l.size)}`:""}${l&&l.truncated?" · 只显示前 256KB":""}`))}function hr({panel:a,project:n,accent:o}){const r=a.path,[s,i]=x(r),[l,d]=x(void 0),[c,m]=x(0),[b,g]=x({data:void 0,error:void 0,loading:!0});K(()=>{let k=!0;return g(C=>({...C,loading:!0})),F(ze(er,{id:n.id,path:s})).then(C=>{k&&g({data:C,error:void 0,loading:!1})}).catch(C=>{k&&g({data:void 0,error:Ie(C),loading:!1})}),()=>{k=!1}},[n.id,s,c]);const h=r==="."?n.name:r,u=s===r?[]:(r==="."?s:s.slice(r.length+1)).split("/"),w=[{label:h,path:r},...u.map((k,C)=>({label:k,path:Sa(r,u.slice(0,C+1).join("/"))}))],p=s===r?void 0:w[w.length-2].path,{data:v,error:y,loading:$}=b,I=e("div",{style:{flex:1,minHeight:0,overflow:"auto",padding:"2px 0"}},y!==void 0?e("div",{style:{fontSize:12,color:f.error,padding:"6px 10px"}},`读取失败：${y}`):null,v===void 0&&y===void 0?e("div",{style:{fontSize:12,color:f.muted,padding:"6px 10px"}},"加载中…"):null,v!==void 0&&v.entries.length===0?e("div",{style:{fontSize:12,color:f.faint,padding:"6px 10px"}},"（空目录）"):null,...v===void 0?[]:v.entries.map(k=>{const C=Sa(v.path,k.name),z=k.kind==="file"&&C===l;return e("div",{key:k.name,role:"button",tabIndex:0,"data-workbench-panel-entry":k.name,title:C,onClick:()=>{k.kind==="dir"?i(C):k.kind==="file"&&d(C)},onKeyDown:N=>{N.key==="Enter"&&N.currentTarget.click()},style:{display:"flex",alignItems:"center",gap:6,padding:"2px 10px",fontSize:12,lineHeight:"20px",cursor:k.kind==="other"?"default":"pointer",background:z?Ae(o,18):"transparent",color:k.kind==="other"?f.faint:f.text}},e(br,{kind:k.kind}),e("span",{style:{flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:k.kind==="dir"?600:400}},k.name),k.kind==="file"?e("span",{style:{color:f.faint,fontSize:11,flex:"none"}},Je(k.size)):null,e("span",{style:{color:f.faint,fontSize:11,fontFamily:Ce,flex:"none"}},sr(k.mtime)))}),v!==void 0&&v.truncated?e("div",{style:{fontSize:11,color:f.warn,padding:"4px 10px"}},`只显示前 ${v.entries.length} 项（共 ${v.total} 项）`):null);return e(ce,{dataKey:a.id,accent:o,grow:!0,title:a.title,actions:e("span",{style:{display:"flex",gap:6,alignItems:"center"}},e(S,{onClick:()=>i(p),disabled:p===void 0,title:"上一级目录"},"↑ 上级"),e(S,{onClick:()=>m(k=>k+1),disabled:$},$?"…":"刷新"))},e("div",{style:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:2,padding:"4px 10px",fontSize:12,borderBottom:`1px solid ${f.border}`}},...w.map((k,C)=>e("span",{key:k.path,style:{display:"inline-flex",alignItems:"center",gap:2}},C===0?null:e("span",{style:{color:f.faint}},"/"),e("button",{type:"button","data-workbench-panel-crumb":k.path,onClick:()=>i(k.path),disabled:k.path===s,style:{font:"inherit",border:"none",background:"transparent",padding:"0 3px",borderRadius:4,cursor:k.path===s?"default":"pointer",color:k.path===s?f.text:f.accent,fontWeight:k.path===s?600:400}},k.label)))),e("div",{style:{flex:1,minHeight:0,display:"grid",gridTemplateColumns:l===void 0?"1fr":"minmax(200px, 2fr) minmax(0, 3fr)"}},e("div",{style:{display:"flex",flexDirection:"column",minWidth:0,minHeight:0}},I),l===void 0?null:e(wr,{key:l,project:n,file:l,accent:o,onClose:()=>d(void 0)})))}function ur({panel:a,project:n,accent:o}){const[r,s]=x({result:void 0,error:void 0,busy:!0}),i=ge(async()=>{s(g=>({...g,busy:!0}));try{const g=await F(ze(nr,{id:n.id,panel:a.id}));s({result:g,error:void 0,busy:!1})}catch(g){s({result:void 0,error:Ie(g),busy:!1})}},[n.id,a.id]);K(()=>{i();const g=setInterval(()=>{i()},ir);return()=>clearInterval(g)},[i]);const{result:l,error:d,busy:c}=r,m=l===void 0?d===void 0?f.faint:f.error:l.ok?f.ok:f.error,b=d!==void 0?`检查失败：${d}`:l===void 0?"检查中…":"status"in l?`HTTP ${l.status} · ${l.ms}ms${l.ok?" · 在线":""}`:l.error;return e(ce,{dataKey:a.id,accent:o,grow:!0,title:a.title,actions:e("span",{style:{display:"flex",gap:6}},e(S,{onClick:()=>{i()},disabled:c,title:"重新检查"},c?"…":"检查"),e(S,{primary:!0,onClick:()=>window.open(a.url,"_blank","noopener,noreferrer"),title:a.url},"打开"))},e("div",{style:{padding:"10px 12px",display:"flex",flexDirection:"column",gap:4}},e("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13}},e(Ut,{tone:m,title:b}),e("span",{"data-workbench-panel-url-status":l===void 0?d===void 0?"pending":"error":"status"in l?String(l.status):"error",style:{color:m===f.faint?f.muted:m,fontFamily:Ce,fontSize:12}},b)),e("div",{title:a.url,style:{fontSize:11,color:f.faint,fontFamily:Ce,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},a.url)))}function mr({panel:a,accent:n}){const[o,r]=x({data:void 0,error:void 0,at:0}),s=ge(async()=>{try{const c=await F(or);r({data:c,error:void 0,at:Date.now()})}catch(c){r(m=>({...m,error:Ie(c)}))}},[]);K(()=>{s();const c=setInterval(()=>{s()},rr);return()=>clearInterval(c)},[s]);const{data:i,error:l,at:d}=o;return e(ce,{dataKey:a.id,accent:n,grow:!0,title:a.title,actions:d>0?e("span",{style:{fontSize:11,color:f.faint}},`每 10 秒刷新 · ${new Date(d).toLocaleTimeString()}`):null},e("div",{style:{padding:"10px 12px",display:"flex",flexDirection:"column",gap:8}},l!==void 0?e("div",{style:{fontSize:12,color:f.error}},`读取失败：${l}`):null,i===void 0?l===void 0?e("div",{style:{fontSize:12,color:f.muted}},"加载中…"):null:e("div",{style:{display:"flex",flexDirection:"column",gap:8}},e("div",{style:{fontSize:12,color:f.muted,display:"flex",gap:8,flexWrap:"wrap"}},e("span",{style:{fontWeight:600,color:f.text,fontFamily:Ce}},i.hostname),e("span",null,`${i.platform} ${i.release||""}`.trim()),e("span",null,`运行 ${lr(i.uptimeSec)}`)),e(St,{label:"CPU",percent:i.cpuPercent,detail:i.cpuCount?`${i.cpuCount} 核`:""}),e(St,{label:"内存",percent:i.memPercent}),i.disk===null?e("div",{style:{fontSize:12,color:f.faint}},"磁盘：无法读取"):e(St,{label:"磁盘",percent:i.disk.percent,detail:`剩余 ${Je(i.disk.freeBytes)} / ${Je(i.disk.totalBytes)}`}))))}function Ea(a){let n=!1;try{n=new URL(a,window.location.href).origin===window.location.origin}catch{n=!1}return`allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox${n?"":" allow-same-origin"}`}function pr({panel:a,accent:n}){const[o,r]=x(0);return e(ce,{dataKey:a.id,accent:n,grow:!0,title:a.title,actions:e("span",{style:{display:"flex",gap:6}},e(S,{onClick:()=>r(s=>s+1)},"重载"),e(S,{primary:!0,onClick:()=>window.open(a.url,"_blank","noopener,noreferrer"),title:a.url},"打开"))},e("div",{style:{flex:1,minHeight:0,display:"flex",flexDirection:"column"}},e("iframe",{key:o,src:a.url,title:a.title,sandbox:Ea(a.url),referrerPolicy:"no-referrer",loading:"lazy",style:{flex:1,minHeight:0,width:"100%",border:"none",background:"#fff"}}),e("div",{style:{padding:"2px 10px",fontSize:11,color:f.faint,borderTop:`1px solid ${f.border}`}},"页面空白时，多半是对方禁止嵌入，点“打开”在新标签页查看。")))}function fr({panel:a,accent:n}){const[o,r]=x("0.6"),[s,i]=x(0),l=Number(o);return e(ce,{dataKey:a.id,accent:n,title:`${a.title} · ${a.width}×${a.height}`,actions:e("span",{style:{display:"flex",gap:6,alignItems:"center"}},e(Ze,{options:[{value:"0.5",label:"50%"},{value:"0.6",label:"60%"},{value:"0.8",label:"80%"},{value:"1",label:"100%"}],value:o,onChange:r}),e(S,{onClick:()=>i(c=>c+1)},"重载"),e(S,{primary:!0,onClick:()=>window.open(a.url,"_blank","noopener,noreferrer"),title:a.url},"打开"))},e("div",{style:{padding:12,display:"flex",justifyContent:"center",overflow:"auto"}},e("div",{style:{width:a.width*l,height:a.height*l,padding:10,borderRadius:28,flex:"none",background:"#111",border:`1px solid ${Ae(n,50)}`,boxShadow:`0 0 0 3px ${Ae(n,12)}`}},e("div",{style:{width:a.width*l,height:a.height*l,overflow:"hidden",borderRadius:18,background:"#fff"}},e("iframe",{key:s,src:a.url,title:a.title,sandbox:Ea(a.url),referrerPolicy:"no-referrer",loading:"lazy",style:{width:a.width,height:a.height,border:"none",transform:`scale(${l})`,transformOrigin:"0 0"}})))))}function gr({panel:a,accent:n}){return e(ce,{dataKey:a.id,accent:n,grow:!0,title:a.title},e("div",{style:{padding:"10px 12px",display:"flex",alignItems:"center",gap:8}},e("code",{title:a.path,style:{flex:1,minWidth:0,fontFamily:Ce,fontSize:12,padding:"2px 6px",borderRadius:4,background:f.layer,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},a.path),e(Ca,{text:a.path,label:"复制",attrs:{"data-workbench-panel-copy":a.id}})))}const vr={files:{gridColumn:"1 / -1",height:380},iframe:{gridColumn:"1 / -1",height:480},"phone-preview":{},"quick-link":{},"server-status":{},"copy-path":{}};function yr({panel:a,project:n,accent:o}){return a.type==="files"?e(hr,{panel:a,project:n,accent:o}):a.type==="quick-link"?e(ur,{panel:a,project:n,accent:o}):a.type==="server-status"?e(mr,{panel:a,accent:o}):a.type==="iframe"?e(pr,{panel:a,accent:o}):a.type==="phone-preview"?e(fr,{panel:a,accent:o}):a.type==="copy-path"?e(gr,{panel:a,accent:o}):null}function kr({project:a,accent:n}){const[o,r]=x({data:void 0,error:void 0,loading:!0}),[s,i]=x({}),[l,d]=x(!1),c=ge(async()=>{r(p=>({...p,loading:!0}));try{const p=await F(ze(Zo,{id:a.id}));r({data:p,error:void 0,loading:!1}),i(v=>Object.fromEntries(p.panels.map(y=>[y.id,y.id in v?v[y.id]:y.enabled])))}catch(p){r(v=>({...v,error:Ie(p),loading:!1}))}},[a.id]);K(()=>{r({data:void 0,error:void 0,loading:!0}),i({}),c()},[c]);const{data:m,error:b,loading:g}=o,h=m?m.panels:[],u=h.filter(p=>s[p.id]),w=m?m.problems:[];return e("div",{"data-workbench-panels":a.id,style:{display:"flex",flexDirection:"column",gap:10,minWidth:0}},e("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}},e("span",{style:{fontSize:13,fontWeight:600,marginRight:4}},"面板"),...h.map(p=>e(cr,{key:p.id,panel:p,accent:n,on:!!s[p.id],onChange:v=>i(y=>({...y,[p.id]:v}))})),e("span",{style:{flex:1}}),m&&m.source==="default"?e("span",{style:{fontSize:11,color:f.faint},title:`在项目里新建 ${m.file} 可自定义面板`},"默认面板"):null,w.length>0?e(S,{onClick:()=>d(p=>!p),attrs:{"data-workbench-panel-problems":String(w.length)}},`配置问题 ${w.length}`):null,e(S,{onClick:()=>{c()},disabled:g,title:"重新读取面板配置"},g?"…":"重读配置")),b!==void 0?e("div",{style:{fontSize:12,color:f.error}},`面板配置读取失败：${b}`):null,l&&w.length>0?e("div",{style:{fontSize:12,color:f.warn,borderLeft:`3px solid ${f.warn}`,paddingLeft:8}},e("div",{style:{color:f.muted}},m?m.file:""),...w.map((p,v)=>e("div",{key:v},`Δ ${p}`))):null,m!==void 0&&h.length===0?e("div",{style:{fontSize:12,color:f.faint}},"没有可用的面板。"):null,m!==void 0&&h.length>0&&u.length===0?e("div",{style:{fontSize:12,color:f.faint}},"面板都已关闭，点上方开关打开。"):null,u.length===0?null:e("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))",gap:12,alignItems:"stretch"}},...u.map(p=>{const v=vr[p.type]||{};return e("div",{key:`${a.id}:${p.id}`,"data-workbench-panel-type":p.type,style:{display:"flex",flexDirection:"column",minWidth:0,gridColumn:v.gridColumn,height:v.height}},e(yr,{panel:p,project:a,accent:n}))})))}const Ia=new Map;let Oa={kind:"home"};function $r({faces:a,SessionProvider:n,renderSlot:o}){const[{data:r,error:s,loading:i},l]=so(),[d,c]=x(Oa),m=T=>{Oa=T,c(T)},b=ye(a.workspaces.subscribe,a.workspaces.getSnapshot),g=ye(a.sessions.subscribe,a.sessions.getSnapshot),h=r?r.projects:[],u=h.map(T=>lt(T.workspaceId,b,g)),w=(r&&r.closedProjects?r.closedProjects:[]).map(T=>lt(T.workspaceId,b,g)),p=u.reduce((T,A)=>T+A.filter(W=>W.running).length,0),v=r&&r.hub?lt(r.hub.workspaceId,b,g):[],y=d.kind==="project"?h.findIndex(T=>T.id===d.id):-1,$=bo(),I=yo(),k=T=>{gt=T,m({kind:"home"})},{theme:C,zoom:z}=Te();st.clear();const N=(T,A)=>{const W=(b.items||[]).find(R=>R.workspaceId===T);if(W!==void 0)for(const R of W.sessionIds)st.set(R,A)};for(const T of h)N(T.workspaceId,T.id);return r&&r.hub&&N(r.hub.workspaceId,"hub"),e("div",{"data-dsh-plugin":"workbench",translate:"no",className:"notranslate"},e("div",{className:"wb","data-wb-theme":C},e("div",{className:"wb-zoom",style:z===100?void 0:{zoom:z/100}},y===-1?e(jr,{data:r,projects:h,perProject:u,running:p,hubSessions:v,faces:a,reload:l,error:s,loading:i,SessionProvider:n,renderSlot:o,health:$,backups:I,onEnter:T=>m({kind:"project",id:T})}):e(ai,{project:h[y],index:y,projects:h,perProject:u,faces:a,SessionProvider:n,renderSlot:o,data:r,health:$,backups:I,openSystem:k,onHome:()=>m({kind:"home"}),onEnter:T=>m({kind:"project",id:T}),reloadOverview:l}),e(Po,{projects:h,faces:a}),e(Ao,{projects:h,faces:a}),e(Co,{data:r,perProject:u,closedSessions:w})),e(Bo,{page:y===-1?"home":"project",ready:r!==void 0})))}me.push(`
/* home: page frame — only the left column scrolls, the page itself never does */
.wb .wb-home-shell { flex: 1; min-height: 0; min-width: 0; display: grid; gap: var(--wb-gap); grid-template-columns: minmax(0, 1fr) clamp(${t(22)}, 27cqi, ${t(36)}); }
.wb .wb-home.no-hub .wb-home-shell, .wb .wb-home.hub-hidden .wb-home-shell { grid-template-columns: minmax(0, 1fr); }
.wb .wb-home.hub-hidden .wb-chat { display: none; }
.wb .wb-home-left { position: relative; min-height: 0; min-width: 0; display: flex; flex-direction: column; gap: var(--wb-gap); padding-right: ${t(.25)}; }
.wb .wb-home-left > * { flex: none; }
.wb .wb-chat { min-height: 0; min-width: 0; display: flex; flex-direction: column; }
.wb .wb-home-error { display: inline-flex; align-items: center; gap: ${t(.3)}; min-width: 0; max-width: ${t(18)}; font-size: ${t(.8)}; color: var(--wb-err); }
.wb .wb-home-empty { font-size: ${t(.88)}; color: var(--wb-muted); padding: ${t(.9)} ${t(1.1)}; }
.wb .wb-home-hint { font-size: ${t(.86)}; color: var(--wb-faint); }

/* home: command deck header */
.wb .wb-home-hero { position: relative; overflow: hidden; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--wb-gap); align-items: center; padding: ${t(1.4)} ${t(1.6)}; }
.wb .wb-home-hero::after { content: ""; position: absolute; right: ${t(-6)}; top: ${t(-8)}; width: ${t(22)}; height: ${t(22)}; border-radius: 50%; background: radial-gradient(circle, rgba(91, 157, 255, 0.22), transparent 65%); pointer-events: none; }
.wb .wb-home-hero-text { position: relative; z-index: 1; min-width: 0; }
.wb .wb-home-hero h1 { font-size: ${t(1.7)}; line-height: 1.3; margin: ${t(.35)} 0 ${t(.3)}; font-weight: 700; letter-spacing: 0.01em; }
.wb .wb-home-hero h1 em { font-style: normal; display: inline-flex; align-items: center; gap: ${t(.25)}; color: var(--wb-warn); text-shadow: 0 0 ${t(1.2)} rgba(251, 191, 36, 0.35); }
.wb .wb-home-hero h1 em.ok { color: var(--wb-ok); text-shadow: 0 0 ${t(1.2)} rgba(52, 211, 153, 0.3); }
.wb .wb-home-hero h1 em svg { width: 0.8em; height: 0.8em; }
.wb .wb-home-hero .sub { color: var(--wb-muted); font-size: ${t(.92)}; }
.wb .wb-home-kpis { position: relative; z-index: 1; display: flex; align-items: center; gap: clamp(${t(1)}, 2cqi, ${t(2.4)}); }
.wb .wb-home-kpis .wb-sep { height: ${t(2.6)}; }
.wb .wb-home-kpi { display: flex; flex-direction: column; gap: ${t(.2)}; min-width: ${t(4.5)}; }
.wb .wb-home-kpi b { font-size: ${t(2.2)}; font-weight: 650; line-height: 1; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; color: var(--wb-text); }
.wb .wb-home-kpi > span { display: inline-flex; align-items: center; gap: ${t(.3)}; font-size: ${t(.8)}; color: var(--wb-muted); white-space: nowrap; }
.wb .wb-home-kpi.warn b { color: var(--wb-warn); text-shadow: 0 0 ${t(1)} rgba(251, 191, 36, 0.35); }
.wb .wb-home-kpi.warn > span svg { color: var(--wb-warn); }
.wb .wb-home-kpi.ok > span svg { color: var(--wb-ok); }
.wb .wb-home-ring { width: ${t(3.6)}; height: ${t(3.6)}; flex: none; }
.wb .wb-home-ring .track { stroke: rgba(148, 166, 204, 0.15); }
.wb .wb-home-ring .value { stroke: var(--wb-accent); filter: drop-shadow(0 0 ${t(.2)} var(--wb-accent)); }
.wb .wb-home-ring text { fill: var(--wb-text); font-weight: 600; }

/* home: waiting for your decision */
.wb .wb-home-decide { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${t(19)}), 1fr)); gap: ${t(.75)}; }
.wb .wb-home-decision {
  position: relative; display: flex; flex-direction: column; gap: ${t(.5)}; min-width: 0; padding: ${t(.9)} ${t(1)} ${t(.85)} ${t(1.15)}; border-radius: var(--wb-radius-s); cursor: pointer; color: var(--wb-text);
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.09), rgba(15, 23, 43, 0.5) 60%); border: 1px solid rgba(251, 191, 36, 0.22); transition: border-color .15s, transform .15s;
}
.wb .wb-home-decision:hover, .wb .wb-home-decision:focus-visible { border-color: rgba(251, 191, 36, 0.5); transform: translateY(${t(-.08)}); outline: none; }
.wb .wb-home-decision::before { content: ""; position: absolute; left: 0; top: ${t(.8)}; bottom: ${t(.8)}; width: ${t(.2)}; border-radius: 0 ${t(.2)} ${t(.2)} 0; background: var(--wb-warn); box-shadow: 0 0 ${t(.6)} var(--wb-warn); }
.wb .wb-home-decision .who { display: flex; align-items: center; gap: ${t(.45)}; min-width: 0; font-size: ${t(.8)}; color: var(--wb-muted); }
.wb .wb-home-decision .who i { width: ${t(.5)}; height: ${t(.5)}; border-radius: ${t(.15)}; background: var(--c); box-shadow: 0 0 ${t(.5)} var(--c); flex: none; }
.wb .wb-home-decision .what { font-size: ${t(.92)}; line-height: 1.55; }
.wb .wb-home-decision .go { display: inline-flex; align-items: center; gap: ${t(.2)}; margin-top: auto; font-size: ${t(.78)}; color: var(--wb-warn); }

/* home: project scene cards */
.wb .wb-home-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${t(20)}), 1fr)); gap: var(--wb-gap); }
.wb .wb-home-card {
  position: relative; display: flex; flex-direction: column; gap: ${t(.85)}; min-width: 0; min-height: ${t(15)}; padding: ${t(1.15)} ${t(1.2)} ${t(1)}; border-radius: var(--wb-radius); cursor: pointer; overflow: hidden; color: var(--wb-text);
  background: radial-gradient(${t(18)} ${t(10)} at 100% 0%, color-mix(in srgb, var(--c) 20%, transparent), transparent 70%), var(--wb-panel);
  border: 1px solid color-mix(in srgb, var(--c) 28%, var(--wb-line)); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  transition: border-color .18s, transform .18s, box-shadow .18s;
}
.wb .wb-home-card:hover, .wb .wb-home-card:focus-visible { border-color: color-mix(in srgb, var(--c) 70%, transparent); transform: translateY(${t(-.14)}); box-shadow: 0 ${t(1.2)} ${t(2.6)} ${t(-1.4)} var(--c); outline: none; }
.wb .wb-home-enter { position: absolute; right: ${t(1)}; top: ${t(1.2)}; display: inline-flex; align-items: center; gap: ${t(.2)}; font-size: ${t(.78)}; color: var(--wb-text); opacity: 0; transition: opacity .18s; }
.wb .wb-home-enter svg { color: var(--c); }
.wb .wb-home-card:hover .wb-home-enter, .wb .wb-home-card:focus-visible .wb-home-enter { opacity: 1; }
.wb .wb-home-card-top { display: flex; align-items: center; gap: ${t(.75)}; min-width: 0; padding-right: ${t(3)}; }
.wb .wb-home-badge {
  width: ${t(2.7)}; height: ${t(2.7)}; border-radius: ${t(.75)}; display: grid; place-items: center; flex: none; font-family: var(--wb-mono); font-weight: 700; font-size: ${t(.85)};
  color: color-mix(in srgb, var(--c) 75%, var(--wb-text)); border: 1px solid color-mix(in srgb, var(--c) 50%, transparent);
  background: linear-gradient(145deg, color-mix(in srgb, var(--c) 26%, transparent), color-mix(in srgb, var(--c) 6%, transparent)); box-shadow: 0 0 ${t(1.2)} ${t(-.4)} var(--c);
}
.wb .wb-home-card-id { min-width: 0; }
.wb .wb-home-card-name { font-size: ${t(1.2)}; font-weight: 680; }
.wb .wb-home-card-summary { font-size: ${t(.82)}; color: var(--wb-muted); margin-top: ${t(.15)}; }
.wb .wb-home-report { display: flex; align-items: center; gap: ${t(.5)}; min-width: 0; font-size: ${t(.86)}; }
.wb .wb-home-next { display: flex; gap: ${t(.55)}; align-items: flex-start; min-width: 0; font-size: ${t(.9)}; line-height: 1.55; padding: ${t(.7)} ${t(.8)}; border-radius: ${t(.6)}; background: rgba(5, 9, 19, 0.35); border: 1px solid var(--wb-line); }
.wb .wb-home-next > svg { color: var(--wb-accent); margin-top: ${t(.3)}; flex: none; }
.wb .wb-home-next .more, .wb .wb-home-next.empty { color: var(--wb-faint); }
.wb .wb-home-warning { display: flex; align-items: center; gap: ${t(.3)}; font-size: ${t(.8)}; color: var(--wb-warn); }
.wb .wb-home-foot { margin-top: auto; display: flex; align-items: center; flex-wrap: wrap; gap: ${t(.4)} ${t(.9)}; font-size: ${t(.8)}; color: var(--wb-muted); }
.wb .wb-home-foot .item { display: inline-flex; align-items: center; gap: ${t(.3)}; white-space: nowrap; }
.wb .wb-home-foot .item.warn { color: var(--wb-warn); }
.wb .wb-home-foot .live { width: ${t(.45)}; height: ${t(.45)}; border-radius: 50%; background: var(--wb-ok); box-shadow: 0 0 ${t(.4)} var(--wb-ok); flex: none; }
.wb .wb-home-bar { flex: 1 1 ${t(3)}; min-width: ${t(3)}; height: ${t(.28)}; border-radius: ${t(.14)}; background: rgba(148, 166, 204, 0.14); overflow: hidden; }
.wb .wb-home-bar i { display: block; height: 100%; border-radius: ${t(.14)}; background: var(--c); box-shadow: 0 0 ${t(.5)} var(--c); }

/* home: unregistered project directories */
.wb .wb-home-problems { padding: ${t(.8)} ${t(1)}; border-radius: var(--wb-radius-s); border: 1px solid color-mix(in srgb, var(--wb-warn) 30%, var(--wb-line)); background: color-mix(in srgb, var(--wb-warn) 6%, transparent); }
.wb .wb-home-problems .head { display: flex; align-items: center; gap: ${t(.35)}; margin-bottom: ${t(.4)}; font-size: ${t(.9)}; font-weight: 600; color: var(--wb-warn); }
.wb .wb-home-problems .row { font-size: ${t(.82)}; color: var(--wb-muted); padding: ${t(.15)} 0; word-break: break-word; }
.wb .wb-home-problems code { font-family: var(--wb-mono); color: var(--wb-text); }

/* home: recent progress + system */
.wb .wb-home-lower { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: var(--wb-gap); min-width: 0; }
.wb .wb-home-system { display: contents; }
.wb .wb-home-feed, .wb .wb-home-sys { padding: ${t(1)} ${t(1.2)}; min-width: 0; }
.wb .wb-home-tl { position: relative; display: flex; flex-direction: column; gap: ${t(.9)}; padding-left: ${t(1.2)}; }
.wb .wb-home-tl::before { content: ""; position: absolute; left: ${t(.3)}; top: ${t(.4)}; bottom: ${t(.4)}; width: 1px; background: linear-gradient(var(--wb-line-2), transparent); }
.wb .wb-home-ev { position: relative; display: grid; grid-template-columns: ${t(5.2)} auto minmax(0, 1fr); gap: ${t(.7)}; align-items: baseline; font-size: ${t(.86)}; }
.wb .wb-home-ev.link { cursor: pointer; }
.wb .wb-home-ev.link:hover .p, .wb .wb-home-ev.link:focus-visible .p { text-decoration: underline; text-underline-offset: ${t(.2)}; }
.wb .wb-home-ev:focus-visible { outline: none; }
.wb .wb-home-ev::before { content: ""; position: absolute; left: ${t(-1.08)}; top: ${t(.38)}; width: ${t(.5)}; height: ${t(.5)}; border-radius: 50%; background: var(--c); box-shadow: 0 0 ${t(.6)} var(--c); }
.wb .wb-home-ev .t { color: var(--wb-faint); font-variant-numeric: tabular-nums; font-size: ${t(.8)}; white-space: nowrap; }
.wb .wb-home-ev .p { font-weight: 600; white-space: nowrap; }
.wb .wb-home-ev .d { display: flex; flex-wrap: wrap; gap: ${t(.3)} ${t(.7)}; min-width: 0; align-items: baseline; color: var(--wb-text); }
.wb .wb-home-ev .part { display: inline-flex; align-items: baseline; gap: ${t(.4)}; min-width: 0; max-width: 100%; }
.wb .wb-home-sys { display: flex; flex-direction: column; gap: ${t(.55)}; }
.wb .wb-home-sys .wb-h { margin-bottom: ${t(.35)}; }
.wb .wb-home-sysrow {
  display: flex; align-items: center; gap: ${t(.75)}; width: 100%; min-width: 0; padding: ${t(.6)} ${t(.75)}; border-radius: ${t(.6)}; cursor: pointer; text-align: left;
  font: inherit; font-size: ${t(.88)}; color: var(--wb-text); background: var(--wb-panel-2); border: 1px solid var(--wb-line); transition: border-color .15s, background .15s;
}
.wb .wb-home-sysrow:hover { border-color: var(--wb-line-2); }
.wb .wb-home-sysrow.active { border-color: color-mix(in srgb, var(--t) 50%, transparent); background: color-mix(in srgb, var(--t) 9%, var(--wb-panel-2)); }
.wb .wb-home-sysrow .ic { width: ${t(2)}; height: ${t(2)}; border-radius: ${t(.55)}; display: grid; place-items: center; flex: none; color: var(--t); background: color-mix(in srgb, var(--t) 14%, transparent); }
.wb .wb-home-sysrow .name { white-space: nowrap; flex: none; }
.wb .wb-home-sysrow .v { margin-left: auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: ${t(.8)}; color: var(--wb-muted); }
.wb .wb-home-sysrow .chev { display: inline-flex; flex: none; color: var(--wb-faint); transition: transform .15s; }
.wb .wb-home-sysrow.active .chev { transform: rotate(90deg); }
.wb .wb-home-sysbody { grid-column: 1 / -1; min-width: 0; padding: ${t(1)} ${t(1.2)}; }
.wb .wb-home-sysbody-head { display: flex; align-items: center; gap: ${t(.5)}; margin-bottom: ${t(.75)}; font-size: ${t(.95)}; font-weight: 650; }
.wb .wb-home-sysbody-head > svg { color: var(--wb-accent); }
.wb .wb-home-sysnote { font-size: ${t(.82)}; color: var(--wb-muted); margin-bottom: ${t(.6)}; }
.wb .wb-home-hubgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, ${t(22)}), 1fr)); gap: ${t(.9)}; align-items: start; }
.wb .wb-home-hubmem { height: ${t(28)}; min-height: 0; display: flex; flex-direction: column; }

@container (max-width: 1280px) { .wb .wb-home-lower { grid-template-columns: minmax(0, 1fr); } }
/* narrower than 1100: the hub chat becomes a drawer sliding in from the right edge of .wb (position: relative) */
@container (max-width: 1100px) {
  .wb .wb-home .wb-home-shell { grid-template-columns: minmax(0, 1fr); }
  .wb .wb-home .wb-chat, .wb .wb-home.hub-hidden .wb-chat {
    display: flex; position: absolute; z-index: 5; right: var(--wb-gap); bottom: var(--wb-gap);
    top: calc(var(--wb-home-drawer-top, ${t(4)}) + var(--wb-gap)); width: min(${t(30)}, calc(100% - var(--wb-gap) * 2));
    transform: translateX(calc(100% + var(--wb-gap) + ${t(1)})); visibility: hidden; transition: transform .25s, visibility 0s linear .25s;
  }
  .wb .wb-home.hub-open .wb-chat { transform: none; visibility: visible; transition: transform .25s; }
  .wb .wb-home .wb-chat > .wb-glass { background: color-mix(in srgb, var(--wb-solid) 92%, transparent); box-shadow: 0 ${t(1)} ${t(3)} rgba(0, 0, 0, 0.6); }
}
@container (max-width: 760px) {
  .wb .wb-home-hero { grid-template-columns: minmax(0, 1fr); }
  .wb .wb-home-kpis { flex-wrap: wrap; }
}
`);let Ra=!1;const xr=1100;function tt({title:a,hint:n,children:o}){return e("div",{className:"wb-h"},e("h2",null,a),n?e("span",{className:"hint"},n):null,o?e("span",{className:"more"},o):null)}function qe({value:a,label:n,icon:o,tone:r,hint:s}){return e("div",{className:`wb-home-kpi${r?` ${r}`:""}`,title:s},e("b",null,a),e("span",null,e(j,{name:o,size:"1em"}),n))}function Nr({done:a,total:n}){const o=n===0?0:a/n,r=15.5,s=2*Math.PI*r;return e("svg",{className:"wb-home-ring",viewBox:"0 0 36 36",role:"img","aria-label":`待办完成 ${Math.round(o*100)}%`},e("title",null,`待办完成 ${a} / ${n}`),e("circle",{className:"track",cx:18,cy:18,r,fill:"none",strokeWidth:3}),e("circle",{className:"value",cx:18,cy:18,r,fill:"none",strokeWidth:3,strokeLinecap:"round",strokeDasharray:`${(s*o).toFixed(1)} ${s.toFixed(1)}`,transform:"rotate(-90 18 18)"}),e("text",{x:18,y:21,textAnchor:"middle",fontSize:9},`${Math.round(o*100)}%`))}function Sr(a){return`${a.getMonth()+1} 月 ${a.getDate()} 日 · 周${"日一二三四五六"[a.getDay()]}`}function Cr({projects:a,totals:n,running:o,blockedNames:r,hubHere:s}){const i=a.length,l=n.blocked,d=s?"在右侧全局会话":"在全局会话里";let c,m;return i===0?(c="还没有项目",m="点右上角「新建项目」，或在 projects/<目录>/.workbench/project.json 声明一个项目后刷新。"):l>0?(c=[`${i} 个项目在推进，`,e("em",{key:"n"},e(j,{name:"alert",size:"1em"}),`${l} 处`),"等你拍板"],m=`全局会话开场会读到全部交接；需要哪个项目动手，${d}直接派单。`):(c=[`${i} 个项目在推进，`,e("em",{key:"n",className:"ok"},e(j,{name:"check",size:"1em"}),"一切顺利")],m=`各项目 §0 里没有阻塞；需要哪个项目动手，${d}直接派单。`),e("section",{className:"wb-home-hero wb-glass","data-workbench-hero":""},e("div",{className:"wb-home-hero-text"},e("div",{className:"wb-eyebrow"},`指挥舱 · ${Sr(new Date)}`),e("h1",null,c),e("div",{className:"sub"},m)),e("div",{className:"wb-home-kpis","data-workbench-stats":""},e(qe,{value:i,label:"项目",icon:"grid"}),e("span",{className:"wb-sep"}),e(qe,{value:n.open,label:"未完成待办",icon:"check",hint:`已完成 ${n.done} 项`}),e("span",{className:"wb-sep"}),e(qe,{value:l,label:"阻塞",icon:"alert",tone:l>0?"warn":void 0,hint:r||"没有阻塞"}),e("span",{className:"wb-sep"}),e(qe,{value:o,label:"运行中会话",icon:"chat",tone:o>0?"ok":void 0}),n.unread>0?e("span",{className:"wb-sep"}):null,n.unread>0?e(qe,{value:n.unread,label:"新进展",icon:"bell",hint:"项目推给全局会话的新进展，全局会话下一轮自动带上"}):null,e(Nr,{done:n.done,total:n.open+n.done})))}function Le(a){return n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),a())}}function zr({projects:a,onEnter:n}){const o=a.map((r,s)=>({project:r,index:s,block:we(r,"阻塞","卡点")})).filter(r=>pe(r.block));return o.length===0?null:e("section",{"data-workbench-decisions":String(o.length)},e(tt,{title:"等你拍板",hint:"各项目 §0 里的阻塞，处理掉就从这里消失"}),e("div",{className:"wb-home-decide"},...o.map(({project:r,index:s,block:i})=>e("div",{key:r.id,role:"button",tabIndex:0,title:i,className:"wb-home-decision",style:{"--c":ie(r,s)},"data-workbench-decision":r.id,onClick:()=>n(r.id),onKeyDown:Le(()=>n(r.id))},e("div",{className:"who"},e("i",{"aria-hidden":!0}),e("span",{className:"wb-clamp1"},r.code?`${r.code} · ${r.name}`:r.name),e("span",{className:"wb-spacer"}),e(Qe,{label:"阻塞"})),e("div",{className:"what wb-clamp2"},i),e("div",{className:"go"},"进入项目处理",e(j,{name:"chevron",size:"0.9em"}))))))}function Tr({project:a,accent:n,sessions:o,onEnter:r,menu:s,drag:i}){const l=o||[],d=l[0],c=l.filter(C=>C.running).length,m=we(a,"汇报"),b=we(a,"进行中"),g=we(a,"下一步"),h=we(a,"阻塞","卡点"),u=pe(h),w=g===void 0||g===""?void 0:Kt(g),p=a.todos.doneCount,v=a.todos.openCount+p,y=v===0?0:Math.round(p/v*100),$=a.inbox?a.inbox.unread:0,I=(a.handoffFields||[]).some(C=>C.label!=="");let k;return w!==void 0?k=e("div",{className:"wb-home-next"},e(j,{name:"arrow",size:"1em"}),e("span",{className:"wb-clamp2"},w.first,w.more>0?e("span",{className:"more"},`（另 ${w.more} 项）`):null)):b!==void 0&&b!==""?k=e("div",{className:"wb-home-next"},e(Qe,{label:"进行中"}),e("span",{className:"wb-clamp2"},b)):I||a.handoff===""?k=e("div",{className:"wb-home-next empty"},a.handoff===""?"（§0 交接为空）":"（§0 里没写下一步）"):k=e("div",{className:"wb-home-next"},e("span",{className:"wb-clamp3"},a.handoff)),e("div",{"data-workbench-project":a.id,role:"button",tabIndex:0,title:a.handoff||a.name,className:`wb-home-card${i?i.className:""}`,style:{"--c":n},onClick:r,onKeyDown:Le(r),...i?i.props:{}},i?i.grip:null,e("span",{className:"wb-home-enter","aria-hidden":!0},"进入",e(j,{name:"chevron",size:"0.9em"})),e("div",{className:"wb-home-card-top"},e("span",{className:"wb-home-badge","aria-hidden":!0},a.code||a.name.slice(0,1)),e("div",{className:"wb-home-card-id"},e("div",{className:"wb-home-card-name wb-clamp1"},a.name),a.summary?e("div",{className:"wb-home-card-summary wb-clamp1"},a.summary):null),s||null),pe(m)?e("div",{className:"wb-home-report"},e(Qe,{label:"汇报"}),e("span",{className:"wb-clamp1"},m)):null,k,...(a.warnings||[]).map((C,z)=>e("div",{key:`w${z}`,className:"wb-home-warning"},e(j,{name:"alert",size:"1em"}),C)),e("div",{className:"wb-home-foot"},e("span",{className:"wb-home-bar",title:`待办 ${a.todos.openCount} 项未完成，${p} 项已完成`},e("i",{style:{width:`${y}%`}})),e("span",{className:"item",title:"已完成 / 全部待办"},e(j,{name:"check",size:"1em"}),`${p}/${v}`),u?e("span",{className:"item warn",title:h},e(j,{name:"alert",size:"1em"}),"阻塞"):null,$>0?e("span",{className:"item",title:`待接收任务 ${$} 条：该项目会话下次发言时送达`},e(j,{name:"bell",size:"1em"}),$):null,c>0?e("span",{className:"item",title:`${c} 个会话运行中`},e("i",{className:"live","aria-hidden":!0}),"运行中"):null,e("span",{className:"item",title:d?d.displayTitle||"":"暂无会话"},e(j,{name:"chat",size:"1em"}),l.length===0?"0":`${l.length} · ${Ee(d.updatedAt)}`)))}function Ma({monthly:a,projects:n}){if(!a||a.rows.length===0)return null;const o=s=>{const i=n.find(l=>l.id===s);return i?wt(i):s},r=a.months.map(s=>`${Number(s.slice(5))}月`);return e("div",{className:"wb-progress-monthly","data-workbench-progress-monthly":"",title:"每个项目每月记了几条动态（§0 有变化的轮数），看哪个项目最近在推进"},e("span",{className:"k"},`动态条数（${r.join(" / ")}）`),...a.rows.map(s=>e("span",{key:s.id,className:"v"},e("b",null,o(s.id)),` ${s.counts.join(" / ")}`)))}function Er({entries:a,projects:n,onEnter:o}){return!a||a.length===0?e("div",{className:"wb-home-hint"},"还没有动态：项目会话每轮结束、岗位每次答完时，§0 有变化就会记一条。"):e("div",{className:"wb-home-tl","data-workbench-progress":String(a.length)},...a.slice(0,8).map(r=>{const s=n.findIndex(b=>b.id===r.projectId),i=n[s],l=i?ie(i,s):f.muted,d=r.parts||[],c=r.by==="user"?"页面修改":r.by==="external"?"文件被直接修改":"",m=i?()=>o(i.id):void 0;return e("div",{key:`${r.at}-${r.projectId}-${r.role||""}`,className:`wb-home-ev${m?" link":""}`,style:{"--c":l},title:[d.join(`
`),c].filter(Boolean).join(`
`),role:m?"button":void 0,tabIndex:m?0:void 0,onClick:m,onKeyDown:m?Le(m):void 0},e("span",{className:"t"},r.time),e("span",{className:"p"},`${i?i.name:r.projectId}${r.role?` · 岗位·${r.role}`:""}`),e("span",{className:"d"},...d.map((b,g)=>{const h=/^([^：]{1,4})(：|已解除|已清空)(.*)$/.exec(b);return e("span",{key:g,className:"part"},h?e(Qe,{label:h[1]}):null,e("span",{className:"wb-clamp1"},h?h[2]==="："?h[3]:h[2]:b))})))}))}function Da(a){const[n,o]=x(void 0),[r,s]=x(0);return K(()=>{let i=!0;return F(On).then(l=>{i&&o(l)},()=>{i&&o(null)}),()=>{i=!1}},[a,r]),[n,()=>s(i=>i+1)]}function He(a,n){return`${n==="CNY"?"¥":n==="USD"?"$":""}${Number(a||0).toFixed(2)}`}function $t(a){return a>=1e8?`${(a/1e8).toFixed(1)}亿`:a>=1e4?`${(a/1e4).toFixed(1)}万`:String(a)}function Ir(a){return a===void 0?"…":a===null?"读取失败":a.since?`今天 ${He(a.estimate.today,"CNY")} · 本月 ${He(a.estimate.month,"CNY")}`:"从现在开始记录"}function Or({cost:a,onSaved:n}){const[o,r]=x(!1),[s,i]=x(void 0),[l,d]=x({}),c=a.prices,m=()=>{i(JSON.parse(JSON.stringify(c))),d({}),r(!0)},b=async w=>{d({busy:!0});try{await F(Be,{method:"POST",body:JSON.stringify({prices:w})}),r(!1),d({}),n()}catch(p){d({error:Pe(p)})}},g=w=>`缓存命中 ${w.hit} · 未命中 ${w.miss} · 输出 ${w.output}`,h=`单价（元/百万 token，空闲时段）：Flash ${g(c.flash)}；Pro ${g(c.pro)}；高峰时段 ×${c.peakMultiplier}${a.pricesCustom?"（自定义）":"（DeepSeek 官网 2026-12-08 的价格）"}`;if(!o)return e("div",{className:"wb-home-sysnote",style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}},e("span",{style:{flex:1,minWidth:0}},h),e(S,{onClick:m,attrs:{"data-workbench-price-edit":""}},"改单价"));const u=(w,p)=>e("input",{key:`${w}-${p}`,type:"number",min:0,step:"any",value:s[w][p],style:{width:72},"aria-label":`${w} ${p}`,onChange:v=>i(y=>({...y,[w]:{...y[w],[p]:v.target.value===""?"":Number(v.target.value)}}))});return e("div",{className:"wb-relocate","data-workbench-price-form":"",style:{fontSize:12}},e("div",{className:"hint"},"按 DeepSeek 官网价格页填空闲时段的价格（元/百万 token）；高峰时段（工作日 9–12 点、14–18 点）按倍数算。"),...["flash","pro"].map(w=>e("div",{key:w,className:"row",style:{gap:6,alignItems:"center",flexWrap:"wrap"}},e("b",{style:{width:44}},w==="flash"?"Flash":"Pro"),"命中",u(w,"hit"),"未命中",u(w,"miss"),"输出",u(w,"output"))),e("div",{className:"row",style:{gap:6,alignItems:"center"}},"高峰倍数",e("input",{type:"number",min:1,max:10,step:"any",value:s.peakMultiplier,style:{width:60},"aria-label":"高峰倍数",onChange:w=>i(p=>({...p,peakMultiplier:w.target.value===""?"":Number(w.target.value)}))})),e("div",{className:"row",style:{gap:6}},e(S,{primary:!0,disabled:l.busy===!0,onClick:()=>{b(s)}},"保存"),e(S,{disabled:l.busy===!0,onClick:()=>{b(null)}},"恢复默认"),e(S,{disabled:l.busy===!0,onClick:()=>r(!1)},"取消")),l.error?e("div",{className:"msg err"},l.error):null)}function Aa({cost:a,onReload:n}){if(a===void 0)return e("div",{className:"wb-home-sysnote"},"读取中…");if(a===null)return e("div",{className:"wb-home-sysnote"},"读取失败，稍后再打开一次。");const o=h=>He(h,"CNY"),r=h=>He(h,a.currency),s={padding:"4px 10px",textAlign:"right",whiteSpace:"nowrap"},i={...s,color:f.muted,fontWeight:500},l={...s,textAlign:"left"},d=(h,u)=>e("div",{style:{overflowX:"auto"}},e("table",{style:{borderCollapse:"collapse",fontSize:12,width:"100%"}},e("thead",null,e("tr",null,...h.map((w,p)=>e("th",{key:p,style:p===0?{...i,textAlign:"left"}:i},w)))),e("tbody",null,...u.map((w,p)=>e("tr",{key:p},...w.map((v,y)=>e("td",{key:y,style:y===0?l:s},v))))))),c=(h,u)=>h==null?"—":h-u>.005?r(h-u):"—",m=!!a.balanceSince,b=[["今天","today"],["近 7 天","last7"],["本月","month"],["上月","lastMonth"]],g=`${a.today.slice(0,7)}-01`;return e("div",{className:"wb-cost","data-workbench-cost":"",style:{display:"flex",flexDirection:"column",gap:12,padding:"4px 2px"}},e("div",{className:"wb-home-sysnote"},a.since?`从 ${a.since} 开始记录。“工作台”按每次模型回复的 token 和下面的单价算（区分模型、缓存命中和高峰时段；法定节假日按高峰算，会略高）；“账号实际扣费”是 DeepSeek 余额每小时的变化，包括这个 Key 在别处的用量，两者的差就是工作台以外用掉的。`:"还没有记录：每次模型回复的 token 会按项目记下来，按单价算成金额；插件每小时读一次余额，算账号实际扣费。"),e("div",{style:{display:"flex",gap:20,flexWrap:"wrap",fontSize:13}},...b.map(([h,u])=>e("div",{key:u},e("div",{style:{color:f.muted,fontSize:11}},h),e("b",{style:{fontSize:16}},o(a.estimate[u])),m?e("div",{style:{color:f.muted,fontSize:11}},`实际扣费 ${u==="lastMonth"&&a.balanceSince>=g?"—":r(a.spent[u])}`):null))),e(Or,{cost:a,onSaved:n}),a.projects.length===0?null:e("div",null,e("div",{style:{fontWeight:600,fontSize:12,margin:"4px 0"}},"各项目"),d(["项目","本月金额","本月 token","其中缓存命中","回复次数","上月金额"],a.projects.map(h=>[h.label,o(h.month.cost),$t(h.month.tokens),$t(h.month.cached),String(h.month.replies),o(h.lastMonth.cost)]))),a.daily.length===0?null:e("div",null,e("div",{style:{fontWeight:600,fontSize:12,margin:"4px 0"}},"按天"),d(["日期","工作台","token","账号实际扣费","工作台以外","充值"],a.daily.map(h=>[h.day,o(h.estimate),$t(h.tokens),h.spent===null?"—":r(h.spent),c(h.spent,h.estimate),h.toppedUp>0?r(h.toppedUp):"—"]))))}function _a(a){const[n,o]=x(void 0);return K(()=>{let r=!0;return F(It).then(s=>{r&&o(Array.isArray(s&&s.incidents)?{total:s.incidents.length,open:s.incidents.filter(i=>!i.landed).length}:null)},()=>{r&&o(null)}),()=>{r=!1}},[a]),n}function Rr({tab:a,onTab:n,hubOwner:o,hubFiles:r,reloadHubFiles:s,projects:i,reload:l,health:d,backups:c}){const m=_a(a),[b,g]=Da(a),[h]=d,u=h.result,[w]=c,p=w.backups&&w.backups[0],v=r&&r.files?r.files.memory:void 0,y=v&&Array.isArray(v.todos)?v.todos.filter(z=>!z.done).length:void 0,$=o&&o.inbox?o.inbox.unread:0,I=[{key:"health",label:"体检",icon:"shield",title:"项目目录、宪法、技能等的检查结果",tone:u?u.counts.fail>0?f.error:u.counts.warn>0?f.warn:f.ok:f.muted,value:u?`√${u.counts.ok} · Δ${u.counts.warn} · ✗${u.counts.fail}`:h.busy?"体检中…":h.error?"体检失败":"未体检"},{key:"backup",label:"备份",icon:"archive",title:"工作台资产备份到 _backup/",tone:w.backups!==void 0&&p===void 0?f.warn:f.accent,value:w.error?"读取失败":w.backups===void 0?"…":p?`${Ee(new Date(p.createdAt).getTime())} · ${p.files} 个文件`:"还没有备份"},o===void 0?null:{key:"hub",label:"全局信息",icon:"card",title:"全局会话自己的记忆、定位卡和待办（hub/.workbench/）",tone:"var(--wb-violet)",value:[y===void 0?"…":`待办 ${y}`,$>0?`新进展 ${$}`:null].filter(Boolean).join(" · ")},{key:"cost",label:"费用与用量",icon:"wallet",title:"各项目按 token 和单价算的金额，对照账号实际扣费",tone:f.accent,value:Ir(b)},{key:"incidents",label:"事故复盘",icon:"flag",title:"事故复盘台账",tone:m&&m.open>0?f.warn:f.muted,value:m===void 0?"…":m===null?"读取失败":`${m.total} 条${m.open>0?` · ${m.open} 待落地`:""}`}].filter(Boolean),k=I.find(z=>z.key===a);let C=null;return a==="hub"&&o!==void 0?C=e("div",{"data-workbench-hub-info":""},e("div",{className:"wb-home-sysnote"},"全局会话自己的记忆、定位卡和待办（hub/.workbench/），开场注入全局会话。"),e("div",{className:"wb-home-hubgrid"},e("div",{className:"wb-home-hubmem"},e(yt,{key:"hub",project:o,accent:f.accent,filesState:r,reloadFiles:s})),e(kt,{key:"hub-status",project:o,accent:f.accent,projects:i,filesState:r,reloadFiles:s,reloadOverview:l}))):a==="health"?C=e(qt,{health:d}):a==="backup"?C=e(fa,{backups:c}):a==="incidents"?C=e(ga,{projects:i}):a==="cost"&&(C=e(Aa,{cost:b,onReload:g})),e("div",{className:"wb-home-system","data-workbench-system":a||""},e("div",{className:"wb-home-sys wb-glass"},e(tt,{title:"系统",hint:C?"再点一次收起":"点一行展开"}),...I.map(z=>e("button",{key:z.key,type:"button",title:z.title,className:`wb-home-sysrow${a===z.key?" active":""}`,style:{"--t":z.tone},"data-workbench-system-tab":z.key,"aria-expanded":a===z.key,onClick:()=>n(a===z.key?null:z.key)},e("span",{className:"ic"},e(j,{name:z.icon,size:"1.15em"})),e("span",{className:"name"},z.label),e("span",{className:"v"},z.value),e("span",{className:"chev","aria-hidden":!0},e(j,{name:"chevron",size:"0.9em"}))))),C===null?null:e("div",{className:"wb-home-sysbody wb-glass","data-workbench-system-body":a},e("div",{className:"wb-home-sysbody-head"},e(j,{name:k?k.icon:"info",size:"1.05em"}),k?k.label:"",e("span",{className:"wb-spacer"}),e(S,{onClick:()=>n(null),attrs:{"data-workbench-system-close":""}},"收起")),C))}me.push(`
/* ===================================================================== */
/* 指挥舱（HUD）风格 · 首页：信息条、头部仪表、拍板行、项目卡、日志、系统矩阵、全局会话 */
/* ===================================================================== */

/* LIVE 信息条：顶栏下一条细带，CSS 跑马灯；悬停暂停；减少动效时静止从头显示 */
.wb[data-wb-theme="hud"] .wb-hh-ticker { display: flex; align-items: center; height: ${t(1.9)}; flex: none; min-width: 0; overflow: hidden;
  font-family: var(--wb-mono); font-size: ${t(.8)}; color: var(--wb-muted); border: 1px solid var(--wb-line); background: rgba(7, 16, 29, 0.6); }
.wb[data-wb-theme="hud"] .wb-hh-ticker .live { display: flex; align-items: center; gap: ${t(.45)}; height: 100%; flex: none; padding: 0 ${t(1.2)} 0 ${t(.8)};
  color: var(--wb-bg0); background: var(--wb-accent); font-family: var(--wb-hud); font-weight: 700; letter-spacing: 0.18em; font-size: ${t(.72)};
  clip-path: polygon(0 0, 100% 0, calc(100% - ${t(.6)}) 100%, 0 100%); }
.wb[data-wb-theme="hud"] .wb-hh-ticker .live::before { content: ""; width: ${t(.45)}; height: ${t(.45)}; border-radius: 50%; background: var(--wb-bg0); animation: wb-blink 1.2s steps(2) infinite; }
.wb[data-wb-theme="hud"] .wb-hh-ticker .track { flex: 1; min-width: 0; overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 3%, #000 95%, transparent); mask-image: linear-gradient(90deg, transparent, #000 3%, #000 95%, transparent); }
.wb[data-wb-theme="hud"] .wb-hh-ticker .run { display: inline-flex; gap: ${t(2.5)}; white-space: nowrap; padding-left: 100%; animation: wb-hh-marquee var(--wb-hh-dur, 60s) linear infinite; }
.wb[data-wb-theme="hud"] .wb-hh-ticker .run.idle { padding-left: ${t(1)}; animation: none; }
.wb[data-wb-theme="hud"] .wb-hh-ticker:hover .run { animation-play-state: paused; }
.wb[data-wb-theme="hud"] .wb-hh-ticker .run i { font-style: normal; color: var(--wb-faint); }
.wb[data-wb-theme="hud"] .wb-hh-ticker .run b { font-weight: 400; }
.wb[data-wb-theme="hud"] .wb-hh-ticker .run .x { color: var(--wb-text); font-family: var(--wb-mono); }
@keyframes wb-hh-marquee { to { transform: translateX(-100%); } }
@media (prefers-reduced-motion: reduce) { .wb[data-wb-theme="hud"] .wb-hh-ticker .run { padding-left: ${t(1)}; } }

/* 头部：仪表 | 状态行 + 一句话 + 各项目分段条 | 2×2 读数格 */
.wb[data-wb-theme="hud"] .wb-hh-hero { position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: clamp(${t(1)}, 2cqi, ${t(2.4)}); align-items: center; padding: ${t(1.3)} ${t(1.6)}; }
.wb[data-wb-theme="hud"] .wb-hh-hero .wb-hud-gauge { width: ${t(9.5)}; height: ${t(9.5)}; display: block; }
.wb[data-wb-theme="hud"] .wb-hh-hero-text { min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-eyebrow { display: flex; flex-wrap: wrap; align-items: center; gap: ${t(.2)} ${t(.8)}; font-family: var(--wb-mono); font-size: ${t(.78)}; letter-spacing: 0.12em; color: var(--wb-accent); }
.wb[data-wb-theme="hud"] .wb-hh-eyebrow .sep { color: var(--wb-faint); }
.wb[data-wb-theme="hud"] .wb-hh-eyebrow .st { color: var(--t); }
.wb[data-wb-theme="hud"] .wb-hh-hero h1 { font-family: var(--wb-hud); font-size: ${t(1.85)}; line-height: 1.3; margin: ${t(.45)} 0 ${t(.35)}; font-weight: 700; letter-spacing: 0.02em; }
.wb[data-wb-theme="hud"] .wb-hh-hero h1 em { font-style: normal; color: var(--wb-warn); text-shadow: 0 0 ${t(1)} rgba(255, 181, 71, 0.45); }
.wb[data-wb-theme="hud"] .wb-hh-hero h1 em.ok { color: var(--wb-ok); text-shadow: 0 0 ${t(1)} rgba(61, 255, 176, 0.35); }
.wb[data-wb-theme="hud"] .wb-hh-hero .sub { color: var(--wb-muted); font-size: ${t(.9)}; }
.wb[data-wb-theme="hud"] .wb-hh-hero .sub .msg { margin-left: ${t(.8)}; font-family: var(--wb-mono); font-size: ${t(.78)}; color: var(--wb-accent); white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-bars { display: grid; grid-template-columns: auto minmax(0, ${t(9)}) minmax(${t(4)}, 1fr) auto; gap: ${t(.35)} ${t(.7)}; align-items: center;
  margin-top: ${t(1)}; max-width: ${t(40)}; font-family: var(--wb-mono); font-size: ${t(.78)}; }
.wb[data-wb-theme="hud"] .wb-hh-bars .c { color: var(--t); white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-bars .n { color: var(--wb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-bars .v { color: var(--wb-text); text-align: right; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-bars .more { grid-column: 1 / -1; color: var(--wb-faint); }
.wb[data-wb-theme="hud"] .wb-hh-kpis { display: grid; grid-template-columns: repeat(2, minmax(${t(6.5)}, auto)); padding: 1px 0 0 1px; }
.wb[data-wb-theme="hud"] .wb-hh-kpi { display: flex; flex-direction: column; gap: ${t(.15)}; min-width: 0; margin: -1px 0 0 -1px; padding: ${t(.6)} ${t(.9)} ${t(.65)};
  border: 1px solid var(--wb-line); background: var(--wb-panel); }
.wb[data-wb-theme="hud"] .wb-hh-kpi .l { display: flex; justify-content: space-between; gap: ${t(.6)}; font-family: var(--wb-hud); font-weight: 600; font-size: ${t(.66)}; letter-spacing: 0.2em; color: var(--wb-faint); white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-kpi .l span { font-family: "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif; font-weight: 400; letter-spacing: 0.05em; color: var(--wb-muted); }
.wb[data-wb-theme="hud"] .wb-hh-kpi b { font-family: var(--wb-hud); font-weight: 700; font-size: ${t(2.4)}; line-height: 1; letter-spacing: 0.02em; font-variant-numeric: tabular-nums; color: var(--wb-text); }
.wb[data-wb-theme="hud"] .wb-hh-kpi.cy b { color: var(--wb-accent); text-shadow: 0 0 ${t(1)} rgba(59, 227, 255, 0.35); }
.wb[data-wb-theme="hud"] .wb-hh-kpi.warn b { color: var(--wb-warn); text-shadow: 0 0 ${t(1)} rgba(255, 181, 71, 0.4); }
.wb[data-wb-theme="hud"] .wb-hh-kpi.ok b { color: var(--wb-ok); text-shadow: 0 0 ${t(1)} rgba(61, 255, 176, 0.3); }

/* 小标签：英文代号 + 中文，读数字体 */
.wb[data-wb-theme="hud"] .wb-hh-tag { display: inline-flex; align-items: center; gap: ${t(.3)}; flex: none; justify-self: start; padding: ${t(.05)} ${t(.4)}; white-space: nowrap;
  font-family: var(--wb-mono); font-size: ${t(.74)}; line-height: 1.5; letter-spacing: 0.05em; color: var(--t, var(--wb-accent));
  border: 1px solid color-mix(in srgb, var(--t, var(--wb-accent)) 45%, transparent); background: color-mix(in srgb, var(--t, var(--wb-accent)) 9%, transparent); }
.wb[data-wb-theme="hud"] .wb-hh-tag .wb-led { width: ${t(.4)}; height: ${t(.4)}; }

/* 等你拍板：一行一条，终端密度 */
.wb[data-wb-theme="hud"] .wb-hh-decide { --hc: var(--wb-warn); padding: ${t(1)} ${t(1.2)} ${t(.8)}; }
.wb[data-wb-theme="hud"] .wb-hh-drow { display: grid; grid-template-columns: auto ${t(3.4)} ${t(6.5)} minmax(0, 1fr) auto; gap: ${t(.8)}; align-items: center; min-width: 0;
  padding: ${t(.55)} ${t(.6)}; font-size: ${t(.9)}; color: var(--wb-text); cursor: pointer; transition: background .12s; }
.wb[data-wb-theme="hud"] .wb-hh-drow + .wb-hh-drow { border-top: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hh-drow:hover, .wb[data-wb-theme="hud"] .wb-hh-drow:focus-visible { outline: none; background: linear-gradient(90deg, rgba(255, 181, 71, 0.1), transparent 70%); }
.wb[data-wb-theme="hud"] .wb-hh-drow .code { font-family: var(--wb-mono); color: var(--c); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-drow .p { color: var(--wb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-drow .go { font-family: var(--wb-hud); font-weight: 600; font-size: ${t(.78)}; letter-spacing: 0.1em; color: var(--wb-warn); opacity: 0.6; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-drow:hover .go, .wb[data-wb-theme="hud"] .wb-hh-drow:focus-visible .go { opacity: 1; }

/* 项目卡：发光代号、状态标签、NEXT / BLOCK 行、分段条、读数页脚；悬停一道扫光 */
.wb[data-wb-theme="hud"] .wb-hh-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${t(19.5)}), 1fr)); gap: var(--wb-gap); }
.wb[data-wb-theme="hud"] .wb-hh-card { position: relative; display: flex; flex-direction: column; gap: ${t(.75)}; min-width: 0; min-height: ${t(15.5)};
  padding: ${t(1.05)} ${t(1.15)} ${t(.95)}; overflow: hidden; cursor: pointer; color: var(--wb-text); transition: border-color .15s, box-shadow .15s; }
.wb[data-wb-theme="hud"] .wb-hh-card:hover, .wb[data-wb-theme="hud"] .wb-hh-card:focus-visible { outline: none; border-color: color-mix(in srgb, var(--c) 55%, transparent);
  box-shadow: inset 0 0 ${t(2.4)} ${t(-1)} color-mix(in srgb, var(--c) 55%, transparent); }
.wb[data-wb-theme="hud"] .wb-hh-card .shine { position: absolute; inset: 0; pointer-events: none; z-index: 2; overflow: hidden; }
.wb[data-wb-theme="hud"] .wb-hh-card .shine::before { content: ""; position: absolute; top: 0; bottom: 0; width: 40%; left: -45%;
  background: linear-gradient(100deg, transparent, color-mix(in srgb, var(--c) 14%, transparent), transparent); }
.wb[data-wb-theme="hud"] .wb-hh-card:hover .shine::before { left: 110%; transition: left .7s ease-out; }
.wb[data-wb-theme="hud"] .wb-hh-card .top { display: flex; align-items: flex-start; gap: ${t(.8)}; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-card .code { flex: none; max-width: ${t(6.5)}; overflow: hidden; font-family: var(--wb-hud); font-weight: 700; font-size: ${t(1.75)}; line-height: 1; letter-spacing: 0.02em;
  color: var(--c); text-shadow: 0 0 ${t(1)} color-mix(in srgb, var(--c) 60%, transparent); }
.wb[data-wb-theme="hud"] .wb-hh-card .id { flex: 1; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-card .name { font-size: ${t(1.12)}; font-weight: 650; }
.wb[data-wb-theme="hud"] .wb-hh-card .summary { font-size: ${t(.8)}; color: var(--wb-muted); margin-top: ${t(.15)}; }
.wb[data-wb-theme="hud"] .wb-hh-card .state { flex: none; }
.wb[data-wb-theme="hud"] .wb-hh-line { display: grid; grid-template-columns: ${t(3.2)} minmax(0, 1fr); gap: ${t(.5)}; min-width: 0; font-size: ${t(.88)}; line-height: 1.55; }
.wb[data-wb-theme="hud"] .wb-hh-line .k { font-family: var(--wb-hud); font-weight: 600; font-size: ${t(.68)}; letter-spacing: 0.16em; color: var(--t, var(--wb-accent)); padding-top: ${t(.25)}; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-line .v { min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-line .more, .wb[data-wb-theme="hud"] .wb-hh-line.empty .v { color: var(--wb-faint); }
.wb[data-wb-theme="hud"] .wb-hh-line.blk .v { color: #ffd9a0; }
.wb[data-wb-theme="hud"] .wb-hh-line.warn .v { color: var(--wb-warn); }
.wb[data-wb-theme="hud"] .wb-hh-card .foot { margin-top: auto; display: flex; flex-direction: column; gap: ${t(.45)}; }
.wb[data-wb-theme="hud"] .wb-hh-card .meta { display: flex; flex-wrap: wrap; align-items: center; gap: ${t(.3)} ${t(1)}; font-family: var(--wb-mono); font-size: ${t(.76)}; letter-spacing: 0.04em; color: var(--wb-muted); }
.wb[data-wb-theme="hud"] .wb-hh-card .meta > span { display: inline-flex; align-items: center; gap: ${t(.35)}; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-card .meta b { font-weight: 400; color: var(--wb-text); }
.wb[data-wb-theme="hud"] .wb-hh-card .meta .warn b { color: var(--wb-warn); }
.wb[data-wb-theme="hud"] .wb-hh-card .meta .live b { color: var(--wb-ok); }
.wb[data-wb-theme="hud"] .wb-hh-card .enter { margin-left: auto; font-family: var(--wb-hud); font-weight: 600; letter-spacing: 0.1em; color: var(--c); opacity: 0; transition: opacity .15s; }
.wb[data-wb-theme="hud"] .wb-hh-card:hover .enter, .wb[data-wb-theme="hud"] .wb-hh-card:focus-visible .enter { opacity: 1; }

/* 底部：日志控制台 + 系统矩阵（展开内容占满整行） */
.wb[data-wb-theme="hud"] .wb-hh-lower { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: var(--wb-gap); min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-system { display: contents; }
.wb[data-wb-theme="hud"] .wb-hh-log, .wb[data-wb-theme="hud"] .wb-hh-sys { padding: ${t(1)} ${t(1.2)}; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-console { font-family: var(--wb-mono); font-size: ${t(.84)}; line-height: 1.95; padding: ${t(.6)} ${t(.85)}; background: rgba(2, 6, 12, 0.55); border: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hh-ln { display: grid; grid-template-columns: ${t(6)} ${t(3.2)} ${t(5.6)} minmax(0, 1fr); gap: ${t(.7)}; align-items: center; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hh-ev { padding: ${t(.15)} 0; }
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
.wb[data-wb-theme="hud"] .wb-hh-ln .wb-hh-tag { font-size: ${t(.72)}; }
.wb[data-wb-theme="hud"] .wb-hh-ln .d { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #c6dceb;
  font-family: "Inter", "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif; font-size: ${t(.86)}; }
.wb[data-wb-theme="hud"] .wb-hh-ln .d.hint { grid-column: 3 / -1; color: var(--wb-muted); }
.wb[data-wb-theme="hud"] .wb-hh-ln .cur { grid-column: 3 / -1; color: var(--wb-accent); }
.wb[data-wb-theme="hud"] .wb-hh-ln .cur::after { content: "\\2588"; margin-left: ${t(.2)}; animation: wb-blink 1s steps(2) infinite; }
.wb[data-wb-theme="hud"] .wb-hh-matrix { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 1px 0 0 1px; }
.wb[data-wb-theme="hud"] .wb-hh-cell { position: relative; display: flex; flex-direction: column; gap: ${t(.35)}; min-width: 0; margin: -1px 0 0 -1px; padding: ${t(.75)} ${t(.85)};
  font: inherit; text-align: left; color: var(--wb-text); background: var(--wb-panel); border: 1px solid var(--wb-line); cursor: pointer; transition: background .12s; }
.wb[data-wb-theme="hud"] .wb-hh-cell:hover { background: var(--wb-panel-3); }
.wb[data-wb-theme="hud"] .wb-hh-cell:focus-visible { outline: 1px solid var(--t); outline-offset: -2px; z-index: 2; }
.wb[data-wb-theme="hud"] .wb-hh-cell.active { z-index: 1; border-color: color-mix(in srgb, var(--t) 55%, transparent); background: color-mix(in srgb, var(--t) 9%, var(--wb-panel)); box-shadow: inset 0 2px 0 var(--t); }
.wb[data-wb-theme="hud"] .wb-hh-cell .h { display: flex; align-items: center; gap: ${t(.45)}; min-width: 0; font-size: ${t(.9)}; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-cell .h .id { margin-left: auto; font-family: var(--wb-mono); font-size: ${t(.68)}; color: var(--wb-faint); }
.wb[data-wb-theme="hud"] .wb-hh-cell.active .h .id { color: var(--t); }
.wb[data-wb-theme="hud"] .wb-hh-cell .v { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--wb-mono); font-size: ${t(.82)}; color: var(--wb-muted); }
.wb[data-wb-theme="hud"] .wb-hh-cell .v b { font-weight: 400; color: var(--t); }
.wb[data-wb-theme="hud"] .wb-hh-sysbody { grid-column: 1 / -1; min-width: 0; padding: ${t(1)} ${t(1.2)}; }

/* 全局会话：紫色角标的外框 + CH-00 标题；内嵌 ChatDockPanel 去掉自己的框，抽屉模式下跟随外框 */
.wb[data-wb-theme="hud"] .wb-home .wb-hh-dock { --hc: var(--wb-violet); }
.wb[data-wb-theme="hud"] .wb-hh-hubhead { position: relative; flex: none; display: flex; align-items: center; gap: ${t(.6)}; min-width: 0; padding: ${t(.7)} ${t(1)} ${t(.6)}; border-bottom: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hh-hubhead::after { content: ""; position: absolute; left: ${t(1)}; bottom: -1px; width: ${t(3.5)}; height: 1px; background: var(--hc); box-shadow: 0 0 ${t(.5)} var(--hc); }
.wb[data-wb-theme="hud"] .wb-hh-hubhead .ch { font-family: var(--wb-mono); font-size: ${t(.75)}; color: var(--hc); }
.wb[data-wb-theme="hud"] .wb-hh-hubhead .t { font-family: var(--wb-hud); font-weight: 700; letter-spacing: 0.06em; white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hh-hubhead .en { font-family: var(--wb-hud); font-weight: 600; font-size: ${t(.66)}; letter-spacing: 0.22em; color: var(--hc); opacity: 0.75; }
.wb[data-wb-theme="hud"] .wb-hh-hubhead .meta { margin-left: auto; font-family: var(--wb-mono); font-size: ${t(.75)}; color: var(--wb-muted); white-space: nowrap; }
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
  .wb[data-wb-theme="hud"] .wb-home .wb-hh-dock { box-shadow: 0 ${t(1)} ${t(3)} rgba(0, 0, 0, 0.6); }
}
@container (max-width: 760px) {
  .wb[data-wb-theme="hud"] .wb-hh-hero { grid-template-columns: minmax(0, 1fr); }
  .wb[data-wb-theme="hud"] .wb-hh-gauge { display: none; }
  .wb[data-wb-theme="hud"] .wb-hh-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .wb[data-wb-theme="hud"] .wb-hh-drow { grid-template-columns: auto ${t(3)} minmax(0, 1fr); }
  .wb[data-wb-theme="hud"] .wb-hh-drow .p, .wb[data-wb-theme="hud"] .wb-hh-drow .go { display: none; }
  .wb[data-wb-theme="hud"] .wb-hh-ln { grid-template-columns: ${t(6)} ${t(3.2)} minmax(0, 1fr); }
  .wb[data-wb-theme="hud"] .wb-hh-ln .wb-hh-tag { display: none; }
  .wb[data-wb-theme="hud"] .wb-hh-ln .d .lb { display: inline; }
  .wb[data-wb-theme="hud"] .wb-hh-ln .d.hint, .wb[data-wb-theme="hud"] .wb-hh-ln .cur { grid-column: 3 / -1; }
}
`);const Mr={已完成:["var(--wb-ok)","DONE"],进行中:["var(--wb-accent)","RUN"],下一步:["var(--wb-accent)","NEXT"],阻塞:["var(--wb-warn)","BLK"],卡点:["var(--wb-warn)","BLK"],风险:["var(--wb-warn)","RISK"],注意:["var(--wb-muted)","NOTE"],汇报:["var(--wb-violet)","RPT"]};function Pa(a){if(typeof a!="number"||a<=0)return"--";const n=Math.max(0,Math.floor((Date.now()-a)/6e4));if(n<1)return"NOW";if(n<60)return`${X(n)}M`;const o=Math.floor(n/60);return o<24?`${X(o)}H`:`${X(Math.floor(o/24))}D`}function La(){const a=new Date;return`${X(a.getMonth()+1)}-${X(a.getDate())} ${X(a.getHours())}:${X(a.getMinutes())}`}function Dr(a){const n=/^([^：]{1,4})(：|已解除|已清空)(.*)$/.exec(a);if(n===null)return{label:void 0,text:a};const o=Mr[n[1]]||["var(--wb-muted)","INFO"];return{label:n[1],en:o[1],tone:n[2]==="已解除"||n[2]==="："&&/^(无|暂无|没有)([。；;，,（(：:\s]|$)/.test(n[3].trim())?"var(--wb-ok)":o[0],text:n[2]==="："?n[3]:n[2]}}function Ar({entries:a,projects:n}){const o=(a||[]).slice(0,12);return e("div",{className:"wb-hh-ticker",role:"marquee","aria-label":"实时动态"},e("span",{className:"live"},"LIVE"),e("div",{className:"track"},o.length===0?e("div",{className:"run idle"},e("span",null,e("i",null,La())," ",e("b",{style:{color:"var(--wb-accent)"}},"SYS")," ",e("span",{className:"x"},"等待新事件"))):e("div",{className:"run",style:{"--wb-hh-dur":`${Math.max(30,o.length*10)}s`}},...o.map(r=>{const s=n.findIndex(d=>d.id===r.projectId),i=n[s],l=i?i.code||i.name:r.projectId;return e("span",{key:`${r.at}-${r.projectId}-${r.role||""}`},e("i",null,r.time)," ",e("b",{style:{color:i?ie(i,s):"var(--wb-muted)"}},r.role?`${l}·${r.role}`:l)," ",e("span",{className:"x"},(r.parts||[]).join("；")))}))))}function at({en:a,label:n,value:o,tone:r,hint:s}){return e("div",{className:`wb-hh-kpi${r?` ${r}`:""}`,title:s},e("div",{className:"l"},a,e("span",null,n)),e("b",null,X(o)))}function _r({projects:a,totals:n,running:o,blockedNames:r,hubHere:s,error:i}){const l=a.length,d=n.blocked,c=s?"在右侧全局会话":"在全局会话里",m=new Date,b=`${m.getFullYear()}-${X(m.getMonth()+1)}-${X(m.getDate())} ${["SUN","MON","TUE","WED","THU","FRI","SAT"][m.getDay()]}`,g=i!==void 0?["LINK DEGRADED","var(--wb-err)"]:d>0?[`${X(d)} AWAITING DECISION`,"var(--wb-warn)"]:["ALL LINKS NOMINAL","var(--wb-ok)"];let h,u;l===0?(h="还没有项目",u="点右上角「新建项目」，或在 projects/<目录>/.workbench/project.json 声明一个项目后刷新。"):d>0?(h=[`${l} 个项目在推进，`,e("em",{key:"n"},`${d} 处`),"等你拍板"],u=`全局会话开场会读到全部交接；需要哪个项目动手，${c}直接派单。`):(h=[`${l} 个项目在推进，`,e("em",{key:"n",className:"ok"},"一切顺利")],u=`各项目 §0 里没有阻塞；需要哪个项目动手，${c}直接派单。`);const w=a.slice(0,8);return e("section",{className:"wb-glass wb-hh-hero wb-boot",style:{"--i":0},"data-workbench-hero":""},e("div",{className:"wb-hh-gauge"},e(ra,{done:n.done,total:n.open+n.done})),e("div",{className:"wb-hh-hero-text"},e("div",{className:"wb-hh-eyebrow"},e("span",null,"SYS.STATUS"),e("span",{className:"sep"},"//"),e("span",null,b),e("span",{className:"sep"},"//"),e("span",{className:"st",style:{"--t":g[1]}},g[0])),e("h1",null,h),e("div",{className:"sub"},u,n.unread>0?e("span",{className:"msg",title:"项目推给全局会话的新进展，全局会话下一轮自动带上"},`NEW ${X(n.unread)} 新进展`):null),w.length===0?null:e("div",{className:"wb-hh-bars"},...w.flatMap((p,v)=>{const y=ie(p,v),$=p.todos.doneCount,I=p.todos.openCount+$;return[e("span",{key:`${p.id}-c`,className:"c",style:{"--t":y}},p.code||"—"),e("span",{key:`${p.id}-n`,className:"n",title:p.name},p.name),e(ht,{key:`${p.id}-s`,done:$,total:I,tone:y}),e("span",{key:`${p.id}-v`,className:"v"},`${X($)}/${X(I)}`)]}),a.length>w.length?e("span",{key:"more",className:"more"},`+${a.length-w.length} 个项目`):null)),e("div",{className:"wb-hh-kpis","data-workbench-stats":""},e(at,{en:"PROJ",label:"项目",value:l,tone:"cy"}),e(at,{en:"TODO",label:"未完成",value:n.open,hint:`已完成 ${n.done} 项`}),e(at,{en:"BLOCK",label:"阻塞",value:d,tone:d>0?"warn":void 0,hint:r||"没有阻塞"}),e(at,{en:"RUN",label:"运行中",value:o,tone:o>0?"ok":void 0,hint:"运行中会话"})))}function Pr({projects:a,onEnter:n,idx:o}){const r=a.map((s,i)=>({project:s,index:i,block:we(s,"阻塞","卡点")})).filter(s=>pe(s.block));return r.length===0?null:e("section",{className:"wb-glass wb-hh-decide wb-boot",style:{"--i":1},"data-workbench-decisions":String(r.length)},e(xe,{idx:o,title:"等你拍板",en:"DECISIONS",meta:`SRC §0 阻塞 · ${X(r.length)} 条`}),...r.map(({project:s,index:i,block:l})=>e("div",{key:s.id,role:"button",tabIndex:0,title:l,className:"wb-hh-drow",style:{"--c":ie(s,i)},"data-workbench-decision":s.id,onClick:()=>n(s.id),onKeyDown:Le(()=>n(s.id))},e("span",{className:"wb-led blink",style:{"--t":"var(--wb-warn)"},"aria-hidden":!0}),e("span",{className:"code"},s.code||"—"),e("span",{className:"p"},s.name),e("span",{className:"wb-clamp1"},l),e("span",{className:"go","aria-hidden":!0},"处理 ›"))))}function Lr({project:a,accent:n,sessions:o,onEnter:r,order:s,menu:i,drag:l,boot:d=!0}){const c=o||[],m=c[0],b=c.filter(N=>N.running).length,g=we(a,"汇报"),h=we(a,"进行中"),u=we(a,"下一步"),w=we(a,"阻塞","卡点"),p=pe(w),v=u===void 0||u===""?void 0:Kt(u),y=a.todos.doneCount,$=a.todos.openCount+y,I=a.inbox?a.inbox.unread:0,k=(a.handoffFields||[]).some(N=>N.label!==""),C=(N,T,A,W,R)=>e("div",{key:N,className:`wb-hh-line${R?` ${R}`:""}`},e("span",{className:"k",style:A?{"--t":A}:void 0},T),W);let z;return v!==void 0?z=C("lead","NEXT",void 0,e("span",{className:"v wb-clamp2"},v.first,v.more>0?e("span",{className:"more"},`（另 ${v.more} 项）`):null)):h!==void 0&&h!==""?z=C("lead","RUN",void 0,e("span",{className:"v wb-clamp2"},h)):k||a.handoff===""?z=C("lead","NEXT","var(--wb-faint)",e("span",{className:"v"},a.handoff===""?"（§0 交接为空）":"（§0 里没写下一步）"),"empty"):z=C("lead","§0",void 0,e("span",{className:"v wb-clamp3"},a.handoff)),e("div",{"data-workbench-project":a.id,role:"button",tabIndex:0,title:a.handoff||a.name,className:`wb-glass wb-hh-card${d?" wb-boot":""}${l?l.className:""}`,style:{"--c":n,"--hc":n,"--i":2+Math.min(s,6)},onClick:r,onKeyDown:Le(r),...l?l.props:{}},e("span",{className:"shine","aria-hidden":!0}),l?l.grip:null,e("div",{className:"top"},e("span",{className:"code","aria-hidden":!0},a.code||a.name.slice(0,1)),e("div",{className:"id"},e("div",{className:"name-row"},e("div",{className:"name wb-clamp1"},a.name),p?e("span",{className:"wb-hh-tag",style:{"--t":"var(--wb-warn)"},title:w},e("span",{className:"wb-led blink",style:{"--t":"var(--wb-warn)"}}),"BLOCKED"):e("span",{className:"wb-hh-tag",style:{"--t":"var(--wb-ok)"}},"NOMINAL")),a.summary?e("div",{className:"summary wb-clamp1"},a.summary):null),i||null),pe(g)?C("rpt","RPT","var(--wb-violet)",e("span",{className:"v wb-clamp1"},g)):null,z,p?C("blk","BLOCK","var(--wb-warn)",e("span",{className:"v wb-clamp1"},w),"blk"):null,...(a.warnings||[]).map((N,T)=>C(`w${T}`,"WARN","var(--wb-warn)",e("span",{className:"v wb-clamp2"},N),"warn")),e("div",{className:"foot"},e(ht,{done:y,total:$,tone:n}),e("div",{className:"meta"},e("span",{title:`待办 ${a.todos.openCount} 项未完成，${y} 项已完成`},"TODO",e("b",null,`${X(y)}/${X($)}`)),e("span",{title:m?m.displayTitle||"":"暂无会话"},"SES",e("b",null,X(c.length))),e("span",{title:m?`最近会话 ${new Date(m.updatedAt).toLocaleString()}`:"暂无会话"},"LAST",e("b",null,m?Pa(m.updatedAt):"--")),I>0?e("span",{className:"warn",title:`待接收任务 ${I} 条：该项目会话下次发言时送达`},"TASK",e("b",null,X(I))):null,b>0?e("span",{className:"live",title:`${b} 个会话运行中`},e("span",{className:"wb-led",style:{"--t":"var(--wb-ok)"},"aria-hidden":!0}),"LIVE",e("b",null,X(b))):null,e("span",{className:"enter","aria-hidden":!0},"ENTER ›"))))}function Hr({entries:a,projects:n,onEnter:o}){const r=a||[],s=e("div",{key:"cursor",className:"wb-hh-ln"},e("span",{className:"t"},La()),e("span",{className:"c",style:{"--c":"var(--wb-accent)"}},"SYS"),e("span",{className:"cur"},"等待新事件"));if(r.length===0)return e("div",{className:"wb-hh-console"},e("div",{className:"wb-hh-ln"},e("span",{className:"t"},"--"),e("span",{className:"c",style:{"--c":"var(--wb-faint)"}},"SYS"),e("span",{className:"d hint"},"还没有动态：项目会话每轮结束时，§0 有变化就会记一条。")),s);const i=r.slice(0,8).reverse();return e("div",{className:"wb-hh-console","data-workbench-progress":String(r.length)},...i.map((l,d)=>{const c=n.findIndex(w=>w.id===l.projectId),m=n[c],b=(l.parts||[]).length===0?[""]:l.parts,g=l.by==="user"?"页面修改":l.by==="external"?"文件被直接修改":"",h=m?()=>o(m.id):void 0,u=(w,p)=>{const v=Dr(w);return e("div",{key:p,className:`wb-hh-ln${p===0?"":" sub"}`},e("span",{className:"t"},p===0?l.time:""),e("span",{className:"c"},p===0?`${m?m.code||m.name:l.projectId}${l.role?`·${l.role}`:""}`:"└"),v.label===void 0?e("span",{className:"wb-hh-tag",style:{"--t":"var(--wb-muted)"}},"INFO"):e("span",{className:"wb-hh-tag",style:{"--t":v.tone}},`${v.en}·${v.label}`),e("span",{className:"d"},v.label===void 0?null:e("span",{className:"lb"},`${v.label}：`),v.text))};return e("div",{key:`${l.at}-${l.projectId}-${l.role||""}`,className:`wb-hh-ev${h?" link":""}${d===i.length-1?" newest":""}`,style:{"--c":m?ie(m,c):"var(--wb-muted)"},title:[m?m.name:l.projectId,b.join(`
`),g].filter(Boolean).join(`
`),role:h?"button":void 0,tabIndex:h?0:void 0,onClick:h,onKeyDown:h?Le(h):void 0},...b.map(u))}),s)}function Br({tab:a,onTab:n,hubOwner:o,hubFiles:r,reloadHubFiles:s,projects:i,reload:l,health:d,backups:c,idx:m}){const b=_a(a),[g,h]=Da(a),[u]=d,w=u.result,[p]=c,v=p.backups&&p.backups[0],y=r&&r.files?r.files.memory:void 0,$=y&&Array.isArray(y.todos)?y.todos.filter(T=>!T.done).length:void 0,I=o&&o.inbox?o.inbox.unread:0,C=[{key:"health",id:"HC-01",en:"HEALTH",label:"体检",title:"项目目录、宪法、技能等的检查结果",tone:w?w.counts.fail>0?f.error:w.counts.warn>0?f.warn:f.ok:f.muted,blink:!!w&&(w.counts.fail>0||w.counts.warn>0),main:w?`√${w.counts.ok}`:u.busy?"体检中…":u.error?"体检失败":"未体检",rest:w?`Δ${w.counts.warn} · ✗${w.counts.fail}`:""},{key:"backup",id:"BK-02",en:"BACKUP",label:"备份",title:"工作台资产备份到 _backup/",tone:p.backups!==void 0&&v===void 0?f.warn:f.accent,blink:p.backups!==void 0&&v===void 0,main:p.error?"读取失败":p.backups===void 0?"…":v?`-${Pa(new Date(v.createdAt).getTime())}`:"还没有备份",rest:!p.error&&v?`${v.files} 个文件`:""},o===void 0?null:{key:"hub",id:"GL-03",en:"GLOBAL",label:"全局信息",title:"全局会话自己的记忆、定位卡和待办（hub/.workbench/）",tone:"var(--wb-violet)",blink:!1,main:$===void 0?"…":`待办 ${X($)}`,rest:I>0?`新进展 ${I}`:""},{key:"cost",id:"CO-05",en:"COST",label:"费用与用量",title:"各项目按 token 和单价算的金额，对照账号实际扣费",tone:f.accent,blink:!1,main:g&&g.since?He(g.estimate.today,"CNY"):g===null?"读取失败":g===void 0?"…":"开始记录",rest:g&&g.since?`今天 · 本月 ${He(g.estimate.month,"CNY")}`:""},{key:"incidents",id:"IN-04",en:"INCIDENTS",label:"事故复盘",title:"事故复盘台账",tone:b&&b.open>0?f.warn:f.muted,blink:!!(b&&b.open>0),main:b===void 0?"…":b===null?"读取失败":X(b.total),rest:b?b.open>0?`条 · ${b.open} 待落地`:"条":""}].filter(Boolean),z=C.find(T=>T.key===a);let N=null;return a==="hub"&&o!==void 0?N=e("div",{"data-workbench-hub-info":""},e("div",{className:"wb-home-sysnote"},"全局会话自己的记忆、定位卡和待办（hub/.workbench/），开场注入全局会话。"),e("div",{className:"wb-home-hubgrid"},e("div",{className:"wb-home-hubmem"},e(yt,{key:"hub",project:o,accent:f.accent,filesState:r,reloadFiles:s})),e(kt,{key:"hub-status",project:o,accent:f.accent,projects:i,filesState:r,reloadFiles:s,reloadOverview:l}))):a==="health"?N=e(qt,{health:d}):a==="backup"?N=e(fa,{backups:c}):a==="incidents"?N=e(ga,{projects:i}):a==="cost"&&(N=e(Aa,{cost:g,onReload:h})),e("div",{className:"wb-hh-system","data-workbench-system":a||""},e("div",{className:"wb-glass wb-hh-sys wb-boot",style:{"--i":7}},e(xe,{idx:m,title:"系统",en:"SYSTEMS",meta:N?"再点一次收起":"点开看详情"}),e("div",{className:"wb-hh-matrix"},...C.map(T=>e("button",{key:T.key,type:"button",title:T.title,className:`wb-hh-cell${a===T.key?" active":""}`,style:{"--t":T.tone},"data-workbench-system-tab":T.key,"aria-expanded":a===T.key,onClick:()=>n(a===T.key?null:T.key)},e("span",{className:"h"},e("span",{className:`wb-led${T.blink?" blink":""}`,"aria-hidden":!0}),T.label,e("span",{className:"id"},T.id)),e("span",{className:"v"},e("b",null,T.main),T.rest?` ${T.rest}`:""))))),N===null?null:e("div",{className:"wb-glass wb-hh-sysbody",style:z?{"--hc":z.tone}:void 0,"data-workbench-system-body":a},e(xe,{idx:z?z.id:void 0,title:z?z.label:"",en:z?z.en:void 0},e(S,{onClick:()=>n(null),attrs:{"data-workbench-system-close":""}},"收起")),N))}function Ur({rootRef:a,leftRef:n,rootClass:o,topBar:r,data:s,projects:i,perProject:l,running:d,error:c,loading:m,onEnter:b,creating:g,setCreating:h,onCreated:u,reload:w,totals:p,blockedNames:v,docked:y,hub:$,hubSessions:I,hubShown:k,unread:C,hubFiles:z,reloadHubFiles:N,hubOwner:T,systemTab:A,pickSystem:W,health:R,backups:M,faces:D,SessionProvider:B,renderSlot:U,cardDrag:E}){const _=Z.useRef(!0);K(()=>{const ae=setTimeout(()=>{_.current=!1},1500);return()=>clearTimeout(ae)},[]);let O=0;const H=()=>X(++O),G=p.blocked>0?H():void 0,L=H(),J=H(),q=H();return e("div",{ref:a,className:o,"data-workbench-home":""},r,e(Ar,{entries:s?s.progress:void 0,projects:i}),e("div",{className:"wb-home-shell"},e("div",{ref:n,className:"wb-home-left wb-scroll","data-workbench-home-left":""},g==="import"?e(Xt,{projects:i,onCancel:()=>h(!1),onDone:u}):g?e(Vt,{projects:i,onCancel:()=>h(!1),onCreated:u}):null,s&&s.relocate?e(ua,{key:"relocate",result:s.relocate,onDone:w}):null,e(pa,{key:"attention",onEnter:b}),!g&&s&&s.setup&&!s.setup.complete?e(sa,{key:"setup",setup:s.setup,onCreate:()=>h("new"),onImport:()=>h("import"),onDone:w}):null,s?e(Jt,{ledger:s.ledger,onCleared:w}):null,s===void 0?e("div",{className:"wb-home-empty wb-glass"},m?"加载中…":"没有数据"):e(_r,{projects:i,totals:p,running:d,blockedNames:v,hubHere:y,error:c}),s===void 0?null:e(Pr,{projects:i,onEnter:b,idx:G}),s===void 0?null:e("section",{"data-workbench-projects":String(i.length)},e(xe,{idx:L,title:"项目",en:"OPERATIONS",meta:i.length===0?"":Ha(s,i)||(E.error?`排序没保存：${E.error}`:"悬停看完整交接 · 点击进入 · 按住左上角拖动排序")},e(Zt,{label:"管理项目"})),i.length===0?e("div",{className:"wb-home-empty wb-glass"},"还没有项目。点右上角“新建项目”，或在 projects/<目录>/.workbench/project.json 声明一个项目后刷新。"):e("div",{className:"wb-hh-cards"},...E.arrange().map((ae,V)=>{const ee=i[ae];return e(Lr,{key:ee.id,project:ee,accent:ie(ee,ae),sessions:l[ae]||[],order:V,boot:_.current,onEnter:()=>b(ee.id),menu:e(ea,{project:ee,running:(l[ae]||[]).some(de=>de.running)}),drag:E.forCard(ee)})})),e(na,{closed:s.closedProjects})),s&&s.problems&&s.problems.length>0?e("section",{className:"wb-home-problems","data-workbench-problems":String(s.problems.length)},e("div",{className:"head"},e(j,{name:"alert",size:"1em"}),`问题项目 ${s.problems.length} 个（未注册）`),...s.problems.map((ae,V)=>e("div",{key:V,className:"row"},e("code",null,ae.dir),`：${ae.message}`))):null,e("section",{className:"wb-hh-lower"},e("div",{className:"wb-glass wb-hh-log wb-boot",style:{"--i":6}},e(xe,{idx:J,title:"最近动态",en:"EVENT LOG",meta:"每轮结束自动记录 §0 变化 · 最新在下"}),e(Ma,{monthly:s?s.progressMonthly:void 0,projects:i}),e(Hr,{entries:s?s.progress:void 0,projects:i,onEnter:b})),e(Br,{tab:A,onTab:W,hubOwner:T,hubFiles:z,reloadHubFiles:N,projects:i,reload:w,health:R,backups:M,idx:q}))),y?e("div",{className:"wb-chat wb-glass wb-hh-dock","data-workbench-hub-dock":k?"open":"closed"},e("div",{className:"wb-hh-hubhead"},e("span",{className:"ch"},"CH-00"),e("span",{className:"t"},"全局会话"),e("span",{className:"en"},"GLOBAL"),e("span",{className:"meta",title:C>0?`新进展 ${C} 条，全局会话下一轮自动带上`:"全局会话的会话数"},C>0?`NEW ${X(C)}`:`SES ${X(I.length)}`)),e(Nt,{key:"hub",project:$,accent:"var(--wb-violet)",sessions:I,faces:D,SessionProvider:B,renderSlot:U})):null))}function Ha(a,n){const o=a&&a.openHintCount;return o&&n.length>o?`打开了 ${n.length} 个项目，全局简报会变长；不常用的可以在“管理项目”里关闭`:""}function jr({data:a,projects:n,perProject:o,running:r,hubSessions:s,faces:i,reload:l,error:d,loading:c,onEnter:m,SessionProvider:b,renderSlot:g,health:h,backups:u}){const{theme:w}=Te(),[p,v]=x(!1),[y,$]=x(Ra),I=Y=>{Ra=Y,$(Y)},[k,C]=x(!1),[z,N]=x(!1),[T,A]=x(()=>{const Y=gt;return gt=null,Y}),[W,R]=x(0),M=Z.useRef(T!==null?"force":null),D=Z.useRef(null),B=Z.useRef(null);K(()=>{const Y=D.current;if(Y===null||typeof ResizeObserver!="function")return;const te=()=>Y.querySelector(".wb-hh-ticker")||Y.querySelector("[data-workbench-topbar]"),se=()=>{N(Y.getBoundingClientRect().width<=xr);const ne=te();ne!==null&&Y.style.setProperty("--wb-home-drawer-top",`${ne.offsetTop+ne.offsetHeight}px`)},P=new ResizeObserver(se);P.observe(Y);const Q=te();return Q!==null&&P.observe(Q),se(),()=>P.disconnect()},[w]),K(()=>{const Y=M.current;if(M.current=null,Y===null)return;const te=requestAnimationFrame(()=>{const se=B.current;if(se===null)return;const P=se.querySelector("[data-workbench-system-body]")||se.querySelector(".wb-home-sys, .wb-hh-sys");if(P===null)return;const Q=P.getBoundingClientRect().top-se.getBoundingClientRect().top;Y==="force"?se.scrollTo({top:Math.max(0,se.scrollTop+Q-8),behavior:"smooth"}):Q>se.clientHeight*.7&&se.scrollTo({top:Math.max(0,se.scrollTop+Q-se.clientHeight*.3),behavior:"smooth"})});return()=>cancelAnimationFrame(te)},[T,W]);const U=Y=>{M.current="force",A(Y),R(te=>te+1)},E=Y=>{M.current=Y===null?null:"nearest",A(Y),R(te=>te+1)},_=async Y=>{v(!1),await l(),m(Y)},O=typeof b=="function"&&i.sessionService&&typeof i.sessionService.retain=="function",H=a&&a.hub?{id:"hub",name:"全局会话",code:null,workspaceId:a.hub.workspaceId}:void 0,G=H!==void 0&&O,L=a&&a.hub&&a.hub.inbox?a.hub.inbox.unread:0,[J,q]=va("hub"),ae=So(n),V=H===void 0?void 0:{...H,inbox:a.hub.inbox},ee=n.reduce((Y,te)=>({open:Y.open+te.todos.openCount,done:Y.done+te.todos.doneCount,blocked:Y.blocked+(pe(we(te,"阻塞","卡点"))?1:0),tasks:Y.tasks+(te.inbox?te.inbox.unread:0)}),{open:0,done:0,blocked:0,unread:L,tasks:0}),de=n.filter(Y=>pe(we(Y,"阻塞","卡点"))).map(Y=>Y.name).join("、"),he=z?k:!y,ue=()=>z?C(!k):I(!y),ot=["wb-page","wb-home",G?"":"no-hub",y?"hub-hidden":"",k?"hub-open":""].filter(Boolean).join(" "),Ye=e(oa,{faces:i,projects:n,closed:a?a.closedProjects||[]:[],perProject:o,activeId:void 0,onHome:()=>{},onEnter:m},e(Qt,{data:a,health:h,backups:u,onOpen:U}),d===void 0?null:e("span",{className:"wb-home-error",title:d},e(j,{name:"alert",size:"1em"}),e("span",{className:"wb-clamp1"},`读取失败：${d}`)),e("span",{className:"wb-sep"}),G?e(S,{attrs:{"data-workbench-hub-toggle":"","aria-pressed":he},onClick:ue,title:z?"打开或收起右侧滑出的全局会话":"显示或收起右侧的全局会话"},e(j,{name:"chat",size:"1em"}),`${he?"收起":z?"打开":"显示"}全局会话${L>0?`（新进展 ${L}）`:""}`):null,H&&!O?e(S,{onClick:()=>s.length>0?i.nav.open(s[0].id):i.nav.start(H.workspaceId)},e(j,{name:"chat",size:"1em"}),"全局会话"):null,e(S,{icon:!0,onClick:()=>{window.dispatchEvent(new Event(ke))},disabled:c,title:c?"读取中…":"重新读取项目",attrs:{"aria-label":"刷新"}},e(j,{name:"refresh",size:"1.05em"})),e(S,{onClick:()=>v(Y=>Y==="import"?!1:"import"),title:"把电脑上已有的项目（git 仓库）复制进工作台；带工作台记忆的项目直接接上",attrs:{"data-workbench-import-open":""}},e(j,{name:"plus",size:"1em"}),"导入项目"),e(S,{primary:!0,onClick:()=>v(Y=>Y==="new"?!1:"new"),title:"在 projects/ 下新建并注册一个项目",attrs:{"data-workbench-new-open":""}},e(j,{name:"plus",size:"1em"}),"新建项目"));return w==="hud"?e(Ur,{rootRef:D,leftRef:B,rootClass:ot,topBar:Ye,data:a,projects:n,perProject:o,running:r,error:d,loading:c,onEnter:m,creating:p,setCreating:v,onCreated:_,reload:l,totals:ee,blockedNames:de,docked:G,hub:H,hubSessions:s,hubShown:he,unread:L,hubFiles:J,reloadHubFiles:q,hubOwner:V,systemTab:T,pickSystem:E,health:h,backups:u,faces:i,SessionProvider:b,renderSlot:g,cardDrag:ae}):e("div",{ref:D,className:ot,"data-workbench-home":""},Ye,e("div",{className:"wb-home-shell"},e("div",{ref:B,className:"wb-home-left wb-scroll","data-workbench-home-left":""},p==="import"?e(Xt,{projects:n,onCancel:()=>v(!1),onDone:_}):p?e(Vt,{projects:n,onCancel:()=>v(!1),onCreated:_}):null,a&&a.relocate?e(ua,{key:"relocate",result:a.relocate,onDone:l}):null,e(pa,{key:"attention",onEnter:m}),!p&&a&&a.setup&&!a.setup.complete?e(sa,{key:"setup",setup:a.setup,onCreate:()=>v("new"),onImport:()=>v("import"),onDone:l}):null,a?e(Jt,{ledger:a.ledger,onCleared:l}):null,a===void 0?e("div",{className:"wb-home-empty wb-glass"},c?"加载中…":"没有数据"):e(Cr,{projects:n,totals:ee,running:r,blockedNames:de,hubHere:G}),a===void 0?null:e(zr,{projects:n,onEnter:m}),a===void 0?null:e("section",{"data-workbench-projects":String(n.length)},e(tt,{title:"项目",hint:n.length===0?"":Ha(a,n)||(ae.error?`排序没保存：${ae.error}`:"悬停看完整交接，点击进入；按住左上角角标拖动排序")},e(Zt,{label:"管理项目"})),n.length===0?e("div",{className:"wb-home-empty wb-glass"},"还没有项目。点右上角“新建项目”，或在 projects/<目录>/.workbench/project.json 声明一个项目后刷新。"):e("div",{className:"wb-home-cards"},...ae.arrange().map(Y=>{const te=n[Y];return e(Tr,{key:te.id,project:te,accent:ie(te,Y),sessions:o[Y]||[],onEnter:()=>m(te.id),menu:e(ea,{project:te,running:(o[Y]||[]).some(se=>se.running)}),drag:ae.forCard(te)})})),e(na,{closed:a.closedProjects})),a&&a.problems&&a.problems.length>0?e("section",{className:"wb-home-problems","data-workbench-problems":String(a.problems.length)},e("div",{className:"head"},e(j,{name:"alert",size:"1em"}),`问题项目 ${a.problems.length} 个（未注册）`),...a.problems.map((Y,te)=>e("div",{key:te,className:"row"},e("code",null,Y.dir),`：${Y.message}`))):null,e("section",{className:"wb-home-lower"},e("div",{className:"wb-home-feed wb-glass"},e(tt,{title:"最近动态",hint:"插件每轮结束自动记录 §0 变化，全局会话开场也会读到"}),e(Ma,{monthly:a?a.progressMonthly:void 0,projects:n}),e(Er,{entries:a?a.progress:void 0,projects:n,onEnter:m})),e(Rr,{tab:T,onTab:E,hubOwner:V,hubFiles:J,reloadHubFiles:q,projects:n,reload:l,health:h,backups:u}))),G?e("div",{className:"wb-chat","data-workbench-hub-dock":he?"open":"closed"},e(Nt,{key:"hub",project:H,accent:f.accent,sessions:s,faces:i,SessionProvider:b,renderSlot:g})):null))}me.push(`
/* project page · head */
.wb .wb-proj-hero { display: flex; align-items: center; gap: ${t(1.1)}; row-gap: ${t(.6)}; padding: ${t(.2)} ${t(.4)}; flex: none; flex-wrap: wrap; min-width: 0; }
.wb .wb-proj-big {
  width: ${t(3.6)}; height: ${t(3.6)}; border-radius: ${t(1)}; display: grid; place-items: center; flex: none;
  font-family: var(--wb-mono); font-weight: 700; font-size: ${t(1.05)}; color: var(--c);
  background: linear-gradient(145deg, color-mix(in srgb, var(--c) 30%, transparent), color-mix(in srgb, var(--c) 6%, transparent));
  border: 1px solid color-mix(in srgb, var(--c) 55%, transparent); box-shadow: 0 0 ${t(2)} ${t(-.5)} var(--c);
}
.wb .wb-proj-title { min-width: 0; flex: 1 1 ${t(14)}; }
.wb .wb-proj-title h1 { margin: 0; font-size: ${t(1.65)}; font-weight: 700; line-height: 1.25; color: var(--wb-text); }
.wb .wb-proj-title .summary { color: var(--wb-muted); font-size: ${t(.9)}; margin-top: ${t(.2)}; }
.wb .wb-proj-meta { display: flex; gap: ${t(.45)}; flex-wrap: wrap; align-items: center; margin-left: auto; min-width: 0; }

/* project page · two columns: only the left body scrolls */
.wb .wb-proj-grid { flex: 1; min-height: 0; display: grid; gap: var(--wb-gap); grid-template-columns: minmax(0, 5fr) minmax(0, 6.5fr); grid-template-rows: minmax(0, 1fr); }
.wb .wb-proj-left { min-height: 0; min-width: 0; display: flex; flex-direction: column; overflow: hidden; border-color: color-mix(in srgb, var(--c) 22%, var(--wb-line)); }
.wb .wb-proj-tabs { display: flex; align-items: center; gap: ${t(.25)}; padding: ${t(.55)} ${t(.6)}; border-bottom: 1px solid var(--wb-line); overflow-x: auto; scrollbar-width: none; flex: none; }
.wb .wb-proj-tools { margin-left: auto; display: flex; gap: ${t(.3)}; align-items: center; flex: none; padding-left: ${t(.5)}; }
.wb .wb-proj-tools .wb-btn { font-size: ${t(.8)}; }
.wb .wb-proj-body { flex: 1; min-height: 0; padding: ${t(1.1)} ${t(1.2)}; display: flex; flex-direction: column; gap: ${t(.9)}; }
.wb .wb-proj-body.wb-scroll { overflow-x: hidden; overflow-y: auto; }
.wb .wb-proj-body.wb-scroll > * { flex: none; }
.wb .wb-proj-body.fill { overflow: hidden; }
.wb .wb-proj-body.fill > * { flex: 1 1 auto; min-height: 0; }
.wb .wb-proj-files { padding: 0; }
.wb .wb-proj-files > .wb-glass { border: none; border-radius: 0; background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
.wb .wb-proj-dim { font-size: ${t(.85)}; color: var(--wb-faint); }
.wb .wb-fill-ask { display: flex; align-items: center; gap: ${t(.6)}; flex-wrap: wrap; padding: ${t(.6)} ${t(.75)}; border: 1px dashed color-mix(in srgb, var(--c, var(--wb-accent)) 45%, var(--wb-line)); border-radius: ${t(.6)}; font-size: ${t(.85)}; color: var(--wb-muted); line-height: 1.6; }
.wb .wb-fill-ask > span { flex: 1 1 16em; min-width: 0; }
.wb .wb-fill { display: flex; flex-direction: column; gap: ${t(.55)}; padding: ${t(.75)} ${t(.85)}; border: 1px solid color-mix(in srgb, var(--c, var(--wb-accent)) 55%, var(--wb-line)); border-radius: ${t(.6)}; background: color-mix(in srgb, var(--c, var(--wb-accent)) 6%, transparent); }
.wb .wb-fill-head { display: flex; align-items: center; gap: ${t(.5)}; flex-wrap: wrap; }
.wb .wb-fill-head b { color: var(--wb-text); font-size: ${t(.95)}; flex: 1 1 auto; }
.wb .wb-fill-note { font-size: ${t(.8)}; color: var(--wb-muted); line-height: 1.6; }
.wb .wb-fill-q { font-size: ${t(.82)}; color: var(--wb-warn); line-height: 1.6; white-space: pre-wrap; }
.wb .wb-fill-body { max-height: ${t(26)}; overflow: auto; padding: ${t(.4)} ${t(.6)}; border: 1px solid var(--wb-line); border-radius: ${t(.45)}; background: var(--wb-solid); font-size: ${t(.85)}; }
.wb .wb-sync { display: flex; flex-direction: column; gap: ${t(.5)}; padding: ${t(.2)} 0; }
.wb .wb-sync-actions { display: flex; gap: ${t(.45)}; }
.wb .wb-sync-row { display: grid; grid-template-columns: ${t(6.5)} minmax(0, 1fr); gap: ${t(.6)}; font-size: ${t(.82)}; line-height: 1.5; }
.wb .wb-sync-row .k, .wb .wb-sync-auto .k { color: var(--wb-muted); }
.wb .wb-sync-row .v { color: var(--wb-text); overflow-wrap: anywhere; }
.wb .wb-sync-remote { display: flex; align-items: center; gap: ${t(.5)}; flex-wrap: wrap; }
.wb .wb-sync-remote-edit { display: flex; gap: ${t(.45)}; align-items: center; }
.wb .wb-sync-remote-edit input { flex: 1 1 auto; min-width: 0; font: inherit; font-size: ${t(.8)}; color: var(--wb-text); background: var(--wb-solid); border: 1px solid var(--wb-line-2); border-radius: ${t(.35)}; padding: ${t(.25)} ${t(.45)}; }
.wb .wb-sync-result { display: flex; flex-direction: column; gap: ${t(.3)}; padding: ${t(.5)} ${t(.6)}; border: 1px solid var(--wb-line); border-radius: ${t(.5)}; background: color-mix(in srgb, var(--c, var(--wb-accent)) 5%, transparent); }
.wb .wb-sync-list { margin: 0; padding-left: ${t(1.2)}; font-size: ${t(.76)}; color: var(--wb-muted); font-family: var(--wb-mono, monospace); overflow-wrap: anywhere; }
.wb .wb-sync-auto { display: flex; align-items: center; gap: ${t(.5)}; font-size: ${t(.82)}; flex-wrap: wrap; }
.wb .wb-sync-auto select, .wb .wb-sync-auto input { font: inherit; color: var(--wb-text); background: var(--wb-solid); border: 1px solid var(--wb-line-2); border-radius: ${t(.35)}; padding: ${t(.15)} ${t(.35)}; }
.wb .wb-sync-agree { display: flex; align-items: flex-start; gap: ${t(.4)}; font-size: ${t(.76)}; color: var(--wb-warn); line-height: 1.5; }
.wb .wb-sync-note { line-height: 1.6; font-size: ${t(.76)}; }
.wb .wb-data-head { display: flex; align-items: baseline; gap: ${t(.6)}; flex-wrap: wrap; font-size: ${t(.86)}; margin-top: ${t(.3)}; }
.wb .wb-data-head b { color: var(--wb-text); }
.wb .wb-data-state { color: var(--c, var(--wb-accent)); font-weight: 600; }
.wb .wb-data-cats { display: flex; flex-direction: column; border: 1px solid var(--wb-line); border-radius: ${t(.5)}; }
.wb .wb-data-cat { display: grid; grid-template-columns: minmax(0, 1fr) auto ${t(7.5)}; gap: ${t(.6)}; align-items: center; padding: ${t(.35)} ${t(.6)}; font-size: ${t(.82)}; border-bottom: 1px solid var(--wb-line); }
.wb .wb-data-cat:last-child { border-bottom: none; }
.wb .wb-data-cat .c { color: var(--wb-muted); font-variant-numeric: tabular-nums; }
.wb .wb-data-cat select, .wb .wb-data-rule select, .wb .wb-data-rule input { font: inherit; font-size: ${t(.8)}; color: var(--wb-text); background: var(--wb-solid); border: 1px solid var(--wb-line-2); border-radius: ${t(.35)}; padding: ${t(.15)} ${t(.35)}; min-width: 0; }
.wb .wb-data-rules { display: flex; flex-direction: column; gap: ${t(.3)}; }
.wb .wb-data-rule { display: grid; grid-template-columns: minmax(0, 1.2fr) auto minmax(0, 1.5fr) auto; gap: ${t(.5)}; align-items: center; font-size: ${t(.8)}; }
.wb .wb-data-rule.add { grid-template-columns: minmax(0, 1fr) auto auto; }
.wb .wb-data-rule code { overflow-wrap: anywhere; }
.wb .wb-data-bar { height: ${t(.5)}; border-radius: ${t(.25)}; background: var(--wb-line); overflow: hidden; }
.wb .wb-data-bar > i { display: block; height: 100%; background: var(--c, var(--wb-accent)); transition: width 0.4s; }
.wb[data-wb-theme="hud"] .wb-data-cats, .wb[data-wb-theme="hud"] .wb-data-cat select, .wb[data-wb-theme="hud"] .wb-data-rule select, .wb[data-wb-theme="hud"] .wb-data-rule input, .wb[data-wb-theme="hud"] .wb-data-bar { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-sync-result, .wb[data-wb-theme="hud"] .wb-sync-auto select, .wb[data-wb-theme="hud"] .wb-sync-auto input { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-sync-row { font-family: var(--wb-mono); }
.wb .wb-proj-result { display: flex; align-items: flex-start; gap: ${t(.4)}; font-size: ${t(.82)}; line-height: 1.5; color: var(--wb-text); }
.wb .wb-proj-result > svg { margin-top: ${t(.15)}; color: var(--t, var(--wb-ok)); }

/* overview · §0 vertical steps + section tiles */
.wb .wb-proj-ov { display: flex; flex-direction: column; gap: ${t(1)}; min-width: 0; }
.wb .wb-proj-ov > * { flex: none; }
.wb .wb-proj-intro { font-size: ${t(.85)}; color: var(--wb-muted); line-height: 1.6; }
.wb .wb-proj-handoff {
  position: relative; padding: ${t(1)} ${t(1.1)}; border-radius: var(--wb-radius-s);
  background: linear-gradient(160deg, color-mix(in srgb, var(--c) 10%, transparent), color-mix(in srgb, var(--wb-bg0) 30%, transparent) 70%);
  border: 1px solid color-mix(in srgb, var(--c) 30%, var(--wb-line));
}
.wb .wb-proj-handoff .hd { display: flex; align-items: center; gap: ${t(.5)}; margin-bottom: ${t(.9)}; flex-wrap: wrap; }
.wb .wb-proj-handoff .hd b { font-family: var(--wb-mono); color: var(--c); font-size: ${t(1.05)}; }
.wb .wb-proj-handoff .hd .name { font-weight: 650; }
.wb .wb-proj-handoff .hd .hint { margin-left: auto; font-size: ${t(.75)}; color: var(--wb-faint); }
.wb .wb-proj-steps { position: relative; display: flex; flex-direction: column; gap: ${t(.95)}; }
.wb .wb-proj-steps::before { content: ""; position: absolute; left: ${t(.85)}; top: ${t(.9)}; bottom: ${t(.9)}; width: 1px; background: var(--wb-line-2); }
.wb .wb-proj-step { position: relative; display: grid; grid-template-columns: ${t(1.75)} minmax(0, 1fr); gap: ${t(.75)}; cursor: pointer; border-radius: ${t(.5)}; outline: none; }
.wb .wb-proj-step:focus-visible { box-shadow: 0 0 0 1px color-mix(in srgb, var(--c) 60%, transparent); }
.wb .wb-proj-step .node {
  width: ${t(1.75)}; height: ${t(1.75)}; border-radius: 50%; display: grid; place-items: center; z-index: 1; color: var(--t);
  background: color-mix(in srgb, var(--t) 16%, var(--wb-solid)); border: 1px solid color-mix(in srgb, var(--t) 55%, transparent); box-shadow: 0 0 ${t(.8)} ${t(-.2)} var(--t);
}
.wb .wb-proj-step .k { font-size: ${t(.78)}; font-weight: 650; color: var(--t); margin-bottom: ${t(.15)}; }
.wb .wb-proj-step .v { font-size: ${t(.92)}; line-height: 1.65; color: var(--wb-text); word-break: break-word; }
.wb .wb-proj-secs-h { font-size: ${t(.78)}; color: var(--wb-faint); margin-bottom: ${t(-.4)}; }
.wb .wb-proj-secs { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${t(15)}), 1fr)); gap: ${t(.6)}; }
.wb .wb-proj-sec {
  display: flex; flex-direction: column; gap: ${t(.3)}; min-width: 0; padding: ${t(.7)} ${t(.85)}; border-radius: ${t(.6)};
  font: inherit; text-align: left; color: var(--wb-text); background: var(--wb-panel-2); border: 1px solid var(--wb-line); cursor: pointer; transition: border-color .15s, background .15s;
}
.wb .wb-proj-sec:hover { border-color: var(--wb-line-2); }
.wb .wb-proj-sec.active { border-color: color-mix(in srgb, var(--c) 60%, transparent); background: color-mix(in srgb, var(--c) 10%, var(--wb-panel-2)); }
.wb .wb-proj-sec .t { display: flex; align-items: center; gap: ${t(.45)}; font-weight: 600; font-size: ${t(.9)}; min-width: 0; }
.wb .wb-proj-sec .t .m { font-family: var(--wb-mono); color: var(--c); font-size: ${t(.8)}; flex: none; }
.wb .wb-proj-sec .t .name { min-width: 0; }
.wb .wb-proj-sec .t .b { margin-left: auto; font-size: ${t(.72)}; color: var(--wb-faint); font-weight: 500; flex: none; font-variant-numeric: tabular-nums; }
.wb .wb-proj-sec .s { font-size: ${t(.8)}; color: var(--wb-muted); line-height: 1.5; }

/* detail card: an opened section or a previewed document */
.wb .wb-proj-preview { flex: none; min-width: 0; border-radius: ${t(.65)}; overflow: hidden; border: 1px solid color-mix(in srgb, var(--c) 40%, var(--wb-line)); background: color-mix(in srgb, var(--wb-solid) 55%, transparent); }
.wb .wb-proj-preview .bar { display: flex; align-items: center; gap: ${t(.5)}; padding: ${t(.4)} ${t(.5)} ${t(.4)} ${t(.8)}; background: color-mix(in srgb, var(--c) 8%, transparent); border-bottom: 1px solid color-mix(in srgb, var(--c) 25%, var(--wb-line)); }
.wb .wb-proj-preview .bar > svg { color: var(--c); }
.wb .wb-proj-preview .bar .file { flex: 1; min-width: 0; font-size: ${t(.82)}; font-weight: 600; }
.wb .wb-proj-preview .bar .file.mono { font-family: var(--wb-mono); font-weight: 500; }
.wb .wb-proj-preview .content { padding: ${t(.5)} ${t(.9)} ${t(.7)}; }
.wb .wb-proj-preview pre { margin: 0; font-size: ${t(.8)}; line-height: 1.55; white-space: pre-wrap; word-break: break-word; font-family: var(--wb-mono); }

/* documents */
.wb .wb-proj-docs-h { display: flex; align-items: center; gap: ${t(.5)}; }
.wb .wb-proj-docs-h > svg { color: var(--wb-warn); }
.wb .wb-proj-docs-h .count { margin-left: auto; font-weight: 700; font-size: ${t(1.2)}; font-variant-numeric: tabular-nums; }
.wb .wb-proj-docs-h .hint { color: var(--wb-muted); font-size: ${t(.85)}; }
.wb .wb-proj-docs { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${t(9.5)}), 1fr)); gap: ${t(.6)}; }
.wb .wb-proj-doc {
  display: flex; flex-direction: column; align-items: flex-start; gap: ${t(.4)}; min-width: 0; padding: ${t(.8)}; border-radius: ${t(.65)};
  font: inherit; text-align: left; color: var(--wb-text); background: var(--wb-panel-2); border: 1px solid var(--wb-line); cursor: pointer; transition: border-color .15s, background .15s;
}
.wb .wb-proj-doc:disabled { cursor: default; }
.wb .wb-proj-doc:hover:not(:disabled), .wb .wb-proj-doc.active { border-color: color-mix(in srgb, var(--c) 60%, transparent); background: color-mix(in srgb, var(--c) 10%, var(--wb-panel-2)); }
.wb .wb-proj-doc > svg { color: var(--c); }
.wb .wb-proj-doc .n { font-size: ${t(.85)}; font-weight: 600; line-height: 1.35; word-break: break-all; }
.wb .wb-proj-doc .k { font-size: ${t(.72)}; line-height: 1.4; color: var(--wb-faint); }

/* todos: summary ring over the reused StatusPanel */
.wb .wb-proj-todohead { display: flex; align-items: center; gap: ${t(1)}; }
.wb .wb-proj-todohead .big { font-weight: 650; }
.wb .wb-proj-todohead .sub { color: var(--wb-muted); font-size: ${t(.85)}; margin-top: ${t(.15)}; }
.wb .wb-proj-ring { width: ${t(3.4)}; height: ${t(3.4)}; flex: none; }
.wb .wb-proj-ring .arc { filter: drop-shadow(0 0 ${t(.2)} var(--c)); }
.wb .wb-proj-wrap > .wb-glass { box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; background: color-mix(in srgb, var(--wb-panel-2) 60%, transparent); }
.wb .wb-proj-todos [data-workbench-panel="status"] > div:last-child > div:first-child { max-height: none !important; overflow: visible !important; }

/* in-page editor of 项目信息.md */
.wb .wb-proj-editor { display: flex; flex-direction: column; gap: ${t(.5)}; min-height: 0; }
.wb .wb-proj-editor .bar { display: flex; align-items: center; gap: ${t(.5)}; flex: none; flex-wrap: wrap; }
.wb .wb-proj-editor .bar .name { font-weight: 600; font-size: ${t(.9)}; }
.wb .wb-proj-editor textarea {
  flex: 1; min-height: ${t(14)}; width: 100%; resize: none; padding: ${t(.6)} ${t(.75)}; font-family: var(--wb-mono); font-size: ${t(.82)}; line-height: 1.6;
  color: var(--wb-text); background: color-mix(in srgb, var(--wb-solid) 85%, transparent); border: 1px solid var(--wb-line-2); border-radius: ${t(.6)}; outline: none;
}
.wb .wb-proj-editor textarea:focus { border-color: color-mix(in srgb, var(--c) 60%, transparent); }
.wb .wb-proj-editor .tip { font-size: ${t(.75)}; color: var(--wb-faint); flex: none; line-height: 1.5; }

@container (max-width: 1100px) {
  .wb .wb-proj-grid { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) minmax(0, 1fr); }
}
@container (max-width: 760px) {
  .wb .wb-proj-meta { margin-left: 0; }
  .wb .wb-proj-big { width: ${t(2.8)}; height: ${t(2.8)}; }
}

/* chat panel (project page and home hub dock) */
.wb .wb-chat { display: flex; flex-direction: column; min-height: 0; min-width: 0; overflow: hidden; border-color: color-mix(in srgb, var(--c) 22%, var(--wb-line)); }
.wb .wb-chat-head {
  display: flex; align-items: center; gap: ${t(.5)}; row-gap: ${t(.4)}; padding: ${t(.7)} ${t(1)}; flex: none; flex-wrap: wrap; min-width: 0;
  border-bottom: 1px solid var(--wb-line); background: linear-gradient(90deg, color-mix(in srgb, var(--c) 8%, transparent), transparent 60%);
}
.wb .wb-chat-title { font-weight: 650; font-size: ${t(.98)}; min-width: 0; flex: 0 1 auto; }
.wb .wb-chat-tools { margin-left: auto; display: flex; align-items: center; gap: ${t(.4)}; min-width: 0; flex-wrap: wrap; justify-content: flex-end; }
.wb .wb-chat-select {
  font: inherit; font-size: ${t(.82)}; max-width: ${t(15)}; min-width: 0; padding: ${t(.3)} ${t(.5)}; border-radius: ${t(.6)};
  border: 1px solid var(--wb-line-2); background: var(--wb-solid); color: var(--wb-text); cursor: pointer;
}
.wb .wb-chat-fail { display: inline-flex; align-items: center; gap: ${t(.3)}; font-size: ${t(.8)}; color: var(--wb-text); min-width: 0; }
.wb .wb-chat-fail > svg { color: var(--wb-err); }
/* 岗位 row under a project chat header */
.wb .wb-roles { flex: none; display: flex; flex-direction: column; gap: ${t(.45)}; padding: ${t(.5)} ${t(1)}; border-bottom: 1px solid var(--wb-line); min-width: 0; }
.wb .wb-roles-row { display: flex; align-items: center; gap: ${t(.4)}; flex-wrap: wrap; min-width: 0; }
.wb .wb-roles-lbl { display: inline-flex; align-items: center; gap: ${t(.3)}; font-size: ${t(.8)}; color: var(--wb-muted); margin-right: ${t(.2)}; }
.wb .wb-roles-lbl > svg { color: var(--c); }
.wb .wb-roles-none { font-size: ${t(.8)}; color: var(--wb-faint); }
.wb .wb-role {
  display: inline-flex; align-items: center; gap: ${t(.35)}; padding: ${t(.2)} ${t(.6)}; border-radius: 99em; font: inherit; font-size: ${t(.8)}; line-height: 1.4;
  color: var(--wb-text); white-space: nowrap; cursor: pointer; border: 1px solid color-mix(in srgb, var(--c) 40%, transparent); background: color-mix(in srgb, var(--c) 9%, transparent);
}
.wb .wb-role:hover { background: color-mix(in srgb, var(--c) 18%, transparent); }
.wb .wb-role .code { font-family: var(--wb-mono, var(--dsw-font-mono, monospace)); font-size: ${t(.72)}; color: var(--c); }
.wb .wb-role .tag { font-size: ${t(.7)}; padding: 0 ${t(.35)}; border-radius: 99em; color: var(--wb-warn, #f5b84a); border: 1px solid color-mix(in srgb, var(--wb-warn, #f5b84a) 50%, transparent); }
.wb .wb-role.pending { border-style: dashed; }
.wb .wb-role .n { font-size: ${t(.7)}; min-width: ${t(1.1)}; text-align: center; padding: 0 ${t(.3)}; border-radius: 99em; background: color-mix(in srgb, var(--c) 25%, transparent); }
.wb .wb-todo-owner { display: inline-block; margin: 0 ${t(.15)}; padding: 0 ${t(.4)}; border-radius: 99em; font-size: ${t(.75)}; line-height: 1.5; text-decoration: none; color: var(--wb-text); border: 1px solid color-mix(in srgb, var(--c, var(--wb-accent)) 45%, transparent); background: color-mix(in srgb, var(--c, var(--wb-accent)) 12%, transparent); }
.wb[data-wb-theme="hud"] .wb-todo-owner { border-radius: 0; font-family: var(--wb-mono); }
.wb .wb-role.add { color: var(--wb-muted); border-style: dashed; border-color: var(--wb-line-2); background: transparent; }
.wb .wb-role.add:hover { color: var(--wb-text); border-color: var(--c); }
.wb .wb-roles-form { display: flex; align-items: center; gap: ${t(.4)}; flex-wrap: wrap; min-width: 0; }
.wb .wb-roles-in {
  font: inherit; font-size: ${t(.82)}; padding: ${t(.3)} ${t(.55)}; border-radius: ${t(.5)}; min-width: 0; box-sizing: border-box;
  border: 1px solid var(--wb-line-2); background: var(--wb-solid); color: var(--wb-text); outline: none;
}
.wb .wb-roles-in:focus { border-color: var(--c); }
.wb .wb-roles-in.name { flex: 0 1 ${t(9)}; }
.wb .wb-roles-in.duty { flex: 1 1 ${t(16)}; }
.wb .wb-roles-check { display: inline-flex; align-items: center; gap: ${t(.3)}; font-size: ${t(.78)}; color: var(--wb-muted); cursor: pointer; white-space: nowrap; }
.wb .wb-roles-msg { font-size: ${t(.78)}; color: var(--wb-muted); }
.wb .wb-role-suggest { flex: none; display: flex; flex-direction: column; gap: ${t(.35)}; padding: ${t(.45)} ${t(.8)}; border-bottom: 1px solid var(--wb-line); background: color-mix(in srgb, var(--c, var(--wb-accent)) 6%, transparent); }
.wb .wb-role-suggest .wb-roles-lbl { display: inline-flex; align-items: center; gap: ${t(.3)}; font-size: ${t(.8)}; color: var(--wb-muted); }
.wb .wb-roles-msg.ok { color: var(--wb-ok, #3ddc97); }
.wb .wb-roles-msg.err { color: var(--wb-err, #ff6b6b); }
.wb[data-wb-theme="hud"] .wb-role, .wb[data-wb-theme="hud"] .wb-roles-in { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-role .name { font-family: var(--wb-mono); }
/* A role at work: pulsing dot and elapsed time on its 岗位 button */
.wb .wb-role .run { display: inline-flex; align-items: center; gap: ${t(.25)}; font-family: var(--wb-mono, monospace); font-size: ${t(.7)}; color: var(--c); }
.wb .wb-role .run::before { content: ''; width: ${t(.45)}; height: ${t(.45)}; border-radius: 50%; background: currentColor; animation: wb-rp-pulse 1.4s ease-in-out infinite; }
@keyframes wb-rp-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
/* ask_role progress under the 岗位 row */
.wb .wb-rp { flex: none; display: flex; flex-direction: column; gap: ${t(.35)}; padding: ${t(.45)} ${t(1)}; border-bottom: 1px solid var(--wb-line); max-height: 40%; overflow-y: auto; scrollbar-width: thin; min-width: 0; }
.wb .wb-rp-run { display: flex; flex-direction: column; gap: ${t(.3)}; padding: ${t(.35)} ${t(.55)}; border-radius: ${t(.5)}; border: 1px solid var(--wb-line); background: color-mix(in srgb, var(--c) 5%, transparent); font-size: ${t(.8)}; min-width: 0; }
.wb .wb-rp-run.ended { opacity: 0.75; }
.wb .wb-rp-run.open > .wb-rp-line { position: sticky; top: calc(-1 * ${t(.45)}); z-index: 1; margin: calc(-1 * ${t(.35)}) calc(-1 * ${t(.55)}) 0; padding: ${t(.35)} ${t(.55)}; background: linear-gradient(color-mix(in srgb, var(--c) 5%, transparent), color-mix(in srgb, var(--c) 5%, transparent)), var(--wb-solid); border-bottom: 1px solid var(--wb-line); }
.wb .wb-rp-line { display: flex; align-items: center; gap: ${t(.45)}; min-width: 0; }
.wb .wb-rp-dot { flex: none; width: ${t(.5)}; height: ${t(.5)}; border-radius: 50%; background: var(--c); }
.wb .wb-rp-dot.live { animation: wb-rp-pulse 1.4s ease-in-out infinite; }
.wb .wb-rp-dot.ok { background: var(--wb-ok, #3ddc97); }
.wb .wb-rp-dot.err { background: var(--wb-err, #ff6b6b); }
.wb .wb-rp-dot.off { background: var(--wb-faint); }
.wb .wb-rp-who { flex: none; font-weight: 600; color: var(--wb-text); }
.wb .wb-rp-who .code { font-family: var(--wb-mono, monospace); font-size: ${t(.72)}; color: var(--c); margin-right: ${t(.25)}; font-weight: 400; }
.wb .wb-rp-state { flex: none; color: var(--wb-muted); }
.wb .wb-rp-state.err { color: var(--wb-err, #ff6b6b); }
.wb .wb-rp-state.ok { color: var(--wb-ok, #3ddc97); }
.wb .wb-rp-time { flex: none; font-family: var(--wb-mono, monospace); font-size: ${t(.75)}; color: var(--wb-text); }
.wb .wb-rp-now { flex: 1; min-width: 0; color: var(--wb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wb .wb-rp-now b { color: var(--wb-text); font-weight: 500; }
.wb .wb-rp-btn { flex: none; font: inherit; font-size: ${t(.75)}; padding: 0 ${t(.45)}; line-height: 1.6; border-radius: ${t(.4)}; border: 1px solid var(--wb-line-2); background: transparent; color: var(--wb-muted); cursor: pointer; white-space: nowrap; }
.wb .wb-rp-btn:hover { color: var(--wb-text); border-color: var(--c); }
.wb .wb-rp-steps { list-style: none; margin: 0; padding: 0 0 0 ${t(.95)}; display: flex; flex-direction: column; gap: ${t(.1)}; }
.wb .wb-rp-steps li { display: flex; align-items: center; gap: ${t(.4)}; min-width: 0; font-size: ${t(.76)}; color: var(--wb-muted); cursor: pointer; border-radius: ${t(.3)}; padding: 0 ${t(.25)}; }
.wb .wb-rp-steps li:hover { background: color-mix(in srgb, var(--c) 10%, transparent); color: var(--wb-text); }
.wb .wb-rp-steps .st { flex: none; width: ${t(.9)}; text-align: center; }
.wb .wb-rp-steps .st.ok { color: var(--wb-ok, #3ddc97); }
.wb .wb-rp-steps .st.error { color: var(--wb-err, #ff6b6b); }
.wb .wb-rp-steps .st.running { color: var(--c); }
.wb .wb-rp-steps .lb { flex: none; color: var(--wb-text); }
.wb .wb-rp-steps .sm { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--wb-mono, monospace); }
.wb .wb-rp-steps .ms { flex: none; font-family: var(--wb-mono, monospace); }
.wb[data-wb-theme="hud"] .wb-rp-run, .wb[data-wb-theme="hud"] .wb-rp-btn { border-radius: 0; }
.wb[data-wb-theme="hud"] .wb-rp-who, .wb[data-wb-theme="hud"] .wb-rp-state { font-family: var(--wb-mono); }
.wb .wb-chat-body { flex: 1; min-height: 0; display: flex; }
.wb .wb-chat-empty { flex: 1; min-height: 0; display: flex; flex-direction: column; overflow-x: hidden; overflow-y: auto; scrollbar-width: thin; }
.wb .wb-chat-empty-in { margin: auto; display: flex; flex-direction: column; align-items: center; gap: ${t(.9)}; text-align: center; padding: ${t(2)}; }
.wb .wb-chat-orb {
  width: ${t(5)}; height: ${t(5)}; border-radius: ${t(1.4)}; display: grid; place-items: center; flex: none; color: var(--c);
  background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--c) 35%, transparent), color-mix(in srgb, var(--c) 6%, transparent));
  border: 1px solid color-mix(in srgb, var(--c) 50%, transparent); box-shadow: 0 0 ${t(3)} ${t(-.6)} var(--c);
}
.wb .wb-chat-empty h3 { margin: 0; font-size: ${t(1.15)}; font-weight: 650; color: var(--wb-text); }
.wb .wb-chat-empty p { margin: 0; color: var(--wb-muted); font-size: ${t(.9)}; max-width: ${t(26)}; line-height: 1.7; }
.wb .wb-chat-facts { display: flex; gap: ${t(.5)}; flex-wrap: wrap; justify-content: center; }
.wb .wb-chat-fallback { padding: ${t(1.2)}; font-size: ${t(.9)}; color: var(--wb-muted); }
`);const Ba=new Map;function Fr(a){if(a)for(let n=a.parentElement;n&&!n.classList.contains("wb");n=n.parentElement){const o=getComputedStyle(n).overflowY;if(o!=="auto"&&o!=="scroll"||n.scrollHeight<=n.clientHeight)continue;const r=n.getBoundingClientRect(),s=a.getBoundingClientRect(),i=8;let l=0;s.top<r.top?l=s.top-r.top-i:s.bottom>r.bottom&&(l=Math.min(s.top-r.top-i,s.bottom-r.bottom+i)),l!==0&&n.scrollTo({top:n.scrollTop+l,behavior:"smooth"});return}}function Ua(a){const n=Z.useRef(null);return K(()=>{if(a===void 0)return;const o=requestAnimationFrame(()=>Fr(n.current));return()=>cancelAnimationFrame(o)},[a]),n}function re({message:a,tone:n,attrs:o}){if(a===void 0)return null;const r=n==="err"?{t:f.error,icon:"alert"}:n==="warn"?{t:f.warn,icon:"alert"}:{t:f.ok,icon:"check"};return e("div",{...o,className:"wb-proj-result",style:{"--t":r.t}},e(j,{name:r.icon,size:t(.9)}),e("span",null,a))}function Wr({done:a,total:n}){const o=n===0?0:Math.round(a/n*100),r=15.5,s=2*Math.PI*r;return e("svg",{viewBox:"0 0 36 36",className:"wb-proj-ring",role:"img","aria-label":`已完成 ${o}%`},e("circle",{cx:18,cy:18,r,fill:"none",strokeWidth:3,style:{stroke:"var(--wb-line-2)"}}),e("circle",{cx:18,cy:18,r,fill:"none",strokeWidth:3,strokeLinecap:"round",className:"arc",strokeDasharray:`${(s*o/100).toFixed(1)} ${s.toFixed(1)}`,transform:"rotate(-90 18 18)",style:{stroke:"var(--c)"}}),e("text",{x:18,y:21,textAnchor:"middle",fontSize:9,fontWeight:600,style:{fill:"var(--wb-text)"}},`${o}%`))}function xt({project:a,file:n,accent:o,onClose:r}){const[s,i]=x({data:void 0,error:void 0});K(()=>{let m=!0;return i({data:void 0,error:void 0}),F(ze(xa,{id:a.id,path:n})).then(b=>{m&&i({data:b,error:void 0})}).catch(b=>{m&&i({data:void 0,error:Ie(b)})}),()=>{m=!1}},[a.id,n]);const{data:l,error:d}=s;let c;return d!==void 0?c=e(re,{message:`预览失败：${d}`,tone:"err"}):l===void 0?c=e("div",{className:"wb-proj-dim"},"加载中…"):l.kind==="image"||l.kind==="video"||l.kind==="audio"?c=e(za,{project:a,file:n,data:l}):l.kind!=="text"?c=e("div",{className:"wb-proj-dim"},"不是文本文件，不预览"):/\.md$/i.test(n)?c=e(De,{text:l.text}):c=e("pre",null,l.text),e("div",{"data-workbench-doc-preview":n,className:"wb-proj-preview",style:{"--c":o}},e("div",{className:"bar"},e(j,{name:"doc",size:t(.9)}),e("span",{className:"file mono wb-clamp1",title:n},n),e(Ta,{project:a,file:n,data:l}),e(S,{onClick:r},"关闭")),e("div",{className:"content"},c))}function Kr(a){const[n,o]=x({runs:[],skew:0});return K(()=>{if(o({runs:[],skew:0}),a===void 0)return;let r=!1,s;const i=async()=>{let l=!1;try{const d=await F(`${Tn}?sessionId=${encodeURIComponent(a)}`);if(r)return;const c=Array.isArray(d.runs)?d.runs:[];l=c.some(m=>m.endedAt===null),o({runs:c,skew:typeof d.now=="number"?d.now-Date.now():0})}catch{}r||(s=setTimeout(()=>{i()},l?En:In))};return i(),()=>{r=!0,clearTimeout(s)}},[a]),n}function nt(a){const n=Math.max(0,Math.floor(a/1e3)),o=Math.floor(n/3600),r=Math.floor(n%3600/60),s=String(n%60).padStart(2,"0");return o>0?`${o}:${String(r).padStart(2,"0")}:${s}`:`${r}:${s}`}function Jr(a){return a==null?"":a<1e4?`${(a/1e3).toFixed(1)}s`:a<6e4?`${Math.round(a/1e3)}s`:nt(a)}function ja(a){const[,n]=x(0);K(()=>{if(!a)return;const o=setInterval(()=>n(r=>r+1),1e3);return()=>clearInterval(o)},[a])}const qr={queued:"排队中",starting:"启动中",thinking:"执行中",tool:"执行中",done:"完成",transfer:"转交",decline:"拒绝",failed:"失败",cancelled:"已取消"};function Yr({run:a,skew:n,faces:o,roleNames:r,onHide:s}){const[i,l]=x(!1),d=a.endedAt!==null,c=Date.now()+n,m=(d?a.endedAt:c)-a.startedAt,b=()=>{a.childId&&o.nav.open(a.childId)};let g="live";a.state==="done"?g="ok":a.state==="failed"?g="err":d&&(g="off");const h=a.state==="failed"?"err":a.state==="done"?"ok":"";let u=qr[a.state]||a.state;a.state==="transfer"&&(u=`转交给「${r&&r[a.transferTo]||a.transferTo||"其他岗位"}」`),a.state==="queued"&&(u="排队中（这个岗位在做上一件）");const w=a.current;let p="";d?p=a.state==="failed"&&a.error?a.error:a.toolCount>0?`用了 ${a.toolCount} 步工具`:"":w?p=`${w.label}${w.summary?` ${w.summary}`:""}`:a.state==="thinking"&&(p="岗位思考中");const v=[`${a.role.name}${a.role.code?`（${a.role.code}）`:""}`,`已执行工具 ${a.toolCount} 步${a.followUp?" · 岗位第一次没给文字答复，插件追问了一次":""}`,a.childId?"点“子会话”可以看岗位的完整过程":""].filter(Boolean).join(`
`);return e("div",{className:`wb-rp-run${d?" ended":""}${i?" open":""}`,"data-workbench-role-run":a.role.id,"data-workbench-role-run-state":a.state,title:v},e("div",{className:"wb-rp-line"},e("span",{className:`wb-rp-dot ${g}`}),e("span",{className:"wb-rp-who"},a.role.code?e("span",{className:"code"},a.role.code):null,a.role.name),e("span",{className:`wb-rp-state ${h}`},u),e("span",{className:"wb-rp-time",title:d?"总用时":"已等待"},nt(m)),e("span",{className:"wb-rp-now"},p,!d&&a.toolCount>0?e("b",null,w?` · 第 ${a.toolCount} 步`:` · 已做 ${a.toolCount} 步`):null,a.followUp&&!d?" · 追问中":""),a.steps.length>0?e("button",{type:"button",className:"wb-rp-btn",onClick:()=>l(y=>!y),"aria-expanded":i},i?"收起步骤":"步骤"):null,a.childId?e("button",{type:"button",className:"wb-rp-btn",onClick:b,title:"在主区打开这个岗位的子会话"},"子会话"):null,d?e("button",{type:"button",className:"wb-rp-btn",onClick:s,title:"从列表里收起这一条（岗位已经做完）"},"收起"):null),i?e("ul",{className:"wb-rp-steps"},...a.steps.map(y=>e("li",{key:y.id,onClick:b,title:`${y.name}${y.summary?` · ${y.summary}`:""}
点击打开岗位子会话看完整内容`},e("span",{className:`st ${y.status}`},y.status==="ok"?"✓":y.status==="error"?"✗":y.status==="running"?"…":"–"),e("span",{className:"lb"},y.label),e("span",{className:"sm"},y.summary),e("span",{className:"ms"},y.status==="running"?nt(c-y.at):Jr(y.ms))))):null)}const Fa=new Set,Gr=10;function Vr({runs:a,skew:n,faces:o,roles:r}){const[,s]=x(0),[i,l]=x(!1),d=$=>{for(const I of $)Fa.add(I);s(I=>I+1)},c=a.filter($=>!Fa.has($.key));if(ja(c.some($=>$.endedAt===null)),c.length===0)return null;const m=Object.fromEntries((r||[]).map($=>[$.id,$.name])),b=c.filter($=>$.endedAt===null),g=c.filter($=>$.endedAt!==null),h=new Set(b.map($=>$.role.id)),u=new Map;for(const $ of g){if(h.has($.role.id))continue;const I=u.get($.role.id);(I===void 0||$.endedAt>I.endedAt)&&u.set($.role.id,$)}const w=new Set([...b,...u.values()].map($=>$.key)),p=c.filter($=>w.has($.key)),v=g.filter($=>!w.has($.key)).sort(($,I)=>I.endedAt-$.endedAt).slice(0,Gr),y=$=>e(Yr,{key:$.key,run:$,skew:n,faces:o,roleNames:m,onHide:()=>d([$.key])});return e("div",{className:"wb-rp","data-workbench-role-progress":String(c.length)},...p.map(y),v.length>0?e("div",{className:"wb-rp-line"},e("button",{type:"button",className:"wb-rp-btn",onClick:()=>l($=>!$),"aria-expanded":i,title:"这个项目经理会话 30 分钟内更早做完的岗位调用"},i?`收起更早的 ${v.length} 条`:`更早 ${v.length} 条 ▸`)):null,...i?v.map(y):[],b.length===0?e("div",{className:"wb-rp-line"},e("span",{className:"wb-rp-now"},"岗位都做完了，答复已交回项目经理"),e("button",{type:"button",className:"wb-rp-btn",onClick:()=>d(g.map($=>$.key))},"全部收起")):null)}function Xr({project:a,roles:n,sessionId:o,faces:r,onChanged:s,runs:i,skew:l}){it.set(a.id,n);const d=(i||[]).filter(y=>y.endedAt===null);ja(d.length>0);const[c,m]=x(!1),[b,g]=x({name:"",duty:"",refine:!0}),[h,u]=x(!1),[w,p]=x(void 0),v=async()=>{if(!h){if(b.name.trim()===""||b.duty.trim()===""){p({tone:"err",text:"岗位名称和大致职责都要填"});return}u(!0),p(void 0);try{const y=await F(wn,{method:"POST",body:JSON.stringify({id:a.id,name:b.name.trim(),duty:b.duty.trim(),sessionId:o,refine:b.refine})}),$=`${y.role.name}${y.role.code?`（${y.role.code}）`:""}`;p(y.wakeError?{tone:"err",text:`已添加${$}，但没能唤醒项目经理：${y.wakeError}。可以在对话里说“细化一下新岗位”。`}:y.woke?{tone:"ok",text:`已添加${$}，项目经理正在根据项目背景细化它的职责`,roleId:y.role.id,label:$}:{tone:"ok",text:`已添加${$}；项目经理下次发言时会先细化它`}),g({name:"",duty:"",refine:!0}),m(!1),s()}catch(y){p({tone:"err",text:`添加失败：${y instanceof Error?y.message:String(y)}`})}finally{u(!1)}}};return e("div",{className:"wb-roles","data-workbench-roles":""},e("div",{className:"wb-roles-row"},e("span",{className:"wb-roles-lbl",title:"项目经理（这个会话）会按岗位职责自动把问题交给对应岗位；点岗位可以 @ 它直接点名"},e(j,{name:"users",size:t(.85)}),"岗位"),n.length===0?e("span",{className:"wb-roles-none"},"还没有岗位，项目经理自己做"):null,...n.map(y=>{const $=o===void 0?void 0:y.sessions[o],I=[`${y.name}${y.code?`（${y.code}）`:""} · id ${y.id}`,`职责：${y.duty||"（未写）"}`,y.pending?"状态：待项目经理细化":y.triggers?`触发词：${y.triggers}`:"",y.handoff?`交接：${y.handoff}`:"",`负责的项目待办：${y.projectTodos||0} 项 · 岗位自己的步骤：${y.openTodos} 项`,"点击查看职责、待办和使用方式"].filter(Boolean).join(`
`);return e("button",{key:y.id,type:"button",title:I,className:`wb-role${y.pending?" pending":""}`,onClick:()=>Ue.set({projectId:a.id,roleId:y.id,sessionId:o}),"data-workbench-role":y.id},y.code?e("span",{className:"code"},y.code):null,e("span",{className:"name"},y.name),y.pending?e("span",{className:"tag"},"待细化"):null,...d.filter(k=>k.role.id===y.id).slice(0,1).map(k=>e("span",{key:"run",className:"run",title:"正在做项目经理交派的任务"},nt(Date.now()+(l||0)-k.startedAt))),y.projectTodos>0?e("span",{className:"n",title:`负责 ${y.projectTodos} 项项目待办`},y.projectTodos):null)}),e("button",{type:"button",className:"wb-role add",onClick:()=>{m(y=>!y),p(void 0)},"data-workbench-role-add":"",title:"只填名称和大致职责，项目经理会根据项目背景细化"},e(j,{name:"plus",size:t(.8)}),c?"收起":"添加岗位")),c?e("form",{className:"wb-roles-form","data-workbench-role-form":"",onSubmit:y=>{y.preventDefault(),v()}},e("input",{value:b.name,maxLength:12,placeholder:"岗位名称，如 推广","aria-label":"岗位名称",className:"wb-roles-in name",onChange:y=>g($=>({...$,name:y.target.value}))}),e("input",{value:b.duty,maxLength:300,placeholder:"大致职责，一句话，如 把新文章推到社交平台并跟踪数据","aria-label":"大致职责",className:"wb-roles-in duty",onChange:y=>g($=>({...$,duty:y.target.value}))}),e("label",{className:"wb-roles-check",title:"勾选后立即唤醒当前的项目经理会话去细化（会消耗 token）；不勾则等它下次发言时再细化"},e("input",{type:"checkbox",checked:b.refine,onChange:y=>g($=>({...$,refine:y.target.checked}))}),"马上让项目经理细化"),e(S,{primary:!0,disabled:h,onClick:()=>{v()},attrs:{"data-workbench-role-submit":""}},h?"添加中…":"添加")):null,w===void 0?null:e("div",{className:`wb-roles-msg ${w.tone}`},Zr(w,n)))}function Wa(a){return a.split(/([@＠][^\s@＠，。；、,;:：（）()【】]+)/).filter(n=>n!=="").map((n,o)=>/^[@＠]/.test(n)?e("span",{key:o,className:"wb-todo-owner",title:"负责岗位"},n.replace("＠","@")):n)}function Qr(a,n){const o=a?a.closest('[data-workbench-panel="chat"]'):document.querySelector('[data-workbench-panel="chat"]'),r=o&&o.querySelector('[contenteditable="true"]');if(!r)return!1;const s=r.textContent||"";if(r.focus(),[`@${n} `,`＠${n} `].some(d=>s.includes(d))||s.endsWith(`@${n}`))return!0;const i=window.getSelection();if(i){const d=document.createRange();d.selectNodeContents(r),d.collapse(!1),i.removeAllRanges(),i.addRange(d)}const l=`${s===""||/\s$/.test(s)?"":" "}@${n} `;return document.execCommand("insertText",!1,l)||(r.textContent=s+l),!0}function Zr(a,n){if(a.roleId===void 0)return a.text;const o=n.find(r=>r.id===a.roleId);return o!==void 0&&!o.pending?`${a.label}已由项目经理细化完成，鼠标停在岗位上可以看职责和触发词`:a.text}function Nt({project:a,accent:n,sessions:o,faces:r,SessionProvider:s,renderSlot:i,roles:l,suggestions:d,onRolesChanged:c}){const[m,b]=x(()=>Ia.get(a.id)),[g,h]=x(!1),[u,w]=x(void 0),p=r.sessions.getSnapshot().byId||{},v=r.workspaces.getSnapshot().archivedSessionIds||[],y=m!==void 0&&p[m]!==void 0&&!v.includes(m)?m:void 0,$=y!==void 0?y:o[0]?o[0].id:void 0,I=a.id==="hub",k=Kr(I?void 0:$),C=M=>{Ia.set(a.id,M),b(M)},z=async()=>{h(!0),w(void 0);try{C(await r.nav.connect(a.workspaceId))}catch(M){w(M instanceof Error?M.message:String(M))}finally{h(!1)}},N=o.some(M=>M.id===$),T=$===void 0?void 0:p[$],A=T!==void 0&&!T.blank,W=e("select",{className:"wb-chat-select",value:$||"",onChange:M=>C(M.target.value),title:"切换会话","aria-label":"切换会话","data-workbench-session-select":""},$!==void 0&&!N?e("option",{value:$},T&&!T.blank?T.displayTitle||"未命名":"新会话（未发送）"):null,...o.map(M=>e("option",{key:M.id,value:M.id},`${M.running?"● ":""}${M.displayTitle||"未命名"} · ${Ee(M.updatedAt)}`))),R=I?[["grid","所有项目交接"],["shield","共同宪法"],["send","可派单"]]:[["check","§0 交接"],["card","定位卡"],["shield","共同宪法"]];return e("section",{"data-workbench-panel":"chat",className:"wb-glass wb-chat",style:{"--c":n}},e("div",{className:"wb-chat-head"},e("span",{className:"wb-chat-title wb-clamp1",title:`AI · ${a.name}`},`AI · ${a.name}`),I?e(le,{tone:n,title:"不属于任何项目；开场知道所有项目的交接，可以用 dispatch_to_project 把任务直接派给项目会话（立即唤醒对方）"},e(j,{key:"i",name:"grid",size:t(.8)}),"全局 · 可派单"):e(le,{tone:n,title:"这个会话的工作目录就是本项目，开场自动认领身份"},e(j,{key:"i",name:"flag",size:t(.8)}),`已绑定 ${a.code||a.id}`),$===void 0?null:e(le,{tone:A?f.ok:f.muted,attrs:{"data-workbench-briefed":A?"yes":"no"},title:"开场简报：§0 当前交接、定位卡、共同宪法和各自宪法、工作台共享区"},e(j,{key:"i",name:A?"check":"clock",size:t(.8)}),A?"交接已注入":"首轮发言时注入交接"),e("span",{className:"wb-chat-tools"},u===void 0?null:e("span",{className:"wb-chat-fail",title:u},e(j,{key:"i",name:"alert",size:t(.85)}),e("span",{key:"t",className:"wb-clamp1"},`新建失败：${u}`)),$===void 0?null:W,e(S,{icon:!0,onClick:()=>{z()},disabled:g,title:g?"创建中…":"新会话",attrs:{"data-workbench-new-session":"","aria-label":"新会话"}},e(j,{name:g?"clock":"plus",size:t(1)})),$===void 0?null:e(S,{onClick:()=>r.nav.open($),title:"在 dsh 主对话区打开这个会话",attrs:{"data-workbench-open-main":""}},e(j,{key:"i",name:"arrow",size:t(.85)}),"在主区打开"))),I||l===void 0?null:e(Xr,{project:a,roles:l,sessionId:$,faces:r,onChanged:c||(()=>{}),runs:k.runs,skew:k.skew}),I?null:e(Vr,{key:$||"none",runs:k.runs,skew:k.skew,faces:r,roles:l}),I||!d||d.length===0?null:e(go,{project:a,suggestions:d,sessionId:$,onChanged:c||(()=>{})}),$===void 0?e("div",{className:"wb-chat-empty","data-workbench-chat-empty":""},e("div",{className:"wb-chat-empty-in"},e("span",{className:"wb-chat-orb","aria-hidden":!0},e(j,{name:"chat",size:t(2.2)})),e("h3",null,"还没有会话"),e("p",null,I?"全局会话不属于任何项目，开场会读到所有项目的交接，可以直接把任务派给项目会话。":"新会话的工作目录就是本项目，开场自动读取 §0 交接、定位卡和宪法，不用你再交代背景。"),e("div",{className:"wb-chat-facts"},...R.map(([M,D])=>e(le,{key:D},e(j,{key:"i",name:M,size:t(.8)}),D))),e(S,{primary:!0,onClick:()=>{z()},disabled:g,attrs:{"data-workbench-new-session-primary":""}},e(j,{key:"i",name:"plus",size:t(.9)}),g?"创建中…":"新会话"))):e("div",{className:"wb-chat-body"},e(uo,{key:$,sessionId:$,sessionService:r.sessionService,SessionProvider:s,renderSlot:i})))}function ei({project:a,accent:n,files:o,reloadFiles:r,reloadOverview:s}){const[i,l]=x({busy:void 0,message:void 0,tone:"ok",armed:!1,waiting:!1}),d=o?o.fill:void 0;if(K(()=>{if(!i.armed)return;const g=setTimeout(()=>l(h=>({...h,armed:!1})),5e3);return()=>clearTimeout(g)},[i.armed]),K(()=>{if(!i.waiting)return;if(d){l(u=>({...u,waiting:!1,message:void 0}));return}const g=Date.now(),h=setInterval(()=>{Date.now()-g>Qn?l(u=>({...u,waiting:!1})):window.dispatchEvent(new Event(ke))},Xn);return()=>clearInterval(h)},[i.waiting,!!d]),a.id==="hub"||!o)return null;const c=async(g,h,u,w)=>{l({busy:g,message:void 0,tone:"ok",armed:!1,waiting:!1});try{const p=await F(h,{method:"POST",body:JSON.stringify(u)});l({busy:void 0,message:w(p),tone:"ok",armed:!1,waiting:g==="start"}),await r(),s&&s()}catch(p){l({busy:void 0,message:`失败：${p instanceof Error?p.message:String(p)}`,tone:"err",armed:!1,waiting:!1}),r()}},m=e(re,{key:"fill-result",message:i.message,tone:i.tone,attrs:{"data-workbench-fill-result":""}});if(!d)return o.needsFill?e(Z.Fragment,null,m,e("div",{className:"wb-fill-ask","data-workbench-fill-ask":"",style:{"--c":n}},e("span",null,"项目信息和定位卡里还有没填的地方。可以让项目经理按项目名称和职责起草背景、场景、待办和铁律，你看过、点“采纳”才写进项目（会唤醒项目经理，花一些 token）。"),e(S,{primary:!0,disabled:i.busy!==void 0||i.waiting,attrs:{"data-workbench-fill":""},onClick:()=>{c("start",vn,{id:a.id},()=>"已唤醒项目经理起草，进度看右侧对话；草稿写好后会出现在这里")}},i.busy==="start"?"唤醒中…":i.waiting?"起草中…":"让项目经理补全"))):i.message===void 0?null:m;const b=d.targets||[];return e(Z.Fragment,null,m,e("section",{className:"wb-fill","data-workbench-fill-draft":"",style:{"--c":n}},e("div",{className:"wb-fill-head"},e("b",null,"项目经理的补全草稿"),e(S,{primary:!0,disabled:i.busy!==void 0||b.length===0,attrs:{"data-workbench-fill-adopt":""},title:b.length===0?"草稿里还没有能写进项目的小节":`写入：${b.join("、")}`,onClick:()=>{c("adopt",yn,{id:a.id,hash:d.hash},g=>`已写进项目：${(g.applied||[]).join("、")}。草稿移到了 ${g.archived}`)}},i.busy==="adopt"?"写入中…":"采纳，写进项目"),e(S,{disabled:i.busy!==void 0,primary:i.armed,attrs:{"data-workbench-fill-discard":i.armed?"armed":""},onClick:()=>{if(!i.armed){l(g=>({...g,armed:!0}));return}c("discard",kn,{id:a.id},g=>`已放弃，草稿移到了 ${g.archived}`)}},i.busy==="discard"?"处理中…":i.armed?"再点一次确认":"放弃")),e("div",{className:"wb-fill-note"},b.length===0?"草稿里还没有能写进项目的小节，项目经理可能还在写。":`采纳后写入：${b.join("、")}。想改哪里，直接在右边对话里告诉项目经理，它改完这里会自动更新。`),d.questions?e("div",{className:"wb-fill-q","data-workbench-fill-questions":""},`需要你确认：
${d.questions}`):null,e("div",{className:"wb-fill-body wb-scroll"},e(De,{text:d.text}))))}function ti({draft:a,onChange:n,onSave:o,onCancel:r}){return e("div",{className:"wb-proj-editor"},e("div",{className:"bar"},e("span",{className:"wb-label",style:{"--t":"var(--c)"}},"MD"),e("span",{className:"name"},`编辑 ${fe.memory}`),e("span",{className:"wb-spacer"}),e(S,{primary:!0,attrs:{"data-workbench-save":""},onClick:o,disabled:a.busy},a.busy?"保存中…":"保存"),e(S,{onClick:r,disabled:a.busy},"取消")),a.failure===void 0?null:e(re,{message:a.failure,tone:"err",attrs:{"data-workbench-save-result":""}}),e("textarea",{"data-workbench-editor":"memory",value:a.text,spellCheck:!1,onChange:s=>n(s.target.value),onKeyDown:s=>{(s.ctrlKey||s.metaKey)&&(s.key==="s"||s.key==="S")&&(s.preventDefault(),o())}}),e("div",{className:"tip"},"Ctrl/⌘+S 保存；保存时如果 agent 刚改过这个文件，会提示你先刷新，不会覆盖。§0 当前交接 ≤4KB、全文 ≤25KB，超出部分移入 .workbench/归档/。"))}function ai({project:a,index:n,projects:o,perProject:r,faces:s,SessionProvider:i,renderSlot:l,onHome:d,onEnter:c,reloadOverview:m,data:b,health:g,backups:h,openSystem:u}){const w=ie(a,n),p=r[n]||[],v=typeof i=="function"&&s.sessionService&&typeof s.sessionService.retain=="function";return e("div",{"data-workbench-page":a.id,className:"wb-page wb-proj-page"},e(oa,{faces:s,projects:o,closed:b?b.closedProjects||[]:[],perProject:r,activeId:a.id,onHome:d,onEnter:c},e(Qt,{data:b,health:g,backups:h,onOpen:u})),e(si,{key:a.id,project:a,accent:w,sessions:p,projects:o,faces:s,SessionProvider:i,renderSlot:l,reloadOverview:m,canEmbed:v}))}me.push(`
/* ===================================================================== */
/* 指挥舱（HUD）风格 · 项目页                                             */
/* ===================================================================== */

/* 头部：六边形代号 + 名称 + 读数条 */
.wb[data-wb-theme="hud"] .wb-hp-hero { display: flex; align-items: center; gap: ${t(1.2)}; row-gap: ${t(.7)}; padding: ${t(.3)} ${t(.2)} 0; flex: none; flex-wrap: wrap; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-hex {
  position: relative; width: ${t(4.4)}; height: ${t(4.9)}; display: grid; place-items: center; flex: none;
  font-family: var(--wb-hud); font-weight: 700; font-size: ${t(1.25)}; color: var(--c); letter-spacing: 0.04em;
}
.wb[data-wb-theme="hud"] .wb-hp-hex svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.wb[data-wb-theme="hud"] .wb-hp-hex polygon { fill: color-mix(in srgb, var(--c) 12%, transparent); stroke: var(--c); stroke-width: 1.5; filter: drop-shadow(0 0 ${t(.4)} var(--c)); }
.wb[data-wb-theme="hud"] .wb-hp-hex .spin { transform-origin: 44px 49px; animation: wb-spin 30s linear infinite; }
.wb[data-wb-theme="hud"] .wb-hp-hex .spin circle { fill: none; stroke: var(--c); stroke-opacity: 0.4; stroke-width: 1; stroke-dasharray: 14 8 2 8; }
.wb[data-wb-theme="hud"] .wb-hp-hex b { position: relative; font-weight: 700; }
.wb[data-wb-theme="hud"] .wb-hp-title { min-width: 0; flex: 1 1 ${t(14)}; }
.wb[data-wb-theme="hud"] .wb-hp-title h1 { margin: 0; display: flex; align-items: baseline; gap: ${t(.8)}; min-width: 0; font-family: var(--wb-hud); font-size: ${t(1.75)}; font-weight: 700; line-height: 1.25; letter-spacing: 0.04em; color: var(--wb-text); }
.wb[data-wb-theme="hud"] .wb-hp-title h1 .name { min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-title h1 small { flex: none; font-family: var(--wb-mono); font-weight: 400; font-size: ${t(.78)}; color: var(--c); letter-spacing: 0.12em; }
.wb[data-wb-theme="hud"] .wb-hp-title .summary { color: var(--wb-muted); font-size: ${t(.9)}; margin-top: ${t(.3)}; }
.wb[data-wb-theme="hud"] .wb-hp-meta { margin-left: auto; display: flex; align-items: center; justify-content: flex-end; gap: ${t(.5)}; flex-wrap: wrap; min-width: 0; }
/* 读数条：每格自带边框（相邻边重叠 1px），换行时不露底色 */
.wb[data-wb-theme="hud"] .wb-hp-ro { display: flex; flex-wrap: wrap; padding: 1px 0 0 1px; min-width: 0; max-width: 100%; }
.wb[data-wb-theme="hud"] .wb-hp-ro > span {
  display: flex; flex-direction: column; gap: ${t(.1)}; min-width: ${t(5.5)}; max-width: ${t(14)}; margin: -1px 0 0 -1px; padding: ${t(.45)} ${t(.85)};
  background: var(--wb-panel); border: 1px solid var(--wb-line); cursor: default;
}
.wb[data-wb-theme="hud"] .wb-hp-ro i { font-style: normal; font-family: var(--wb-hud); font-weight: 600; font-size: ${t(.62)}; letter-spacing: 0.2em; color: var(--wb-faint); white-space: nowrap; }
.wb[data-wb-theme="hud"] .wb-hp-ro b { font-family: var(--wb-mono); font-weight: 400; font-size: ${t(1)}; line-height: 1.3; color: var(--t, var(--wb-text)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.wb[data-wb-theme="hud"] .wb-hp-ro b small { font-size: ${t(.72)}; color: var(--wb-ok); margin-left: ${t(.3)}; }

/* 左栏：方括号页签 */
.wb[data-wb-theme="hud"] .wb-hp-left { --hc: var(--c); border-color: var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hp-tabs { display: flex; align-items: stretch; padding: 0 ${t(.6)}; border-bottom: 1px solid var(--wb-line); overflow-x: auto; scrollbar-width: none; flex: none; }
.wb[data-wb-theme="hud"] .wb-hp-tabs .wb-proj-tools { align-self: center; }
.wb[data-wb-theme="hud"] .wb-hp-tab {
  position: relative; display: inline-flex; align-items: center; gap: ${t(.4)}; padding: ${t(.8)} ${t(.7)}; flex: none; white-space: nowrap;
  font: inherit; font-size: ${t(.93)}; color: var(--wb-muted); background: none; border: 0; border-radius: 0; cursor: pointer; transition: color .15s;
}
.wb[data-wb-theme="hud"] .wb-hp-tab::before, .wb[data-wb-theme="hud"] .wb-hp-tab::after { font-family: var(--wb-mono); color: transparent; transition: color .15s; }
.wb[data-wb-theme="hud"] .wb-hp-tab::before { content: "["; }
.wb[data-wb-theme="hud"] .wb-hp-tab::after { content: "]"; }
.wb[data-wb-theme="hud"] .wb-hp-tab:hover { color: var(--wb-text); }
.wb[data-wb-theme="hud"] .wb-hp-tab:focus-visible { outline: 1px solid color-mix(in srgb, var(--c) 60%, transparent); outline-offset: -2px; }
.wb[data-wb-theme="hud"] .wb-hp-tab.active { color: var(--wb-text); font-weight: 600; }
.wb[data-wb-theme="hud"] .wb-hp-tab.active::before, .wb[data-wb-theme="hud"] .wb-hp-tab.active::after { color: var(--c); text-shadow: 0 0 ${t(.5)} var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-tab .n { font-family: var(--wb-mono); font-size: ${t(.72)}; font-weight: 400; color: var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-left .wb-proj-body { padding: ${t(1.1)} ${t(1.3)} ${t(1.3)}; }
.wb[data-wb-theme="hud"] .wb-hp-left .wb-proj-body.wb-proj-files { padding: 0; }
.wb[data-wb-theme="hud"] .wb-hp-left .wb-ph { margin-bottom: 0; }
.wb[data-wb-theme="hud"] .wb-hp-left .wb-ph .meta { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.wb[data-wb-theme="hud"] .wb-proj-intro { padding-left: ${t(.7)}; border-left: 2px solid var(--wb-line-2); }
.wb[data-wb-theme="hud"] .wb-proj-result { font-family: var(--wb-mono); letter-spacing: 0.02em; }

/* 概览 · §0 流水线 */
.wb[data-wb-theme="hud"] .wb-hp-ov { gap: ${t(1.1)}; }
.wb[data-wb-theme="hud"] .wb-hp-handoff { display: flex; flex-direction: column; gap: ${t(.8)}; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-pipe { position: relative; display: flex; flex-direction: column; gap: ${t(.2)}; padding-left: ${t(1.6)}; }
.wb[data-wb-theme="hud"] .wb-hp-pipe::before { content: ""; position: absolute; left: ${t(.45)}; top: ${t(.5)}; bottom: ${t(.5)}; width: 1px; background: linear-gradient(var(--c), var(--wb-line) 80%); }
.wb[data-wb-theme="hud"] .wb-hp-stage { position: relative; padding: ${t(.55)} ${t(.8)}; cursor: pointer; border: 1px solid transparent; outline: none; transition: background .12s, border-color .12s; }
.wb[data-wb-theme="hud"] .wb-hp-stage:hover { background: rgba(59, 227, 255, 0.035); border-color: var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hp-stage:focus-visible { border-color: color-mix(in srgb, var(--c) 60%, transparent); }
.wb[data-wb-theme="hud"] .wb-hp-stage::before {
  content: ""; position: absolute; left: ${t(-1.43)}; top: ${t(.95)}; width: ${t(.55)}; height: ${t(.55)}; transform: rotate(45deg);
  background: var(--wb-panel); border: 1px solid var(--t); box-shadow: 0 0 ${t(.4)} var(--t);
}
.wb[data-wb-theme="hud"] .wb-hp-stage.open::before { background: var(--t); }
.wb[data-wb-theme="hud"] .wb-hp-stage .k { display: flex; align-items: center; gap: ${t(.6)}; margin-bottom: ${t(.25)}; }
.wb[data-wb-theme="hud"] .wb-hp-stage .v { font-size: ${t(.9)}; line-height: 1.7; color: #cfe2ee; word-break: break-word; }
.wb[data-wb-theme="hud"] .wb-hp-stage.blk { background: linear-gradient(90deg, rgba(255, 181, 71, 0.08), transparent 70%); }
.wb[data-wb-theme="hud"] .wb-hp-stage.blk .v { color: #ffe0b0; }
.wb[data-wb-theme="hud"] .wb-hp-tag {
  display: inline-flex; align-items: center; gap: ${t(.3)}; padding: ${t(.05)} ${t(.4)}; flex: none; white-space: nowrap;
  font-family: var(--wb-mono); font-size: ${t(.74)}; letter-spacing: 0.05em; line-height: 1.5;
  color: var(--t); border: 1px solid color-mix(in srgb, var(--t) 45%, transparent); background: color-mix(in srgb, var(--t) 9%, transparent);
}

/* 数据格：每格自带边框（相邻边重叠 1px），最后一行没排满时不露底色 */
.wb[data-wb-theme="hud"] .wb-hp-cells { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, ${t(15)}), 1fr)); padding: 1px 0 0 1px; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-cells.docs { grid-template-columns: repeat(auto-fill, minmax(min(100%, ${t(11.5)}), 1fr)); }
.wb[data-wb-theme="hud"] .wb-hp-cells > * { margin: -1px 0 0 -1px; border: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hp-cell, .wb[data-wb-theme="hud"] .wb-hp-doc {
  position: relative; display: flex; flex-direction: column; min-width: 0; font: inherit; text-align: left; color: var(--wb-text);
  background: var(--wb-panel); border-radius: 0; cursor: pointer; transition: background .12s;
}
.wb[data-wb-theme="hud"] .wb-hp-cell { gap: ${t(.3)}; padding: ${t(.75)} ${t(.9)}; }
.wb[data-wb-theme="hud"] .wb-hp-cell:hover, .wb[data-wb-theme="hud"] .wb-hp-doc:hover:not(:disabled) { background: var(--wb-panel-3); }
.wb[data-wb-theme="hud"] .wb-hp-cell:focus-visible, .wb[data-wb-theme="hud"] .wb-hp-doc:focus-visible { outline: 1px solid color-mix(in srgb, var(--c) 60%, transparent); outline-offset: -2px; }
.wb[data-wb-theme="hud"] .wb-hp-cell.active { z-index: 1; background: color-mix(in srgb, var(--c) 9%, var(--wb-panel-3)); border-color: color-mix(in srgb, var(--c) 55%, transparent); }
.wb[data-wb-theme="hud"] .wb-hp-cell .t { display: flex; align-items: center; gap: ${t(.5)}; min-width: 0; font-size: ${t(.9)}; font-weight: 600; }
.wb[data-wb-theme="hud"] .wb-hp-cell .t .m { flex: none; font-family: var(--wb-mono); font-weight: 400; color: var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-cell .t .name { min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-cell .t .b { flex: none; margin-left: auto; font-family: var(--wb-mono); font-size: ${t(.72)}; font-weight: 400; color: var(--wb-faint); }
.wb[data-wb-theme="hud"] .wb-hp-cell .s { font-size: ${t(.8)}; line-height: 1.55; color: var(--wb-muted); }

/* 文档格 */
.wb[data-wb-theme="hud"] .wb-hp-doc { gap: ${t(.35)}; padding: ${t(.85)} ${t(.9)}; }
.wb[data-wb-theme="hud"] .wb-hp-doc:disabled { cursor: default; }
.wb[data-wb-theme="hud"] .wb-hp-doc.active { z-index: 1; background: var(--wb-panel-3); }
.wb[data-wb-theme="hud"] .wb-hp-doc.active::after { content: ""; position: absolute; left: -1px; top: -1px; bottom: -1px; width: 2px; background: var(--c); box-shadow: 0 0 ${t(.5)} var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-doc .id { font-family: var(--wb-mono); font-size: ${t(.72)}; color: var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-doc .n { font-size: ${t(.92)}; font-weight: 600; line-height: 1.35; word-break: break-all; }
.wb[data-wb-theme="hud"] .wb-hp-doc .k { font-size: ${t(.78)}; line-height: 1.5; color: var(--wb-muted); }

/* 展开的章节 / 文档预览 */
.wb[data-wb-theme="hud"] .wb-proj-preview { border-radius: 0; border-color: color-mix(in srgb, var(--c) 40%, var(--wb-line)); background: var(--wb-panel); }
.wb[data-wb-theme="hud"] .wb-proj-preview .bar { position: relative; background: color-mix(in srgb, var(--c) 7%, transparent); border-bottom-color: color-mix(in srgb, var(--c) 25%, var(--wb-line)); }
.wb[data-wb-theme="hud"] .wb-proj-preview .bar::after { content: ""; position: absolute; left: 0; bottom: -1px; width: ${t(3)}; height: 1px; background: var(--c); box-shadow: 0 0 ${t(.5)} var(--c); }
.wb[data-wb-theme="hud"] .wb-proj-preview .bar .file.mono { font-family: var(--wb-mono); letter-spacing: 0.02em; }
.wb[data-wb-theme="hud"] .wb-proj-preview pre { font-family: var(--wb-mono); }

/* 编辑项目信息.md */
.wb[data-wb-theme="hud"] .wb-proj-editor .bar .name { font-family: var(--wb-hud); letter-spacing: 0.04em; }
.wb[data-wb-theme="hud"] .wb-proj-editor textarea { border-radius: 0; font-family: var(--wb-mono); background: rgba(3, 8, 16, 0.7); }
.wb[data-wb-theme="hud"] .wb-proj-editor .tip { font-family: var(--wb-mono); letter-spacing: 0.02em; }

/* 待办：仪表 + 分段条 + StatusPanel 换皮（T-01 编号、方形勾选框） */
.wb[data-wb-theme="hud"] .wb-hp-todohead { display: flex; align-items: center; gap: ${t(1.3)}; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-todohead .txt { flex: 1; min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-todohead .big { font-family: var(--wb-hud); font-weight: 700; font-size: ${t(1.1)}; letter-spacing: 0.04em; }
.wb[data-wb-theme="hud"] .wb-hp-todohead .sub { font-family: var(--wb-mono); color: var(--wb-muted); font-size: ${t(.8)}; margin: ${t(.25)} 0 ${t(.6)}; }
.wb[data-wb-theme="hud"] .wb-hp-todos > .wb-glass { clip-path: none; background: var(--wb-panel); border: 1px solid var(--wb-line); }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-panel="status"] > div:first-child { background: none !important; }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-panel="status"] > div:last-child > div:first-child { counter-reset: wb-hp-todo; gap: ${t(.45)} !important; font-size: ${t(.85)} !important; }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] {
  display: grid !important; grid-template-columns: ${t(2.6)} ${t(1.1)} minmax(0, 1fr) auto; align-items: start; gap: ${t(.6)} !important;
  padding: ${t(.55)} ${t(.8)}; border: 1px solid var(--wb-line); line-height: 1.55; counter-increment: wb-hp-todo;
}
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] + [data-workbench-todo] { margin-top: calc(${t(-.45)} - 1px); }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo]::before { content: "T-" counter(wb-hp-todo, decimal-leading-zero); font-family: var(--wb-mono); font-size: ${t(.78)}; color: var(--wb-faint); padding-top: ${t(.12)}; }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] input[type="checkbox"] {
  -webkit-appearance: none; appearance: none; display: grid; place-content: center; width: ${t(.95)}; height: ${t(.95)}; margin: ${t(.25)} 0 0 !important;
  border: 1px solid var(--c); border-radius: 0; background: transparent; cursor: pointer;
}
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] input[type="checkbox"]:checked { background: var(--c); box-shadow: 0 0 ${t(.4)} var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-todos [data-workbench-todo] input[type="checkbox"]:checked::before {
  content: ""; width: ${t(.5)}; height: ${t(.26)}; margin-top: ${t(-.12)}; border-left: 2px solid var(--wb-bg0); border-bottom: 2px solid var(--wb-bg0); transform: rotate(-45deg);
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
.wb[data-wb-theme="hud"] div:has(> [data-workbench-panel-meter]) { display: grid !important; grid-template-columns: repeat(auto-fit, minmax(min(100%, ${t(6.5)}), 1fr)); gap: 0 !important; padding: 1px 0 0 1px; }
.wb[data-wb-theme="hud"] div:has(> [data-workbench-panel-meter]) > :not([data-workbench-panel-meter]) { grid-column: 1 / -1; margin-bottom: ${t(.6)}; font-family: var(--wb-mono); }
.wb[data-wb-theme="hud"] .wb-hp-arc { margin: -1px 0 0 -1px; padding: ${t(.7)} ${t(.5)} ${t(.55)}; border: 1px solid var(--wb-line); background: var(--wb-panel); min-width: 0; }
.wb[data-wb-theme="hud"] .wb-hp-arc svg { display: block; width: 100%; max-width: ${t(7.5)}; margin: 0 auto; overflow: visible; }
.wb[data-wb-theme="hud"] .wb-hp-arc .track { fill: none; stroke: rgba(80, 200, 255, 0.12); stroke-width: 6; stroke-dasharray: 2 1.4; }
.wb[data-wb-theme="hud"] .wb-hp-arc .value { fill: none; stroke: var(--t); stroke-width: 6; filter: drop-shadow(0 0 3px var(--t)); transition: stroke-dasharray .3s; }
.wb[data-wb-theme="hud"] .wb-hp-arc .num { font-family: var(--wb-hud); font-weight: 700; font-size: 16px; fill: #fff; }
.wb[data-wb-theme="hud"] .wb-hp-arc .num tspan { font-size: 8px; fill: var(--t); }
.wb[data-wb-theme="hud"] .wb-hp-arc .lab { font-family: var(--wb-mono); font-size: 7px; letter-spacing: 1px; fill: var(--wb-muted); }
.wb[data-wb-theme="hud"] .wb-hp-arc .d { margin-top: ${t(.2)}; text-align: center; font-family: var(--wb-mono); font-size: ${t(.7)}; color: var(--wb-faint); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* 对话栏：项目色角标、CH-代号、雷达空状态（只作用于 hud 项目页的网格） */
.wb[data-wb-theme="hud"] .wb-hp-grid > .wb-chat { --hc: var(--c); border-color: var(--wb-line); animation: wb-hud-boot 0.5s cubic-bezier(.2, .7, .2, 1) backwards; animation-delay: 140ms; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-head { position: relative; gap: ${t(.6)}; padding: ${t(.8)} ${t(1)}; background: none; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-head::before { content: var(--wb-hp-ch, "CH"); flex: none; font-family: var(--wb-mono); font-size: ${t(.75)}; letter-spacing: 0.06em; color: var(--hc); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-head::after { content: ""; position: absolute; left: ${t(1)}; bottom: -1px; width: ${t(3.5)}; height: 1px; background: var(--hc); box-shadow: 0 0 ${t(.5)} var(--hc); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-title { font-family: var(--wb-hud); font-weight: 700; letter-spacing: 0.06em; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-select { border-radius: 0; font-family: var(--wb-mono); background: var(--wb-panel-2); border-color: var(--wb-line-2); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-fail { font-family: var(--wb-mono); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-fallback { font-family: var(--wb-mono); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-empty-in { gap: ${t(1)}; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-orb {
  position: relative; width: ${t(9)}; height: ${t(9)}; border-radius: 50%; overflow: hidden; color: var(--c);
  background:
    repeating-radial-gradient(circle, transparent 0 ${t(1.4)}, color-mix(in srgb, var(--c) 30%, transparent) ${t(1.4)} calc(${t(1.4)} + 1px)),
    linear-gradient(color-mix(in srgb, var(--c) 22%, transparent), color-mix(in srgb, var(--c) 22%, transparent)) center / 1px 100% no-repeat,
    linear-gradient(color-mix(in srgb, var(--c) 22%, transparent), color-mix(in srgb, var(--c) 22%, transparent)) center / 100% 1px no-repeat;
  border: 1px solid color-mix(in srgb, var(--c) 50%, transparent); box-shadow: 0 0 ${t(2.8)} ${t(-.7)} var(--c), inset 0 0 ${t(2)} ${t(-.8)} var(--c);
}
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-orb::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(from 0deg, color-mix(in srgb, var(--c) 45%, transparent), transparent 22%); animation: wb-spin 4s linear infinite; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-orb > svg { position: relative; filter: drop-shadow(0 0 ${t(.4)} var(--c)); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-empty h3 { font-family: var(--wb-hud); font-size: ${t(1.15)}; font-weight: 700; letter-spacing: 0.08em; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-empty h3::before { content: "NO ACTIVE SESSION"; display: block; margin-bottom: ${t(.3)}; font-family: var(--wb-mono); font-weight: 400; font-size: ${t(.72)}; letter-spacing: 0.2em; color: var(--c); }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-empty p { max-width: ${t(27)}; line-height: 1.75; }
.wb[data-wb-theme="hud"] .wb-hp-grid .wb-chat-facts .wb-chip { --t: var(--c); color: var(--c); padding: ${t(.05)} ${t(.45)}; font-size: ${t(.76)}; }

@container (max-width: 760px) {
  .wb[data-wb-theme="hud"] .wb-hp-meta { margin-left: 0; justify-content: flex-start; }
  .wb[data-wb-theme="hud"] .wb-hp-hex { width: ${t(3.4)}; height: ${t(3.8)}; font-size: ${t(1)}; }
  .wb[data-wb-theme="hud"] .wb-hp-title h1 { flex-wrap: wrap; row-gap: 0; }
  .wb[data-wb-theme="hud"] .wb-hp-todohead { flex-wrap: wrap; }
}
`);const Ka={已完成:{en:"DONE",tone:f.ok},进行中:{en:"RUN",tone:f.accent},下一步:{en:"NEXT",tone:f.accent},阻塞:{en:"BLK",tone:f.warn},卡点:{en:"BLK",tone:f.warn},风险:{en:"RISK",tone:f.warn},注意:{en:"NOTE",tone:f.muted},汇报:{en:"RPT",tone:"var(--wb-violet)"}};function ni({label:a}){const n=Ka[a]||{en:"INFO",tone:f.muted};return e("span",{className:"wb-hp-tag",style:{"--t":n.tone}},`${n.en}·${a||"交接"}`)}function Ja({text:a,accent:n}){const{theme:o}=Te(),[r,s]=x(()=>new Set),[i,l]=x(void 0),d=Ua(i),{intro:c,sections:m}=Qo(a),b=m.findIndex(v=>/§\s*0/.test(v.title)),g=b===-1?[]:co(m[b].body),h=c.replace(/^>\s*/gm,"").replace(/\*\*/g,"").trim(),u=m.map((v,y)=>({section:v,index:y})).filter(v=>v.index!==b),w=i===void 0||i===b?void 0:m[i],p=(v,y)=>{v.target&&typeof v.target.closest=="function"&&v.target.closest("a")||vt(s,y)};return o==="hud"?e(oi,{accent:n,introText:h,fields:g,handoffIndex:b,others:u,opened:w,openIndex:i,setOpenIndex:l,expanded:r,setExpanded:s,toggleField:p,detailRef:d}):e("div",{"data-workbench-overview":"",className:"wb-proj-ov",style:{"--c":n}},h?e("div",{className:"wb-proj-intro wb-clamp2",title:h},h):null,e("div",{"data-workbench-handoff":"",className:"wb-proj-handoff"},e("div",{className:"hd"},e("b",null,"§0"),e("span",{className:"name"},"当前交接"),e("span",{className:"hint"},"新会话开场读取 · 点一行看全文")),g.length===0?e("div",{className:"wb-proj-dim"},b===-1?"（没有 §0 当前交接）":"（§0 为空）"):e("div",{className:"wb-proj-steps"},...g.map((v,y)=>{const $=Wt[v.label]||{tone:f.muted,icon:"info"},I=r.has(y);return e("div",{key:y,role:"button",tabIndex:0,"aria-expanded":I,"data-workbench-handoff-field":v.label||"交接",className:`wb-proj-step${I?" open":""}`,style:{"--t":$.tone},onClick:k=>p(k,y),onKeyDown:k=>{(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),vt(s,y))}},e("span",{className:"node"},e(j,{name:$.icon,size:t(.85)})),e("div",{style:{minWidth:0}},e("div",{className:"k"},v.label||"交接"),e("div",{className:I?"v":"v wb-clamp3"},$e(v.text,`f${y}`))))}))),u.length===0?null:e("div",{className:"wb-proj-secs-h"},`其他章节 ${u.length} 个 · 点格子看内容`),u.length===0?null:e("div",{className:"wb-proj-secs"},...u.map(({section:v,index:y})=>{const $=/^(§\s*\S+)\s*(.*)$/.exec(v.title),I=ya(v.body),k=i===y;return e("button",{key:y,type:"button","data-workbench-outline":v.title,"aria-expanded":k,className:`wb-proj-sec${k?" active":""}`,title:I.text,onClick:()=>l(k?void 0:y)},e("span",{className:"t"},$?e("span",{className:"m"},$[1]):null,e("span",{className:"name wb-clamp1"},$?$[2]:v.title),I.badge?e("span",{className:"b"},I.badge):null),e("span",{className:"s wb-clamp2"},I.text))})),w===void 0?null:e("div",{ref:d,className:"wb-proj-preview","data-workbench-section":w.title},e("div",{className:"bar"},e(j,{name:"doc",size:t(.9)}),e("span",{className:"file wb-clamp1"},w.title),e(S,{onClick:()=>l(void 0)},"收起")),e("div",{className:"content"},w.body?e(De,{text:w.body}):e("div",{className:"wb-proj-dim"},"（空）"))))}function oi({accent:a,introText:n,fields:o,handoffIndex:r,others:s,opened:i,openIndex:l,setOpenIndex:d,expanded:c,setExpanded:m,toggleField:b,detailRef:g}){return e("div",{"data-workbench-overview":"",className:"wb-proj-ov wb-hp-ov",style:{"--c":a}},n?e("div",{className:"wb-proj-intro wb-clamp2",title:n},n):null,e("div",{"data-workbench-handoff":"",className:"wb-hp-handoff"},e(xe,{idx:"§0",title:"当前交接",en:"HANDOFF",meta:"新会话开场读取 · 点一行看全文",tone:a}),o.length===0?e("div",{className:"wb-proj-dim"},r===-1?"（没有 §0 当前交接）":"（§0 为空）"):e("div",{className:"wb-hp-pipe"},...o.map((h,u)=>{const w=Ka[h.label]||{tone:f.muted},p=c.has(u),v=(h.label==="阻塞"||h.label==="卡点")&&pe(h.text);return e("div",{key:u,role:"button",tabIndex:0,"aria-expanded":p,"data-workbench-handoff-field":h.label||"交接",className:`wb-hp-stage${p?" open":""}${v?" blk":""}`,style:{"--t":w.tone},onClick:y=>b(y,u),onKeyDown:y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),vt(m,u))}},e("div",{className:"k"},e(ni,{label:h.label})),e("div",{className:p?"v":"v wb-clamp3"},$e(h.text,`f${u}`)))}))),s.length===0?null:e(xe,{idx:"§",title:"其他章节",en:"SECTIONS",meta:`${X(s.length)} 个 · 点格子看内容`,tone:a}),s.length===0?null:e("div",{className:"wb-hp-cells"},...s.map(({section:h,index:u})=>{const w=/^(§\s*\S+)\s*(.*)$/.exec(h.title),p=ya(h.body),v=l===u;return e("button",{key:u,type:"button","data-workbench-outline":h.title,"aria-expanded":v,className:`wb-hp-cell${v?" active":""}`,title:p.text,onClick:()=>d(v?void 0:u)},e("span",{className:"t"},w?e("span",{className:"m"},w[1]):null,e("span",{className:"name wb-clamp1"},w?w[2]:h.title),p.badge?e("span",{className:"b"},p.badge):null),e("span",{className:"s wb-clamp2"},p.text))})),i===void 0?null:e("div",{ref:g,className:"wb-proj-preview","data-workbench-section":i.title},e("div",{className:"bar"},e(j,{name:"doc",size:t(.9)}),e("span",{className:"file wb-clamp1"},i.title),e(S,{onClick:()=>d(void 0)},"收起")),e("div",{className:"content"},i.body?e(De,{text:i.body}):e("div",{className:"wb-proj-dim"},"（空）"))))}function qa({text:a,project:n,accent:o}){const{theme:r}=Te(),[s,i]=x(void 0),l=Ua(s),d=ka(a);if(d.length===0)return e(De,{text:a});const c=n.id!=="hub";return r==="hud"?e(ri,{docs:d,canPreview:c,selected:s,setSelected:i,previewRef:l,project:n,accent:o}):e("div",{"data-workbench-index-grid":String(d.length),className:"wb-proj-ov",style:{"--c":o}},e("div",{className:"wb-proj-docs-h"},e(j,{name:"folder",size:t(1.1)}),e("b",null,".workbench"),e("span",{className:"count"},d.length),e("span",{className:"hint"},`份文档${c?" · 点开预览":""}`)),e("div",{className:"wb-proj-docs"},...d.map(m=>{const b=s===m.path;return e("button",{key:m.path,type:"button","data-workbench-doc":m.path,disabled:!c,"aria-pressed":b,className:`wb-proj-doc${b?" active":""}`,title:[m.name,m.topic,m.date?`更新 ${m.date}`:""].filter(Boolean).join(`
`),onClick:()=>i(b?void 0:m.path)},e(j,{name:"doc",size:t(1.3)}),e("span",{className:"n wb-clamp2"},m.name.replace(/\.md$/i,"")),m.topic?e("span",{className:"k wb-clamp2"},m.topic):null)})),s===void 0?null:e("div",{ref:l},e(xt,{key:s,project:n,file:$a(s),accent:o,onClose:()=>i(void 0)})))}function ri({docs:a,canPreview:n,selected:o,setSelected:r,previewRef:s,project:i,accent:l}){return e("div",{"data-workbench-index-grid":String(a.length),className:"wb-proj-ov wb-hp-ov",style:{"--c":l}},e(xe,{idx:"IDX",title:".workbench",en:"DOCUMENTS",meta:`${X(a.length)} 份${n?" · 点开预览":""}`,tone:l}),e("div",{className:"wb-hp-cells docs"},...a.map((d,c)=>{const m=o===d.path;return e("button",{key:d.path,type:"button","data-workbench-doc":d.path,disabled:!n,"aria-pressed":m,className:`wb-hp-doc${m?" active":""}`,title:[d.name,d.topic,d.date?`更新 ${d.date}`:""].filter(Boolean).join(`
`),onClick:()=>r(m?void 0:d.path)},e("span",{className:"id"},`D-${X(c+1)}`),e("span",{className:"n wb-clamp2"},d.name.replace(/\.md$/i,"")),d.topic?e("span",{className:"k wb-clamp2"},d.topic):null)})),o===void 0?null:e("div",{ref:s},e(xt,{key:o,project:i,file:$a(o),accent:l,onClose:()=>r(void 0)})))}function ii({project:a,accent:n,openTodos:o,doneTodos:r,blocks:s,sessions:i,running:l,collaborators:d,nameOf:c}){const m=o+r,b=d.map(c);return e("section",{className:"wb-hp-hero wb-boot","data-workbench-hero":a.id,style:{"--c":n,"--i":0}},e("span",{className:"wb-hp-hex","aria-hidden":!0},e("svg",{viewBox:"0 0 88 98"},e("polygon",{points:"44,3 85,26 85,72 44,95 3,72 3,26"}),e("g",{className:"spin"},e("circle",{cx:44,cy:49,r:47}))),e("b",null,a.code||a.name.slice(0,1))),e("div",{className:"wb-hp-title"},e("h1",{title:a.name},e("span",{className:"name wb-clamp1"},a.name),e("small",null,`PROJECT//${String(a.id).toUpperCase()}`)),a.summary?e("div",{className:"summary wb-clamp1",title:a.summary},a.summary):null),e("div",{className:"wb-hp-meta"},e("span",{className:"wb-hp-ro"},e("span",{title:s.length===0?"§0 没有阻塞":s.join(`
`),...s.length===0?{}:{"data-workbench-blocked":String(s.length)}},e("i",null,"STATE 状态"),e("b",{style:{"--t":s.length===0?f.ok:f.warn}},s.length===0?"NOMINAL":`BLOCKED ${X(s.length)}`)),e("span",{title:`${fe.memory} 里的任务项：${o} 项未完成，${r} 项已完成`},e("i",null,"TODO 待办"),e("b",null,`${X(o)}/${X(m)}`)),e("span",{title:l>0?`${i.length} 个会话 · ${l} 个运行中`:`${i.length} 个会话`},e("i",null,"SES 会话"),e("b",null,X(i.length),l>0?e("small",null,`${l} RUN`):null)),e("span",{title:`${b.length===0?"不与其他项目协作":`协作：${b.join("、")}`}
项目之间默认不协作；需要时在全局会话里让它用 set_collaboration 建立`},e("i",null,"LINK 协作"),e("b",{style:b.length===0?{"--t":f.faint}:void 0},b.length===0?"NONE":b.join("、")))),...a.warnings.map((g,h)=>e(le,{key:`w${h}`,tone:f.warn},e(j,{key:"i",name:"alert",size:t(.85)}),g))))}function si({project:a,accent:n,sessions:o,projects:r,faces:s,SessionProvider:i,renderSlot:l,reloadOverview:d,canEmbed:c}){const{theme:m}=Te(),b=m==="hud",[g,h]=va(a.id),[u,w]=x(()=>Ba.get(a.id)||"overview"),p=P=>{Ba.set(a.id,P),w(P)},[v,y]=x(void 0),[$,I]=x({message:void 0,tone:"ok"}),[k,C]=x({busy:!1,message:void 0,failed:!1}),[z,N]=x({armed:!1,busy:!1,message:void 0,failed:!1});K(()=>{if(!z.armed)return;const P=setTimeout(()=>N(Q=>({...Q,armed:!1})),5e3);return()=>clearTimeout(P)},[z.armed]),K(()=>{if($.message===void 0||$.tone!=="ok")return;const P=setTimeout(()=>I(Q=>({...Q,message:void 0})),6e3);return()=>clearTimeout(P)},[$.message,$.tone]),K(()=>{if(k.message===void 0||k.failed)return;const P=setTimeout(()=>C(Q=>({...Q,message:void 0})),8e3);return()=>clearTimeout(P)},[k.message,k.failed]);const T=g.files,A=T?T.memory:void 0,W=T?T.index:void 0,R=A?A.todos:void 0,M=R?R.filter(P=>!P.done).length:a.todos.openCount,D=R?R.filter(P=>P.done).length:a.todos.doneCount,B=W?ka(W.text).length:void 0,U=(a.handoffFields||[]).filter(P=>(P.label==="阻塞"||P.label==="卡点")&&pe(P.text)).map(P=>P.text),E=o.filter(P=>P.running).length,_=a.collaborators||[],O=P=>{const Q=r.find(ne=>ne.id===P);return Q?Q.name:P},H=()=>{A===void 0||A!==null&&A.truncated||(I({message:void 0,tone:"ok"}),y({text:A===null?"":A.text,hash:A===null?"":A.hash,busy:!1,failure:void 0}))},G=async()=>{if(v===void 0||v.busy)return;const{text:P,hash:Q}=v;y(ne=>ne===void 0?ne:{...ne,busy:!0,failure:void 0});try{const ne=await F(Et,{method:"POST",body:JSON.stringify({id:a.id,file:"memory",text:P,hash:Q})});y(void 0),I({message:ne.warning?`已保存。${ne.warning}`:"已保存",tone:ne.warning?"warn":"ok"}),await h(),d()}catch(ne){const bi=ne instanceof Error?ne.message:String(ne);y(Ct=>Ct===void 0?Ct:{...Ct,busy:!1,failure:`保存失败：${bi}（你的修改还在编辑框里）`})}},L=async()=>{C({busy:!0,message:void 0,failed:!1});try{const P=await F(Tt,{method:"POST",body:JSON.stringify({id:a.id})}),Q=P.created?"已新建 _索引.md，":"",ne=P.added>0?`${Q}新增 ${P.added} 条（共 ${P.total} 份文档）`:`${Q}已是最新（共 ${P.total} 份文档）`;C({busy:!1,message:ne,failed:!1}),await h()}catch(P){C({busy:!1,message:`失败：${P instanceof Error?P.message:String(P)}`,failed:!0})}},J=async()=>{if(!z.armed){N({armed:!0,busy:!1,message:void 0,failed:!1});return}N({armed:!1,busy:!0,message:void 0,failed:!1});try{const P=await F(gn,{method:"POST",body:JSON.stringify({id:a.id})}),Q=[];P.moved.length>0&&Q.push(`${P.moved.length} 个会被自动加载的老规则已移进 .workbench/旧版存档/老项目/`),P.kept.length>0&&Q.push(`仓库自带的 ${P.kept.length} 个规则文件保留原处`),P.hints>0&&Q.push(`另有 ${P.hints} 份疑似 Agent 定义或经验文档`),P.failed.length>0&&Q.push(`${P.failed.length} 个没移动成功（见日志）`);const ne=P.sessionId===null?"没有找到老规则、Agent 定义或经验文件":`${Q.join("；")}。已唤醒项目经理整理，进度看右侧对话`;N({armed:!1,busy:!1,message:ne,failed:P.failed.length>0}),await h()}catch(P){N({armed:!1,busy:!1,message:`失败：${P instanceof Error?P.message:String(P)}`,failed:!0})}},q=[{key:"overview",label:"概览"},{key:"todos",label:"待办",count:M},{key:"docs",label:"文档",count:B},{key:"panels",label:"面板"},{key:"files",label:"文件"},...T&&(T.data||T.importJob||T.imported&&(T.imported.kind==="data"||T.imported.kind==="reference"))?[{key:"data",label:"数据"}]:[],{key:"sync",label:"同步"}],ae=A&&A.truncated?"文件超过 256KB，请在编辑器里改":`在页面里直接改 ${fe.memory}；保存时如果 agent 刚改过这个文件，会提示你先刷新，不会覆盖`,V=[];u==="overview"&&v===void 0&&V.push(e(S,{key:"edit",attrs:{"data-workbench-edit":"overview"},onClick:H,disabled:A===void 0||!!(A&&A.truncated),title:ae},"编辑")),u==="docs"&&a.id!=="hub"&&V.push(e(S,{key:"skeleton",attrs:{"data-workbench-index-skeleton":""},onClick:()=>{L()},disabled:k.busy,title:"把 .workbench/ 里未登记的文档补进 _索引.md，关键词留给 agent 填"},k.busy?"生成中…":"补登记")),(u==="overview"&&v===void 0||u==="todos"||u==="docs")&&V.push(e(S,{key:"reload",icon:!0,onClick:()=>{h()},disabled:g.loading,title:"重新读取文件",attrs:{"aria-label":"重新读取文件"}},e(j,{name:"refresh",size:t(.9)})));const ee=g.error===void 0?null:e(re,{key:"error",message:`读取失败：${g.error}`,tone:"err"}),de=e("div",{key:"loading",className:"wb-proj-dim"},"加载中…");let he=!1,ue;if(u==="overview"&&v!==void 0)he=!0,ue=[e(ti,{key:"editor",draft:v,onChange:P=>y(Q=>Q===void 0?Q:{...Q,text:P}),onSave:()=>{G()},onCancel:()=>y(void 0)})];else if(u==="overview")ue=[e(re,{key:"saved",message:$.message,tone:$.tone,attrs:{"data-workbench-save-result":""}}),ee,e(ei,{key:`fill-${a.id}`,project:a,accent:n,files:T,reloadFiles:h,reloadOverview:d}),T===void 0?de:A===null?e("div",{key:"none",className:"wb-proj-dim"},`（还没有 .workbench/${fe.memory}，点右上角“编辑”新建）`):e(Ja,{key:`overview-${a.id}`,text:A.text,accent:n})];else if(u==="todos"){const P=e(kt,{key:`status-${a.id}`,project:a,accent:n,projects:r,filesState:g,reloadFiles:h,reloadOverview:d});ue=b?[e("div",{key:"head",className:"wb-hp-todohead"},e(ra,{done:D,total:M+D,tone:n,size:t(6.5)}),e("div",{className:"txt"},e("div",{className:"big"},`待办 ${M} 项未完成`),e("div",{className:"sub"},`DONE ${X(D)}/${X(M+D)} · 写在 ${fe.memory} 的任务项里`),e(ht,{done:D,total:M+D,tone:n}))),ee,e("div",{key:"status",className:"wb-proj-wrap wb-proj-todos wb-hp-todos"},P)]:[e("div",{key:"head",className:"wb-proj-todohead"},e(Wr,{done:D,total:M+D}),e("div",{style:{minWidth:0}},e("div",{className:"big"},`待办 ${M} 项未完成`),e("div",{className:"sub"},`已完成 ${D} 项 · 写在 ${fe.memory} 的任务项里；打勾的每轮结束后移进 归档/已完成待办.md`))),ee,e("div",{key:"status",className:"wb-proj-wrap wb-proj-todos"},P)]}else u==="docs"?ue=[k.message===void 0?null:e(re,{key:"skeleton",message:k.message,tone:k.failed?"err":"ok",attrs:{"data-workbench-index-skeleton-result":""}}),z.message===void 0?null:e(re,{key:"legacy",message:z.message,tone:z.failed?"err":"ok",attrs:{"data-workbench-legacy-rules-result":""}}),ee,T===void 0?de:W===null?e("div",{key:"none",className:"wb-proj-dim"},`（还没有 .workbench/${fe.index}，点右上角“补登记”生成）`):e(qa,{key:`index-${a.id}`,text:W.text,project:a,accent:n}),a.id==="hub"?null:e("div",{key:"legacy-row",className:"wb-proj-dim",style:{display:"flex",alignItems:"center",gap:t(.6),flexWrap:"wrap",marginTop:t(.8)}},e("span",{style:{flex:"1 1 16em",minWidth:0}},"老项目带来的 CLAUDE.md、Agent 定义、经验文件，可以让项目经理按工作台的方式整理（会唤醒项目经理，花一些 token）"),e(S,{attrs:{"data-workbench-legacy-rules":z.armed?"armed":""},onClick:()=>{J()},disabled:z.busy,primary:z.armed,title:"把会被 dsh 自动当规则加载的老 CLAUDE.md / AGENTS.md 移进 .workbench/旧版存档/，再让项目经理把有效规矩写进各自宪法、经验做成技能、Agent 定义转成岗位建议、旧待办并进 §四"},z.busy?"整理中…":z.armed?"再点一次确认":"整理老规则"))]:u==="sync"?ue=[e(Mo,{key:`sync-${a.id}`,project:a,accent:n})]:u==="data"?ue=[e(Ro,{key:`data-${a.id}`,project:a,accent:n,files:T,reloadFiles:h})]:u==="panels"?ue=[e(kr,{key:`panels-${a.id}-${T&&T.panels?T.panels.hash:"default"}`,project:a,accent:n})]:(he=!0,ue=[e(yt,{key:a.id,project:a,accent:n,filesState:g,reloadFiles:h})]);const ot=b?e(ii,{key:"hero",project:a,accent:n,openTodos:M,doneTodos:D,blocks:U,sessions:o,running:E,collaborators:_,nameOf:O}):e("section",{key:"hero",className:"wb-proj-hero","data-workbench-hero":a.id,style:{"--c":n}},e("span",{className:"wb-proj-big","aria-hidden":!0},a.code||a.name.slice(0,1)),e("div",{className:"wb-proj-title"},e("h1",{className:"wb-clamp1",title:a.name},a.name),a.summary?e("div",{className:"summary wb-clamp1",title:a.summary},a.summary):null),e("div",{className:"wb-proj-meta"},e(le,{title:"项目之间默认不协作；需要时在全局会话里让它用 set_collaboration 建立"},e(j,{key:"i",name:"users",size:t(.85)}),_.length===0?"不与其他项目协作":`协作：${_.map(O).join("、")}`),e(le,{title:`${fe.memory} 里的任务项：${M} 项未完成，${D} 项已完成`},e(j,{key:"i",name:"check",size:t(.85)}),`待办 ${M}/${M+D}`),U.length===0?null:e(le,{tone:f.warn,title:U.join(`
`),attrs:{"data-workbench-blocked":String(U.length)}},e(j,{key:"i",name:"alert",size:t(.85)}),`${U.length} 处阻塞`),e(le,{tone:E>0?f.ok:void 0,title:E>0?`${E} 个会话运行中`:void 0},e(j,{key:"i",name:"chat",size:t(.85)}),`${o.length} 个会话${E>0?` · ${E} 运行中`:""}`),...a.warnings.map((P,Q)=>e(le,{key:`w${Q}`,tone:f.warn},e(j,{key:"i",name:"alert",size:t(.85)}),P)))),Ye=e("div",{key:`${u}${he?"-fill":""}`,"data-workbench-left-body":u,className:he?`wb-proj-body fill${u==="files"?" wb-proj-files":""}`:"wb-proj-body wb-scroll"},...ue),Y=b?e("section",{"data-workbench-left":"",className:"wb-glass wb-proj-left wb-hp-left wb-boot",style:{"--i":1}},e("div",{className:"wb-hp-tabs",role:"tablist"},...q.map(P=>e("button",{key:P.key,type:"button",role:"tab","aria-selected":u===P.key,"data-workbench-tab":P.key,className:`wb-hp-tab${u===P.key?" active":""}`,onClick:()=>p(P.key)},P.label,P.count===void 0?null:e("span",{key:"n",className:"n"},X(P.count)))),e("span",{className:"wb-proj-tools"},...V)),Ye):e("section",{"data-workbench-left":"",className:"wb-glass wb-proj-left"},e("div",{className:"wb-proj-tabs",role:"tablist"},...q.map(P=>e(Ft,{key:P.key,active:u===P.key,accent:n,onClick:()=>p(P.key),attrs:{"data-workbench-tab":P.key,role:"tab","aria-selected":u===P.key}},P.label,P.count===void 0?null:e("span",{key:"n",className:"n"},P.count))),e("span",{className:"wb-proj-tools"},...V)),Ye),te=c?e(Nt,{key:a.id,project:a,accent:n,sessions:o,faces:s,SessionProvider:i,renderSlot:l,roles:g.files?g.files.roles||[]:void 0,suggestions:g.files?g.files.suggestions||[]:void 0,onRolesChanged:()=>{h()}}):e("section",{"data-workbench-panel":"chat",className:"wb-glass wb-chat",style:{"--c":n}},e("div",{className:"wb-chat-head"},e("span",{className:"wb-chat-title wb-clamp1"},`AI · ${a.name}`)),e("div",{className:"wb-chat-fallback"},"当前 dsh 版本不支持嵌入对话，请从左侧会话列表进入。")),se=b?{"--c":n,"--wb-hp-ch":JSON.stringify(`CH-${a.code||String(a.id).toUpperCase()}`)}:{"--c":n};return e(Z.Fragment,null,ot,e("div",{key:"grid",className:b?"wb-proj-grid wb-hp-grid":"wb-proj-grid",style:se},Y,te))}function li({label:a,percent:n,detail:o,tone:r}){const s=Math.max(0,Math.min(100,n)),i=Math.PI*1.5*30,l={内存:"MEM",磁盘:"DISK"}[a]||a,d="M14.8 61.2A30 30 0 1 1 65.2 61.2";return e("div",{"data-workbench-panel-meter":a,className:"wb-hp-arc",style:{"--t":r},title:`${a} ${n.toFixed(1)}%${o?` · ${o}`:""}`},e("svg",{viewBox:"0 0 80 72",role:"img","aria-label":`${a} ${n.toFixed(1)}%`},e("path",{d,className:"track"}),e("path",{d,className:"value",strokeDasharray:`${(i*s/100).toFixed(1)} 999`}),e("text",{x:40,y:44,textAnchor:"middle",className:"num"},s>=10?Math.round(s):s.toFixed(1),e("tspan",null,"%")),e("text",{x:40,y:68,textAnchor:"middle",className:"lab"},l)),o?e("div",{className:"d"},o):null)}function St({label:a,percent:n,detail:o}){const{theme:r}=Te(),s=n>=90?f.error:n>=70?f.warn:f.ok;return r==="hud"?e(li,{label:a,percent:n,detail:o,tone:s}):e("div",{"data-workbench-panel-meter":a,style:{fontSize:12}},e("div",{style:{display:"flex",gap:6,marginBottom:2}},e("span",{style:{color:f.muted,width:36,flex:"none"}},a),e("span",{style:{fontWeight:600,color:s,fontFamily:Ce}},`${n.toFixed(1)}%`),e("span",{style:{flex:1}}),o?e("span",{style:{color:f.faint,fontSize:11}},o):null),e("div",{style:{height:6,borderRadius:3,background:f.layer,border:`1px solid ${f.border}`,overflow:"hidden"}},e("div",{style:{width:`${Math.max(0,Math.min(100,n))}%`,height:"100%",background:s,transition:"width 300ms"}})))}function di({size:a}){return e("svg",{"data-dsh-panel-entry":Oe,viewBox:"0 0 16 16",width:a,height:a,fill:"none",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},e("rect",{x:2,y:2,width:5,height:5,rx:1}),e("rect",{x:9,y:2,width:5,height:5,rx:1}),e("rect",{x:2,y:9,width:5,height:5,rx:1}),e("rect",{x:9,y:9,width:5,height:5,rx:1}))}return{inject:["slots","sessions","workspaces","uiWorkspace","layout"],apply(a){try{const n={sessions:Bt(a.get("sessions"),{byId:{}}),sessionService:a.get("sessions"),workspaces:Bt(a.get("workspaces"),{items:[]}),nav:{open:l=>a.get("uiWorkspace").openSession(l),start:l=>a.get("uiWorkspace").startSession(l),connect:l=>a.get("uiWorkspace").connectWorkspace(l)}},o=a.get("layout");n.layout={toggleSidebar:()=>o.toggleSidebar()};const r=globalThis.__DSH_DIRECTORY_PICKER__,s=a.get("uiWorkspace");We=r&&typeof r.pick=="function"?()=>r.pick():s&&typeof s.pickDirectory=="function"?()=>s.pickDirectory():null,a.effect(()=>{let l=()=>{},d;const c=(m=0)=>{const b=a.get("sidebarRight");if(b==null||typeof b.openResource!="function"){m<50&&(d=setTimeout(()=>c(m+1),200));return}const g=b.openResource,h=function(u,w){try{return g.call(this,u,w)}catch(p){if(!(p instanceof Error)||!p.message.includes("no session surface is mounted"))throw p;const v=no(u);if(v===void 0||!Me.watched())throw p;Me.set({...v,reopen:()=>g.call(b,u,w)});return}};b.openResource=h,l=()=>{b.openResource===h&&(b.openResource=g)}};return c(),()=>{clearTimeout(d),l()}},"workbench: preview files opened from an embedded conversation");const i=a.slots;a.effect(()=>{const l=document.createElement("style");return l.setAttribute("data-workbench-style",""),l.textContent=[eo,ro,...me].join(`
`),document.head.appendChild(l),()=>l.remove()},"workbench: full-width style"),a.effect(()=>i.inject("sidebar.panellist",()=>i.register({name:"sidebar.panellist",id:Oe,order:-10,label:()=>"工作台"},di)),"workbench: sidebar row"),a.effect(()=>i.inject("main",()=>i.register({name:"main",key:Oe,inject:()=>({faces:n}),children:{[Ge]:{kind:"single",scope:"session"}}},$r)),"workbench: main panel"),a.effect(()=>i.inject(Ge,()=>i.register({name:Ge},ho)),"workbench: embedded conversation"),a.effect(()=>{let l=!1;const d=o.panelInfo.subscribe(()=>{const c=o.panelInfo.getSnapshot().activePanelId===Oe,m=c&&!l;l=c,document.documentElement.toggleAttribute(Ve,c),m&&requestAnimationFrame(()=>Ya(o))});return()=>{d(),document.documentElement.removeAttribute(Ve)}},"workbench: fold sidebar on entry"),a.effect(()=>Yo(()=>{try{o.selectPanel(Oe)}catch{}}),"workbench: attention watch"),Ga(o)}catch(n){console.error("[dsh-workbench] client registration failed:",n)}}};function ci(){const a=document.querySelector("[data-shell-bottom]");return a===null?null:a.parentElement}function Ya(a,n=0){const o=ci();if(o===null){n<30&&requestAnimationFrame(()=>Ya(a,n+1));return}o.hasAttribute("data-sidebar-collapsed")||o.hasAttribute("data-sidebar-drawer")||a.toggleSidebar()}function Ga(a,n=0){try{a.panelInfo.getSnapshot().activePanelId===null&&a.selectPanel(Oe)}catch(o){n<30?setTimeout(()=>Ga(a,n+1),100):console.warn("[dsh-workbench] could not open the workbench on load:",o)}}}});
