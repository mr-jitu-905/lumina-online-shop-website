$(document).ready(function () {
  let shippingCost = 0.00;

  function getCart() {
    const saved = localStorage.getItem("lumina_cart");
    if (!saved) {
      return [
        { id: 1, name: "Ceramic Minimalist Vase Set", category: "Home & Living", price: 48.00, image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80", quantity: 1, variant: "Oatmeal White" }
      ];
    }
    const cart = JSON.parse(saved);
    return cart.length > 0 ? cart : [
      { id: 1, name: "Ceramic Minimalist Vase Set", category: "Home & Living", price: 48.00, image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80", quantity: 1, variant: "Oatmeal White" }
    ];
  }

  function updateCartCount() {
    const cart = getCart();
    const totalCount = cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
    $(".cart-count-badge").text(totalCount);
  }

  function renderCheckoutSummary() {
    const cart = getCart();
    const list = $("#checkoutMiniCartList");
    list.empty();

    let subtotal = 0;

    cart.forEach(function (item) {
      const lineTotal = item.price * item.quantity;
      subtotal += lineTotal;

      list.append(`
        <div class="mini-cart-item">
          <div class="position-relative">
            <img src="${item.image}" alt="${item.name}" class="mini-cart-thumb">
            <span class="mini-cart-badge">${item.quantity}</span>
          </div>
          <div class="flex-grow-1">
            <div class="fw-semibold text-sm text-dark">${item.name}</div>
            <div class="text-xs text-muted">${item.variant || 'Standard'}</div>
          </div>
          <div class="fw-bold text-sm text-dark">$${lineTotal.toFixed(2)}</div>
        </div>
      `);
    });

    const baseShipping = subtotal >= 75 ? 0 : 9.00;
    const finalShipping = shippingCost > 0 ? shippingCost : baseShipping;
    const tax = subtotal * 0.08;
    const total = subtotal + finalShipping + tax;

    $("#checkoutSubtotal").text(`$${subtotal.toFixed(2)}`);
    $("#checkoutShipping").text(finalShipping === 0 ? "FREE" : `$${finalShipping.toFixed(2)}`);
    $("#checkoutTax").text(`$${tax.toFixed(2)}`);
    $("#checkoutTotal").text(`$${total.toFixed(2)}`);
  }

  // Shipping Option Choice
  $(".shipping-option-card").on("click", function () {
    $(".shipping-option-card").removeClass("selected");
    $(this).addClass("selected");
    $(this).find("input[type='radio']").prop("checked", true);
    shippingCost = parseFloat($(this).data("cost"));
    renderCheckoutSummary();
  });

  // Payment method tab buttons
  $(".payment-tab-btn").on("click", function () {
    $(".payment-tab-btn").removeClass("active");
    $(this).addClass("active");
    const method = $(this).data("method");
    if (method === "card") {
      $("#cardPaymentFields").removeClass("d-none");
      $("#alternatePaymentMsg").addClass("d-none");
    } else {
      $("#cardPaymentFields").addClass("d-none");
      $("#alternatePaymentMsg").removeClass("d-none");
      $("#alternateMethodName").text(method === "paypal" ? "PayPal" : "Apple Pay");
    }
  });

  // Place Order Action
  $("#placeOrderForm").on("submit", function (e) {
    e.preventDefault();
    
    // Generate simulated order confirmation number
    const randomOrderNum = "LUM-" + Math.floor(100000 + Math.random() * 900000);
    $("#confirmedOrderNum").text(randomOrderNum);

    // Clear cart
    localStorage.removeItem("lumina_cart");
    $(".cart-count-badge").text("0");

    // Open Success Modal
    const orderModal = new bootstrap.Modal(document.getElementById("orderSuccessModal"));
    orderModal.show();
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
      { id: 1, name: "Ceramic Minimalist Vase Set", category: "Home & Living", price: 48.00, image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80", link: "product-detail.html" }
    ];

    const matches = demoCatalog.filter(function (p) {
      return p.name.toLowerCase().includes(query);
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
  renderCheckoutSummary();
});
