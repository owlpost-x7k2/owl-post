(function(){
var sky=document.getElementById('sky');
for(var i=0;i<70;i++){var s=document.createElement('span');s.className='star';s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.animationDelay=(Math.random()*3)+'s';var z=Math.random()<.2?3:2;s.style.width=s.style.height=z+'px';sky.appendChild(s);}
var seal=document.getElementById('seal');
seal.addEventListener('click',function(){
for(var i=0;i<22;i++){var p=document.createElement('span');p.className='spark';var a=Math.random()*6.283,d=70+Math.random()*90;p.style.setProperty('--dx',Math.cos(a)*d+'px');p.style.setProperty('--dy',Math.sin(a)*d+'px');seal.appendChild(p);}
setTimeout(function(){
document.getElementById('arrival').style.display='none';
document.getElementById('letter').classList.add('show');
window.scrollTo(0,0);
},650);
});
document.getElementById('lumos').addEventListener('click',function(){
document.getElementById('lw').style.display='none';
var r=document.getElementById('riddle'),sp=r.children;
for(var i=0;i<sp.length;i++){sp[i].style.transitionDelay=(i*0.55)+'s';}
r.classList.add('lit');
});
})();