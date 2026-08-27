$(document).ready(function () {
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

  // Account Tab Switching
  $(".account-nav-btn[data-tab]").on("click", function () {
    const targetTab = $(this).data("tab");
    $(".account-nav-btn").removeClass("active");
    $(this).addClass("active");

    $(".account-tab-pane").addClass("d-none");
    $(`#tab-${targetTab}`).removeClass("d-none");
  });

  // Profile Form Save
  $("#profileForm").on("submit", function (e) {
    e.preventDefault();
    const firstName = $("#profileFirstName").val();
    const lastName = $("#profileLastName").val();
    const fullName = `${firstName} ${lastName}`;
    
    $("#userDisplayName").text(fullName);
    showToast("Profile details updated successfully!");
  });

  // Security Form Save
  $("#securityForm").on("submit", function (e) {
    e.preventDefault();
    const currentPass = $("#currentPassword").val();
    const newPass = $("#newPassword").val();
    const confirmPass = $("#confirmPassword").val();

    if (newPass !== confirmPass) {
      alert("New password and confirmation do not match.");
      return;
    }

    showToast("Password updated securely!");
    this.reset();
  });

  // Move from Wishlist to Cart
  $(".btn-wishlist-add").on("click", function () {
    const id = parseInt($(this).data("id"), 10);
    const name = $(this).data("name");
    const price = parseFloat($(this).data("price"));
    const image = $(this).data("image");
    const category = $(this).data("category");

    const cart = getCart();
    const existing = cart.find(function (item) { return item.id === id; });

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: id,
        name: name,
        category: category,
        price: price,
        image: image,
        quantity: 1,
        variant: "Default"
      });
    }

    saveCart(cart);
    showToast(`Added ${name} to your shopping bag!`);
  });

  // Remove from Wishlist
  $(".btn-wishlist-remove").on("click", function () {
    const card = $(this).closest(".wishlist-col");
    card.fadeOut(250, function () {
      $(this).remove();
      const remaining = $(".wishlist-col").length;
      $("#wishlistStatCount").text(remaining);
      showToast("Item removed from your wishlist.");
    });
  });

  // Track Package simulation
  $(".btn-track-package").on("click", function () {
    const orderId = $(this).data("order-id");
    alert(`Tracking Package for Order ${orderId}:\nStatus: In Transit (Carbon-Neutral Express)\nEstimated Delivery: 2 Business Days`);
  });

  // View Invoice simulation
  $(".btn-view-invoice").on("click", function () {
    const orderId = $(this).data("order-id");
    alert(`Invoice for ${orderId}:\nPayment Status: Paid in Full via Secure Card Gateway\nReceipt sent to: mushfiqurrahmanjitu905@gmail.com`);
  });

  // Search Modal Autocomplete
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
      { id: 3, name: "Ergonomic Oak Task Chair", category: "Home & Living", price: 240.00, image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80", link: "product-detail.html" },
      { id: 7, name: "Organic Heavyweight Cotton Tee", category: "Fashion", price: 38.00, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80", link: "product-detail.html" },
      { id: 14, name: "Magnetic Wireless Charging Stand", category: "Tech & Gadgets", price: 45.00, image: "https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=800&q=80", link: "product-detail.html" }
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
});
