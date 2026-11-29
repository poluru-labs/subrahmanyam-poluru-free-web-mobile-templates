# 🏢 Professional Consulting Services Template

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/spoluru/consulting-template)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.1-purple.svg)](https://getbootstrap.com/)
[![License](https://img.shields.io/badge/license-Free-green.svg)](LICENSE)
[![CSS](https://img.shields.io/badge/CSS-Enhanced-orange.svg)](#css-architecture)

## Screenshot

![it-consulting full page preview](assets/images/bootstrap-it-consulting-full-page.png)


A modern, responsive Bootstrap 5 consulting template perfect for consulting firms, business services, and professional agencies. Features optimized CSS with em units, shorthand properties, and comprehensive documentation.

<img width="1733" height="4150" alt="it-consulting-web-template" src="https://github.com/user-attachments/assets/c101a662-c992-4395-8f30-35734a0b8ba0" />


> ⭐ **Love this template?** Please share your feedback at **mail.spoluru@gmail.com** and consider giving us a star!

## 📋 Template Information

| Property | Value |
|----------|--------|
| **Template Name** | Professional Consulting Services Template |
| **Version** | 1.0.0 |
| **Author** | Subrahmanyam Poluru |
| **Website** | [https://polurus.com](https://polurus.com) |
| **Email** | mail.spoluru@gmail.com |
| **License** | Free for Personal and Commercial Use |
| **Created** | October 2025 |
| **Last Updated** | August 2026 |

## 🎯 Live Demo

View the live demo at: [Demo Link Coming Soon]

## 📸 Screenshots

| Desktop View | Mobile View |
|--------------|-------------|
| ![Desktop](screenshots/desktop-preview.png) | ![Mobile](screenshots/mobile-preview.png) |

## ✨ Key Features

### 🎨 Design & UI
- **Responsive Design**: Built with Bootstrap 5.3.1 framework
- **Modern UI**: Gradient backgrounds and smooth animations
- **Professional Color Scheme**: Orange (#ff914d) and blue-gray palette
- **Custom Typography**: Roboto font with optimized hierarchy
- **Hover Effects**: Interactive cards and buttons with smooth transitions

### 📱 Layout & Navigation
- **Multi-page Structure**: 9 dedicated pages for different services
- **Breadcrumb Navigation**: Easy site navigation
- **Sticky Header**: Shadow appears on scroll for clearer focus
- **Skip Link & Back to Top**: Keyboard-friendly skip-to-content and floating back-to-top control
- **Mobile-first Design**: Optimized for all device sizes; mobile nav closes after link taps

### ⚡ UX & Functionality (`assets/js/ftpl.js`)
- **Animated Stats**: Homepage counters animate when scrolled into view
- **Service Search & Filters**: Homepage services filter by category and keyword
- **Careers Board**: Searchable/filterable open roles with demo Apply toasts
- **Contact Form**: Validation, character count, localStorage draft save/restore, success toast
- **FAQ Accordion**: Contact FAQ items convert to a Bootstrap accordion at runtime
- **Toasts**: Shared Bootstrap toast for feedback across interactive actions

### 🛠️ Technical Excellence
- **Enhanced CSS Architecture**: Organized with em units and shorthand properties
- **SEO Ready**: Proper meta tags and semantic HTML5
- **Performance Optimized**: Efficient CSS with minimal redundancy
- **Cross-browser Compatible**: Works on all modern browsers
- **Form Validation**: Client-side validation with Bootstrap classes
- **Reduced Motion**: Counter animations respect `prefers-reduced-motion`

### 📚 Development Features
- **Comprehensive Documentation**: Detailed CSS style guide included
- **Maintainable Code**: Alphabetically organized CSS properties
- **Scalable Architecture**: Easy to extend and customize
- **BEM Methodology**: Consistent naming conventions with ftpl- prefix

## 📁 Project Structure

```
it-consulting/
├── 📄 index.html                    # Homepage with hero banner and services
├── 📄 about.html                    # Company information and team
├── 📄 contact.html                  # Contact form, info, and FAQ
├── 📄 careers.html                  # Job opportunities page
├── 📄 it-consulting.html            # IT Consulting services
├── 📄 app-development.html          # Mobile/Web App Development
├── 📄 staff-augmentation.html       # Staff Augmentation services  
├── 📄 web-development.html          # Web Development services
├── 📄 it-training.html              # IT Training and education
├── 📁 assets/
│   ├── 📁 css/
│   │   └── 📄 02-free-template.css  # Enhanced main stylesheet (+ UX styles)
│   ├── 📁 js/
│   │   └── 📄 ftpl.js               # Shared UX enhancements (all pages)
│   └── 📁 images/
│       └── 🖼️ main_banner.jpg       # Hero section background
├── 📄 README.md                     # Documentation (this file)
└── 📄 LICENSE                       # License information
```

### 📄 Page Details

| Page | Purpose | Key Sections |
|------|---------|--------------|
| `index.html` | Homepage | Hero banner, services overview, statistics, about preview |
| `about.html` | Company info | Mission, vision, team, company history |
| `contact.html` | Contact | Contact form, office info, FAQ section |
| `careers.html` | Job listings | Filterable open roles, search, demo apply actions |
| `it-consulting.html` | IT Services | Consulting services, expertise areas |
| `app-development.html` | App Dev | Mobile and web application development |
| `staff-augmentation.html` | Staffing | Team augmentation services |
| `web-development.html` | Web Dev | Website and web application development |
| `it-training.html` | Training | IT education and certification programs |

## 🛠️ Technologies & Dependencies

### Core Technologies
| Technology | Version | Purpose |
|------------|---------|---------|
| **HTML5** | Latest | Semantic markup and accessibility |
| **CSS3** | Latest | Enhanced styling with modern features |
| **Bootstrap** | 5.3.1 | Responsive grid system and components |
| **JavaScript** | ES6+ | Form validation and interactions |

### External Libraries
| Library | Version | CDN | Purpose |
|---------|---------|-----|---------|
| **Bootstrap CSS** | 5.3.1 | ✅ | Grid system, components, utilities |
| **Bootstrap JS** | 5.3.1 | ✅ | Interactive components |
| **Font Awesome** | 6.4.2 | ✅ | Professional icon library |
| **Google Fonts** | Latest | ✅ | Roboto typography |

### Browser Support
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Design System

### 🎨 Color Palette
```css
Primary Colors:
├── Orange (Brand):     #ff914d  /* Call-to-action, highlights */
├── Dark Blue:          #2c3e50  /* Headers, primary text */
├── Blue Gradient:      #34495e  /* Backgrounds, depth */
└── Light Gray:         #f8f9fa  /* Section backgrounds */

Semantic Colors:
├── Success:            #28a745  /* Form validation, success states */
├── Danger:             #dc3545  /* Error states, warnings */
├── Text Gray:          #545454  /* Body text, descriptions */
└── Light Text:         #6c757d  /* Secondary text, captions */
```

### ✏️ Typography
- **Primary Font**: Roboto (Google Fonts)
- **Font Weights**: 100, 300, 400, 600, 700, 800
- **Base Size**: 16px (1em)
- **Line Height**: 1.80857 for optimal readability

### 📱 Responsive Design
| Breakpoint | Range | CSS Units | Target Devices |
|------------|-------|-----------|----------------|
| **Mobile** | ≤ 576px | em-based | Phones |
| **Tablet** | ≤ 768px | em-based | Tablets, small laptops |
| **Desktop** | ≥ 992px | em-based | Desktops, large laptops |
| **Large** | ≥ 1200px | em-based | Large monitors |

### 🎭 Animation & Effects
- **Transitions**: 0.3s ease for smooth interactions
- **Hover Effects**: Transform, box-shadow, color changes
- **Loading States**: Smooth fade-ins and transforms
- **Gradient Animations**: 20s float animation for backgrounds

## 🚀 Quick Start Guide

### 📥 Installation
```bash
# Clone or download the repository
git clone https://github.com/yourusername/consulting-template.git

# Navigate to project directory
cd consulting-template

# Open in your preferred editor
code . # VS Code
# or
open . # Finder/Explorer
```

### 🖥️ Local Development
```bash
# Serve using Python (if available)
python -m http.server 8000

# Or use Node.js live-server
npx live-server

# Or simply open index.html in your browser
open index.html
```

### 🌐 Deployment Options
1. **Static Hosting**: Netlify, Vercel, GitHub Pages
2. **Traditional Hosting**: Upload via FTP/SFTP
3. **CDN Integration**: CloudFront, CloudFlare
4. **Docker**: Containerized deployment

### ⚡ Quick Customization (5 minutes)
1. Replace company name in all HTML files
2. Update colors in CSS (search for `#ff914d` and `#2c3e50`)
3. Replace `main_banner.jpg` with your image
4. Update contact information in `contact.html`
5. Modify service descriptions as needed

## ⚙️ CSS Architecture

### 🏗️ Enhanced Structure
The CSS is organized with modern best practices:
- **Em Units**: All measurements converted from px to em for better scalability
- **Shorthand Properties**: Optimized CSS with combined properties
- **Alphabetical Order**: Properties organized alphabetically for maintainability
- **Comprehensive Documentation**: Detailed comments and style guide

### 🔧 CSS Organization
```css
/* Main Sections */
├── Base Styles (html, body)
├── Header & Navigation (logo, menu)
├── Hero Banner Section (main banner)
├── Statistics Section (stats display)
├── Section Headers & Typography
├── Services Section (cards, features)
├── About Section (company info)
├── Content Image Header (page headers)
├── General Content Sections
├── Address & Contact Section
├── Site Footer
├── Client Logos Section
├── Breadcrumb Navigation
├── Contact Page Components
├── Form Elements & Input Styles
└── Responsive Design (media queries)
```

### 🎯 Custom CSS Classes
| Class | Purpose | Example Usage |
|-------|---------|---------------|
| `.ftpl-service-card` | Service card styling | Service showcase cards |
| `.ftpl-content-img` | Hero section backgrounds | Page headers with images |
| `.ftpl-text-logo` | Text-based logo styling | Brand text animation |
| `.ftpl-breadcrumb` | Navigation breadcrumbs | Page navigation |
| `.ftpl-stat-item` | Statistics display | Number counters |
| `.ftpl-section-divider` | Section separators | Orange divider lines |

### 🎨 Customization Guide

#### 🌈 Brand Colors (Find & Replace)
```css
/* Primary Brand Color */
#ff914d → Your primary color

/* Secondary Brand Color */
#2c3e50 → Your secondary color

/* Background Colors */
#f8f9fa → Your background color
```

#### 📝 Content Updates
| File | Update Required |
|------|----------------|
| All HTML files | Company name, descriptions |
| `contact.html` | Contact information, address |
| `about.html` | Team information, company story |
| Service pages | Service descriptions, features |

#### 🖼️ Image Replacement
| Current | Replace With |
|---------|-------------|
| `main_banner.jpg` | Your hero background (1920x1080) |
| Text logo | Your company logo |
| Service icons | Your custom icons |



### 📈 SEO Enhancements
- Update meta descriptions in each HTML file
- Add Open Graph tags for social sharing
- Implement structured data (JSON-LD)
- Optimize images with alt attributes
- Add sitemap.xml and robots.txt

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **🐛 Report Bugs**: Create an issue with detailed description
2. **💡 Suggest Features**: Share your ideas for improvements
3. **🔧 Submit Pull Requests**: Fix bugs or add new features
4. **📖 Improve Documentation**: Help make the docs better
5. **🌟 Share Feedback**: Tell us how you're using the template


```

## 📞 Support & Community

### 💬 Get Help
- **📧 Email**: mail.spoluru@gmail.com
- **🌐 Website**: [https://polurus.com](https://polurus.com)
- **📋 Issues**: Create a GitHub issue for bugs
- **� Discussions**: Use GitHub Discussions for questions

### 🏷️ Version History
| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Oct 2025 | Initial release with Bootstrap 5 |
| 1.1.0 | Nov 2025 | Enhanced CSS with em units, shorthand properties |
| 1.2.0 | Aug 2026 | UX enhancements: filters, counters, contact draft, careers board, skip/BTT |

## 📄 License & Usage Rights

### ✅ Permissions
- ✅ **Commercial Use**: Use in paid client projects
- ✅ **Personal Use**: Use for personal websites
- ✅ **Modification**: Customize and adapt as needed
- ✅ **Distribution**: Share with others
- ✅ **Private Use**: Use in private projects

### ❌ Limitations
- ❌ **Liability**: No warranty provided
- ❌ **Trademark Use**: Don't use our branding
- ❌ **Patent Use**: No patent rights granted

### 📝 Attribution (Optional)
While not required, we appreciate attribution:
```html
<!-- Template by Subrahmanyam Poluru - https://polurus.com -->
```

## 🙏 Acknowledgments

### 🎯 Built With
- **[Bootstrap](https://getbootstrap.com/)** - The world's most popular CSS framework
- **[Font Awesome](https://fontawesome.com/)** - The internet's icon library
- **[Google Fonts](https://fonts.google.com/)** - Making the web more beautiful
- **[Freepik](https://freepik.com)** - Free graphic resources

### 👨‍💻 Created By
**Subrahmanyam Poluru**
- 🌐 Website: [polurus.com](https://polurus.com)
- 📧 Email: mail.spoluru@gmail.com
- 💼 Creating beautiful, functional web templates

---

## 🌟 Show Your Support

If this template helped you, please consider:
- ⭐ **Star this repository**
- 🐦 **Share on social media**
- 📧 **Send feedback to mail.spoluru@gmail.com**
- 💝 **Recommend to others**

> **"Building the web, one template at a time"** - Subrahmanyam Poluru

---

<div align="center">

**Made with ❤️ by [Subrahmanyam Poluru](https://polurus.com)**

</div>
