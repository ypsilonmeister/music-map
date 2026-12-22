// 音楽の関連地図の設定: 色・線種・文案・ラベルはここに寄せ、描画エンジンは engine/ (map-engine) が持つ。
export const PLAY_STEP = 25; // 3400年の幅に合わせた歩幅
export const EDGE_DEFAULT = '系譜'; // 未知の種別の既定線種
export const EDGE_DIMMED = '帰属'; // ガイド表示で文字色を落とす種別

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
  '派生':     { color: 0xd4e157, opacity: 0.75, dash: [5, 3], guideWidth: 3, guideDash: [5, 3], lineStyle: 'dashed' },
};

export const BACKGROUND_TEXTURE = { src: 'bg_texture.png', opacity: 0.15, tile: 256 };
export const UI_CSS = 'ui.css';
export const LINEAGE_TYPES = ['系譜', '師弟', '確立', '可能にした', '派生']; // 系譜の道でたどる辺の種別
export const CROSS_MAP_LINKS = {
  'PYTHAGORAS': { map: 'philosophy-map', node: 'PYTHAGORAS' },
  'AL_FARABI': { map: 'philosophy-map', node: 'AL_FARABI' },
  'TABULA_RASA': { map: 'philosophy-map', node: 'TABULA_RASA' },
};
export const CROSS_MAP_NAMES = {
  'philosophy-map': { ja: '思想と哲学の関連地図', en: 'Map of Philosophy' },
};

export const STORAGE_KEY = 'music-map:lang';

export const EN_GUIDE_CHARS_PER_SEC = 16;

