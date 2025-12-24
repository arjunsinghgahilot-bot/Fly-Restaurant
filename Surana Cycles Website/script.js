<script>
    const track = document.getElementById("carouselTrack");
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");
    const dotsContainer = document.getElementById("carouselDots");

    let currentIndex = 0;

    // Create dots
    slides.forEach((_, i) => {
        const dot = document.createElement("span");
        dot.classList.add("dot");
        if (i === 0) dot.classList.add("active");
        dot.dataset.index = i;
        dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        dots.forEach(dot => dot.classList.remove("active"));
        dots[currentIndex].classList.add("active");
    }

    nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    });

    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            currentIndex = parseInt(dot.dataset.index);
            updateCarousel();
        });
    });

    // Auto slide
    setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }, 3000);
</script>
window.addEventListener("scroll", () => {
    const header = document.querySelector(".main-header");
    if (window.scrollY > 20) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

/* ===== ABOUT PAGE ANIMATIONS ===== */
const revealElements = document.querySelectorAll(
  ".story-section, .value-card, .team-member"
);

const revealOnScroll = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(40px)";
  el.style.transition = "0.8s ease";
  revealOnScroll.observe(el);
});

/* ===== ACCESSORIES FILTER UI ===== */

// Price range display
const priceRange = document.getElementById("acc-price-range");
const priceOutput = document.getElementById("current-acc-price");

if (priceRange && priceOutput) {
    priceOutput.textContent = priceRange.value;

    priceRange.addEventListener("input", () => {
        priceOutput.textContent = priceRange.value;
    });
}

/* Scroll reveal animation */
const accItems = document.querySelectorAll(
    ".product-card, .sidebar"
);

const accObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = "translateY(0)";
            }
        });
    },
    { threshold: 0.15 }
);

accItems.forEach(item => {
    item.style.opacity = 0;
    item.style.transform = "translateY(40px)";
    item.style.transition = "0.8s ease";
    accObserver.observe(item);
});

const posts = document.querySelectorAll('.post-card');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

posts.forEach(post => {
  post.style.opacity = 0;
  post.style.transform = 'translateY(40px)';
  observer.observe(post);
});

const brandCards = document.querySelectorAll('.brand-card');

const brandObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

brandCards.forEach(card => {
  card.classList.add('hidden');
  brandObserver.observe(card);
});

const contactItems = document.querySelectorAll(
  '.contact-form-section, .contact-info'
);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

contactItems.forEach(item => {
  item.classList.add('hidden');
  observer.observe(item);
});

const events = document.querySelectorAll('.event-card');

const eventObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

events.forEach(event => {
  event.classList.add('hidden');
  eventObserver.observe(event);
});

const tabs = document.querySelectorAll('.account-tab');
const panels = document.querySelectorAll('.tab-panel');

tabs.forEach(tab => {
  tab.addEventListener('click', e => {
    e.preventDefault();

    tabs.forEach(t => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));

    tab.classList.add('active');
    const target = document.querySelector(tab.getAttribute('href'));
    if (target) target.classList.add('active');
  });
});

