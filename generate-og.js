const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link href="https://api.fontshare.com/v2/css?f[]=switzer@400,500&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; overflow: hidden;
    background: #ffffff;
    font-family: 'Switzer', sans-serif;
    display: flex;
  }
  .left {
    width: 56px;
    background: #121212;
    flex-shrink: 0;
  }
  .content {
    flex: 1;
    padding: 64px 72px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .tag {
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: #a5a5a5;
  }
  .name {
    font-size: 72px;
    font-weight: 500;
    color: #121212;
    line-height: 1.05;
    letter-spacing: -0.02em;
    margin-top: 32px;
  }
  .role {
    font-size: 24px;
    font-weight: 400;
    color: #a5a5a5;
    margin-top: 16px;
  }
  .bottom {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
  .url {
    font-size: 14px;
    color: #a5a5a5;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  .badge {
    width: 64px;
    height: 64px;
    background: #121212;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 36px;
    font-weight: 700;
    color: #ffffff;
    font-family: Georgia, serif;
    border-radius: 14px;
  }
</style>
</head>
<body>
  <div class="left"></div>
  <div class="content">
    <div>
      <div class="tag">Portfolio · About</div>
      <div class="name">Randheer<br>Kumar</div>
      <div class="role">Staff Product Designer</div>
    </div>
    <div class="bottom">
      <div class="url">randheerkumar.com</div>
      <div class="badge">R</div>
    </div>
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
  console.log('OG image created: media/og-about.png');
})();
