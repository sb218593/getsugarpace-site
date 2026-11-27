// SugarPace — page interactions.
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const whenVisible = (el, threshold, fn) => {
  if (!('IntersectionObserver' in window)) { fn(); return; }
  const o = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { fn(); o.disconnect(); }
  }, { threshold });
  o.observe(el);
};

// The plan bars grow when the card scrolls into view.
const plan = document.getElementById('plan');
whenVisible(plan, 0.35, () => plan.classList.add('is-visible'));

// The phone: a thumb taps Soda, the week count goes from 8 to 9.
const reset = () => {
  document.getElementById('spNum').textContent = '8';
  document.getElementById('spToday').textContent = 'Today: 1 drink';
  document.getElementById('spGauge').style.width = (8 / 14 * 100) + '%';
  document.getElementById('spToast').classList.remove('show');
};
const play = () => {
  reset();
  const soda = document.getElementById('spSoda');
  setTimeout(() => soda.classList.add('tap'), 700);
  setTimeout(() => {
    soda.classList.remove('tap');
    const num = document.getElementById('spNum');
    num.textContent = '9';
    num.classList.add('bump');
    document.getElementById('spToday').textContent = 'Today: 2 drinks';
    document.getElementById('spGauge').style.width = (9 / 14 * 100) + '%';
    document.getElementById('spToast').classList.add('show');
  }, 900);
  setTimeout(() => document.getElementById('spNum').classList.remove('bump'), 1300);
};
reset();
whenVisible(document.querySelector('.phone'), 0.6, play);
document.getElementById('replay').addEventListener('click', play);
