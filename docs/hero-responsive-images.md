# Responsive hero images

元写真: `src/assets/images/IMG_2697.jpg`

デスクトップ・タブレットは組み込み image_gen で写真外側の領域を生成し、`output/imagegen/compose-hero.mjs` で元写真を再配置しています。店舗が写る長方形の領域は、元写真を縦横比を保って拡大したものです。生成結果の店舗部分は使用していません。

| 画面幅 | 使用画像 | サイズ |
| --- | --- | --- |
| 1200px以上 | `src/assets/images/hero-storefront-desktop.png` | 1536 × 864 |
| 721〜1199px | `src/assets/images/hero-storefront-tablet.png` | 1024 × 1360 |
| 720px以下 | `src/assets/images/sp-hero.png` | ユーザー指定の画像 |

スマートフォン画像はユーザー指定により `sp-hero.png` を使用。新しい生成・編集はしていません。

## Generation prompts

### desktop

```text
EDIT / OUTPAINT ONLY. The provided PNG is the EDIT TARGET, not an inspiration image. It contains an ORIGINAL REAL PHOTOGRAPH in an otherwise transparent canvas (transparent areas may display black). Fill ONLY transparent canvas areas around the photograph with a seamless natural continuation. Keep the entire existing photograph at EXACTLY its current coordinates, size, perspective, colors, lighting, and contents. Do not redraw, beautify, straighten, move, enlarge, shrink, redesign, relight, or change the original shop at all. Preserve all existing pixels and text in the original photographed rectangle. The camera tilt, reflections, chairs, plants, signs, stickers and neighboring fragments must stay exactly as provided.
Do not fill transparent areas with flat black. Continue only the existing surroundings in a photorealistic manner with consistent perspective and daylight. Do not create another shop, another sign, another doorway, duplicate chairs, extra objects, or people. No new text, watermarks or graphic overlays. Match the edit-target canvas dimensions and composition exactly. Result must be fully opaque.
Use case: precise-object-edit. Asset: website hero photo expanded at its margins.
Desktop canvas: 1536x864 pixels. Protected photograph rectangle: x=716, y=80, width=820, height=783. All of that rectangle is immutable. Outpaint mostly to the LEFT of it and a small area ABOVE it. Continue the same neighboring building exterior/sky/ground where the edges dictate, retaining the exact tilted camera perspective. Make the far-left area subdued and low-detail for existing web text; do not change anything inside the original rectangle to achieve this. Seamlessly extend the top cream facade, blue sky and dark neighboring wall as appropriate from their actual edge pixels. Do not generate a second Fuhs storefront.
```

### tablet

```text
EDIT / OUTPAINT ONLY. The provided PNG is the EDIT TARGET, not an inspiration image. It contains an ORIGINAL REAL PHOTOGRAPH in an otherwise transparent canvas (transparent areas may display black). Fill ONLY transparent canvas areas around the photograph with a seamless natural continuation. Keep the entire existing photograph at EXACTLY its current coordinates, size, perspective, colors, lighting, and contents. Do not redraw, beautify, straighten, move, enlarge, shrink, redesign, relight, or change the original shop at all. Preserve all existing pixels and text in the original photographed rectangle. The camera tilt, reflections, chairs, plants, signs, stickers and neighboring fragments must stay exactly as provided.
Do not fill transparent areas with flat black. Continue only the existing surroundings in a photorealistic manner with consistent perspective and daylight. Do not create another shop, another sign, another doorway, duplicate chairs, extra objects, or people. No new text, watermarks or graphic overlays. Match the edit-target canvas dimensions and composition exactly. Result must be fully opaque.
Use case: precise-object-edit. Asset: website hero photo expanded at its margins.
Tablet canvas: 1024x1360 pixels. Protected photograph rectangle: x=62, y=80, width=900, height=859. All of that rectangle is immutable. Outpaint the narrow left/right strips, a small top strip, and especially the empty region BELOW the image. Below the existing tiled step, naturally continue the dark gray asphalt walkway with the same texture, perspective and daylight, becoming low-detail in the lower foreground. Keep the entire storefront exactly as supplied. No changes to existing photograph, sign, or furniture.
```

