// ===== SOUND ENGINE =====
const SoundEngine = {
  ctx: null,
  enabled: true,

  init() {
    // Disabled synthetic sounds (prut prut) as requested
    this.ctx = null;
  },

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },

  playTone(frequency, duration, type = 'sine', gain = 0.3) {
    if (!this.enabled || !this.ctx) return;
    this.resume();
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(frequency * 0.5, this.ctx.currentTime + duration);
    gainNode.gain.setValueAtTime(gain, this.ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + duration);
  },

  // Magical chime sound for clicking journey node
  playChime() {
    if (!this.enabled || !this.ctx) return;
    this.resume();
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.6, 'sine', 0.2), i * 80);
    });
  },

  // Whoosh sound for card opening
  playWhoosh() {
    if (!this.enabled || !this.ctx) return;
    this.resume();
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.ctx.destination);
    osc.type = 'sawtooth';
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(400, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(4000, this.ctx.currentTime + 0.3);
    osc.frequency.setValueAtTime(80, this.ctx.currentTime);
    gainNode.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.4);
  },

  // Celebration sound for journey start
  playCelebration() {
    if (!this.enabled || !this.ctx) return;
    this.resume();
    const celebNotes = [523, 659, 784, 1047, 1319, 784, 1047, 1319, 1568];
    celebNotes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.3, 'triangle', 0.15), i * 100);
    });
  },

  // Click sound
  playClick() {
    if (!this.enabled || !this.ctx) return;
    this.resume();
    this.playTone(880, 0.1, 'sine', 0.2);
    setTimeout(() => this.playTone(1100, 0.15, 'sine', 0.15), 60);
  },

  // Next/Prev navigation sound
  playNav(forward = true) {
    if (!this.enabled || !this.ctx) return;
    this.resume();
    if (forward) {
      this.playTone(440, 0.1, 'sine', 0.2);
      setTimeout(() => this.playTone(660, 0.2, 'sine', 0.2), 80);
    } else {
      this.playTone(660, 0.1, 'sine', 0.2);
      setTimeout(() => this.playTone(440, 0.2, 'sine', 0.2), 80);
    }
  },

  // Heartbeat pulse for hero
  playHeartbeat() {
    if (!this.enabled || !this.ctx) return;
    this.resume();
    this.playTone(80, 0.15, 'sine', 0.25);
    setTimeout(() => this.playTone(70, 0.2, 'sine', 0.2), 150);
  },

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }
};

