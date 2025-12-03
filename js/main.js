$(document).ready(function() {
    // Mobile Menu Toggle
    $('#mobile-menu-btn').click(function() {
        $('#mobile-menu').slideToggle(300);
        $(this).find('i').toggleClass('fa-bars fa-times');
    });
    
    // Close mobile menu when clicking a link
    $('#mobile-menu a').click(function() {
        $('#mobile-menu').slideUp(300);
        $('#mobile-menu-btn').find('i').removeClass('fa-times').addClass('fa-bars');
    });
    
    // Smooth scroll for navigation links
    $('a[href^="#"]').click(function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });
    
    // Fade in animations on scroll
    function checkFadeIn() {
        $('.fade-in').each(function() {
            const elementTop = $(this).offset().top;
            const elementBottom = elementTop + $(this).outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();
            
            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('visible');
            }
        });
    }
    
    $(window).scroll(checkFadeIn);
    checkFadeIn(); // Initial check
    
    // Counter animation
    function animateCounters() {
        $('.counter').each(function() {
            const $this = $(this);
            const countTo = parseInt($this.attr('data-target'));
            
            $({ countNum: 0 }).animate({
                countNum: countTo
            }, {
                duration: 2000,
                easing: 'swing',
                step: function() {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function() {
                    $this.text(this.countNum);
                }
            });
        });
    }
    
    // Trigger counter animation when section is visible
    let counterAnimated = false;
    $(window).scroll(function() {
        const statisticsSection = $('.counter').first().closest('section');
        if (statisticsSection.length) {
            const elementTop = statisticsSection.offset().top;
            const viewportBottom = $(window).scrollTop() + $(window).height();
            
            if (!counterAnimated && viewportBottom > elementTop) {
                animateCounters();
                counterAnimated = true;
            }
        }
    });
    
    // Back to top button
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#back-to-top').fadeIn();
        } else {
            $('#back-to-top').fadeOut();
        }
    });
    
    $('#back-to-top').click(function() {
        $('html, body').animate({ scrollTop: 0 }, 800);
    });
    
    // Contact form submission
    $('#contact-form').submit(function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: $('#name').val(),
            email: $('#email').val(),
            phone: $('#phone').val(),
            subject: $('#subject').val(),
            message: $('#message').val()
        };
        
        // Show success message (in real application, send data to server)
        alert('感謝您的訊息！我們會盡快與您聯繫。');
        
        // Reset form
        this.reset();
    });
    
    // Navbar background on scroll
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('nav').addClass('shadow-xl');
        } else {
            $('nav').removeClass('shadow-xl');
        }
    });
});
