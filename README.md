# ModernSites — Agency Portfolio

Official portfolio website for **ModernSites** (`Websites That Look Like the Future.`), founded by **Hassan Raza** in Lahore, Pakistan.

## Tech Stack
- **Next.js 16** (App Router, Static Export `output: "export"`)
- **TypeScript** + **Tailwind CSS v4**
- **Framer Motion** + **Lenis Smooth Scroll**
- **Web3Forms** (Client-side static form submission with honeypot spam protection)

---

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local` from `.env.example` and add your free [Web3Forms](https://web3forms.com/) access key:
   ```env
   NEXT_PUBLIC_FORM_KEY=your_web3forms_access_key_here
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

---

## Free Static Deployment on Cloudflare Pages

1. Push this repository to **GitHub** or **GitLab**.
2. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select your repository and use these exact build settings:
   - **Framework preset**: `Next.js (Static HTML Export)` (or `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
4. Under **Environment variables (Production & Preview)**, add:
   - **Variable name**: `NEXT_PUBLIC_FORM_KEY`
   - **Value**: Your Web3Forms access key
5. Click **Save and Deploy**. Every push to `main` will automatically rebuild and deploy your static site globally on Cloudflare's edge network.
