import { chromium } from 'playwright';
import fs from 'fs';
fs.mkdirSync('shots', {recursive: true});
const shots = [
 ['1-before-desktop', '/preview.html', 1280, 800],
 ['2-after-desktop', '/preview.html?theme=povhub', 1280, 800],
 ['3-before-mobile', '/preview.html', 390, 844],
 ['4-after-mobile', '/preview.html?theme=povhub&mobile=1', 390, 844],
 ['5-after-mobile-drawer', '/preview.html?theme=povhub&mobile=1&drawer=1', 390, 844],
 ['6-after-mobile-prompt', '/preview.html?theme=povhub&mobile=1&prompt=1', 390, 844],
];
const browser = await chromium.launch({args: ['--no-sandbox']});
for (const [name, url, w, h] of shots) {
  const page = await browser.newPage({viewport: {width: w, height: h}});
  await page.goto('http://localhost:8790' + url, {waitUntil: 'networkidle'});
  await page.waitForTimeout(400);
  await page.screenshot({path: 'shots/' + name + '.png'});
  await page.close();
  console.log('shot', name);
}
await browser.close();
