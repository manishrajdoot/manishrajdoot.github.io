<script>
const canvas=document.querySelector('#world'),ctx=canvas.getContext('2d',{alpha:true});
let w,h,dpr,stars=[],scroll=0;
function resize(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:Math.min(130,w*.09)},()=>({x:Math.random()*w,y:Math.random()*h*.8,r:Math.random()*1.4+.2,p:Math.random()*6.28,s:Math.random()*1.5+.4}));}
function draw(t){scroll=window.scrollY||0;ctx.clearRect(0,0,w,h);const top=scroll*.08;for(const s of stars){let y=(s.y-top*.35)%(h*.82);if(y<0)y+=h*.82;ctx.globalAlpha=.18+.22*Math.sin(t*.001*s.s+s.p);ctx.fillStyle='#d8edf7';ctx.beginPath();ctx.arc(s.x,y,s.r,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=.06;ctx.strokeStyle='#77bdd0';ctx.lineWidth=1;for(let i=0;i<8;i++){let y=h*.45+i*38+Math.sin(t*.00035+i)*10-(scroll*.025%i*38);ctx.beginPath();ctx.moveTo(-40,y);for(let x=-40;x<w+80;x+=80)ctx.quadraticCurveTo(x+40,y+Math.sin(t*.0007+x*.01+i)*9,x+80,y);ctx.stroke();}ctx.globalAlpha=1;requestAnimationFrame(draw)}
addEventListener('resize',resize);resize();requestAnimationFrame(draw);
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});document.querySelectorAll('.section,.project').forEach(e=>io.observe(e));
const nav=document.querySelector('.nav');addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>40));
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const el=document.querySelector(a.getAttribute('href'));if(el){e.preventPreventDefault();el.scrollIntoView({behavior:'smooth'})}}));
</script>
