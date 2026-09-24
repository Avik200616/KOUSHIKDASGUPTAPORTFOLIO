/* ── PRELOADER ── */
(function(){
  const bar=document.getElementById('pre-bar');
  const pct=document.getElementById('pre-pct');
  const pre=document.getElementById('preloader');
  let p=0;
  const iv=setInterval(()=>{
    p+=Math.random()*12;
    if(p>100)p=100;
    bar.style.width=p+'%';
    pct.textContent=Math.floor(p)+'%';
    if(p>=100){clearInterval(iv);setTimeout(()=>{pre.classList.add('done');},400);}
  },60);
})();

/* ── CURSOR ── */
const cursor=document.getElementById('cursor');
const trail=document.getElementById('cursor-trail');
let mx=0,my=0,tx=0,ty=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  cursor.style.left=mx+'px';cursor.style.top=my+'px';
});
(function animTrail(){
  tx+=(mx-tx)*0.12;ty+=(my-ty)*0.12;
  trail.style.left=tx+'px';trail.style.top=ty+'px';
  requestAnimationFrame(animTrail);
})();
document.addEventListener('mouseleave',()=>{cursor.style.opacity=0;trail.style.opacity=0;});
document.addEventListener('mouseenter',()=>{cursor.style.opacity=1;trail.style.opacity=1;});

/* ── PARTICLES CANVAS ── */
(function(){
  const canvas=document.getElementById('particles');
  const ctx=canvas.getContext('2d');
  let W,H,particles=[];
  function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;}
  resize();window.addEventListener('resize',resize);
  function mkParticle(){
    return{x:Math.random()*W,y:H+10,vx:(Math.random()-0.5)*0.4,vy:-Math.random()*0.6-0.3,
      size:Math.random()*2+0.5,alpha:0,maxAlpha:Math.random()*0.25+0.05,
      life:0,maxLife:Math.random()*300+200,
      color:Math.random()<0.6?`179,0,27`:`200,200,200`};
  }
  for(let i=0;i<60;i++){const p=mkParticle();p.y=Math.random()*H;p.life=Math.floor(Math.random()*p.maxLife);particles.push(p);}
  function draw(){
    ctx.clearRect(0,0,W,H);
    for(let i=particles.length-1;i>=0;i--){
      const p=particles[i];p.life++;p.x+=p.vx;p.y+=p.vy;
      const t=p.life/p.maxLife;
      p.alpha=t<0.1?t/0.1*p.maxAlpha:t>0.8?(1-t)/0.2*p.maxAlpha:p.maxAlpha;
      ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
      ctx.fillStyle=`rgba(${p.color},${p.alpha})`;ctx.fill();
      if(p.life>=p.maxLife)particles[i]=mkParticle();
    }
    if(particles.length<80)particles.push(mkParticle());
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── NAV SCROLL ── */
const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled',window.scrollY>50);
});

/* ── REVEAL ON SCROLL ── */
const revealObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});
},{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>revealObs.observe(el));

/* ── COUNTER ANIMATION ── */
function animateCounters(){
  document.querySelectorAll('.counter').forEach(el=>{
    const target=+el.dataset.target;
    const suffix=el.querySelector('.counter-suffix')?el.querySelector('.counter-suffix').outerHTML:'';
    let current=0;
    const step=target/60;
    const iv=setInterval(()=>{
      current=Math.min(current+step,target);
      el.innerHTML=Math.floor(current)+suffix;
      if(current>=target)clearInterval(iv);
    },25);
  });
}
const counterObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){animateCounters();counterObs.disconnect();}});
},{threshold:0.3});
const resultsSection=document.getElementById('results');
if(resultsSection)counterObs.observe(resultsSection);

/* ── PARALLAX HERO ── */
window.addEventListener('scroll',()=>{
  const sy=window.scrollY;
  const heroTitle=document.querySelector('.hero-title');
  const heroSub=document.querySelector('.hero-subtitle');
  if(heroTitle){heroTitle.style.transform=`translateY(${sy*0.25}px)`;}
  if(heroSub){heroSub.style.transform=`translateY(${sy*0.15}px)`;}
  const haze=document.querySelector('.hero-haze');
  if(haze){haze.style.transform=`translateY(${sy*0.4}px)`;}
});

/* ── TABS ── */
function switchTab(id,btn){
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
}

/* ── MOBILE NAV ── */
function toggleMobileNav(){
  document.getElementById('mobile-nav').classList.toggle('open');
  document.body.style.overflow=document.getElementById('mobile-nav').classList.contains('open')?'hidden':'';
}
function closeMobileNav(){
  document.getElementById('mobile-nav').classList.remove('open');
  document.body.style.overflow='';
}

