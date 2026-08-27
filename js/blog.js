$(document).ready(function () {
  function getCart() {
    const saved = localStorage.getItem("lumina_cart");
    return saved ? JSON.parse(saved) : [];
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

  // Newsletter subscribe handler
  $("#newsletterForm").on("submit", function (e) {
    e.preventDefault();
    const email = $("#newsletterEmail").val();
    if (email) {
      showToast("Thank you for subscribing to Lumina Journal!");
      $("#newsletterEmail").val("");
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
});
