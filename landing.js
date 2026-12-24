const titleLetters = [...document.querySelectorAll('#judul > span')].flatMap(line => {
  const letters = [...line.textContent].map(letter => {
    const span = document.createElement('span');
    span.className = 'huruf';
    span.textContent = letter;
    span.setAttribute('aria-hidden', 'true');
    return span;
  });
  line.replaceChildren(...letters);
  return letters;
});

const motions = {
  'fade-up': { name: 'Fade up', category: 'Masuk', keyframes: [{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0' }], options: { duration: 600, easing: 'ease-out', fill: 'both' } },
  wave: { name: 'Huruf bergelombang', category: 'Teks', keyframes: [{ translate: '0 0' }, { translate: '0 -14px', offset: .25 }, { translate: '0 0', offset: .5 }, { translate: '0 0', offset: 1 }], options: { duration: 1400, easing: 'ease-in-out', iterations: 1, fill: 'both' } },
  shake: { name: 'Goyang salah', category: 'Perhatian', keyframes: [{ translate: '0 0' }, { translate: '-8px 0', offset: .2 }, { translate: '8px 0', offset: .4 }, { translate: '-8px 0', offset: .6 }, { translate: '8px 0', offset: .8 }, { translate: '0 0' }], options: { duration: 400, easing: 'ease-in-out', fill: 'both' } },
  blur: { name: 'Fokus dari blur', category: 'Masuk', keyframes: [{ opacity: 0, filter: 'blur(14px)', scale: '1.08' }, { opacity: 1, filter: 'blur(0)', scale: '1' }], options: { duration: 700, easing: 'ease-out', fill: 'both' } },
  flip: { name: 'Balik masuk', category: 'Masuk', keyframes: [{ opacity: 0, transform: 'perspective(500px) rotateY(80deg)' }, { opacity: 1, transform: 'perspective(500px) rotateY(0)' }], options: { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' } }
};
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const status = document.querySelector('.gerak-status');
const link = status.querySelector('a');

function playMotion(key) {
  const motion = motions[key];
  titleLetters.forEach((letter, index) => {
    letter.getAnimations().forEach(animation => animation.cancel());
    const delay = index * 32;
    const keyframes = reduced ? [{ opacity: .35 }, { opacity: 1 }] : motion.keyframes;
    letter.animate(keyframes, { ...motion.options, delay });
  });
  status.firstChild.textContent = `Judulnya memakai ${motion.name}. `;
  link.href = `koleksi.html#motion/${encodeURIComponent(motion.category)}`;
}

document.querySelectorAll('[data-motion]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-motion]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  playMotion(button.dataset.motion);
}));

if (!reduced) playMotion('fade-up');
