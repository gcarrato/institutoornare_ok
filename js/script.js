/* =========================================================
   Instituto Ornare — script.js
   HTML5 + CSS3 + JavaScript Vanilla (sem frameworks)
   ========================================================= */
   (function () {
    'use strict';
  
    var $ = function (s, c) { return (c || document).querySelector(s); };
    var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
    /* =======================================================
       CONFIGURAÇÃO GERAL — edite apenas aqui
       ======================================================= */
    var CONFIG = {
      instagramUser: 'drafabiaornare',
      instagramUrl: 'https://www.instagram.com/institutofabiaornare'
    };
  
    /* Vídeos dos depoimentos.
       title = nome que aparece abaixo do vídeo | desc = procedimento realizado.
       Edite os textos de cada linha para distinguir um vídeo do outro. */
    var VIDEOS = [
      { title: 'Depoimento 01', desc: 'Nome do procedimento', poster: 'img/icone_videos.jpg', video: 'videos/video_0.mp4' },
      { title: 'Depoimento 02', desc: 'Nome do procedimento', poster: 'img/icone_videos.jpg', video: 'videos/video_01.mp4' },
      { title: 'Depoimento 03', desc: 'Nome do procedimento', poster: 'img/icone_videos.jpg', video: 'videos/video_02.mp4' },
      { title: 'Depoimento 04', desc: 'Nome do procedimento', poster: 'img/icone_videos.jpg', video: 'videos/video_03.mp4' },
      { title: 'Depoimento 05', desc: 'Nome do procedimento', poster: 'img/icone_videos.jpg', video: 'videos/video_04.mp4' },
      { title: 'Depoimento 06', desc: 'Nome do procedimento', poster: 'img/icone_videos.jpg', video: 'videos/video_05.mp4' },
      { title: 'Depoimento 07', desc: 'Nome do procedimento', poster: 'img/icone_videos.jpg', video: 'videos/video_06.mp4' },
      { title: 'Depoimento 08', desc: 'Nome do procedimento', poster: 'img/icone_videos.jpg', video: 'videos/video_07.mp4' },
      { title: 'Depoimento 09', desc: 'Nome do procedimento', poster: 'img/icone_videos.jpg', video: 'videos/video_08.mp4' },
    ];
  
    /* =======================================================
       ANO NO RODAPÉ
       ======================================================= */
    var yearEl = $('#year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  
    /* =======================================================
       HEADER + BOTÃO VOLTAR AO TOPO
       ======================================================= */
    var header = $('#header');
    var toTop = $('#toTop');
    var onScroll = function () {
      if (header) header.classList.toggle('scrolled', window.scrollY > 40);
      if (toTop) toTop.classList.toggle('visible', window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (toTop) toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  
    /* =======================================================
       MENU MOBILE
       ======================================================= */
    var hamburger = $('#hamburger');
    var mobileMenu = $('#mobileMenu');
    var backdrop = $('#menuBackdrop');
  
    var toggleMenu = function (open) {
      if (!mobileMenu) return;
      var isOpen = (typeof open === 'boolean') ? open : !mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open', isOpen);
      if (header) header.classList.toggle('menu-open', isOpen);
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      hamburger.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      if (backdrop) backdrop.hidden = !isOpen;
      document.body.classList.toggle('no-scroll', isOpen);
    };
  
    if (hamburger) hamburger.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      toggleMenu();
    });
    if (backdrop) backdrop.addEventListener('click', function () { toggleMenu(false); });
    $$('#mobileMenu a').forEach(function (a) {
      a.addEventListener('click', function () { toggleMenu(false); });
    });
  
    // Reset ao passar para desktop
    var desktopMQ = window.matchMedia('(min-width:1181px)');
    var handleMQ = function (mq) { if (mq.matches) toggleMenu(false); };
    if (desktopMQ.addEventListener) desktopMQ.addEventListener('change', handleMQ);
    else if (desktopMQ.addListener) desktopMQ.addListener(handleMQ);
  
  
    /* =======================================================
       SCROLL SPY
       ======================================================= */
    var sections = $$('section[id]');
    var navLinks = $$('.nav-link');
    var spy = function () {
      var y = window.scrollY + 160;
      var current = sections.length ? sections[0].id : '';
      sections.forEach(function (s) { if (s.offsetTop <= y) current = s.id; });
      navLinks.forEach(function (l) {
        l.classList.toggle('active', l.getAttribute('href') === '#' + current);
      });
    };
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  
    /* =======================================================
       REVEAL ON SCROLL
       ======================================================= */
    var observeReveal = function (el) { revealIO.observe(el); };
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    $$('.reveal').forEach(observeReveal);
  
    /* =======================================================
       TEXTO COLAPSÁVEL — Instituto Fábia Ornare
       ======================================================= */
    var aboutText = $('#aboutText');
    var aboutToggle = $('#aboutToggle');
    if (aboutText && aboutToggle) {
      var aboutLabel = $('.about-toggle-label', aboutToggle);
      var isExpanded = false;
  
      var setExpanded = function (expanded) {
        isExpanded = expanded;
        if (expanded) {
          aboutText.classList.remove('is-collapsed');
          aboutText.style.maxHeight = aboutText.scrollHeight + 'px';
          aboutLabel.textContent = 'Mostrar menos';
        } else {
          aboutText.classList.add('is-collapsed');
          aboutText.style.maxHeight = '';
          aboutLabel.textContent = 'Saiba +';
        }
        aboutToggle.setAttribute('aria-expanded', String(expanded));
      };
  
      aboutToggle.addEventListener('click', function () {
        setExpanded(!isExpanded);
      });
  
      var resizeTimer;
      window.addEventListener('resize', function () {
        if (!isExpanded) return;
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          aboutText.style.maxHeight = aboutText.scrollHeight + 'px';
        }, 150);
      }, { passive: true });
    }
  
    /* =======================================================
       HERO SLIDER
       ======================================================= */
    var slides = $$('#heroSlider .slide');
    var heroDots = $('#heroDots');
    var currentSlide = 0;
    var slideTimer = null;
  
    if (slides.length && heroDots) {
      slides.forEach(function (_, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Ir para o slide ' + (i + 1));
        if (i === 0) b.classList.add('active');
        b.addEventListener('click', function () { goToSlide(i); });
        heroDots.appendChild(b);
      });
    }
    var heroDotEls = $$('#heroDots button');
  
    function goToSlide(i) {
      if (!slides.length) return;
      slides[currentSlide].classList.remove('active');
      if (heroDotEls[currentSlide]) heroDotEls[currentSlide].classList.remove('active');
      currentSlide = (i + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
      if (heroDotEls[currentSlide]) heroDotEls[currentSlide].classList.add('active');
      restartHero();
    }
    function restartHero() {
      clearInterval(slideTimer);
      if (!reduceMotion && slides.length > 1) {
        slideTimer = setInterval(function () { goToSlide(currentSlide + 1); }, 6500);
      }
    }
    restartHero();
  
    /* =======================================================
       LIGHTBOX (imagens e vídeos)
       ======================================================= */
    var lightbox = $('#lightbox');
    var lbContent = $('#lightboxContent');
    var lbClose = $('#lightboxClose');
    var lastFocused = null;
  
    function openLightbox(node) {
      if (!lightbox) return;
      lastFocused = document.activeElement;
      lbContent.innerHTML = '';
      lbContent.appendChild(node);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      lbClose.focus();
    }
    function closeLightbox() {
      if (!lightbox || !lightbox.classList.contains('open')) return;
      var vid = lbContent.querySelector('video');
      if (vid) { vid.pause(); vid.removeAttribute('src'); vid.load(); }
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      lbContent.innerHTML = '';
      document.body.classList.remove('no-scroll');
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lightbox) lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeLightbox(); toggleMenu(false); }
    });
  
    function openImage(src, alt) {
      var img = document.createElement('img');
      img.src = src;
      img.alt = alt || '';
      openLightbox(img);
    }
    function openVideo(src, poster, title) {
      var v = document.createElement('video');
      v.src = src;
      if (poster) v.poster = poster;
      v.controls = true;
      v.autoplay = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.setAttribute('preload', 'metadata');
      if (title) v.setAttribute('aria-label', 'Vídeo: ' + title);
      openLightbox(v);
      var p = v.play();
      if (p && p.catch) p.catch(function () { /* autoplay bloqueado: controles disponíveis */ });
    }
  
    /* =======================================================
       POSTAGEM DO INSTAGRAM EM MODAL (Antes & Depois)
       INCORPORAR_POST = false: mostra uma foto da pasta PASTA_MODAL, com o
       mesmo nome da foto do carrossel (ex.: img/ba-1.jpg -> img/modal/ba-1.jpg).
       Se o arquivo não existir, mostra a própria foto do carrossel.
       INCORPORAR_POST = true: mostra o post pela incorporação do Instagram.
       ======================================================= */
    (function initPostModal() {
      var INCORPORAR_POST = false;
      var PASTA_MODAL = 'img/modal/';
      var links = $$('.ba-link');
      if (!links.length) return;
  
      var modal = document.createElement('div');
      modal.className = 'ig-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'igModalTitle');
      modal.hidden = true;
      modal.innerHTML =
        '<div class="ig-modal-panel">' +
          '<div class="ig-modal-header">' +
            '<span class="ig-modal-title" id="igModalTitle"></span>' +
            '<button type="button" class="ig-modal-close">Fechar <span aria-hidden="true">×</span></button>' +
          '</div>' +
          '<div class="ig-modal-body"></div>' +
          '<a class="ig-modal-external" target="_blank" rel="noopener">Abrir no Instagram</a>' +
        '</div>';
      document.body.appendChild(modal);
  
      var title = $('.ig-modal-title', modal);
      var body = $('.ig-modal-body', modal);
      var closeBtn = $('.ig-modal-close', modal);
      var external = $('.ig-modal-external', modal);
      var opener = null;
  
      function show(link) {
        var figure = link.closest('figure');
        var caption = figure && figure.querySelector('figcaption');
        var photo = figure && figure.querySelector('img');
        var content;
        if (INCORPORAR_POST || !photo) {
        var frame = document.createElement('iframe');
        frame.src = link.href.split('?')[0].replace(/\/?$/, '/') + 'embed/captioned/';
        frame.title = 'Publicação do Instagram';
        frame.setAttribute('allow', 'autoplay; encrypted-media; fullscreen; picture-in-picture');
          content = frame;
        } else {
          content = document.createElement('img');
          content.onerror = function () { this.onerror = null; this.src = photo.src; };
          content.src = PASTA_MODAL + photo.getAttribute('src').split('/').pop();
          content.alt = photo.alt;
        }
  
        title.textContent = caption ? caption.textContent.replace(/\s+/g, ' ').trim() : 'Antes & Depois';
        external.href = link.href;
        modal.setAttribute('data-tipo', content.tagName.toLowerCase());
        body.innerHTML = '';
        body.appendChild(content);
  
        opener = link;
        modal.hidden = false;
        document.body.classList.add('no-scroll');
        closeBtn.focus();
        // permite fechar com o botão "voltar" do celular/navegador
        history.pushState({ igModal: true }, '');
      }
  
      function hide() {
        if (modal.hidden) return;
        modal.hidden = true;
        body.innerHTML = '';
        document.body.classList.remove('no-scroll');
        if (opener) opener.focus({ preventScroll: true });
      }
  
      function close() {
        var pushed = history.state && history.state.igModal;
        hide();
        if (pushed) history.back();
      }
  
      links.forEach(function (link) {
        link.addEventListener('click', function (e) {
          e.stopPropagation(); // não abrir a foto ampliada junto
          if (e.ctrlKey || e.metaKey || e.shiftKey) return;
          e.preventDefault();
          show(link);
        });
      });
  
      closeBtn.addEventListener('click', close);
      modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !modal.hidden) close();
      });
      window.addEventListener('popstate', hide);
    })();
  
    /* =======================================================
       VÍDEOS DOS PROCEDIMENTOS — CARROSSEL
       ======================================================= */
    (function initVideosCarousel() {
      var root = $('#videosCarousel');
      var track = $('#videosTrack');
      var dotsWrap = $('#videosDots');
      if (!root || !track) return;
  
      var frag = document.createDocumentFragment();
      VIDEOS.forEach(function (item) {
        var slide = document.createElement('div');
        slide.className = 'carousel-slide';
  
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'video-card reveal';
        card.setAttribute('aria-label', 'Assistir vídeo: ' + item.title + ' — ' + item.desc);
        card.innerHTML =
          '<img src="' + item.poster + '" alt="" loading="lazy" />' +
          '<span class="play-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M8 5.5v13l11-6.5z"/></svg>' +
          '</span>';
        card.addEventListener('click', function () {
          openVideo(item.video, item.poster, item.title);
        });
  
        var caption = document.createElement('div');
        caption.className = 'video-caption reveal';
        caption.innerHTML =
          '<span class="video-title">' + item.title + '</span>' +
          '<span class="video-desc">' + item.desc + '</span>';
  
        slide.appendChild(card);
        slide.appendChild(caption);
        frag.appendChild(slide);
      });
      track.appendChild(frag);
      $$('.reveal', track).forEach(observeReveal);
  
      var slidesEls = $$('.carousel-slide', track);
      if (!slidesEls.length) return;
  
      var index = 0;
      var perView = 1;
      var pages = 1;
      var autoTimer = null;
  
      function computePerView() {
        var w = window.innerWidth;
        return w >= 1080 ? 3 : (w >= 700 ? 2 : 1);
      }
  
      function buildDots() {
        dotsWrap.innerHTML = '';
        for (var i = 0; i < pages; i++) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', 'Ir para o grupo de vídeos ' + (i + 1));
          (function (i) { b.addEventListener('click', function () { goTo(i); }); })(i);
          dotsWrap.appendChild(b);
        }
      }
  
      function update() {
        var offset = -(index * 100);
        track.style.transform = 'translate3d(' + offset + '%,0,0)';
        $$('button', dotsWrap).forEach(function (d, i) {
          d.classList.toggle('active', i === index);
          d.setAttribute('aria-selected', String(i === index));
        });
        slidesEls.forEach(function (s, i) {
          var visible = i >= index * perView && i < index * perView + perView;
          s.setAttribute('aria-hidden', String(!visible));
        });
      }
  
      function goTo(i) { index = (i + pages) % pages; update(); restartAuto(); }
      function next() { goTo(index + 1); }
      function prev() { goTo(index - 1); }
  
      function layout() {
        perView = computePerView();
        pages = Math.ceil(slidesEls.length / perView);
        slidesEls.forEach(function (s) { s.style.flex = '0 0 ' + (100 / perView) + '%'; });
        if (index >= pages) index = pages - 1;
        buildDots();
        update();
      }
  
      function restartAuto() {
        clearInterval(autoTimer);
        if (!reduceMotion && pages > 1) autoTimer = setInterval(next, 8000);
      }
  
      var prevBtn = $('#videosPrev');
      var nextBtn = $('#videosNext');
      if (nextBtn) nextBtn.addEventListener('click', next);
      if (prevBtn) prevBtn.addEventListener('click', prev);
  
      root.addEventListener('mouseenter', function () { clearInterval(autoTimer); });
      root.addEventListener('mouseleave', restartAuto);
  
      root.setAttribute('tabindex', '0');
      root.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
      });
  
      // Navegação por toque e arraste (mobile/tablet e mouse-drag)
      var startX = 0, delta = 0, dragging = false, suppressClick = false;
      var viewport = $('#videosViewport');
  
      track.addEventListener('click', function (e) {
        if (suppressClick) { e.stopPropagation(); e.preventDefault(); suppressClick = false; }
      }, true);
  
      viewport.addEventListener('touchstart', function (e) {
        dragging = true; startX = e.touches[0].clientX; delta = 0; clearInterval(autoTimer);
      }, { passive: true });
      viewport.addEventListener('touchmove', function (e) {
        if (!dragging) return; delta = e.touches[0].clientX - startX;
      }, { passive: true });
      viewport.addEventListener('touchend', function () {
        dragging = false;
        if (Math.abs(delta) > 50) { suppressClick = true; delta < 0 ? next() : prev(); } else { restartAuto(); }
      });
  
      viewport.addEventListener('mousedown', function (e) {
        dragging = true; startX = e.clientX; delta = 0; clearInterval(autoTimer);
      });
      window.addEventListener('mousemove', function (e) {
        if (!dragging) return; delta = e.clientX - startX;
      });
      window.addEventListener('mouseup', function () {
        if (!dragging) return;
        dragging = false;
        if (Math.abs(delta) > 50) { suppressClick = true; delta < 0 ? next() : prev(); } else { restartAuto(); }
      });
  
      var resizeTimer;
      window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(layout, 150);
      });
  
      layout();
      restartAuto();
    })();
  
    /* =======================================================
       CARROSSEL DE RESULTADOS
       ======================================================= */
    (function initCarousel() {
      var root = $('#resultsCarousel');
      var track = $('#carouselTrack');
      var dotsWrap = $('#carouselDots');
      if (!root || !track) return;
  
      var slidesEls = $$('.carousel-slide', track);
      if (!slidesEls.length) return;
  
      var index = 0;
      var perView = 1;
      var pages = 1;
      var autoTimer = null;
  
      function computePerView() {
        var w = window.innerWidth;
        return w >= 1080 ? 3 : (w >= 700 ? 2 : 1);
      }
  
      function buildDots() {
        dotsWrap.innerHTML = '';
        for (var i = 0; i < pages; i++) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', 'Ir para o grupo ' + (i + 1));
          (function (i) { b.addEventListener('click', function () { goTo(i); }); })(i);
          dotsWrap.appendChild(b);
        }
      }
  
      function update() {
        var offset = -(index * 100);
        track.style.transform = 'translate3d(' + offset + '%,0,0)';
        $$('button', dotsWrap).forEach(function (d, i) {
          d.classList.toggle('active', i === index);
          d.setAttribute('aria-selected', String(i === index));
        });
        slidesEls.forEach(function (s, i) {
          var visible = i >= index * perView && i < index * perView + perView;
          s.setAttribute('aria-hidden', String(!visible));
        });
      }
  
      function goTo(i) { index = (i + pages) % pages; update(); restartAuto(); }
      function next() { goTo(index + 1); }
      function prev() { goTo(index - 1); }
  
      function layout() {
        perView = computePerView();
        pages = Math.ceil(slidesEls.length / perView);
        slidesEls.forEach(function (s) { s.style.flex = '0 0 ' + (100 / perView) + '%'; });
        track.style.width = (pages * 100) + '%';
        track.style.width = '';
        if (index >= pages) index = pages - 1;
        buildDots();
        update();
      }
  
      function restartAuto() {
        clearInterval(autoTimer);
        if (!reduceMotion && pages > 1) autoTimer = setInterval(next, 7000);
      }
  
      $('#carouselNext').addEventListener('click', next);
      $('#carouselPrev').addEventListener('click', prev);
  
      root.addEventListener('mouseenter', function () { clearInterval(autoTimer); });
      root.addEventListener('mouseleave', restartAuto);
  
      root.setAttribute('tabindex', '0');
      root.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
      });
  
      // Swipe (touch)
      var startX = 0, delta = 0, dragging = false;
      var viewport = $('#carouselViewport');
      viewport.addEventListener('touchstart', function (e) {
        dragging = true; startX = e.touches[0].clientX; delta = 0; clearInterval(autoTimer);
      }, { passive: true });
      viewport.addEventListener('touchmove', function (e) {
        if (!dragging) return; delta = e.touches[0].clientX - startX;
      }, { passive: true });
      viewport.addEventListener('touchend', function () {
        dragging = false;
        if (Math.abs(delta) > 50) { delta < 0 ? next() : prev(); } else { restartAuto(); }
      });
  
      // Clique abre a imagem em tela cheia
      slidesEls.forEach(function (s) {
        var img = s.querySelector('img');
        if (!img) return;
        s.style.cursor = 'zoom-in';
        s.addEventListener('click', function () { openImage(img.src, img.alt); });
      });
  
      var resizeTimer;
      window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(layout, 150);
      });
  
      layout();
      restartAuto();
    })();
  
    /* =======================================================
       INSTAGRAM FEED — @drafabiaornare
       -------------------------------------------------------
       1) API oficial (Instagram Graph / Basic Display):
          defina useApi = true e informe um token válido.
       2) LightWidget / Elfsight: defina useEmbed = true e cole
          o embed dentro de #igEmbed no index.html.
       3) Sem integração: exibe o feed demonstrativo abaixo,
          mantendo exatamente o layout final.
       ======================================================= */
    var INSTAGRAM = {
      useApi: false,
      useEmbed: false,
      token: '',           // access token da Graph API
      limit: 12,           // entre 9 e 12 publicações
      endpoint: 'https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=12&access_token='
    };
  
    /* Feed demonstrativo (placeholders) */
    var IG_DEMO = [
      { img: 'img/ig/ig-1.jpg', caption: 'Harmonização facial com resultado natural ✨' },
      { img: 'img/ig/ig-2.jpg', caption: 'Toxina botulínica: olhar leve e descansado' },
      { img: 'img/ig/ig-3.jpg', caption: 'Preenchimento labial delicado 💋' },
      { img: 'img/ig/ig-4.jpg', caption: 'Skinbooster: pele luminosa e hidratada' },
      { img: 'img/ig/ig-5.jpg', caption: 'Bioestimuladores de colágeno' },
      { img: 'img/ig/ig-6.jpg', caption: 'Fios de PDO — lifting sutil' },
      
    ];
  
    (function initInstagram() {
      var grid = $('#igGrid');
      var embed = $('#igEmbed');
      if (!grid) return;
  
      if (INSTAGRAM.useEmbed) {
        if (embed) embed.hidden = false;
        grid.hidden = true;
        grid.setAttribute('aria-busy', 'false');
        return;
      }
  
      function tile(data) {
        var a = document.createElement('a');
        a.className = 'ig-item';
        a.href = data.permalink || CONFIG.instagramUrl;
        a.target = '_blank';
        a.rel = 'noopener';
        a.setAttribute('aria-label', 'Abrir publicação de @' + CONFIG.instagramUser + ' no Instagram');
        a.innerHTML =
          '<img src="' + data.img + '" alt="Publicação de @' + CONFIG.instagramUser + '" loading="lazy" />' +
          '<span class="ig-overlay">' +
            '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2m0 6.1a3.7 3.7 0 100 7.4 3.7 3.7 0 000-7.4z"/></svg>' +
            '<span class="ig-caption">' + (data.caption || '') + '</span>' +
          '</span>';
        return a;
      }
  
      function render(items) {
        grid.innerHTML = '';
        var f = document.createDocumentFragment();
        items.slice(0, INSTAGRAM.limit).forEach(function (it) { f.appendChild(tile(it)); });
        grid.appendChild(f);
        grid.setAttribute('aria-busy', 'false');
      }
  
      if (INSTAGRAM.useApi && INSTAGRAM.token) {
        fetch(INSTAGRAM.endpoint + encodeURIComponent(INSTAGRAM.token))
          .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
          .then(function (json) {
            var items = (json.data || [])
              .filter(function (p) { return p.media_type !== 'VIDEO' || p.thumbnail_url; })
              .map(function (p) {
                return {
                  img: p.media_type === 'VIDEO' ? p.thumbnail_url : p.media_url,
                  caption: (p.caption || '').slice(0, 90),
                  permalink: p.permalink
                };
              });
            render(items.length ? items : IG_DEMO);
          })
          .catch(function () { render(IG_DEMO); });
      } else {
        render(IG_DEMO);
      }
    })();
  
    /* =======================================================
       FORMULÁRIO DE CONTATO
       ======================================================= */
    var form = $('#contactForm');
    var status = $('#formStatus');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var data = new FormData(form);
        var nome = (data.get('nome') || '').toString().trim();
        var email = (data.get('email') || '').toString().trim();
        var tel = (data.get('telefone') || '').toString().trim();
  
        status.classList.remove('error');
  
        if (!nome || !email || !tel) {
          status.classList.add('error');
          status.textContent = 'Por favor, preencha nome, e-mail e telefone.';
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          status.classList.add('error');
          status.textContent = 'Informe um e-mail válido.';
          return;
        }
        // TODO: integrar com backend, e-mail ou API do WhatsApp.
        status.textContent = 'Mensagem enviada com sucesso. Em breve entraremos em contato.';
        form.reset();
      });
    }
  })();