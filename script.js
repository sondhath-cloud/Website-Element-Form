// Website Pricing Calculator JavaScript

// Component data with placeholder pricing
const coreComponents = [
    {
        id: 'domain-hosting',
        title: 'Domain Setup & Hosting Integration',
        price: 150,
        description: 'Professional domain registration and seamless hosting setup',
        features: [
            'Domain registration (.com, .net, .org)',
            'Hosting account setup',
            'DNS configuration',
            'Email account creation'
        ],
        sellingPoints: 'Professional domain and hosting setup ensures your website is live and accessible to visitors from day one. We handle all the technical complexities so you can focus on your business.'
    },
    {
        id: 'ssl-certificate',
        title: 'SSL Certificate (HTTPS Security)',
        price: 100,
        description: 'Secure SSL certificate for encrypted connections',
        features: [
            'Free SSL certificate installation',
            'Automatic renewal',
            'Security badge display',
            'SEO ranking boost'
        ],
        sellingPoints: 'SSL certificates encrypt data between your website and visitors, providing security and improving search engine rankings. Essential for building trust and protecting customer data.'
    },
    {
        id: 'homepage',
        title: 'Homepage with Value Proposition',
        price: 400,
        description: 'Compelling homepage that converts visitors to customers',
        features: [
            'Hero section with clear messaging',
            'Professional imagery',
            'Call-to-action buttons',
            'Mobile-optimized layout'
        ],
        sellingPoints: 'Your homepage is the first impression visitors get. We create compelling content that clearly communicates your value and drives action. A well-designed homepage can increase conversions by up to 200%.'
    },
    {
        id: 'navigation',
        title: 'Basic Navigation Menu',
        price: 150,
        description: 'Intuitive navigation structure',
        features: [
            'Main menu (Home, About, Services, Contact)',
            'Mobile hamburger menu',
            'Smooth scrolling',
            'Breadcrumb navigation'
        ],
        sellingPoints: 'Easy-to-use navigation helps visitors find what they need quickly, improving user experience and keeping them on your site longer. Good navigation can reduce bounce rates by 40%.'
    },
    {
        id: 'about-page',
        title: 'About Page',
        price: 300,
        description: 'Tell your story and build trust',
        features: [
            'Company story and mission',
            'Team member profiles',
            'Company values',
            'Professional photos'
        ],
        sellingPoints: 'An effective About page builds trust and credibility by sharing your story, mission, and the people behind your business. Companies with strong About pages see 23% more conversions.'
    },
    {
        id: 'contact-page',
        title: 'Contact Page',
        price: 250,
        description: 'Multiple ways for customers to reach you',
        features: [
            'Contact form with validation',
            'Business contact information',
            'Social media links',
            'Interactive map integration'
        ],
        sellingPoints: 'Make it easy for potential customers to contact you with multiple communication options and a professional contact form. Clear contact information builds trust and reduces friction for potential clients.'
    },
    {
        id: 'services-page',
        title: 'Services/Products Page',
        price: 350,
        description: 'Showcase what you offer',
        features: [
            'Detailed service descriptions',
            'Product galleries',
            'Pricing information',
            'Service packages'
        ],
        sellingPoints: 'Clearly present your services or products with detailed descriptions, pricing, and compelling visuals to drive sales. Well-designed service pages can increase inquiries by 150%.'
    },
    {
        id: 'seo-basic',
        title: 'Basic SEO Setup',
        price: 200,
        description: 'Foundation for search engine visibility',
        features: [
            'Meta titles and descriptions',
            'Alt text for images',
            'SEO-friendly URLs',
            'Site structure optimization'
        ],
        sellingPoints: 'Basic SEO optimization helps search engines understand and rank your website, making it easier for customers to find you online. Proper SEO can increase organic traffic by 300%.'
    },
    {
        id: 'responsive-design',
        title: 'Mobile-Friendly Responsive Design',
        price: 300,
        description: 'Perfect on all devices',
        features: [
            'Mobile-first design approach',
            'Tablet optimization',
            'Touch-friendly interface',
            'Cross-browser compatibility'
        ],
        sellingPoints: 'Responsive design ensures your website looks and works perfectly on phones, tablets, and desktop computers. 60% of web traffic comes from mobile devices - responsive design is essential.'
    },
    {
        id: 'branding',
        title: 'Consistent Branding',
        price: 250,
        description: 'Professional brand identity',
        features: [
            'Custom color scheme',
            'Typography selection',
            'Logo integration',
            'Brand guidelines'
        ],
        sellingPoints: 'Consistent branding across your website reinforces your professional image and helps customers recognize and remember your business. Strong branding increases customer trust and loyalty by 23%.'
    },
    {
        id: 'image-optimization',
        title: 'Image Optimization',
        price: 150,
        description: 'Fast-loading, high-quality images',
        features: [
            'Image compression',
            'Multiple format support',
            'Lazy loading',
            'Retina display support'
        ],
        sellingPoints: 'Optimized images load quickly without sacrificing quality, improving user experience and search engine rankings. Fast-loading images can reduce bounce rates by 32%.'
    },
    {
        id: 'privacy-compliance',
        title: 'Privacy Policy & Cookie Consent',
        price: 100,
        description: 'Legal compliance and trust building',
        features: [
            'Privacy policy page',
            'Cookie consent banner',
            'GDPR compliance',
            'Terms of service'
        ],
        sellingPoints: 'Legal compliance pages protect your business and build trust with visitors by being transparent about data usage. Essential for GDPR compliance and building customer confidence.'
    },
    {
        id: 'analytics',
        title: 'Google Analytics Installation',
        price: 100,
        description: 'Track website performance',
        features: [
            'Google Analytics setup',
            'Goal tracking',
            'Conversion monitoring',
            'Traffic analysis'
        ],
        sellingPoints: 'Analytics help you understand how visitors use your website, which pages are most popular, and where improvements can be made. Data-driven insights lead to better business decisions and increased ROI.'
    }
];

