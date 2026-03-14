// =============================================
// AI Tools FAQ — Application Logic
// =============================================

(function () {
  'use strict';

  // --- DOM References ---
  var hamburgerBtn = document.getElementById('hamburgerBtn');
  var sidebar = document.getElementById('sidebar');
  var sidebarOverlay = document.getElementById('sidebarOverlay');
  var headerNavLabel = document.getElementById('headerNavLabel');
  var scrollTopBtn = document.getElementById('scrollTopBtn');
  var views = document.querySelectorAll('.view');
  var sidebarLinks = document.querySelectorAll('.sidebar-nav a');

  // --- Sidebar Toggle ---
  function openSidebar() {
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
    hamburgerBtn.classList.add('active');
    hamburgerBtn.setAttribute('aria-label', 'Close navigation menu');
  }

  function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-label', 'Open navigation menu');
  }

  function toggleSidebar() {
    if (sidebar.classList.contains('active')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }

  hamburgerBtn.addEventListener('click', toggleSidebar);
  sidebarOverlay.addEventListener('click', closeSidebar);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebar.classList.contains('active')) {
      closeSidebar();
    }
  });


  // --- SPA Navigation ---
  function switchView(viewId) {
    views.forEach(function (v) {
      v.classList.remove('active');
    });
    var target = document.getElementById('view-' + viewId);
    if (target) {
      target.classList.add('active');
    }

    sidebarLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('data-view') === viewId) {
        link.classList.add('active');
      }
    });

    var labels = { faq: 'FAQ', dictionary: 'Dictionary' };
    headerNavLabel.textContent = labels[viewId] || viewId;

    closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  sidebarLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var viewId = this.getAttribute('data-view');
      switchView(viewId);
    });
  });


  // --- FAQ Accordion ---
  var faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-question');
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');

      // Close all others
      faqItems.forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });


  // --- FAQ Filter + Search ---
  var faqSearch = document.getElementById('faqSearch');
  var faqList = document.getElementById('faqList');
  var faqSearchCount = document.getElementById('faqSearchCount');
  var noResults = document.getElementById('noResults');
  var filterChips = document.querySelectorAll('.filter-chip');
  var activeFilter = 'all';

  function applyFaqFilters() {
    var query = faqSearch.value.toLowerCase().trim();
    var faqEntries = faqList.querySelectorAll('.faq-item');
    var visibleCount = 0;
    var totalCount = faqEntries.length;

    faqEntries.forEach(function (item) {
      var category = item.getAttribute('data-category') || '';
      var questionText = item.querySelector('.faq-question-text').textContent.toLowerCase();
      var answerText = item.querySelector('.faq-answer-inner').textContent.toLowerCase();
      var keywords = (item.getAttribute('data-keywords') || '').toLowerCase();
      var searchText = questionText + ' ' + answerText + ' ' + keywords;

      var matchesFilter = (activeFilter === 'all') || (category === activeFilter);
      var matchesSearch = (query === '') || (searchText.indexOf(query) !== -1);

      if (matchesFilter && matchesSearch) {
        item.style.display = '';
        visibleCount++;
      } else {
        item.style.display = 'none';
        item.classList.remove('open');
      }
    });

    // Update count text
    if (query === '' && activeFilter === 'all') {
      faqSearchCount.textContent = 'Showing all ' + totalCount + ' questions';
    } else if (activeFilter !== 'all' && query === '') {
      faqSearchCount.textContent = visibleCount + ' question' + (visibleCount !== 1 ? 's' : '') + ' in ' + activeFilter;
    } else {
      faqSearchCount.textContent = visibleCount + ' of ' + totalCount + ' questions';
    }

    // No results state
    noResults.style.display = visibleCount === 0 ? '' : 'none';
  }

  // Search input handler
  faqSearch.addEventListener('input', applyFaqFilters);

  // Filter chip click handlers
  filterChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      // Update active state
      filterChips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');

      activeFilter = chip.getAttribute('data-filter');
      applyFaqFilters();
    });
  });


  // --- Dictionary Search ---
  var dictSearch = document.getElementById('dictSearch');
  var dictList = document.getElementById('dictList');
  var dictSearchCount = document.getElementById('dictSearchCount');
  var dictNoResults = document.getElementById('dictNoResults');

  dictSearch.addEventListener('input', function () {
    var query = this.value.toLowerCase().trim();
    var dictEntries = dictList.querySelectorAll('.dict-item');
    var visibleCount = 0;

    dictEntries.forEach(function (item) {
      var term = item.querySelector('.dict-term').textContent.toLowerCase();
      var def = item.querySelector('.dict-definition').textContent.toLowerCase();
      var keywords = (item.getAttribute('data-keywords') || '').toLowerCase();
      var searchText = term + ' ' + def + ' ' + keywords;

      if (query === '' || searchText.indexOf(query) !== -1) {
        item.style.display = '';
        visibleCount++;
      } else {
        item.style.display = 'none';
      }
    });

    if (query === '') {
      dictSearchCount.textContent = 'Showing all ' + dictEntries.length + ' terms';
    } else {
      dictSearchCount.textContent = visibleCount + ' of ' + dictEntries.length + ' terms';
    }

    dictNoResults.style.display = visibleCount === 0 ? '' : 'none';
  });


  // --- Scroll to Top ---
  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

})();
