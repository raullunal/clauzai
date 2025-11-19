document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Form submission handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const challenge = document.getElementById('challenge').value;
            
            // Here you would typically send the data to a server
            // For this example, we'll just show a success message
            const formContainer = document.querySelector('.form-container');
            formContainer.innerHTML = `
                <div class="success-message">
                    <i class="fas fa-check-circle" style="color: #2ecc71; font-size: 3rem; margin-bottom: 20px;"></i>
                    <h3>¡Gracias por tu mensaje!</h3>
                    <p>Me pondré en contacto contigo a la brevedad para analizar tu desafío y proponerte una solución a medida.</p>
                    <button class="cta-button" onclick="location.reload()">Enviar otro mensaje</button>
                </div>
            `;
            
            // In a real implementation, you would send this data to your server
            console.log('Form submitted:', { name, email, phone, challenge });
        });
    }
    
    // Add scroll animations for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Elements to animate
    const animateElements = document.querySelectorAll('.service-card, .result-item, .credential-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .service-card, .result-item, .credential-item {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .service-card.animate, .result-item.animate, .credential-item.animate {
            opacity: 1;
            transform: translateY(0);
        }
        
        .success-message {
            text-align: center;
            padding: 40px 20px;
        }
        
        .success-message h3 {
            margin-bottom: 15px;
        }
        
        .success-message p {
            margin-bottom: 25px;
            max-width: 500px;
            margin-left: auto;
            margin-right: auto;
        }
    `;
    document.head.appendChild(style);
});
