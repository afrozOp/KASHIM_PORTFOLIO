# Kashimpatel Biradar - Portfolio Website

A modern, responsive portfolio website showcasing the skills, projects, and experience of Kashimpatel Biradar, a Full Stack Web Developer.

## 🌟 Features

- **Modern Design**: Clean, professional layout with gradient backgrounds and glass morphism effects
- **Responsive**: Fully responsive design that works on all devices
- **Interactive Animations**: 
  - Loading screen animation
  - Typing effect in hero section
  - Code editor animation
  - Smooth scroll animations
  - Hover effects
- **Dynamic Content**: All content loaded dynamically from JavaScript constants
- **Sections**:
  - Hero section with typing animation
  - Projects showcase
  - Experience & Education timeline
  - Technical skills grid
  - Contact information
  - Contact form

## 🚀 Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with flexbox, grid, and animations
- **JavaScript**: Dynamic content loading and interactive features
- **Font Awesome**: Icons for skills and contact information
- **Google Fonts**: Poppins font family

## 📁 Project Structure

```
AI/
├── index.html          # Main HTML file
├── css/
│   └── style.css      # All styling and animations
├── js/
│   ├── constants.js   # Data storage (projects, skills, etc.)
│   └── main.js        # Main functionality and animations
├── images/            # Folder for project images
└── README.md          # This file
```

## 🛠️ Setup Instructions

1. **Clone or Download** the project files to your local machine
2. **Navigate** to the project directory: `D:\Sharath\C2C_Workshop\AI\`
3. **Open** `index.html` in your web browser
4. **That's it!** The website should load with all animations and features

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 🎨 Customization

### Adding New Projects
Edit the `projects` array in `js/constants.js`:

```javascript
const projects = [
    {
        title: "Your Project Name",
        description: "Project description here",
        technologies: ["HTML", "CSS", "JavaScript"],
        image: "images/your-project.jpg",
        liveLink: "https://your-live-site.com",
        githubLink: "https://github.com/your-repo",
        featured: true
    }
];
```

### Adding New Skills
Edit the `skills` array in `js/constants.js`:

```javascript
{
    name: "Your Skill",
    icon: "fab fa-skill-icon",
    color: "#hexcolor"
}
```

### Updating Contact Information
Edit the `contactInfo` array in `js/constants.js`:

```javascript
{
    type: "email",
    label: "Email",
    value: "your-email@example.com",
    icon: "fas fa-envelope",
    link: "mailto:your-email@example.com"
}
```

### Adding Images
1. Place your images in the `images/` folder
2. Update the image paths in `constants.js`
3. Recommended image formats: JPG, PNG, WebP
4. Recommended size: 800x600px for project images

## 🎯 Performance Features

- **Lazy Loading**: Images load as needed
- **Optimized Animations**: Smooth 60fps animations
- **Responsive Images**: Scales properly on all devices
- **Fast Loading**: Minimal dependencies, optimized code

## 📧 Contact Form

The contact form is currently set up with basic validation. To make it functional:

1. **Add Backend**: Connect to a backend service (PHP, Node.js, etc.)
2. **Email Service**: Use services like EmailJS, Formspree, or Netlify Forms
3. **Update JavaScript**: Modify the form submission handler in `main.js`

## 🔧 Development

### Adding New Sections
1. Add HTML structure in `index.html`
2. Add corresponding styles in `css/style.css`
3. Add data to `js/constants.js` if needed
4. Add functionality to `js/main.js`

### Modifying Animations
- **Typing Speed**: Change `animationSettings.typingSpeed` in `constants.js`
- **Scroll Animations**: Modify `initScrollAnimations()` in `main.js`
- **Hover Effects**: Update CSS hover states in `style.css`

## 📱 Mobile Optimization

- Responsive grid layouts
- Mobile-friendly navigation (hamburger menu)
- Touch-friendly buttons and links
- Optimized font sizes for mobile
- Proper viewport settings

## 🎨 Color Scheme

- **Primary**: #00d4ff (Cyan blue)
- **Secondary**: #ff006e (Pink)
- **Background**: Gradient from #1a0f3f to #4b1c73 (Purple gradient)
- **Text**: #ffffff (White)
- **Accent**: rgba(255, 255, 255, 0.1) (Transparent white)

## 🚀 Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Go to repository Settings
3. Enable GitHub Pages
4. Select source branch (main/master)

### Netlify
1. Drag and drop the project folder to Netlify
2. Or connect GitHub repository
3. Deploy automatically

### Vercel
1. Import project from GitHub
2. Deploy with zero configuration

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

**Kashimpatel Biradar**
- Email: kashimwebdeveloper@gmail.com
- LinkedIn: [Kashimpatel Biradar](https://www.linkedin.com/in/kashimpatel-biradar-19b88a37b/)
- GitHub: [afrozOp](https://github.com/afrozOp)

---

**Made with ❤️ by Kashimpatel Biradar**
