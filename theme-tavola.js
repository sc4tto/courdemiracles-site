(function(){
  "use strict";
  const key="cdm.theme.v1", root=document.documentElement;
  let active=false;
  try { active=localStorage.getItem(key)==="tavola"; } catch (_) {}
  function render(button){
    if(active)root.dataset.cdmTheme="tavola";
    else delete root.dataset.cdmTheme;
    if(button){
      button.setAttribute("aria-pressed",String(active));
      button.textContent=active?"Atelier":"Tavola";
      button.setAttribute("aria-label",active?"Torna al tema Atelier":"Attiva il tema Tavola");
    }
  }
  render(null);
  document.addEventListener("DOMContentLoaded",function(){
    const button=document.getElementById("cdm-theme-switch");
    if(!button)return;
    render(button);
    button.hidden=false;
    button.addEventListener("click",function(){
      active=!active;
      try { localStorage.setItem(key,active?"tavola":"atelier"); } catch (_) {}
      render(button);
    });
  });
})();
