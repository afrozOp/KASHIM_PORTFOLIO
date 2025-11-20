// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initLoader();
    initNavigation();
    initTypingAnimation();
    initCodeAnimation();
    loadProjects();
    loadExperience();
    loadSkills();
    loadContactInfo();
    initScrollAnimations();
    initSmoothScrolling();
});

// Loader Animation
function initLoader() {
    const loader = document.getElementById('loader');
    
    // Hide loader after 2 seconds
    setTimeout(() => {
        loader.classList.add('hidden');
        // Remove loader from DOM after animation
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 2000);
}

// Navigation Functionality
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Active navigation highlighting
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Typing Animation
function initTypingAnimation() {
    const typingElement = document.getElementById('typing-text');
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeText() {
        const currentText = typingTexts[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? animationSettings.deletingSpeed : animationSettings.typingSpeed;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = animationSettings.delayBetweenTexts;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % typingTexts.length;
        }

        setTimeout(typeText, typeSpeed);
    }

    typeText();
}

// Code Animation
function initCodeAnimation() {
    const codeElement = document.getElementById('code-animation');
    let lineIndex = 0;
    let charIndex = 0;

    function animateCode() {
        if (lineIndex < codeAnimationLines.length) {
            const currentLine = codeAnimationLines[lineIndex];
            
            if (charIndex < currentLine.length) {
                const currentText = codeElement.textContent;
                const lines = currentText.split('\n');
                
                if (lines.length <= lineIndex) {
                    lines.push('');
                }
                
                lines[lineIndex] = currentLine.substring(0, charIndex + 1);
                codeElement.textContent = lines.join('\n');
                charIndex++;
                
                setTimeout(animateCode, animationSettings.codeAnimationSpeed);
            } else {
                lineIndex++;
                charIndex = 0;
                
                // Add new line
                codeElement.textContent += '\n';
                
                setTimeout(animateCode, 200);
            }
        }
    }

    // Start animation after a delay
    setTimeout(animateCode, 1000);
}

// Load Projects Dynamically
function loadProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        
        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tech">
                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            <div class="project-links">
                ${project.liveLink !== '#' ? `<a href="${project.liveLink}" target="_blank" class="btn btn-secondary">
                    <i class="fas fa-external-link-alt"></i> Live Demo
                </a>` : ''}
                ${project.githubLink !== '#' ? `<a href="${project.githubLink}" target="_blank" class="btn btn-secondary">
                    <i class="fab fa-github"></i> Source Code
                </a>` : ''}
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
    });
}

// Load Experience Timeline
function loadExperience() {
    const timeline = document.getElementById('timeline');
    
    experience.forEach(item => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        
        timelineItem.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-date">${item.duration}</div>
                <h3 class="timeline-title">${item.title}</h3>
                <div class="timeline-subtitle">${item.organization}</div>
                <p class="timeline-description">${item.description}</p>
                ${item.percentage ? `<div class="timeline-percentage">Percentage: ${item.percentage}</div>` : ''}
            </div>
        `;
        
        timeline.appendChild(timelineItem);
    });
}

// Load Skills
function loadSkills() {
    const skillsGrid = document.getElementById('skills-grid');
    
    // Flatten all skills into a single array
    const allSkills = skills.reduce((acc, category) => {
        return acc.concat(category.items);
    }, []);
    
    allSkills.forEach(skill => {
        const skillItem = document.createElement('div');
        skillItem.className = 'skill-item';
        
        skillItem.innerHTML = `
            <div class="skill-icon">
                <i class="${skill.icon}" style="color: ${skill.color}"></i>
            </div>
            <div class="skill-name">${skill.name}</div>
        `;
        
        skillsGrid.appendChild(skillItem);
    });
}

// Load Contact Information
function loadContactInfo() {
    const contactInfoContainer = document.getElementById('contact-info');
    
    contactInfo.forEach(contact => {
        const contactItem = document.createElement('div');
        contactItem.className = 'contact-item';
        
        contactItem.innerHTML = `
            <div class="contact-icon">
                <i class="${contact.icon}"></i>
            </div>
            <div class="contact-details">
                <h4>${contact.label}</h4>
                <p>
                    ${contact.link ? `<a href="${contact.link}" target="_blank">${contact.value}</a>` : contact.value}
                </p>
            </div>
        `;
        
        contactInfoContainer.appendChild(contactItem);
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    const elementsToAnimate = document.querySelectorAll('section, .project-card, .timeline-item, .skill-item, .contact-item');
    
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Smooth Scrolling
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 70; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Navbar scroll effect
window.addEventListener('scroll', debounce(() => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(26, 15, 63, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(26, 15, 63, 0.95)';
        navbar.style.boxShadow = 'none';
    }
}, 10));

// Form Submission (if you want to add functionality later)
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            // Here you can add your form submission logic
            // For now, we'll just show an alert
            alert('Thank you for your message! I will get back to you soon.');
            
            // Reset form
            this.reset();
        });
    }
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effect to buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add click effect to skill items
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
});

// Preloader for images (if you add images later)
function preloadImages() {
    const imageUrls = projects.map(project => project.image).filter(img => img && img !== '#');
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Call preload images
preloadImages();
