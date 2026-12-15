// 地図本体・ガイド再生・OGP 生成で共有する色と線種。DOM と three.js に依存しない。
export const GROUP_COLORS = {
  '理論': 0xf2e394,
  'クラシック': 0x4da3ff,
  'ジャズ': 0xffa26b,
  'ポップス': 0xf28bb4,
  '民族・伝統': 0x7dd87d,
  '電子音楽': 0x9d6bff,
};

export const EDGE_STYLES = {
  '師弟':     { color: 0xffd166, opacity: 0.9,  dash: null,   guideWidth: 5, guideDash: null,   lineStyle: 'solid' },
  '制作':     { color: 0xe8eaf2, opacity: 0.85, dash: null,   guideWidth: 4, guideDash: null,   lineStyle: 'solid' },
  '発明':     { color: 0x6ee7d8, opacity: 0.85, dash: null,   guideWidth: 4, guideDash: null,   lineStyle: 'solid' },
  '確立':     { color: 0xf28bb4, opacity: 0.85, dash: null,   guideWidth: 4, guideDash: null,   lineStyle: 'solid' },
  '帰属':     { color: 0xb39ddb, opacity: 0.65, dash: [3, 2], guideWidth: 3, guideDash: [3, 2], lineStyle: 'dashed' },
  '系譜':     { color: 0x8fb8dd, opacity: 0.8,  dash: null,   guideWidth: 4, guideDash: null,   lineStyle: 'solid' },
  '実現':     { color: 0xffa26b, opacity: 0.85, dash: null,   guideWidth: 4, guideDash: null,   lineStyle: 'solid' },
  '可能にした': { color: 0x7dd87d, opacity: 0.7,  dash: [4, 2], guideWidth: 3, guideDash: [4, 2], lineStyle: 'dashed' },
};

export function hexColor(n) {
  return '#' + n.toString(16).padStart(6, '0');
}
