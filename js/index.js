$(document).ready(function () {
  const products = [
    {
      id: 1,
      name: "Ceramic Minimalist Vase Set",
      category: "Home & Living",
      price: 48.00,
      image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 38,
      tag: "Best Seller",
      link: "product-detail.html"
    },
    {
      id: 2,
      name: "Pure Linen Throw Blanket",
      category: "Home & Living",
      price: 65.00,
      image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 24,
      tag: "Eco Friendly",
      link: "product-detail.html"
    },
    {
      id: 7,
      name: "Organic Heavyweight Cotton Tee",
      category: "Fashion",
      price: 38.00,
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 52,
      tag: "New",
      link: "product-detail.html"
    },
    {
      id: 13,
      name: "Active Noise-Canceling Headphones",
      category: "Tech & Gadgets",
      price: 179.00,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      rating: 5.0,
      reviews: 64,
      tag: "Staff Pick",
      link: "product-detail.html"
    },
    {
      id: 9,
      name: "Full-Grain Leather Everyday Tote",
      category: "Fashion",
      price: 145.00,
      image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviews: 19,
      tag: "Handmade",
      link: "product-detail.html"
    },
    {
      id: 14,
      name: "Magnetic Wireless Charging Stand",
      category: "Tech & Gadgets",
      price: 45.00,
      image: "https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 41,
      tag: "Featured",
      link: "product-detail.html"
    }
  ];

  function getCart() {
    const saved = localStorage.getItem("lumina_cart");
    return saved ? JSON.parse(saved) : [];
  }

  function saveCart(cart) {
    localStorage.setItem("lumina_cart", JSON.stringify(cart));
    updateCartCount();
  }

  function updateCartCount() {
    const cart = getCart();
    const totalCount = cart.reduce(function (sum, item) {
      return sum + item.quantity;
    }, 0);
    $(".cart-count-badge").text(totalCount);
  }

  function showToast(message) {
    const toast = $(`
      <div class="lumina-toast mb-2">
        <div class="text-primary fs-5"><i class="bi bi-check-circle-fill"></i></div>
        <div class="flex-grow-1 text-sm font-semibold">${message}</div>
      </div>
    `);
    $("#toast-container").append(toast);
    setTimeout(function () {
      toast.fadeOut(300, function () {
        $(this).remove();
      });
    }, 2500);
  }

  function addToCart(productId) {
    const product = products.find(function (p) {
      return p.id === productId;
    });
    if (!product) return;

    const cart = getCart();
    const existingIndex = cart.findIndex(function (item) {
      return item.id === productId;
    });

    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image,
        quantity: 1,
        variant: "Default"
      });
    }

    saveCart(cart);
    showToast(`${product.name} added to cart!`);
  }

  // Global Cart Event Delegation
  $(document).on("click", ".quick-add-btn", function (e) {
    e.preventDefault();
    e.stopPropagation();
    const pid = parseInt($(this).data("id"), 10);
    addToCart(pid);
  });

  // Modal Search Query Filter
  $("#siteSearchInput").on("input", function () {
    const query = $(this).val().toLowerCase().trim();
    const resultsContainer = $("#searchResultsContainer");
    resultsContainer.empty();

    if (query.length < 2) {
      resultsContainer.html('<p class="text-muted text-center py-4 mb-0">Type at least 2 characters to search products...</p>');
      return;
    }

    const matches = products.filter(function (p) {
      return p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
    });

    if (matches.length === 0) {
      resultsContainer.html('<p class="text-muted text-center py-4 mb-0">No matching products found.</p>');
      return;
    }

    matches.forEach(function (p) {
      resultsContainer.append(`
        <a href="${p.link}" class="d-flex align-items-center gap-3 p-2 rounded-3 text-decoration-none text-dark hover-bg-subtle mb-2">
          <img src="${p.image}" alt="${p.name}" class="rounded-2" style="width: 48px; height: 48px; object-fit: cover;">
          <div class="flex-grow-1">
            <div class="fw-semibold text-sm">${p.name}</div>
            <div class="text-xs text-muted">${p.category} &bull; $${p.price.toFixed(2)}</div>
          </div>
          <i class="bi bi-chevron-right text-muted"></i>
        </a>
      `);
    });
  });

  // Customer Favorites Slider Navigation
  let scrollAmount = 0;
  const slider = $("#favoritesSlider");

  $("#slidePrev").on("click", function () {
    slider.animate({ scrollLeft: "-=300" }, 300);
  });

  $("#slideNext").on("click", function () {
    slider.animate({ scrollLeft: "+=300" }, 300);
  });

  updateCartCount();
});
