/* Décor de fêtes 2026 : neige, guirlande et message. S'arrête tout seul après le 6 janvier 2027.
   Pour le retirer : enlever la ligne « noel.js » dans index.html. */
(function(){
  var j=new Date(),fin=new Date(2027,0,7);
  if(j<new Date(2026,11,1)||j>=fin)return;
  var message=j<new Date(2026,11,26)?['Joyeux Noël','Reines et Rois']:j<new Date(2027,0,1)?['Belles fêtes de fin d\'année','Reines et Rois']:['Bonne et heureuse année 2027','Reines et Rois'];
  var calme=matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ── Guirlande ── */
  var L=220,H=62,C=['#E8C97A','#FFF3D0'];
  function y(x){return 7+24*Math.sin(Math.PI*x/L);}
  function svg(c){return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+L+'" height="'+H+'">'+c+'</svg>')+'")';}
  function boule(x,h,r,a,b){return '<path d="M'+x+' '+(h-r-7)+'V'+(h-r)+'" stroke="#C9A55A"/><circle cx="'+x+'" cy="'+h+'" r="'+r+'" fill="'+a+'"/><circle cx="'+(x-r*.3)+'" cy="'+(h-r*.35)+'" r="'+r*.28+'" fill="'+b+'" opacity=".75"/><rect x="'+(x-1.8)+'" y="'+(h-r-2)+'" width="3.6" height="2.6" fill="#E8C97A"/>';}
  var n=0;function al(){n=(n*9301+49297)%233280;return n/233280;}
  var br='',verts=['#1F4A33','#2C6244','#173826','#3B7552'],x;
  for(x=-8;x<=L+8;x+=1.6){var k=(x+L)%L,b=y(k),s=al()<.5?-1:1,g=5+al()*6;br+='<path d="M'+x.toFixed(1)+' '+b.toFixed(1)+'l'+(g*.75).toFixed(1)+' '+(s*g*.75).toFixed(1)+'" stroke="'+verts[Math.floor(al()*4)]+'" stroke-width="1.3" stroke-linecap="round"/>';}
  br+=boule(L/2,y(L/2)+15,7,'#7A2536','#F2C4CC')+boule(L/4,y(L/4)+13,5,'#D28F2E','#FFF3D0')+boule(L*3/4,y(L*3/4)+13,5,'#D28F2E','#FFF3D0');
  [0,L].forEach(function(p){br+=boule(p,y(0)+15,5.5,'#7A2536','#F2C4CC');});
  function lumieres(d){var o='';for(var i=d;i<8;i+=2){var X=L*(i+.5)/8,Y=y(X)+(i%4<2?2:-2);o+='<circle cx="'+X+'" cy="'+Y+'" r="7" fill="'+C[0]+'" opacity=".22"/><circle cx="'+X+'" cy="'+Y+'" r="2.4" fill="'+C[1]+'"/>';}return o;}

  var css=document.createElement('style');
  css.textContent='.noel-guirlande{position:absolute;top:100%;left:0;right:0;height:'+H+'px;pointer-events:none;overflow:hidden;transition:opacity .4s}.noel-guirlande.cachee{opacity:0}'
  +'.noel-guirlande i{position:absolute;inset:0;background-repeat:repeat-x;background-position:50% 0}'
  +'.noel-guirlande i+i{animation:noel-lueur 3.2s ease-in-out infinite alternate}.noel-guirlande i+i+i{animation-delay:-3.2s}.noel-guirlande.cachee i{animation:none}'
  +'@keyframes noel-lueur{from{opacity:.25}to{opacity:1}}'
  +'.noel-neige{position:fixed;inset:0;width:100%;height:100%;z-index:90;pointer-events:none}'
  +'.quiz-invite::before{display:none!important}.noel-message{font-family:"Cormorant Garamond",serif;font-style:italic;font-weight:400;line-height:1.2;color:var(--or-clair);font-size:clamp(1.9rem,4.4vw,3rem);margin:1.4rem 0 2.2rem}.noel-message span{display:block;font-family:"Jost",sans-serif;font-style:normal;font-size:.72rem;letter-spacing:.4em;text-transform:uppercase;color:var(--texte);margin-top:.7rem}'
  +'.noel-bouton{position:fixed;left:16px;bottom:24px;z-index:91;width:44px;height:44px;border-radius:50%;border:1px solid rgba(201,165,90,.55);background:rgba(8,6,4,.85);color:var(--or-clair);cursor:pointer;display:flex;align-items:center;justify-content:center}.noel-bouton[aria-pressed=false]{opacity:.55}.noel-bouton:focus-visible{outline:2px solid var(--or-clair);outline-offset:3px}'
  +'@media(prefers-reduced-motion:reduce){.noel-guirlande i+i{animation:none}}';
  document.head.appendChild(css);

  var nav=document.querySelector('nav'),g=document.createElement('div');
  g.className='noel-guirlande';g.setAttribute('aria-hidden','true');
  [br,lumieres(0),lumieres(1)].forEach(function(c){var i=document.createElement('i');i.style.backgroundImage=svg(c);g.appendChild(i);});
  if(nav){nav.appendChild(g);var vu=function(){g.classList.toggle('cachee',scrollY>60);};addEventListener('scroll',vu,{passive:true});vu();}

  var q=document.querySelector('.quiz-invite');
  if(q){var m=document.createElement('p');m.className='noel-message';m.textContent=message[0];var r=document.createElement('span');r.textContent=message[1];m.appendChild(r);q.insertBefore(m,q.firstChild);}

  /* ── Neige ── (absente si le visiteur a demandé moins d'animations) */
  if(calme)return;
  var cv=document.createElement('canvas');cv.className='noel-neige';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
  var c=cv.getContext('2d'),W,Ht,D,F=[],t0=0,image=0,active=true;
  try{active=localStorage.getItem('sr-neige')!=='non';}catch(e){}
  function cristal(coul){var s=document.createElement('canvas');s.width=s.height=48;var k=s.getContext('2d');k.translate(24,24);k.strokeStyle=coul;k.lineWidth=2.4;k.lineCap='round';for(var i=0;i<6;i++){k.rotate(Math.PI/3);k.beginPath();k.moveTo(0,0);k.lineTo(0,-20);k.moveTo(0,-9);k.lineTo(-5,-14);k.moveTo(0,-9);k.lineTo(5,-14);k.stroke();}return s;}
  var blanc=cristal('#fff'),or=cristal('#E8C97A');
  function flocon(){var p=Math.random();return{x:Math.random()*W,y:Math.random()*Ht,p:p,r:.9+p*2,v:16+p*34,a:.3+p*.45,o:Math.random()*6.3,b:8+Math.random()*16,k:Math.random()<.2?(Math.random()<.35?or:blanc):null,s:(Math.random()-.5)*.8};}
  function taille(){var w=innerWidth,h=innerHeight;if(w===W&&Math.abs(h-Ht)<120)return;W=w;Ht=h;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=Ht*D;F=[];for(var i=0,n=W<769?38:Math.min(110,Math.round(W/14));i<n;i++)F.push(flocon());}
  function dessine(t){
    image=0;if(!tourne())return;
    var d=Math.min((t-t0)/1000,.05);t0=t;c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,Ht);
    F.forEach(function(f){f.y+=f.v*d;f.o+=d*.7;if(f.y>Ht+12){f.y=-12;f.x=Math.random()*W;}
      var X=f.x+Math.sin(f.o)*f.b;c.globalAlpha=f.a;
      if(f.k){var z=12+f.p*9;c.save();c.translate(X,f.y);c.rotate(f.o*f.s);c.drawImage(f.k,-z/2,-z/2,z,z);c.restore();}
      else{c.fillStyle='#fff';c.beginPath();c.arc(X,f.y,f.r,0,6.3);c.fill();}});
    image=requestAnimationFrame(dessine);}
  var porte=document.getElementById('age-gate');
  function tourne(){return active&&!document.hidden&&!(porte&&!porte.classList.contains('closed'));}
  function relance(){if(!image&&tourne()){t0=performance.now();image=requestAnimationFrame(dessine);}}
  taille();addEventListener('resize',taille);document.addEventListener('visibilitychange',relance);
  if(porte)new MutationObserver(relance).observe(porte,{attributes:true,attributeFilter:['class']});

  var bt=document.createElement('button');bt.type='button';bt.className='noel-bouton';
  bt.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9 3.5l3 3 3-3M9 20.5l3-3 3 3"/></svg>';
  bt.setAttribute('aria-label','Neige');bt.title='Arrêter ou relancer la neige';
  function etat(){bt.setAttribute('aria-pressed',active);cv.style.display=active?'':'none';relance();}
  bt.onclick=function(){active=!active;try{localStorage.setItem('sr-neige',active?'oui':'non');}catch(e){}etat();};
  document.body.appendChild(bt);etat();
  function haut(){bt.style.display=scrollY<innerHeight*.5?'':'none';}
  addEventListener('scroll',haut,{passive:true});haut();
})();