const extraComponents = [
    // Content & Marketing
    {
        id: 'blog-cms',
        title: 'Blog or Resources Section with CMS',
        price: 500,
        description: 'Content management system for easy updates',
        features: [
            'Easy-to-use content editor',
            'Post scheduling',
            'Category organization',
            'Search functionality'
        ],
        sellingPoints: 'A blog helps establish your expertise, improve SEO, and provide ongoing value to customers with fresh content. Companies with blogs generate 67% more leads than those without.'
    },
    {
        id: 'newsletter-signup',
        title: 'Newsletter Signup & Email Marketing',
        price: 300,
        description: 'Build your email list',
        features: [
            'Signup forms',
            'Email service integration',
            'Automated welcome emails',
            'List segmentation'
        ],
        sellingPoints: 'Email marketing is one of the most effective ways to nurture leads and maintain customer relationships.'
    },
    {
        id: 'lead-magnets',
        title: 'Lead Magnets & Gated Content',
        price: 400,
        description: 'Convert visitors to leads',
        features: [
            'Free download setup',
            'Landing pages',
            'Lead capture forms',
            'Content delivery automation'
        ],
        sellingPoints: 'Lead magnets offer valuable content in exchange for contact information, helping you build a qualified prospect list.'
    },
    {
        id: 'seo-advanced',
        title: 'Advanced SEO Optimization',
        price: 800,
        description: 'Comprehensive search engine optimization',
        features: [
            'Keyword research',
            'Content strategy',
            'Technical SEO audit',
            'Local SEO optimization'
        ],
        sellingPoints: 'Advanced SEO goes beyond basics to improve your search rankings and drive more organic traffic to your website.'
    },
    
    // Trust & Social Proof
    {
        id: 'testimonials',
        title: 'Testimonials & Reviews',
        price: 350,
        description: 'Build credibility with social proof',
        features: [
            'Customer testimonial displays',
            'Review integration',
            'Case studies',
            'Trust badges'
        ],
        sellingPoints: 'Customer testimonials and reviews build trust and credibility, helping potential customers feel confident about choosing you.'
    },
    {
        id: 'portfolio-gallery',
        title: 'Portfolio or Gallery',
        price: 400,
        description: 'Showcase your work',
        features: [
            'Image galleries',
            'Filtering and sorting',
            'Lightbox viewing',
            'Project descriptions'
        ],
        sellingPoints: 'A portfolio gallery lets visitors see your previous work and quality, helping them visualize what you can do for them.'
    },
    {
        id: 'social-integration',
        title: 'Social Media Integration',
        price: 250,
        description: 'Connect your social presence',
        features: [
            'Social media feeds',
            'Share buttons',
            'Social login',
            'Profile linking'
        ],
        sellingPoints: 'Social media integration helps visitors connect with you on multiple platforms and share your content.'
    },
    
    // E-Commerce & Transactions
    {
        id: 'online-store',
        title: 'Online Store Setup',
        price: 1200,
        description: 'Complete e-commerce solution',
        features: [
            'Product catalog',
            'Shopping cart',
            'Checkout system',
            'Inventory management'
        ],
        sellingPoints: 'An online store allows customers to browse and purchase your products directly from your website.'
    },
    {
        id: 'product-pages',
        title: 'Product Pages with Variations',
        price: 300,
        description: 'Detailed product presentations',
        features: [
            'Product variations (size, color)',
            'High-quality images',
            'Product descriptions',
            'Related products'
        ],
        sellingPoints: 'Well-designed product pages with multiple options help customers make informed purchasing decisions.'
    },
    {
        id: 'payment-gateway',
        title: 'Payment Gateway Integration',
        price: 400,
        description: 'Secure payment processing',
        features: [
            'Multiple payment methods',
            'Secure transactions',
            'Payment confirmation',
            'Refund processing'
        ],
        sellingPoints: 'Payment gateways securely process credit cards and other payment methods, ensuring safe transactions for your customers.'
    },
    {
        id: 'shipping-calculator',
        title: 'Tax & Shipping Calculators',
        price: 200,
        description: 'Accurate pricing at checkout',
        features: [
            'Real-time shipping rates',
            'Tax calculations',
            'Delivery estimates',
            'Free shipping thresholds'
        ],
        sellingPoints: 'Automated shipping and tax calculations provide accurate pricing and reduce checkout abandonment.'
    },
    
    // Interactivity & Engagement
    {
        id: 'chatbot',
        title: 'Chatbot or Live Chat',
        price: 600,
        description: 'Instant customer support',
        features: [
            'Automated responses',
            'Live agent handoff',
            'Chat history',
            'Mobile optimization'
        ],
        sellingPoints: 'Chat features provide instant customer support, answer common questions, and capture leads 24/7.'
    },
    {
        id: 'appointment-booking',
        title: 'Appointment Booking System',
        price: 500,
        description: 'Schedule appointments online',
        features: [
            'Calendar integration',
            'Time slot management',
            'Email confirmations',
            'Rescheduling options'
        ],
        sellingPoints: 'Online booking systems make it easy for customers to schedule appointments and reduce administrative work.'
    },
    {
        id: 'interactive-forms',
        title: 'Interactive Forms & Calculators',
        price: 400,
        description: 'Engage visitors with interactive tools',
        features: [
            'Custom calculators',
            'Interactive quizzes',
            'Form validation',
            'Results sharing'
        ],
        sellingPoints: 'Interactive tools engage visitors, collect leads, and provide value while gathering useful information about your prospects.'
    },
    {
        id: 'member-portal',
        title: 'Member Login/Portal',
        price: 800,
        description: 'Exclusive member area',
        features: [
            'User registration',
            'Login system',
            'Content protection',
            'Member dashboard'
        ],
        sellingPoints: 'Member portals allow you to offer exclusive content, courses, or services to registered users.'
    },
    
    // Design & Branding Upgrades
    {
        id: 'custom-graphics',
        title: 'Custom Graphics & Icons',
        price: 600,
        description: 'Unique visual elements',
        features: [
            'Custom illustrations',
            'Icon design',
            'Infographics',
            'Brand graphics'
        ],
        sellingPoints: 'Custom graphics make your website unique and memorable while reinforcing your brand identity.'
    },
    {
        id: 'professional-photos',
        title: 'Professional Photo Package',
        price: 500,
        description: 'High-quality imagery',
        features: [
            'Stock photography',
            'Photo editing',
            'Image optimization',
            'Brand consistency'
        ],
        sellingPoints: 'Professional photos enhance your website\'s visual appeal and help tell your brand story effectively.'
    },
    {
        id: 'video-integration',
        title: 'Video Integration',
        price: 350,
        description: 'Engaging video content',
        features: [
            'Background videos',
            'Video galleries',
            'Embedded content',
            'Mobile optimization'
        ],
        sellingPoints: 'Video content increases engagement and helps explain complex concepts more effectively than text alone.'
    },
    {
        id: 'animations',
        title: 'Custom Animations',
        price: 700,
        description: 'Smooth, professional animations',
        features: [
            'Scroll animations',
            'Hover effects',
            'Loading animations',
            'Micro-interactions'
        ],
        sellingPoints: 'Well-designed animations enhance user experience and make your website feel modern and professional.'
    },
    
    // Accessibility & Compliance
    {
        id: 'ada-compliance',
        title: 'ADA/WCAG Compliance',
        price: 800,
        description: 'Accessible to all users',
        features: [
            'Screen reader compatibility',
            'Keyboard navigation',
            'Color contrast compliance',
            'Alt text optimization'
        ],
        sellingPoints: 'ADA compliance ensures your website is accessible to users with disabilities and protects against legal issues.'
    },
    {
        id: 'multi-language',
        title: 'Multi-language Support',
        price: 600,
        description: 'Reach global audiences',
        features: [
            'Language switcher',
            'Translation integration',
            'RTL language support',
            'SEO optimization'
        ],
        sellingPoints: 'Multi-language support helps you reach international customers and expand your market reach.'
    },
    {
        id: 'closed-captions',
        title: 'Closed Captioning',
        price: 300,
        description: 'Accessible video content',
        features: [
            'Video captions',
            'Audio transcripts',
            'Subtitle styling',
            'Compliance features'
        ],
        sellingPoints: 'Closed captions make video content accessible to hearing-impaired users and improve overall accessibility.'
    },
    
    // Analytics & Optimization
    {
        id: 'advanced-analytics',
        title: 'Advanced Analytics Dashboard',
        price: 500,
        description: 'Detailed performance insights',
        features: [
            'Custom dashboards',
            'Conversion tracking',
            'User behavior analysis',
            'Performance reports'
        ],
        sellingPoints: 'Advanced analytics provide deeper insights into website performance and user behavior to guide optimization efforts.'
    },
    {
        id: 'heatmaps',
        title: 'Heatmaps & User Behavior Tracking',
        price: 400,
        description: 'Visual user behavior insights',
        features: [
            'Click tracking',
            'Scroll maps',
            'User session recordings',
            'A/B testing setup'
        ],
        sellingPoints: 'Heatmaps show where users click, scroll, and spend time on your website, revealing optimization opportunities.'
    },
    {
        id: 'seo-monitoring',
        title: 'Ongoing SEO Monitoring',
        price: 300,
        description: 'Continuous SEO optimization',
        features: [
            'Ranking tracking',
            'Monthly reports',
            'Technical audits',
            'Content recommendations'
        ],
        sellingPoints: 'Ongoing SEO monitoring ensures your website maintains and improves its search engine rankings over time.'
    }
];

