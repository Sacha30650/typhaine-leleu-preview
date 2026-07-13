const gallery = document.querySelector('#gallery-grid');
const captions = [
  'Écoute et présence','Au cœur du lien','Un toucher juste','Connexion profonde',
  'Soin énergétique','Confiance partagée','Rencontre sensible','Douceur du vivant',
  'Apaisement','En harmonie','Une histoire unique','Présence authentique',
  'Au rythme de l’animal','Échange intuitif','Comprendre autrement','Équilibre',
  'Dans l’instant','Lien gardien-animal','Bienveillance','Sérénité retrouvée',
  'À l’écoute','Respect du vivant','Confiance','Ensemble'
];

captions.forEach((caption, index) => {
  const button = document.createElement('button');
  button.className = 'gallery-item';
  button.type = 'button';
  button.dataset.index = index;
  button.setAttribute('aria-label', `Agrandir la photo : ${caption}`);
  const img = document.createElement('img');
  img.src = `assets/images/gallery-${String(index + 1).padStart(2, '0')}.webp`;
  img.alt = caption;
  img.loading = index < 4 ? 'eager' : 'lazy';
  button.append(img);
  gallery.append(button);
});

const more = document.querySelector('#gallery-more');
more.addEventListener('click', () => {
  const open = gallery.classList.toggle('expanded');
  more.innerHTML = open ? 'Réduire la galerie <span>−</span>' : 'Voir toute la galerie <span>＋</span>';
});

const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('p');
gallery.addEventListener('click', event => {
  const item = event.target.closest('.gallery-item');
  if (!item) return;
  const index = Number(item.dataset.index);
  lightboxImage.src = `assets/images/gallery-${String(index + 1).padStart(2, '0')}.webp`;
  lightboxImage.alt = captions[index];
  lightboxCaption.textContent = captions[index];
  lightbox.showModal();
});
lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  document.body.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  document.body.classList.remove('menu-open');
  toggle.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
