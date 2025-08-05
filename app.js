// Enhanced Community Living PWA Presentation - Fixed Version
class CommunityLivingPWA {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 11;
        this.autoAdvanceInterval = 8000; // 8 seconds
        this.autoAdvanceTimer = null;
        this.isPaused = false;
        this.currentTheme = 'dark-glass';
        this.particles = [];
        this.maxParticles = 40;
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.isInstallPromptShown = false;
        this.deferredPrompt = null;
        
        // Slide data from the provided JSON
        this.slideData = [
            {
                id: 1,
                title: "Welcome to a New Era of Community Living",
                subtitle: "Unlock convenience, security, and connection—all in one place",
                icon: "🏘️",
                type: "intro"
            },
            {
                id: 2,
                title: "Advanced Security & Visitor Management",
                icon: "🔐",
                features: [
                    "Digital visitor pre-approvals",
                    "One-tap security alerts",
                    "Instant visitor and delivery updates",
                    "Contactless QR code access",
                    "Real-time security monitoring"
                ]
            },
            {
                id: 3,
                title: "Effortless Payments & Financial Management",
                icon: "💳",
                features: [
                    "Online payments for dues and utilities",
                    "Automated invoice tracking",
                    "Transparent expense dashboards",
                    "Multiple payment gateway support",
                    "Financial reporting and analytics"
                ]
            },
            {
                id: 4,
                title: "Smart Device Control & Home Automation",
                icon: "🏠",
                features: [
                    "Unified smart device control center",
                    "Real-time status of doors and appliances",
                    "Remote lock/unlock functionality",
                    "Tamper and activity alerts",
                    "Integration with popular IoT devices"
                ]
            },
            {
                id: 5,
                title: "Seamless Amenity & Event Booking",
                icon: "📅",
                features: [
                    "Instant reservation of amenities",
                    "Create & RSVP to community events",
                    "Digital noticeboard for announcements",
                    "Automated booking confirmations",
                    "Calendar integration and reminders"
                ]
            },
            {
                id: 6,
                title: "Community Engagement & Communication",
                icon: "💬",
                features: [
                    "Community forums and discussion boards",
                    "In-app polls and digital elections",
                    "Peer-to-peer marketplace",
                    "Interest-based groups and clubs",
                    "Neighborhood watch coordination"
                ]
            },
            {
                id: 7,
                title: "Staff & Help Management",
                icon: "👥",
                features: [
                    "Manage and rate household staff",
                    "Secure check-in/out notifications",
                    "Attendance logs and timesheets",
                    "Background verification assistance",
                    "Service provider recommendations"
                ]
            },
            {
                id: 8,
                title: "Real-Time Notifications & Privacy Controls",
                icon: "🔔",
                features: [
                    "Custom alerts for all activities",
                    "Direct chat with management/residents",
                    "Privacy and notification preferences",
                    "Emergency broadcast system",
                    "Smart notification filtering"
                ]
            },
            {
                id: 9,
                title: "Powerful Admin & Management Tools",
                icon: "📊",
                features: [
                    "Analytics and reporting dashboards",
                    "Role-based access controls",
                    "Helpdesk and ticket management",
                    "Data security and compliance",
                    "Automated workflow management"
                ]
            },
            {
                id: 10,
                title: "Modern Features & Experience",
                icon: "⚡",
                features: [
                    "Fast, intuitive user onboarding",
                    "Multi-language support",
                    "Regular automatic feature updates",
                    "Cloud synchronization",
                    "Cross-platform compatibility"
                ]
            },
            {
                id: 11,
                title: "Experience the Future of Community Living",
                subtitle: "Shape a safer, smarter, more vibrant home—together",
                icon: "🌟",
                type: "cta",
                cta_text: "Thank You!"
            }
        ];
        
        this.themes = {
            'dark-glass': {
                name: 'Dark Glassmorphism',
                particles: ['#00D4FF', '#B794F6', '#4FD1C7']
            },
            'neumorphism': {
                name: 'Neumorphism',
                particles: ['#667eea', '#764ba2', '#48BB78']
            },
            'vibrant': {
                name: 'Vibrant Gradient',
                particles: ['#f093fb', '#f5576c', '#4facfe']
            },
            'minimal-dark': {
                name: 'Minimalist Dark',
                particles: ['#4f46e5', '#06b6d4', '#10b981']
            },
            'corporate': {
                name: 'Corporate Professional',
                particles: ['#60a5fa', '#1d4ed8', '#3b82f6']
            }
        };
        