// Global state
let selectedCoreComponents = new Set();
let selectedExtraComponents = new Set();
let basePackagePrice = 2850;
let totalCost = 0;
let appliedDiscount = 0;
let promoCodeApplied = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderComponents();
    setupEventListeners();
    updateQuote();
});

// Render all components
function renderComponents() {
    renderCoreComponents();
    renderExtraComponents();
}

// Render core components (all included in base package)
function renderCoreComponents() {
    const container = document.getElementById('core-components');
    
    coreComponents.forEach(component => {
        const componentElement = createComponentPill(component, true);
        container.appendChild(componentElement);
    });
}

// Render extra components
function renderExtraComponents() {
    const container = document.getElementById('extra-components');
    
    extraComponents.forEach(component => {
        const componentElement = createComponentPill(component, false);
        container.appendChild(componentElement);
    });
}

// Create component pill
function createComponentPill(component, isIncluded = false) {
    const container = document.createElement('div');
    container.className = 'pill-container';
    
    const pill = document.createElement('div');
    pill.className = `component-pill ${isIncluded ? 'included' : ''}`;
    pill.setAttribute('data-component-id', component.id);
    
    const priceText = isIncluded ? 'Included' : `$${component.price.toLocaleString()}`;
    
    pill.innerHTML = `
        <div class="pill-left">
            <div class="pill-checkbox"></div>
            <span class="pill-title">${component.title}</span>
        </div>
        <div class="pill-right">
            <span class="pill-price">${priceText}</span>
            <span class="pill-expand">▼</span>
        </div>
    `;
    
    const accordionContent = document.createElement('div');
    accordionContent.className = 'pill-accordion-content';
    accordionContent.innerHTML = `
        <div class="accordion-details">
            <div class="accordion-description">${component.description}</div>
            <ul class="accordion-features">
                ${component.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <div class="accordion-selling-points">
                <h4>Why This Matters:</h4>
                <p>${component.sellingPoints}</p>
            </div>
        </div>
    `;
    
    container.appendChild(pill);
    container.appendChild(accordionContent);
    
    // Add click event for add-on components
    if (!isIncluded) {
        pill.addEventListener('click', (e) => {
            // Don't toggle if clicking on expand arrow
            if (!e.target.classList.contains('pill-expand')) {
                toggleComponent(component.id, false);
            }
        });
    }
    
    // Add accordion toggle for expand arrow
    const expandArrow = pill.querySelector('.pill-expand');
    expandArrow.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleAccordion(pill, accordionContent);
    });
    
    return container;
}

