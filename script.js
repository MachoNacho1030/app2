// ===== SCREEN NAVIGATION & HOME SCREEN =====
const homeScreen = document.getElementById('home-screen');
const backgroundScreen = document.getElementById('screen-background');

// Screen transition function
function showScreen(screenToShow) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  
  setTimeout(() => {
    screenToShow.classList.add('active');
  }, 100);
}

// Home screen click handler
if (homeScreen) {
  homeScreen.addEventListener('click', () => {
    console.log('🎯 Moving to background selection...');
    showScreen(backgroundScreen);
    // Initialize BackgroundsV2 when navigating to it
    if (typeof BackgroundsV2 !== 'undefined') {
      BackgroundsV2.init();
    }
  });
}

// ===== BACKGROUNDS V2 MODULE =====
const BackgroundsV2 = (() => {
  // Using real Unsplash images
  const DEMO_BACKGROUNDS = [
    // Nature
    { id: 1, title: "Mountain Vista", category: "nature", src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80" },
    { id: 2, title: "Ocean Sunset", category: "nature", src: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&q=80", thumb: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&q=80" },
    { id: 3, title: "Forest Path", category: "nature", src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80", thumb: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&q=80" },
    { id: 4, title: "Desert Dunes", category: "nature", src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80", thumb: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&q=80" },
    
    // Sports
    { id: 5, title: "Football Stadium", category: "sports", src: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80", thumb: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400&q=80" },
    { id: 6, title: "Basketball Court", category: "sports", src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80", thumb: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&q=80" },
    { id: 7, title: "Baseball Field", category: "sports", src: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=800&q=80", thumb: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=400&q=80" },
    { id: 8, title: "Soccer Goal", category: "sports", src: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=80", thumb: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&q=80" },
    
    // Cities
    { id: 9, title: "New York Skyline", category: "cities", src: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80", thumb: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=80" },
    { id: 10, title: "Paris Tower", category: "cities", src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80", thumb: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80" },
    { id: 11, title: "Tokyo Nights", category: "cities", src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80", thumb: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80" },
    { id: 12, title: "London Bridge", category: "cities", src: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80", thumb: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=80" },
    
    // FSU
    { id: 13, title: "FSU Campus", category: "fsu", src: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80", thumb: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&q=80" },
    { id: 14, title: "Doak Campbell Stadium", category: "fsu", src: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=800&q=80", thumb: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=400&q=80" },
    { id: 15, title: "Landis Green", category: "fsu", src: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&q=80", thumb: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=400&q=80" },
    { id: 16, title: "Westcott Building", category: "fsu", src: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&q=80", thumb: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=400&q=80" }
  ];
  
  const FALLBACK_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 225'%3E%3Crect fill='%23782F40' width='400' height='225'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24' fill='%23CEB888'%3EImage%3C/text%3E%3C/svg%3E";
  
  let state = {
    backgrounds: [],
    selectedIds: [],
    multiSelect: false,
    currentCategory: "all",
    previewIndex: 0,
    filteredItems: [],
    initialized: false
  };
  
  let elements = {};
  
  function init(node) {
    if (state.initialized) return;
    
    if (!node) {
      node = document.querySelector("#screen-background.bg-v2");
    }
    if (!node) return;
    
    elements.container = node;
    elements.tabs = node.querySelector("#bgTabs");
    elements.grid = node.querySelector("#bgGrid");
    elements.previewImg = node.querySelector("#bgPreviewImg");
    elements.previewTitle = node.querySelector("#bgPreviewTitle");
    elements.previewCategory = node.querySelector("#bgPreviewCategory");
    elements.prevBtn = node.querySelector("#bgPrevBtn");
    elements.nextBtn = node.querySelector(".bg-v2__actions #bgNextBtn");
    elements.backBtn = node.querySelector("#bgBackBtn");
    elements.selectedList = node.querySelector("#bgSelectedList");
    elements.selectedCount = node.querySelector("#bgSelectedCount");
    elements.multiToggle = node.querySelector("#bgMultiToggle");
    elements.toast = node.querySelector("#bgToast");
    elements.carouselPrev = node.querySelector(".bg-v2__nav-btn--prev");
    elements.carouselNext = node.querySelector(".bg-v2__nav-btn--next");
    
    state.backgrounds = window.APP_CONFIG?.backgrounds || DEMO_BACKGROUNDS;
    
    loadState();
    renderTabs();
    filterAndRender();
    updatePreview();
    updateSelected();
    attachEvents();
    
    state.initialized = true;
    console.log('✅ BackgroundsV2 initialized with', state.backgrounds.length, 'backgrounds');
  }
  
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem("kiosk.backgrounds") || "{}");
      state.selectedIds = saved.selectedIds || [];
      state.multiSelect = saved.multiSelect || false;
      if (elements.multiToggle) {
        elements.multiToggle.checked = state.multiSelect;
      }
    } catch (e) {
      console.warn("Failed to load state:", e);
    }
  }
  
  function saveState() {
    try {
      localStorage.setItem("kiosk.backgrounds", JSON.stringify({
        selectedIds: state.selectedIds,
        multiSelect: state.multiSelect
      }));
    } catch (e) {
      console.warn("Failed to save state:", e);
    }
  }
  
  function renderTabs() {
    const categories = ["all", ...new Set(state.backgrounds.map(b => b.category))];
    elements.tabs.innerHTML = categories.map(cat => `
      <button class="bg-v2__tab" role="tab" data-category="${cat}" 
              aria-selected="${cat === state.currentCategory}">
        ${cat.charAt(0).toUpperCase() + cat.slice(1)}
      </button>
    `).join("");
  }
  
  function filterAndRender() {
    state.filteredItems = state.currentCategory === "all"
      ? state.backgrounds
      : state.backgrounds.filter(b => b.category === state.currentCategory);
    
    if (state.filteredItems.length === 0) {
      elements.grid.innerHTML = `
        <div class="bg-v2__grid-empty">
          <h3>No backgrounds found</h3>
          <p>Try selecting a different category</p>
        </div>
      `;
    } else {
      elements.grid.innerHTML = state.filteredItems.map(item => `
        <div class="bg-v2__tile" role="option" data-id="${item.id}" tabindex="0"
             aria-selected="${state.selectedIds.includes(item.id)}">
          <img src="${item.thumb}" alt="${item.title}" onerror="this.src='${FALLBACK_IMAGE}'">
          <div class="bg-v2__tile-overlay">
            <h3 class="bg-v2__tile-title">${item.title}</h3>
            <div class="bg-v2__check-badge">✓</div>
          </div>
        </div>
      `).join("");
    }
    
    updateNextButton();
  }
  
  function updatePreview() {
    const items = state.selectedIds.length > 0
      ? state.backgrounds.filter(b => state.selectedIds.includes(b.id))
      : state.filteredItems;
    
    if (items.length === 0) {
      elements.previewImg.src = FALLBACK_IMAGE;
      elements.previewTitle.textContent = "No backgrounds available";
      elements.previewCategory.textContent = "";
      elements.carouselPrev.disabled = true;
      elements.carouselNext.disabled = true;
      return;
    }
    
    if (state.previewIndex >= items.length) {
      state.previewIndex = 0;
    }
    
    const current = items[state.previewIndex];
    elements.previewImg.src = current.src;
    elements.previewImg.onerror = () => {
      elements.previewImg.src = FALLBACK_IMAGE;
    };
    elements.previewTitle.textContent = current.title;
    elements.previewCategory.textContent = current.category;
    
    elements.carouselPrev.disabled = items.length <= 1;
    elements.carouselNext.disabled = items.length <= 1;
  }
  
  function updateSelected() {
    elements.selectedCount.textContent = state.selectedIds.length;
    
    if (state.selectedIds.length === 0) {
      elements.selectedList.innerHTML = '<p class="bg-v2__empty-state">No backgrounds selected</p>';
    } else {
      const selected = state.backgrounds.filter(b => state.selectedIds.includes(b.id));
      elements.selectedList.innerHTML = selected.map(item => `
        <div class="bg-v2__selected-thumb">
          <img src="${item.thumb}" alt="${item.title}" onerror="this.src='${FALLBACK_IMAGE}'">
          <span>${item.title}</span>
          <button data-id="${item.id}" aria-label="Remove ${item.title}">×</button>
        </div>
      `).join("");
    }
    
    updateNextButton();
    dispatchSelectionEvent();
    saveState();
  }
  
  function updateNextButton() {
    elements.nextBtn.disabled = state.selectedIds.length === 0;
  }
  
  function toggleSelection(id) {
    const index = state.selectedIds.indexOf(id);
    
    if (index > -1) {
      state.selectedIds.splice(index, 1);
    } else {
      if (!state.multiSelect) {
        state.selectedIds = [id];
      } else {
        if (state.selectedIds.length >= 8) {
          showToast("Maximum 8 backgrounds allowed");
          return;
        }
        state.selectedIds.push(id);
      }
    }
    
    filterAndRender();
    updateSelected();
    updatePreview();
  }
  
  function navigateCarousel(direction) {
    const items = state.selectedIds.length > 0
      ? state.backgrounds.filter(b => state.selectedIds.includes(b.id))
      : state.filteredItems;
    
    if (items.length <= 1) return;
    
    state.previewIndex = (state.previewIndex + direction + items.length) % items.length;
    updatePreview();
  }
  
  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("show");
    setTimeout(() => {
      elements.toast.classList.remove("show");
    }, 3000);
  }
  
  function dispatchSelectionEvent() {
    const selected = state.backgrounds.filter(b => state.selectedIds.includes(b.id));
    window.dispatchEvent(new CustomEvent("kiosk:backgrounds:selected", {
      detail: { selectedIds: state.selectedIds, items: selected }
    }));
  }
  
  function attachEvents() {
    elements.tabs.addEventListener("click", e => {
      const tab = e.target.closest(".bg-v2__tab");
      if (!tab) return;
      
      state.currentCategory = tab.dataset.category;
      state.previewIndex = 0;
      
      elements.tabs.querySelectorAll(".bg-v2__tab").forEach(t => {
        t.setAttribute("aria-selected", "false");
      });
      tab.setAttribute("aria-selected", "true");
      
      filterAndRender();
      updatePreview();
    });
    
    elements.grid.addEventListener("click", e => {
      const tile = e.target.closest(".bg-v2__tile");
      if (!tile) return;
      toggleSelection(parseInt(tile.dataset.id));
    });
    
    elements.grid.addEventListener("keydown", e => {
      const tile = e.target.closest(".bg-v2__tile");
      if (!tile) return;
      
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        toggleSelection(parseInt(tile.dataset.id));
      } else if (e.key === "Escape") {
        tile.blur();
      } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        const next = tile.nextElementSibling;
        if (next && next.classList.contains("bg-v2__tile")) {
          next.focus();
        }
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        const prev = tile.previousElementSibling;
        if (prev && prev.classList.contains("bg-v2__tile")) {
          prev.focus();
        }
      }
    });
    
    elements.selectedList.addEventListener("click", e => {
      const btn = e.target.closest("button[data-id]");
      if (!btn) return;
      toggleSelection(parseInt(btn.dataset.id));
    });
    
    elements.multiToggle.addEventListener("change", e => {
      state.multiSelect = e.target.checked;
      if (!state.multiSelect && state.selectedIds.length > 1) {
        state.selectedIds = [state.selectedIds[0]];
        filterAndRender();
        updateSelected();
        updatePreview();
      }
      saveState();
    });
    
    elements.carouselPrev.addEventListener("click", () => navigateCarousel(-1));
    elements.carouselNext.addEventListener("click", () => navigateCarousel(1));
    
    document.addEventListener("keydown", e => {
      if (document.activeElement === elements.previewImg || 
          elements.container.contains(document.activeElement)) {
        if (e.key === "ArrowLeft") {
          navigateCarousel(-1);
        } else if (e.key === "ArrowRight") {
          navigateCarousel(1);
        }
      }
    });
    
    elements.backBtn.addEventListener("click", () => {
      showScreen(homeScreen);
    });
    
    elements.nextBtn.addEventListener("click", () => {
      if (state.selectedIds.length === 0) return;
      console.log('✅ Selected backgrounds:', state.selectedIds);
      // Navigate to next screen (to be built)
      window.dispatchEvent(new CustomEvent("kiosk:navigate", {
        detail: { to: "selfie" }
      }));
    });
  }

  
  
  return { init };
})();


console.log('✅ FSU Kiosk Ready!');

