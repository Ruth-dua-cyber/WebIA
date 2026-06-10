/* ==========================================
   DOCUMENT READY
   ========================================== */

$(document).ready(function() {
    initializeMobileMenu();
    initializeSearch();
    initializeVisitorCounter();
    initializeFormValidation();
    initializeCaptcha();
    initializeNavigation();
    initializeNewsletterForm();
});

/* ==========================================
   MOBILE MENU (HAMBURGER)
   ========================================== */

function initializeMobileMenu() {
    const hamburger = $('.hamburger');
    const navMenu = $('.nav-menu');

    hamburger.on('click', function() {
        navMenu.toggleClass('active');
        hamburger.toggleClass('active');
    });

    // Close menu when a link is clicked
    $('.nav-menu li a').on('click', function() {
        navMenu.removeClass('active');
        hamburger.removeClass('active');
    });

    // Close menu when clicking outside
    $(document).on('click', function(event) {
        if (!$(event.target).closest('.nav-container').length && navMenu.hasClass('active')) {
            navMenu.removeClass('active');
            hamburger.removeClass('active');
        }
    });
}

/* ==========================================
   SEARCH FUNCTIONALITY
   ========================================== */

function initializeSearch() {
    const searchInput = $('#searchInput');
    const searchBtn = $('.search-btn');

    function performSearch() {
        const query = searchInput.val().toLowerCase().trim();
        
        if (query === '') {
            alert('Please enter a search term');
            return;
        }

        // Simulate search across all content
        const searchablePages = {
            'football': 'sports.html',
            'rugby': 'sports.html',
            'taekwondo': 'sports.html',
            'wrestling': 'sports.html',
            'judo': 'sports.html',
            'volleyball': 'sports.html',
            'ballet': 'sports.html',
            'table tennis': 'sports.html',
            'gymnastics': 'sports.html',
            'handball': 'sports.html',
            'events': 'events.html',
            'blog': 'blog.html',
            'register': 'register.html',
            'booking': 'book-online.html',
            'about': 'about.html'
        };

        // Check if query matches any page
        for (const [key, page] of Object.entries(searchablePages)) {
            if (key.includes(query) || query.includes(key)) {
                window.location.href = page;
                return;
            }
        }

        alert('No results found for: ' + query + '\nTry searching for sports, events, or pages.');
    }

    searchBtn.on('click', performSearch);
    searchInput.on('keypress', function(e) {
        if (e.which === 13) {
            performSearch();
        }
    });
}

/* ==========================================
   VISITOR COUNTER
   ========================================== */

function initializeVisitorCounter() {
    let visitCount = localStorage.getItem('visitCount');
    
    if (visitCount === null) {
        visitCount = 1;
    } else {
        visitCount = parseInt(visitCount) + 1;
    }
    
    localStorage.setItem('visitCount', visitCount);
    $('#visitCount').text(visitCount.toLocaleString());
}

/* ==========================================
   NAVIGATION ACTIVE STATE
   ========================================== */

function initializeNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    $('.nav-link').each(function() {
        const href = $(this).attr('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            $(this).addClass('active');
        } else {
            $(this).removeClass('active');
        }
    });
}

/* ==========================================
   FORM VALIDATION & CAPTCHA
   ========================================== */

function initializeFormValidation() {
    // Registration Form
    $('#registrationForm').on('submit', function(e) {
        e.preventDefault();
        
        if (validateRegistrationForm()) {
            showRegistrationSuccess();
            this.reset();
        }
    });

    // Booking Form
    $('#bookingForm').on('submit', function(e) {
        e.preventDefault();
        
        if (validateBookingForm()) {
            showBookingSuccess();
            this.reset();
        }
    });

    // Newsletter Form
    $('#newsletterForm').on('submit', function(e) {
        e.preventDefault();
        
        const email = $(this).find('input[type="email"]').val();
        if (validateEmail(email)) {
            alert('Thank you for subscribing! Check your email for confirmation.');
            $(this).find('input[type="email"]').val('');
        }
    });
}

