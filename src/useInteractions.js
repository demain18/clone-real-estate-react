import { useEffect } from 'react';

export default function useInteractions() {
  useEffect(() => {
    // ===== Navbar Scroll Effect =====
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scrollTop');

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (navbar) navbar.classList.toggle('scrolled', scrollY > 50);
      if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', scrollY > 600);

      // Active Nav Link
      document.querySelectorAll('section[id]').forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) {
          link.classList.toggle('active', scrollY + 200 >= top && scrollY + 200 < top + height);
        }
      });

      // Parallax
      const heroImage = document.querySelector('.hero-image');
      if (heroImage && scrollY < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrollY * 0.15}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // ===== Mobile Menu =====
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    const toggleMenu = () => {
      hamburger?.classList.toggle('active');
      navLinks?.classList.toggle('open');
    };

    hamburger?.addEventListener('click', toggleMenu);

    navLinks?.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navLinks?.classList.remove('open');
      });
    });

    // ===== Scroll Animation =====
    const animObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => entry.target.classList.add('animated'), parseInt(delay));
          animObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('[data-animate]').forEach(el => animObserver.observe(el));

    // ===== Stats Slot-Roll =====
    function buildSlotRoll(element) {
      const finalText = element.dataset.target;
      const formatted = Number(finalText).toLocaleString('ko-KR');
      element.textContent = '';
      element.classList.add('slot-ready');

      [...formatted].forEach((char, i) => {
        if (char === ',') {
          const comma = document.createElement('span');
          comma.className = 'slot-comma';
          comma.textContent = ',';
          element.appendChild(comma);
          return;
        }
        const digit = parseInt(char);
        const wrapper = document.createElement('span');
        wrapper.className = 'slot-digit';
        const strip = document.createElement('span');
        strip.className = 'slot-strip';

        for (let n = 0; n <= 9; n++) {
          const num = document.createElement('span');
          num.textContent = n;
          strip.appendChild(num);
        }
        const last = document.createElement('span');
        last.textContent = digit;
        strip.appendChild(last);

        wrapper.appendChild(strip);
        element.appendChild(wrapper);

        const translateVal = (10 / 11) * 100;
        const delay = i * 100;
        const duration = 1400 + i * 180;

        setTimeout(() => {
          strip.style.transition = `transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)`;
          strip.style.transform = `translateY(-${translateVal}%)`;
        }, delay);
      });
    }

    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          buildSlotRoll(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number[data-target]').forEach(el => statsObserver.observe(el));

    // ===== Gallery Slider =====
    const gallery = document.getElementById('gallery');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressBar = document.getElementById('galleryProgress');
    let galleryPosition = 0;

    if (gallery && prevBtn && nextBtn && progressBar) {
      const galleryItems = gallery.querySelectorAll('.gallery-item');
      const totalSlides = galleryItems.length;

      const getSlidesVisible = () => {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 992) return 2;
        return 3;
      };

      const updateGallery = () => {
        const slidesVisible = getSlidesVisible();
        const maxPosition = Math.max(0, totalSlides - slidesVisible);
        galleryPosition = Math.min(galleryPosition, maxPosition);
        const itemWidth = gallery.parentElement.offsetWidth / slidesVisible;
        gallery.style.transform = `translateX(-${galleryPosition * itemWidth}px)`;
        progressBar.style.width = `${Math.min(((galleryPosition + slidesVisible) / totalSlides) * 100, 100)}%`;
      };

      prevBtn.addEventListener('click', () => { if (galleryPosition > 0) { galleryPosition--; updateGallery(); } });
      nextBtn.addEventListener('click', () => {
        const maxPos = Math.max(0, totalSlides - getSlidesVisible());
        if (galleryPosition < maxPos) { galleryPosition++; updateGallery(); }
      });
      window.addEventListener('resize', updateGallery);
      updateGallery();

      let touchStartX = 0;
      gallery.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
      gallery.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) { diff > 0 ? nextBtn.click() : prevBtn.click(); }
      }, { passive: true });
    }

    // ===== Testimonial Slider =====
    const testimonialTrack = document.getElementById('testimonialTrack');
    const testimonialDots = document.getElementById('testimonialDots');
    const testimonialSlider = document.getElementById('testimonialSlider');

    if (testimonialTrack && testimonialDots) {
      const testimonialCards = testimonialTrack.querySelectorAll('.testimonial-card');
      let testimonialIndex = 0;

      const getCardsPerView = () => window.innerWidth <= 992 ? 1 : 2;

      const updateTestimonial = () => {
        const cpv = getCardsPerView();
        const cardWidth = testimonialCards[0].offsetWidth + 24;
        testimonialTrack.style.transform = `translateX(-${testimonialIndex * cardWidth * cpv}px)`;
        testimonialDots.querySelectorAll('.dot').forEach((dot, i) => {
          dot.classList.toggle('active', i === testimonialIndex);
        });
      };

      const createDots = () => {
        const totalDots = Math.ceil(testimonialCards.length / getCardsPerView());
        testimonialDots.innerHTML = '';
        for (let i = 0; i < totalDots; i++) {
          const dot = document.createElement('button');
          dot.classList.add('dot');
          if (i === 0) dot.classList.add('active');
          dot.addEventListener('click', () => { testimonialIndex = i; updateTestimonial(); });
          testimonialDots.appendChild(dot);
        }
      };

      createDots();
      window.addEventListener('resize', () => { createDots(); updateTestimonial(); });

      let autoSlide = setInterval(() => {
        const totalDots = Math.ceil(testimonialCards.length / getCardsPerView());
        testimonialIndex = (testimonialIndex + 1) % totalDots;
        updateTestimonial();
      }, 5000);

      testimonialSlider?.addEventListener('mouseenter', () => clearInterval(autoSlide));
      testimonialSlider?.addEventListener('mouseleave', () => {
        autoSlide = setInterval(() => {
          const totalDots = Math.ceil(testimonialCards.length / getCardsPerView());
          testimonialIndex = (testimonialIndex + 1) % totalDots;
          updateTestimonial();
        }, 5000);
      });
    }

    // ===== Contact Form =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn');
        const originalText = btn.textContent;
        btn.textContent = '전송 중...'; btn.style.opacity = '0.7'; btn.disabled = true;
        setTimeout(() => {
          btn.textContent = '전송 완료!'; btn.style.background = '#c8a97e'; btn.style.color = '#fff';
          setTimeout(() => {
            contactForm.reset(); btn.textContent = originalText;
            btn.style.opacity = '1'; btn.style.background = ''; btn.style.color = ''; btn.disabled = false;
          }, 2000);
        }, 1500);
      });
    }

    // ===== FAQ Accordion =====
    document.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
      });
    });

    // ===== Smooth Scroll =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
        }
      });
    });

    // ===== Magnetic hover =====
    document.querySelectorAll('.why-card, .featured-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
        card.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
}
