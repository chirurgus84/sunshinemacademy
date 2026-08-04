# Sunshine Montessori Academy Website

Static multi-page website for **sunshinemacademy.com**, built for **GitHub → Netlify** deploy (same approach as Sunshine CPR Training).

## Pages

| URL | File |
|-----|------|
| `/` | `index.html` |
| `/about` | `about.html` |
| `/services` | `services.html` |
| `/appointments` | `appointments.html` |
| `/faqs` | `faqs.html` |
| `/get-in-touch` | `get-in-touch.html` |

## Features

- Shared design system (cream / navy / sun palette, matching Sunshine brand family)
- Acuity Scheduling embed (`owner=14537778`)
- Netlify Forms contact form (`name="contact"`)
- Enrollment PDF downloads under `assets/forms/`
- SEO: meta tags, sitemap, robots.txt
- Redirects from old Squarespace paths (`/home`, `/cart`, `/contact`, etc.)

## Local preview

Open `index.html` in a browser, or from this folder:

```bash
npx --yes serve .
```

## Deploy to Netlify (GitHub method)

1. Create a new **public or private** GitHub repository (e.g. `sunshine-montessori-academy`).
2. Push this `Website` folder as the repo root (all HTML/CSS/JS at the root).
3. In Netlify: **Add new site → Import an existing project → GitHub**.
4. Select the repo.
5. Build settings:
   - **Build command:** *(leave empty)*
   - **Publish directory:** `.` (or leave default if site is repo root)
6. Deploy.
7. In Netlify → **Domain management**, add `sunshinemacademy.com` and `www.sunshinemacademy.com`.
8. Update DNS at Google Domains / Squarespace Domains / wherever the domain lives:
   - Follow Netlify’s exact DNS records for apex + `www`
   - **Do not change** Google MX records (email stays on Google Workspace)
9. Netlify → **Forms**: confirm the `contact` form appears after first deploy (submit a test message).
10. Netlify → **Form notifications**: set email to `admin@sunshinemacademy.com`.

## After DNS cutover

- Test: home, about, services, appointments (Acuity), FAQs, contact form
- Keep Squarespace live until Netlify site is verified (you already canceled renewal—use remaining term as fallback)

## Contact

- Phone: (949) 326-6741  
- Email: admin@sunshinemacademy.com  
