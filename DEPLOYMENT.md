# Deployment Guide — ANTARDRISTI Leadership Experience (Netlify + Google Sheets)

## 1. Google Sheets Setup

Target Spreadsheet:
`https://docs.google.com/spreadsheets/d/104eDIuNJsGkkz33nukf4DDvLBTU3Vm03WZ7dzK3LAwQ/edit?gid=0#gid=0`

- **Spreadsheet ID:** `104eDIuNJsGkkz33nukf4DDvLBTU3Vm03WZ7dzK3LAwQ`
- Keep the spreadsheet private (share only with authorised organisers).

## 2. Google Apps Script Setup

1. Open the Google Spreadsheet above and go to **Extensions → Apps Script**.
2. Replace `Code.gs` with the contents of `google-apps-script/Code.gs`.
3. Enable `appsscript.json` in Project Settings (**Show "appsscript.json" manifest file in editor**) and paste `google-apps-script/appsscript.json`.
4. In **Project Settings → Script Properties**, add:
   - `SPREADSHEET_ID`: `104eDIuNJsGkkz33nukf4DDvLBTU3Vm03WZ7dzK3LAwQ`
   - `SUBMISSION_SECRET`: `<a strong random secret string>`
5. In the Apps Script editor, select `setupSheet` and click **Run** once to create and format the `Participant Responses` worksheet (headers, frozen row 1, filters, plain-text Contact Number column).
6. Click **Deploy → New deployment → Web app**:
   - **Execute as:** Me (deployment owner)
   - **Who has access:** Anyone
7. Copy the deployed **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## 3. Netlify Deployment

1. Build configuration is already defined in `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`
   - Redirect `/api/submit` → `/.netlify/functions/submit`
2. In Netlify **Site configuration → Environment variables**, add:
   - `APPS_SCRIPT_URL`: `<your Apps Script Web App URL>`
   - `SUBMISSION_SECRET`: `<same secret configured in Apps Script>`
3. Deploy via Netlify Git integration or Netlify CLI:
   ```bash
   npm run build
   npx netlify deploy --prod --dir=dist
   ```

## 4. Event QR Code Generation

Once the live Netlify URL is verified, regenerate the QR code for that exact URL:

```bash
node scripts/generate-qr.mjs https://your-verified-netlify-url
```

Outputs:
- `public/qr/antardristi-qr.png`
- `public/qr/antardristi-qr.svg`
