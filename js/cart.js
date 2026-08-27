$(document).ready(function () {
  let discountPercent = 0;

  function getCart() {
    const saved = localStorage.getItem("lumina_cart");
    if (!saved) {
      // Default demo cart items if user arrives directly to cart page
      const defaultCart = [
        { id: 1, name: "Ceramic Minimalist Vase Set", category: "Home & Living", price: 48.00, image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80", quantity: 1, variant: "Oatmeal White" },
        { id: 7, name: "Organic Heavyweight Cotton Tee", category: "Fashion", price: 38.00, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80", quantity: 1, variant: "Default" }
      ];
      localStorage.setItem("lumina_cart", JSON.stringify(defaultCart));
      return defaultCart;
    }
    return JSON.parse(saved);
  }

  function saveCart(cart) {
    localStorage.setItem("lumina_cart", JSON.stringify(cart));
    updateCartCount();
    renderCart();
  }

  function updateCartCount() {
    const cart = getCart();
    const totalCount = cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
    $(".cart-count-badge").text(totalCount);
    $("#cartHeaderCount").text(`(${totalCount} ${totalCount === 1 ? 'item' : 'items'})`);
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

  function renderCart() {
    const cart = getCart();
    const container = $("#cartItemsList");
    const emptyBox = $("#emptyCartBox");
    const mainSection = $("#cartMainSection");

    container.empty();

    if (cart.length === 0) {
      mainSection.addClass("d-none");
      emptyBox.removeClass("d-none");
      return;
    }

    mainSection.removeClass("d-none");
    emptyBox.addClass("d-none");

    let subtotal = 0;

    cart.forEach(function (item, index) {
      const lineTotal = item.price * item.quantity;
      subtotal += lineTotal;

      const itemHtml = `
        <div class="cart-item-row" data-index="${index}">
          <img src="${item.image}" alt="${item.name}" class="cart-item-thumb">
          <div class="cart-item-details">
            <h3 class="cart-item-name">${item.name}</h3>
            <div class="cart-item-meta mb-2">${item.category} &bull; Finish: ${item.variant || 'Standard'}</div>
            <div class="d-flex align-items-center gap-3">
              <div class="quantity-stepper-sm">
                <button class="stepper-btn-sm btn-item-minus" data-index="${index}"><i class="bi bi-dash"></i></button>
                <input type="text" class="stepper-input-sm" value="${item.quantity}" readonly>
                <button class="stepper-btn-sm btn-item-plus" data-index="${index}"><i class="bi bi-plus"></i></button>
              </div>
              <button class="btn-remove-item" data-index="${index}" title="Remove item" aria-label="Remove item">
                <i class="bi bi-trash3"></i>
              </button>
            </div>
          </div>
          <div class="text-end">
            <div class="cart-item-price">$${lineTotal.toFixed(2)}</div>
            <div class="text-xs text-muted">$${item.price.toFixed(2)} each</div>
          </div>
        </div>
      `;
      container.append(itemHtml);
    });

    // Calculations
    const discountAmount = subtotal * discountPercent;
    const discountedSubtotal = subtotal - discountAmount;
    const shipping = discountedSubtotal >= 75 || discountedSubtotal === 0 ? 0 : 9.00;
    const tax = discountedSubtotal * 0.08;
    const total = discountedSubtotal + shipping + tax;

    $("#subtotalDisplay").text(`$${subtotal.toFixed(2)}`);
    
    if (discountPercent > 0) {
      $("#discountRow").removeClass("d-none");
      $("#discountDisplay").text(`-$${discountAmount.toFixed(2)} (${(discountPercent * 100).toFixed(0)}% off)`);
    } else {
      $("#discountRow").addClass("d-none");
    }

    $("#shippingDisplay").text(shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`);
    $("#taxDisplay").text(`$${tax.toFixed(2)}`);
    $("#totalDisplay").text(`$${total.toFixed(2)}`);
  }

  // Stepper handlers
  $(document).on("click", ".btn-item-plus", function () {
    const idx = $(this).data("index");
    const cart = getCart();
    cart[idx].quantity += 1;
    saveCart(cart);
  });

  $(document).on("click", ".btn-item-minus", function () {
    const idx = $(this).data("index");
    const cart = getCart();
    if (cart[idx].quantity > 1) {
      cart[idx].quantity -= 1;
      saveCart(cart);
    } else {
      cart.splice(idx, 1);
      saveCart(cart);
      showToast("Item removed from cart");
    }
  });

  $(document).on("click", ".btn-remove-item", function () {
    const idx = $(this).data("index");
    const cart = getCart();
    const removedName = cart[idx].name;
    cart.splice(idx, 1);
    saveCart(cart);
    showToast(`${removedName} removed`);
  });

  // Apply Coupon
  $("#applyCouponBtn").on("click", function () {
    const code = $("#couponInput").val().trim().toUpperCase();
    if (code === "LUMINA10") {
      discountPercent = 0.10;
      showToast("Coupon applied: 10% off!");
      renderCart();
    } else if (code === "LUMINA20") {
      discountPercent = 0.20;
      showToast("Coupon applied: 20% off!");
      renderCart();
    } else {
      showToast("Invalid promo code. Try LUMINA10");
    }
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

    const demoCatalog = [
      { id: 1, name: "Ceramic Minimalist Vase Set", category: "Home & Living", price: 48.00, image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80", link: "product-detail.html" },
      { id: 7, name: "Organic Heavyweight Cotton Tee", category: "Fashion", price: 38.00, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80", link: "product-detail.html" }
    ];

    const matches = demoCatalog.filter(function (p) {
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
  renderCart();
});
