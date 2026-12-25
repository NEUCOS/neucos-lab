/* 研究生培养成果板块 · 渲染逻辑
   依赖：student_pubs.data.js（STUDENT_PUBS_DATA / STUDENT_PUBS_STATS）
   说明：动态生成的元素一律使用 style.css 中的 .sp-* 自定义类，
         不依赖 Tailwind Play CDN 对动态节点的重新编译。 */
(function () {
  'use strict';
  var S = window.STUDENT_PUBS_STATS, D = window.STUDENT_PUBS_DATA;
  if (!S || !D) return;

  var state = { q: '', degree: 'all', status: 'grad', range: 'recent', onlyFirst: false, limit: 20 };

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function $(id) { return document.getElementById(id); }

  function setStats() {
    var map = {
      spStatTotal: S.total, spStatGraduated: S.graduated,
      spStatAnyPct: S.recentAnyPct + '%', spStatFirstPct: S.recentFirstPct + '%',
      spStatPubs: S.pubsTouched, spStatFirst: S.firstAuthorTotal,
      spRecentN: S.recentGradMaster, spRecentAny: S.recentWithAny,
      spRecentFirst: S.recentWithFirst, spSince: S.since, spAsOf: S.asOf
    };
    Object.keys(map).forEach(function (k) { if ($(k)) $(k).textContent = map[k]; });
  }

  function renderTrend() {
    var byYear = {}, seen = {};
    D.forEach(function (d) {
      d.p.forEach(function (p) {
        var key = p.y + '|' + p.t;
        if (seen[key]) return;
        seen[key] = 1;
        byYear[p.y] = (byYear[p.y] || 0) + 1;
      });
    });
    var years = Object.keys(byYear).sort();
    if (!years.length) return;
    var max = Math.max.apply(null, years.map(function (y) { return byYear[y]; }));
    var host = $('spTrend');
    if (!host) return;
    host.innerHTML = years.map(function (y) {
      var h = Math.max(6, Math.round(70 * byYear[y] / max));
      return '<div class="sp-trend-col" title="' + y + ' 年：' + byYear[y] + ' 篇研究生署名论文">' +
        '<div class="sp-trend-num">' + byYear[y] + '</div>' +
        '<div class="sp-trend-bar" style="height:' + h + 'px"></div>' +
        '<div class="sp-trend-year">' + y.slice(2) + '</div></div>';
    }).join('');
  }

  function filtered() {
    return D.filter(function (d) {
      if (state.q && d.n.indexOf(state.q) < 0) return false;
      if (state.degree !== 'all' && d.d !== state.degree) return false;
      if (state.status === 'grad' && d.st !== '已毕业') return false;
      if (state.status === 'ongoing' && d.st === '已毕业') return false;
      if (state.range === 'recent' && (!d.g || parseInt(d.g, 10) < S.since)) return false;
      if (state.onlyFirst && !d.p.some(function (x) { return x.f; })) return false;
      return true;
    }).sort(function (a, b) {
      var gd = (b.g || '').localeCompare(a.g || '');
      if (gd) return gd;
      // 同年级内：有署名论文的排前面，其中第一作者的更靠前
      var ha = a.p.length ? 1 : 0, hb = b.p.length ? 1 : 0;
      if (ha !== hb) return hb - ha;
      var fa = a.p.some(function (x) { return x.f; }) ? 1 : 0;
      var fb = b.p.some(function (x) { return x.f; }) ? 1 : 0;
      if (fa !== fb) return fb - fa;
      return a.n.localeCompare(b.n, 'zh');
    });
  }

  function pubItem(p) {
    var doi = p.doi ? '<a class="sp-doi" href="https://doi.org/' + encodeURI(p.doi) +
      '" target="_blank" rel="noopener noreferrer">DOI ↗</a>' : '';
    var flagText = p.f === 2 ? '共同一作' : (p.f ? '第一作者' : '共同署名');
    return '<li class="sp-pub-item">' +
      '<span class="sp-pub-flag ' + (p.f ? 'is-first' : '') + '">' + flagText + '</span>' +
      '<div class="sp-pub-body"><div class="sp-pub-title">' + esc(p.t) + '</div>' +
      '<div class="sp-pub-meta">' + esc(p.j) + ' · ' + p.y + ' ' + doi + '</div></div></li>';
  }

  function card(d) {
    var firsts = d.p.filter(function (x) { return x.f; });
    var rep = firsts[0] || d.p[0];
    var repLabel = rep && rep.f === 2 ? '代表作（共同一作）' : (rep && rep.f ? '代表作（第一作者）' : '代表作');
    var tags = '';
    if (firsts.length) tags += '<span class="sp-tag is-first">第一作者 ' + firsts.length + ' 篇</span>';
    if (d.p.length) tags += '<span class="sp-tag is-co">署名 ' + d.p.length + ' 篇</span>';
    var emptyMsg = '';
    if (!d.p.length) {
      var gg = parseInt(d.g, 10) || 0;
      if (d.st !== '已毕业') {
        tags = '<span class="sp-tag is-ongoing">在读 · 成果积累中</span>';
        emptyMsg = '该生目前在读，署名成果尚在投稿与整理中，暂无论著库可核验记录。';
      } else if (gg && gg < 2014) {
        tags = '<span class="sp-tag is-empty">早期论文未被本库收录</span>';
        emptyMsg = '该生毕业较早，其在学期间的论文未被本论著库完整收录，不代表未发表成果。';
      } else {
        tags = '<span class="sp-tag is-empty">暂无论著库收录记录</span>';
        emptyMsg = '本论著库中暂无该生可核验的署名记录，欢迎来信补充。';
      }
    }

    var repHtml = rep
      ? '<div class="sp-rep"><span class="sp-rep-label">' + repLabel + '</span>' +
        '<span class="sp-rep-title">' + esc(rep.t) + '</span>' +
        '<span class="sp-rep-meta">' + esc(rep.j) + ' · ' + rep.y + '</span>' +
        (rep.doi ? '<a class="sp-doi" href="https://doi.org/' + encodeURI(rep.doi) +
          '" target="_blank" rel="noopener noreferrer">DOI ↗</a>' : '') + '</div>'
      : '<div class="sp-rep sp-rep-empty">' + emptyMsg + '</div>';

    var detail = d.p.length
      ? '<details class="sp-details"><summary>查看全部 ' + d.p.length + ' 篇署名论文</summary>' +
        '<ul class="sp-pub-list">' + d.p.map(pubItem).join('') + '</ul></details>'
      : '';

    return '<div class="sp-card">' +
      '<div class="sp-card-head">' +
        '<div class="sp-person"><span class="sp-grade">' + esc(d.g) + ' 级</span>' +
          '<span class="sp-name">' + esc(d.n) + '</span>' +
          '<span class="sp-degree">' + esc(d.d) + '</span>' +
          '<span class="sp-status ' + (d.st === '已毕业' ? 'is-grad' : '') + '">' + esc(d.st) + '</span>' +
        '</div><div class="sp-tags">' + tags + '</div></div>' +
      repHtml + detail + '</div>';
  }

  function render() {
    var rows = filtered(), shown = rows.slice(0, state.limit), groups = {}, order = [];
    shown.forEach(function (d) {
      var g = d.g || '未标注';
      if (!groups[g]) { groups[g] = []; order.push(g); }
      groups[g].push(d);
    });
    var html = order.map(function (g) {
      return '<div class="sp-group"><div class="sp-group-title"><span>' + esc(g) + ' 级</span>' +
        '<span class="sp-group-count">' + groups[g].length + ' 人</span></div>' +
        groups[g].map(card).join('') + '</div>';
    }).join('');
    if (!html) html = '<div class="sp-noresult">没有符合条件的研究生，试试放宽筛选条件。</div>';
    $('spList').innerHTML = html;
    $('spResultCount').textContent = '共 ' + rows.length + ' 人符合条件 · 已显示 ' + shown.length + ' 人';
    var more = $('spLoadMore');
    if (more) more.style.display = shown.length < rows.length ? 'inline-flex' : 'none';
  }

  function bind() {
    var q = $('spSearch');
    if (q) q.addEventListener('input', function () { state.q = q.value.trim(); state.limit = 20; render(); });

    document.querySelectorAll('.sp-fbtn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-key'), val = btn.getAttribute('data-val');
        state[key] = val; state.limit = 20;
        document.querySelectorAll('.sp-fbtn[data-key="' + key + '"]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        render();
      });
    });
    var of = $('spOnlyFirst');
    if (of) of.addEventListener('change', function () {
      state.onlyFirst = of.checked; state.limit = 20; render();
    });
    var more = $('spLoadMore');
    if (more) more.addEventListener('click', function () { state.limit += 20; render(); });
  }

  function init() {
    setStats(); renderTrend(); bind(); render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
