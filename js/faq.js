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

  // FAQ Live Filter
  $("#faqSearchInput").on("input", function () {
    const query = $(this).val().toLowerCase().trim();

    $(".accordion-item").each(function () {
      const question = $(this).find(".accordion-button").text().toLowerCase();
      const answer = $(this).find(".accordion-body").text().toLowerCase();

      if (question.includes(query) || answer.includes(query) || query === "") {
        $(this).removeClass("d-none");
      } else {
        $(this).addClass("d-none");
      }
    });

    // Check if category headers have any visible items
    $(".faq-category-block").each(function () {
      const visibleItems = $(this).find(".accordion-item:not(.d-none)").length;
      if (visibleItems === 0 && query !== "") {
        $(this).addClass("d-none");
      } else {
        $(this).removeClass("d-none");
      }
    });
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
