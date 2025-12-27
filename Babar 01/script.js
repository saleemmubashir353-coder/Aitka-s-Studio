// Services data
const services = [
    { 
        name: "Hydra Facial", 
        icon: "fas fa-water",
        price: 4999,
        description: "Multiple Hydra Facial options — click for prices & details."
    },
    { 
        name: "Hair Treatment", 
        icon: "fas fa-air-freshener",
        price: 9999,
        description: "Restorative treatments for all hair types to repair damage, add shine, and improve hair health."
    },
    { 
        name: "Hair Cut", 
        icon: "fas fa-cut",
        price: 3000,
        description: "Professional haircuts and styling tailored to your face shape and personal style."
    },
    { 
        name: "Massage", 
        icon: "fas fa-spa",
        price: 5000,
        description: "Full body and targeted massages — click for details & prices."
    },
    { 
        name: "Facial", 
        icon: "fas fa-smile",
        price: 4500,
        description: "Customized facials to rejuvenate skin and restore a fresh glow."
    },
    { 
        name: "Makeup", 
        icon: "fas fa-paint-brush",
        price: 3299,
        description: "Party, bridal and event makeup options — click for prices & details."
    },
    { 
        name: "Manicure", 
        icon: "fas fa-hand-sparkles",
        price: 2500,
        description: "Nail care, grooming, and polishing to keep your hands looking beautiful and well-maintained."
    },
    { 
        name: "Pedicure", 
        icon: "fas fa-shoe-prints",
        price: 2000,
        description: "Whitening & foot care options available. Click for service details & prices."
    },

    { 
        name: "Skin Polish", 
        icon: "fas fa-seedling",
        price: 1800,
        description: "Medicated, fruity and full-body skin polish options — click for prices & details."
    }
];

// DOM Elements
const servicesContainer = document.getElementById('servicesContainer');
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

