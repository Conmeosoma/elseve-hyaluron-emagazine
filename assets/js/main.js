'use strict';

// SINH VIÊN: thêm ID GA4, link Google Form, trang sản phẩm đúng dòng và URL sau khi deploy.
const GA_ID = 'G-XXXXXXXXXX';
const FEEDBACK_FORM_URL = '';
const PRODUCT_URL = '';
const SHARE_URL = '';
// Khi có bản thu, đặt tệp vào assets/audio và điền 'assets/audio/voice-note.mp3' tại đây.
const VOICE_URL = '';
const BRAND_SOURCE = 'https://www.loreal-paris.com.sg/elseve/hyaluron/pure-72h-purifying-shampoo-620ml';
const IMAGE_CREDITS = [
  { name: 'Ảnh tạo bằng ImageGen' },
  { name: 'Cuvii / Unsplash', url: 'https://unsplash.com/photos/motorcycles-waiting-at-a-busy-city-intersection-QgpeNMlFfq8' },
  { name: 'Unsplash', url: 'https://images.unsplash.com/photo-1744625345646-12e303baf862' },
  { name: 'Ảnh tạo bằng ImageGen' },
  { name: "L'Oréal Paris Singapore", url: BRAND_SOURCE },
  { name: 'Ảnh tự chụp của nhóm' },
  { name: 'Ảnh tự chụp của nhóm' },
  { name: 'Ảnh tự chụp của nhóm' },
  { name: "L'Oréal Paris Singapore", url: BRAND_SOURCE },
  { name: 'Unsplash', url: 'https://images.unsplash.com/photo-1610290314162-c9659b7de9fa' },
  { name: 'Thiết kế eMagazine học tập' }
];

const $ = (selector) => document.querySelector(selector);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const topbar = $('#topbar');
const menu = $('#menu-toggle');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  topbar.classList.toggle('expanded', open);
}

menu.addEventListener('click', () => setMenu(!topbar.classList.contains('expanded')));
$('#chapters').addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && topbar.classList.contains('expanded')) {
    setMenu(false);
    menu.focus();
  }
});
function closeOutside(event) {
  if (!topbar.contains(event.target)) setMenu(false);
}
document.addEventListener('pointerdown', closeOutside);
document.addEventListener('focusin', closeOutside);
window.matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));

const reached = new Set();
const milestones = [25, 50, 75, 100];
let priorScroll = 0;
let scrollQueued = false;
let toastTimer;

function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

// Chỉ gửi nguồn chiến dịch đã biết. Không chuyển query gốc hoặc fragment vào GA4.
const sourceAliases = new Map([
  ['facebook', 'facebook'], ['fb', 'facebook'], ['tiktok', 'tiktok'], ['tt', 'tiktok']
]);
const campaign = sourceAliases.get(new URLSearchParams(location.search).get('utm_source')?.toLowerCase());
function track(event, params = {}) {
  if (window.gtag) window.gtag('event', event, { ...params, ...(campaign && { campaign_source: campaign }) });
}

function initAnalytics() {
  if (GA_ID === 'G-XXXXXXXXXX' || !/^G-[A-Z0-9]{6,15}$/.test(GA_ID)) return;
  const page = new URL(httpsUrl(SHARE_URL) || location.pathname, location.origin);
  page.search = '';
  page.hash = '';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    page_location: page.href,
    page_referrer: '',
    ...(campaign && { campaign_source: campaign }),
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.append(script);
}

document.querySelectorAll('[data-credit]').forEach((node) => {
  const credit = IMAGE_CREDITS[Number(node.dataset.credit) - 1];
  if (!credit) return;
  if (!credit.url) {
    node.textContent = credit.name;
    return;
  }
  const link = document.createElement('a');
  link.href = credit.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = credit.name;
  node.replaceChildren(link);
});

function initLink(id, value, event) {
  const href = httpsUrl(value);
  if (!href) return;
  const link = $('#' + id + '-link');
  link.href = href;
  link.removeAttribute('aria-disabled');
  $('#' + id + '-status').hidden = true;
  link.addEventListener('click', () => track(event));
}

function showToast(message) {
  $('#toast').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('#toast').textContent = ''; }, 3600);
}

$('#share').addEventListener('click', async () => {
  track('share_click');
  const cleanUrl = new URL(httpsUrl(SHARE_URL) || location.pathname, location.origin);
  cleanUrl.search = '';
  cleanUrl.hash = '';
  const url = cleanUrl.href;
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast('Đã sao chép liên kết.');
  } catch {
    showToast('Bạn có thể sao chép liên kết trên thanh địa chỉ.');
  }
});

const parallax = new Set();
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!reducedMotion.matches) entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((section) => revealObserver.observe(section));
  const photoObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) parallax.add(entry.target);
      else parallax.delete(entry.target);
    }
    scheduleScroll();
  });
  document.querySelectorAll('[data-parallax]').forEach((photo) => photoObserver.observe(photo));
}

function updateScroll() {
  scrollQueued = false;
  const current = Math.max(0, scrollY);
  const extent = document.documentElement.scrollHeight - innerHeight;
  const proportion = extent > 0 ? Math.min(1, current / extent) : 0;
  document.documentElement.style.setProperty('--progress', proportion);
  topbar.classList.toggle('scrolled', current >= 90);
  if (current < 90 || current < priorScroll || reducedMotion.matches) {
    topbar.classList.remove('is-hidden');
  } else if (current - priorScroll >= 2) {
    topbar.classList.add('is-hidden');
  }
  priorScroll = current;
  if (!reducedMotion.matches) {
    for (const photo of parallax) {
      const frame = photo.parentElement.getBoundingClientRect();
      const nudge = (frame.top + frame.height / 2 - innerHeight / 2) * -.046;
      const limit = Math.min(26, frame.height * .04);
      photo.style.setProperty('--shift', Math.max(-limit, Math.min(limit, nudge)) + 'px');
    }
  }
  for (const point of milestones) {
    const passed = point === 100 ? extent > 0 && extent - current <= 2 : proportion * 100 >= point;
    if (!passed || reached.has(point)) continue;
    reached.add(point);
    track('scroll_depth', { percent_scrolled: point });
  }
}

