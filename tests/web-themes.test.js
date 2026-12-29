import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const code = readFileSync(new URL("../js/web-themes.js", import.meta.url), "utf8");
const get = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
function fixture(preference, { blocked=false, loading=true }={}) {
  const events={}, windowEvents={}, selectEvents={}, attrs=new Map(), label={hidden:true};
  let stored=preference;
  const select={value:"originale",closest:()=>label,addEventListener:(type,fn)=>selectEvents[type]=fn};
  const document={
    documentElement:{setAttribute:(k,v)=>attrs.set(k,v),removeAttribute:k=>attrs.delete(k)},
    readyState:loading?"loading":"complete",
    addEventListener:(name,fn)=>events[name]=fn,
    getElementById:id=>id==="cdm-theme"?select:null
  };
  const localStorage={getItem:()=>{if(blocked) throw Error("blocked"); return stored;},setItem:(k,v)=>{if(blocked) throw Error("blocked");stored=v;}};
  vm.runInNewContext(code,{document,localStorage,window:{addEventListener:(type,fn)=>windowEvents[type]=fn}});
  return {attrs,label,select,start:()=>events.DOMContentLoaded?.(),change:value=>{select.value=value;selectEvents.change();},stored:()=>stored,storage:event=>windowEvents.storage(event)};
}
test("default, invalid preference and no style changes until chosen",()=>{
  for(const initial of [null,"unknown","originale"]){
    const f=fixture(initial);assert.equal(f.attrs.has("data-cdm-theme"),false);assert.equal(f.label.hidden,true);
    f.start(); assert.equal(f.select.value,"originale");assert.equal(f.label.hidden,false);
  }
});
test("stored preference applies before DOM and selection persists",()=>{
  const f=fixture("speculative"); assert.equal(f.attrs.get("data-cdm-theme"),"speculative");
  f.start();assert.equal(f.select.value,"speculative");
  for(const theme of ["ibrido","speculative","originale"]){
    f.change(theme);assert.equal(f.stored(),theme);
    assert.equal(f.attrs.get("data-cdm-theme"),theme==="originale"?undefined:theme);
  }
});
test("storage unavailable and cross-tab change",()=>{
  const f=fixture("speculative",{blocked:true,loading:false});
  assert.equal(f.select.value,"originale");f.change("ibrido");
  assert.equal(f.attrs.get("data-cdm-theme"),"ibrido");
  f.storage({key:"unrelated",newValue:"speculative"});assert.equal(f.select.value,"ibrido");
  f.storage({key:"cdm.web.theme.v1",newValue:"speculative"});assert.equal(f.select.value,"speculative");
  f.storage({key:null,newValue:null});assert.equal(f.select.value,"originale");
});
test("three portal pages load the same preference and accessible control",()=>{
  for(const file of ["index.html","documenti.html","progetti.html"]){
    const html=get(file);
    assert.match(html,/href="css\/web-themes\.css\?v=1"/);
    assert.match(html,/src="js\/web-themes\.js\?v=1"/);
    assert.match(html,/<label class="cdm-theme-control" hidden>/);
    assert.match(html,/<select id="cdm-theme" aria-label="Tema grafico">/);
    for(const v of ["originale","ibrido","speculative"])assert.ok(html.includes('value="'+v+'"'));
  }
  assert.match(get("css/web-themes.css"),/html\[data-cdm-theme="ibrido"\]/);
  assert.match(get("css/web-themes.css"),/html\[data-cdm-theme="speculative"\]/);
  assert.ok(get("index.html").includes('src="app.js?v=grammatiche-gioielli-01"'));
});
