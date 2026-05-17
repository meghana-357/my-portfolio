# 🚀 Quick Reference Card

## ⚡ Essential Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📂 Key Files to Customize

| File | What to Update |
|------|----------------|
| `components/Hero.tsx` | Name, email, phone, location, social links |
| `components/About.tsx` | Personal bio and description |
| `components/Skills.tsx` | Skills list and proficiency levels |
| `components/Experience.tsx` | Work experience and achievements |
| `components/Projects.tsx` | Project details and descriptions |
| `components/Education.tsx` | Educational background |
| `components/Contact.tsx` | Contact information |

## 🎨 Color Customization

### Primary Colors (Blue/Purple Gradient)
- **Blue**: `#3b82f6` → Search for `blue-500`
- **Purple**: `#8b5cf6` → Search for `purple-600`
- **Background**: `#020617` → Search for `slate-950`

### Where to Change
1. `tailwind.config.ts` - Tailwind configuration
2. `app/globals.css` - Global styles
3. Component files - Individual styling

## 🔗 Update Social Links

### GitHub & LinkedIn
**File**: `components/Hero.tsx` (lines ~90-120)
```tsx
href="https://github.com/YOUR_USERNAME"
href="https://linkedin.com/in/YOUR_PROFILE"
```

**File**: `components/Contact.tsx` (lines ~100-130)
```tsx
href="https://github.com/YOUR_USERNAME"
href="https://linkedin.com/in/YOUR_PROFILE"
```

## 📧 Contact Form Setup

**File**: `components/Contact.tsx`

Current: Shows alert on submit

To connect to backend:
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Add your API call here
  const response = await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
  
  // Handle response
};
```

## 🎭 Animation Customization

### Scroll Animations
**File**: Any component using `useInView`
```tsx
initial={{ opacity: 0, y: 50 }}
animate={isInView ? { opacity: 1, y: 0 } : {}}
transition={{ duration: 0.8 }}
```

### Hover Effects
```tsx
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

## 📱 Responsive Breakpoints

| Breakpoint | Size | Usage |
|------------|------|-------|
| `sm:` | 640px+ | Small tablets |
| `md:` | 768px+ | Tablets |
| `lg:` | 1024px+ | Desktops |
| `xl:` | 1280px+ | Large screens |

## 🚀 Deployment Checklist

- [ ] Update all personal information
- [ ] Add real GitHub/LinkedIn URLs
- [ ] Test on mobile devices
- [ ] Test contact form
- [ ] Check all animations
- [ ] Run `npm run build` successfully
- [ ] Push to GitHub
- [ ] Deploy to Vercel/Netlify

## 🐛 Common Issues & Fixes

### Build Fails
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Animations Not Working
- Check if JavaScript is enabled
- Clear browser cache (Ctrl+Shift+R)
- Verify Framer Motion is installed

### Styling Issues
- Clear browser cache
- Check Tailwind classes are correct
- Verify `globals.css` is imported

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

## 📊 Project Structure

```
portfolio/
├── app/              # Next.js app directory
│   ├── layout.tsx   # Root layout
│   ├── page.tsx     # Main page
│   └── globals.css  # Global styles
├── components/       # React components
│   ├── Navbar.tsx   # Navigation
│   ├── Hero.tsx     # Hero section
│   ├── About.tsx    # About section
│   ├── Skills.tsx   # Skills section
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Education.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
└── public/          # Static files
```

## 🎯 Navigation Links

Update in `components/Navbar.tsx`:
```tsx
const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  // Add more...
];
```

## 🌈 Gradient Text

Add gradient text anywhere:
```tsx
<span className="gradient-text">Your Text</span>
```

## 💎 Glassmorphism Effect

Add glass effect to any element:
```tsx
<div className="glass p-8 rounded-2xl">
  Content
</div>
```

## ⚡ Performance Tips

1. **Images**: Use Next.js `<Image>` component
2. **Fonts**: Already optimized with Next.js
3. **Bundle**: Automatically optimized in production
4. **Caching**: Handled by Next.js

## 📝 SEO Optimization

**File**: `app/layout.tsx`
```tsx
export const metadata: Metadata = {
  title: "Your Name | Your Title",
  description: "Your description",
  keywords: ["keyword1", "keyword2"],
};
```

## 🔧 Environment Variables

Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_CONTACT_EMAIL=your_email
```

Access in code:
```tsx
process.env.NEXT_PUBLIC_API_URL
```

## 📦 Add New Dependencies

```bash
# Install package
npm install package-name

# Install dev dependency
npm install -D package-name

# Update all packages
npm update
```

## 🎨 Custom Animations

Add to `tailwind.config.ts`:
```ts
animation: {
  'custom': 'custom 2s ease-in-out infinite',
},
keyframes: {
  custom: {
    '0%, 100%': { transform: 'scale(1)' },
    '50%': { transform: 'scale(1.1)' },
  },
}
```

## 📱 Test Responsiveness

1. Chrome DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test different screen sizes
4. Check mobile menu works

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 💡 Pro Tips

1. **Git**: Commit changes regularly
2. **Backup**: Keep backups before major changes
3. **Testing**: Test on real devices
4. **Performance**: Use Lighthouse in Chrome DevTools
5. **Accessibility**: Test with keyboard navigation

## 📞 Need Help?

1. Check `START_HERE.md` for setup
2. Read `PROJECT_SUMMARY.md` for overview
3. See `DEPLOYMENT.md` for deployment
4. Review component files for details

## 🎉 You're Ready!

Your portfolio is production-ready. Just customize, test, and deploy!

---

**Quick Start**: `npm run dev` → Open http://localhost:3000 → Start customizing!