// Toggle accordion
function toggleAccordion(pill, accordionContent) {
    const isExpanded = pill.classList.contains('expanded');
    
    if (isExpanded) {
        pill.classList.remove('expanded');
        accordionContent.style.maxHeight = '0';
    } else {
        // Close other expanded pills
        document.querySelectorAll('.component-pill.expanded').forEach(otherPill => {
            if (otherPill !== pill) {
                otherPill.classList.remove('expanded');
                const otherAccordion = otherPill.parentElement.querySelector('.pill-accordion-content');
                if (otherAccordion) {
                    otherAccordion.style.maxHeight = '0';
                }
            }
        });
        pill.classList.add('expanded');
        accordionContent.style.maxHeight = '500px';
    }
}

// Toggle component selection
function toggleComponent(componentId, isCore = false) {
    if (isCore) return; // Core components cannot be deselected
    
    const component = extraComponents.find(c => c.id === componentId);
    const element = document.querySelector(`[data-component-id="${componentId}"]`);
    
    if (selectedExtraComponents.has(componentId)) {
        selectedExtraComponents.delete(componentId);
        element.classList.remove('selected');
    } else {
        selectedExtraComponents.add(componentId);
        element.classList.add('selected');
    }
    
    updateQuote();
}

// Show component details modal
function showComponentDetails(component) {
    const modal = document.getElementById('detail-modal');
    const title = document.getElementById('detail-title');
    const price = document.getElementById('detail-price');
    const description = document.getElementById('detail-description');
    const features = document.getElementById('detail-features');
    const sellingPoints = document.getElementById('detail-selling-points');
    
    title.textContent = component.title;
    price.textContent = `$${component.price.toLocaleString()}`;
    description.textContent = component.description;
    
    const featuresList = component.features.map(feature => `<li>${feature}</li>`).join('');
    features.innerHTML = `<h4>What's Included:</h4><ul>${featuresList}</ul>`;
    
    sellingPoints.innerHTML = `<h4>Why This Matters:</h4><p>${component.sellingPoints}</p>`;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Update quote display
function updateQuote() {
    // Calculate add-ons total
    let addonsTotal = 0;
    selectedExtraComponents.forEach(componentId => {
        const component = extraComponents.find(c => c.id === componentId);
        if (component) {
            addonsTotal += component.price;
        }
    });
    
    // Calculate subtotal (base + add-ons)
    const subtotal = basePackagePrice + addonsTotal;
    
    // Apply discount if promo code is applied
    if (promoCodeApplied) {
        appliedDiscount = Math.round(subtotal * 0.3); // 30% discount
        totalCost = subtotal - appliedDiscount;
    } else {
        appliedDiscount = 0;
        totalCost = subtotal;
    }
    
    const depositAmount = Math.ceil(totalCost * 0.5); // 50% deposit
    
    // Update display
    document.getElementById('base-total').textContent = `$${basePackagePrice.toLocaleString()}`;
    document.getElementById('addons-total').textContent = `$${addonsTotal.toLocaleString()}`;
    document.getElementById('subtotal-cost').textContent = `$${subtotal.toLocaleString()}`;
    document.getElementById('total-cost').textContent = `$${totalCost.toLocaleString()}`;
    document.getElementById('deposit-amount').textContent = `$${depositAmount.toLocaleString()}`;
    
    // Update running costs
    document.getElementById('base-running-cost').querySelector('.cost-amount').textContent = `$${basePackagePrice.toLocaleString()}`;
    document.getElementById('addons-running-cost').querySelector('.cost-amount').textContent = `$${addonsTotal.toLocaleString()}`;
    
    // Update discount row
    const discountRow = document.getElementById('discount-row');
    const discountAmount = document.getElementById('discount-amount');
    if (promoCodeApplied && appliedDiscount > 0) {
        discountRow.style.display = 'flex';
        discountAmount.textContent = `-$${appliedDiscount.toLocaleString()}`;
    } else {
        discountRow.style.display = 'none';
    }
    
    // Update payment modal amounts
    document.getElementById('payment-total').textContent = `$${totalCost.toLocaleString()}`;
    document.getElementById('payment-deposit').textContent = `$${depositAmount.toLocaleString()}`;
    document.getElementById('payment-remaining').textContent = `$${(totalCost - depositAmount).toLocaleString()}`;
}

// Setup event listeners
function setupEventListeners() {
    // Quote actions
    document.getElementById('reset-quote').addEventListener('click', resetQuote);
    document.getElementById('save-quote').addEventListener('click', saveQuoteAsPDF);
    document.getElementById('share-quote').addEventListener('click', shareQuote);
    document.getElementById('submit-quote').addEventListener('click', showQuoteModal);
    document.getElementById('pay-deposit').addEventListener('click', showPaymentModal);
    
    // Promo code
    document.getElementById('apply-promo').addEventListener('click', applyPromoCode);
    document.getElementById('promo-code').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            applyPromoCode();
        }
    });
    
    // Modal controls
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', closeModal);
    });
    
    document.getElementById('cancel-quote').addEventListener('click', closeModal);
    document.getElementById('cancel-payment').addEventListener('click', closeModal);
    document.getElementById('close-detail').addEventListener('click', closeModal);
    
    // Forms
    document.getElementById('quote-form').addEventListener('submit', handleQuoteSubmission);
    document.getElementById('payment-form').addEventListener('submit', handlePaymentSubmission);
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal();
        }
    });
}

