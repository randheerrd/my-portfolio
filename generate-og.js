const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const photoPath = path.resolve(__dirname, 'media/randheer-photo.jpg');
const photoExists = fs.existsSync(photoPath);
const photoDataUri = photoExists
  ? 'data:image/jpeg;base64,' + fs.readFileSync(photoPath).toString('base64')
  : null;

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; overflow: hidden;
    background: #ffffff;
    font-family: -apple-system, 'Helvetica Neue', Arial, sans-serif;
    display: flex;
    align-items: center;
    padding: 60px 72px;
    gap: 64px;
  }
  .photo {
    width: 360px;
    height: 360px;
    border-radius: 20px;
    overflow: hidden;
    flex-shrink: 0;
    background: #e8e8e8;
  }
  .photo img {
    width: 100%; height: 100%;
    object-fit: cover;
    object-position: center top;
    filter: grayscale(100%);
  }
  .photo-placeholder {
    width: 100%; height: 100%;
    background: #121212;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 80px;
    font-weight: 700;
    color: #ffffff;
    font-family: Georgia, serif;
  }
  .text {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0;
  }
  .label {
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #a5a5a5;
    margin-bottom: 20px;
  }
  .name {
    font-size: 68px;
    font-weight: 700;
    color: #121212;
    line-height: 1.0;
    letter-spacing: -0.03em;
  }
  .role {
    font-size: 28px;
    font-weight: 400;
    color: #555555;
    margin-top: 18px;
    line-height: 1.3;
  }
  .domain {
    font-size: 16px;
    color: #a5a5a5;
    margin-top: 40px;
    letter-spacing: 0.04em;
  }
</style>
</head>
<body>
  <div class="photo">
    ${photoDataUri
      ? `<img src="${photoDataUri}" alt="Randheer Kumar">`
      : `<div class="photo-placeholder">R</div>`
    }
  </div>
  <div class="text">
    <div class="label">Portfolio</div>
    <div class="name">Randheer<br>Kumar</div>
    <div class="role">Staff Product Designer</div>
    <div class="domain">randheerrd.github.io</div>
  </div>
</body>
</html>`;

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 2 });
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'media/og-about.png' });
  await browser.close();
  if (photoExists) {
    console.log('OG image created with photo: media/og-about.png');
  } else {
    console.log('OG image created (no photo found at media/randheer-photo.jpg — using placeholder)');
  }
})();
