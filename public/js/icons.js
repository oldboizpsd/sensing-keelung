// 操作說明用的線條圖示（24×24）。.a 是強調色的部分。
const svg = (body) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;

const person = '<circle cx="12" cy="5" r="2.2"/><path d="M12 7.5v7M8.5 10.5h7M12 14.5l-2.8 6M12 14.5l2.8 6"/>';
const head = '<circle cx="12" cy="12" r="4.5"/>';

export const ICONS = {
  stand: svg(`${person}<path class="a" d="M5 22h14"/>`),
  still: svg(`${person}<path class="a" d="M3 5V3h2M21 5V3h-2M3 19v2h2M21 19v2h-2"/>`),
  catch: svg('<path d="M5 15c2 4 12 4 14 0l-1.5-3.5M5 15l1.5-3.5"/><path class="a" d="M8 3v3M12 2v4M16 3v3"/>'),
  wipe: svg('<path d="M8 20v-7l-1.5-3a1.2 1.2 0 0 1 2-1.2L10 11V4.5a1.3 1.3 0 0 1 2.6 0V10V3.5a1.3 1.3 0 0 1 2.6 0V10V5a1.3 1.3 0 0 1 2.6 0v9c0 3-2 6-5 6z"/><path class="a" d="M2 7c1-2 2-2 3 0M2 12c1-2 2-2 3 0"/>'),
  fist: svg('<rect x="7" y="8" width="10" height="11" rx="3"/><path d="M7 12.5h10M10.3 8v4.5M13.7 8v4.5"/><path class="a" d="M12 2v3M9.5 3.5 12 5l2.5-1.5"/>'),
  turn: svg(`${head}<path class="a" d="M5 8.5a8 8 0 0 0 0 7M3 9.5l2-1 1 2M19 8.5a8 8 0 0 1 0 7M21 9.5l-2-1-1 2"/>`),
  point: svg('<path d="M7 21v-6l2-2h2V5.5a1.5 1.5 0 0 1 3 0V13h3l1.5 2v6"/><path class="a" d="M16 4l3-2M17 7h3"/>'),
  blow: svg('<path d="M9 4c-3 1-5 4-5 8s2 6 4 7M8 19h3M11 12h2"/><path class="a" d="M14 9c2 0 2 2 4 2s2-2 4-2M14 13c2 0 2 2 4 2s2-2 4-2"/>'),
  lift: svg('<path d="M3 22V12h18v10M3 15h18M3 18h18"/><path class="a" d="M7 9V3M5 5l2-2 2 2M17 9V3M15 5l2-2 2 2"/>'),
  nod: svg(`${head}<path class="a" d="M12 2v4M10 4l2 2 2-2M12 22v-4M10 20l2-2 2 2"/>`),
  quiet: svg('<path d="M4 9h3l4-4v14l-4-4H4z"/><path class="a" d="M15 9l5 6M20 9l-5 6"/>'),
  hands: svg('<path d="M5 21v-5l-1.5-3a1.2 1.2 0 0 1 2-1.2L7 14V7a1.3 1.3 0 0 1 2.6 0v6M19 21v-5l1.5-3a1.2 1.2 0 0 0-2-1.2L17 14V7a1.3 1.3 0 0 0-2.6 0v6"/><path class="a" d="M12 3v5M10 5l2-2 2 2"/>'),
};
