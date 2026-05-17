# Deployment Guide

This portfolio is built with Next.js and can be deployed to various platforms. Here are the most popular options:

## 🚀 Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications:

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Sign up with GitHub
4. Click "New Project"
5. Import your repository
6. Click "Deploy"

That's it! Vercel will automatically detect Next.js and configure everything.

## 🌐 Netlify

1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy"

## 📦 Static Export (Optional)

To export as static HTML:

1. Add to `next.config.js`:
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
}

module.exports = nextConfig
```

2. Run:
```bash
npm run build
```

3. The static files will be in the `out` directory
4. Upload to any static hosting (GitHub Pages, AWS S3, etc.)

## 🐳 Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build the app
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

## 🔧 Environment Variables

If you add any environment variables in the future:

1. Create `.env.local` for local development
2. Add variables to your hosting platform's dashboard
3. Never commit `.env.local` to git

## 📊 Performance Tips

- Images are automatically optimized by Next.js
- The app uses static generation for best performance
- All animations are GPU-accelerated
- Tailwind CSS is purged in production

## 🔒 Security

- All external links use `rel="noopener noreferrer"`
- No sensitive data is exposed
- HTTPS is enforced on all major platforms

## 📱 Custom Domain

### Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Netlify:
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Update DNS records as instructed

## 🎯 Post-Deployment Checklist

- [ ] Test all sections and animations
- [ ] Verify contact form works
- [ ] Check mobile responsiveness
- [ ] Test all links
- [ ] Verify SEO meta tags
- [ ] Test page load speed
- [ ] Check browser compatibility

## 📈 Analytics (Optional)

Add Google Analytics or Vercel Analytics:

```tsx
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## 🆘 Troubleshooting

**Build fails:**
- Clear `.next` folder: `rm -rf .next`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

**Animations not working:**
- Check if JavaScript is enabled
- Verify Framer Motion is installed

**Styling issues:**
- Clear browser cache
- Check Tailwind CSS configuration

---

For more help, visit:
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
