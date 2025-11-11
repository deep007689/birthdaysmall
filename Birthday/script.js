// Shared interactions: intro, music, particles, trailer modal, simple page transitions

// DOM refs
const enterBtn = document.getElementById('enterBtn');
const intro = document.getElementById('netflixIntro');
const bgMusic = document.getElementById('bgMusic');
const muteIntro = document.getElementById('muteIntro');
const particles = document.getElementById('particles');
const trailerModal = document.getElementById('trailerModal');
const trailerText = document.getElementById('trailerText');
const closeTrailer = document.getElementById('closeTrailer');

// safe autoplay attempt
function tryPlayAudio(audio){
  if(!audio) return;
  const p = audio.play();
  if (p && typeof p.then === 'function') {
    p.catch(()=> { audio.muted = true; audio.play().catch(()=>{}); if(muteIntro) muteIntro.textContent = '🔈'; });
  }
}

// intro enter
if(enterBtn){
  enterBtn.addEventListener('click', ()=>{
    intro.style.transition = 'opacity .6s ease';
    intro.style.opacity = 0;
    setTimeout(()=> { intro.remove(); tryPlayAudio(bgMusic); }, 600);
  });
}
if(muteIntro){
  muteIntro.addEventListener('click', ()=> {
    if(!bgMusic) return;
    if(bgMusic.paused){ bgMusic.play(); muteIntro.textContent = '🔊' } else { bgMusic.pause(); muteIntro.textContent = '🔈' }
  });
}

// particles: gentle golden drift
(function spawnParticles(){
  if(!particles) return;
  function make(){
    const el = document.createElement('div');
    const s = (Math.random()*6 + 4);
    Object.assign(el.style, {
      position:'absolute',
      left: (Math.random()*100)+'%',
      top: (Math.random()*110)+'%',
      width: s+'px',
      height: s+'px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(255,246,200,1), rgba(214,168,74,0.92))',
      opacity: (Math.random()*0.5+0.12),
      filter: 'blur('+ (Math.random()*2 + 0.2) +'px)',
      transform: 'translateY(0) scale(0.9)',
      transition: 'transform 9s linear, opacity 9s linear',
      zIndex: 1
    });
    particles.appendChild(el);
    requestAnimationFrame(()=> { el.style.transform = 'translateY(-120vh) scale(1.6)'; el.style.opacity = 0; });
    setTimeout(()=> el.remove(), 10000);
  }
  setInterval(make, 600);
})();

// trailer modal: show short text trailer (no video required)
document.querySelectorAll('[data-trailer]').forEach(btn=>{
  btn.addEventListener('click', ()=> {
    const id = btn.getAttribute('data-trailer');
    // trailer copy per id
    const trailers = {
      trailer1: "Episode 1 — The Beginning. A first laugh that changes everything. Soft piano. A city dusk. Watch the first scene of our story.",
      trailer2: "Episode 2 — The Journey. Road trips, shared playlists, and the first promises. Warm acoustic tones under a blazing sky.",
      trailer3: "Episode 3 — The Magic Moments. Little rituals that became everything. Close-ups. Quiet laughter.",
      trailer4: "Episode 4 — The Promise. Small vows that build forever. A slow crescendo, a golden frame.",
      trailer5: "Episode 5 — The Gift. A ribbon unties. A letter unfolds. For you — the entire evening I composed."
    };
    if(trailerModal && trailerText){
      trailerText.textContent = trailers[id] || "A gentle trailer — a taste of the episode.";
      trailerModal.classList.add('open');
      trailerModal.setAttribute('aria-hidden','false');
    }
  });
});
if(closeTrailer) closeTrailer.addEventListener('click', ()=> { trailerModal.classList.remove('open'); trailerModal.setAttribute('aria-hidden','true'); });

// close modal on click outside or Esc
document.addEventListener('click', e=>{
  if(trailerModal && trailerModal.classList.contains('open') && e.target === trailerModal) { trailerModal.classList.remove('open'); trailerModal.setAttribute('aria-hidden','true'); }
});
document.addEventListener('keydown', e=> { if(e.key === 'Escape') { if(trailerModal) trailerModal.classList.remove('open'); } });

// gallery modal & image enlarge (works on episode pages using .card-img img)
(function setupGalleryModal(){
  const galleryImgs = document.querySelectorAll('.card-img img, .preview-grid img, .episode-card img');
  let modal = document.querySelector('.modal');
  let modalImg = modal ? modal.querySelector('img') : null;
  function open(src, alt){
    if(!modal) return;
    modal.classList.add('open');
    modalImg.src = src;
    modalImg.alt = alt || 'photo';
    modal.setAttribute('aria-hidden','false');
  }
  galleryImgs.forEach(img=>{
    img && img.addEventListener('click', ()=> open(img.src, img.alt));
  });
  modal && modal.addEventListener('click', ()=> { modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); if(modalImg) modalImg.src=''; });
})();

// simple keyboard shortcuts: M toggles music, Escape closes modal, P toggles intro music (if present)
document.addEventListener('keydown', (e)=> {
  if(e.key.toLowerCase() === 'm'){ if(bgMusic){ if(bgMusic.paused) bgMusic.play(); else bgMusic.pause(); } }
});

// On load try to warm up music (some browsers disallow sound without gesture)
setTimeout(()=> { tryPlayAudio(bgMusic); }, 1200);

