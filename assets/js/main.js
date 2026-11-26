$(function () {
  'use strict';

  /* =========================================================================
     0. Smooth Preloader Progress & Dismiss
     ========================================================================= */
  const $preloader = $('#ecpPreloader');
  const $loaderBar = $('#ecpLoaderBar');
  if ($preloader.length) {
    setTimeout(function () {
      $loaderBar.css('width', '65%');
    }, 40);
    setTimeout(function () {
      $loaderBar.css('width', '100%');
    }, 260);
    setTimeout(function () {
      $preloader.addClass('is-done');
    }, 560);
  }

  /* =========================================================================
     1. Custom Green Dot & Outer Ring Cursor Follower
     ========================================================================= */
  const $dot = $('#ecpCursorDot');
  const $ring = $('#ecpCursorRing');
  if ($dot.length && $ring.length && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    $(document).on('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      $dot.css({ left: mouseX + 'px', top: mouseY + 'px' });
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      $ring.css({ left: ringX + 'px', top: ringY + 'px' });
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    $(document).on('mouseenter', 'a, button, .ecp-bento-card, .ecp-video-thumb-card, .ecp-feature-video, .ecp-product-card', function () {
      $('body').addClass('cursor-hover');
    });
    $(document).on('mouseleave', 'a, button, .ecp-bento-card, .ecp-video-thumb-card, .ecp-feature-video, .ecp-product-card', function () {
      $('body').removeClass('cursor-hover');
    });
  }

  /* =========================================================================
     2. Bi-Directional Scroll-Reveal System (Scroll Down AND Scroll Up!)
     ========================================================================= */
  const revealEls = Array.from(document.querySelectorAll('.ecp-reveal'));

  function syncVisibleReveals() {
    const vh = window.innerHeight || 900;
    revealEls.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      const delay = Math.min(200, parseInt(el.getAttribute('data-delay') || '0', 10));
      if (rect.top < vh - 12 && rect.bottom > 12) {
        el.style.transitionDelay = delay > 0 ? delay + 'ms' : '0ms';
        el.classList.add('is-visible');
        el.classList.remove('from-above');
      } else {
        el.style.transitionDelay = '0ms';
        el.classList.remove('is-visible');
        if (rect.bottom <= 12) {
          el.classList.add('from-above');
        } else {
          el.classList.remove('from-above');
        }
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          const el = entry.target;
          const delay = Math.min(200, parseInt(el.getAttribute('data-delay') || '0', 10));
          if (entry.isIntersecting) {
            el.style.transitionDelay = delay > 0 ? delay + 'ms' : '0ms';
            el.classList.add('is-visible');
            el.classList.remove('from-above');
          } else {
            el.style.transitionDelay = '0ms';
            el.classList.remove('is-visible');
            if (entry.boundingClientRect.top < 0) {
              el.classList.add('from-above');
            } else {
              el.classList.remove('from-above');
            }
          }
        });
      },
      { threshold: 0.01, rootMargin: '20px 0px -10px 0px' }
    );
    revealEls.forEach(function (el) {
      revealObs.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* =========================================================================
     3. Continuous Scroll-Linked Parallax for Background SVGs & Dividers
     ========================================================================= */
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let parallaxTicking = false;

  function updateParallax() {
    parallaxTicking = false;
    if (reducedMotion) return;
    const vh = window.innerHeight || 900;
    const sy = window.scrollY || window.pageYOffset;

    parallaxEls.forEach(function (el) {
      const speed = parseFloat(el.getAttribute('data-parallax') || '0.15');
      const mode = el.getAttribute('data-parallax-mode') || 'y';
      const rect = el.getBoundingClientRect();
      const centerOffset = rect.top + rect.height / 2 - vh / 2;

      if (mode === 'rotate') {
        el.style.transform = 'rotate(' + (sy * speed).toFixed(2) + 'deg)';
      } else if (mode === 'scale') {
        const progress = Math.max(-1, Math.min(1, centerOffset / vh));
        const scaleVal = 1 + (1 - Math.abs(progress)) * speed;
        el.style.transform = 'scale(' + scaleVal.toFixed(3) + ')';
      } else {
        const shift = -(centerOffset * speed);
        el.style.transform = 'translate3d(0, ' + shift.toFixed(1) + 'px, 0)';
      }
    });
  }

  function requestParallax() {
    if (!parallaxTicking) {
      parallaxTicking = true;
      requestAnimationFrame(updateParallax);
    }
  }

  /* =========================================================================
     3B. Scroll-Fill Two-Tone Section Titles (Reference Image 2)
     ========================================================================= */
  const fillTitles = Array.from(document.querySelectorAll('.ecp-scroll-fill-title'));

  function updateScrollFillTitles() {
    if (reducedMotion || !fillTitles.length) return;
    const vh = window.innerHeight || 900;
    fillTitles.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      // Progress 0 when entering bottom (0.92 * vh), 1 when reaching upper-mid (0.35 * vh)
      const raw = (vh * 0.92 - rect.top) / (vh * 0.57);
      const clamped = Math.max(0, Math.min(1, raw));
      const pos = (1 - clamped) * 100;
      el.style.setProperty('--fill-pos', pos.toFixed(1) + '%');
    });
  }

  /* =========================================================================
     3C. FAQ Accordion Active-Green Card Sync (Reference Image 1)
     ========================================================================= */
  $('#econsFaqAccordion')
    .on('show.bs.collapse', function (e) {
      $(e.target).closest('.accordion-item').addClass('is-open');
    })
    .on('hide.bs.collapse', function (e) {
      $(e.target).closest('.accordion-item').removeClass('is-open');
    });

  /* =========================================================================
     4. Product Carousel (Swiper) + Smooth Category Filtering
     ========================================================================= */
  const productSwiper = new Swiper('.productSwiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    speed: 650,
    loop: false,
    navigation: {
      nextEl: '.product-next',
      prevEl: '.product-prev',
    },
    breakpoints: {
      576: { slidesPerView: 2 },
      992: { slidesPerView: 3 },
      1200: { slidesPerView: 4 },
    },
  });

  function applyProductFilter(filterVal) {
    $('#productFilters .ecp-filter-btn').removeClass('active');
    $('#productFilters .ecp-filter-btn[data-filter="' + filterVal + '"]').addClass('active');

    const $track = $('#productSliderTrack');
    $track.stop(true, true).fadeTo(150, 0.25, function () {
      $track.children('.swiper-slide').each(function () {
        const cat = $(this).data('category');
        if (filterVal === 'all' || cat === filterVal) {
          $(this).show();
        } else {
          $(this).hide();
        }
      });
      productSwiper.update();
      productSwiper.slideTo(0, 400);
      $track.fadeTo(220, 1);
    });
  }

  $('#productFilters').on('click', '.ecp-filter-btn', function () {
    applyProductFilter($(this).data('filter'));
  });

  $('.filter-jump').on('click', function () {
    const filterVal = $(this).data('filter');
    if (filterVal) {
      applyProductFilter(filterVal);
    }
  });

  $('.quote-product-btn').on('click', function () {
    const productName = $(this).data('product');
    const $topic = $('#contactTopic');
    if ($topic.find('option[value="' + productName + '"]').length) {
      $topic.val(productName);
    } else {
      $topic.val('Product Inquiry / Bulk Order');
    }
    $('#contactMessage').val(
      'Hello Econs Crop Protection team, please share dosage recommendations, pack sizes, and dealer pricing for ' +
        productName +
        '.'
    );
    $('html, body').animate({ scrollTop: $('#contact').offset().top - 80 }, 550);
    setTimeout(function () {
      $('#contactName').trigger('focus');
    }, 560);
  });

  /* =========================================================================
     5. Testimonial Split Slider (Swiper)
     ========================================================================= */
  new Swiper('.testimonialSwiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    speed: 700,
    loop: true,
    autoplay: {
      delay: 6000,
      disableOnInteraction: true,
    },
    navigation: {
      nextEl: '.testimonial-next',
      prevEl: '.testimonial-prev',
    },
  });

  /* =========================================================================
     6. Circular SVG Progress Rings & Animated Number Counters
     ========================================================================= */
  function checkRings() {
    const $rings = $('#aboutRings');
    if (!$rings.length) return;
    const top = $rings.offset().top;
    const bottom = top + $rings.outerHeight();
    const winTop = $(window).scrollTop();
    const winBottom = winTop + $(window).height();
    const circumference = 2 * Math.PI * 32;

    if (winBottom >= top + 30 && winTop <= bottom) {
      $('.ecp-ring-progress').each(function () {
        const pct = Number($(this).data('percent')) || 0;
        const offset = circumference - (pct / 100) * circumference;
        $(this).css({ 'stroke-dasharray': circumference, 'stroke-dashoffset': offset });
      });
    } else {
      $('.ecp-ring-progress').css({ 'stroke-dasharray': circumference, 'stroke-dashoffset': circumference });
    }
  }

  let countersAnimated = false;
  function animateCounters() {
    if (countersAnimated) return;
    const $stats = $('#statsCounters');
    if (!$stats.length) return;
    const top = $stats.offset().top;
    const winBottom = $(window).scrollTop() + $(window).height();
    if (winBottom >= top + 40) {
      countersAnimated = true;
      $('#statsCounters .counter-num').each(function () {
        const $el = $(this);
        const target = Number($el.data('target')) || 0;
        $({ val: 0 }).animate(
          { val: target },
          {
            duration: 1300,
            easing: 'swing',
            step: function () {
              $el.text(Math.floor(this.val).toLocaleString());
            },
            complete: function () {
              $el.text(target.toLocaleString());
            },
          }
        );
      });
    }
  }

  /* =========================================================================
     7. Scroll Progress Bar, Sticky Header, Scrollspy & Back-to-Top
     ========================================================================= */
  const sectionIds = ['#home', '#about', '#solutions', '#products', '#process', '#trials', '#contact'];

  function handleScroll() {
    const scrollPos = $(window).scrollTop();
    const docHeight = $(document).height() - $(window).height();
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollPos / docHeight) * 100)) : 0;
    $('#ecpScrollProgress').css('width', progress + '%');

    if (scrollPos > 40) {
      $('.ecp-header').addClass('is-scrolled');
    } else {
      $('.ecp-header').removeClass('is-scrolled');
    }

    requestParallax();
    updateScrollFillTitles();
    syncVisibleReveals();
    checkRings();
    animateCounters();

    if (scrollPos > 420) {
      $('#backToTop').addClass('show');
    } else {
      $('#backToTop').removeClass('show');
    }

    let current = '#home';
    sectionIds.forEach(function (id) {
      const $sec = $(id);
      if ($sec.length && scrollPos >= $sec.offset().top - 150) {
        current = id;
      }
    });
    $('.ecp-nav-links .nav-link').removeClass('active');
    $('.ecp-nav-links .nav-link[href="' + current + '"]').addClass('active');
  }

  $(window).on('scroll', handleScroll);
  handleScroll();

  $('#backToTop').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 550);
  });

  $('.ecp-nav-links .nav-link').on('click', function () {
    const $navCollapse = $('#ecpMainNav');
    if ($navCollapse.hasClass('show')) {
      bootstrap.Collapse.getOrCreateInstance($navCollapse[0]).hide();
    }
  });

  /* =========================================================================
     8. Field Trials Bento Gallery Lightbox
     ========================================================================= */
  $('.ecp-bento-card').on('click', function () {
    const imgSrc = $(this).data('img');
    const title = $(this).data('title');
    $('#galleryModalImg').attr('src', imgSrc);
    $('#galleryModalTitle').text(title);
    bootstrap.Modal.getOrCreateInstance(document.getElementById('galleryModal')).show();
  });

  /* =========================================================================
     9. Contact & Newsletter Interactive Form Validation
     ========================================================================= */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    const name = $.trim($('#contactName').val());
    const email = $.trim($('#contactEmail').val());
    const phone = $.trim($('#contactPhone').val());
    const msg = $.trim($('#contactMessage').val());
    const $status = $('#contactStatus');

    if (!name || !email || !phone || !msg) {
      $status.removeClass('text-success').addClass('text-danger').text('Please fill in all required fields.');
      return;
    }

    $status
      .removeClass('text-danger')
      .addClass('text-success')
      .html(
        '<i class="bi bi-check-circle-fill me-1"></i> Thank you, ' +
          $('<div>').text(name).html() +
          '! Econs Crop Protection Pvt. Ltd. will contact you within 24 hours.'
      );
    this.reset();
  });

  $('#newsletterForm').on('submit', function (e) {
    e.preventDefault();
    const email = $.trim($('#newsletterEmail').val());
    const agreed = $('#newsletterTerms').is(':checked');
    const $status = $('#newsletterStatus');

    if (!email || !agreed) {
      $status.removeClass('text-success').addClass('text-warning').text('Enter a valid email and agree to the terms.');
      return;
    }

    $status
      .removeClass('text-warning')
      .addClass('text-success')
      .html('<i class="bi bi-check-circle-fill me-1"></i> Subscribed! Seasonal crop nutrition &amp; spray bulletins are on the way.');
    this.reset();
  });
});
