<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Scan2Data AI | Scan It. Extract It. Edit It.</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js"></script>
<style>
:root{--navy:#0c1f3f;--blue:#1d5fd1;--paper:#f5f8fc;--line:#cbd7ea;--mark:#ffe58a}
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,"Noto Sans",sans-serif;background:var(--paper);color:var(--navy);line-height:1.5}
header{background:var(--navy);color:#fff;padding:28px 16px}
.wrap{max-width:1100px;margin:auto}
h1{font-size:clamp(1.7rem,6vw,2.8rem);line-height:1.15;margin:12px 0}
main{padding:16px}
section{background:#fff;border:1px solid var(--line);border-radius:8px;padding:16px;margin-bottom:16px}
button,.btn,select{font:inherit;padding:10px 14px;border-radius:6px;border:1px solid var(--blue);background:#fff;color:var(--blue);cursor:pointer}
.primary{background:var(--blue);color:#fff}
button:disabled{opacity:.45;cursor:not-allowed}
:focus-visible{outline:3px solid #f0a500;outline-offset:2px}
.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}
input[type=file]{position:absolute;opacity:0;width:1px;height:1px}
.btn:focus-within{outline:3px solid #f0a500}
#preview img,#preview iframe{width:100%;border:1px solid var(--line)}
#preview iframe{height:60vh}
.grid{display:grid;gap:16px}
@media(min-width:900px){.grid{grid-template-columns:2fr 3fr}}
.grid>*{min-width:0}
.scroll{overflow:auto;max-height:65vh}
table{border-collapse:collapse;width:100%}
th,td{border:1px solid var(--line);padding:0}
td input,th input{border:0;background:transparent;font:inherit;padding:8px;min-width:120px;width:100%;color:inherit}
th{background:#e6eefb}
.low,.low input,.low textarea{background:var(--mark)}
.block{margin:0 0 16px}
.block>input,.block>textarea{text-align:inherit}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:start}
.two>.field{grid-template-columns:1fr auto;margin:0}
.two>.field input:nth-child(2){grid-row:2;grid-column:1}
.two>button{grid-column:1/-1}
.block>input,.field input{width:100%;font:inherit;padding:8px;border:0;border-bottom:1px solid var(--line)}
.title{font-size:1.3rem;font-weight:700;text-align:center}
.field{display:grid;grid-template-columns:2fr 3fr auto;gap:6px;margin-bottom:4px}
.field input:first-child{font-weight:600}
.block textarea{min-height:90px}
textarea{width:100%;min-height:300px;font:inherit;padding:12px}
#status{font-weight:600}
[hidden]{display:none!important}
#print{display:none}
#cam{position:fixed;inset:0;z-index:5;background:#101a2e;color:#fff;display:flex;flex-direction:column;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
#cam button,#cam .tool{background:none;border:0;color:#fff;padding:8px;cursor:pointer;text-align:center;font-size:.85rem}
.bar{display:flex;justify-content:space-between;align-items:center;padding:12px}
#view{flex:1;min-height:0;position:relative;background:#000}
#view video{position:absolute;width:100%;height:100%;object-fit:contain}
#shots{position:absolute;bottom:8px;left:8px;right:8px;display:flex;gap:8px}
#shots div{position:relative;width:64px;height:84px;background:#fff;color:#000;border-radius:6px;overflow:hidden;display:grid;place-items:center}
#shots img{width:100%;height:100%;object-fit:cover}
#cam #shots button{position:absolute;top:0;right:0;background:#000b;padding:2px 7px}
#msg{position:absolute;top:8px;left:8px;right:8px;text-align:center;background:#000a;padding:6px;border-radius:6px}
#cam .tab{flex:1;border-bottom:3px solid transparent;font-size:1rem}
#cam .tab.on{border-color:#4a90ff}
.tool span{display:grid;place-items:center;width:54px;height:54px;margin:0 auto 4px;border-radius:50%;background:#ffffff1a;font-size:1.4rem}
#cam #shoot span{width:70px;height:70px;background:#fff;border:5px solid #999}
#cam #hd[aria-pressed=true]{color:#6eaaff;font-weight:700}
@media print{#cam,header,main{display:none!important}#print{display:block;white-space:pre-wrap}#print td,#print th{padding:4px 8px}}
</style>
</head>
<body>
<div id="cam">
  <div class="bar">
    <button id="close" aria-label="Close camera">✕</button>
    <button id="hd" aria-pressed="false">HD off</button>
    <button id="torch" aria-pressed="false">Flash off</button>
  </div>
  <div id="view">
    <video id="video" autoplay playsinline muted></video>
    <div id="shots"></div>
    <div id="msg" role="status">Starting camera...</div>
  </div>
  <div class="bar">
    <button class="tab on" data-type="auto">Document scan</button>
    <button class="tab" data-type="register">Table scan</button>
  </div>
  <div class="bar">
    <label class="tool"><span>📄</span>PDFs<input type="file" id="pdfs" accept="application/pdf"></label>
    <label class="tool"><span>🖼️</span>Gallery<input type="file" id="gallery" multiple accept="image/jpeg,image/png,image/webp"></label>
    <button class="tool" id="shoot"><span></span><b>Camera</b></button>
    <button class="tool" id="proceed" disabled><span>✓</span>Proceed</button>
  </div>
</div>

<header><div class="wrap">
  <strong>Scan2Data AI</strong> by Mystic Creations
  <h1>Turn handwritten documents into editable digital data.</h1>
  <p>Scan It. Extract It. Edit It.</p>
</div></header>

<main class="wrap">
<section>
  <h2>Scan or upload document</h2>
  <button id="open">Open camera</button>
  <div class="row">
    <label class="btn primary">Upload image or PDF<input type="file" id="file" multiple accept="image/jpeg,image/png,image/webp,application/pdf"></label>
    <label class="btn">Take photo<input type="file" id="camera" accept="image/*" capture="environment"></label>
    <select id="type" aria-label="Document type">
      <option value="auto">Detect automatically</option><option value="ledger">Ledger or account book</option>
      <option value="receipt">Receipt or bill</option><option value="invoice">Invoice</option>
      <option value="register">Register or table</option><option value="form">Application form</option>
      <option value="printed">Printed document</option><option value="notes">Handwritten notes</option>
      <option value="list">List</option>
    </select>
    <button id="run" class="primary" disabled>Extract data</button>
  </div>
  <p id="status" role="status">JPG, PNG, WEBP or PDF, up to 10 MB.</p>
  <small>Your file is sent to our server and an external AI provider for reading.</small>
</section>

<div class="grid">
  <section><h2>Original</h2><div id="preview">No document selected.</div></section>
  <section>
    <h2>Extracted data</h2>
    <p id="empty">Results appear here after extraction. Highlighted values need checking.</p>
    <div id="editor" hidden>
      <div class="row">
        <button data-act="undo">Undo</button><button data-act="redo">Redo</button>
        <button data-act="copy">Copy all</button>
        <input id="search" type="search" placeholder="Search table rows" aria-label="Search table rows">
      </div>
      <div id="form"></div>
      <h3>Download</h3>
      <div class="row">
        <button data-act="xlsx">Excel</button><button data-act="csv">CSV</button>
        <button data-act="word">Word</button><button data-act="pdf">Save as PDF</button>
        <button data-act="txt">Text</button>
      </div>
    </div>
  </section>
</div>
</main>
<div id="print"></div>

<script>
// Your Cloudflare Worker URL. Never put AI keys here.
const API_BASE = "https://dry-surf-677b.faizhamid0512.workers.dev";

const $ = id => document.getElementById(id);
let files = [], urls = [], ctrl, data, past = [], future = [], queue = Promise.resolve();
const say = m => $("status").textContent = m;
const fail = m => { say(m); note(m); };

// Shrinks photos so uploads are small; 2000px keeps receipt text readable
async function shrink(f){
  const bmp = await createImageBitmap(f);
  const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = bmp.width * scale; c.height = bmp.height * scale;
  const g = c.getContext("2d");
  g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
  g.drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise(r => c.toBlob(r, "image/jpeg", 0.8));
  return new File([blob], f.name, {type:"image/jpeg"});
}
function pick(e){
  const list = [...e.target.files]; e.target.value = "";
  add(list);
}
function add(list){
  queue = queue.then(async () => {
    for(const f of list){
      if(f.type === "application/pdf"){
        if(f.size > 3*1024*1024){ fail("PDF is larger than 3 MB."); continue; }
        files = [f]; changed();
      }else if(["image/jpeg","image/png","image/webp"].includes(f.type)){
        if(files[0]?.type === "application/pdf") files = [];
        if(files.length >= 4){ fail("You can scan up to 4 receipts at a time."); break; }
        files.push(await shrink(f)); changed();
      }else fail("Unsupported file. Choose JPG, PNG, WEBP or PDF.");
    }
  }).catch(() => fail("Could not open that photo. Try another one."));
}
function changed(){
  if(ctrl) ctrl.abort();
  ctrl = null; data = null; past = []; future = [];
  urls.forEach(u => URL.revokeObjectURL(u));
  urls = files.map(f => URL.createObjectURL(f));
  $("preview").replaceChildren(...files.map((f,i) => {
    const el = document.createElement(f.type === "application/pdf" ? "a" : "img");
    if(el.tagName === "A"){ el.href = urls[i]; el.target = "_blank"; el.textContent = "Open " + f.name; }
    else { el.src = urls[i]; el.alt = "Receipt " + (i+1); }
    return el;
  }));
  $("shots").replaceChildren(...files.map((f,i) => {
    const box = document.createElement("div");
    const x = document.createElement("button");
    x.textContent = "✕"; x.setAttribute("aria-label", "Remove " + (i+1));
    x.onclick = () => { files.splice(i,1); changed(); };
    if(f.type === "application/pdf") box.append("PDF");
    else { const im = document.createElement("img"); im.src = urls[i]; im.alt = "Scan " + (i+1); box.append(im); }
    box.append(x);
    return box;
  }));
  $("editor").hidden = true; $("empty").hidden = false;
  $("run").disabled = $("proceed").disabled = !files.length;
  const m = files.length ? (files[0].type === "application/pdf" ? "PDF selected." : files.length + " of 4 added.") + " Tap Proceed." : "";
  say(m || "No document selected."); note(m);
}
$("file").onchange = $("camera").onchange = pick;

$("run").onclick = async () => {
  if(!API_BASE) return say("OCR backend not connected. Set API_BASE in index.html. No data has been extracted.");
  if(data && !confirm("Extract again? Your edits will be replaced.")) return;
  const mine = ctrl = new AbortController();
  const timer = setTimeout(() => mine.abort(), 120000);
  $("run").disabled = true; say("Uploading and reading your document...");
  try{
    const parts = await Promise.all(files.map(f => new Promise((ok, no) => {
      const r = new FileReader();
      r.onload = () => ok({mime:f.type, data:r.result.split(",")[1]});
      r.onerror = no; r.readAsDataURL(f);
    })));
    const res = await fetch(API_BASE + "/api/process", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({doc_type:$("type").value, files:parts}), signal:mine.signal});
    const json = await res.json().catch(() => ({}));
    if(!res.ok) throw new Error(json.detail || "Server error " + res.status);
    if(mine !== ctrl) return;
    const item = (v, conf) => ({v:String(v ?? ""), low:v == null || conf < 0.8});
    const place = b => ({align:["center","right"].includes(b.align) ? b.align : "left"});
    const blocks = (json.blocks || []).map(b => {
      if(b.type === "fields") return {...place(b), columns:b.columns, type:"fields", fields:(b.fields || []).map(f => ({label:String(f.label ?? ""), ...item(f.value, f.confidence)}))};
      if(b.type === "table"){
        const rows = (b.rows || []).map(r => r.map(c => item(c.value, c.confidence)));
        const width = Math.max((b.headers || []).length, ...rows.map(r => r.length), 1);
        rows.forEach(r => { while(r.length < width) r.push({v:"", low:true}); });
        return {...place(b), type:"table", headers:Array.from({length:width}, (_,i) => String(b.headers?.[i] ?? "Column " + (i+1))), rows};
      }
      return {...place(b), type:b.type === "heading" ? "heading" : "text", ...item(b.text ?? "", b.confidence)};
    });
    if(!blocks.length) throw new Error("No readable content found. Update the Cloudflare code too.");
    data = {blocks};
    past = []; future = []; render();
    say("Done. Check highlighted values against the original.");
  }catch(err){
    if(mine === ctrl) say(err.name === "AbortError" ? "Timed out. Please try again." : "Could not extract: " + err.message);
  }finally{
    clearTimeout(timer);
    if(mine === ctrl) $("run").disabled = false;
  }
};

const save = () => { past.push(JSON.stringify(data)); if(past.length > 50) past.shift(); future = []; };
const el = (tag, cls) => Object.assign(document.createElement(tag), {className:cls || ""});

// An editable box bound to obj[key]
function field(obj, key, label, tag = "input"){
  const i = el(tag);
  i.value = obj[key]; i.dir = "auto"; i.setAttribute("aria-label", label);
  i.onchange = () => { save(); obj[key] = i.value; if(key === "v"){ obj.low = false; i.closest(".low")?.classList.remove("low"); } };
  return i;
}
function button(label, title, fn){
  const b = el("button");
  b.textContent = label; b.title = title; b.setAttribute("aria-label", title);
  b.onclick = () => { save(); fn(); render(); };
  return b;
}
const swap = (a,i,j) => { if(j >= 0 && j < a.length) [a[i],a[j]] = [a[j],a[i]]; };

function tableView(t){
  const wrap = el("div"), scroll = el("div","scroll"), table = el("table");
  const head = table.createTHead().insertRow();
  t.headers.forEach((h,c) => {
    const th = el("th");
    th.append(field(t.headers, c, "Column heading"),
      button("←", "Move column left", () => { swap(t.headers,c,c-1); t.rows.forEach(r => swap(r,c,c-1)); }),
      button("✕", "Delete column", () => { t.headers.splice(c,1); t.rows.forEach(r => r.splice(c,1)); }));
    head.append(th);
  });
  head.append(el("th"));
  const body = table.createTBody(), q = $("search").value.toLowerCase();
  t.rows.forEach((r,n) => {
    const tr = body.insertRow();
    tr.hidden = q && !r.some(c => c.v.toLowerCase().includes(q));
    r.forEach((c,k) => {
      const td = tr.insertCell(); td.className = c.low ? "low" : "";
      td.append(field(c, "v", t.headers[k] + " row " + (n+1)));
    });
    tr.insertCell().append(button("↑", "Move row up", () => swap(t.rows,n,n-1)), button("✕", "Delete row", () => t.rows.splice(n,1)));
  });
  table.dir = /[\u0600-\u06FF]/.test(JSON.stringify(t)) ? "rtl" : "ltr";
  scroll.append(table);
  wrap.append(scroll,
    button("Add row", "Add row", () => t.rows.push(t.headers.map(() => ({v:"",low:false})))),
    button("Add column", "Add column", () => { t.headers.push("New column"); t.rows.forEach(r => r.push({v:"",low:false})); }));
  return wrap;
}
function render(){
  $("editor").hidden = false; $("empty").hidden = true;
  $("form").replaceChildren(...data.blocks.map(b => {
    const box = el("div","block" + (b.type === "fields" && b.columns === 2 ? " two" : ""));
    if(b.type !== "table") box.style.textAlign = b.align;
    if(b.type === "table") box.append(tableView(b));
    else if(b.type === "fields"){
      b.fields.forEach((f,i) => {
        const row = el("div","field" + (f.low ? " low" : ""));
        row.append(field(f, "label", "Field name"), field(f, "v", f.label), button("✕", "Delete field", () => b.fields.splice(i,1)));
        box.append(row);
      });
      box.append(button("Add field", "Add field", () => b.fields.push({label:"", v:"", low:false})));
    }else{
      const i = field(b, "v", b.type, b.type === "heading" && !b.v.includes("\n") ? "input" : "textarea");
      if(b.type === "heading") i.className = "title";
      if(b.low) box.classList.add("low");
      box.append(i);
    }
    return box;
  }));
}
$("search").oninput = () => render();

// Turns one block into spreadsheet-style rows
const toRows = b => b.type === "table" ? [b.headers, ...b.rows.map(r => r.map(c => c.v))]
  : b.type === "fields" ? b.fields.map(f => [f.label, f.v])
  : b.v.split("\n").map(l => [l]);
const allRows = () => data.blocks.flatMap(b => [...toRows(b), []]);
const plain = () => allRows().map(r => r.join("\t")).join("\n");

function download(blob, name){
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const csvCell = v => {
  if(/^[=+\-@\t\r]/.test(v) && !/^-?[\d,.]+$/.test(v)) v = "'" + v; // blocks spreadsheet formula injection
  return '"' + v.replace(/"/g,'""') + '"';
};
// Converts plain and Indian-format numbers; keeps phone numbers, IDs and dates as text
const excelValue = v => /^-?(0|[1-9]\d{0,2}(,\d\d)*,\d{3}|[1-9]\d*)(\.\d+)?$/.test(v) && v.replace(/\D/g,"").length < 10 ? Number(v.replace(/,/g,"")) : v;

const actions = {
  undo(){ if(past.length){ future.push(JSON.stringify(data)); data = JSON.parse(past.pop()); render(); } },
  redo(){ if(future.length){ past.push(JSON.stringify(data)); data = JSON.parse(future.pop()); render(); } },
  async copy(){ try{ await navigator.clipboard.writeText(plain()); say("Copied."); }catch{ say("Copy failed."); } },
  txt(){ download(new Blob([plain()], {type:"text/plain;charset=utf-8"}), "scan2data.txt"); },
  csv(){
    download(new Blob(["\ufeff" + allRows().map(r => r.map(csvCell).join(",")).join("\r\n")], {type:"text/csv;charset=utf-8"}), "scan2data.csv");
  },
  xlsx(){
    const rows = data.blocks.flatMap(b => {
      let r = toRows(b);
      if(b.type === "table") r = r.map((row,i) => i ? row.map(excelValue) : row);
      return [...r, []];
    });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), "Document");
    XLSX.writeFile(wb, "scan2data.xlsx");
  },
  async word(){
    const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell} = docx;
    const children = data.blocks.flatMap(b => {
      if(b.type === "table") return [new Table({rows:toRows(b).map(r => new TableRow({children:r.map(v => new TableCell({children:[new Paragraph(v)]}))}))}), new Paragraph("")];
      if(b.type === "heading") return [new Paragraph({alignment:b.align, children:[new TextRun({text:b.v, bold:true, size:32})]})];
      return toRows(b).map(r => new Paragraph({text:r.join(": "), alignment:b.align}));
    });
    download(await Packer.toBlob(new Document({sections:[{children}]})), "scan2data.docx");
  },
  pdf(){
    $("print").replaceChildren(...data.blocks.map(b => {
      if(b.type === "table"){
        const t = el("table");
        t.dir = /[\u0600-\u06FF]/.test(JSON.stringify(b)) ? "rtl" : "ltr";
        toRows(b).forEach(r => { const tr = t.insertRow(); r.forEach(v => tr.insertCell().textContent = v); });
        return t;
      }
      const d = el(b.type === "heading" ? "h2" : "p");
      d.textContent = toRows(b).map(r => r.join(": ")).join("\n");
      d.style.textAlign = b.align;
      if(b.type === "fields" && b.columns === 2) d.style.columns = 2;
      return d;
    }));
    window.print();
  }
};
document.querySelectorAll("[data-act]").forEach(b => b.onclick = () => {
  document.activeElement.blur();
  Promise.resolve(actions[b.dataset.act]()).catch(e => say("Action failed: " + e.message));
});

let stream, starting = 0;
const note = m => { $("msg").textContent = m; $("msg").hidden = !m; };

function stopCamera(){
  starting++;
  stream?.getTracks().forEach(t => t.stop()); stream = null;
  $("torch").textContent = "Flash off"; $("torch").setAttribute("aria-pressed", false);
}
async function startCamera(){
  stopCamera();
  const id = starting, hd = $("hd").getAttribute("aria-pressed") === "true";
  $("cam").hidden = false;
  $("proceed").disabled = !files.length;
  note("Starting camera...");
  try{
    const s = await navigator.mediaDevices.getUserMedia({audio:false, video:{facingMode:"environment", width:{ideal:hd ? 3840 : 1920}, height:{ideal:hd ? 2160 : 1080}}});
    if(id !== starting) return s.getTracks().forEach(t => t.stop());
    stream = s; $("video").srcObject = s; note("");
  }catch{
    if(id === starting) note("Camera not available. Allow camera access, or tap Camera to use your phone's camera app.");
  }
}
$("shoot").onclick = () => {
  if(files.length >= 4 && files[0].type !== "application/pdf") return note("4 of 4 added. Tap Proceed.");
  const v = $("video");
  if(!stream || !v.videoWidth) return $("camera").click();
  const c = document.createElement("canvas");
  c.width = v.videoWidth; c.height = v.videoHeight;
  c.getContext("2d").drawImage(v, 0, 0);
  const id = starting;
  c.toBlob(b => { if(b && id === starting) add([new File([b], "scan.jpg", {type:"image/jpeg"})]); }, "image/jpeg", 0.92);
};
const closeCamera = () => { stopCamera(); $("cam").hidden = true; };
$("close").onclick = closeCamera;
$("open").onclick = startCamera;
$("proceed").onclick = () => { closeCamera(); $("run").click(); };
$("pdfs").onchange = $("gallery").onchange = pick;
$("hd").onclick = () => {
  const on = $("hd").getAttribute("aria-pressed") !== "true";
  $("hd").setAttribute("aria-pressed", on); $("hd").textContent = on ? "HD on" : "HD off";
  if(stream) startCamera();
};
$("torch").onclick = async () => {
  const t = stream?.getVideoTracks()[0];
  if(!t?.getCapabilities?.().torch) return note("Flash is not supported on this device or browser.");
  const on = $("torch").getAttribute("aria-pressed") !== "true";
  try{
    await t.applyConstraints({advanced:[{torch:on}]});
    $("torch").setAttribute("aria-pressed", on); $("torch").textContent = on ? "Flash on" : "Flash off";
  }catch{ note("Could not change the flash."); }
};
document.querySelectorAll(".tab").forEach(b => b.onclick = () => {
  document.querySelectorAll(".tab").forEach(x => x.classList.toggle("on", x === b));
  $("type").value = b.dataset.type;
});
document.addEventListener("visibilitychange", () => {
  if($("cam").hidden) return;
  document.hidden ? stopCamera() : startCamera();
});
startCamera();
</script>
</body>
</html>