// Reset quote
function resetQuote() {
    selectedExtraComponents.clear();
    promoCodeApplied = false;
    appliedDiscount = 0;
    
    // Remove selection from all extra components
    document.querySelectorAll('#extra-components .component-pill').forEach(pill => {
        pill.classList.remove('selected');
    });
    
    // Clear promo code
    document.getElementById('promo-code').value = '';
    document.getElementById('promo-message').className = 'promo-message';
    
    updateQuote();
}

// Apply promo code
function applyPromoCode() {
    const promoInput = document.getElementById('promo-code');
    const promoMessage = document.getElementById('promo-message');
    const promoCode = promoInput.value.trim().toUpperCase();
    
    if (promoCode === 'DIGITALGEARDAY30') {
        promoCodeApplied = true;
        promoMessage.className = 'promo-message success';
        promoMessage.textContent = '🎉 Promo code applied! You saved 30% on your order!';
        updateQuote();
    } else if (promoCode === '') {
        promoMessage.className = 'promo-message error';
        promoMessage.textContent = 'Please enter a promo code.';
    } else {
        promoCodeApplied = false;
        promoMessage.className = 'promo-message error';
        promoMessage.textContent = 'Invalid promo code. Please try again.';
        updateQuote();
    }
}

// Show quote modal
function showQuoteModal() {
    document.getElementById('quote-modal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Show payment modal
function showPaymentModal() {
    if (totalCost === 0) {
        alert('Please select at least some components before proceeding with payment.');
        return;
    }
    document.getElementById('payment-modal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
    document.body.style.overflow = 'auto';
}

// Handle quote submission
function handleQuoteSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const quoteData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        details: formData.get('details'),
        selectedComponents: {
            core: Array.from(selectedCoreComponents),
            extra: Array.from(selectedExtraComponents)
        },
        pricing: {
            coreTotal: coreComponents.reduce((sum, comp) => sum + comp.price, 0),
            extraTotal: Array.from(selectedExtraComponents).reduce((sum, id) => {
                const comp = extraComponents.find(c => c.id === id);
                return sum + (comp ? comp.price : 0);
            }, 0),
            total: totalCost,
            deposit: Math.ceil(totalCost * 0.5)
        },
        quoteValidUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toLocaleDateString()
    };
    
    // Send email to webdesign@sondrahathaway.com
    // In a real implementation, this would use a service like EmailJS or your backend
    const emailBody = generateQuoteEmail(quoteData);
    
    // For now, we'll use a mailto link
    const mailtoLink = `mailto:webdesign@sondrahathaway.com?subject=New Website Quote Request from ${quoteData.name}&body=${encodeURIComponent(emailBody)}`;
    window.open(mailtoLink);
    
    console.log('Quote Submission:', quoteData);
    
    alert('Thank you! Your quote request has been submitted. We will contact you within 24 hours with your detailed proposal.');
    
    closeModal();
    e.target.reset();
}

// Handle payment submission
function handlePaymentSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const paymentData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        amount: Math.ceil(totalCost * 0.5),
        projectDetails: {
            selectedComponents: {
                core: Array.from(selectedCoreComponents),
                extra: Array.from(selectedExtraComponents)
            },
            totalCost: totalCost
        }
    };
    
    // Stripe integration would go here
    // For now, we'll simulate the payment process
    console.log('Payment Submission:', paymentData);
    
    // In a real implementation, this would redirect to Stripe Checkout
    // window.location.href = `/stripe-checkout?amount=${paymentData.amount}&email=${paymentData.email}`;
    
    // Simulate successful payment
    alert('Payment processed successfully! Your project will begin immediately with a 10-business-day completion guarantee.');
    
    closeModal();
    e.target.reset();
}

