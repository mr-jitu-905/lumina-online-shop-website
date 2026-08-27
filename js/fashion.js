$(document).ready(function () {
  const fashionProducts = [
    { id: 7, name: "Organic Heavyweight Cotton Tee", category: "Fashion", price: 38.00, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80", rating: 4.9, reviews: 52, tag: "New", link: "product-detail.html" },
    { id: 8, name: "Tailored Wool Minimal Coat", category: "Fashion", price: 195.00, image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80", rating: 4.9, reviews: 27, tag: "Winter", link: "product-detail.html" },
    { id: 9, name: "Full-Grain Leather Everyday Tote", category: "Fashion", price: 145.00, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80", rating: 4.8, reviews: 19, tag: "Popular", link: "product-detail.html" },
    { id: 10, name: "Relaxed Linen Blend Trousers", category: "Fashion", price: 72.00, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80", rating: 4.7, reviews: 16, tag: "Essential", link: "product-detail.html" },
    { id: 11, name: "Merino Wool Crewneck Sweater", category: "Fashion", price: 110.00, image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80", rating: 4.9, reviews: 44, tag: "Warmth", link: "product-detail.html" },
    { id: 12, name: "Monochrome Minimal Leather Sneakers", category: "Fashion", price: 128.00, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80", rating: 4.8, reviews: 35, tag: "Staple", link: "product-detail.html" }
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
    const product = fashionProducts.find(function (p) { return p.id === productId; });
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

    const matches = fashionProducts.filter(function (p) {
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