export const STRINGS = {
  ja: {
    docTitle: '音楽の関連地図',
    metaDescription: '音楽はリズム・メロディ・ハーモニーの3要素から始まった。人物は師弟で、作品と技法は様式を経由してつながる3D関連地図。',
    siteTitle: '音楽の関連地図',
    guideBtn: 'ガイド',
    aboutBtnLabel: 'この地図について',
    aboutBtnCompact: '説明',
    langSwitchAria: 'JA/EN: Switch to English',
    playText: ' 再生',
    pauseText: ' 停止',
    playAria: '再生',
    pauseAria: '停止',
    timeSliderAria: '表示する時期',
    settingsBtn: '表示設定',
    typeFilterLabel: '種別フィルタ:',
    typeFilterAll: 'すべて',
    typeMentorship: '師弟',
    typeCreated: '制作',
    typeInvented: '発明',
    typeEstablished: '確立',
    typeBelongs: '帰属',
    typeLineage: '系譜',
    typeRealized: '実現',
    typeEnabled: '可能にした',
    typeDerived: '派生',
    searchPlaceholder: 'ノード検索（名前・ID）',
    searchAria: 'ノード検索',
    epochOffLabel: 'エポックダイアログを表示しない',
    countLabel: (shown, total) => `ノード ${shown} / ${total}`,
    overviewBtn: '全体へ戻る',
    guideError: 'ガイドのデータが地図と一致しません',
    introAria: '導入',
    introCopy: '音楽は、3つの要素から始まった。',
    introSub: '師弟の線と様式の受け渡しで、約3400年をたどる。',
    introStartBtn: '12の音の弧を見る',
    introExploreBtn: '自由に探索',
    guidePanelAria: 'ストーリーガイド',
    guideStoriesAria: 'ストーリー選択',
    guidePrev: '前へ',
    guidePause: '一時停止',
    guideResume: '再開',
    guideNext: '次へ',
    guideExit: '終了',
    guideAnnounce: (step, total, type, nameA, nameB) => `${step} / ${total}、${type}、${nameA}と${nameB}`,
    guideBasis: (basis) => `根拠: ${basis}`,
    detailDefaultTitle: 'ノードを選んでください',
    detailDefaultBody: '球をクリックすると詳細が出ます。ドラッグで回転、ホイールで拡大縮小。',
    closeBtn: '閉じる',
    detailFieldLine: (field, group) => `分野: ${field}（${group}）`,
    detailYearLine: (yearLabel, conf) => (conf ? `年: ${yearLabel}（${conf}）` : `年: ${yearLabel}`),
    detailSourceLine: (source, id) => `出所: ${source} / ID: ${id}`,
    detailRelHeading: (hasRel) => (hasRel ? '関係 ' : '関係 なし'),
    detailRelItem: (type, name, basis) => (basis ? `${type} — ${name}（${basis}）` : `${type} — ${name}`),
    wikiLoading: 'Wikipediaを検索中…',
    wikiRead: 'Wikipediaで読む',
    wikiNotFound: 'Wikipediaでは見つかりませんでした',
    wikiError: 'Wikipediaの要約を取得できませんでした',
    wikiSearchLink: (name) => `Wikipediaで『${name}』を検索`,
    aboutBody1: '音楽の人物・作品・技法・様式をノードに、関係をエッジに結んだ 3D 関連地図です。土台にはリズム・メロディ・ハーモニーの3要素を置きます。人物と人物は記録のある師弟だけを直接つなぎ、それ以外は様式を経由します。',
    aboutBody2Html: 'エッジは関係の種別ごとに描き分けています：<strong>師弟</strong>（黄・太線）／<strong>制作</strong>（白）／<strong>発明</strong>（青緑）／<strong>確立</strong>（桃）／<strong>帰属</strong>（紫・破線）／<strong>系譜</strong>（青）／<strong>実現</strong>（橙）／<strong>可能にした</strong>（緑・破線）／<strong>派生</strong>（黄緑・破線）。',
    aboutNote1: 'エッジは関係の年に到達し、かつ両端のノードが出現した後に表示されます。人物は生年、作品は完成年、技法は発明・実用化の年、様式は始まりの年で現れます。「推定」の年は文献照合前の候補です。',
    aboutNote2: '操作: 球をクリックすると詳細が出ます。ドラッグで回転、ホイールで拡大縮小、球をドラッグして離すとバネで戻ります。',
    epochContinue: 'つづける',
  },
  en: {
    docTitle: 'Map of Music',
    metaDescription: 'Music began with rhythm, melody, and harmony. People connect through mentorship; works and techniques connect through styles in this 3D map.',
    siteTitle: 'Map of Music',
    guideBtn: 'Guide',
    aboutBtnLabel: 'About this map',
    aboutBtnCompact: 'About',
    langSwitchAria: 'JA/EN: 日本語に切り替え',
    playText: ' Play',
    pauseText: ' Pause',
    playAria: 'Play',
    pauseAria: 'Pause',
    timeSliderAria: 'Timeline position',
    settingsBtn: 'Display settings',
    typeFilterLabel: 'Relation filter:',
    typeFilterAll: 'All',
    typeMentorship: 'Mentorship',
    typeCreated: 'Created',
    typeInvented: 'Invented',
    typeEstablished: 'Established',
    typeBelongs: 'Belongs to',
    typeLineage: 'Lineage',
    typeRealized: 'Realized in',
    typeEnabled: 'Enabled',
    typeDerived: 'Derived',
    searchPlaceholder: 'Search nodes (name or ID)',
    searchAria: 'Search nodes',
    epochOffLabel: 'Hide epoch cards',
    countLabel: (shown, total) => `Nodes: ${shown} / ${total}`,
    overviewBtn: 'Reset view',
    guideError: 'Guide data does not match the map',
    introAria: 'Introduction',
    introCopy: 'Music began with three elements.',
    introSub: 'Trace some 3,400 years through mentorship and the handing-down of styles.',
    introStartBtn: 'Watch the twelve-note arc',
    introExploreBtn: 'Explore freely',
    guidePanelAria: 'Story guide',
    guideStoriesAria: 'Select a story',
    guidePrev: 'Prev',
    guidePause: 'Pause',
    guideResume: 'Resume',
    guideNext: 'Next',
    guideExit: 'Exit',
    guideAnnounce: (step, total, type, nameA, nameB) => `Step ${step} of ${total}: ${type} between ${nameA} and ${nameB}`,
    guideBasis: (basis) => `Basis: ${basis}`,
    detailDefaultTitle: 'Select a node',
    detailDefaultBody: 'Click a sphere to view details. Drag to rotate, scroll to zoom.',
    closeBtn: 'Close',
    detailFieldLine: (field, group) => `Field: ${field} (${group})`,
    detailYearLine: (yearLabel, conf) => (conf ? `Year: ${yearLabel} (${conf})` : `Year: ${yearLabel}`),
    detailSourceLine: (source, id) => `Source: ${source} / ID: ${id}`,
    detailRelHeading: (hasRel) => (hasRel ? 'Relations' : 'Relations: none'),
    detailRelItem: (type, name, basis) => (basis ? `${type} — ${name} (${basis})` : `${type} — ${name}`),
    wikiLoading: 'Searching Wikipedia…',
    wikiRead: 'Read on Wikipedia',
    wikiNotFound: 'No Wikipedia article found',
    wikiError: 'Could not load Wikipedia summary',
    wikiSearchLink: (name) => `Search Wikipedia for "${name}"`,
    aboutBody1: 'A 3D map of people, works, techniques, and styles in music, built on the three elements of rhythm, melody, and harmony. People connect directly only through documented mentorship; everything else connects through styles.',
    aboutBody2Html: 'Edges are styled by relation type: <strong>Mentorship</strong> (yellow, thick) / <strong>Created</strong> (white) / <strong>Invented</strong> (teal) / <strong>Established</strong> (pink) / <strong>Belongs to</strong> (purple, dashed) / <strong>Lineage</strong> (blue) / <strong>Realized in</strong> (orange) / <strong>Enabled</strong> (green, dashed) / <strong>Derived</strong> (lime, dashed).',
    aboutNote1: 'An edge appears once its year is reached and both endpoint nodes have appeared. People appear by birth year, works by completion, techniques by invention or adoption, and styles by their beginning. Years marked "Estimated" are preliminary.',
    aboutNote2: 'Controls: Click a sphere for details. Drag to rotate, scroll to zoom, and drag-and-release a sphere to see it spring back.',
    epochContinue: 'Continue',
  },
};

