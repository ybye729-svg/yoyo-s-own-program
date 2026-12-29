/* Case 03 · 贴现运营 — 蓝色标题贴纸 + Project Highlight 标签纸 */
(function () {
  var CONFIG = {
    title: '贴现运营',
    subtitle: '贴现询价·报价·协同小程序',
    body: '*打通企业与银行客户经理之间的线上贴现协作。企业可在系统内发起询价、比较报价并选择银行贴现；银行客户经理可通过小程序接收询价、提交报价并同步最新价格，形成“询价、报价、比价、贴现”的线上闭环。'
  };

  var overlay = null;

  function onContainerScroll(e) {
    var t = e.target;
    if (t && t.closest && t.closest('.wc3-paper')) return;
    closeNote();
  }

  function closeNote() {
    if (overlay) {
      overlay.remove();
      overlay = null;
      window.removeEventListener('scroll', onContainerScroll, true);
      document.removeEventListener('keydown', onEsc);
    }
  }

  function openNote(anchorSticker) {
    closeNote();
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
    document.body.appendChild(wrap);

    var r = anchorSticker.getBoundingClientRect();
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var pw = Math.min(435, vw - 32);
    var ph = Math.min(560, vh - 32);
    var left = r.right + 20;
    if (left + pw > vw - 16) left = r.left;
    if (left + pw > vw - 16) left = Math.max(16, (vw - pw) / 2);
    var top = Math.max(16, Math.min(r.top - 16, vh - ph - 16));
    paper.style.left = Math.round(left) + 'px';
    paper.style.top = Math.round(top) + 'px';
    paper.style.width = pw + 'px';
    paper.style.height = ph + 'px';

    wrap.addEventListener('click', closeNote);
    close.addEventListener('click', function (e) {
      e.stopPropagation();
      closeNote();
    });
    paper.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('keydown', onEsc);
    window.addEventListener('scroll', onContainerScroll, true);
  }

  function onEsc(e) {
    if (e.key === 'Escape') closeNote();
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
    return btn;
  }

  function attach(anchor) {
    if (!anchor || anchor.querySelector('.wc3-sticker')) return;
    var firstImg = anchor.querySelector('img[src*="work-case3-issuance"], .framer-1k2u887, .framer-1vpcge0');
    var sticker = makeSticker();
    sticker.addEventListener('click', function (e) {
      e.stopPropagation();
      openNote(sticker);
    });
    anchor.appendChild(sticker);
    positionSticker(anchor, sticker, firstImg);
  }

  function positionSticker(anchor, sticker, firstImg) {
    if (!firstImg) return;
    var ar = anchor.getBoundingClientRect();
    var ir = firstImg.getBoundingClientRect();
    var offsetTop = ir.top - ar.top - 112;
    var offsetLeft = Math.max(12, ir.left - ar.left + 16);
    sticker.style.top = Math.round(offsetTop) + 'px';
    sticker.style.left = Math.round(offsetLeft) + 'px';
  }

  function sync() {
    var anchors = document.querySelectorAll('.framer-1ibwh60, .framer-1olv8n1');
    for (var i = 0; i < anchors.length; i++) {
      attach(anchors[i]);
    }
    var stickers = document.querySelectorAll('.wc3-sticker');
    for (var j = 0; j < stickers.length; j++) {
      var parent = stickers[j].parentElement;
      if (parent) {
        var img = parent.querySelector('img[src*="work-case3-issuance"], .framer-1k2u887, .framer-1vpcge0');
        positionSticker(parent, stickers[j], img);
      }
    }
  }

  function init() {
    sync();
    window.addEventListener('resize', sync);
    window.addEventListener('scroll', sync, true);
    var t = setInterval(function () {
      sync();
    }, 1200);
    window.addEventListener('beforeunload', function () { clearInterval(t); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
