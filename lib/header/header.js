
  lucide.createIcons();

  document.querySelectorAll('#oa-hd-nav .oa-hd-item').forEach((item) => {
    const trigger = item.querySelector('.oa-hd-trigger');
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = item.classList.contains('oa-hd-open');
      document.querySelectorAll('#oa-hd-nav .oa-hd-item').forEach((other) => {
        other.classList.remove('oa-hd-open');
        other.querySelector('.oa-hd-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('oa-hd-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('#oa-hd-nav .oa-hd-item').forEach((item) => {
      item.classList.remove('oa-hd-open');
      item.querySelector('.oa-hd-trigger')?.setAttribute('aria-expanded', 'false');
    });
  });
