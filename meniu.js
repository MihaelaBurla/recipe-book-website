function initSearch() {
    const searchBtn = document.getElementById("search-btn");
    const searchContainer = document.getElementById("search-container");
    const searchInput = document.getElementById("search-input");

    if (!searchBtn || !searchContainer || !searchInput) return;

    searchBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        searchContainer.style.display = searchContainer.style.display === "block" ? "none" : "block";
        searchInput.focus();
    });

    document.addEventListener("click", function (event) {
        if (!searchContainer.contains(event.target) && !searchBtn.contains(event.target)) {
            searchContainer.style.display = "none";
        }
    });

    // 🔍 Caută când apeși Enter
    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            const termen = searchInput.value.trim();
            if (termen.length > 0) {
                window.location.href = `pagina.html?search=${encodeURIComponent(termen)}`;
            }
        }
    });
}
