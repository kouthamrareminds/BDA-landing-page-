import fs from 'node:fs/promises';
import path from 'node:path';
import QRCode from 'qrcode';

const targetUrl = process.argv[2] || 'https://rareminds.in/events/antardristi';
const outDir = path.resolve(process.cwd(), 'public', 'qr');

await fs.mkdir(outDir, { recursive: true });

const pngPath = path.join(outDir, 'antardristi-qr.png');
const svgPath = path.join(outDir, 'antardristi-qr.svg');

await QRCode.toFile(pngPath, targetUrl, {
  width: 1024,
  margin: 2,
  color: {
    dark: '#0B1424',
    light: '#FFFFFF',
  },
  errorCorrectionLevel: 'H',
});

const svgString = await QRCode.toString(targetUrl, {
  type: 'svg',
  margin: 2,
  color: {
    dark: '#0B1424',
    light: '#FFFFFF',
  },
  errorCorrectionLevel: 'H',
});

await fs.writeFile(svgPath, svgString, 'utf8');

console.log(`Generated QR codes for: ${targetUrl}`);
console.log(`- PNG: ${pngPath}`);
console.log(`- SVG: ${svgPath}`);
