/* Prayag M – Portfolio · script.js */

(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  var body=document.body,work=$('#work'),grid=$('#grid'),items=$$('#grid li'),fs=$$('.f');
  var note=$('#toolnote'),tname=$('#toolname'),navWork=$('.nav nav a[href="#work"]');
  function animateGallery(){
    if(rm)return;
    var visible=items.filter(function(li){return !li.hidden});
    visible.forEach(function(li){li.classList.remove('gallery-enter')});
    void grid.offsetWidth;
    visible.forEach(function(li,i){li.style.setProperty('--entry-delay',Math.min(i,8)*35+'ms');li.classList.add('gallery-enter')});
  }
  function byCat(c){
    items.forEach(function(li){li.hidden=!(c==='All'||li.dataset.c===c)});
    fs.forEach(function(o){o.setAttribute('aria-pressed',o.dataset.f===c?'true':'false')});
    note.hidden=true;animateGallery();
  }
  fs.forEach(function(b){b.addEventListener('click',function(){byCat(b.dataset.f)})});
  $('#showall').addEventListener('click',function(){byCat('All')});
  $$('[data-tool]').forEach(function(a){a.addEventListener('click',function(e){
    e.preventDefault();var t=a.dataset.tool;
    items.forEach(function(li){li.hidden=(' '+(li.dataset.tools||'')+' ').indexOf(' '+t+' ')<0});
    fs.forEach(function(o){o.setAttribute('aria-pressed','false')});
    tname.textContent=t;note.hidden=false;animateGallery();
    go('#work');
  })});
  var d=$('#box'),im=$('img',d),cap=$('p',d),cur=null;
  function show(li){cur=li;var s=$('img',li);im.src=s.src;im.alt=s.alt;cap.textContent=s.alt}
  function step(n){
    var v=items.filter(function(li){return !li.hidden}),i=v.indexOf(cur);
    if(i<0||!v.length)return;show(v[(i+n+v.length)%v.length]);
  }
  $$('.tile').forEach(function(t){t.addEventListener('click',function(){show(t.parentNode);if(!d.open){if(d.showModal){d.showModal()}else{d.setAttribute('open','')}}})});
  $('.dx',d).addEventListener('click',function(){(d.close?d.close():d.removeAttribute('open'))});
  $('.dp',d).addEventListener('click',function(){step(-1)});
  $('.dn',d).addEventListener('click',function(){step(1)});
  d.addEventListener('click',function(e){if(e.target===d)(d.close?d.close():d.removeAttribute('open'))});
  d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
  function route(target){var H=typeof target==='string'?target:location.hash;
    var w=H==='#work',was=body.classList.contains('view-work');
    body.classList.toggle('view-work',w);
    if(was&&!w&&(!H||H==='#home'))window.scrollTo(0,0);
    if(navWork)navWork.classList.toggle('on',w);
    if(w){var wrap=$('#work .wrap');if(wrap){wrap.classList.remove('reveal');wrap.classList.add('in')}}
    document.title=w?'Work – Prayag M':'Prayag M – Graphic & Web Designer';
    var main=$('main');
    if(was!==w&&!rm&&main.animate)main.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:450,easing:'ease-out'});
    var id=H.slice(1),el=id&&document.getElementById(id);
    if(w&&el)el.scrollIntoView({block:'start',behavior:'auto'});
    else if(!el&&id==='home')window.scrollTo({top:0,behavior:'auto'});
    else if(el)el.scrollIntoView();
  }
  function go(h){try{if(location.hash!==h)location.hash=h}catch(err){}route(h)}
  addEventListener('hashchange',function(){route()});route();
  var navEl=$('.nav'),menuBtn=$('.menu');
  function closeMenu(){navEl.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')}
  menuBtn.addEventListener('click',function(){var o=navEl.classList.toggle('open');menuBtn.setAttribute('aria-expanded',o?'true':'false')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]');
    if(!a){if(!(e.target.closest&&e.target.closest('.nav')))closeMenu();return}
    if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
    var h=a.getAttribute('href');if(!h||h.length<2)return;
    e.preventDefault();closeMenu();
    if(h==='#home'&&!body.classList.contains('view-work')){
      window.scrollTo({top:0,behavior:'smooth'});
      try{if(location.hash!=='#home')history.replaceState(null,'','#home')}catch(err){}
    }else{if(h==='#work')byCat('All');go(h)}
  });
  $$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){
    var v=b.dataset.copy,lab=b.querySelector('span');
    function done(){lab.textContent='Copied';b.classList.add('ok');setTimeout(function(){lab.textContent='Copy';b.classList.remove('ok')},1800)}
    function fallback(){
      var t=document.createElement('textarea');t.value=v;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';
      document.body.appendChild(t);t.select();
      try{if(document.execCommand('copy'))done();else lab.textContent='Copy failed'}catch(err){lab.textContent='Copy failed'}
      document.body.removeChild(t);
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(done,fallback)}else{fallback()}
  })});
  var nav=$('.nav'),bar=document.createElement('div'),tick=false;
  bar.id='bar';body.appendChild(bar);
  function upd(){
    tick=false;var h=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';
    nav.classList.toggle('scrolled',scrollY>10);
  }
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
  if(rm)return;
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    $$('section .wrap').forEach(function(el){
      if(!el.closest('#work')&&el.getBoundingClientRect().top>innerHeight*0.9){el.classList.add('reveal');io.observe(el)}
    });
  }
  if(!fine)return;
  var raf=0;
  grid.addEventListener('pointermove',function(e){
    var t=e.target.closest('.tile');if(!t)return;
    cancelAnimationFrame(raf);
    raf=requestAnimationFrame(function(){
      var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      t.style.setProperty('--mx',(x*100)+'%');t.style.setProperty('--my',(y*100)+'%');
      t.style.setProperty('--ry',((x-.5)*8).toFixed(2)+'deg');t.style.setProperty('--rx',((.5-y)*6).toFixed(2)+'deg');
    });
  });
  grid.addEventListener('pointerout',function(e){
    var t=e.target.closest('.tile');
    if(t&&!t.contains(e.relatedTarget)){t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')}
  });
  $$('.btn').forEach(function(b){
    b.addEventListener('pointermove',function(e){
      var r=b.getBoundingClientRect();
      b.style.setProperty('--bx',((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px');
      b.style.setProperty('--by',((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px');
    });
    b.addEventListener('pointerleave',function(){b.style.setProperty('--bx','0px');b.style.setProperty('--by','0px')});
  });
})();
