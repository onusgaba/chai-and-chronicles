/**
 * ============================================================================
 * CHAI & CHRONICLES - MAIN INTERACTION SCRIPT
 * ============================================================================
 * Brand: Chai & Chronicles | "Every cup tells a story."
 * Features: 3D parallax, touch gestures, carousel, lightbox, ambient sound,
 * scroll reveals, custom cursor, mobile drawer, table reservation form.
 * ============================================================================
 */

/* ----------------------------------------------------------------------------
   OWNER CONFIGURATION - EDIT YOUR BUSINESS DETAILS & LINKS HERE
   ---------------------------------------------------------------------------- */
const CAFE_CONFIG = {
  phone: "+91 99999 9999",
  phoneRaw: "+91999999999",
  whatsappNumber: "91999999999",
  email: "hello@chaiandchronicles.com",
  address: "Miami Town, Near Bully Center, Lunow",
  hours: "Monday – Sunday: 8:00 AM – 11:00 PM",
  socials: {
    instagram: "https://instagram.com/chaiandchronicles",
    facebook: "https://facebook.com/chaiandchronicles",
    youtube: "https://youtube.com/@chaiandchronicles",
    x: "https://x.com/chai_chronicles"
  },
  delivery: {
    zomato: "https://www.zomato.com/chaiandchronicles",
    swiggy: "https://www.swiggy.com/chaiandchronicles"
  },
  googleReviews: "https://search.google.com/local/writereview?placeid=ChaiAndChronicles"
};

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initScrollEffects();
  initNavigation();
  initCustomCursor();
  initAmbientAudio();
  initHeroParallax();
  initSignatureCarousel();
  initTestimonialsSlider();
  initLightbox();
  initReservationForm();
});

/* ----------------------------------------------------------------------------
   1. PRELOADER INTRO
   ---------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('site-preloader');
  if (!preloader) return;

  const dismiss = () => {
    preloader.classList.add('fade-out');
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 600);
  };

  // Automatically fade after 1.1s (never blocks user)
  setTimeout(dismiss, 1100);

  // Or dismiss immediately on any user click
  preloader.addEventListener('click', dismiss);
}

/* ----------------------------------------------------------------------------
   2. SCROLL PROGRESS BAR & STICKY HEADER & BACK-TO-TOP
   ---------------------------------------------------------------------------- */
function initScrollEffects() {
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress-bar');
  const backToTopBtn = document.querySelector('.back-to-top-btn');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // Progress bar width
    if (progressBar && docHeight > 0) {
      const scrollPercent = (scrollY / docHeight) * 100;
      progressBar.style.width = `${scrollPercent}%`;
    }

    // Header compact style
    if (header) {
      if (scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (scrollY > 350) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if ('IntersectionObserver' in window && reveals.length > 0) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          obs.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.12
    });

    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('active'));
  }
}

/* ----------------------------------------------------------------------------
   3. MOBILE NAVIGATION DRAWER
   ---------------------------------------------------------------------------- */
function initNavigation() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const backdrop = document.querySelector('.mobile-drawer-backdrop');
  const closeBtn = document.querySelector('.mobile-close-btn');

  if (!toggleBtn || !drawer) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    if (backdrop) backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('active');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  // Automatically close drawer when clicking any link
  const drawerLinks = drawer.querySelectorAll('a');
  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Esc key listener
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/* ----------------------------------------------------------------------------
   4. CUSTOM DESKTOP CURSOR (CHAI DROP TRAIL)
   ---------------------------------------------------------------------------- */
function initCustomCursor() {
  // Disable on mobile/touch screens or if reduced motion is requested
  if (window.matchMedia('(hover: none) or (pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'custom-cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'custom-cursor-ring';

  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mouseX = -100;
  let mouseY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
    ring.style.left = `${mouseX}px`;
    ring.style.top = `${mouseY}px`;
  }, { passive: true });

  // Cursor hover state on interactive links and buttons
  const interactives = document.querySelectorAll('a, button, input, textarea, select, .signature-card-item, .gallery-card');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.transform = 'translate(-50%, -50%) scale(1.6)';
      ring.style.borderColor = 'var(--color-maroon)';
      dot.style.backgroundColor = 'var(--color-saffron)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.transform = 'translate(-50%, -50%) scale(1)';
      ring.style.borderColor = 'var(--color-chai)';
      dot.style.backgroundColor = 'var(--color-marigold)';
    });
  });
}

