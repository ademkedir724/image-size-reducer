#!/usr/bin/env node

/**
 * Image batch compressor
 * Usage:
 * node compress-images.js ./input ./output 40
 * (40 = reduce size by ~40%)
 */

const sharp = require("sharp");
const fs = require("fs-extra");
const path = require("path");

const inputDir = process.argv[2];
const outputDir = process.argv[3];
const reducePercent = parseInt(process.argv[4], 10);

if (!inputDir || !outputDir || isNaN(reducePercent)) {
    console.log(`
Usage:
node compress-images.js <inputFolder> <outputFolder> <reducePercent>

Example:
node compress-images.js ./images ./optimized 40
`);
    process.exit(1);
}

const supported = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

async function processImage(filePath, relativePath) {
    const ext = path.extname(filePath).toLowerCase();
    if (!supported.includes(ext)) return;

    const outputPath = path.join(outputDir, relativePath);
    await fs.ensureDir(path.dirname(outputPath));

    const image = sharp(filePath);
    const metadata = await image.metadata();

    // Reduce dimensions proportional to target reduction
    const scaleFactor = 1 - reducePercent / 100;
    const newWidth = Math.floor(metadata.width * scaleFactor);

    let pipeline = image.resize({ width: newWidth });

    // Format-specific compression
    if (ext === ".jpg" || ext === ".jpeg") {
        pipeline = pipeline.jpeg({
            quality: Math.max(30, 100 - reducePercent),
            mozjpeg: true,
        });
    } else if (ext === ".png") {
        pipeline = pipeline.png({
            compressionLevel: 9,
            quality: Math.max(30, 100 - reducePercent),
        });
    } else if (ext === ".webp") {
        pipeline = pipeline.webp({
            quality: Math.max(30, 100 - reducePercent),
        });
    } else if (ext === ".avif") {
        pipeline = pipeline.avif({
            quality: Math.max(30, 100 - reducePercent),
        });
    }

    await pipeline.toFile(outputPath);
    console.log(`✔ Compressed: ${relativePath}`);
}

async function walkDir(dir, base = dir) {
    const files = await fs.readdir(dir);

    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = await fs.stat(fullPath);

        if (stat.isDirectory()) {
            await walkDir(fullPath, base);
        } else {
            const relative = path.relative(base, fullPath);
            await processImage(fullPath, relative);
        }
    }
}

(async () => {
    console.log(`Starting compression: ${reducePercent}% reduction\n`);
    await walkDir(inputDir);
    console.log("\n✅ Done. Optimized images saved to:", outputDir);
})();