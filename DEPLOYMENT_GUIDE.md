## Deployment Guide – SecureBank (React + Vite)

This project is a **static React/Vite** app, so it can be deployed easily on most modern platforms.

---

### 1. Build the Project

From inside `secure-banking-system`:

```bash
npm install      # if not already done
npm run build
```

This creates a production‑ready `dist/` folder.

---

### 2. Deploy on Vercel (Recommended)

1. Push the project to a **GitHub repository**.
2. Go to [Vercel](https://vercel.com) and log in.
3. Click **“New Project” → “Import Git Repository”**.
4. Select your repo.
5. Framework preset: **Vite** (or “Other” and then set the correct commands).
6. Set:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
7. Click **Deploy**.

Vercel will give you a live URL once deployment finishes.

---

### 3. Deploy on Netlify

1. Push the project to GitHub.
2. Go to [Netlify](https://www.netlify.com) and log in.
3. Click **“Add new site” → “Import an existing project”**.
4. Choose your repository.
5. Build settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
6. Deploy.

Netlify will generate a **live preview URL** which you can share/submit.

---

### 4. Deploy on GitHub Pages (Static Export)

For GitHub Pages you can:

1. Run `npm run build` to generate `dist/`.
2. Use any static hosting workflow (for example, `gh-pages` npm package) to push `dist` to the `gh-pages` branch.
3. Enable GitHub Pages for that branch in the repository settings.

---

### 5. Other Platforms

Any platform that can host a static site (like **Render**, **Surge**, **Firebase Hosting**, etc.) will work:

- Build with `npm run build`.
- Upload or serve the `dist/` folder as static content.

---

Once deployed, you will get a **live URL**. That URL, along with your GitHub repo link and demo video, is typically what you submit for assignments.