// Populate services
function renderServices() {
    servicesContainer.innerHTML = '';
    services.forEach((service, index) => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.style.animationDelay = `${index * 0.08}s`;
        serviceCard.tabIndex = 0; // make focusable for keyboard users
        serviceCard.setAttribute('role', 'button');
        serviceCard.setAttribute('aria-expanded', 'false');
        
        serviceCard.innerHTML = `
            <div class="card-inner">
                <div class="card-face card-front">
                    <div class="service-top">
                        <div class="service-icon">
                            <i class="${service.icon}"></i>
                        </div>
                        <div class="service-content">
                            <h3>${service.name}</h3>
                            <p>${service.description}</p>
                        </div>
                        <div class="service-arrow" aria-hidden="true"><i class="fas fa-arrow-right"></i></div>
                    </div>
                </div>
                <div class="card-face card-back">
                    <div class="service-extra" aria-hidden="true">
                        <div class="service-price">Price: ${service.price ? 'Rs ' + service.price.toLocaleString('en-IN') : 'Contact for price'}</div>
                        <ul class="service-benefits">
                            <li>Professional staff</li>
                            <li>Premium products</li>
                            <li>Relaxing environment</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;

        // Special case for Manicure: add a class and show whitening sub-services with prices
        if (service.name === 'Manicure') {
            serviceCard.classList.add('manicure');
            const extra = serviceCard.querySelector('.service-extra');
            if (extra) {
                extra.innerHTML = `
                    <div class="service-price">Whitening from: Rs 2,500</div>
                    <ul class="manicure-services">
                        <li>Whitening — Rs 2,500</li>
                        <li>Whitening with paraffin wax — Rs 5,000</li>
                        <li>S. Whitening manicure — Rs 2,000</li>
                        <li>S. Whitening pedicure — Rs 2,000</li>
                    </ul>
                `;
            }

            // Update short description to indicate more whitening options
            const descEl = serviceCard.querySelector('.service-content p');
            if (descEl) {
                descEl.textContent = 'Whitening & nail care options available. Click for service details & prices.';
            }
        }

        // Special case for Pedicure: replicate manicure whitening options
        if (service.name === 'Pedicure') {
            serviceCard.classList.add('pedicure');
            const backPedicure = serviceCard.querySelector('.card-back');
            if (backPedicure) {
                backPedicure.innerHTML = `
                    <div class="service-extra" aria-hidden="true">
                        <div class="service-price">Whitening from: Rs 2,500</div>
                        <ul class="pedicure-services">
                            <li>Whitening — Rs 2,500</li>
                            <li>Whitening with paraffin wax — Rs 5,000</li>
                            <li>S. Whitening manicure — Rs 2,000</li>
                            <li>S. Whitening pedicure — Rs 2,000</li>
                        </ul>
                    </div>
                `;
            }
            const descPed = serviceCard.querySelector('.service-content p');
            if (descPed) {
                descPed.textContent = 'Whitening & foot care options available. Click for service details & prices.';
            }
        }

        // Special case for Hydra Facial: add a class and provide detailed options
        if (service.name === 'Hydra Facial') {
            serviceCard.classList.add('hydra');
            const backFace = serviceCard.querySelector('.card-back');
            if (backFace) {
                backFace.innerHTML = `
                    <div class="service-extra" aria-hidden="true">
                        <div class="service-price">Super Glow Signature Hydra Facial — Rs 10,000</div>
                        <ul class="hydra-services">
                            <li>Super Glow Signature Hydra Facial — Rs 10,000</li>
                            <li>Age Lifting Hydra Facial — Rs 9,000</li>
                            <li>Whitening Hydra Facial — Rs 8,000</li>
                            <li>Acne Control Hydra Facial — Rs 6,000</li>
                            <li>Simple Basic Hydra Facial — Rs 5,000</li>
                        </ul>
                    </div>
                `;
            }
            const descElHydra = serviceCard.querySelector('.service-content p');
            if (descElHydra) {
                descElHydra.textContent = 'Multiple Hydra Facial options — click for prices & details.';
            }
        }
        
        // Special case for Hair Treatment: add a class and provide detailed options
        if (service.name === 'Hair Treatment') {
            serviceCard.classList.add('hair');
            const backFaceHair = serviceCard.querySelector('.card-back');
            if (backFaceHair) {
                backFaceHair.innerHTML = `
                    <div class="service-extra" aria-hidden="true">
                        <div class="service-price">Hair Treatment Options</div>
                        <ul class="hair-services">
                            <li>Blowdryer — Rs 2,000</li>
                            <li>Protein Hair Treatment — Rs 4,500</li>
                            <li>Hair Glowing — Contact for price</li>
                            <li>Colour Application — Rs 1,000</li>
                            <li>Cutting (Short) — Rs 10,999</li>
                            <li>Cutting (Medium) — Rs 14,999</li>
                            <li>Cutting (Long) — Rs 18,999</li>
                            <li>Cutting (X-Long) — Rs 22,999</li>
                        </ul>
                    </div>
                `;
            }
            const descElHair = serviceCard.querySelector('.service-content p');
            if (descElHair) {
                descElHair.textContent = 'Multiple hair treatment options — click for prices & details.';
            }
        }
        
        // Special case for Hair Cut: add a class and provide detailed options
        if (service.name === 'Hair Cut') {
            serviceCard.classList.add('haircut');
            const backFaceCut = serviceCard.querySelector('.card-back');
            if (backFaceCut) {
                backFaceCut.innerHTML = `
                    <div class="service-extra" aria-hidden="true">
                        <div class="service-price">Signature Hair Cut — Rs 4,500</div>
                        <ul class="haircut-services">
                            <li>Signature Hair Cut — Rs 4,500</li>
                            <li>Bangs — Rs 1,000</li>
                            <li>Wolf Cutting — Rs 2,500</li>
                            <li>Layer Cutting — Rs 2,000</li>
                            <li>Step Cutting — Rs 2,500</li>
                            <li>Butterfly Cutting — Rs 3,000</li>
                            <li>Child Cutting (under 10) — Rs 1,000+</li>
                            <li>Child Cutting (under 15) — Rs 2,000+</li>
                        </ul>
                    </div>
                `;
            }
            const descCut = serviceCard.querySelector('.service-content p');
            if (descCut) {
                descCut.textContent = 'Various haircut styles — click for prices & details.';
            }
        }
        
        // Special case for Massage: add a class and provide detailed options
        if (service.name === 'Massage') {
            serviceCard.classList.add('massage');
            const backFaceMassage = serviceCard.querySelector('.card-back');
            if (backFaceMassage) {
                backFaceMassage.innerHTML = `
                    <div class="service-extra" aria-hidden="true">
                        <div class="service-price">Full Body Massage — Rs 5,000</div>
                        <ul class="massage-services">
                            <li>Full Body Massage — Rs 5,000</li>
                            <li>Head/Face Massage — Rs 1,000</li>
                            <li>Shoulder Massage — Rs 600</li>
                            <li>Arm Massage — Rs 1,000</li>
                            <li>Hand or Feet Massage — Rs 500</li>
                            <li>Half Leg Massage — Rs 1,000</li>
                            <li>Back Massage — Rs 1,000</li>
                        </ul>
                    </div>
                `;
            }
            const descMassage = serviceCard.querySelector('.service-content p');
            if (descMassage) {
                descMassage.textContent = 'Full body and targeted massages — click for details & prices.';
            }
        }

        // Special case for Facial: add a class and provide detailed options
        if (service.name === 'Facial') {
            serviceCard.classList.add('facial');
            const backFaceFacial = serviceCard.querySelector('.card-back');
            if (backFaceFacial) {
                backFaceFacial.innerHTML = `
                    <div class="service-extra" aria-hidden="true">
                        <div class="service-price">Janssen Facial — Rs 7,000</div>
                        <ul class="facial-services">
                            <li>Janssen Facial — Rs 7,000</li>
                            <li>Whitening Facial — Rs 3,500</li>
                            <li>Gold Facial — Rs 4,000</li>
                            <li>Fruity Facial — Rs 3,000</li>
                            <li>Multi Vitamin Facial — Rs 3,500</li>
                            <li>Becute Facial — Rs 4,500</li>
                            <li>Sadoer Honey Facial — Rs 6,500</li>
                            <li>Dermacos Whitening Facial — Rs 2,500</li>
                            <li>Janssen Skin Polish — Rs 1,500</li>
                            <li>Whitening Skin Polish — Rs 1,000</li>
                            <li>Gold Skin Polish — Rs 1,200</li>
                            <li>Moon Touch Skin Polish — Rs 900</li>
                            <li>Janssen Cleansing — Rs 800</li>
                            <li>Whitening Cleansing — Rs 600</li>
                            <li>Deep Cleansing — Rs 800</li>
                        </ul>
                    </div>
                `;
            }
            const descFacial = serviceCard.querySelector('.service-content p');
            if (descFacial) {
                descFacial.textContent = 'Various facial options — click for prices & details.';
            }
        }

        // Special case for Makeup: add a class and provide detailed options
        if (service.name === 'Makeup') {
            serviceCard.classList.add('makeup');
            const backFaceMakeup = serviceCard.querySelector('.card-back');
            if (backFaceMakeup) {
                backFaceMakeup.innerHTML = `
                    <div class="service-extra" aria-hidden="true">
                        <div class="service-price">Party Makeup — Rs 3,000+</div>
                        <ul class="makeup-services">
                            <li>Party Makeup — Rs 3,000+</li>
                            <li>Nude Makeup — Rs 5,000+</li>
                            <li>Smoky Makeup — Rs 3,000+</li>
                            <li>Engagement Makeup — Rs 10,000+</li>
                            <li>Barat Makeup — Rs 28,000+</li>
                            <li>Walima Makeup — Rs 25,000+</li>
                            <li>Mehndi Makeup — Rs 10,000+</li>
                        </ul>
                    </div>
                `;
            }
            const descMakeup = serviceCard.querySelector('.service-content p');
            if (descMakeup) {
                descMakeup.textContent = 'Party, bridal and event makeup options — click for prices & details.';
            }
        }
        
        // Toggle open state on click (for touch devices) and keyboard (Enter/Space)
        function closeOtherCards() {
            document.querySelectorAll('.service-card.open').forEach(c => {
                if (c !== serviceCard) {
                    c.classList.remove('open');
                    c.setAttribute('aria-expanded', 'false');
                }
            });
        }

        // Special case for Skin Polish: add a class and provide detailed options
        if (service.name === 'Skin Polish') {
            serviceCard.classList.add('skinpolish');
            const backFaceSkin = serviceCard.querySelector('.card-back');
            if (backFaceSkin) {
                backFaceSkin.innerHTML = `
                    <div class="service-extra" aria-hidden="true">
                        <div class="service-price">Medicated Skin Polish — Rs 1,800</div>
                        <ul class="skinpolish-services">
                            <li>Medicated — Rs 1,800</li>
                            <li>Fruity — Rs 1,500</li>
                            <li>Hand &amp; Feet — Rs 1,000</li>
                            <li>Neck — Rs 500</li>
                            <li>Full Body — Rs 7,000</li>
                            <li>Black &amp; White Hands Removal — Rs 800</li>
                        </ul>
                    </div>
                `;
            }
            const descSkin = serviceCard.querySelector('.service-content p');
            if (descSkin) {
                descSkin.textContent = 'Medicated, fruity and full-body skin polish options — click for prices & details.';
            }
        }

        serviceCard.addEventListener('click', (e) => {
            if (e.target.tagName.toLowerCase() === 'a') return;
            // On mobile, only one card should be open at a time
            closeOtherCards();
            const isOpen = serviceCard.classList.toggle('open');
            serviceCard.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        serviceCard.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                closeOtherCards();
                const isOpen = serviceCard.classList.toggle('open');
                serviceCard.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            }
            if (e.key === 'Escape') {
                serviceCard.classList.remove('open');
                serviceCard.setAttribute('aria-expanded', 'false');
            }
        });
        
        servicesContainer.appendChild(serviceCard);
    });
    
    // Animate service cards when they come into view
    animateOnScroll();

    // Close open cards when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.service-card')) {
            document.querySelectorAll('.service-card.open').forEach(c => {
                c.classList.remove('open');
                c.setAttribute('aria-expanded', 'false');
            });
        }
    });

    // Close on Escape globally
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.service-card.open').forEach(c => {
                c.classList.remove('open');
                c.setAttribute('aria-expanded', 'false');
            });
        }
    });
}

// Animate elements on scroll
function animateOnScroll() {
    const cards = document.querySelectorAll('.service-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        observer.observe(card);
    });
}

// Header scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    
    // Add a small delay to ensure DOM is fully loaded before animating
    setTimeout(() => {
        document.body.style.opacity = 1;
    }, 100);
});

// Set initial body opacity to 0 for fade-in effect
document.body.style.opacity = 0;
document.body.style.transition = 'opacity 0.5s ease';