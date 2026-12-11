(function(){
  var dd=document.querySelector('.dd'),btn=document.querySelector('.dd-btn');
  if(dd&&btn){
    btn.addEventListener('click',function(e){e.stopPropagation();var o=dd.classList.toggle('open');btn.setAttribute('aria-expanded',o);});
    document.addEventListener('click',function(e){if(!dd.contains(e.target)){dd.classList.remove('open');btn.setAttribute('aria-expanded','false');}});
  }
  var mb=document.querySelector('.menu-btn'),mn=document.getElementById('mnav');
  if(mb&&mn){
    mb.addEventListener('click',function(){var o=mn.hidden;mn.hidden=!o;mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.classList.toggle('menu-open',o);});
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(dd){dd.classList.remove('open');btn.setAttribute('aria-expanded','false');}if(mn&&!mn.hidden){mn.hidden=true;mb.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open');mb.focus();}}});
})();
