# QR Code Generator API

A Node.js + Express API that generates QR code PNG images from user input (URL, text, or any string).

## What This Service Does

- Accepts text data via API
- Normalizes and validates content
- Generates deterministic, high-quality QR PNG output
- Returns image bytes directly (no uploads, no AI pipeline)

## Stack

- Node.js
- Express.js
- qrcode
- Security middleware: helmet, express-rate-limit
- Logging: morgan

## Project Structure

```text
qr-system/
  src/
    controllers/qrController.js
    routes/qrRoutes.js
    services/qrService.js
    utils/errorHandler.js
    utils/validator.js
  server.js
  package.json
  .env
  test.html
```

## Environment Variables

```env
PORT=3000
NODE_ENV=development
CORS_ORIGINS=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
REQUEST_BODY_LIMIT=64kb
```

Production note:
- Set `NODE_ENV=production`.
- Set `CORS_ORIGINS` to your deployed Flutter web domain(s) if using Flutter Web.
- Mobile Flutter apps are not browser-origin restricted by CORS.

## Run (pnpm)

```bash
pnpm install
pnpm dev
```

Production start:

```bash
pnpm start
```

## API Endpoints

### Health

`GET /health`

### Generate QR

`POST /api/qr/generate`

Request body:

```json
{
  "data": "https://example.com"
}
```

Response:
- `200 OK`
- `Content-Type: image/png`
- Binary PNG image

cURL example:

```bash
curl -X POST http://localhost:3000/api/qr/generate \
  -H "Content-Type: application/json" \
  -d '{"data":"https://example.com"}' \
  --output qr-code.png
```

## Flutter Integration

Use an HTTP POST request to `/api/qr/generate` and read response bytes as PNG.

## Deployment Checklist

1. Set production env vars (`NODE_ENV`, `CORS_ORIGINS`, rate-limit values).
2. Run with process manager or platform runtime (`pnpm start`).
3. Ensure HTTPS is enabled on the cloud domain.
4. Verify endpoints:
   - `GET /health`
   - `POST /api/qr/generate`
5. Share base URL + API contract with Flutter team.

## DevOps Handover

Provide:
- Repository URL/branch
- Start command: `pnpm start`
- Port: `PORT` env var
- Health endpoint: `/health`
- API endpoint: `POST /api/qr/generate`
- Required env vars listed above
