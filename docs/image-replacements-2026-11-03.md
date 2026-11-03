# 写真差し替え（2026-11-03）

提供写真は src/assets/sasikae 内の原本を参照しています。提供写真へのAI加工は行っていません。

| 画像 | 使用箇所 |
| --- | --- |
| 160208.jpg | 美容ルームの道具写真 |
| 160209.jpg | 店頭の写真（PhotoBand） |
| src/assets/images/IMG_2697.jpg | ヒーローの店舗外観（追加修正で変更前に復元） |
| src/assets/images/IMG_2691.png | アクセス欄の案内図（追加した入口写真を削除し、変更前に復元） |
| 160212.jpg | 美容ルーム店内 |
| 160282.jpg | カフェのスイーツ写真 |
| src/assets/images/cafe-locomoco-natural.png | カフェのロコモコイメージ（AI生成） |

## ロコモコの生成

生成方法: built-in image_gen（CLI/APIフォールバックは不使用）。
参照: 160282.jpg は光・背景・色味の参考。従来の cafe-main-visual.png はロコモコの料理構成の参考。
追加修正の指示により、サイト上のロコモコのキャプションと代替テキストから「AI生成」「イメージ」の表記を削除しています。

### 使用したプロンプト（原文）

```text
Use case: photorealistic-natural
Asset type: Japanese neighborhood takeaway cafe website menu photograph, landscape 4:3.
Primary request: Generate one natural-looking photograph of a single loco moco takeaway meal, with restrained processing and an everyday, unstyled camera appearance.
Input images: Image 1 (160282.jpg) is the primary reference for the actual cafe's photographic mood, wooden wall background, off-white cloth-covered table, soft ambient light, modest contrast, and imperfect everyday textures. Image 2 (cafe-main-visual.png) is a secondary reference ONLY for the existing loco moco food identity in the back right: rice, hamburger patty with minced-meat tomato sauce, fried egg, lettuce and tomato in a black oval takeaway tray. Do not reproduce its oversaturated, glossy advertising look or the pasta and sandwich.
Scene/backdrop: Place a single black oval takeaway tray on an off-white cloth on a small cafe table, with a simple brown wooden wall softly behind, consistent with Image 1. Camera at a modest downward three-quarter angle. Show the entire tray with a little breathing room.
Subject: Ordinary one-person serving of loco moco: white rice, a modest handmade hamburger patty, a restrained amount of brown-red minced-meat sauce, one fried egg with naturally irregular white and intact yolk, small simple lettuce and tomato side. Keep the portion practical and unstyled.
Style/medium: Unretouched-looking everyday cafe food photograph. Realistic uneven food surfaces, modest shine, natural cooking marks, subtle camera grain, plausible focus and depth of field, neutral warm color.
Lighting/mood: Soft available daylight, gentle ordinary shadows, no studio spotlight.
Constraints: Only the single meal; no drinks, desserts, cutlery, hands, text, lettering, logo or watermark. No collage. Avoid over-saturation, HDR, excessive clarity, excessive shine, perfect symmetry, artificial steam, dramatic bokeh, luxury styling, glossy commercial food styling, CGI or illustration.
This is a generated illustrative meal image, not a documentary photograph of the business.
```

## 実装後の確認

ユーザーの指示により、ビルド・開発サーバー起動・ブラウザ表示確認は実施していません。

