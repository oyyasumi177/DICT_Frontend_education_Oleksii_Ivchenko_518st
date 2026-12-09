console.log("Сайт кафедри завантажено успішно!");

$(function () {
    $(".menu-toggle").on("click", function () {
        $(".main-menu").toggleClass("show");
    });

    $(".lang-wrapper a").on("click", function (event) {
        event.preventDefault();
        $(".lang-wrapper a").removeClass("is-active");
        $(this).addClass("is-active");
    });

    function initSlider(selector, controls) {
        $(selector).not(".slick-initialized").slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: true,
            speed: 500,
            dots: true,
            arrows: true,
            autoplay: true,
            autoplaySpeed: 3000,
            centerMode: true,
            centerPadding: "0",
            variableWidth: false,
            fade: false,
            cssEase: "ease-in-out",
            prevArrow: $(controls + " button:first-child"),
            nextArrow: $(controls + " button:last-child"),
            responsive: [
                { breakpoint: 1200, settings: { slidesToShow: 3 } },
                { breakpoint: 992, settings: { slidesToShow: 2 } },
                { breakpoint: 576, settings: { slidesToShow: 1 } }
            ]
        });
    }

    initSlider("#news .news-cards", "#news .carousel-controls");
    initSlider("#feedbacks .carousel", "#feedbacks .carousel-controls");
});