        this.init();
    }
    
    async init() {
        console.log('Initializing Community Living PWA...');
        
        // Show loading screen
        this.showLoadingScreen();
        
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }
    
    async setup() {
        try {
            // Generate slides
            await this.generateSlides();
            
            // Setup event listeners with delay to ensure DOM is ready
            setTimeout(() => {
                this.setupEventListeners();
                this.initParticleSystem();
                this.initThemeSystem();
                this.initPWAFeatures();
                this.setupAccessibility();
                this.startPresentation();
            }, 100);
            
            // Hide loading screen
            setTimeout(() => this.hideLoadingScreen(), 1000);
            
            console.log('Community Living PWA initialized successfully');
        } catch (error) {
            console.error('Error initializing PWA:', error);
            this.showError('Failed to initialize presentation');
        }
    }
    
    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.remove('hidden');
            
            // Animate loading progress
            const progress = loadingScreen.querySelector('.loading-progress');
            if (progress) {
                setTimeout(() => {
                    progress.style.width = '100%';
                }, 100);
            }
        }
    }
    
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
        
        document.body.classList.add('loaded');
        this.startAutoAdvance();
    }
    
    async generateSlides() {
        const slidesWrapper = document.querySelector('.slides-wrapper');
        const slideIndicators = document.getElementById('slide-indicators');
        
        if (!slidesWrapper || !slideIndicators) {
            throw new Error('Required DOM elements not found');
        }
        
        // Clear existing content
        slidesWrapper.innerHTML = '';
        slideIndicators.innerHTML = '';
        
        // Generate slides
        this.slideData.forEach((slideData, index) => {
            const slide = this.createSlide(slideData, index === 0);
            slidesWrapper.appendChild(slide);
            
            // Create indicator
            const indicator = this.createIndicator(index + 1);
            slideIndicators.appendChild(indicator);
        });
        
        // Update total slides counter
        const totalSlidesSpan = document.querySelector('.total-slides');
        if (totalSlidesSpan) {
            totalSlidesSpan.textContent = this.totalSlides;
        }
    }
    
    createSlide(data, isActive = false) {
        const slide = document.createElement('div');
        slide.className = `slide ${isActive ? 'active' : ''}`;
        slide.setAttribute('data-slide', data.id);
        slide.setAttribute('role', 'tabpanel');
        slide.setAttribute('aria-label', `Slide ${data.id} of ${this.totalSlides}`);
        slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        
        let slideContent = '';
        
        if (data.type === 'intro') {
            slideContent = this.createIntroSlide(data);
        } else if (data.type === 'cta') {
            slideContent = this.createCTASlide(data);
        } else {
            slideContent = this.createFeatureSlide(data);
        }
        
        slide.innerHTML = `
            <div class="slide-content">
                ${slideContent}
            </div>
        `;
        
        return slide;
    }
    
    createIntroSlide(data) {
        return `
            <div class="slide-header">
                <h1>${data.title}</h1>
                <p class="slide-subtitle">${data.subtitle}</p>
            </div>
            <div class="stats-container">
                <div class="stat-item">
                    <span class="stat-number" data-target="4000000">0</span>
                    <span class="stat-label">households</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number" data-target="25000">0</span>
                    <span class="stat-label">communities</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number" data-target="50">0</span>
                    <span class="stat-label">cities</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number" data-target="250">0</span>
                    <span class="stat-label">features</span>
                </div>
            </div>
        `;
    }
    
    createFeatureSlide(data) {
        const featuresHTML = data.features.map((feature, index) => `
            <div class="feature-card" style="animation-delay: ${index * 0.1}s;">
                <div class="feature-icon">
                    <i class="fas fa-${this.getFeatureIcon(feature)}"></i>
                </div>
                <h3>${feature}</h3>
                <p>${this.getFeatureDescription(feature)}</p>
            </div>
        `).join('');
        
        return `
            <div class="slide-header">
                <h2>${data.title}</h2>
                <p>Revolutionizing how communities operate and connect</p>
            </div>
            <div class="features-grid">
                ${featuresHTML}
            </div>
        `;
    }
    
    createCTASlide(data) {
        return `
            <div class="slide-header">
                <h2>${data.title}</h2>
                <p class="slide-subtitle">${data.subtitle}</p>
            </div>
            <div class="cta-section">
                <div class="benefits-list">
                    <div class="benefit-item">
                        <i class="fas fa-check-circle"></i>
                        <span>Enhanced Security</span>
                    </div>
                    <div class="benefit-item">
                        <i class="fas fa-check-circle"></i>
                        <span>Seamless Convenience</span>
                    </div>
                    <div class="benefit-item">
                        <i class="fas fa-check-circle"></i>
                        <span>Better Connectivity</span>
                    </div>
                    <div class="benefit-item">
                        <i class="fas fa-check-circle"></i>
                        <span>Modern Technology</span>
                    </div>
                </div>
                <button class="cta-button" id="cta-final-button" aria-label="Thank you for viewing our presentation">
                    ${data.cta_text}
                </button>
            </div>
        `;
    }
    
    createIndicator(slideNumber) {
        const indicator = document.createElement('div');
        indicator.className = `slide-indicator ${slideNumber === 1 ? 'active' : ''}`;
        indicator.setAttribute('data-slide', slideNumber);
        indicator.setAttribute('role', 'button');
        indicator.setAttribute('tabindex', '0');
        indicator.setAttribute('aria-label', `Go to slide ${slideNumber}`);
        return indicator;
    }
    
    getFeatureIcon(feature) {
        const iconMap = {
            'Digital visitor pre-approvals': 'user-check',
            'One-tap security alerts': 'shield-alt',
            'Instant visitor and delivery updates': 'bell',
            'Contactless QR code access': 'qrcode',
            'Real-time security monitoring': 'video',
            'Online payments for dues and utilities': 'credit-card',
            'Automated invoice tracking': 'file-invoice',
            'Transparent expense dashboards': 'chart-bar',
            'Multiple payment gateway support': 'wallet',
            'Financial reporting and analytics': 'analytics',
            'Unified smart device control center': 'mobile-alt',
            'Real-time status of doors and appliances': 'door-closed',
            'Remote lock/unlock functionality': 'key',
            'Tamper and activity alerts': 'exclamation-triangle',
            'Integration with popular IoT devices': 'wifi',
            'Instant reservation of amenities': 'calendar-check',
            'Create & RSVP to community events': 'calendar-plus',
            'Digital noticeboard for announcements': 'bullhorn',
            'Automated booking confirmations': 'check-circle',
            'Calendar integration and reminders': 'clock',
            'Community forums and discussion boards': 'comments',
            'In-app polls and digital elections': 'vote-yea',
            'Peer-to-peer marketplace': 'store',
            'Interest-based groups and clubs': 'users',
            'Neighborhood watch coordination': 'eye',
            'Manage and rate household staff': 'star',
            'Secure check-in/out notifications': 'sign-in-alt',
            'Attendance logs and timesheets': 'clipboard-list',
            'Background verification assistance': 'user-shield',
            'Service provider recommendations': 'thumbs-up',
            'Custom alerts for all activities': 'bell-slash',
            'Direct chat with management/residents': 'comment-dots',
            'Privacy and notification preferences': 'user-cog',
            'Emergency broadcast system': 'broadcast-tower',
            'Smart notification filtering': 'filter',
            'Analytics and reporting dashboards': 'chart-line',
            'Role-based access controls': 'user-lock',
            'Helpdesk and ticket management': 'headset',
            'Data security and compliance': 'shield-check',
            'Automated workflow management': 'tasks',
            'Fast, intuitive user onboarding': 'rocket',
            'Multi-language support': 'globe',
            'Regular automatic feature updates': 'sync-alt',
            'Cloud synchronization': 'cloud',
            'Cross-platform compatibility': 'laptop-mobile'
        };
        
        return iconMap[feature] || 'star';
    }
    
    getFeatureDescription(feature) {
        const descriptions = {
            'Digital visitor pre-approvals': 'Streamlined visitor management with digital approvals',
            'One-tap security alerts': 'Instant emergency notifications for enhanced safety',
            'Instant visitor and delivery updates': 'Real-time notifications for all arrivals',
            'Contactless QR code access': 'Safe and secure touchless entry system',
            'Real-time security monitoring': 'Continuous surveillance with instant alerts',
            'Online payments for dues and utilities': 'Convenient digital payment solutions',
            'Automated invoice tracking': 'Smart billing and payment management',
            'Transparent expense dashboards': 'Clear financial insights and reporting',
            'Multiple payment gateway support': 'Flexible payment options for all residents',
            'Financial reporting and analytics': 'Comprehensive financial analysis tools',
            'Unified smart device control center': 'Control all devices from one interface',
            'Real-time status of doors and appliances': 'Monitor your home remotely',
            'Remote lock/unlock functionality': 'Secure access control from anywhere',
            'Tamper and activity alerts': 'Immediate security breach notifications',
            'Integration with popular IoT devices': 'Connect with leading smart home brands',
            'Instant reservation of amenities': 'Book facilities with ease',
            'Create & RSVP to community events': 'Organize and participate in events',
            'Digital noticeboard for announcements': 'Stay informed with community updates',
            'Automated booking confirmations': 'Seamless reservation management',
            'Calendar integration and reminders': 'Never miss important events',
            'Community forums and discussion boards': 'Connect with your neighbors',
            'In-app polls and digital elections': 'Democratic decision-making tools',
            'Peer-to-peer marketplace': 'Buy and sell within your community',
            'Interest-based groups and clubs': 'Find like-minded neighbors',
            'Neighborhood watch coordination': 'Collaborative community safety',
            'Manage and rate household staff': 'Efficient domestic help management',
            'Secure check-in/out notifications': 'Track staff attendance securely',
            'Attendance logs and timesheets': 'Comprehensive staff monitoring',
            'Background verification assistance': 'Trusted service provider vetting',
            'Service provider recommendations': 'Find reliable local services',
            'Custom alerts for all activities': 'Personalized notification system',
            'Direct chat with management/residents': 'Seamless communication platform',
            'Privacy and notification preferences': 'Control your data and alerts',
            'Emergency broadcast system': 'Critical information distribution',
            'Smart notification filtering': 'Relevant alerts only',
            'Analytics and reporting dashboards': 'Data-driven community insights',
            'Role-based access controls': 'Secure permission management',
            'Helpdesk and ticket management': 'Efficient issue resolution',
            'Data security and compliance': 'Protected information systems',
            'Automated workflow management': 'Streamlined operations',
            'Fast, intuitive user onboarding': 'Quick and easy setup process',
            'Multi-language support': 'Accessible in multiple languages',
            'Regular automatic feature updates': 'Continuous improvement and new features',
            'Cloud synchronization': 'Access your data anywhere',
            'Cross-platform compatibility': 'Works on all devices'
        };
        
        return descriptions[feature] || 'Advanced community living feature';
    }
    
    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Wait a bit more for DOM to be ready
        setTimeout(() => {
            // Navigation buttons - Fixed with explicit element selection and full coverage
            this.setupNavigationButtons();
            
            // Slide indicators
            this.setupSlideIndicators();
            
            // Control panel
            this.setupControlPanel();
            
            // Theme selector - Fixed
            this.setupThemeSelector();
            
            // Keyboard navigation
            this.setupKeyboardNavigation();
            
            // Touch/swipe events
            this.setupTouchEvents();
            
            // CTA button
            this.setupCTAButton();
            
            // Modal events
            this.setupModalEvents();
            
            // Window events
            this.setupWindowEvents();
            
            console.log('All event listeners configured successfully');
        }, 200);
    }
    
    setupNavigationButtons() {
        console.log('Setting up navigation buttons...');
        
        // Get fresh references to buttons
        const prevBtn = document.querySelector('#prevBtn');
        const nextBtn = document.querySelector('#nextBtn');
        
        console.log('Found buttons:', { prevBtn: !!prevBtn, nextBtn: !!nextBtn });
        
        if (prevBtn && nextBtn) {
            // Clear any existing event listeners by cloning elements
            const newPrevBtn = prevBtn.cloneNode(true);
            const newNextBtn = nextBtn.cloneNode(true);
            
            prevBtn.parentNode.replaceChild(newPrevBtn, prevBtn);
            nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);
            
            // Add event listeners with proper coverage
            newPrevBtn.addEventListener('click', (e) => {
                console.log('Previous button clicked');
                e.preventDefault();
                e.stopPropagation();
                this.createRippleEffect(newPrevBtn, e);
                this.prevSlide();
            }, true);
            
            newNextBtn.addEventListener('click', (e) => {
                console.log('Next button clicked');
                e.preventDefault();
                e.stopPropagation();
                this.createRippleEffect(newNextBtn, e);
                this.nextSlide();
            }, true);
            
            // Additional event listeners for full coverage
            [newPrevBtn, newNextBtn].forEach(btn => {
                // Mouse events
                btn.addEventListener('mousedown', (e) => {
                    console.log('Button mouse down:', btn.id);
                    e.preventDefault();
                });
                
                btn.addEventListener('mouseup', (e) => {
                    console.log('Button mouse up:', btn.id);
                    e.preventDefault();
                });
                
                // Touch events for mobile
                btn.addEventListener('touchstart', (e) => {
                    console.log('Button touch start:', btn.id);
                    e.preventDefault();
                });
                
                btn.addEventListener('touchend', (e) => {
                    console.log('Button touch end:', btn.id);
                    e.preventDefault();
                    if (btn.id === 'prevBtn') {
                        this.prevSlide();
                    } else {
                        this.nextSlide();
                    }
                });
                
                // Hover effects
                btn.addEventListener('mouseenter', () => {
                    btn.style.transform = 'scale(1.2)';
                    btn.style.background = 'var(--bg-glass-hover)';
                });
                
                btn.addEventListener('mouseleave', () => {
                    btn.style.transform = 'scale(1)';
                    btn.style.background = 'var(--bg-glass)';
                });
                
                // Ensure full button area is clickable
                btn.style.pointerEvents = 'all';
                btn.style.cursor = 'pointer';
                btn.style.userSelect = 'none';
            });
            
            console.log('Navigation buttons configured successfully');
        } else {
            console.error('Navigation buttons not found!');
        }
    }
    
    setupSlideIndicators() {
        const indicatorsContainer = document.getElementById('slide-indicators');
        if (indicatorsContainer) {
            // Use event delegation for indicators
            indicatorsContainer.addEventListener('click', (e) => {
                const indicator = e.target.closest('.slide-indicator');
                if (indicator) {
                    const slideNumber = parseInt(indicator.getAttribute('data-slide'));
                    if (slideNumber) {
                        console.log(`Indicator clicked: slide ${slideNumber}`);
                        this.createRippleEffect(indicator, e);
                        this.goToSlide(slideNumber);
                    }
                }
            });
            
            // Keyboard support for indicators
            indicatorsContainer.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    const indicator = e.target.closest('.slide-indicator');
                    if (indicator) {
                        e.preventDefault();
                        indicator.click();
                    }
                }
            });
            
            console.log('Slide indicators configured');
        }
    }
    
    setupControlPanel() {
        const playPauseBtn = document.getElementById('play-pause-btn');
        const fullscreenBtn = document.getElementById('fullscreen-btn');
        const shareBtn = document.getElementById('share-btn');
        
        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', () => {
                console.log('Play/pause clicked');
                this.toggleAutoAdvance();
            });
        }
        
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', () => {
                console.log('Fullscreen clicked');
                this.toggleFullscreen();
            });
        }
        
        if (shareBtn) {
            shareBtn.addEventListener('click', () => {
                console.log('Share clicked');
                this.openShareModal();
            });
        }
        
        console.log('Control panel configured');
    }
    
    setupThemeSelector() {
        console.log('Setting up theme selector...');
        
        const themeToggle = document.querySelector('#theme-toggle');
        const themeOptions = document.querySelector('#theme-options');
        
        console.log('Found theme elements:', { 
            themeToggle: !!themeToggle, 
            themeOptions: !!themeOptions 
        });
        
        if (themeToggle && themeOptions) {
            // Clear existing listeners
            const newThemeToggle = themeToggle.cloneNode(true);
            themeToggle.parentNode.replaceChild(newThemeToggle, themeToggle);
            
            // Add click listener to toggle theme options
            newThemeToggle.addEventListener('click', (e) => {
                console.log('Theme toggle clicked');
                e.preventDefault();
                e.stopPropagation();
                
                const isHidden = themeOptions.classList.contains('hidden');
                if (isHidden) {
                    themeOptions.classList.remove('hidden');
                    console.log('Theme options shown');
                } else {
                    themeOptions.classList.add('hidden');
                    console.log('Theme options hidden');
                }
            });
            
            // Add click listeners to theme options
            themeOptions.addEventListener('click', (e) => {
                e.stopPropagation();
                const themeOption = e.target.closest('.theme-option');
                if (themeOption) {
                    const themeId = themeOption.getAttribute('data-theme');
                    console.log(`Theme selected: ${themeId}`);
                    this.switchTheme(themeId);
                    themeOptions.classList.add('hidden');
                }
            });
            
            // Close theme options when clicking outside
            document.addEventListener('click', (e) => {
                if (!newThemeToggle.contains(e.target) && !themeOptions.contains(e.target)) {
                    themeOptions.classList.add('hidden');
                }
            });
            
            console.log('Theme selector configured successfully');
        } else {
            console.error('Theme selector elements not found!');
        }
    }
    
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.prevSlide();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case ' ':
                    e.preventDefault();
                    this.toggleAutoAdvance();
                    break;
                case 'f':
                case 'F':
                    e.preventDefault();
                    this.toggleFullscreen();
                    break;
                case 't':
                case 'T':
                    e.preventDefault();
                    this.showThemeSelector();
                    break;
                case '?':
                    e.preventDefault();
                    this.showKeyboardHelp();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(1);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides);
                    break;
            }
        });
        
        console.log('Keyboard navigation configured');
    }
    
    setupTouchEvents() {
        const slidesWrapper = document.querySelector('.slides-wrapper');
        if (!slidesWrapper) return;
        
        let startX = 0;
        let startY = 0;
        let startTime = 0;
        
        slidesWrapper.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            startTime = Date.now();
            this.pauseAutoAdvance();
        }, { passive: true });
        
        slidesWrapper.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            const endTime = Date.now();
            
            const deltaX = endX - startX;
            const deltaY = endY - startY;
            const deltaTime = endTime - startTime;
            
            // Check for swipe gesture
            if (Math.abs(deltaX) > Math.abs(deltaY) && 
                Math.abs(deltaX) > 50 && 
                deltaTime < 300) {
                
                if (deltaX > 0) {
                    this.prevSlide();
                } else {
                    this.nextSlide();
                }
                
                // Haptic feedback
                if (navigator.vibrate) {
                    navigator.vibrate(50);
                }
            }
            
            this.resumeAutoAdvance();
        }, { passive: true });
        
        console.log('Touch events configured');
    }
    
    setupCTAButton() {
        // Use event delegation to handle dynamically created CTA button
        document.addEventListener('click', (e) => {
            if (e.target.id === 'cta-final-button') {
                console.log('CTA button clicked');
                e.preventDefault();
                this.handleCTAClick(e);
            }
        });
        
        console.log('CTA button handler configured');
    }
    
    setupModalEvents() {
        const shareModal = document.getElementById('share-modal');
        const closeShareModal = document.getElementById('close-share-modal');
        
        if (closeShareModal) {
            closeShareModal.addEventListener('click', () => this.closeShareModal());
        }
        
        if (shareModal) {
            shareModal.addEventListener('click', (e) => {
                if (e.target === shareModal) {
                    this.closeShareModal();
                }
            });
        }
        
        // Share options
        const copyLink = document.getElementById('copy-link');
        const shareTwitter = document.getElementById('share-twitter');
        const shareLinkedIn = document.getElementById('share-linkedin');
        const shareEmail = document.getElementById('share-email');
        
        if (copyLink) copyLink.addEventListener('click', () => this.copyLink());
        if (shareTwitter) shareTwitter.addEventListener('click', () => this.shareToTwitter());
        if (shareLinkedIn) shareLinkedIn.addEventListener('click', () => this.shareToLinkedIn());
        if (shareEmail) shareEmail.addEventListener('click', () => this.shareToEmail());
        
        console.log('Modal events configured');
    }
    
    setupWindowEvents() {
        window.addEventListener('resize', () => this.handleResize());
        
        // Pause/resume on visibility change
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseAutoAdvance();
            } else {
                this.resumeAutoAdvance();
            }
        });
        
        // Handle fullscreen changes
        document.addEventListener('fullscreenchange', () => {
            this.updateFullscreenButton();
        });
        
        console.log('Window events configured');
    }
    
    // Navigation Methods
    nextSlide() {
        console.log(`Next slide called. Current: ${this.currentSlide}`);
        if (this.currentSlide < this.totalSlides) {
            this.goToSlide(this.currentSlide + 1);
        } else {
            this.goToSlide(1); // Loop to first slide
        }
    }
    
    prevSlide() {
        console.log(`Previous slide called. Current: ${this.currentSlide}`);
        if (this.currentSlide > 1) {
            this.goToSlide(this.currentSlide - 1);
        } else {
            this.goToSlide(this.totalSlides); // Loop to last slide
        }
    }
    
    goToSlide(slideNumber) {
        if (slideNumber === this.currentSlide || 
            slideNumber < 1 || 
            slideNumber > this.totalSlides) {
            return;
        }
        
        console.log(`Transitioning from slide ${this.currentSlide} to slide ${slideNumber}`);
        
        // Update slides
        const currentSlideEl = document.querySelector(`[data-slide="${this.currentSlide}"]`);
        const nextSlideEl = document.querySelector(`[data-slide="${slideNumber}"]`);
        
        if (currentSlideEl) {
            currentSlideEl.classList.remove('active');
            currentSlideEl.setAttribute('aria-hidden', 'true');
        }
        
        if (nextSlideEl) {
            nextSlideEl.classList.add('active');
            nextSlideEl.setAttribute('aria-hidden', 'false');
        }
        
        // Update indicators
        this.updateIndicators(slideNumber);
        
        // Update progress
        this.updateProgress(slideNumber);
        
        // Update slide counter
        this.updateSlideCounter(slideNumber);
        
        // Animate slide content
        this.animateSlideContent(slideNumber);
        
        // Update particles for theme
        this.updateParticles();
        
        this.currentSlide = slideNumber;
        
        // Reset auto-advance timer
        this.resetAutoAdvance();
        
        // Announce to screen readers
        this.announceSlideChange(slideNumber);
    }
    
    updateIndicators(slideNumber) {
        const indicators = document.querySelectorAll('.slide-indicator');
        indicators.forEach((indicator, index) => {
            if (index + 1 === slideNumber) {
                indicator.classList.add('active');
                indicator.setAttribute('aria-current', 'true');
            } else {
                indicator.classList.remove('active');
                indicator.removeAttribute('aria-current');
            }
        });
    }
    
    updateProgress(slideNumber) {
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
            const progress = (slideNumber / this.totalSlides) * 100;
            progressFill.style.width = `${progress}%`;
        }
    }
    
    updateSlideCounter(slideNumber) {
        const currentSlideSpan = document.querySelector('.current-slide');
        if (currentSlideSpan) {
            currentSlideSpan.textContent = slideNumber;
        }
    }
    
    animateSlideContent(slideNumber) {
        const slideEl = document.querySelector(`[data-slide="${slideNumber}"]`);
        if (!slideEl) return;
        
        // Animate stats counters on intro slide
        if (slideNumber === 1) {
            setTimeout(() => this.animateStatsCounters(), 500);
        }
        
        // Animate feature cards
        const featureCards = slideEl.querySelectorAll('.feature-card');
        featureCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 150);
        });
    }
    
    animateStatsCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const steps = 60;
            const increment = target / steps;
            let current = 0;
            let step = 0;
            
            const timer = setInterval(() => {
                step++;
                current = Math.min(current + increment, target);
                
                if (target >= 1000000) {
                    stat.textContent = (current / 1000000).toFixed(1) + 'M+';
                } else if (target >= 1000) {
                    stat.textContent = (current / 1000).toFixed(0) + 'K+';
                } else {
                    stat.textContent = Math.floor(current) + '+';
                }
                
                if (step >= steps || current >= target) {
                    clearInterval(timer);
                    
                    // Final values
                    if (target >= 1000000) {
                        stat.textContent = (target / 1000000).toFixed(0) + 'M+';
                    } else if (target >= 1000) {
                        stat.textContent = (target / 1000).toFixed(0) + 'K+';
                    } else {
                        stat.textContent = target + '+';
                    }
                }
            }, duration / steps);
        });
    }
    
    // Theme System
    switchTheme(themeId) {
        if (!this.themes[themeId]) {
            console.error(`Theme ${themeId} not found`);
            return;
        }
        
        console.log(`Switching to theme: ${themeId}`);
        
        this.currentTheme = themeId;
        document.body.setAttribute('data-theme', themeId);
        
        // Update theme option active state
        const themeOptions = document.querySelectorAll('.theme-option');
        themeOptions.forEach(option => {
            if (option.getAttribute('data-theme') === themeId) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });
        
        // Update particles
        this.updateParticles();
        
        // Save theme preference
        try {
            localStorage.setItem('community-living-theme', themeId);
        } catch (e) {
            console.log('Could not save theme preference');
        }
        
        console.log(`Successfully switched to theme: ${this.themes[themeId].name}`);
    }
    
    initThemeSystem() {
        // Load saved theme
        try {
            const savedTheme = localStorage.getItem('community-living-theme');
            if (savedTheme && this.themes[savedTheme]) {
                this.switchTheme(savedTheme);
            } else {
                this.switchTheme('dark-glass');
            }
        } catch (e) {
            this.switchTheme('dark-glass');
        }
        
        console.log('Theme system initialized');
    }
    
    showThemeSelector() {
        const themeOptions = document.getElementById('theme-options');
        if (themeOptions) {
            themeOptions.classList.toggle('hidden');
        }
    }
    
    // Auto-advance System
    startAutoAdvance() {
        this.resetAutoAdvance();
    }
    
    resetAutoAdvance() {
        if (this.autoAdvanceTimer) {
            clearInterval(this.autoAdvanceTimer);
        }
        
        if (!this.isPaused) {
            this.autoAdvanceTimer = setInterval(() => {
                this.nextSlide();
            }, this.autoAdvanceInterval);
        }
    }
    
    pauseAutoAdvance() {
        this.isPaused = true;
        if (this.autoAdvanceTimer) {
            clearInterval(this.autoAdvanceTimer);
        }
        this.updatePlayPauseButton();
    }
    
    resumeAutoAdvance() {
        this.isPaused = false;
        this.resetAutoAdvance();
        this.updatePlayPauseButton();
    }
    
    toggleAutoAdvance() {
        if (this.isPaused) {
            this.resumeAutoAdvance();
        } else {
            this.pauseAutoAdvance();
        }
    }
    
    updatePlayPauseButton() {
        const playPauseBtn = document.getElementById('play-pause-btn');
        if (playPauseBtn) {
            const icon = playPauseBtn.querySelector('i');
            if (icon) {
                icon.className = this.isPaused ? 'fas fa-play' : 'fas fa-pause';
            }
            playPauseBtn.title = this.isPaused ? 'Resume auto-advance' : 'Pause auto-advance';
        }
    }
    
    // Particle System
    initParticleSystem() {
        const particleContainer = document.getElementById('particle-container');
        if (!particleContainer) return;
        
        this.createParticles();
        this.animateParticles();
        
        console.log('Particle system initialized');
    }
    
    createParticles() {
        const particleContainer = document.getElementById('particle-container');
        if (!particleContainer) return;
        
        // Clear existing particles
        particleContainer.innerHTML = '';
        this.particles = [];
        
        const colors = this.themes[this.currentTheme].particles;
        
        for (let i = 0; i < this.maxParticles; i++) {
            const particle = document.createElement('div');
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = (8 + Math.random() * 4) + 's';
            particle.style.background = color;
            
            particleContainer.appendChild(particle);
            this.particles.push(particle);
        }
    }
    
    updateParticles() {
        if (!this.particles.length) return;
        
        const colors = this.themes[this.currentTheme].particles;
        
        this.particles.forEach((particle, index) => {
            const color = colors[index % colors.length];
            particle.style.background = color;
        });
    }
    
    animateParticles() {
        // Particles are animated via CSS animations
        // This method can be used for any additional JavaScript-based animations
    }
    
    // PWA Features
    initPWAFeatures() {
        this.setupInstallPrompt();
        this.registerServiceWorker();
        
        console.log('PWA features initialized');
    }
    
    setupInstallPrompt() {
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            this.deferredPrompt = e;
            
            if (!this.isInstallPromptShown) {
                setTimeout(() => this.showInstallPrompt(), 5000);
            }
        });
        
        const installBtn = document.getElementById('install-btn');
        const dismissInstall = document.getElementById('dismiss-install');
        
        if (installBtn) {
            installBtn.addEventListener('click', () => this.installPWA());
        }
        
        if (dismissInstall) {
            dismissInstall.addEventListener('click', () => this.dismissInstallPrompt());
        }
    }
    
    showInstallPrompt() {
        const installPrompt = document.getElementById('install-prompt');
        if (installPrompt && this.deferredPrompt) {
            installPrompt.classList.remove('hidden');
            this.isInstallPromptShown = true;
        }
    }
    
    async installPWA() {
        if (!this.deferredPrompt) return;
        
        this.deferredPrompt.prompt();
        const result = await this.deferredPrompt.userChoice;
        
        if (result.outcome === 'accepted') {
            console.log('PWA installation accepted');
            this.showToast('App installed successfully!', 'success');
        } else {
            console.log('PWA installation dismissed');
        }
        
        this.deferredPrompt = null;
        this.dismissInstallPrompt();
    }
    
    dismissInstallPrompt() {
        const installPrompt = document.getElementById('install-prompt');
        if (installPrompt) {
            installPrompt.classList.add('hidden');
        }
    }
    
    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('Service Worker registered successfully');
                })
                .catch(error => {
                    console.log('Service Worker registration failed');
                });
        }
    }
    
    // Utility Methods
    createRippleEffect(element, event) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            z-index: 1000;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.remove();
            }
        }, 600);
    }
    
    handleCTAClick(event) {
        console.log('CTA button clicked - Thank You message');
        
        this.createRippleEffect(event.target, event);
        this.showThankYouMessage();
        this.pauseAutoAdvance(); // Stop auto-advance after thank you
    }
    
    showThankYouMessage() {
        const message = document.createElement('div');
        message.innerHTML = `
            <div style="
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: var(--bg-glass);
                backdrop-filter: blur(20px);
                border: 1px solid var(--border-color);
                border-radius: var(--border-radius-lg);
                padding: 3rem;
                text-align: center;
                z-index: 10000;
                max-width: 400px;
                width: 90%;
                animation: thankYouPop 3s ease forwards;
                box-shadow: 0 25px 50px var(--shadow-color);
            ">
                <i class="fas fa-heart" style="font-size: 3rem; color: var(--accent-secondary); margin-bottom: 1rem; display: block;"></i>
                <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">Thank You!</h3>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Thank you for exploring the future of community living with us.</p>
                <p style="color: var(--text-muted); font-size: 0.9rem;">We'll be in touch soon!</p>
            </div>
        `;
        
        document.body.appendChild(message);
        
        // Add animation keyframes if not exist
        if (!document.getElementById('thank-you-styles')) {
            const style = document.createElement('style');
            style.id = 'thank-you-styles';
            style.textContent = `
                @keyframes thankYouPop {
                    0% {
                        opacity: 0;
                        transform: translate(-50%, -50%) scale(0.5);
                    }
                    20% {
                        opacity: 1;
                        transform: translate(-50%, -50%) scale(1.1);
                    }
                    30% {
                        transform: translate(-50%, -50%) scale(1);
                    }
                    90% {
                        opacity: 1;
                        transform: translate(-50%, -50%) scale(1);
                    }
                    100% {
                        opacity: 0;
                        transform: translate(-50%, -50%) scale(0.8);
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        setTimeout(() => {
            if (message.parentNode) {
                message.remove();
            }
        }, 3000);
    }
    
    // Modal Methods
    openShareModal() {
        const shareModal = document.getElementById('share-modal');
        if (shareModal) {
            shareModal.classList.remove('hidden');
        }
    }
    
    closeShareModal() {
        const shareModal = document.getElementById('share-modal');
        if (shareModal) {
            shareModal.classList.add('hidden');
        }
    }
    
    copyLink() {
        navigator.clipboard.writeText(window.location.href).then(() => {
            this.showToast('Link copied to clipboard!', 'success');
            this.closeShareModal();
        });
    }
    
    shareToTwitter() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent('Check out this amazing community living presentation!');
        window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
        this.closeShareModal();
    }
    
    shareToLinkedIn() {
        const url = encodeURIComponent(window.location.href);
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
        this.closeShareModal();
    }
    
    shareToEmail() {
        const subject = encodeURIComponent('Community Living Presentation');
        const body = encodeURIComponent(`Check out this presentation: ${window.location.href}`);
        window.location.href = `mailto:?subject=${subject}&body=${body}`;
        this.closeShareModal();
    }
    
    // Other Methods
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Fullscreen not supported');
            });
        } else {
            document.exitFullscreen();
        }
    }
    
    updateFullscreenButton() {
        const fullscreenBtn = document.getElementById('fullscreen-btn');
        if (fullscreenBtn) {
            const icon = fullscreenBtn.querySelector('i');
            if (icon) {
                icon.className = document.fullscreenElement ? 'fas fa-compress' : 'fas fa-expand';
            }
        }
    }
    
    showKeyboardHelp() {
        const keyboardHelp = document.getElementById('keyboard-help');
        if (keyboardHelp) {
            keyboardHelp.classList.remove('hidden');
        }
    }
    
    handleResize() {
        // Update particle container and other responsive elements
        if (this.particles.length > 0) {
            this.updateParticles();
        }
    }
    
    setupAccessibility() {
        // Add ARIA landmarks
        const main = document.getElementById('main-content');
        if (main) {
            main.setAttribute('role', 'main');
            main.setAttribute('aria-label', 'Community Living Presentation');
        }
        
        // Add live region for slide announcements
        const liveRegion = document.createElement('div');
        liveRegion.id = 'slide-announcer';
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.style.cssText = 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;';
        document.body.appendChild(liveRegion);
        
        console.log('Accessibility features configured');
    }
    
    announceSlideChange(slideNumber) {
        const announcer = document.getElementById('slide-announcer');
        if (announcer) {
            const slideData = this.slideData[slideNumber - 1];
            announcer.textContent = `Slide ${slideNumber}: ${slideData.title}`;
        }
    }
    
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.innerHTML = `
            <div style="
                position: fixed;
                top: 2rem;
                right: 2rem;
                background: var(--bg-glass);
                backdrop-filter: blur(20px);
                border: 1px solid var(--border-color);
                border-radius: var(--border-radius);
                padding: 1rem 1.5rem;
                color: var(--text-primary);
                z-index: 10000;
                animation: toastSlideIn 0.3s ease;
                box-shadow: 0 10px 25px var(--shadow-color);
            ">
                ${message}
            </div>
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 3000);
    }
    
    showError(message) {
        console.error(message);
        this.showToast(message, 'error');
    }
    
    startPresentation() {
        // Initialize first slide
        this.goToSlide(1);
        
        // Setup hover pause/resume
        const slidesWrapper = document.querySelector('.slides-wrapper');
        if (slidesWrapper) {
            slidesWrapper.addEventListener('mouseenter', () => this.pauseAutoAdvance());
            slidesWrapper.addEventListener('mouseleave', () => this.resumeAutoAdvance());
        }
        
        console.log('Presentation started successfully');
    }
}

// Additional CSS animations via JavaScript
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes toastSlideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(additionalStyles);

// Initialize the PWA when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('DOM loaded, initializing PWA...');
        window.communityLivingPWA = new CommunityLivingPWA();
    });
} else {
    console.log('DOM already loaded, initializing PWA...');
    window.communityLivingPWA = new CommunityLivingPWA();
}