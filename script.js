// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe all feature cards and process steps
document.querySelectorAll('.feature-card, .process-step, .pricing-card').forEach(el => {
    observer.observe(el);
});

// Demo function
function showDemo() {
    alert('🎉 Welcome to Pampiri Demo!\n\nIn a real implementation, this would:\n• Open a document upload interface\n• Show live OCR processing\n• Demonstrate format conversion\n• Display the final digitized result\n\nContact us to see the full demo!');
}

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const floatingDocs = document.querySelectorAll('.doc-icon');
    
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        
        floatingDocs.forEach((doc, index) => {
            const speed = 0.3 + (index * 0.1);
            doc.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    }
});

// Add dynamic pricing highlight
document.querySelectorAll('.pricing-button').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255,255,255,0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            left: ${e.offsetX - 50}px;
            top: ${e.offsetY - 50}px;
            width: 100px;
            height: 100px;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        // Show action message
        setTimeout(() => {
            alert(`Great choice! In a real app, this would redirect you to the ${this.closest('.pricing-card').querySelector('h3').textContent} plan signup page.`);
        }, 300);
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
