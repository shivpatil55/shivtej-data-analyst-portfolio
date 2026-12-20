const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('.dashboard-gallery-art').forEach(gallery => {
  const previousButton = gallery.parentElement.querySelector('.dashboard-gallery-prev');
  const nextButton = gallery.parentElement.querySelector('.dashboard-gallery-next');
  const updateGalleryButtons = () => {
    const currentPage = Math.round(gallery.scrollLeft / gallery.clientWidth);
    previousButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage >= gallery.children.length - 1;
  };

  previousButton.addEventListener('click', () => {
    gallery.scrollBy({ left: -gallery.clientWidth, behavior: 'smooth' });
  });
  nextButton.addEventListener('click', () => {
    gallery.scrollBy({ left: gallery.clientWidth, behavior: 'smooth' });
  });
  gallery.addEventListener('scroll', updateGalleryButtons);
  updateGalleryButtons();
});

const educationPreview = document.querySelector('.education-preview');
if (educationPreview) {
  const timelineItems = document.querySelectorAll('.education-showcase .timeline-item[data-preview]');
  const previewPanels = educationPreview.querySelectorAll('.education-preview-panel');
  const previewPlaceholder = educationPreview.querySelector('.education-preview-empty');

  const updateCertificateGallery = gallery => {
    const controls = gallery.parentElement.querySelector('.certificate-gallery-controls');
    if (!controls) {
      throw new Error('Certificate gallery controls are missing.');
    }

    if (!gallery.clientWidth) {
      return;
    }

    const currentPage = Math.round(gallery.scrollLeft / gallery.clientWidth);
    const previousButton = controls.querySelector('.certificate-gallery-prev');
    const nextButton = controls.querySelector('.certificate-gallery-next');
    const pageNumber = controls.querySelector('.certificate-gallery-page');
    previousButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage >= gallery.children.length - 1;
    pageNumber.textContent = `${currentPage + 1} / ${gallery.children.length}`;
  };

  educationPreview.querySelectorAll('.certificate-gallery:not(.single)').forEach(gallery => {
    const controls = gallery.parentElement.querySelector('.certificate-gallery-controls');
    const previousButton = controls.querySelector('.certificate-gallery-prev');
    const nextButton = controls.querySelector('.certificate-gallery-next');

    previousButton.addEventListener('click', () => {
      gallery.scrollBy({ left: -gallery.clientWidth, behavior: 'smooth' });
    });
    nextButton.addEventListener('click', () => {
      gallery.scrollBy({ left: gallery.clientWidth, behavior: 'smooth' });
    });
    gallery.addEventListener('scroll', () => updateCertificateGallery(gallery), { passive: true });
  });

  const activateTimelineItem = item => {
    const panel = educationPreview.querySelector(`[data-preview-panel="${item.dataset.preview}"]`);
    if (!panel) {
      throw new Error(`Missing education preview panel: ${item.dataset.preview}`);
    }

    timelineItems.forEach(timelineItem => {
      const active = timelineItem === item;
      timelineItem.classList.toggle('active', active);
      timelineItem.setAttribute('aria-expanded', String(active));
    });
    previewPanels.forEach(previewPanel => {
      const active = previewPanel === panel;
      previewPanel.hidden = !active;
      previewPanel.setAttribute('aria-hidden', String(!active));
    });
    previewPlaceholder.hidden = true;

    panel.querySelectorAll('img[data-src]').forEach(image => {
      image.src = image.dataset.src;
      image.removeAttribute('data-src');
    });

    const gallery = panel.querySelector('.certificate-gallery:not(.single)');
    if (gallery) {
      gallery.scrollLeft = 0;
      updateCertificateGallery(gallery);
    }
  };

  timelineItems.forEach(item => {
    let hoverTimer;
    const activate = () => {
      window.clearTimeout(hoverTimer);
      activateTimelineItem(item);
    };

    item.addEventListener('pointerenter', () => {
      hoverTimer = window.setTimeout(activate, 120);
    });
    item.addEventListener('pointerleave', () => window.clearTimeout(hoverTimer));
    item.addEventListener('focus', activate);
    item.addEventListener('click', activate);
    item.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activate();
      }
    });
  });
}