function validateRegistrationForm() {
    let isValid = true;

    // Full Name
    const fullName = $('#fullName').val().trim();
    if (fullName === '' || fullName.length < 3) {
        showError('nameError', 'Full name must be at least 3 characters');
        isValid = false;
    } else {
        hideError('nameError');
    }

    // Email
    const email = $('#email').val().trim();
    if (!validateEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    } else {
        hideError('emailError');
    }

    // Phone
    const phone = $('#phone').val().trim();
    if (phone === '' || phone.length < 10) {
        showError('phoneError', 'Please enter a valid phone number');
        isValid = false;
    } else {
        hideError('phoneError');
    }

    // Date of Birth
    const dob = $('#dob').val();
    if (dob === '') {
        showError('dobError', 'Please select your date of birth');
        isValid = false;
    } else {
        hideError('dobError');
    }

    // Gender
    const gender = $('#gender').val();
    if (gender === '') {
        showError('genderError', 'Please select your gender');
        isValid = false;
    } else {
        hideError('genderError');
    }

    // Address
    const address = $('#address').val().trim();
    if (address === '' || address.length < 5) {
        showError('addressError', 'Please enter a valid address');
        isValid = false;
    } else {
        hideError('addressError');
    }

    // Experience
    const experience = $('#experience').val();
    if (experience === '') {
        showError('experienceError', 'Please select your experience level');
        isValid = false;
    } else {
        hideError('experienceError');
    }

    // Sports Selection
    const sportsSelected = $('input[name="sports"]:checked').length;
    if (sportsSelected === 0) {
        showError('sportsError', 'Please select at least one sport');
        isValid = false;
    } else {
        hideError('sportsError');
    }

    // CAPTCHA
    const captchaInput = $('#captchaInput').val().toUpperCase();
    const captchaCode = $('#captchaCode').text();
    if (captchaInput !== captchaCode) {
        showError('captchaError', 'Incorrect CAPTCHA code');
        isValid = false;
    } else {
        hideError('captchaError');
    }

    // Terms
    if (!$('#terms').is(':checked')) {
        showError('termsError', 'You must agree to the terms');
        isValid = false;
    } else {
        hideError('termsError');
    }

    return isValid;
}

function validateBookingForm() {
    let isValid = true;

    // Full Name
    const bookName = $('#bookName').val().trim();
    if (bookName === '' || bookName.length < 3) {
        showError('bookNameError', 'Please enter your full name');
        isValid = false;
    } else {
        hideError('bookNameError');
    }

    // Email
    const bookEmail = $('#bookEmail').val().trim();
    if (!validateEmail(bookEmail)) {
        showError('bookEmailError', 'Please enter a valid email');
        isValid = false;
    } else {
        hideError('bookEmailError');
    }

    // Phone
    const bookPhone = $('#bookPhone').val().trim();
    if (bookPhone === '' || bookPhone.length < 10) {
        showError('bookPhoneError', 'Please enter a valid phone number');
        isValid = false;
    } else {
        hideError('bookPhoneError');
    }

    // Age
    const bookAge = $('#bookAge').val();
    if (bookAge === '' || bookAge < 8 || bookAge > 120) {
        showError('bookAgeError', 'Age must be between 8 and 120');
        isValid = false;
    } else {
        hideError('bookAgeError');
    }

    // Sport
    const bookSport = $('#bookSport').val();
    if (bookSport === '') {
        showError('bookSportError', 'Please select a sport');
        isValid = false;
    } else {
        hideError('bookSportError');
    }

    // Level
    const bookLevel = $('#bookLevel').val();
    if (bookLevel === '') {
        showError('bookLevelError', 'Please select your experience level');
        isValid = false;
    } else {
        hideError('bookLevelError');
    }

    // Date
    const bookDate = $('#bookDate').val();
    if (bookDate === '') {
        showError('bookDateError', 'Please select a preferred date');
        isValid = false;
    } else {
        hideError('bookDateError');
    }

    // Time
    const bookTime = $('#bookTime').val();
    if (bookTime === '') {
        showError('bookTimeError', 'Please select a preferred time');
        isValid = false;
    } else {
        hideError('bookTimeError');
    }

    // Sessions
    const bookSessions = $('#bookSessions').val();
    if (bookSessions === '') {
        showError('bookSessionsError', 'Please select number of sessions');
        isValid = false;
    } else {
        hideError('bookSessionsError');
    }

    // CAPTCHA
    const captchaInputBook = $('#captchaInputBook').val().toUpperCase();
    const captchaCodeBook = $('#captchaCodeBook').text();
    if (captchaInputBook !== captchaCodeBook) {
        showError('captchaErrorBook', 'Incorrect CAPTCHA code');
        isValid = false;
    } else {
        hideError('captchaErrorBook');
    }

    // Terms
    if (!$('#bookTerms').is(':checked')) {
        showError('bookTermsError', 'You must agree to the booking terms');
        isValid = false;
    } else {
        hideError('bookTermsError');
    }

    return isValid;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(elementId, message) {
    const errorElement = $('#' + elementId);
    errorElement.text(message);
    errorElement.show();
}

function hideError(elementId) {
    const errorElement = $('#' + elementId);
    errorElement.text('');
    errorElement.hide();
}

function showRegistrationSuccess() {
    $('#registrationForm').hide();
    $('#successMessage').show();
    $('html, body').animate({scrollTop: 0}, 500);
}

function showBookingSuccess() {
    $('#bookingForm').hide();
    $('#bookingSuccessMessage').show();
    $('html, body').animate({scrollTop: 0}, 500);
}

/* ==========================================
   CAPTCHA FUNCTIONALITY
   ========================================== */

function initializeCaptcha() {
    generateCaptcha();
    
    $('#refreshCaptcha').on('click', generateCaptcha);
    $('#refreshCaptchaBook').on('click', generateCaptchaBook);
}

function generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    $('#captchaCode').text(captcha);
    $('#captchaInput').val('');
}