/* ── CASE MODAL ── */
const caseData=[
  {tag:'CASE — 001',title:'D2C Brand Launch Campaign',
   metrics:'<div class="metric"><div class="metric-num">3.2x</div><div class="metric-label">ROAS</div></div><div class="metric"><div class="metric-num">180%</div><div class="metric-label">CTR Lift</div></div><div class="metric"><div class="metric-num">40%</div><div class="metric-label">CAC Reduction</div></div>',
   body:`<strong>Client Brief:</strong> A new D2C skincare brand needed a launch campaign that could compete against established players with a fraction of the budget.<br><br><strong>Strategy:</strong> We built a modular creative system with 24 video ad variants targeting different audience segments. Each variant featured a unique hook but shared a consistent brand narrative.<br><br><strong>Execution:</strong> 6 hero videos in 4 formats each (16:9, 9:16, 4:5, 1:1), 12 static assets, and 6 carousel sequences — all produced within 3 weeks.<br><br><strong>Results:</strong> In the first 30 days, the campaign generated 3.2x ROAS with a 180% improvement in click-through rate vs. industry benchmark, and cut customer acquisition cost by 40%.`},
  {tag:'CASE — 002',title:'Podcast Brand Transformation',
   metrics:'<div class="metric"><div class="metric-num">5x</div><div class="metric-label">View Growth</div></div><div class="metric"><div class="metric-num">250K</div><div class="metric-label">Monthly Views</div></div><div class="metric"><div class="metric-num">68%</div><div class="metric-label">Watch Time ↑</div></div>',
   body:`<strong>Client Brief:</strong> A business podcast was struggling to grow on YouTube despite strong audio performance. Visuals were flat talking heads with no brand presence.<br><br><strong>Strategy:</strong> Complete visual rebrand — intro sequence, lower thirds, chapter graphics, thumbnail design system, and show motion language.<br><br><strong>Execution:</strong> Delivered a full After Effects template kit, color grading LUT package, branded thumbnail templates, and a 5-episode visual rebrand pilot.<br><br><strong>Results:</strong> Average views grew 5x within 60 days. Watch time improved by 68% and the show began trending in its niche category.`},
  {tag:'CASE — 003',title:'Meta Ads Funnel Creative System',
   metrics:'<div class="metric"><div class="metric-num">4.8x</div><div class="metric-label">ROAS</div></div><div class="metric"><div class="metric-num">62%</div><div class="metric-label">Conversion ↑</div></div><div class="metric"><div class="metric-num">50+</div><div class="metric-label">Monthly Variants</div></div>',
   body:`<strong>Client Brief:</strong> A SaaS company was burning budget on stale creatives. They needed a scalable system to produce fresh ad variants without inflated production timelines.<br><br><strong>Strategy:</strong> Built a modular production system using templatised AE compositions and Photoshop smart objects — allowing rapid variant creation with minimal marginal effort.<br><br><strong>Execution:</strong> Created a master brand template, TOFU/MOFU/BOFU specific creative frameworks, and a monthly retainer workflow producing 50+ variants.<br><br><strong>Results:</strong> ROAS improved to 4.8x, conversion rate lifted 62%, and creative production time dropped by 70% compared to previous agency.`}
];

function openCaseModal(i){
  const d=caseData[i];
  document.getElementById('modal-tag').textContent=d.tag;
  document.getElementById('modal-title').textContent=d.title;
  document.getElementById('modal-metrics').innerHTML=d.metrics;
  document.getElementById('modal-body').innerHTML=d.body;
  document.getElementById('case-modal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeCaseModal(){
  document.getElementById('case-modal').classList.remove('open');
  document.body.style.overflow='';
}
document.getElementById('case-modal').addEventListener('click',function(e){
  if(e.target===this)closeCaseModal();
});

/* ── FORM ── */
function handleFormSubmit(){
  alert('Thanks for reaching out! I\'ll get back to you within 24 hours.');
}

/* ── MAGNETIC BUTTONS ── */
document.querySelectorAll('.btn-primary,.btn-outline,.nav-cta').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{
    const r=btn.getBoundingClientRect();
    const x=(e.clientX-r.left-r.width/2)*0.25;
    const y=(e.clientY-r.top-r.height/2)*0.25;
    btn.style.transform=`translate(${x}px,${y}px)`;
  });
  btn.addEventListener('mouseleave',()=>{btn.style.transform='';});
});

/* ── TILT EFFECT ON CARDS ── */
document.querySelectorAll('.video-card,.case-card,.result-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-0.5;
    const y=(e.clientY-r.top)/r.height-0.5;
    card.style.transform=`translateY(-4px) perspective(600px) rotateX(${-y*6}deg) rotateY(${x*6}deg)`;
  });
  card.addEventListener('mouseleave',()=>{card.style.transform='';});
});

/* ── KEYBOARD ESC to close modal ── */
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeCaseModal();closeMobileNav();}
});