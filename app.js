(function () {
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  // Sidebar quick filter
  const sidebarSearch = document.getElementById("sidebarSearch");
  if (sidebarSearch) {
    const navItems = Array.from(document.querySelectorAll(".sidebar-nav .nav-item"));
    sidebarSearch.addEventListener("input", () => {
      const q = sidebarSearch.value.trim().toLowerCase();
      navItems.forEach((item) => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(q) ? "" : "none";
      });
    });
  }

  // Index page card search
  const indexSearch = document.getElementById("indexSearch");
  const ciGrid = document.getElementById("ciGrid");
  if (indexSearch && ciGrid) {
    const cards = Array.from(ciGrid.querySelectorAll(".ci-card"));
    const emptyMsg = document.getElementById("emptyState");
    const countLabel = document.getElementById("visibleCount");

    indexSearch.addEventListener("input", () => {
      const q = indexSearch.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const text = card.dataset.search || card.textContent.toLowerCase();
        const match = text.includes(q);
        card.style.display = match ? "" : "none";
        if (match) visible++;
      });
      if (emptyMsg) emptyMsg.style.display = visible === 0 ? "block" : "none";
      if (countLabel) countLabel.textContent = `${visible} / ${cards.length} chapitres`;
    });
  }

  // CI page file search + category filters
  const fileSearch = document.getElementById("fileSearch");
  const filterChips = Array.from(document.querySelectorAll(".filter-chips .chip"));
  const folderSections = Array.from(document.querySelectorAll(".folder-section"));

  if (folderSections.length > 0) {
    let activeCategory = "all";

    function applyFileFilters() {
      const q = fileSearch ? fileSearch.value.trim().toLowerCase() : "";
      let totalVisible = 0;

      folderSections.forEach((sec) => {
        const rows = Array.from(sec.querySelectorAll(".file-row"));
        let secVisible = 0;

        rows.forEach((row) => {
          const name = (row.dataset.name || row.textContent).toLowerCase();
          const cat = row.dataset.cat || "other";
          const matchesQuery = !q || name.includes(q);
          const matchesCat = activeCategory === "all" || cat === activeCategory;
          const show = matchesQuery && matchesCat;
          row.style.display = show ? "" : "none";
          if (show) {
            secVisible++;
            totalVisible++;
          }
        });

        sec.style.display = secVisible > 0 ? "" : "none";
        const badge = sec.querySelector(".folder-visible-count");
        if (badge) {
          badge.textContent = `${secVisible} fichier${secVisible > 1 ? "s" : ""}`;
        }
        if (q && secVisible > 0) {
          sec.classList.remove("collapsed");
        }
      });

      const emptyMsg = document.getElementById("emptyState");
      if (emptyMsg) emptyMsg.style.display = totalVisible === 0 ? "block" : "none";
    }

    if (fileSearch) {
      fileSearch.addEventListener("input", applyFileFilters);
    }

    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        filterChips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeCategory = chip.dataset.cat || "all";
        applyFileFilters();
      });
    });

    // Folder accordion toggle
    folderSections.forEach((sec) => {
      const header = sec.querySelector(".folder-header");
      if (header) {
        header.addEventListener("click", () => {
          sec.classList.toggle("collapsed");
        });
      }
    });

    const expandAllBtn = document.getElementById("expandAll");
    const collapseAllBtn = document.getElementById("collapseAll");
    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", () => {
        folderSections.forEach((sec) => sec.classList.remove("collapsed"));
      });
    }
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener("click", () => {
        folderSections.forEach((sec) => sec.classList.add("collapsed"));
      });
    }
  }
})();
