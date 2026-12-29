// to get current year
function getYear() {
    var currentDate = new Date();
    var currentYear = currentDate.getFullYear();
    document.querySelector("#displayYear").innerHTML = currentYear;
}

getYear();


// isotope js
$(window).on('load', function () {
    $('.filters_menu li').click(function () {
        $('.filters_menu li').removeClass('active');
        $(this).addClass('active');

        var data = $(this).attr('data-filter');
        $grid.isotope({
            filter: data
        })
    });

    var $grid = $(".grid").isotope({
        itemSelector: ".all",
        percentPosition: false,
        masonry: {
            columnWidth: ".all"
        }
    })
});

// nice select
$(document).ready(function() {
    $('select').niceSelect();
  });

/** google_map js **/
function myMap() {
    var mapProp = {
        center: new google.maps.LatLng(40.712775, -74.005973),
        zoom: 18,
    };
    var map = new google.maps.Map(document.getElementById("googleMap"), mapProp);
}

// client section owl carousel
$(".client_owl-carousel").owlCarousel({
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    navText: [],
    autoplay: true,
    autoplayHoverPause: true,
    navText: [
        '<i class="fa fa-angle-left" aria-hidden="true"></i>',
        '<i class="fa fa-angle-right" aria-hidden="true"></i>'
    ],
    responsive: {
        0: {
            items: 1
        },
        768: {
            items: 2
        },
        1000: {
            items: 2
        }
    }
    });
    
// BOOKING FORM POPUP

const bookingForm = document.getElementById("bookingForm");
const bookingModal = document.getElementById("bookingModal");
const closeBookingPopup = document.getElementById("closeBookingPopup");

// Prevent selecting past dates
const bookingDate = document.getElementById("bookingDate");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;


// When customer clicks Book Now
bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get customer information
    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const persons = document.getElementById("numberOfPersons").value;
    const date = document.getElementById("bookingDate").value;

    // Display booking information
    document.getElementById("confirmName").textContent = name;
    document.getElementById("confirmPhone").textContent = phone;
    document.getElementById("confirmEmail").textContent = email;
    document.getElementById("confirmPersons").textContent = persons;
    document.getElementById("confirmDate").textContent =
        new Date(date + "T00:00:00").toLocaleDateString("en-MY", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    // Show popup
    bookingModal.classList.add("show");
    bookingModal.setAttribute("aria-hidden", "false");

    closeBookingPopup.focus();

});


// Close popup
function closePopup() {

    bookingModal.classList.remove("show");
    bookingModal.setAttribute("aria-hidden", "true");

    bookingForm.reset();

    bookingDate.min = localToday;

}

// Done button
closeBookingPopup.addEventListener("click", closePopup);


// Close when clicking outside popup
bookingModal.addEventListener("click", function(event) {

    if (event.target === bookingModal) {
        closePopup();
    }

});


// Close using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && bookingModal.classList.contains("show")) {
        closePopup();
    }

});
// FOOTER LIVE DATE AND TIME

function updateFooterClock() {

    const now = new Date();

    const date = now.toLocaleDateString("en-MY", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kuching"
    });

    const time = now.toLocaleTimeString("en-MY", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Asia/Kuching"
    });

    document.getElementById("footer-date").textContent = date;
    document.getElementById("footer-time").textContent = time;

}

updateFooterClock();

setInterval(updateFooterClock, 1000);