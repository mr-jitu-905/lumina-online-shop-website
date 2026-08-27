$(document).ready(function () {
  const currentProduct = {
    id: 1,
    name: "Ceramic Minimalist Vase Set",
    category: "Home & Living",
    price: 48.00,
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80",
    variant: "Oatmeal White"
  };

  const allProducts = [
    { id: 1, name: "Ceramic Minimalist Vase Set", category: "Home & Living", price: 48.00, image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80", link: "product-detail.html" },
    { id: 2, name: "Pure Linen Throw Blanket", category: "Home & Living", price: 65.00, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80", link: "product-detail.html" },
    { id: 4, name: "Aromatherapy Stone Diffuser", category: "Home & Living", price: 54.00, image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80", link: "product-detail.html" },
    { id: 5, name: "Handcrafted Stoneware Mug", category: "Home & Living", price: 26.00, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80", link: "product-detail.html" }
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

  // Gallery Thumbnail Click
  $(".gallery-thumb-item").on("click", function () {
    $(".gallery-thumb-item").removeClass("active");
    $(this).addClass("active");
    const newSrc = $(this).find("img").attr("src");
    $("#productMainImage").attr("src", newSrc);
  });

  // Color Swatch Click
  $(".color-swatch-btn").on("click", function () {
    $(".color-swatch-btn").removeClass("active");
    $(this).addClass("active");
    currentProduct.variant = $(this).data("color");
    $("#selectedColorLabel").text(currentProduct.variant);
  });

  // Quantity Stepper
  $("#qtyMinus").on("click", function () {
    let val = parseInt($("#qtyInput").val(), 10);
    if (val > 1) {
      $("#qtyInput").val(val - 1);
    }
  });

  $("#qtyPlus").on("click", function () {
    let val = parseInt($("#qtyInput").val(), 10);
    if (val < 99) {
      $("#qtyInput").val(val + 1);
    }
  });

  // Add To Cart
  $("#addToCartBtn").on("click", function () {
    const qty = parseInt($("#qtyInput").val(), 10);
    const cart = getCart();
    const existingIndex = cart.findIndex(function (item) {
      return item.id === currentProduct.id && item.variant === currentProduct.variant;
    });

    if (existingIndex > -1) {
      cart[existingIndex].quantity += qty;
    } else {
      cart.push({
        id: currentProduct.id,
        name: currentProduct.name,
        category: currentProduct.category,
        price: currentProduct.price,
        image: currentProduct.image,
        quantity: qty,
        variant: currentProduct.variant
      });
    }

    saveCart(cart);
    showToast(`${qty} &times; ${currentProduct.name} (${currentProduct.variant}) added to cart!`);
  });

  // Buy Now
  $("#buyNowBtn").on("click", function () {
    const qty = parseInt($("#qtyInput").val(), 10);
    const cart = getCart();
    const existingIndex = cart.findIndex(function (item) {
      return item.id === currentProduct.id && item.variant === currentProduct.variant;
    });

    if (existingIndex > -1) {
      cart[existingIndex].quantity += qty;
    } else {
      cart.push({
        id: currentProduct.id,
        name: currentProduct.name,
        category: currentProduct.category,
        price: currentProduct.price,
        image: currentProduct.image,
        quantity: qty,
        variant: currentProduct.variant
      });
    }

    saveCart(cart);
    window.location.href = "checkout.html";
  });

  // Related Products Quick Add
  $(document).on("click", ".quick-add-btn", function (e) {
    e.preventDefault();
    e.stopPropagation();
    const pid = parseInt($(this).data("id"), 10);
    const prod = allProducts.find(function (p) { return p.id === pid; });
    if (!prod) return;

    const cart = getCart();
    const existing = cart.find(function (item) { return item.id === pid; });
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: prod.id,
        name: prod.name,
        category: prod.category,
        price: prod.price,
        image: prod.image,
        quantity: 1,
        variant: "Default"
      });
    }
    saveCart(cart);
    showToast(`${prod.name} added to cart!`);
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
});