function scheduleScroll() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(updateScroll);
}

window.addEventListener('scroll', scheduleScroll, { passive: true });
window.addEventListener('resize', scheduleScroll);
reducedMotion.addEventListener('change', scheduleScroll);
topbar.addEventListener('focusin', () => topbar.classList.remove('is-hidden'));

$('#balance').addEventListener('input', (event) => {
  const value = Number(event.target.value);
  const output = $('#balance-result');
  const message = value === 50 ? 'Không cần đánh đổi. Sạch gốc và ẩm ngọn có thể cùng là mục tiêu.'
    : value < 50 ? 'Ưu tiên làm sạch sâu. Cái giá có thể là ngọn tóc khô rít.'
    : 'Ưu tiên dưỡng ẩm nhiều. Cái giá có thể là chân tóc nhanh bết.';
  output.classList.toggle('is-balanced', value === 50);
  if (output.textContent !== message) output.textContent = message;
});

const reflections = {
  1: {
    A: 'Lý tính. Làm sạch là nhu cầu của da đầu. Phần ngọn vẫn có thể được dưỡng ẩm riêng, nên bạn không cần đánh đổi.',
    B: 'Trải nghiệm. Ngọn mềm và dễ chải là tín hiệu dễ nhận ra. Bạn vẫn có thể chọn cách gội phù hợp cho gốc tóc, không cần đánh đổi.',
    C: 'Lý tính. Phân biệt hai vùng giúp chọn thao tác phù hợp cho từng phần. Sạch gốc, ẩm ngọn, không cần đánh đổi.',
    D: 'Tự tin. Quan sát cuối ngày giúp bạn nhận ra vùng nào cần đổi cách chăm. Bạn không cần đánh đổi để tìm được nhịp hợp với mình.'
  },
  2: {
    A: 'Trải nghiệm. Cảm giác thoáng nhẹ khiến bạn bớt để ý tới chân tóc khi làm việc. Ngọn vẫn có thể mềm, không cần đánh đổi.',
    B: 'Trải nghiệm. Tóc dễ chải giúp việc sửa soạn nhẹ nhàng hơn. Sạch gốc và ẩm ngọn vẫn có thể đi cùng nhau, không cần đánh đổi.',
    C: 'Lý tính. Lên đến 72 giờ là mốc theo công bố của nhà sản xuất. Hãy đặt kỳ vọng theo cảm nhận của bạn, không cần đánh đổi.',
    D: 'Tự tin. Hiểu thói quen đi lại, đội mũ và chăm tóc giúp bạn biết điều gì hợp với mình. Không cần đánh đổi, vì bạn xứng đáng.'
  }
};
document.querySelectorAll('[data-question]').forEach((question) => {
  question.addEventListener('change', (event) => {
    const number = question.dataset.question;
    const answer = event.target.value;
    const feedback = reflections[number][answer];
    if (!feedback) return;
    question.querySelector('.quiz-feedback').textContent = feedback;
    track('quiz_answer', { question: Number(number), answer });
  });
});

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
}

function initAudio() {
  if (!VOICE_URL) return;
  const audio = $('#voice');
  const button = $('#audio-toggle');
  const seek = $('#audio-seek');
  const status = $('#audio-status');
  const time = $('#audio-time');
  const updateTime = () => {
    time.textContent = formatTime(audio.currentTime) + ' / ' + formatTime(audio.duration);
    seek.value = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.currentTime / audio.duration * 100 : 0;
    seek.setAttribute('aria-valuetext', formatTime(audio.currentTime) + ' trên ' + formatTime(audio.duration));
  };
  audio.src = VOICE_URL;
  button.disabled = false;
  status.textContent = 'Bấm phát để nghe ghi âm.';
  button.addEventListener('click', async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      await audio.play();
    } catch {
      status.textContent = 'Chưa thể phát ghi âm. Bạn vẫn có thể đọc bản chép lời bên dưới.';
    }
  });
  audio.addEventListener('loadedmetadata', () => {
    seek.disabled = !Number.isFinite(audio.duration);
    updateTime();
  });
  audio.addEventListener('timeupdate', updateTime);
  audio.addEventListener('play', () => {
    button.setAttribute('aria-label', 'Tạm dừng ghi âm');
    button.firstElementChild.textContent = '❚❚';
    status.textContent = 'Đang phát';
    track('audio_play');
  });
  audio.addEventListener('pause', () => {
    button.setAttribute('aria-label', 'Phát ghi âm');
    button.firstElementChild.textContent = '▶';
    status.textContent = audio.ended ? 'Đã phát xong' : 'Đã tạm dừng';
  });
  audio.addEventListener('ended', () => track('audio_complete'));
  audio.addEventListener('error', () => {
    status.textContent = 'Audio đang cập nhật. Bản chép lời có ngay bên dưới.';
    button.disabled = true;
    seek.disabled = true;
  });
  seek.addEventListener('input', () => {
    if (Number.isFinite(audio.duration)) audio.currentTime = audio.duration * Number(seek.value) / 100;
  });
}

initAnalytics();
initLink('product', PRODUCT_URL, 'cta_product_click');
initLink('feedback', FEEDBACK_FORM_URL, 'feedback_click');
initAudio();
scheduleScroll();
