# Deploy this portfolio to Vercel

Step-by-step guide for **ar-pial-portfolio-26** (Vue 3 + Vite + Vue Router).

---

## Before you deploy

1. **Test the production build locally**

   ```bash
   npm install
   npm run build
   npm run preview
   ```

   Open `http://localhost:4173` and check:

   - Home page and all sections load
   - Theme toggle works
   - Project links work (e.g. `/projects/roclo-crm`)
   - Contact form opens mail client (update placeholder email first)

2. **Push code to GitHub** (recommended)

   Vercel works best when connected to a Git repo.

   ```bash
   git add .
   git commit -m "Prepare portfolio for deployment"
   git push origin main
   ```

   Use your branch name if it is not `main` (e.g. `master`).

3. **Optional: update placeholder content**

   - Contact email/phone in `src/components/ContactSection.vue`
   - Social links in the same file
   - Meta tags in `index.html`

---

## Project settings (Vercel)

| Setting | Value |
|--------|--------|
| **Framework Preset** | Vite |
| **Root Directory** | `./` (repo root) |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install` |
| **Node.js Version** | 20.x (or 22.x) |

Vercel usually auto-detects these for a Vite app. Confirm them in the dashboard if the first deploy fails.

---

## `vercel.json` (already in repo)

This project includes:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

**Why:** Vue Router uses **history mode** (`createWebHistory`). Direct visits to `/projects/some-slug` must serve `index.html` so the client router can load. Without this rewrite, project detail URLs return 404 on refresh or shared links.

No change needed unless you add a separate API or serverless routes later.

---

## Method A — Deploy from GitHub (recommended)

### 1. Create a Vercel account

- Go to [https://vercel.com](https://vercel.com)
- Sign up with **GitHub** (easiest for auto-deploys)

### 2. Import the repository

1. Dashboard → **Add New…** → **Project**
2. **Import** your GitHub repo `ar-pial-portfolio-26` (or your fork)
3. On **Configure Project**, set:

   - **Framework Preset:** Vite  
   - **Build Command:** `npm run build`  
   - **Output Directory:** `dist`  

4. Click **Deploy**

### 3. Wait for the build

- First deploy takes about 1–3 minutes
- Success → you get a URL like `https://ar-pial-portfolio-26.vercel.app`

### 4. Automatic deploys

Every push to the connected branch triggers a new production deploy. Pull requests can get preview URLs if enabled in project settings.

---

## Method B — Deploy with Vercel CLI

### 1. Install CLI

```bash
npm install -g vercel
```

### 2. Log in

```bash
vercel login
```

### 3. Deploy from project folder

```bash
cd /path/to/ar-pial-portfolio-26
vercel
```

First run prompts:

| Prompt | Suggested answer |
|--------|------------------|
| Set up and deploy? | **Y** |
| Which scope? | Your account/team |
| Link to existing project? | **N** (first time) |
| Project name? | `ar-pial-portfolio-26` or your choice |
| Directory | `./` |
| Override settings? | **N** (use detected Vite settings) |

This creates a **preview** deployment.

### 4. Production deploy

```bash
vercel --prod
```

Production URL is assigned (or updated) on your Vercel project.

---

## Custom domain (optional)

1. Vercel project → **Settings** → **Domains**
2. Add your domain (e.g. `araphatpial.dev`)
3. At your DNS provider, add the records Vercel shows (usually `A` / `CNAME`)
4. Wait for SSL (automatic, often a few minutes)

---

## Environment variables

This portfolio does **not** require env vars for a basic static deploy.

If you add analytics or an API later:

1. Project → **Settings** → **Environment Variables**
2. Add keys for **Production** (and Preview if needed)
3. In Vite, only variables prefixed with `VITE_` are exposed to the client, e.g. `VITE_GA_ID`

Redeploy after changing env vars.

---

## Troubleshooting

### Build fails on Vercel

- Run `npm run build` locally and fix errors first
- Check **Deployments** → failed deploy → **Building** logs
- Ensure **Node** version is 20+ in **Settings** → **General**

### 404 on `/projects/...` or refresh breaks

- Confirm `vercel.json` is committed with the `rewrites` rule above
- Redeploy after adding it

### Blank page after deploy

- Open browser DevTools → Console for errors
- Confirm **Output Directory** is `dist`, not `build` or `public`
- Check that `index.html` references assets correctly (Vite handles this in `dist`)

### Styles or fonts missing

- Hard refresh (`Ctrl+Shift+R`)
- Check Network tab for 404 on CSS/font files
- Ensure `npm run build` completes without warnings about missing assets

### Old content still showing

- Vercel caches aggressively; trigger **Redeploy** from the dashboard
- Or push an empty commit: `git commit --allow-empty -m "Redeploy" && git push`

---

## Post-deploy checklist

- [ ] Visit production URL on mobile and desktop
- [ ] Test dark/light theme
- [ ] Open at least two project detail pages
- [ ] Test **Contact** form mailto
- [ ] Update `index.html` meta description/OG tags if needed
- [ ] Add custom domain (optional)
- [ ] Share the Vercel URL on LinkedIn / resume

---

## Useful links

- [Vercel docs — Vite](https://vercel.com/docs/frameworks/vite)
- [Vercel docs — SPA routing](https://vercel.com/docs/project-configuration#rewrites)
- [Vue Router — HTML5 history mode](https://router.vuejs.org/guide/essentials/history-mode.html)

---

## Quick reference

```bash
# Local production test
npm run build && npm run preview

# CLI production deploy
vercel --prod

# View deployment logs (linked project)
vercel logs
```

Your live site will be available at the URL shown in the Vercel dashboard after a successful deploy.
