/* ── PORTFOLIO CONFIG (Edit here anytime) ── */
const PORTFOLIO_CONFIG = {
  /* Koushik's email receiving form briefs & discovery call bookings via FormSubmit (zero API key needed) */
  RECIPIENT_EMAIL: 'koushiktbp007@gmail.com',

  /* Optional: Paste Koushik's Calendly 30-min URL here once created (e.g. 'https://calendly.com/koushikdasgupta/30min').
     When empty, clicking "Book Now" opens the built-in dark Discovery Call Scheduler modal automatically. */
  CALENDLY_URL: 'https://calendly.com/koushiktbp007/30min'
};

/* ── PRELOADER ── */
(function(){
  const bar=document.getElementById('pre-bar');
  const pct=document.getElementById('pre-pct');
  const pre=document.getElementById('preloader');
  let p=0;
  const iv=setInterval(()=>{
    p+=Math.random()*14+4;
    if(p>100)p=100;
    bar.style.width=p+'%';
    pct.textContent=Math.floor(p)+'%';
    if(p>=100){clearInterval(iv);setTimeout(()=>{pre.classList.add('done');},300);}
  },50);
})();

/* ── CUSTOM CURSOR (Desktop Pointer Only) ── */
const hasFinePointer=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const cursor=document.getElementById('cursor');
const trail=document.getElementById('cursor-trail');
if(hasFinePointer&&cursor&&trail){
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
}

/* ── PARTICLES CANVAS ── */
(function(){
  const canvas=document.getElementById('particles');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  let W,H,particles=[];
  function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;}
  resize();window.addEventListener('resize',resize);
  function mkParticle(){
    return{x:Math.random()*W,y:H+10,vx:(Math.random()-0.5)*0.4,vy:-Math.random()*0.6-0.3,
      size:Math.random()*2+0.5,alpha:0,maxAlpha:Math.random()*0.25+0.05,
      life:0,maxLife:Math.random()*300+200,
      color:Math.random()<0.6?'179,0,27':'200,200,200'};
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
  if(nav)nav.classList.toggle('scrolled',window.scrollY>50);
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
  const haze=document.querySelector('.hero-haze');
  if(heroTitle)heroTitle.style.transform=`translateY(${sy*0.25}px)`;
  if(heroSub)heroSub.style.transform=`translateY(${sy*0.15}px)`;
  if(haze)haze.style.transform=`translateY(${sy*0.4}px)`;
});

/* ── TABS ── */
function switchTab(id,btn){
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  const target=document.getElementById(id);
  if(target)target.classList.add('active');
  if(btn)btn.classList.add('active');
  if(id!=='short-form'){
    document.querySelectorAll('.reel-card video').forEach(v=>v.pause());
  }
}

/* ── SMART REEL PREVIEW PLAYBACK ── */
document.querySelectorAll('.reel-card').forEach(card=>{
  const video=card.querySelector('video');
  if(!video)return;
  if(hasFinePointer){
    card.addEventListener('mouseenter',()=>{
      video.play().catch(()=>{});
    });
    card.addEventListener('mouseleave',()=>{
      video.pause();
    });
  }
});

/* ── VIDEO LIGHTBOX MODAL (Local MP4 & YouTube) ── */
function openVideoModal(src,title,meta,isVertical){
  const overlay=document.getElementById('video-modal');
  const box=document.getElementById('video-modal-box');
  const videoEl=document.getElementById('modal-video-el');
  const ytWrap=document.getElementById('yt-embed-wrap');
  const ytIframe=document.getElementById('modal-yt-iframe');
  const placeholder=document.getElementById('video-placeholder-msg');

  document.getElementById('video-modal-title').textContent=title||'Project Preview';
  document.getElementById('video-modal-meta').textContent=meta||'PORTFOLIO';
  box.classList.toggle('is-vertical',Boolean(isVertical));

  ytIframe.src='';
  ytWrap.style.display='none';

  if(src){
    videoEl.style.display='block';
    placeholder.style.display='none';
    videoEl.src=src;
    videoEl.muted=false;
    videoEl.currentTime=0;
    videoEl.play().catch(()=>{});
  } else {
    videoEl.pause();
    videoEl.removeAttribute('src');
    videoEl.style.display='none';
    placeholder.style.display='block';
  }

  overlay.classList.add('open');
  document.body.style.overflow='hidden';
}

