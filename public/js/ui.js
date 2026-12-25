import { COPY } from './content.js';
import { ICONS } from './icons.js';

// 畫面上的字：操作說明、提示、細節小字、場景名稱；以及手的位置（小圓圈，讓觀眾知道鏡頭看到他的手）。
export class UI {
  constructor() {
    this.hint = document.getElementById('hint');
    this.detail = document.getElementById('detail');
    this.scene = document.getElementById('scene');
    this.guide = document.getElementById('guide');
    this.handEls = [...document.querySelectorAll('.hand')];
    this._buildGuide();
    this._guideOn = null;
    this._hintText = '';
    this._detailText = '';
    this._sceneText = '';
  }

  // 沒有人的時候顯示的操作說明
  _buildGuide() {
    const g = COPY.guide;
    const steps = g.steps.map((st, i) => `<li><span class="no">${i + 1}</span>${ICONS[st.icon]}<p>${st.text}</p></li>`).join('');
    this.guide.innerHTML = `<h2>${g.title}</h2><ol>${steps}</ol><p class="call">${g.loading}</p>`;
    this._call = this.guide.querySelector('.call');
    this._ready = false;
  }

  // ready：辨識模型載好了沒；還沒好時最下面一行寫「準備中」
  showGuide(on, ready = true) {
    if (ready !== this._ready) {
      this._ready = ready;
      this._call.textContent = ready ? COPY.guide.call : COPY.guide.loading;
    }
    if (on === this._guideOn) return;
    this._guideOn = on;
    this.guide.classList.toggle('on', on);
  }

  // 提示：圖示＋一句話
  setHint(text, icon) {
    if (text === this._hintText) return;
    this._hintText = text;
    this._swap(this.hint, text, text && icon ? `${ICONS[icon] || ''}<span>${text}</span>` : null);
  }

  setScene(text) {
    if (text === this._sceneText) return;
    this._sceneText = text;
    this._swap(this.scene, text);
  }

  // 細節小字出現在對焦點附近
  showDetail(text, point) {
    if (text === this._detailText) return;
    this._detailText = text;
    if (point) {
      const x = Math.min(Math.max(point[0] + 0.07, 0.08), 0.64);
      const y = 1 - point[1];
      this.detail.style.left = `${x * 100}%`;
      this.detail.style.top = `${Math.min(Math.max(y + 0.08, 0.15), 0.85) * 100}%`;
    }
    this._swap(this.detail, text);
  }

  // hands：螢幕座標 [{x, y, fist}]
  setHands(hands, visible) {
    this.handEls.forEach((el, i) => {
      const h = hands[i];
      if (!h || !visible) {
        el.classList.remove('on');
        return;
      }
      el.classList.add('on');
      const point = h.gesture === 'Pointing_Up';
      el.classList.toggle('fist', !!h.fist);
      el.classList.toggle('point', point);
      const x = point ? h.tipX : h.x, y = point ? h.tipY : h.y;
      el.style.transform = `translate(${x * window.innerWidth}px, ${y * window.innerHeight}px)`;
    });
  }

  // 先淡出，換字，再淡入；html 只用在自己組的圖示＋文字
  _swap(el, text, html = null) {
    el.classList.remove('on');
    clearTimeout(el._t);
    el._t = setTimeout(() => {
      if (html) el.innerHTML = html;
      else el.textContent = text;
      if (text) el.classList.add('on');
    }, text ? 500 : 0);
  }
}
