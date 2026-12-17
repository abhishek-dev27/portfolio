# Abhishek Kumar — Full-Stack Developer Portfolio

A multi-page, color-blocked developer portfolio built with **React 19**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Lenis**, **React Router**, and **React Hook Form + Zod**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 8, React Router |
| **Styling** | Tailwind CSS v4 + CSS Section Tone Variables |
| **Animation** | Framer Motion, Lenis Smooth Scroll |
| **Forms** | React Hook Form + Zod + Formspree |
| **Icons** | Lucide React, React Icons |
| **Hosting** | Netlify |

---

## Local Development

```bash
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## Deploying to Netlify

1. **Connect Repository**: Log in to [Netlify](https://app.netlify.com/), click **Add new site → Import an existing project**, and select your GitHub repository.
2. **Build Settings** *(auto-detected from `netlify.toml`)*:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `20`
3. **Environment Variables** *(Site configuration → Environment variables)*:
   - `GMAIL_USER`: Gmail address used by `netlify/functions/contact.mjs`
   - `GMAIL_APP_PASSWORD`: 16-character Google App Password (marked secret, scoped to Functions)
   - `CONTACT_TO_EMAIL`: Optional recipient email override (defaults to `GMAIL_USER`)
   - `VITE_FORM_ENDPOINT`: Optional external form endpoint override (leave blank to use `/.netlify/functions/contact`)
   - `VITE_ADMIN_PIN`: Optional custom passcode for `/admin`
4. **Live Site**: https://abhishek-dev27-portfolio.netlify.app (or set a custom domain under **Domain management → Add a domain**).
5. **Custom Domain**: Go to **Domain management → Add a domain** and follow the DNS instructions to point your custom domain with automatic HTTPS.