function openYouTubeModal(videoId,title,meta,startSec){
  const overlay=document.getElementById('video-modal');
  const box=document.getElementById('video-modal-box');
  const videoEl=document.getElementById('modal-video-el');
  const ytWrap=document.getElementById('yt-embed-wrap');
  const ytIframe=document.getElementById('modal-yt-iframe');
  const placeholder=document.getElementById('video-placeholder-msg');

  document.getElementById('video-modal-title').textContent=title||'YouTube Showcase';
  document.getElementById('video-modal-meta').textContent=meta||'YOUTUBE';
  box.classList.remove('is-vertical');

  videoEl.pause();
  videoEl.removeAttribute('src');
  videoEl.style.display='none';
  placeholder.style.display='none';

  const startParam=startSec?`&start=${startSec}`:'';
  ytIframe.src=`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0${startParam}`;
  ytWrap.style.display='block';

  overlay.classList.add('open');
  document.body.style.overflow='hidden';
}

function closeVideoModal(){
  const overlay=document.getElementById('video-modal');
  const videoEl=document.getElementById('modal-video-el');
  const ytWrap=document.getElementById('yt-embed-wrap');
  const ytIframe=document.getElementById('modal-yt-iframe');

  videoEl.pause();
  videoEl.removeAttribute('src');
  videoEl.load();
  ytIframe.src='';
  ytWrap.style.display='none';

  overlay.classList.remove('open');
  document.body.style.overflow='';
}

const videoModalEl=document.getElementById('video-modal');
if(videoModalEl){
  videoModalEl.addEventListener('click',function(e){
    if(e.target===this)closeVideoModal();
  });
}

/* ── DISCOVERY CALL (Calendly Popup OR Built-in Scheduler Modal) ── */
function openDiscoveryCall(){
  const url=(PORTFOLIO_CONFIG.CALENDLY_URL||'').trim();
  if(url && window.Calendly){
    window.Calendly.initPopupWidget({url});
    return;
  }
  if(url){
    window.open(url,'_blank','noopener,noreferrer');
    return;
  }
  const dateInput=document.getElementById('book-date');
  if(dateInput){
    const today=new Date().toISOString().split('T')[0];
    dateInput.min=today;
    if(!dateInput.value)dateInput.value=today;
  }
  document.getElementById('book-status').textContent='';
  document.getElementById('booking-modal').classList.add('open');
  document.body.style.overflow='hidden';
}

function closeBookingModal(){
  const m=document.getElementById('booking-modal');
  if(m)m.classList.remove('open');
  document.body.style.overflow='';
}

const bookingModalEl=document.getElementById('booking-modal');
if(bookingModalEl){
  bookingModalEl.addEventListener('click',function(e){
    if(e.target===this)closeBookingModal();
  });
}

async function handleBookingSubmit(e){
  if(e)e.preventDefault();
  const date=document.getElementById('book-date').value;
  const time=document.getElementById('book-time').value;
  const name=document.getElementById('book-name').value.trim();
  const email=document.getElementById('book-email').value.trim();
  const note=document.getElementById('book-note').value.trim();
  const btn=document.getElementById('book-submit-btn');
  const status=document.getElementById('book-status');

  if(!date||!time||!name||!email||!note){
    status.className='form-status error';
    status.textContent='Please complete all fields to book your slot.';
    return;
  }

  btn.disabled=true;
  btn.textContent='Scheduling...';
  status.className='form-status';
  status.textContent='';

  try{
    const res=await fetch(`https://formsubmit.co/ajax/${PORTFOLIO_CONFIG.RECIPIENT_EMAIL}`,{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify({
        _subject:`Discovery Call Request — ${name} (${date})`,
        _template:'table',
        _captcha:'false',
        Type:'30-Min Discovery Call',
        Name:name,
        Email:email,
        Date:date,
        TimeSlot:time,
        Topic:note
      })
    });
    if(!res.ok)throw new Error('Request failed');
    status.className='form-status';
    status.textContent=`Request received for ${date} (${time}). Koushik will send your Google Meet invite shortly.`;
    document.getElementById('booking-form').reset();
  }catch(err){
    status.className='form-status error';
    status.textContent='Could not send right now — please email koushiktbp007@gmail.com directly.';
  }finally{
    btn.disabled=false;
    btn.textContent='Confirm Discovery Call →';
  }
}

/* ── MOBILE NAV ── */
function toggleMobileNav(){
  const m=document.getElementById('mobile-nav');
  m.classList.toggle('open');
  document.body.style.overflow=m.classList.contains('open')?'hidden':'';
}
function closeMobileNav(){
  document.getElementById('mobile-nav').classList.remove('open');
  document.body.style.overflow='';
}

/* ── CASE & BLOG MODAL ── */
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

