# 音楽の関連地図

音楽の人物・作品・技法・様式をノードに、関係をエッジに結んだ 3D 関連地図です。土台にはリズム・メロディ・ハーモニーの3要素を置きます。

2026-12-19時点で383ノード・539エッジ・エポック22件。年代の範囲は紀元前1400年〜1991年です。

- 公開ページ: https://ypsilonmeister.github.io/music-map/
- 設計: [DESIGN.md](DESIGN.md)
- 統合の判断記録: [RECONCILIATION.md](RECONCILIATION.md)
- 正本データ: `nodes_merged.csv` / `edges_merged.csv`（`engine/build_data.py` で `data.json` を生成）

シリーズ: [数と法則の関連地図](https://ypsilonmeister.github.io/number-law-map/) ／ [様式と人の関連地図](https://ypsilonmeister.github.io/art-architecture-map/)
エンジン: 3地図共通の [map-engine](https://github.com/ypsilonmeister/map-engine) を `engine/` に submodule として取り込んでいます。
