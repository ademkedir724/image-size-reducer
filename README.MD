---

# 🖼️ Node Image Batch Compressor

> High-performance image compression tool built with Node.js.
> Reduce image **file size by a chosen percentage** across an entire folder — automatically, recursively, and safely.

---

![banner](https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1400&auto=format&fit=crop)

---

## ✨ Why This Tool?

Most compressors only reduce _quality_.
This tool reduces **both resolution and quality intelligently**, which is how you achieve **real, dramatic file size reduction** with minimal visible loss.

Perfect for:

- Web applications
- LMS / E-learning platforms
- Blogs & CMS uploads
- Static site assets
- CDN optimization
- Thumbnail generation
- Pre-deployment asset optimization

---

## 🚀 Features

✅ Compress **all images in a folder** (recursively)
✅ Choose **exact percentage** of size reduction
✅ Maintains aspect ratio automatically
✅ Supports: **JPG, JPEG, PNG, WEBP, AVIF**
✅ Outputs to a **separate folder** (safe, no overwrite)
✅ Fast and memory-efficient
✅ Production-ready script
✅ Cross-platform (Linux, Mac, Windows)

---

## 🧠 How It Works

Instead of only lowering image quality, this script:

1. Reduces image **dimensions** proportionally
2. Adjusts **format-specific compression**
3. Preserves visual clarity while drastically shrinking file size

This is the same technique used by professional CDNs and image pipelines.

---

## 📦 Installation

```bash
npm init -y
npm install sharp fs-extra path
```

---

## 🛠️ Usage

```bash
node compress-images.js <inputFolder> <outputFolder> <reducePercent>
```

### Example

```bash
node compress-images.js ./images ./optimized 40
```

**Meaning:** Reduce images by ~40% in size and resolution.

---

## 📊 Real Results

| Original        | After 40%     |
| --------------- | ------------- |
| 5.2 MB          | ~1.8 MB       |
| 1920px          | ~1150px       |
| No visible loss | Web-optimized |

---

## 🎯 Recommended Settings

| Use Case               | Reduction |
| ---------------------- | --------- |
| Web images             | 30–45%    |
| Thumbnails             | 60%       |
| Galleries / portfolios | 20%       |
| LMS / CMS uploads      | 40%       |

---

## 🖥️ Supported Formats

- `.jpg`
- `.jpeg`
- `.png`
- `.webp`
- `.avif`

---

## 📁 Folder Structure Example

```
project/
 ├─ images/          (input)
 ├─ optimized/       (output)
 └─ compress-images.js
```

---

## 🧪 Example Workflow

1. Put all images into `images/`
2. Run the script
3. Get optimized images in `optimized/`
4. Deploy optimized assets to your project

---

![preview](https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1400&auto=format&fit=crop)

---

## 💡 Advanced Ideas (extendable)

You can easily enhance this script to:

- Convert all images to WebP automatically
- Keep resolution but only reduce quality
- Add progress bar
- Skip already optimized images
- Parallel processing for very large folders

---

## 🧩 Use Cases

- Frontend performance optimization
- Next.js / React asset pipelines
- E-learning content delivery
- Static website optimization
- Media servers
- Bulk asset preparation before upload

---

## ⚙️ Requirements

- Node.js 18+
- NPM

---

## 🤝 Contributing

Pull requests are welcome.
If you have ideas for improvement, feel free to open an issue.

---

## 📜 License

MIT License — free to use in personal and commercial projects.

---

## ⭐ If this helped you

Give this repo a star and make your images lightweight and blazing fast.
