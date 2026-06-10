# Water Off a Goose 🪿

The website for **Water Off a Goose**, a writing-therapy practice. Built with
[Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com), and set
up to deploy itself to **GitHub Pages** automatically whenever you push.

If you're non-technical, don't worry — the **[Going live](#-going-live-one-time-setup)**
section below walks you through it click by click. You won't need to install or
run anything on your computer.

---

## ✏️ Where to edit things

Everything lives in `src/`. The text content ("copy") is plain text near the top
of each section file in `src/components/`:

| What you want to change | File |
| :-- | :-- |
| Top headline, intro paragraph, buttons | `src/components/Hero.astro` |
| "Why a goose?" / about text | `src/components/About.astro` |
| The four service cards | `src/components/Services.astro` |
| "How it works" steps | `src/components/Process.astro` |
| Reviews / quotes | `src/components/Testimonials.astro` |
| **Email address & phone number** | `src/components/Contact.astro` |
| Footer text | `src/components/Footer.astro` |
| Page title / browser-tab text | `src/layouts/Layout.astro` |
| Photos & the goose logo | `public/` (replace the image files) |
| Colors & fonts | `src/styles/global.css` |

> Tip: You can edit any file right on github.com — click the file, then the
> pencil ✏️ icon, make your change, and click **Commit changes**. The site
> rebuilds and redeploys on its own within a couple of minutes.

---

## 🌐 Going live (one-time setup)

### Step 1 — Domain is already set ✅

The domain is already configured as **`wateroffagoose.com`** in both
`public/CNAME` and `astro.config.mjs`. You only need to touch these if the
domain ever changes (keep the two files identical, and use the bare/apex
domain with **no** `www`).

### Step 2 — Turn on GitHub Pages

1. On GitHub, open this repository → **Settings** (top menu) → **Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **GitHub Actions**.

That's it — there's nothing to "publish." The included workflow
(`.github/workflows/deploy.yml`) builds and deploys the site every time you push.
Watch progress under the **Actions** tab; the first run takes ~2 minutes.

### Step 3 — Point your domain at GitHub (DNS)

Log in to wherever you bought the domain (the "DNS host") and add these records.

**For the apex domain** (`wateroffagoose.com`) — add four **A** records, all with
host/name `@`:

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

For IPv6, optionally also add four **AAAA** records (host `@`):

```
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```

**For `www`** — add one **CNAME** record so `www.` redirects to the main site:

```
Host/Name: www
Value:     <your-github-username>.github.io
```

### Step 4 — Confirm the custom domain in GitHub

Back in **Settings → Pages**, the **Custom domain** box should already show your
domain (it reads it from the `CNAME` file). Once DNS has propagated (can take a
few minutes to a few hours), tick **Enforce HTTPS**. Done — you're live! 🎉

---

## 💻 Running it locally (optional, for developers)

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies (run once) |
| `npm run dev` | Start a local preview at `localhost:4321` |
| `npm run build` | Build the production site into `./dist/` |
| `npm run preview` | Preview the built site locally |
