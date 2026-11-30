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


  // Pointer-responsive depth for the contact flower sculpture.
  const contactScene = document.querySelector('.contact-orbit-scene');
  if (contactScene && !reduceMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    contactScene.addEventListener('pointermove', event => {
      const rect = contactScene.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      contactScene.style.transform = `rotateX(${y * -10}deg) rotateY(${x * 12}deg) translateY(-3px)`;
    });
    contactScene.addEventListener('pointerleave', () => { contactScene.style.transform = ''; });
  }


  // Pointer-responsive 3D depth for the About workspace. Touch drag is supported,
  // while vertical page scrolling remains available on small screens.
  const aboutWorkspace = document.getElementById('aboutWorkspace');
  if (aboutWorkspace && !reduceMotion) {
    const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    const setWorkspaceTilt = (clientX, clientY) => {
      const rect = aboutWorkspace.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width - .5;
      const y = (clientY - rect.top) / rect.height - .5;
      aboutWorkspace.style.setProperty('--tilt-x', `${-y * 8}deg`);
      aboutWorkspace.style.setProperty('--tilt-y', `${x * 10}deg`);
    };
    if (finePointer) {
      aboutWorkspace.addEventListener('pointermove', event => setWorkspaceTilt(event.clientX, event.clientY));
      aboutWorkspace.addEventListener('pointerleave', () => {
        aboutWorkspace.style.setProperty('--tilt-x', '0deg');
        aboutWorkspace.style.setProperty('--tilt-y', '0deg');
      });
    } else {
      aboutWorkspace.addEventListener('touchmove', event => {
        if (!event.touches.length) return;
        setWorkspaceTilt(event.touches[0].clientX, event.touches[0].clientY);
      }, {passive:true});
      aboutWorkspace.addEventListener('touchend', () => {
        aboutWorkspace.style.setProperty('--tilt-x', '0deg');
        aboutWorkspace.style.setProperty('--tilt-y', '0deg');
      }, {passive:true});
    }
  }

  // Toolkit icon grids gently respond to pointer movement.
  document.querySelectorAll('.toolkit-split .skill-keyboard').forEach(keyboard => {
    if (reduceMotion || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    keyboard.addEventListener('pointermove', event => {
      const rect = keyboard.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      keyboard.style.transform = `rotateX(${15 - y * 5}deg) rotateZ(${-7 + x * 3}deg) scale(.98)`;
    });
    keyboard.addEventListener('pointerleave', () => {
      keyboard.style.transform = '';
    });
  });

  // Filter the 3D software keycap clusters.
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
        group.classList.toggle('is-hidden', selected !== 'all' && group.dataset.toolGroup !== selected);
      });
    });
  });




  // Hanging ID card: click/tap always flips; dragging swings it.
  const hangingCard = document.getElementById('hangingCard');
  if (hangingCard) {
    let dragging = false;
    let movedEnough = false;
    let suppressClick = false;
    let startX = 0, startY = 0, lastX = 0, lastTime = 0, velocityX = 0;
    let offsetX = 0, offsetY = 0;
    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

    const finishDrag = () => {
      if (!dragging) return;
      dragging = false;
      hangingCard.classList.remove('is-dragging');
      if (!reduceMotion) {
        const rotation = clamp(velocityX * 0.055 + offsetX * 0.075, -24, 24);
        hangingCard.style.setProperty('--drag-x', `${offsetX}px`);
        hangingCard.style.setProperty('--drag-y', `${offsetY}px`);
        hangingCard.style.setProperty('--release-rotation', `${rotation}deg`);
        hangingCard.classList.remove('is-swinging');
        void hangingCard.offsetWidth;
        hangingCard.style.transform = '';
        hangingCard.classList.add('is-swinging');
        window.setTimeout(() => {
          hangingCard.classList.remove('is-swinging');
          hangingCard.style.removeProperty('--drag-x');
          hangingCard.style.removeProperty('--drag-y');
          hangingCard.style.removeProperty('--release-rotation');
        }, 1400);
      } else {
        hangingCard.style.transform = '';
      }
      offsetX = offsetY = velocityX = 0;
    };

    hangingCard.addEventListener('pointerdown', event => {
      if (event.target.closest('a')) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      dragging = true;
      movedEnough = false;
      startX = lastX = event.clientX;
      startY = event.clientY;
      lastTime = performance.now();
      velocityX = offsetX = offsetY = 0;
      hangingCard.classList.remove('is-swinging');
      hangingCard.classList.add('is-dragging');
      try { hangingCard.setPointerCapture(event.pointerId); } catch (_) {}
    });

    hangingCard.addEventListener('pointermove', event => {
      if (!dragging) return;
      offsetX = clamp(event.clientX - startX, -115, 115);
      offsetY = clamp(event.clientY - startY, -55, 85);
      if (Math.hypot(offsetX, offsetY) > 9) movedEnough = true;
      if (!reduceMotion) {
        const now = performance.now();
        const dt = Math.max(1, now - lastTime);
        velocityX = (event.clientX - lastX) / dt * 16;
        lastX = event.clientX;
        lastTime = now;
        const rotation = clamp(offsetX * .12 + velocityX * .22, -25, 25);
        hangingCard.style.transform = `translate3d(${offsetX}px,${offsetY}px,35px) rotateZ(${rotation}deg)`;
      }
    });

    hangingCard.addEventListener('pointerup', () => {
      if (movedEnough) suppressClick = true;
      finishDrag();
    });
    hangingCard.addEventListener('pointercancel', finishDrag);
    hangingCard.addEventListener('lostpointercapture', finishDrag);

    // A real click handler makes the flip reliable on touch, mouse and keyboard.
    hangingCard.addEventListener('click', event => {
      if (event.target.closest('a')) return;
      if (suppressClick) {
        suppressClick = false;
        event.preventDefault();
        return;
      }
      hangingCard.classList.toggle('is-flipped');
      hangingCard.setAttribute('aria-pressed', String(hangingCard.classList.contains('is-flipped')));
    });

    hangingCard.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        hangingCard.classList.toggle('is-flipped');
        hangingCard.setAttribute('aria-pressed', String(hangingCard.classList.contains('is-flipped')));
      }
    });
  }

})();
