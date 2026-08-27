$(document).ready(function () {
  const allProducts = [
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
      id: 3,
      name: "Ergonomic Oak Task Chair",
      category: "Home & Living",
      price: 240.00,
      image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 15,
      tag: "Limited",
      link: "product-detail.html"
    },
    {
      id: 4,
      name: "Aromatherapy Stone Diffuser",
      category: "Home & Living",
      price: 54.00,
      image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviews: 31,
      tag: "Popular",
      link: "product-detail.html"
    },
    {
      id: 5,
      name: "Handcrafted Stoneware Mug",
      category: "Home & Living",
      price: 26.00,
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
      rating: 5.0,
      reviews: 72,
      tag: "Staff Pick",
      link: "product-detail.html"
    },
    {
      id: 6,
      name: "Nordic Solid Oak Table Lamp",
      category: "Home & Living",
      price: 88.00,
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 29,
      tag: "Handmade",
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
      id: 8,
      name: "Tailored Wool Minimal Coat",
      category: "Fashion",
      price: 195.00,
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 27,
      tag: "Winter",
      link: "product-detail.html"
    },
    {
      id: 9,
      name: "Full-Grain Leather Everyday Tote",
      category: "Fashion",
      price: 145.00,
      image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 19,
      tag: "Popular",
      link: "product-detail.html"
    },
    {
      id: 10,
      name: "Relaxed Linen Blend Trousers",
      category: "Fashion",
      price: 72.00,
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviews: 16,
      tag: "Essential",
      link: "product-detail.html"
    },
    {
      id: 11,
      name: "Merino Wool Crewneck Sweater",
      category: "Fashion",
      price: 110.00,
      image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 44,
      tag: "Warmth",
      link: "product-detail.html"
    },
    {
      id: 12,
      name: "Monochrome Minimal Leather Sneakers",
      category: "Fashion",
      price: 128.00,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 35,
      tag: "Staple",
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
      id: 14,
      name: "Magnetic Wireless Charging Stand",
      category: "Tech & Gadgets",
      price: 45.00,
      image: "https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 41,
      tag: "Featured",
      link: "product-detail.html"
    },
    {
      id: 15,
      name: "Anodized Aluminum Laptop Riser",
      category: "Tech & Gadgets",
      price: 58.00,
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 23,
      tag: "Ergonomic",
      link: "product-detail.html"
    },
    {
      id: 16,
      name: "Minimalist Wireless Mechanical Keyboard",
      category: "Tech & Gadgets",
      price: 135.00,
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 58,
      tag: "New",
      link: "product-detail.html"
    },
    {
      id: 17,
      name: "Slim Fast-Charge 10000mAh Power Bank",
      category: "Tech & Gadgets",
      price: 39.00,
      image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviews: 33,
      tag: "Compact",
      link: "product-detail.html"
    },
    {
      id: 18,
      name: "Smart Monitor Light Bar & Dial",
      category: "Tech & Gadgets",
      price: 69.00,
      image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 47,
      tag: "Workspace",
      link: "product-detail.html"
    }
  ];

  let selectedCategory = "all";
  let sortBy = "featured";
  let maxPrice = 300;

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
    const product = allProducts.find(function (p) {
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

  function renderProducts() {
    let filtered = allProducts.filter(function (p) {
      const matchCat = selectedCategory === "all" || p.category.toLowerCase().includes(selectedCategory.toLowerCase());
      const matchPrice = p.price <= maxPrice;
      return matchCat && matchPrice;
    });

    if (sortBy === "price-asc") {
      filtered.sort(function (a, b) { return a.price - b.price; });
    } else if (sortBy === "price-desc") {
      filtered.sort(function (a, b) { return b.price - a.price; });
    } else if (sortBy === "rating") {
      filtered.sort(function (a, b) { return b.rating - a.rating; });
    }

    const grid = $("#shopProductGrid");
    const emptyState = $("#shopEmptyState");
    grid.empty();

    $("#productCountDisplay").text(`Showing ${filtered.length} products`);

    if (filtered.length === 0) {
      emptyState.removeClass("d-none");
      return;
    }

    emptyState.addClass("d-none");

    filtered.forEach(function (p) {
      const cardHtml = `
        <div class="col-6 col-md-4 col-lg-3">
          <div class="product-card">
            <div class="product-thumb-box">
              <span class="product-badge-tag">${p.tag}</span>
              <a href="${p.link}">
                <img src="${p.image}" alt="${p.name}">
              </a>
              <button class="quick-add-btn" data-id="${p.id}" title="Add to Cart" aria-label="Add to Cart">
                <i class="bi bi-bag-plus"></i>
              </button>
            </div>
            <div class="product-info">
              <div class="product-category-label">${p.category}</div>
              <a href="${p.link}" class="product-name text-decoration-none">${p.name}</a>
              <div class="product-rating-stars">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-half"></i>
                <span class="rating-count">(${p.reviews})</span>
              </div>
              <div class="product-price-row">
                <div class="product-price">$${p.price.toFixed(2)}</div>
              </div>
            </div>
          </div>
        </div>
      `;
      grid.append(cardHtml);
    });
  }

  // Category filter click
  $(".filter-pill-btn").on("click", function () {
    $(".filter-pill-btn").removeClass("active");
    $(this).addClass("active");
    selectedCategory = $(this).data("category");
    renderProducts();
  });

  // Sort change
  $("#sortSelect").on("change", function () {
    sortBy = $(this).val();
    renderProducts();
  });

  // Price range change
  $("#priceRangeInput").on("input", function () {
    maxPrice = parseInt($(this).val(), 10);
    $("#priceRangeLabel").text(`Max: $${maxPrice}`);
    renderProducts();
  });

  // Reset Filters button
  $("#resetFiltersBtn").on("click", function () {
    selectedCategory = "all";
    sortBy = "featured";
    maxPrice = 300;
    $("#priceRangeInput").val(300);
    $("#priceRangeLabel").text("Max: $300");
    $("#sortSelect").val("featured");
    $(".filter-pill-btn").removeClass("active");
    $(".filter-pill-btn[data-category='all']").addClass("active");
    renderProducts();
  });

  // Add to cart click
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

    const matches = allProducts.filter(function (p) {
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
  renderProducts();
});
