# 🚀 Quick Start Guide

Welcome to your new portfolio! Follow these simple steps to get started.

## ✅ Prerequisites

Make sure you have installed:
- Node.js (version 18 or higher) - [Download here](https://nodejs.org/)
- npm (comes with Node.js)

Check your versions:
```bash
node --version
npm --version
```

## 🎯 Getting Started

### 1. Navigate to the project folder
```bash
cd portfolio
```

### 2. Install dependencies (if not already done)
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

### 4. Open your browser
Visit [http://localhost:3000](http://localhost:3000)

You should see your portfolio running! 🎉

## 🎨 Customization

### Update Personal Information

All data is embedded in the components. Here's where to find everything:

1. **Contact Info & Social Links**
   - File: `components/Hero.tsx`
   - Update: Email, phone, location, GitHub, LinkedIn

2. **About Section**
   - File: `components/About.tsx`
   - Update: Personal description and expertise areas

3. **Skills**
   - File: `components/Skills.tsx`
   - Update: Skill categories and proficiency levels

4. **Experience**
   - File: `components/Experience.tsx`
   - Update: Work experience and achievements

5. **Projects**
   - File: `components/Projects.tsx`
   - Update: Project details, descriptions, and tech stack

6. **Education**
   - File: `components/Education.tsx`
   - Update: Educational background and scores

7. **Contact Form**
   - File: `components/Contact.tsx`
   - Update: Contact information and form handling

### Change Colors

Edit `tailwind.config.ts` and `app/globals.css` to customize:
- Primary colors (blue/purple gradient)
- Background colors
- Glow effects
- Animations

## 📝 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🌐 Deployment

Ready to go live? Check out `DEPLOYMENT.md` for detailed deployment instructions.

**Quick Deploy to Vercel:**
1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Click Deploy

## 📁 Project Structure

```
portfolio/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navbar.tsx        # Navigation
│   ├── Hero.tsx          # Hero section
│   ├── About.tsx         # About section
│   ├── Skills.tsx        # Skills section
│   ├── Experience.tsx    # Experience section
│   ├── Projects.tsx      # Projects section
│   ├── Education.tsx     # Education section
│   ├── Contact.tsx       # Contact section
│   └── Footer.tsx        # Footer
├── public/               # Static files
├── tailwind.config.ts    # Tailwind configuration
└── package.json          # Dependencies
```

## 🎭 Features

✨ **Modern Design**
- Dark mode with glassmorphism
- Electric blue/purple accents
- Smooth animations

🚀 **Performance**
- Static generation
- Optimized images
- Fast page loads

📱 **Responsive**
- Mobile-first design
- Works on all devices
- Touch-friendly

🎨 **Animations**
- Scroll-triggered reveals
- Hover effects
- Smooth transitions

## 🆘 Need Help?

**Development server won't start?**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

**Build errors?**
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

**Styling not working?**
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Check if Tailwind CSS is configured correctly

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

## 🎉 You're All Set!

Your portfolio is ready to customize and deploy. Make it your own and showcase your amazing work!

---

**Pro Tips:**
- Commit your changes regularly with Git
- Test on multiple devices before deploying
- Keep your content updated
- Add your real project links and GitHub profile

Happy coding! 💻✨
