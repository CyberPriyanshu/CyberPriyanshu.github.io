# 🛡️ Priyanshu S. Kanaujiya - Cybersecurity Portfolio

A modern, professional, and fully responsive digital portfolio website showcasing cybersecurity projects, skills, certifications, and professional experience.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)
![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-blue?style=for-the-badge&logo=github)
![HTTPS](https://img.shields.io/badge/HTTPS-Enabled-green?style=for-the-badge&logo=letsencrypt)

## 🌟 Features

- ✨ **Modern UI/UX Design** - Clean, professional, developer-focused interface
- 🌓 **Dark/Light Mode** - Seamless theme switching with system preference detection
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🎨 **Cybersecurity Theme** - Custom color scheme with neon accents (primary: #00ff9d, secondary: #00d4ff)
- ⚡ **Smooth Animations** - Engaging transitions and hover effects
- 🔍 **SEO Optimized** - Meta tags and semantic HTML for better search visibility
- ♿ **Accessible** - WCAG compliant with keyboard navigation support
- 🚀 **Fast Loading** - Optimized performance with minimal dependencies

## 📋 Sections

1. **Home** - Hero section with introduction and call-to-action
2. **About** - Professional background and education
3. **Skills** - Technical skills categorized by domain
4. **Projects** - Featured cybersecurity projects with descriptions
5. **Certificates** - Professional certifications with verification links
6. **Experience** - Job simulations and work experience
7. **Contact** - Multiple ways to get in touch

## 🛠️ Tech Stack

- **HTML5** - Semantic markup with SEO optimization
- **Tailwind CSS** - Utility-first CSS framework (via CDN)
- **Vanilla JavaScript** - No framework dependencies for maximum performance
- **Font Awesome** - Icon library for visual elements

## 📁 Project Structure

```
digital-portfolio/
├── index.html          # Main HTML file
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
└── README.md           # Documentation (this file)
```

## 🚀 Deployment to GitHub Pages

Follow these steps to deploy your portfolio to GitHub Pages with HTTPS:

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Name your repository: `<your-username>.github.io` (e.g., `CyberPriyanshu.github.io`)
   - For a project site, use any name (e.g., `digital-portfolio`)
4. Set visibility to **Public**
5. Click **"Create repository"**

### Step 2: Prepare Your Files

1. Ensure all files are in your project folder:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`

### Step 3: Push to GitHub

#### Option A: Using Git Command Line

```bash
# Navigate to your project folder
cd "d:\Cyber Security\Digital Profile"

# Initialize Git repository
git init

# Add all files
git add .

# Commit your changes
git commit -m "Initial commit: Digital portfolio website"

# Add your GitHub repository as remote
git remote add origin https://github.com/<your-username>/<repository-name>.git

# Push to GitHub
git branch -M main
git push -u origin main
```

#### Option B: Using GitHub Desktop

1. Download and install [GitHub Desktop](https://desktop.github.com/)
2. Open GitHub Desktop → File → Add Local Repository
3. Select your project folder
4. Click "Publish repository" and choose your repository settings
5. Click "Publish"

#### Option C: Using VS Code

1. Open your project folder in VS Code
2. Click the Source Control icon (Ctrl+Shift+G)
3. Click "Initialize Repository"
4. Stage all changes (click the + icon)
5. Enter commit message and click the checkmark
6. Click "Publish to GitHub" and follow prompts

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section (left sidebar)
4. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click **Save**
6. Wait 2-5 minutes for deployment

### Step 5: Access Your Portfolio

Your portfolio will be live at:
- User site: `https://<your-username>.github.io`
- Project site: `https://<your-username>.github.io/<repository-name>`

**HTTPS is automatically enabled by GitHub Pages! 🔒**

## 🔧 Customization Guide

### Update Personal Information

1. **Edit `index.html`:**
   - Update name, role, and description in the hero section
   - Modify about section content
   - Update education details
   - Add/remove projects
   - Update certificates
   - Modify experience entries
   - Change contact information and social links

2. **Edit `styles.css`:**
   - Customize colors (search for `primary` and `secondary`)
   - Adjust spacing and sizing
   - Modify animations

3. **Edit `script.js`:**
   - Add custom functionality
   - Modify animations
   - Integrate analytics

### Change Color Scheme

In `index.html`, locate the Tailwind config and modify:

```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#00ff9d',      // Change this
                secondary: '#00d4ff',    // Change this
                dark: '#0a0e27',
                'dark-secondary': '#141930',
                'dark-tertiary': '#1e2447',
            }
        }
    }
}
```

Also update corresponding colors in `styles.css`.

### Add New Sections

1. Create a new section in `index.html`:

```html
<section id="new-section" class="py-20 px-4">
    <div class="max-w-6xl mx-auto">
        <h2 class="section-title">
            <i class="fas fa-icon-name text-primary"></i> Section Title
        </h2>
        <!-- Your content here -->
    </div>
</section>
```

2. Add navigation link:

```html
<a href="#new-section" class="nav-link">New Section</a>
```

## 🔄 Updating Your Portfolio

After making changes:

```bash
git add .
git commit -m "Description of changes"
git push
```

GitHub Pages will automatically rebuild your site (takes 2-5 minutes).

## 🌐 Custom Domain Setup (Optional)

To use a custom domain (e.g., `www.yourname.com`):

1. Buy a domain from a registrar (Namecheap, GoDaddy, etc.)
2. In your repository, create a file named `CNAME` in the root with your domain:
   ```
   www.yourname.com
   ```
3. Configure DNS records with your registrar:
   - Add a `CNAME` record pointing to `<your-username>.github.io`
   - Or add `A` records pointing to GitHub's IPs:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
4. Wait for DNS propagation (up to 24 hours)
5. In GitHub repository settings → Pages, enter your custom domain and save
6. Enable "Enforce HTTPS"

## 📱 Testing Responsiveness

Test your portfolio on different devices:

- **Desktop**: 1920x1080, 1366x768
- **Tablet**: iPad (768x1024), iPad Pro (1024x1366)
- **Mobile**: iPhone (375x667), Android (360x640)

Use browser DevTools (F12) to simulate different screen sizes.

## 🎨 Lighthouse Score Optimization

To achieve perfect scores:

1. **Performance**:
   - Images are minimal (using Font Awesome icons)
   - CSS and JS are optimized
   - Using CDN for Tailwind and Font Awesome

2. **Accessibility**:
   - Semantic HTML structure
   - ARIA labels on buttons
   - Proper heading hierarchy
   - Color contrast meets WCAG standards

3. **Best Practices**:
   - HTTPS enabled by default
   - No console errors
   - Proper meta tags

4. **SEO**:
   - Meta descriptions
   - Open Graph tags
   - Semantic structure

## 📊 Adding Analytics (Optional)

### Google Analytics

Add before closing `</head>` tag in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Plausible Analytics (Privacy-friendly)

```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

## 🐛 Troubleshooting

### Portfolio Not Loading
- Check that files are in the repository root
- Verify GitHub Pages is enabled in Settings
- Ensure branch is set to `main`
- Wait 5-10 minutes after enabling Pages

### Styles Not Applying
- Check browser console for errors (F12)
- Verify Tailwind CDN is loading
- Clear browser cache (Ctrl+Shift+R)

### Dark Mode Not Working
- Check browser console for JavaScript errors
- Verify script.js is loaded properly
- Try clearing localStorage: `localStorage.clear()`

### HTTPS Not Working
- HTTPS is automatic on GitHub Pages
- For custom domains, ensure DNS is configured correctly
- Check "Enforce HTTPS" is enabled in settings

## 📄 License

This project is open source and available for personal and commercial use. Feel free to customize it for your own portfolio!

## 🤝 Contributing

Suggestions and improvements are welcome! Feel free to:
- Open an issue
- Submit a pull request
- Share your customized version

## 📧 Contact

**Priyanshu Kanaujiya**
- Email: Priyanshu.kanaujiya@outlook.com
- GitHub: [@CyberPriyanshu](https://github.com/CyberPriyanshu)
- LinkedIn: [Priyanshu Kanaujiya](https://linkedin.com/in/priyanshu-kanaujiya-657a982b7)

---

**Built with 💚 using HTML, Tailwind CSS, and JavaScript**

🔒 **Secure • 🚀 Fast • 📱 Responsive • ♿ Accessible**
