$(document).ready(function () {
  const techProducts = [
    { id: 13, name: "Active Noise-Canceling Headphones", category: "Tech & Gadgets", price: 179.00, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80", rating: 5.0, reviews: 64, tag: "Staff Pick", link: "product-detail.html" },
    { id: 14, name: "Magnetic Wireless Charging Stand", category: "Tech & Gadgets", price: 45.00, image: "https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=800&q=80", rating: 4.8, reviews: 41, tag: "Featured", link: "product-detail.html" },
    { id: 15, name: "Anodized Aluminum Laptop Riser", category: "Tech & Gadgets", price: 58.00, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80", rating: 4.8, reviews: 23, tag: "Ergonomic", link: "product-detail.html" },
    { id: 16, name: "Minimalist Wireless Mechanical Keyboard", category: "Tech & Gadgets", price: 135.00, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80", rating: 4.9, reviews: 58, tag: "New", link: "product-detail.html" },
    { id: 17, name: "Slim Fast-Charge 10000mAh Power Bank", category: "Tech & Gadgets", price: 39.00, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80", rating: 4.7, reviews: 33, tag: "Compact", link: "product-detail.html" },
    { id: 18, name: "Smart Monitor Light Bar & Dial", category: "Tech & Gadgets", price: 69.00, image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=800&q=80", rating: 4.8, reviews: 47, tag: "Workspace", link: "product-detail.html" }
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
    const totalCount = cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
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
      toast.fadeOut(300, function () { $(this).remove(); });
    }, 2500);
  }

  function addToCart(productId) {
    const product = techProducts.find(function (p) { return p.id === productId; });
    if (!product) return;

    const cart = getCart();
    const existingIndex = cart.findIndex(function (item) { return item.id === productId; });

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

  $(document).on("click", ".quick-add-btn", function (e) {
    e.preventDefault();
    e.stopPropagation();
    const pid = parseInt($(this).data("id"), 10);
    addToCart(pid);
  });

  // Modal Search
  $("#siteSearchInput").on("input", function () {
    const query = $(this).val().toLowerCase().trim();
    const resultsContainer = $("#searchResultsContainer");
    resultsContainer.empty();

    if (query.length < 2) {
      resultsContainer.html('<p class="text-muted text-center py-4 mb-0">Type at least 2 characters to search products...</p>');
      return;
    }

    const matches = techProducts.filter(function (p) {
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

  updateCartCount();
});
