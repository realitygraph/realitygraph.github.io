$(document).ready(function() {
  // Toggle the mobile navigation menu.
  $(".navbar-burger").click(function() {
    $(".navbar-burger").toggleClass("is-active");
    $(".navbar-menu").toggleClass("is-active");
  });

  // Close the mobile menu after a navigation link is clicked.
  $(".navbar-item").click(function() {
    $(".navbar-burger").removeClass("is-active");
    $(".navbar-menu").removeClass("is-active");
  });
});