/* ----------------------------------------------------------------------------
   5. AMBIENT SITAR / LO-FI YOUTUBE AUDIO
   ----------------------------------------------------------------------------
   CAFE OWNER: To change the ambient track, replace the VIDEO_ID below
   with any YouTube video ID. The video ID is the part after "v=" or
   after "youtu.be/" in a YouTube URL.
   ---------------------------------------------------------------------------- */
function initAmbientAudio() {
  const audioBtn = document.getElementById('ambient-audio-toggle');
  if (!audioBtn) return;

  /* ---- CHANGE THIS to swap the ambient track ---- */
  const YOUTUBE_VIDEO_ID = 'HLpJDxtGuhE';
  /* ------------------------------------------------ */

  let player = null;
  let isPlaying = false;
  let ytReady = false;

  // Load YouTube IFrame API once
  if (!window.YT) {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  }

  // Hidden container for the YT player
  let playerDiv = document.getElementById('yt-ambient-player');
  if (!playerDiv) {
    playerDiv = document.createElement('div');
    playerDiv.id = 'yt-ambient-player';
    playerDiv.style.cssText = 'position:fixed;top:-9999px;left:-9999px;width:1px;height:1px;pointer-events:none;opacity:0;';
    document.body.appendChild(playerDiv);
  }

  function createPlayer() {
    player = new YT.Player('yt-ambient-player', {
      videoId: YOUTUBE_VIDEO_ID,
      playerVars: {
        autoplay: 0,
        loop: 1,
        playlist: YOUTUBE_VIDEO_ID,  // Required for loop to work
        controls: 0,
        disablekb: 1,
        modestbranding: 1,
        rel: 0,
        fs: 0,
        origin: window.location.origin
      },
      events: {
        onReady: () => {
          ytReady = true;
          player.setVolume(35);  // Ambient-level volume (0-100)
        },
        onStateChange: (e) => {
          // If video ends and loop didn't trigger, restart
          if (e.data === YT.PlayerState.ENDED) {
            player.seekTo(0);
            player.playVideo();
          }
        }
      }
    });
  }

  // Wait for YT API to load, then create player
  if (window.YT && window.YT.Player) {
    createPlayer();
  } else {
    window.onYouTubeIframeAPIReady = createPlayer;
  }

  const startMusic = () => {
    if (ytReady && player) {
      player.setVolume(35);
      player.playVideo();
      isPlaying = true;
      audioBtn.classList.add('playing');
      audioBtn.setAttribute('aria-pressed', 'true');
      const label = audioBtn.querySelector('.audio-label');
      if (label) label.textContent = 'Ambient: On';
    }
  };

  const stopMusic = () => {
    if (player) {
      player.pauseVideo();
    }
    isPlaying = false;
    audioBtn.classList.remove('playing');
    audioBtn.setAttribute('aria-pressed', 'false');
    const label = audioBtn.querySelector('.audio-label');
    if (label) label.textContent = 'Sitar Ambiance';
  };

  audioBtn.addEventListener('click', () => {
    if (!isPlaying) {
      startMusic();
    } else {
      stopMusic();
    }
  });
}

/* ----------------------------------------------------------------------------
   6. HERO 3D KULHAD PARALLAX MOTION
   ---------------------------------------------------------------------------- */