// ===== TIMELINE DATA =====
const timelineData = [
  {
    id: 0,
    year: '2002',
    period: 'Lahir · 0–2 Tahun',
    emoji: '🍼',
    title: 'Awal Mula Segalanya',
    subtitle: 'Bayi & Kelahiran',
    image: 'baby.png',
    tags: [{ label: 'Kelahiran', cls: 'tag-gold' }, { label: 'Keluarga', cls: 'tag-purple' }],
    desc: 'Hari paling bersejarah dalam hidup — ketika tangisan pertamamu memenuhi ruangan dan dunia pun berubah selamanya. Setiap senyum kecilmu menjadi keajaiban bagi semua yang menyayangimu.',
    memories: [
      { icon: '🎀', text: 'Tangis pertama' },
      { icon: '🤱', text: 'Pelukan mama' },
      { icon: '👶', text: 'Senyum bayi' }
    ]
  },
  {
    id: 1,
    year: '2005',
    period: 'Masa Kecil · 3–7 Tahun',
    emoji: '🎠',
    title: 'Dunia Penuh Keajaiban',
    subtitle: 'Taman Kanak-Kanak',
    image: 'child.jpg',
    tags: [{ label: 'Eksplorasi', cls: 'tag-gold' }, { label: 'TK', cls: 'tag-blue' }],
    desc: 'Di masa ini, dunia adalah tempat yang ajaib dan setiap sudut menyimpan petualangan. Bermain hujan-hujanan, menangkap kupu-kupu, dan tertawa tanpa henti bersama teman-teman kecil.',
    memories: [
      { icon: '🎨', text: 'Mewarnai gambar' },
      { icon: '🌸', text: 'Bermain di taman' },
      { icon: '🎈', text: 'Ulang tahun pertama' }
    ]
  },
  {
    id: 2,
    year: '2010',
    period: 'Sekolah Dasar · 7–12 Tahun',
    emoji: '📚',
    title: 'Petualangan Belajar Dimulai',
    subtitle: 'Sekolah Dasar',
    image: 'SD.jpg',
    tags: [{ label: 'SD', cls: 'tag-gold' }, { label: 'Belajar', cls: 'tag-blue' }],
    desc: 'Tas sekolah pertama, buku tulis baru, dan rasa penasaran yang tak terbatas. Di sini kamu belajar bahwa setiap huruf yang kamu tulis adalah langkah menuju mimpi yang lebih besar.',
    memories: [
      { icon: '✏️', text: 'Buku tulis baru' },
      { icon: '🏫', text: 'Sekolah pertama' },
      { icon: '🥇', text: 'Juara kelas' }
    ]
  },
  {
    id: 3,
    year: '2017',
    period: 'Remaja · 12–15 Tahun',
    emoji: '🎒',
    title: 'Menemukan Jati Diri',
    subtitle: 'Sekolah Menengah Pertama',
    image: 'teen.png',
    tags: [{ label: 'SMP', cls: 'tag-purple' }, { label: 'Remaja', cls: 'tag-gold' }],
    desc: 'Masa-masa penuh pencarian — siapa aku? Apa yang aku suka? Teman-teman menjadi keluarga kedua, dan setiap hari membawa pelajaran baru tentang kehidupan dan persahabatan sejati.',
    memories: [
      { icon: '👫', text: 'Sahabat sejati' },
      { icon: '🎵', text: 'Musik favorit' },
      { icon: '🌙', text: 'Mimpi besar' }
    ]
  },
  {
    id: 4,
    year: '2017',
    period: 'Remaja Akhir · 15–18 Tahun',
    emoji: '🎓',
    title: 'Meraih Bintang',
    subtitle: 'Sekolah Menengah Atas',
    image: 'highschool.png',
    tags: [{ label: 'SMA', cls: 'tag-gold' }, { label: 'Prestasi', cls: 'tag-purple' }],
    desc: 'Toga wisuda, tangis haru, dan senyum kebanggaan orang tua. Tiga tahun penuh perjuangan yang mengajarkan bahwa kerja keras selalu berbuah manis. Selamat datang di babak baru!',
    memories: [
      { icon: '🎓', text: 'Wisuda SMA' },
      { icon: '🏆', text: 'Pencapaian terbaik' },
      { icon: '🌟', text: 'Impian tercapai' }
    ]
  },
  {
    id: 5,
    year: '2024',
    period: 'Dewasa · 18+ Tahun',
    emoji: '🌟',
    title: 'Memeluk Masa Depan',
    subtitle: 'Perjalanan Dewasa',
    image: 'SD.jpg',
    tags: [{ label: 'Dewasa', cls: 'tag-gold' }, { label: 'Sekarang', cls: 'tag-blue' }],
    desc: 'Dan kini kamu berdiri dengan gagah, penuh dengan kenangan indah di punggungmu dan masa depan cerah di hadapanmu. Setiap perjalanan yang telah dilalui membentukmu menjadi pribadi yang luar biasa.',
    memories: [
      { icon: '🚀', text: 'Mengejar impian' },
      { icon: '💪', text: 'Mandiri & kuat' },
      { icon: '❤️', text: 'Penuh kasih' }
    ]
  }
];

// ===== STATE =====
let currentModal = -1;
let soundOn = true;
let journeyStarted = false;
let currentJourneyStep = 0;

// ===== PARTICLE SYSTEM =====
class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.createParticles();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticles() {
    for (let i = 0; i < 60; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: -Math.random() * 0.5 - 0.2,
        opacity: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '#f0a500' : '#9b59b6'
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      if (p.y < -10) { p.y = this.canvas.height + 10; p.x = Math.random() * this.canvas.width; }
      if (p.x < -10) p.x = this.canvas.width + 10;
      if (p.x > this.canvas.width + 10) p.x = -10;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.opacity;
      this.ctx.fill();
    });
    this.ctx.globalAlpha = 1;
    requestAnimationFrame(() => this.animate());
  }
}

