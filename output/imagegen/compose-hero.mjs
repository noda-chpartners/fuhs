import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const original = path.join(root, 'src/assets/images/IMG_2697.jpg');
const work = path.join(root, 'output/imagegen');
const destination = path.join(root, 'src/assets/images');
const variants = {
  desktop: { width: 1536, height: 864, photoWidth: 820, left: 716, top: 80 },
  tablet: { width: 1024, height: 1360, photoWidth: 900, left: 62, top: 80 },
};

const [mode, variant, generatedPath] = process.argv.slice(2);
await fs.mkdir(work, { recursive: true });

async function originalPhoto(spec) {
  return sharp(original).rotate().resize({ width: spec.photoWidth }).png().toBuffer();
}

if (mode === 'prepare') {
  for (const [name, spec] of Object.entries(variants)) {
    const output = path.join(work, `hero-${name}-canvas.png`);
    await sharp({ create: { width: spec.width, height: spec.height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: await originalPhoto(spec), left: spec.left, top: spec.top }])
      .png().toFile(output);
    console.log(output);
  }
} else if (mode === 'finish' && variants[variant] && generatedPath) {
  const spec = variants[variant];
  const output = path.join(destination, `hero-storefront-${variant}.png`);
  // Reinsert the source photograph so generative edits cannot alter the shop,
  // its lettering, furniture, colors, reflections, or camera perspective.
  const photo = await originalPhoto(spec);
  const layers = [];
  if (variant === 'tablet') {
    const photoMetadata = await sharp(photo).metadata();
    const generatedMetadata = await sharp(generatedPath).metadata();
    const foregroundTop = spec.top + photoMetadata.height;
    const stripHeight = Math.floor(generatedMetadata.height * 0.2);
    const foreground = await sharp(generatedPath)
      .extract({ left: 0, top: generatedMetadata.height - stripHeight, width: generatedMetadata.width, height: stripHeight })
      .resize(spec.width, spec.height - foregroundTop, { fit: 'fill' }).png().toBuffer();
    layers.push({ input: foreground, left: 0, top: foregroundTop });
  }
  layers.push({ input: photo, left: spec.left, top: spec.top });
  await sharp(generatedPath).resize(spec.width, spec.height, { fit: 'fill' }).removeAlpha()
    .composite(layers)
    .png().toFile(output);
  console.log(output);
} else {
  throw new Error('Use prepare, or finish <desktop|tablet> <generated-image-path>.');
}