function generateCaptchaBook() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    $('#captchaCodeBook').text(captcha);
    $('#captchaInputBook').val('');
}

/* ==========================================
   NEWSLETTER FORM
   ========================================== */

function initializeNewsletterForm() {
    // Already handled in form validation
}

/* ==========================================
   SMOOTH SCROLLING
   ========================================== */

$('a[href^="#"]').on('click', function(e) {
    e.preventDefault();
    const target = $(this.getAttribute('href'));
    if (target.length) {
        $('html, body').stop().animate({
            scrollTop: target.offset().top - 100
        }, 1000);
    }
});

/* ==========================================
   PAGE LOAD ANIMATIONS
   ========================================== */

$(window).on('load', function() {
    // Add animation class to elements
    $('.sport-card, .activity-card, .event-card, .blog-post').each(function(index) {
        $(this).css('animation', 'slideUp 0.6s ease ' + (index * 0.1) + 's both');
    });
});

/* ==========================================
   RESPONSIVE ADJUSTMENTS
   ========================================== */

function handleResize() {
    if ($(window).width() > 768) {
        $('.nav-menu').removeClass('active');
        $('.hamburger').removeClass('active');
    }
}

$(window).on('resize', handleResize);

/* ==========================================
   KEYBOARD NAVIGATION SUPPORT
   ========================================== */

$(document).on('keydown', function(e) {
    // Close menu on ESC
    if (e.key === 'Escape') {
        $('.nav-menu').removeClass('active');
        $('.hamburger').removeClass('active');
    }
});

/* ==========================================
   FORM FIELD ENHANCEMENTS
   ========================================== */

$('input, select, textarea').on('focus', function() {
    $(this).parent().addClass('focused');
}).on('blur', function() {
    if ($(this).val() === '') {
        $(this).parent().removeClass('focused');
    }
});

/* ==========================================
   ACCESSIBILITY ENHANCEMENTS
   ========================================== */

// Add skip to main content link
const skipLink = $('<a href="#main" class="skip-link">Skip to main content</a>');
$('body').prepend(skipLink);

// Prevent form submission on Enter key for non-submit inputs
$('input[type="text"], input[type="email"], input[type="tel"]').on('keypress', function(e) {
    if (e.key === 'Enter' && !$(this).closest('form').find('button[type="submit"]').is(':focus')) {
        e.preventDefault();
    }
});

/* ==========================================
   LOCAL STORAGE ENHANCEMENTS
   ========================================== */

// Store user preferences
$(document).on('change', 'input[type="checkbox"]', function() {
    const preference = $(this).attr('id');
    const value = $(this).is(':checked');
    localStorage.setItem('pref_' + preference, value);
});

// Load preferences
$('input[type="checkbox"]').each(function() {
    const preference = $(this).attr('id');
    const savedValue = localStorage.getItem('pref_' + preference);
    if (savedValue !== null) {
        $(this).prop('checked', savedValue === 'true');
    }
});

/* ==========================================
   CONSOLE MESSAGE
   ========================================== */

console.log('%cSRC Sports Academy Platform', 'color: #1a73e8; font-size: 20px; font-weight: bold;');
console.log('%cWelcome! This website is built with modern web standards.', 'color: #34a853; font-size: 14px;');
console.log('%cFor support, visit: info@srcsportsacademy.com', 'color: #5f6368; font-size: 12px;');
