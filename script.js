(() => {
  const intro = document.getElementById('intro');
  const target = 'PORTFOLIO';
  const scramble = document.getElementById('scramble');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ✳✦✿◆';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (intro && scramble && !reduceMotion) {
    let frame = 0;
    const total = 34;
    const tick = () => {
      const settled = Math.floor((frame / total) * target.length);
      scramble.textContent = target.split('').map((letter, i) => {
        if (i < settled) return letter;
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      frame += 1;
      if (frame <= total) requestAnimationFrame(() => setTimeout(tick, 38));
      else setTimeout(() => intro.classList.add('done'), 650);
    };
    setTimeout(tick, 250);
    setTimeout(() => intro.classList.add('done'), 3600);
  } else if (intro) {
    intro.classList.add('done');
  }

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      toggle.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    }));
  }

  const revealTargets = document.querySelectorAll('.section-label, .about-grid, .service-card, .toolkit-grid, .project-card, .timeline-item, .contact h2, .contact-email');
  revealTargets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('visible'));
  }

  // Lightweight pointer-driven 3D depth: CSS transforms, no heavy WebGL dependency.
  if (!reduceMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const bindTilt = (element, max = 8) => {
      if (!element) return;
      element.addEventListener('pointermove', event => {
        const rect = element.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * max;
        const ry = (px - 0.5) * max;
        element.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
      });
      element.addEventListener('pointerleave', () => {
        element.style.transform = '';
      });
    };

    const heroArt = document.querySelector('.hero-art');
    if (heroArt) {
      heroArt.addEventListener('pointermove', event => {
        const rect = heroArt.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - .5;
        const py = (event.clientY - rect.top) / rect.height - .5;
        heroArt.style.setProperty('--rx', `${py * -9}deg`);
        heroArt.style.setProperty('--ry', `${px * 11}deg`);
      });
      heroArt.addEventListener('pointerleave', () => {
        heroArt.style.setProperty('--rx', '0deg');
        heroArt.style.setProperty('--ry', '0deg');
      });
    }

    document.querySelectorAll('.service-card').forEach(card => bindTilt(card, 7));
    document.querySelectorAll('.project-visual').forEach(panel => bindTilt(panel, 4));
    document.querySelectorAll('.personal-photo-frame').forEach(frame => bindTilt(frame, 3));
  }

  // Reveal the new editorial photo gallery and case-study scenes as they enter view.
  const deepRevealTargets = document.querySelectorAll(
    '.personal-photo-card, .gallery-note, .case-study, .case-flow-step, .case-board, .case-agenda'
  );
  deepRevealTargets.forEach((el, index) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${Math.min(index % 4, 3) * 90}ms`;
  });
  if ('IntersectionObserver' in window && !reduceMotion) {
    const deepObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          deepObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    deepRevealTargets.forEach(el => deepObserver.observe(el));
  } else {
    deepRevealTargets.forEach(el => el.classList.add('visible'));
  }


  // Interactive toolkit category filters.
  const toolFilters = document.querySelectorAll('[data-tool-filter]');
  const toolGroups = document.querySelectorAll('[data-tool-group]');
  toolFilters.forEach(filter => {
    filter.addEventListener('click', () => {
      const selected = filter.dataset.toolFilter;
      toolFilters.forEach(button => {
        const active = button === filter;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      toolGroups.forEach(group => {
        const show = selected === 'all' || group.dataset.toolGroup === selected;
        group.classList.toggle('is-hidden', !show);
      });
    });
  });

})();
