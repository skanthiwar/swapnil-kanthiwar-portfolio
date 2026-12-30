// Shared behaviour for every page. Each block checks that its elements exist.
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;

  // Header state and scroll progress
  const header = $('.site-header');
  const progress = $('.progress');
  const onScroll = () => {
    header.classList.toggle('scrolled', scrollY > 10);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const toggle = $('.nav-toggle');
  const links = $('.nav-links');
  const setMenu = open => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  document.addEventListener('click', e => { if (!e.target.closest('.site-header')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Scroll reveal
  const observer = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach(({ target }) => {
      target.classList.add('in');
      observer.unobserve(target);
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(el => observer.observe(el));

  // Count-up numbers
  const counter = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach(({ target }) => {
      counter.unobserve(target);
      const end = Number(target.dataset.count);
      const start = performance.now();
      const step = now => {
        const t = Math.min((now - start) / 1200, 1);
        target.textContent = Math.round(end * (1 - (1 - t) ** 3)) + '+';
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  });
  if (!calm) $$('[data-count]').forEach(el => counter.observe(el));

  // Pointer glow and card spotlight (mouse only)
  if (finePointer && !calm) {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    addEventListener('pointermove', e => {
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      const card = e.target.closest?.('.card');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    }, { passive: true });
  }

  // Typing effect in the hero
  const role = $('#typed-role');
  if (role && !calm) {
    const lines = JSON.parse(role.dataset.lines);
    let line = 0, len = lines[0].length, deleting = true;
    const tick = () => {
      len += deleting ? -1 : 1;
      role.textContent = lines[line].slice(0, len);
      let wait = deleting ? 30 : 60;
      if (!deleting && len === lines[line].length) { deleting = true; wait = 1800; }
      else if (deleting && len === 0) { deleting = false; line = (line + 1) % lines.length; wait = 300; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 2000);
  }

  // Time-of-day greeting
  const greeting = $('#greeting');
  if (greeting) {
    const hour = new Date().getHours();
    greeting.textContent = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  }

  // Contact form: hand the message to WhatsApp or the visitor's email app
  const form = $('#contact-form');
  if (form) {
    // "required" alone accepts spaces, so treat a blank value as empty
    const fields = [form.elements.name, form.elements.message];
    fields.forEach(f => f.addEventListener('input', () => f.setCustomValidity('')));
    form.addEventListener('submit', e => {
      e.preventDefault();
      fields.forEach(f => f.setCustomValidity(f.value.trim() ? '' : 'Please fill in this field.'));
      if (!form.reportValidity()) return;
      const name = form.elements.name.value.trim();
      const text = `Hi Swapnil, I'm ${name}.\n\n${form.elements.message.value.trim()}`;
      if (e.submitter?.value === 'email') {
        const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
        location.href = `mailto:swapnilkanthiwar1@gmail.com?subject=${subject}&body=${encodeURIComponent(text)}`;
      } else {
        window.open(`https://wa.me/917385738607?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      }
    });
  }

  // Project filter
  const filters = $$('.filter-btn');
  filters.forEach(btn => btn.addEventListener('click', () => {
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    $$('.project').forEach(card => {
      card.hidden = btn.dataset.filter !== 'all' && card.dataset.category !== btn.dataset.filter;
    });
  }));

  // Project dialog, filled from the clicked card
  const dialog = $('#project-dialog');
  if (dialog) {
    $$('[data-details]').forEach(btn => btn.addEventListener('click', () => {
      const card = btn.closest('.project');
      const img = $('.project-media img', card);
      const live = $('a[data-live]', card);
      Object.assign($('img', dialog), { src: img.getAttribute('src'), alt: img.alt });
      $('.project-role', dialog).textContent = $('.project-role', card).textContent;
      $('h3', dialog).textContent = $('h3', card).textContent;
      $('.dialog-text', dialog).innerHTML = $('.project-more', card).innerHTML;
      $('.tags', dialog).innerHTML = $('.tags', card).innerHTML;
      const link = $('.btn', dialog);
      link.hidden = !live;
      if (live) link.href = live.href;
      dialog.showModal();
      $('.dialog-body', dialog).scrollTop = 0;
    }));
    $('.dialog-close', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  }
})();
