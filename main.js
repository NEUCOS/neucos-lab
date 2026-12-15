// Main interactive logic for Prof. Hongbin Sun's Group Website
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    // Close mobile menu on click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
  }

  // Publication state
  let currentCategory = 'representative'; // default to representative
  let currentYear = 'all';
  let searchQuery = '';
  let visibleCount = 15;

  const pubListContainer = document.getElementById('publicationList');
  const pubCountBadge = document.getElementById('pubCountBadge');
  const loadMoreBtn = document.getElementById('loadMorePubsBtn');
  const searchInput = document.getElementById('pubSearchInput');

  // Filter buttons
  const catButtons = document.querySelectorAll('.cat-filter-btn');
  const yearButtons = document.querySelectorAll('.year-filter-btn');

  function renderPublications() {
    if (!pubListContainer || typeof PUBLICATIONS_DATA === 'undefined') return;

    // Filter
    let filtered = PUBLICATIONS_DATA.filter(p => {
      // Category filter
      if (currentCategory === 'representative') {
        if (!p.representative) return false;
      } else if (currentCategory !== 'all') {
        if (p.category !== currentCategory) return false;
      }

      // Year filter
      if (currentYear !== 'all') {
        if (p.year !== currentYear) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const fullText = (p.title + ' ' + p.author + ' ' + p.journal + ' ' + p.year).toLowerCase();
        if (!fullText.includes(q)) return false;
      }

      return true;
    });

    pubCountBadge.textContent = `共 ${filtered.length} 篇`;

    const slice = filtered.slice(0, visibleCount);
    if (slice.length === 0) {
      pubListContainer.innerHTML = `
        <div class="text-center py-12 bg-white rounded-2xl border border-slate-200">
          <svg class="w-12 h-12 text-slate-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <p class="text-slate-500 font-medium">未找到符合条件的论文成果</p>
          <button id="resetPubFilter" class="mt-3 text-sm text-sky-600 hover:text-sky-700 font-medium">重置所有筛选条件</button>
        </div>
      `;
      document.getElementById('resetPubFilter')?.addEventListener('click', resetFilters);
      if (loadMoreBtn) loadMoreBtn.classList.add('hidden');
      return;
    }

    let html = '';
    slice.forEach((p, index) => {
      const isTop = p.representative;
      const doiLink = p.doi ? `https://doi.org/${p.doi}` : null;
      
      // Highlight author Sun, Hongbin
      let highlightedAuthors = p.author
        .replace(/(Sun,\s*Hong-?bin)/gi, '<strong class="text-sky-700 font-bold underline">$1*</strong>')
        .replace(/(孙宏滨)/g, '<strong class="text-sky-700 font-bold underline">孙宏滨*</strong>');

      html += `
        <div class="bg-white rounded-xl p-5 sm:p-6 border border-slate-200/80 hover-card transition-all">
          <div class="flex flex-wrap items-center gap-2 mb-2">
            <span class="px-2.5 py-0.5 text-xs font-bold rounded-full bg-slate-100 text-slate-700 font-mono">${p.year}</span>
            <span class="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-sky-50 text-sky-700 border border-sky-200/60">${p.journal}</span>
            ${isTop ? '<span class="px-2 py-0.5 text-xs font-bold rounded-full bg-amber-100 text-amber-800 flex items-center gap-1">★ 代表作 / Top</span>' : ''}
            <span class="text-xs text-slate-400 ml-auto">#${index + 1}</span>
          </div>
          
          <h4 class="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug hover:text-sky-700 transition">
            ${doiLink ? `<a href="${doiLink}" target="_blank" rel="noopener noreferrer">${p.title}</a>` : p.title}
          </h4>
          
          <p class="text-sm text-slate-600 mb-3 leading-relaxed">${highlightedAuthors}</p>
          
          <div class="flex flex-wrap items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-100 gap-3">
            <div class="flex items-center gap-4">
              ${p.volume ? `<span>Vol. ${p.volume}${p.issue ? ` (${p.issue})` : ''}</span>` : ''}
              ${p.pages ? `<span>pp. ${p.pages}</span>` : ''}
              ${p.doi ? `<span class="font-mono text-slate-400">DOI: ${p.doi}</span>` : ''}
            </div>
            
            <div class="flex items-center gap-2">
              ${p.abstract ? `
                <button onclick="viewAbstract(${p.id})" class="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium transition flex items-center gap-1">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  摘要详情
                </button>
              ` : ''}
              ${doiLink ? `
                <a href="${doiLink}" target="_blank" rel="noopener noreferrer" class="px-3 py-1 bg-sky-600 hover:bg-sky-700 text-white rounded-md font-medium transition flex items-center gap-1">
                  原文链接
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </a>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    });

    pubListContainer.innerHTML = html;

    // Load more button visibility
    if (loadMoreBtn) {
      if (filtered.length > visibleCount) {
        loadMoreBtn.classList.remove('hidden');
        loadMoreBtn.textContent = `加载更多成果 (剩余 ${filtered.length - visibleCount} 篇)`;
      } else {
        loadMoreBtn.classList.add('hidden');
      }
    }
  }

  function resetFilters() {
    currentCategory = 'representative';
    currentYear = 'all';
    searchQuery = '';
    visibleCount = 15;
    if (searchInput) searchInput.value = '';
    catButtons.forEach(b => {
      b.classList.toggle('active', b.dataset.cat === 'representative');
    });
    yearButtons.forEach(b => {
      b.classList.toggle('active', b.dataset.year === 'all');
    });
    renderPublications();
  }

  // Event Listeners for category buttons
  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      catButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.cat;
      visibleCount = 15;
      renderPublications();
    });
  });

  // Event Listeners for year buttons
  yearButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      yearButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentYear = btn.dataset.year;
      visibleCount = 15;
      renderPublications();
    });
  });

  // Search input debounce
  let searchTimeout;
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        searchQuery = e.target.value;
        visibleCount = 15;
        renderPublications();
      }, 250);
    });
  }

  // Load more
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      visibleCount += 15;
      renderPublications();
    });
  }

  // Initialize
  renderPublications();
});

// Modal for abstract
window.viewAbstract = function(id) {
  const paper = PUBLICATIONS_DATA.find(p => p.id === id);
  if (!paper) return;

  const modal = document.getElementById('abstractModal');
  const title = document.getElementById('modalPaperTitle');
  const authors = document.getElementById('modalPaperAuthors');
  const journal = document.getElementById('modalPaperJournal');
  const text = document.getElementById('modalPaperAbstract');
  const doiLink = document.getElementById('modalDoiLink');

  if (modal && title && text) {
    title.textContent = paper.title;
    authors.textContent = paper.author;
    journal.textContent = `${paper.journal} (${paper.year})${paper.volume ? `, Vol. ${paper.volume}` : ''}${paper.pages ? `, pp. ${paper.pages}` : ''}`;
    text.textContent = paper.abstract || '暂无摘要数据。请访问 DOI 页面查看全文。';
    if (doiLink) {
      if (paper.doi) {
        doiLink.href = `https://doi.org/${paper.doi}`;
        doiLink.style.display = 'inline-flex';
      } else {
        doiLink.style.display = 'none';
      }
    }
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
};

window.closeAbstractModal = function() {
  const modal = document.getElementById('abstractModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
};
