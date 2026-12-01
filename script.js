document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile Navigation Menu Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      navMenu.classList.toggle("open");
      const isOpen = navMenu.classList.contains("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Patient Testimonials Slider (Home Page)
  const testimonials = [
    {
      tag: "[TO REPLACE: Condition / Program Tag 1]",
      quote:
        '"[TO REPLACE: Patient testimonial quote 1 describing their experience with Sitara Parveen\'s online consultation and personalized diet plan.]"',
      author: "— [TO REPLACE: Patient Name 1, City]",
    },
    {
      tag: "[TO REPLACE: Condition / Program Tag 2]",
      quote:
        '"[TO REPLACE: Patient testimonial quote 2 describing improvements in hormonal health, energy levels, or weight management.]"',
      author: "— [TO REPLACE: Patient Name 2, City]",
    },
    {
      tag: "[TO REPLACE: Condition / Program Tag 3]",
      quote:
        '"[TO REPLACE: Patient testimonial quote 3 highlighting Sitara\'s supportive follow-ups and practical home-cooked meal charts.]"',
      author: "— [TO REPLACE: Patient Name 3, City]",
    },
  ];

  const testimonialTag = document.getElementById("testimonial-tag");
  const testimonialQuote = document.getElementById("testimonial-quote");
  const testimonialAuthor = document.getElementById("testimonial-author");
  const testimonialCounter = document.getElementById("testimonial-counter");
  const prevBtn = document.getElementById("prev-testimonial");
  const nextBtn = document.getElementById("next-testimonial");

  let currentSlide = 0;

  function renderTestimonial(index) {
    if (
      !testimonialTag ||
      !testimonialQuote ||
      !testimonialAuthor ||
      !testimonialCounter
    ) {
      return;
    }
    const item = testimonials[index];
    testimonialTag.textContent = item.tag;
    testimonialQuote.textContent = item.quote;
    testimonialAuthor.textContent = item.author;
    testimonialCounter.textContent = index + 1 + " / " + testimonials.length;
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", function () {
      currentSlide =
        (currentSlide - 1 + testimonials.length) % testimonials.length;
      renderTestimonial(currentSlide);
    });

    nextBtn.addEventListener("click", function () {
      currentSlide = (currentSlide + 1) % testimonials.length;
      renderTestimonial(currentSlide);
    });

    // Automatically advance testimonial every 7 seconds
    setInterval(function () {
      currentSlide = (currentSlide + 1) % testimonials.length;
      renderTestimonial(currentSlide);
    }, 7000);
  }

  // 3. Health Conditions Category Filter (Plans & Conditions Page)
  const filterBar = document.getElementById("filter-bar");
  const conditionCards = document.querySelectorAll(".condition-card");

  if (filterBar && conditionCards.length > 0) {
    filterBar.addEventListener("click", function (e) {
      if (!e.target.classList.contains("filter-btn")) {
        return;
      }

      // Update active button styling
      const allButtons = filterBar.querySelectorAll(".filter-btn");
      for (let i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("active");
      }
      e.target.classList.add("active");

      // Show or hide condition cards based on selected category
      const selectedCategory = e.target.getAttribute("data-filter");
      for (let i = 0; i < conditionCards.length; i++) {
        const cardCategory = conditionCards[i].getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          conditionCards[i].classList.remove("hidden");
        } else {
          conditionCards[i].classList.add("hidden");
        }
      }
    });
  }
});
