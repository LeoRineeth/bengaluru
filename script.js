$(document).ready(function() {
    // Smooth scrolling for navigation links
    $('a.nav-link[href*="#"]:not([href="#"])').on('click', function(e) {
        if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
            var target = $(this.hash);
            target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
            if (target.length) {
                e.preventDefault();
                $('html, body').animate({
                    scrollTop: target.offset().top - 56
                }, 1000, "easeInOutExpo"); // Offset by navbar height
                return false;
            }
        }
    });

    // Collapse responsive navbar when a nav link is clicked
    $('.navbar-collapse a').on('click', function() {
        if ($('.navbar-toggler').is(':visible')) {
            $('.navbar-collapse').collapse('hide');
        }
    });
});