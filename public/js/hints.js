import { COPY } from './content.js';
import { CONFIG } from './config.js';

// 提示：觀眾不碰任何東西，所以提示要在對的時候自己出現。
// 觀眾還沒做到的事，隔一段時間會再提醒一次（最多 CONFIG.hints.maxTimes 次）；做到了就不再出現。
export class Hints {
  constructor(ui) {
    this.ui = ui;
    this.reset();
  }

  reset() {
    this.log = new Map(); // key → { times, last }
    this.current = null; // { key, text, icon }
    this.until = 0;
  }

  _can(key, now) {
    const h = this.log.get(key);
    if (!h) return true;
    return h.times < CONFIG.hints.maxTimes && now - h.last > CONFIG.hints.repeatAfter * 1000;
  }

  _show(key, now, seconds = CONFIG.hints.showSeconds) {
    if (this.current?.key === key && now < this.until) return true;
    if (!this._can(key, now)) return false;
    const h = this.log.get(key) || { times: 0, last: 0 };
    this.log.set(key, { times: h.times + 1, last: now });
    this.current = { key, text: COPY.hints[key], icon: key };
    this.until = now + seconds * 1000;
    return true;
  }

  // 畫面在等觀眾的時候，提示一直留著，不算次數
  _hold(key, now) {
    this.current = { key, text: COPY.hints[key], icon: key };
    this.until = now + 500;
  }

  update(s, now) {
    if (s.phase === 'idle') return this.ui.setHint('', null);
    if (s.phase === 'wake') return this.ui.setHint(COPY.wake, 'still');
    if (s.ending) return this.ui.setHint('', null);
    const T = CONFIG.hints.at;
    const busy = now < this.until;

    // 畫面正在等觀眾做的事：一直顯示到做完為止
    if (s.shutterWaiting) this._hold('lift', now);
    else if (s.noodleWaiting) this._hold('blow', now);
    else if (s.talkLong) this._show('quiet', now);
    else if (!busy) {
      if (s.exploreSeconds > T.hands && !s.handSeen) this._show('hands', now);
      else if (s.sceneId === 'street' && s.exploreSeconds > T.catch && !s.catchDone) this._show('catch', now);
      else if (s.sceneId === 'street' && s.exploreSeconds > T.wipe && s.fog > 0.35 && s.wiped < 1) this._show('wipe', now);
      else if (s.sceneId !== 'street' && s.sceneId !== 'dawn' && s.sceneTime > T.turn && !s.turnDone) this._show('turn', now);
      else if (s.sceneId === 'miaokou' && s.sceneTime > T.point && !s.noodleDone) this._show('point', now);
      else if (s.exploreSeconds > T.fist && s.fragments === 0) this._show('fist', now);
    }

    const on = now < this.until && this.current;
    this.ui.setHint(on ? this.current.text : '', on ? this.current.icon : null);
  }
}
