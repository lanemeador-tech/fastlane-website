# Fastlane Website

Luxury car rental website built with Next.js, React, TypeScript, and Tailwind CSS.

## Local development

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```powershell
npm run build
npm run start
```

## Inquiry handling

- In local development, inquiry submissions are stored in `data/inquiries.json`.
- In production, the app does not rely on filesystem persistence.
- To connect inquiries to email, a CRM, or an automation workflow, set `INQUIRY_WEBHOOK_URL` in your environment.
- When `INQUIRY_WEBHOOK_URL` is set, the backend route will POST each inquiry payload to that endpoint.

Example deployment payload shape:

```json
{
  "inquiry": {
    "id": "uuid",
    "submittedAt": "2026-04-05T12:00:00.000Z",
    "status": "new",
    "source": "website",
    "fullName": "Client Name",
    "phoneNumber": "(555) 555-5555",
    "email": "name@example.com",
    "desiredCar": "Vehicle Name",
    "pickupDate": "2026-04-08",
    "returnDate": "2026-04-10",
    "pickupLocation": "Hotel or airport",
    "specialRequests": "Optional notes"
  }
}
```

## Easiest deployment

The easiest deployment path is [Vercel](https://vercel.com), which is also the platform most closely aligned with Next.js.

### Deploy with Vercel

1. Push this project to GitHub.
2. Sign in to Vercel.
3. Import the GitHub repository.
4. Add any environment variables you need, especially `INQUIRY_WEBHOOK_URL` if you want production inquiry forwarding.
5. Click deploy.

Vercel will detect Next.js automatically and use the correct build settings.