export const TYPE_LABELS = {
  '師弟': { ja: '師弟', en: 'Mentorship' },
  '制作': { ja: '制作', en: 'Created' },
  '発明': { ja: '発明', en: 'Invented' },
  '確立': { ja: '確立', en: 'Established' },
  '帰属': { ja: '帰属', en: 'Belongs to' },
  '系譜': { ja: '系譜', en: 'Lineage' },
  '実現': { ja: '実現', en: 'Realized in' },
  '可能にした': { ja: '可能にした', en: 'Enabled' },
  '派生': { ja: '派生', en: 'Derived' },
};

// ノード種別ごとの形状（map-engine Issue #27）。人物=球／作品=板／技法・要素=八面体／様式=リング。
export const TYPE_SHAPES = {
  '人物': { shape: 'sphere', ja: '人物', en: 'Person' },
  '作品': { shape: 'plate', ja: '作品', en: 'Work' },
  '技法': { shape: 'octahedron', ja: '技法', en: 'Technique' },
  '様式': { shape: 'ring', ja: '様式', en: 'Style' },
  '要素': { shape: 'octahedron', ja: '要素', en: 'Element' },
};

// 種別はノード名末尾の（種別）から読む（data.json に種別フィールドが無いため）。
export const NODE_TYPE_OF = node => {
  const m = /（([^）]+)）$/.exec(node.name || '');
  return m ? m[1] : null;
};

export const GROUP_LABELS = {
  '数学': { ja: '数学', en: 'Math' },
  '物理': { ja: '物理', en: 'Physics' },
  '化学': { ja: '化学', en: 'Chemistry' },
  'プロジェクト': { ja: 'プロジェクト', en: 'Project' },
  'ハブ': { ja: 'ハブ', en: 'Hub' },
  '数秘術': { ja: '数秘術', en: 'Numerology' },
  '計測・実験': { ja: '計測・実験', en: 'Measurement & Experiment' },
  '技術': { ja: '技術', en: 'Technology' },
  '理論': { ja: '理論', en: 'Theory & Elements' },
  'クラシック': { ja: 'クラシック', en: 'Classical' },
  'ジャズ': { ja: 'ジャズ', en: 'Jazz' },
  'ポップス': { ja: 'ポップス', en: 'Pop & Rock' },
  '民族・伝統': { ja: '民族・伝統', en: 'Folk & Traditional' },
  '電子音楽': { ja: '電子音楽', en: 'Electronic' },
};

export const CONF_LABELS = {
  '確実': { ja: '確実', en: 'Verified' },
  '確定': { ja: '確定', en: 'Verified' },
  '推定': { ja: '推定', en: 'Estimated' },
  'プロジェクト': { ja: 'プロジェクト', en: 'Project' },
  '表示用ハブ': { ja: '表示用ハブ', en: 'Display hub' },
};
