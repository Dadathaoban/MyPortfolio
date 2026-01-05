document.addEventListener("DOMContentLoaded", () => {
  let currentIndex = 0;
  const testimonials = document.querySelectorAll(".testimonial");
  const dots = document.querySelectorAll(".dot");

  function showTestimonial(index) {
    testimonials.forEach((t, i) => {
      t.classList.remove("active");
      dots[i].classList.remove("active");
      if (i === index) {
        t.classList.add("active");
        dots[i].classList.add("active");
      }
    });
  }

  function nextTestimonial() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
  }

  // Auto switch every 4 seconds
  setInterval(nextTestimonial, 4000);

  // Dot click event
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      currentIndex = i;
      showTestimonial(currentIndex);
    });
  });

  // Show first one initially
  showTestimonial(currentIndex);
});