// Tooltip functionality
function showTooltip(event, text) {
    const tooltip = document.getElementById('tooltip');
    const tooltipContent = document.getElementById('tooltip-content');
    
    tooltipContent.textContent = text;
    
    const rect = event.target.getBoundingClientRect();
    tooltip.style.left = rect.left + 'px';
    tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
    
    tooltip.classList.add('show');
}

function hideTooltip() {
    document.getElementById('tooltip').classList.remove('show');
}

// Generate email body for quote submission
function generateQuoteEmail(quoteData) {
    const selectedExtra = Array.from(selectedExtraComponents).map(id => {
        const comp = extraComponents.find(c => c.id === id);
        return comp ? `• ${comp.title} - $${comp.price.toLocaleString()}` : '';
    }).filter(Boolean).join('\n');
    
    return `New Website Quote Request

Client Information:
Name: ${quoteData.name}
Email: ${quoteData.email}
Phone: ${quoteData.phone}

Project Details:
${quoteData.details}

Selected Components:
Core Elements (included in all packages):
• Domain Setup & Hosting Integration - $150
• SSL Certificate - $100
• Homepage with Value Proposition - $400
• Basic Navigation Menu - $150
• About Page - $300
• Contact Page - $250
• Services/Products Page - $350
• Basic SEO Setup - $200
• Mobile-Friendly Responsive Design - $300
• Consistent Branding - $250
• Image Optimization - $150
• Privacy Policy & Cookie Consent - $100
• Google Analytics Installation - $100

Additional Features:
${selectedExtra || 'None selected'}

Pricing Summary:
Core Elements Total: $${quoteData.pricing.coreTotal.toLocaleString()}
Additional Features Total: $${quoteData.pricing.extraTotal.toLocaleString()}
Total Project Cost: $${quoteData.pricing.total.toLocaleString()}
Deposit Required (50%): $${quoteData.pricing.deposit.toLocaleString()}

Quote Valid Until: ${quoteData.quoteValidUntil}

This quote was generated on ${new Date().toLocaleDateString()} using the Website Pricing Calculator.
Please contact the client to discuss details and proceed with the project.`;
}

