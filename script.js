// ====== ATUR TANGGAL SPESIAL (DEMO) ======
// Untuk demo ini kita set countdown 5 detik dari sekarang
const targetDate = new Date(Date.now() + 8000);
// ================================================

const elDays = document.getElementById('cd-days');
const elHours = document.getElementById('cd-hours');
const elMins = document.getElementById('cd-mins');
const elSecs = document.getElementById('cd-secs');

function pad(n){ return String(n).padStart(2,'0'); }

let fireworksScheduled = false;

function updateCountdown(){
  const now = new Date();
  let diff = targetDate - now;

  if(diff <= 0){
    elDays.textContent = '00';
    elHours.textContent = '00';
    elMins.textContent = '00';
    elSecs.textContent = '00';


    if(!fireworksScheduled){
      fireworksScheduled = true;
      try{ showFireworks(); }catch(e){ console.error(e); }
    }

    return;
  }

  const days = Math.floor(diff / (1000*60*60*24));
  diff -= days * (1000*60*60*24);
  const hours = Math.floor(diff / (1000*60*60));
  diff -= hours * (1000*60*60);
  const mins = Math.floor(diff / (1000*60));
  diff -= mins * (1000*60);
  const secs = Math.floor(diff / 1000);

  elDays.textContent = pad(days);
  elHours.textContent = pad(hours);
  elMins.textContent = pad(mins);
  elSecs.textContent = pad(secs);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// SCROLL TO SECTION FUNCTION
function scrollToSection(id) {
  const element = document.getElementById(id);
  if(element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// SURAT CINTA ENVELOPE INTERACTION
let letterPhotoIndex = 0;
const letterPhotos = ['assets/Momen/foto.png', 'assets/Momen/poto.png'];

function toggleEnvelope() {
  const env = document.getElementById('envelope-letter');
  env.classList.toggle('open');
  
  // Change the letter photo when envelope is toggled
  const photoEl = document.getElementById('letter-side-photo');
  if(photoEl) {
    letterPhotoIndex = (letterPhotoIndex + 1) % letterPhotos.length;
    photoEl.style.opacity = '0';
    setTimeout(()=>{
      photoEl.src = letterPhotos[letterPhotoIndex];
      photoEl.style.transition = 'opacity 0.3s ease';
      photoEl.style.opacity = '1';
    }, 150);
  }
  
  // Memulai musik jika amplop dibuka pertama kali demi melewati kebijakan browser
  const audio = document.getElementById('bg-music');
  if(env.classList.contains('open') && audio.paused) {
    playMusic();
  }
}

// MUSIC CONTROLLER
const audio = document.getElementById('bg-music');
const playBtn = document.getElementById('music-btn-toggle');
const playIcon = document.getElementById('play-icon');

function playMusic() {
  audio.play().then(() => {
    playIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>`; // Ikon pause
  }).catch(err => console.log('Auto-play diblokir oleh browser sebelum ada interaksi.'));
}

function pauseMusic() {
  audio.pause();
  playIcon.innerHTML = `<path d="M5 3l14 9-14 9V3z"/>`; // Ikon play
}

function togglePlayMusic() {
  if (audio.paused) {
    playMusic();
  } else {
    pauseMusic();
  }
}

// GALLERY FILTER
function filterGallery(category) {
  // Update tombol aktif
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  // Filter gambar
  const items = document.querySelectorAll('.gallery-item');
  items.forEach(item => {
    if (category === 'all') {
      item.style.display = 'block';
    } else {
      if (item.classList.contains(category)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    }
  });
}

// LIGHTBOX ZOOM FOTO
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
const galleryData = galleryItems.map(item => ({
  src: item.querySelector('img')?.src || '',
  alt: item.querySelector('img')?.alt || '',
  title: item.querySelector('.item-overlay h4')?.textContent || '',
  category: item.querySelector('.item-overlay span')?.textContent || '',
  index: Number(item.dataset.index || '0')
}));
let currentGalleryIndex = 0;

function openLightbox(element) {
  const index = Number(element.dataset.index || '0');
  currentGalleryIndex = index;
  updateLightbox();
  const modal = document.getElementById('lightbox-modal');
  if (modal) modal.style.display = 'flex';
}

function updateLightbox() {
  const item = galleryData[currentGalleryIndex];
  const img = document.getElementById('lightbox-img');
  const title = document.querySelector('.lightbox-title');
  const category = document.querySelector('.lightbox-category');

  if (!item || !img || !title || !category) return;

  img.src = item.src;
  img.alt = item.alt;
  title.textContent = item.title;
  category.textContent = item.category;
}

function prevLightbox(event) {
  event.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex - 1 + galleryData.length) % galleryData.length;
  updateLightbox();
}

function nextLightbox(event) {
  event.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryData.length;
  updateLightbox();
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  if (modal) {
    modal.style.display = 'none';
  }
}

// Polaroid modal for gallery images
function openPolaroid(element){
  if(!element) return;
  const img = element.querySelector('img');
  const titleEl = element.querySelector('.item-overlay h4');
  const catEl = element.querySelector('.item-overlay span');

  const modal = document.getElementById('polaroid-modal');
  const modalImg = document.getElementById('polaroid-img');
  const modalTitle = document.getElementById('polaroid-title');
  const modalText = document.getElementById('polaroid-text');

  if(!modal || !modalImg) return;

  modalImg.src = img?.src || '';
  modalImg.alt = img?.alt || '';
  modalTitle.textContent = titleEl ? titleEl.textContent : '';
  modalText.textContent = catEl ? catEl.textContent : (img?.alt || '');

  modal.style.display = 'flex';
}

function closePolaroid(){
  const modal = document.getElementById('polaroid-modal');
  if(modal) modal.style.display = 'none';
}

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeLightbox();
  }
  if (event.key === 'ArrowLeft') {
    prevLightbox(event);
  }
  if (event.key === 'ArrowRight') {
    nextLightbox(event);
  }
});

// ACTIONS DI HERO
function rayakan(){
  scrollToSection('sec-celebrate');
}

function bacaSurat(){
  scrollToSection('sec-letter');
}

// MUSIC PLAYER FUNCTIONALITY
const bgAudio = document.getElementById('bg-music');
let isPlaying = false;
let isShuffle = false;
let repeatMode = 0; // 0 = off, 1 = all, 2 = one

// Format waktu dari detik ke MM:SS
function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Update durasi ketika metadata dimuat
bgAudio.addEventListener('loadedmetadata', function() {
  const durationEl = document.querySelector('.time-duration');
  if (durationEl) {
    durationEl.textContent = formatTime(bgAudio.duration);
  }
});

// Musik hint: sembunyikan setelah audio diputar pertama kali
(function(){
  const hint = document.getElementById('music-hint');
  if(!hint) return;

  function hideHint(){
    hint.classList.add('hidden');
    const titleEl = document.getElementById('music-title');
    if (titleEl) titleEl.classList.add('show');
    bgAudio.removeEventListener('play', hideHint);
  }

  // Inisialisasi: judul disembunyikan sebelum tombol play
  const titleEl = document.getElementById('music-title');
  if (titleEl) titleEl.classList.remove('show');

  bgAudio.addEventListener('play', hideHint);
})();

// Update waktu dan progress bar saat audio playing
bgAudio.addEventListener('timeupdate', function() {
  const currentEl = document.querySelector('.time-current');
  const progressBar = document.querySelector('.progress-bar');
  
  if (currentEl) {
    currentEl.textContent = formatTime(bgAudio.currentTime);
  }
  
  if (progressBar && bgAudio.duration) {
    const percent = (bgAudio.currentTime / bgAudio.duration) * 100;
    progressBar.style.width = percent + '%';
  }
});

// Klik pada progress bar untuk seek
document.querySelector('.player-progress').addEventListener('click', function(e) {
  const rect = this.getBoundingClientRect();
  const percent = (e.clientX - rect.left) / rect.width;
  bgAudio.currentTime = percent * bgAudio.duration;
});

function togglePlay() {
  const playBtn = document.querySelector('.play-btn');
  
  if (bgAudio.paused) {
    bgAudio.play();
    isPlaying = true;
    playBtn.innerHTML = '<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" fill="var(--rose)"/><path d="M8 6h3v12H8V6zm5 0h3v12h-3V6z" fill="white"/></svg>';
  } else {
    bgAudio.pause();
    isPlaying = false;
    playBtn.innerHTML = '<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" fill="var(--rose)"/><path d="M10 8v8l6-4-6-4z" fill="white"/></svg>';
  }
}

function prevTrack() {
  bgAudio.currentTime = 0;
}

function nextTrack() {
  if (bgAudio.currentTime < bgAudio.duration) {
    bgAudio.currentTime = bgAudio.duration;
  }
}

function toggleShuffle() {
  const shuffleBtn = document.querySelector('.shuffle-btn');
  isShuffle = !isShuffle;
  
  if (isShuffle) {
    shuffleBtn.classList.add('active');
  } else {
    shuffleBtn.classList.remove('active');
  }
}

function toggleRepeat() {
  const repeatBtn = document.querySelector('.repeat-btn');
  repeatMode = (repeatMode + 1) % 3;
  
  if (repeatMode === 0) {
    repeatBtn.classList.remove('active');
  } else {
    repeatBtn.classList.add('active');
  }
  
  // Implementasi repeat logic
  if (repeatMode === 2) { // Repeat one
    bgAudio.addEventListener('ended', function() {
      bgAudio.currentTime = 0;
      bgAudio.play();
    }, { once: true });
  }
}

// Reveal-on-scroll animation for content blocks
const revealItems = document.querySelectorAll('.reveal');
if (revealItems.length) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealItems.forEach(item => revealObserver.observe(item));
}

// Polaroid abstract -> normalize on click
(function(){
  // Run after DOM ready if script loaded in head; otherwise it will run immediately
  function initPolaroids(){
    const polaroids = document.querySelectorAll('.timeline-img');
    if(!polaroids || polaroids.length === 0) return;

    polaroids.forEach((p)=>{
      p.addEventListener('click', function(e){
        // Ignore clicks inside the info area (so captions remain interactive)
        if (e.target.closest('.timeline-info')) return;

        const already = p.classList.contains('polaroid-normal');

        // remove normal from others
        document.querySelectorAll('.timeline-img.polaroid-normal').forEach(x => x.classList.remove('polaroid-normal'));

        // activate segment line
        document.querySelectorAll('.timeline-item.active').forEach(it => it.classList.remove('active'));

        if (!already) {
          p.classList.add('polaroid-normal');

          const timelineItem = p.closest('.timeline-item');
          if (timelineItem) {
            timelineItem.classList.add('active');

            // set dynamic height for connected segment: from top of timeline to active item
            const timeline = timelineItem.closest('.timeline');
            const line = timeline ? timeline.querySelector('.timeline-line') : null;
            if (timeline && line) {
              const timelineRect = timeline.getBoundingClientRect();
              const itemRect = timelineItem.getBoundingClientRect();
              const topOffset = Math.max(0, itemRect.top - timelineRect.top);

              // add some extra so the line reaches the polaroid/circle area
              const percent = (topOffset / timelineRect.height) * 100;
              timeline.style.setProperty('--active-line-height', percent + '%');
            }
          }

          // scroll into view a bit so user notices the change on small screens
          p.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPolaroids);
  } else {
    initPolaroids();
  }
})();

// Simple fireworks implementation using canvas
function showFireworks(){
  const duration = 6000; // ms
  const canvas = document.createElement('canvas');
  canvas.className = 'fireworks-canvas';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const particles = [];
  const rand = (a,b)=> Math.random()*(b-a)+a;

  function spawnFirework(x,y){
    const hue = Math.floor(rand(0,360));
    const count = Math.floor(rand(24,48));
    for(let i=0;i<count;i++){
      const angle = Math.random()*Math.PI*2;
      const speed = rand(1.5,6);
      particles.push({
        x, y,
        vx: Math.cos(angle)*speed,
        vy: Math.sin(angle)*speed,
        life: rand(60,120),
        age: 0,
        hue,
        alpha: 1
      });
    }
  }

  // initial bursts across screen
  const bursts = 8;
  for(let i=0;i<bursts;i++){
    setTimeout(()=>{
      spawnFirework(rand(canvas.width*0.15, canvas.width*0.85), rand(canvas.height*0.1, canvas.height*0.6));
    }, i*350);
  }

  let start = null;
  function step(ts){
    if(!start) start = ts;
    const t = ts - start;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // draw particles
    for(let i = particles.length-1; i>=0; i--){
      const p = particles[i];
      p.age++;
      p.vy += 0.02; // gravity
      p.x += p.vx;
      p.y += p.vy;
      p.alpha = Math.max(0, 1 - p.age / p.life);
      if(p.alpha <= 0){ particles.splice(i,1); continue; }

      ctx.beginPath();
      ctx.fillStyle = `hsla(${p.hue},85%,55%,${p.alpha})`;
      ctx.arc(p.x, p.y, 2.5, 0, Math.PI*2);
      ctx.fill();
    }

    if(t < duration){
      requestAnimationFrame(step);
    } else {
      // fade out and remove
      canvas.remove();
    }
  }

  requestAnimationFrame(step);

  // make canvas responsive
  function resize(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize);
  setTimeout(()=>{ window.removeEventListener('resize', resize); }, duration+2000);
}