const blogData=[
  {tag:'01 — EDITING • 5 MIN READ',title:'The 3-Second Rule: Why Your Ads Fail in the First Frame',
   body:`<strong>1. Pattern Interrupt Before Branding:</strong> Never open a Meta ad with a 3-second logo reveal. Start mid-motion or with a sharp visual contrast that breaks the viewer's scrolling rhythm.<br><br><strong>2. Pair Visual Motion With Captions:</strong> Over half of mobile feeds autoplay muted. Kinetic captions synced to the first 5 words lock attention even without sound.<br><br><strong>3. Test 3 Hooks Per Edit:</strong> Instead of filming 3 completely different ads, keep the body and CTA identical and swap only the opening 3 seconds to isolate what actually lowers CPA.`},
  {tag:'02 — MOTION • 7 MIN READ',title:'Motion Design Workflows That Save 10 Hours Per Week',
   body:`<strong>1. Master MOGRT Systems:</strong> Convert recurring lower thirds, kinetic titles, and CTA end-cards in After Effects into Premiere Pro Motion Graphics Templates so revisions take seconds.<br><br><strong>2. Pre-Built Sound FX &amp; LUT Bins:</strong> Keep a dedicated project template with whooshes, risers, bass hits, and camera-matched LUTs already organized before importing client footage.<br><br><strong>3. Batch Export Aspect Ratios:</strong> Design safe-zone guides for 9:16, 4:5, and 16:9 upfront so one approved timeline exports cleanly for Reels, Feed, and YouTube.`},
  {tag:'03 — STRATEGY • 10 MIN READ',title:'Behind the Scenes: Building a Cinematic Brand Film',
   body:`<strong>1. Story Beats Over Gear:</strong> A brand documentary works when the founder's tension, turning point, and customer impact are structured clearly before a camera rolls.<br><br><strong>2. Pacing &amp; Sound Design:</strong> Alternate tight narrative interviews with breathing-room B-roll, letting ambient sound and subtle score shifts carry emotional transitions.<br><br><strong>3. Repurposing From Day One:</strong> Every long-form brand film I edit is cut with 6–10 standalone short-form clips in mind so clients get months of Reels and ads from one shoot.`}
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

function openBlogModal(i){
  const d=blogData[i];
  document.getElementById('modal-tag').textContent=d.tag;
  document.getElementById('modal-title').textContent=d.title;
  document.getElementById('modal-metrics').innerHTML='';
  document.getElementById('modal-body').innerHTML=d.body;
  document.getElementById('case-modal').classList.add('open');
  document.body.style.overflow='hidden';
}

function closeCaseModal(){
  document.getElementById('case-modal').classList.remove('open');
  document.body.style.overflow='';
}
const caseModalEl=document.getElementById('case-modal');
if(caseModalEl){
  caseModalEl.addEventListener('click',function(e){
    if(e.target===this)closeCaseModal();
  });
}

/* ── CONTACT FORM (Real In-Page Email Delivery via FormSubmit) ── */
async function handleFormSubmit(e){
  if(e)e.preventDefault();
  const first=document.getElementById('first-name').value.trim();
  const last=document.getElementById('last-name').value.trim();
  const email=document.getElementById('email').value.trim();
  const service=document.getElementById('service').value;
  const budget=document.getElementById('budget').value;
  const brief=document.getElementById('brief').value.trim();
  const btn=document.getElementById('contact-submit-btn');
  const status=document.getElementById('form-status');

  if(!first||!email||!service||!brief){
    status.className='form-status error';
    status.textContent='Please fill in your name, email, service, and project brief.';
    return;
  }

  const fullName=last?`${first} ${last}`:first;
  btn.disabled=true;
  btn.textContent='Sending Brief...';
  status.className='form-status';
  status.textContent='';

  try{
    const res=await fetch(`https://formsubmit.co/ajax/${PORTFOLIO_CONFIG.RECIPIENT_EMAIL}`,{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify({
        _subject:`New Project Brief — ${fullName} (${service})`,
        _template:'table',
        _captcha:'false',
        Name:fullName,
        Email:email,
        Service:service,
        Budget:budget,
        ProjectBrief:brief
      })
    });
    if(!res.ok)throw new Error('Request failed');
    status.className='form-status';
    status.textContent='Project brief sent! Koushik will get back to you within 24 hours.';
    document.getElementById('contact-form').reset();
  }catch(err){
    status.className='form-status error';
    status.textContent='Could not send right now — please email koushiktbp007@gmail.com directly.';
  }finally{
    btn.disabled=false;
    btn.textContent='Send Project Brief →';
  }
}

/* ── MAGNETIC BUTTONS (Desktop Only) ── */
if(hasFinePointer){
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
}

/* ── KEYBOARD ESC to close modals & nav ── */
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    closeCaseModal();
    closeVideoModal();
    closeBookingModal();
    closeMobileNav();
  }
});