function initHeroParallax() {
  const stage = document.querySelector('.hero-visual-stage');
  const wrapper = document.querySelector('.kulhad-3d-wrapper');
  if (!stage || !wrapper) return;

  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotX = (y / (rect.height / 2)) * -14;
    const rotY = (x / (rect.width / 2)) * 14;

    wrapper.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  stage.addEventListener('mouseleave', () => {
    wrapper.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
}

/* ----------------------------------------------------------------------------
   7. SIGNATURE DISHES CAROUSEL (DRAG, SWIPE, PREV/NEXT, 3D FLIP)
   ---------------------------------------------------------------------------- */
function initSignatureCarousel() {
  const track = document.getElementById('signature-carousel-track');
  const prevBtn = document.getElementById('carousel-prev-btn');
  const nextBtn = document.getElementById('carousel-next-btn');
  const dotsContainer = document.getElementById('carousel-dots');
  if (!track) return;

  const cards = track.querySelectorAll('.signature-card-item');
  if (cards.length === 0) return;

  let currentIndex = 0;
  let startX = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let isDragging = false;

  // Determine cards per view based on viewport width
  const getCardsPerView = () => {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const maxIndex = () => Math.max(0, cards.length - getCardsPerView());

  // Generate indicator dots
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    const numDots = maxIndex() + 1;
    for (let i = 0; i < numDots; i++) {
      const dot = document.createElement('button');
      dot.className = `carousel-dot ${i === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  const updateDots = () => {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  };

  const updateTrackPosition = () => {
    const cardWidth = cards[0].offsetWidth + 28; // card width + gap
    const offset = currentIndex * cardWidth;
    track.style.transform = `translateX(-${offset}px)`;
    updateDots();
  };

  const goToSlide = (index) => {
    currentIndex = Math.max(0, Math.min(index, maxIndex()));
    updateTrackPosition();
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentIndex >= maxIndex()) {
        goToSlide(0);
      } else {
        goToSlide(currentIndex + 1);
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentIndex <= 0) {
        goToSlide(maxIndex());
      } else {
        goToSlide(currentIndex - 1);
      }
    });
  }

  // Touch Swipe Gestures
  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        goToSlide(currentIndex + 1);
      } else {
        goToSlide(currentIndex - 1);
      }
    }
  }, { passive: true });

  // Tap or Click card to flip for mobile
  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't trigger if clicked a button
      if (e.target.tagName.toLowerCase() === 'button' || e.target.closest('button')) return;
      card.classList.toggle('flipped');
    });
  });

  window.addEventListener('resize', () => {
    currentIndex = Math.min(currentIndex, maxIndex());
    updateTrackPosition();
  });
}

/* ----------------------------------------------------------------------------
   8. TESTIMONIALS SLIDER
   -------------------------------------------------------------------------- */
const TESTIMONIALS_DATA = [
  {
    quote: "“Chai & Chronicles is where I finished writing my first poetry manuscript. The aroma of roasted cardamom, the warmth of the kulhad, and the quiet rain against the jharokha window make it pure magic.”",
    author: "Meera Kulkarni",
    role: "Poet & Literature Professor, Pune",
    initials: "MK"
  },
  {
    quote: "“The Masala Chai and Maska Bun remind me of 1970s Bombay. Finding such authentic kulhad chai and quiet library corners in the middle of the city is an absolute blessing.”",
    author: "Dr. Arvind Deshmukh",
    role: "Heritage Historian & Chronicler",
    initials: "AD"
  },
  {
    quote: "“The open mic nights here have the warmest crowd in town. You come for a cup of ginger chai and leave with five new friends and a borrowed book.”",
    author: "Tanvi Sharma",
    role: "Acoustic Songwriter & Regular",
    initials: "TS"
  }
];

function initTestimonialsSlider() {
  const container = document.getElementById('testimonials-slider-content');
  const prevBtn = document.getElementById('testi-prev-btn');
  const nextBtn = document.getElementById('testi-next-btn');
  if (!container) return;

  let current = 0;

  const render = (index) => {
    const item = TESTIMONIALS_DATA[index];
    container.style.opacity = '0';
    container.style.transform = 'translateY(12px)';

    setTimeout(() => {
      container.innerHTML = `
        <div class="postcard-stamp">
          POST CARD<br>15 PAISE
        </div>
        <p class="testimonial-quote">${item.quote}</p>
        <div class="testimonial-author-row">
          <div class="author-avatar-initials">${item.initials}</div>
          <div class="author-info">
            <h4>${item.author}</h4>
            <span>${item.role}</span>
          </div>
        </div>
      `;
      container.style.transition = 'all 0.4s ease';
      container.style.opacity = '1';
      container.style.transform = 'translateY(0)';
    }, 200);
  };

  render(0);

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      current = (current + 1) % TESTIMONIALS_DATA.length;
      render(current);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      current = (current - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length;
      render(current);
    });
  }
}

/* ----------------------------------------------------------------------------
   9. GALLERY LIGHTBOX MODAL (gallery.html)
   -------------------------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById('gallery-lightbox');
  if (!modal) return;

  const mainImg = modal.querySelector('.lightbox-main-img');
  const captionEl = modal.querySelector('.lightbox-caption');
  const closeBtn = modal.querySelector('.lightbox-close-btn');
  const prevBtn = modal.querySelector('.lightbox-prev');
  const nextBtn = modal.querySelector('.lightbox-next');
  const galleryItems = document.querySelectorAll('.gallery-card');

  if (galleryItems.length === 0) return;

  let currentIndex = 0;
  const items = Array.from(galleryItems).map(card => {
    const img = card.querySelector('img');
    const title = card.querySelector('h4')?.textContent || '';
    const desc = card.querySelector('p')?.textContent || '';
    return {
      src: img?.getAttribute('src') || '',
      caption: `${title} — ${desc}`
    };
  });

  const openLightbox = (index) => {
    currentIndex = index;
    updateLightbox();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  const updateLightbox = () => {
    const item = items[currentIndex];
    if (mainImg) mainImg.src = item.src;
    if (captionEl) captionEl.textContent = item.caption;
  };

  galleryItems.forEach((card, idx) => {
    card.addEventListener('click', () => openLightbox(idx));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % items.length;
      updateLightbox();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + items.length) % items.length;
      updateLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') {
      currentIndex = (currentIndex + 1) % items.length;
      updateLightbox();
    }
    if (e.key === 'ArrowLeft') {
      currentIndex = (currentIndex - 1 + items.length) % items.length;
      updateLightbox();
    }
  });
}

/* ----------------------------------------------------------------------------
   10. CONTACT & TABLE RESERVATION FORM
   -------------------------------------------------------------------------- */
function initReservationForm() {
  const form = document.getElementById('cafe-reservation-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="name"]')?.value || '';
    const phone = form.querySelector('[name="phone"]')?.value || '';
    const email = form.querySelector('[name="email"]')?.value || '';
    const guests = form.querySelector('[name="guests"]')?.value || '2';
    const date = form.querySelector('[name="date"]')?.value || '';
    const time = form.querySelector('[name="time"]')?.value || '';
    const seating = form.querySelector('[name="seating"]')?.value || 'Any';
    const notes = form.querySelector('[name="notes"]')?.value || '';

    // Create readable message for WhatsApp or mailto
    const textMsg = `Namaste Chai & Chronicles!\nI would like to reserve a table:\n• Name: ${name}\n• Phone: ${phone}\n• Email: ${email}\n• Guests: ${guests}\n• Date: ${date} at ${time}\n• Seating: ${seating}\n• Notes: ${notes || 'None'}`;

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.textContent = 'Preparing Your Reservation...';
      submitBtn.disabled = true;
    }

    // Friendly feedback message
    setTimeout(() => {
      form.innerHTML = `
        <div style="text-align: center; padding: 40px 10px;">
          <div style="font-size: 3rem; margin-bottom: 16px;">☕</div>
          <h3 style="color: var(--color-maroon); margin-bottom: 12px;">Shukriya, ${name}!</h3>
          <p style="color: var(--color-text-muted); margin-bottom: 24px; font-family: var(--font-quote); font-size: 1.1rem;">
            Your table reservation for <strong>${guests} guests</strong> on <strong>${date} at ${time}</strong> has been received. A storyteller host will confirm shortly.
          </p>
          <a href="https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encodeURIComponent(textMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="display: inline-flex;">
            Confirm Instantly via WhatsApp
          </a>
        </div>
      `;
    }, 600);
  });
}
