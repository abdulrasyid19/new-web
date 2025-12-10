// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const backToTopBtn = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');
const notification = document.getElementById('notification');

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Back to Top Button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Contact Form Submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // In a real application, you would send this data to a server
    console.log('Form submitted:', { name, email, message });
    
    // Show notification
    notification.classList.add('show');
    
    // Reset form
    contactForm.reset();
    
    // Hide notification after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 5000);
});

// Scroll Animation
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (elementPosition < screenPosition) {
            const animation = element.getAttribute('data-animation');
            const delay = element.getAttribute('data-delay') || 0;
            
            setTimeout(() => {
                element.classList.add('animated');
                element.style.animationDelay = `${delay}ms`;
            }, delay);
        }
    });
}

// Initialize scroll animation
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Floating icons animation enhancement
const floatingIcons = document.querySelectorAll('.floating-container i');
floatingIcons.forEach((icon, index) => {
    // Add random rotation and scale
    icon.style.transform = `rotate(${Math.random() * 20 - 10}deg) scale(${0.8 + Math.random() * 0.4})`;
    
    // Add hover effect
    icon.addEventListener('mouseenter', () => {
        icon.style.transform = 'scale(1.2)';
        icon.style.opacity = '1';
        icon.style.transition = 'all 0.3s ease';
    });
    
    icon.addEventListener('mouseleave', () => {
        icon.style.transform = `rotate(${Math.random() * 20 - 10}deg) scale(${0.8 + Math.random() * 0.4})`;
        icon.style.opacity = '0.8';
    });
});

// Tech stack hover effect
const techTags = document.querySelectorAll('.tech-tag');
techTags.forEach(tag => {
    tag.addEventListener('mouseenter', () => {
        tag.style.transform = 'translateY(-5px)';
        tag.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
    });
    
    tag.addEventListener('mouseleave', () => {
        tag.style.transform = 'translateY(0)';
        tag.style.boxShadow = 'none';
    });
});

// Service cards hover effect
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.querySelector('.service-icon').style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.querySelector('.service-icon').style.transform = 'scale(1) rotate(0)';
    });
});

// Portfolio items click effect
const portfolioItems = document.querySelectorAll('.portfolio-item');
portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
        // Add active class
        portfolioItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        
        // Show alert with project info (in a real app, this would open a modal)
        const title = item.querySelector('.portfolio-title').textContent;
        alert(`Anda memilih proyek: ${title}\n\nIni adalah contoh interaksi. Di aplikasi nyata, ini akan membuka modal dengan detail proyek.`);
    });
});

// Add CSS for active portfolio item
const style = document.createElement('style');
style.textContent = `
    .portfolio-item.active {
        border: 2px solid var(--primary-color);
    }
    
    .portfolio-item.active .portfolio-image {
        transform: scale(1.05);
        transition: transform 0.5s ease;
    }
`;
document.head.appendChild(style);

// Initialize the page with some animations on load
document.addEventListener('DOMContentLoaded', () => {
    // Add a loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Trigger initial animation check
    animateOnScroll();
    
    // Log that the page is ready
    console.log('Website siap untuk di-deploy ke DeployAja.id!');
    console.log('Website ini sudah dikonfigurasi dengan Docker dan Nginx.');
});