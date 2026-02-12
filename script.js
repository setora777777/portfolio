// ===== NAVIGATION =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== PROJECT MODAL =====
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalDescription = document.getElementById('modalDescription');
const modalClient = document.getElementById('modalClient');
const modalDate = document.getElementById('modalDate');
const modalTech = document.getElementById('modalTech');
const modalLink = document.getElementById('modalLink');

// Project data (you can customize this with your actual projects)
const projects = [
    {
        title: 'E-Commerce Website',
        category: 'Web Design',
        description: 'A modern e-commerce platform with a clean, user-friendly interface. Features include product filtering, shopping cart, and secure checkout process. Built with responsive design principles to ensure optimal viewing on all devices.',
        client: 'Fashion Brand Co.',
        date: 'January 2024',
        tech: 'HTML, CSS, JavaScript, React',
        link: '#'
    },
    {
        title: 'Brand Identity Design',
        category: 'Branding',
        description: 'Complete brand identity package including logo design, color palette, typography, and brand guidelines. Created a cohesive visual language that reflects the company\'s values and resonates with their target audience.',
        client: 'Startup Inc.',
        date: 'December 2023',
        tech: 'Adobe Illustrator, Photoshop',
        link: '#'
    },
    {
        title: 'Mobile App UI/UX',
        category: 'UI/UX Design',
        description: 'Designed an intuitive mobile application interface focused on user experience. Conducted user research, created wireframes, and developed high-fidelity prototypes. The design emphasizes ease of use and visual appeal.',
        client: 'Tech Solutions Ltd.',
        date: 'November 2023',
        tech: 'Figma, Adobe XD',
        link: '#'
    },
    {
        title: 'Portfolio Website',
        category: 'Development',
        description: 'A stunning portfolio website showcasing creative work with smooth animations and interactive elements. Features a modern design with attention to typography, spacing, and visual hierarchy.',
        client: 'Creative Agency',
        date: 'October 2023',
        tech: 'HTML, CSS, JavaScript, GSAP',
        link: '#'
    },
    {
        title: 'Social Media Graphics',
        category: 'Graphic Design',
        description: 'Series of engaging social media graphics designed to increase brand awareness and engagement. Created templates that maintain brand consistency while allowing for creative flexibility.',
        client: 'Marketing Agency',
        date: 'September 2023',
        tech: 'Adobe Photoshop, Illustrator',
        link: '#'
    },
    {
        title: 'Custom Illustrations',
        category: 'Illustration',
        description: 'Set of custom illustrations for a children\'s book. Each illustration tells a story and captures the imagination with vibrant colors and playful characters. Hand-drawn and digitally refined.',
        client: 'Publishing House',
        date: 'August 2023',
        tech: 'Procreate, Adobe Illustrator',
        link: '#'
    }
];

function openProjectModal(index) {
    const project = projects[index];
    
    modalTitle.textContent = project.title;
    modalCategory.textContent = project.category;
    modalDescription.textContent = project.description;
    modalClient.textContent = project.client;
    modalDate.textContent = project.date;
    modalTech.textContent = project.tech;
    modalLink.href = project.link;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeProjectModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeProjectModal();
    }
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Here you would typically send the form data to a server
    // For now, we'll just show an alert
    alert(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`);
    
    // Reset form
    contactForm.reset();
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll('.project-card, .skill-card, .about-grid, .contact-grid');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== SKILL BARS ANIMATION =====
const skillBars = document.querySelectorAll('.skill-progress');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.style.width;
            entry.target.style.width = '0';
            setTimeout(() => {
                entry.target.style.width = width;
            }, 200);
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});

// ===== CURSOR EFFECT (Optional - for desktop) =====
if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
    
    const cursorStyle = document.createElement('style');
    cursorStyle.textContent = `
        .custom-cursor {
            width: 20px;
            height: 20px;
            border: 2px solid var(--primary-color);
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.2s ease, opacity 0.2s ease;
            opacity: 0;
        }
        
        .custom-cursor.active {
            opacity: 1;
        }
        
        .custom-cursor.hover {
            transform: scale(1.5);
            background: rgba(212, 165, 116, 0.2);
        }
    `;
    document.head.appendChild(cursorStyle);
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.classList.add('active');
    });
    
    document.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
    });
    
    // Smooth cursor follow
    function animateCursor() {
        const speed = 0.2;
        cursorX += (mouseX - cursorX) * speed;
        cursorY += (mouseY - cursorY) * speed;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Cursor hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
}

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.gradient-orb');
    
    parallaxElements.forEach((el, index) => {
        const speed = (index + 1) * 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== LOADING ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== CONSOLE MESSAGE =====
console.log('%c👋 Welcome to my Portfolio!', 'font-size: 20px; font-weight: bold; color: #D4A574;');
console.log('%cLooking for something? Feel free to explore the code!', 'font-size: 14px; color: #B8B8B8;');
