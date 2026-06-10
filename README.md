# Water Off a Goose 🪿

The website for **Water Off a Goose**, a writing-therapy practice. Built with
[Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com), and set
up to **publish itself automatically** — once it's set up, editing the website is
as easy as editing a document in your web browser. No apps to install, no code to
run on your computer.

👉 **Never used GitHub before? Start at [Part 1](#-part-1-get-your-own-copy-of-the-website).**
Everything is done by clicking buttons on websites — promise.

---

## 🧰 For the person who set this up (technical handoff)

> _If you're the friend who's running the business, you can skip this box._

This repo is meant to be handed to a non-technical owner who will run it from
their **own** GitHub account. To make that painless:

1. **Mark this repo as a template:** repo → **Settings** → tick **Template repository**.
   That gives the owner a one-click **"Use this template"** button (no cloning).
2. **Do NOT enable GitHub Pages on this temporary repo,** and ideally disable
   Actions (**Settings → Actions → General → Disable actions**). The `CNAME` file
   points at `wateroffagoose.com`; if Pages is enabled here it could try to claim
   that domain and get in the owner's way later. Left alone, the `CNAME` is inert.
3. Send the owner the link to this repo and point them at **Part 1** below.

---

## 🟢 Part 1: Get your own copy of the website

You'll do all of this in your web browser.

### 1. Make a free GitHub account
Go to [github.com](https://github.com) and sign up (it's free). GitHub is just a
website that stores your website's files and publishes them for you.

### 2. Make your own copy
On the repository page you were given, click the green **"Use this template"**
button (near the top right) → **"Create a new repository"**.

- Give it a name — `wateroffagoose` is perfect.
- Make sure it's set to **Public**.
- Click **"Create repository"**.

🎉 You now have your **own** copy of the website under your account. Everything
from here on happens in *your* copy.

### 3. Turn on automatic publishing
1. In your new repository, click **Settings** (top menu).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.

That's it. From now on, every time you make a change (see
[Editing the website](#️-editing-the-website)), the site rebuilds and republishes
itself in about 2 minutes. You can watch it happen under the **Actions** tab.

> If the **Actions** tab ever shows a banner asking you to enable workflows,
> click the button to enable them.

---

## 🌐 Part 2: Connect your domain (wateroffagoose.com)

Your domain is registered at **GoDaddy**, and the address currently shows an
older website hosted on **Vercel**. To point it at this new site, you'll (A) free
the domain from Vercel, then (B) update the domain's settings at GoDaddy. The old
site keeps showing until you finish — nothing breaks in the meantime.

### A. Release the domain from the old Vercel site
The domain can only "belong" to one website at a time, so it has to be removed
from the old Vercel setup first.

- If **you** have the Vercel login: open the old project → **Settings** →
  **Domains** → remove `wateroffagoose.com` (and `www.wateroffagoose.com`).
- If **someone else** built that Vercel site: ask them to remove the domain from
  their Vercel project. That's all they need to do.

> ⚠️ **Important — where is the domain actually controlled?** Sometimes a Vercel
> setup takes over a domain by changing its **nameservers**. To check: sign in to
> GoDaddy → your domain → look for **Nameservers**. If they mention `vercel-dns`,
> the domain is being run *by Vercel*, not GoDaddy — change the nameservers back
> to **"GoDaddy default / standard nameservers"** first. If they already say
> GoDaddy, you're fine. (If unsure, this is the one spot worth asking a
> tech-savvy friend to glance at.)

### B. Point the domain at the new site (in GoDaddy)
1. Sign in to [GoDaddy](https://godaddy.com) → **My Products** → find
   `wateroffagoose.com` → **DNS** (or **Manage DNS**).
2. You'll see a list of records. **Delete** any existing **A** record (Name `@`)
   and any **CNAME** record (Name `www`) that point at the old site — these are
   what's currently sending visitors to Vercel.
3. **Add four new A records.** For each one: Type **A**, Name **@**, and Value =
   one of these four addresses (one record per address):

   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```

4. **Add one CNAME record** so the `www.` version works too:

   ```
   Type:  CNAME
   Name:  www
   Value: YOUR-GITHUB-USERNAME.github.io
   ```
   Replace `YOUR-GITHUB-USERNAME` with your GitHub username — the name shown in
   your profile address, `github.com/YOUR-GITHUB-USERNAME`. Keep the `.github.io`
   on the end.

5. Save your changes.

### C. Finish up in GitHub
1. Back in your repo → **Settings → Pages**, the **Custom domain** box should
   already show `wateroffagoose.com` (it's read from the `CNAME` file in the
   project). If it doesn't, type it in and click **Save**.
2. Wait for the **"DNS check successful"** ✓. This can take anywhere from a few
   minutes to a few hours while the internet catches up — totally normal.
3. Once it's green, tick **Enforce HTTPS** (this gives you the padlock 🔒).

**You're live at https://wateroffagoose.com 🎉**

---

## ✏️ Editing the website

Want to change the words, photos, email address, etc.? You can edit every file
right on github.com — no apps needed:

1. In your repository, click into the file you want to change (see the table below).
2. Click the **pencil ✏️** icon (top right of the file).
3. Make your edit, then click the green **Commit changes** button.
4. Wait ~2 minutes — the live site updates itself.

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

> The text you'll want to change is in plain English near the top of each file —
> just type carefully between the quotation marks and don't delete the symbols
> around it.

---

## 💻 Running it locally (optional, for developers)

The domain is configured in `public/CNAME` and `astro.config.mjs` (the `site:`
line) — keep those two in sync if it ever changes (use the bare apex domain, no
`www`).

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies (run once) |
| `npm run dev` | Start a local preview at `localhost:4321` |
| `npm run build` | Build the production site into `./dist/` |
| `npm run preview` | Preview the built site locally |