// ===== CONFETTI SYSTEM =====
class ConfettiSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.pieces = [];
    this.active = false;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst(x, y, count = 60) {
    this.active = true;
    const colors = ['#f0a500','#ffd166','#9b59b6','#c39bd3','#fff','#ff6b9d','#48dbfb'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const speed = Math.random() * 8 + 4;
      this.pieces.push({
        x: x || this.canvas.width / 2,
        y: y || this.canvas.height / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 10 + 6,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 10,
        opacity: 1,
        shape: Math.random() > 0.5 ? 'rect' : 'circle'
      });
    }
    if (!this._animating) this._loop();
  }

  _loop() {
    this._animating = true;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.pieces = this.pieces.filter(p => p.opacity > 0.01);
    this.pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.2;
      p.vx *= 0.99;
      p.rotation += p.rotSpeed;
      p.opacity -= 0.012;
      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, p.opacity);
      this.ctx.fillStyle = p.color;
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      if (p.shape === 'rect') {
        this.ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size / 3, 0, Math.PI * 2);
        this.ctx.fill();
      }
      this.ctx.restore();
    });
    if (this.pieces.length > 0) {
      requestAnimationFrame(() => this._loop());
    } else {
      this._animating = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

// ===== MODAL SYSTEM =====
function openModal(index) {
  const data = timelineData[index];
  if (!data) return;
  currentModal = index;

  const modal = document.getElementById('modal-overlay');
  const img = modal.querySelector('.modal-img');
  const eyebrow = modal.querySelector('.modal-eyebrow');
  const title = modal.querySelector('.modal-title');
  const text = modal.querySelector('.modal-text');
  const memoriesEl = modal.querySelector('.modal-memories');
  const prevBtn = modal.querySelector('.btn-prev');
  const nextBtn = modal.querySelector('.btn-next');

  img.src = data.image;
  img.alt = data.title;
  eyebrow.textContent = data.period;
  title.textContent = data.title;
  text.textContent = data.desc;

  memoriesEl.innerHTML = data.memories.map(m => `
    <div class="memory-chip">
      <div class="memory-chip-icon">${m.icon}</div>
      <div class="memory-chip-text">${m.text}</div>
    </div>
  `).join('');

  prevBtn.disabled = index === 0;
  prevBtn.style.opacity = index === 0 ? '0.3' : '1';
  nextBtn.textContent = index === timelineData.length - 1 ? '🎉 Selesai!' : 'Selanjutnya →';

  modal.classList.add('open');
  SoundEngine.playWhoosh();

  // Mark progress dot
  updateProgressDots(index);
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  SoundEngine.playClick();
  currentModal = -1;
}

function modalNav(forward) {
  SoundEngine.playNav(forward);
  if (forward) {
    if (currentModal < timelineData.length - 1) {
      openModal(currentModal + 1);
      if (currentModal === timelineData.length - 1) {
        // Last item - celebrate!
        setTimeout(() => {
          confetti.burst(window.innerWidth / 2, window.innerHeight / 2, 120);
          SoundEngine.playCelebration();
        }, 300);
      }
    } else {
      // Journey complete! → show love card
      closeModal();
      confetti.burst(window.innerWidth / 2, window.innerHeight / 3, 150);
      SoundEngine.playCelebration();
      setTimeout(() => {
        openLoveCard();
      }, 900);
    }
  } else {
    if (currentModal > 0) openModal(currentModal - 1);
  }
}

// ===== TOAST NOTIFICATION =====
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = message;
  toast.style.cssText = `
    position: fixed; top: 30px; left: 50%; transform: translateX(-50%) translateY(-100px);
    background: linear-gradient(135deg, #1a1a3a, #12122a);
    border: 1px solid rgba(240, 165, 0,0.4); border-radius: 50px;
    color: #f0e6d3; font-family: 'Poppins', sans-serif; font-size: 0.9rem;
    padding: 14px 32px; z-index: 9000;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(240, 165, 0,0.1);
    transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
    white-space: nowrap;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.style.transform = 'translateX(-50%) translateY(0)', 10);
  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(-100px)';
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}

// ===== PROGRESS DOTS =====
function updateProgressDots(activeIndex) {
  document.querySelectorAll('.progress-dot').forEach((dot, i) => {
    dot.classList.remove('active', 'done');
    if (i === activeIndex) dot.classList.add('active');
    else if (i < activeIndex) dot.classList.add('done');
  });
}

// ===== RING CLICK EFFECT =====
function createRingEffect(x, y) {
  const ring = document.createElement('div');
  ring.className = 'ring-effect';
  ring.style.left = x + 'px';
  ring.style.top = y + 'px';
  document.body.appendChild(ring);
  setTimeout(() => ring.remove(), 700);
}

// ===== SCROLL REVEAL =====
function setupScrollReveal() {
  const items = document.querySelectorAll('.timeline-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  items.forEach(item => observer.observe(item));
}

// ===== GLOBAL REFS =====
let confetti;
let particles;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Init sound
  SoundEngine.init();

  // Init particles
  const particleCanvas = document.getElementById('particles-canvas');
  particles = new ParticleSystem(particleCanvas);

  // Init confetti
  const confettiCanvas = document.getElementById('confetti-canvas');
  confetti = new ConfettiSystem(confettiCanvas);

  // ===== LOADING SCREEN =====
  setTimeout(() => {
    document.getElementById('loading-text').textContent = 'Kenangan Siap Dibuka!';
    document.getElementById('loading-bar-wrap').style.display = 'none';
    const btnOpen = document.getElementById('btn-open-invitation');
    btnOpen.style.display = 'inline-block';
    
    // Add simple hover effect
    btnOpen.onmouseover = () => btnOpen.style.transform = 'scale(1.05)';
    btnOpen.onmouseout = () => btnOpen.style.transform = 'scale(1)';

    btnOpen.addEventListener('click', () => {
      document.getElementById('loading-screen').classList.add('hidden');
      
      // Play background music
      const bgMusic = document.getElementById('bg-music');
      if (soundOn && bgMusic) {
        bgMusic.play().catch(e => console.log('Audio autoplay prevented:', e));
      }

      // Auto-confetti on load
      setTimeout(() => {
        confetti.burst(window.innerWidth * 0.3, window.innerHeight * 0.3, 40);
        confetti.burst(window.innerWidth * 0.7, window.innerHeight * 0.3, 40);
        SoundEngine.playCelebration();
      }, 500);
    });
  }, 2200);

  // ===== START JOURNEY BUTTON =====
  document.getElementById('btn-start-journey').addEventListener('click', (e) => {
    const hint = document.getElementById('tutorial-hint');
    if (hint) hint.style.opacity = '0';
    createRingEffect(e.clientX, e.clientY);
    SoundEngine.playCelebration();
    confetti.burst(e.clientX, e.clientY, 80);
    journeyStarted = true;
    // Scroll to timeline
    setTimeout(() => {
      document.getElementById('timeline-section').scrollIntoView({ behavior: 'smooth' });
    }, 400);
    // Open first modal after scroll
    setTimeout(() => {
      openModal(0);
    }, 1200);
  });

  // ===== SOUND TOGGLE =====
  const soundBtn = document.getElementById('sound-toggle');
  const bgMusic = document.getElementById('bg-music');
  
  if (bgMusic) {
    bgMusic.volume = 0.5;
  }

  soundBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    soundOn = SoundEngine.toggle();
    soundBtn.textContent = soundOn ? '🔊' : '🔇';
    soundBtn.title = soundOn ? 'Matikan Suara' : 'Nyalakan Suara';
    
    if (soundOn) {
      SoundEngine.playClick();
      if (bgMusic) bgMusic.play().catch(() => {});
    } else {
      if (bgMusic) bgMusic.pause();
    }
  });

  // ===== MODAL EVENTS =====
  document.getElementById('modal-close').addEventListener('click', () => {
    closeModal();
  });

  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });

  document.getElementById('btn-modal-prev').addEventListener('click', () => modalNav(false));
  document.getElementById('btn-modal-next').addEventListener('click', () => modalNav(true));

  // ===== KEYBOARD NAV =====
  document.addEventListener('keydown', (e) => {
    if (document.getElementById('modal-overlay').classList.contains('open')) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') modalNav(true);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') modalNav(false);
      if (e.key === 'Escape') closeModal();
    }
  });

  // ===== TIMELINE NODE CLICKS =====
  document.querySelectorAll('.node-circle').forEach((node, i) => {
    node.addEventListener('click', (e) => {
      createRingEffect(e.clientX, e.clientY);
      SoundEngine.playChime();
      confetti.burst(e.clientX, e.clientY, 30);
      openModal(i);
    });
  });

  // ===== TIMELINE CARD CLICKS =====
  document.querySelectorAll('.timeline-card').forEach((card, i) => {
    card.addEventListener('click', (e) => {
      SoundEngine.playWhoosh();
      createRingEffect(e.clientX, e.clientY);
      openModal(i);
    });
  });

  // ===== CARD PLAY BUTTON =====
  document.querySelectorAll('.card-play-btn').forEach((btn, i) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      SoundEngine.playChime();
      createRingEffect(e.clientX, e.clientY);
      openModal(i);
    });
  });

  // ===== PROGRESS DOTS =====
  document.querySelectorAll('.progress-dot').forEach((dot, i) => {
    dot.addEventListener('click', () => {
      SoundEngine.playClick();
      openModal(i);
      // Scroll to that timeline item
      const items = document.querySelectorAll('.timeline-item');
      if (items[i]) items[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  // ===== JOURNEY NAV BUTTONS =====
  document.getElementById('btn-journey-prev').addEventListener('click', () => {
    const items = document.querySelectorAll('.timeline-item');
    currentJourneyStep = Math.max(0, currentJourneyStep - 1);
    SoundEngine.playNav(false);
    createRingEffect(window.innerWidth - 100, window.innerHeight - 60);
    if (items[currentJourneyStep]) {
      items[currentJourneyStep].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    openModal(currentJourneyStep);
  });

  document.getElementById('btn-journey-next').addEventListener('click', (e) => {
    const items = document.querySelectorAll('.timeline-item');
    SoundEngine.playNav(true);
    createRingEffect(e.clientX, e.clientY);
    confetti.burst(e.clientX, e.clientY, 20);
    currentJourneyStep = Math.min(timelineData.length - 1, currentJourneyStep + 1);
    if (items[currentJourneyStep]) {
      items[currentJourneyStep].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    openModal(currentJourneyStep);
    updateProgressDots(currentJourneyStep);
  });

  // ===== SCROLL REVEAL =====
  setupScrollReveal();

  // ===== CURSOR INTERACTION =====
  document.addEventListener('click', (e) => {
    SoundEngine.resume();
  });

  // ===== HERO SCROLL HINT =====
  window.addEventListener('scroll', () => {
    const hint = document.querySelector('.hero-scroll-hint');
    if (hint) hint.style.opacity = window.scrollY > 100 ? '0' : '1';
  });

  // ===== LOVE CARD EVENTS =====
  document.getElementById('love-close').addEventListener('click', () => {
    closeLoveCard();
  });

  document.getElementById('btn-love-close').addEventListener('click', () => {
    closeLoveCard();
    SoundEngine.playChime();
    confetti.burst(window.innerWidth / 2, window.innerHeight / 2, 80);
  });

  document.getElementById('love-overlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('love-overlay')) closeLoveCard();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('love-overlay').classList.contains('open')) {
      closeLoveCard();
    }
  });
});

// ===== LOVE CARD SYSTEM =====
let loveCardOpen = false;
let petalInterval = null;
let heartInterval = null;

function openLoveCard() {
  if (loveCardOpen) return;
  loveCardOpen = true;
  const overlay = document.getElementById('love-overlay');
  overlay.classList.add('open');

  // Scroll card to top
  const card = document.getElementById('love-card');
  card.scrollTop = 0;

  // Play romantic sound
  playLoveSound();

  // Start petal rain
  startPetalRain();

  // Start floating hearts
  startFloatingHearts();

  // Extra confetti burst
  setTimeout(() => {
    if (confetti) {
      confetti.burst(window.innerWidth * 0.2, window.innerHeight * 0.2, 30);
      confetti.burst(window.innerWidth * 0.8, window.innerHeight * 0.2, 30);
    }
  }, 600);
}

function closeLoveCard() {
  loveCardOpen = false;
  document.getElementById('love-overlay').classList.remove('open');
  stopPetalRain();
  stopFloatingHearts();
  SoundEngine.playClick();
}

// ===== ROMANTIC LOVE SOUND =====
function playLoveSound() {
  if (!SoundEngine.enabled || !SoundEngine.ctx) return;
  SoundEngine.resume();
  // Soft romantic arpeggio
  const romanticNotes = [
    { freq: 392, delay: 0 },    // G4
    { freq: 494, delay: 200 },  // B4
    { freq: 587, delay: 400 },  // D5
    { freq: 740, delay: 600 },  // F#5
    { freq: 880, delay: 800 },  // A5
    { freq: 740, delay: 1100 }, // F#5
    { freq: 587, delay: 1400 }, // D5
    { freq: 494, delay: 1700 }, // B4
    { freq: 392, delay: 2000 }, // G4 (resolve)
  ];
  romanticNotes.forEach(({ freq, delay }) => {
    setTimeout(() => {
      SoundEngine.playTone(freq, 0.5, 'sine', 0.12);
    }, delay);
  });
  // Add a soft bass note
  setTimeout(() => SoundEngine.playTone(196, 1.5, 'triangle', 0.08), 0);
}

// ===== PETAL RAIN =====
const PETALS = ['🌸', '🌹', '💮', '🌺', '🪷'];

function createPetal() {
  const container = document.getElementById('petal-rain');
  if (!container || !loveCardOpen) return;
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.textContent = PETALS[Math.floor(Math.random() * PETALS.length)];
  petal.style.left = Math.random() * 100 + '%';
  petal.style.fontSize = (0.7 + Math.random() * 0.8) + 'rem';
  const duration = 4 + Math.random() * 5;
  petal.style.animationDuration = duration + 's';
  petal.style.animationDelay = '0s';
  container.appendChild(petal);
  setTimeout(() => petal.remove(), duration * 1000 + 200);
}

function startPetalRain() {
  createPetal();
  petalInterval = setInterval(() => {
    if (loveCardOpen) {
      createPetal();
      if (Math.random() > 0.5) createPetal(); // double sometimes
    }
  }, 600);
}

function stopPetalRain() {
  if (petalInterval) { clearInterval(petalInterval); petalInterval = null; }
  const container = document.getElementById('petal-rain');
  if (container) container.innerHTML = '';
}

// ===== FLOATING HEARTS =====
const HEARTS = ['🤍', '💕', '💗', '❤️', '💓', '💞'];

function createFloatHeart() {
  const container = document.getElementById('floating-hearts-bg');
  if (!container || !loveCardOpen) return;
  const heart = document.createElement('div');
  heart.className = 'float-heart';
  heart.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
  heart.style.left = Math.random() * 100 + '%';
  heart.style.bottom = '-30px';
  heart.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
  const duration = 6 + Math.random() * 6;
  heart.style.animationDuration = duration + 's';
  heart.style.animationDelay = '0s';
  container.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000 + 200);
}

function startFloatingHearts() {
  createFloatHeart();
  heartInterval = setInterval(() => {
    if (loveCardOpen) createFloatHeart();
  }, 1200);
}

function stopFloatingHearts() {
  if (heartInterval) { clearInterval(heartInterval); heartInterval = null; }
  const container = document.getElementById('floating-hearts-bg');
  if (container) container.innerHTML = '';
}
