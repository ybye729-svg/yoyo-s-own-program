/* Case 03 · 贴现运营 — 蓝色标题贴纸 + Project Highlight 标签纸 */
(function () {
  var CONFIG = {
    title: '贴现运营',
    subtitle: '贴现询价·报价·协同小程序',
    body: '*打通企业与银行客户经理之间的线上贴现协作。企业可在系统内发起询价、比较报价并选择银行贴现；银行客户经理可通过小程序接收询价、提交报价并同步最新价格，形成“询价、报价、比价、贴现”的线上闭环。'
  };

  var overlay = null;

  function onEsc(e) {
    if (e.key === 'Escape') closeNote();
  }

  function closeNote() {
    if (overlay) {
      overlay.remove();
      overlay = null;
      document.removeEventListener('keydown', onEsc);
    }
    var stickers = document.querySelectorAll('.wc3-sticker.wc3-on-note');
    for (var i = 0; i < stickers.length; i++) {
      stickers[i].classList.remove('wc3-on-note');
      positionSticker(stickers[i]);
    }
  }

  function positionSticker(btn) {
    if (!btn) return;
    var card = btn.parentElement;
    if (!card) return;
    if (window.matchMedia('(max-width: 1199px)').matches) {
      // 纵向排版：贴纸进入文档流，放在概览图（贴现询价/银行报价）上方
      btn.classList.add('wc3-flow');
      btn.style.top = '';
      btn.style.left = '';
      if (card.firstElementChild !== btn) {
        card.insertBefore(btn, card.firstElementChild);
      }
    } else {
      // 横向排版：保持原有的绝对定位
      btn.classList.remove('wc3-flow');
      btn.style.top = '';
      btn.style.left = '';
      if (card.lastElementChild !== btn) {
        card.appendChild(btn);
      }
    }
  }

  function openNote(sticker) {
    closeNote();
    var card = sticker.closest('.framer-14bm7wi, .framer-oqbrnt') || document.body;

    var wrap = document.createElement('div');
    wrap.className = 'wc3-overlay';

    var paper = document.createElement('div');
    paper.className = 'wc3-paper';

    var close = document.createElement('div');
    close.className = 'wc3-close';
    close.setAttribute('role', 'button');
    close.setAttribute('aria-label', '关闭简介');
    close.innerHTML = '<svg viewBox="0 0 31 31" width="31" height="31" aria-hidden="true">' +
      '<path d="M 2 2.685 C 7.448 7.757 12.876 12.746 17.954 18.239 C 21.374 21.939 24.448 26.149 28.514 29.199" fill="transparent" stroke="rgba(56,50,44,0.3)" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M 6.044 26.503 C 7.78 17.249 14.944 8.188 21.224 1.586" fill="transparent" stroke="rgba(56,50,44,0.3)" stroke-width="3" stroke-linecap="round"/>' +
      '</svg>';

    var heading = document.createElement('div');
    heading.className = 'wc3-paper-heading';
    heading.textContent = 'Project Highlight ✦';

    var body = document.createElement('div');
    body.className = 'wc3-paper-body';
    body.textContent = CONFIG.body;

    paper.appendChild(close);
    paper.appendChild(heading);
    paper.appendChild(body);
    wrap.appendChild(paper);
    card.appendChild(wrap);
    overlay = wrap;

    sticker.classList.add('wc3-on-note');
    sticker.style.top = '';
    sticker.style.left = '';

    wrap.addEventListener('click', closeNote);
    close.addEventListener('click', function (e) {
      e.stopPropagation();
      closeNote();
    });
    paper.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('keydown', onEsc);
  }

  function makeSticker() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'wc3-sticker';
    btn.setAttribute('aria-label', CONFIG.title + ' — 点击查看简介');

    var title = document.createElement('span');
    title.className = 'wc3-sticker-title';
    title.textContent = CONFIG.title;

    var sub = document.createElement('span');
    sub.className = 'wc3-sticker-sub';
    sub.textContent = CONFIG.subtitle;

    btn.appendChild(title);
    btn.appendChild(sub);
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      openNote(btn);
    });
    return btn;
  }

  function attach() {
    var cards = document.querySelectorAll('.framer-14bm7wi, .framer-oqbrnt');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var existing = card.querySelector('.wc3-sticker');
      if (existing) {
        positionSticker(existing);
        continue;
      }
      var imgWrap = card.querySelector('.framer-upl4wc, .framer-1fp46i5');
      if (!imgWrap) continue;
      var btn = makeSticker();
      card.appendChild(btn);
      positionSticker(btn);
    }
  }

  function insertDivider() {
    var pairs = [
      ['.framer-19wjj3b', 'wc3-flower-divider'],
      ['.framer-flcycy', 'wc3-flower-divider-v']
    ];
    for (var i = 0; i < pairs.length; i++) {
      var anchor = document.querySelector(pairs[i][0]);
      if (!anchor || !anchor.parentElement) continue;
      if (anchor.parentElement.querySelector('.' + pairs[i][1])) continue;
      var prev = anchor.previousElementSibling;
      if (!prev || !prev.querySelector('img[src*="work-case3-miniprogram-strip"]')) continue;
      var divider = document.createElement('div');
      divider.className = pairs[i][1];
      divider.setAttribute('aria-hidden', 'true');
      anchor.parentElement.insertBefore(divider, anchor);
    }
  }

  function init() {
    attach();
    insertDivider();
    setInterval(function () {
      attach();
      insertDivider();
    }, 500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