// Save quote as PDF
function saveQuoteAsPDF() {
    if (totalCost === 0) {
        alert('Please select some components before saving the quote.');
        return;
    }
    
    // In a real implementation, this would use a library like jsPDF
    // For now, we'll open the print dialog
    window.print();
}

// Share quote
function shareQuote() {
    if (totalCost === 0) {
        alert('Please select some components before sharing the quote.');
        return;
    }
    
    const quoteSummary = generateQuoteSummary();
    
    if (navigator.share) {
        navigator.share({
            title: 'Website Development Quote',
            text: quoteSummary,
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(quoteSummary).then(() => {
            alert('Quote summary copied to clipboard!');
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = quoteSummary;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('Quote summary copied to clipboard!');
        });
    }
}

// Generate quote summary for sharing
function generateQuoteSummary() {
    const selectedExtra = Array.from(selectedExtraComponents).map(id => {
        const comp = extraComponents.find(c => c.id === id);
        return comp ? `• ${comp.title} - $${comp.price.toLocaleString()}` : '';
    }).filter(Boolean).join('\n');
    
    const depositAmount = Math.ceil(totalCost * 0.5);
    const validUntil = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toLocaleDateString();
    
    let summary = `Website Development Quote - Sondra Hathaway

Base Website Package: $${basePackagePrice.toLocaleString()}
Add-On Features: $${Array.from(selectedExtraComponents).reduce((sum, id) => {
        const comp = extraComponents.find(c => c.id === id);
        return sum + (comp ? comp.price : 0);
    }, 0).toLocaleString()}`;
    
    if (promoCodeApplied) {
        summary += `\nDiscount (30%): -$${appliedDiscount.toLocaleString()}`;
    }
    
    summary += `
Total Project Cost: $${totalCost.toLocaleString()}
Deposit Required (50%): $${depositAmount.toLocaleString()}
Quote Valid Until: ${validUntil}

Selected Additional Features:
${selectedExtra || 'None selected'}

Contact: webdesign@sondrahathaway.com | (602) 380-7231
Generated on: ${new Date().toLocaleDateString()}`;
    
    return summary;
}
