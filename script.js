(function () {
  // Enhanced YouTube-like experience with animations and interactions
  const sidebar = document.querySelector(".sidebar");
  const hamburger = document.querySelector(".hamburger");
  const videos = document.getElementById("videos");
  const form = document.querySelector(".search");
  const chips = document.querySelectorAll(".chip");

  // Add loading animation
  document.body.style.opacity = "0";
  window.addEventListener("load", () => {
    document.body.style.transition = "opacity 0.6s ease-in-out";
    document.body.style.opacity = "1";
  });

  // Enhanced sidebar toggle with animations and overlay
  if (hamburger && sidebar) {
    // Create overlay for mobile
    const overlay = document.createElement("div");
    overlay.className = "sidebar-overlay";
    document.body.appendChild(overlay);

    // Toggle sidebar function
    function toggleSidebar() {
      const isOpen = sidebar.classList.contains("open");

      if (isOpen) {
        sidebar.classList.remove("open");
        sidebar.classList.add("closed");
        overlay.classList.remove("active");
        document.body.style.overflow = "";
      } else {
        sidebar.classList.remove("closed");
        sidebar.classList.add("open");
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";
      }

      // Add ripple effect
      createRippleEffect(hamburger);
    }

    // Hamburger click handler
    hamburger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleSidebar();
    });

    // Overlay click handler
    overlay.addEventListener("click", () => {
      toggleSidebar();
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener("click", (e) => {
      if (window.matchMedia("(max-width: 2050px)").matches) {
        if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
          if (sidebar.classList.contains("open")) {
            toggleSidebar();
          }
        }
      }
    });

    // Handle window resize
    window.addEventListener("resize", () => {
      if (!window.matchMedia("(max-width: 2050px)").matches) {
        sidebar.classList.remove("open", "closed");
        overlay.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  }

  // Enhanced search with animations
  if (form) {
    const searchInput = form.querySelector("input");
    searchInput.addEventListener("focus", () => {
      form.style.transform = "scale(1.02)";
      form.style.boxShadow = "0 8px 32px rgba(102, 126, 234, 0.3)";
    });
    searchInput.addEventListener("blur", () => {
      form.style.transform = "scale(1)";
      form.style.boxShadow = "none";
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      // Add search animation
      createSearchAnimation();
    });
  }

  // Enhanced chip interactions
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      createRippleEffect(chip);
    });
  });

  // Enhanced video cards with staggered animations
  if (videos) {
    const placeholders = [
      {
        thumb:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1280&auto=format&fit=crop",
        title: "Best Headphones Review (Placeholder)",
        channel: "Audio Lab",
        meta: "823K views • 3 days ago",
      },
      {
        thumb:
          "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1280&auto=format&fit=crop",
        title: "Intro to JavaScript in 15 Minutes (Placeholder)",
        channel: "Code Quick",
        meta: "1.8M views • 1 month ago",
      },
      {
        thumb:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1280&auto=format&fit=crop",
        title: "Building a Custom PC (Placeholder)",
        channel: "Hardware King",
        meta: "502K views • 2 weeks ago",
      },
      {
        thumb:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1280&auto=format&fit=crop",
        title: "Modern Web Dev Workflow (Placeholder)",
        channel: "Dev Daily",
        meta: "312K views • 5 days ago",
      },
      {
        thumb:
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1280&auto=format&fit=crop",
        title: "Top Travel Destinations 2025 (Placeholder)",
        channel: "Wander World",
        meta: "2.1M views • 3 weeks ago",
      },
      {
        thumb:
          "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=1280&auto=format&fit=crop",
        title: "Healthy Breakfast Ideas (Placeholder)",
        channel: "Kitchen Lab",
        meta: "210K views • 4 days ago",
      },
    ];

    const createCard = (p, index) => {
      const card = document.createElement("article");
      card.className = "card";
      card.style.animationDelay = `${index * 0.1}s`;
      card.innerHTML = `
				<a class="thumb" href="#">
					<img src="${p.thumb}" alt="Video thumbnail" />
				</a>
				<div class="meta">
					<div class="channel"> <div class="avatar">${p.channel.charAt(0)}</div> </div>
					<div class="info">
						<h3 class="title">${p.title}</h3>
						<div class="sub">${p.channel} • ${p.meta}</div>
					</div>
				</div>
			`;

      // Add click animation
      card.addEventListener("click", (e) => {
        e.preventDefault();
        createRippleEffect(card);
        // Simulate video opening
        setTimeout(() => {
          alert("Video would open here!");
        }, 300);
      });

      return card;
    };

    // Staggered animation for cards
    placeholders.forEach((p, index) => {
      setTimeout(() => {
        videos.appendChild(createCard(p, index));
      }, index * 100);
    });
  }

  // Utility functions for enhanced interactions
  function createRippleEffect(element) {
    const ripple = document.createElement("div");
    ripple.style.cssText = `
			position: absolute;
			border-radius: 50%;
			background: rgba(255, 255, 255, 0.6);
			transform: scale(0);
			animation: ripple 0.6s linear;
			pointer-events: none;
			z-index: 1000;
		`;

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = rect.width / 2 - size / 2 + "px";
    ripple.style.top = rect.height / 2 - size / 2 + "px";

    element.style.position = "relative";
    element.style.overflow = "hidden";
    element.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  }

  function createSearchAnimation() {
    const searchBtn = form.querySelector(".search-btn");
    searchBtn.style.transform = "scale(0.9)";

    setTimeout(() => {
      searchBtn.style.transform = "scale(1)";
    }, 150);
  }

  // Add CSS for ripple animation
  const style = document.createElement("style");
  style.textContent = `
		@keyframes ripple {
			to {
				transform: scale(4);
				opacity: 0;
			}
		}
	`;
  document.head.appendChild(style);

  // Add scroll-triggered animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeInUp 0.6s ease-out forwards";
      }
    });
  }, observerOptions);

  // Observe all cards for scroll animations
  document.querySelectorAll(".card").forEach((card) => {
    observer.observe(card);
  });

  // Add keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebar.classList.contains("open")) {
      sidebar.classList.remove("open");
    }
  });

  // Add smooth scrolling for better UX
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
})();

