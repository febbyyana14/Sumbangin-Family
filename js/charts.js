/**
 * Sumbangin Family — Grafik SVG Murni (Zero CDN, Instan, Responsif)
 * 1. Pill Bar Chart (Statistik Bulanan: Menerima vs Memberi)
 * 2. Segmented Donut Chart (Analytics per Kategori Acara)
 */
window.Charts = (function () {
  var BULAN_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  var DONUT_COLORS = ['#00C4FF', '#FFB800', '#3F47D6', '#FF6B6B', '#10B981', '#8B5CF6'];

  function rpSingkat(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'jt';
    if (n >= 1000) return Math.round(n / 1000) + 'rb';
    return String(n);
  }

  function rpFull(n) {
    return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  }

  function renderBarChart(container, bulanan) {
    if (!container) return;
    var W = 540, H = 220, padL = 42, padR = 12, padT = 16, padB = 28;
    var chartW = W - padL - padR;
    var chartH = H - padT - padB;

    var maxVal = 100000;
    bulanan.forEach(function (b) {
      if (b.memberi > maxVal) maxVal = b.memberi;
      if (b.menerima > maxVal) maxVal = b.menerima;
    });
    // Bulatkan ke atas rapi
    var step = Math.pow(10, Math.floor(Math.log10(maxVal)));
    maxVal = Math.ceil(maxVal / step) * step;

    var svg = ['<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;overflow:visible;" role="img" aria-label="Grafik Statistik Bulanan">'];

    // Grid horizontal
    for (var g = 0; g <= 4; g++) {
      var y = padT + chartH - (chartH * g / 4);
      var val = (maxVal * g / 4);
      svg.push('<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="#F1F5F9" stroke-width="1"/>');
      svg.push('<text x="' + (padL - 8) + '" y="' + (y + 4) + '" text-anchor="end" fill="#94A3B8" font-size="10" font-weight="600">' + rpSingkat(val) + '</text>');
    }

    var colW = chartW / 12;
    bulanan.forEach(function (b, idx) {
      var cx = padL + idx * colW + colW / 2;
      var hTerima = Math.max(b.menerima > 0 ? 6 : 0, (b.menerima / maxVal) * chartH);
      var hBeri = Math.max(b.memberi > 0 ? 6 : 0, (b.memberi / maxVal) * chartH);

      // Bar Menerima (Royal Indigo)
      if (hTerima > 0) {
        svg.push('<rect x="' + (cx - 8) + '" y="' + (padT + chartH - hTerima) + '" width="7" height="' + hTerima + '" rx="3.5" fill="#3F47D6"><title>' + BULAN_SHORT[idx] + ' Menerima: ' + rpFull(b.menerima) + '</title></rect>');
      } else {
        svg.push('<rect x="' + (cx - 8) + '" y="' + (padT + chartH - 4) + '" width="7" height="4" rx="2" fill="#E2E8F0"/>');
      }

      // Bar Memberi (Bright Cyan)
      if (hBeri > 0) {
        svg.push('<rect x="' + (cx + 1) + '" y="' + (padT + chartH - hBeri) + '" width="7" height="' + hBeri + '" rx="3.5" fill="#00C4FF"><title>' + BULAN_SHORT[idx] + ' Memberi: ' + rpFull(b.memberi) + '</title></rect>');
      } else {
        svg.push('<rect x="' + (cx + 1) + '" y="' + (padT + chartH - 4) + '" width="7" height="4" rx="2" fill="#E2E8F0"/>');
      }

      svg.push('<text x="' + cx + '" y="' + (H - 8) + '" text-anchor="middle" fill="#64748B" font-size="10.5" font-weight="600">' + BULAN_SHORT[idx] + '</text>');
    });

    svg.push('</svg>');
    container.innerHTML = svg.join('');
  }

  function renderDonutChart(container, legendEl, kategoriList) {
    if (!container || !legendEl) return;
    var total = kategoriList.reduce(function (s, k) { return s + k.total; }, 0);

    if (total === 0) {
      container.innerHTML = '<svg viewBox="0 0 160 160" style="width:155px;height:155px;"><circle cx="80" cy="80" r="56" fill="none" stroke="#E2E8F0" stroke-width="18"/><text x="80" y="76" text-anchor="middle" fill="#64748B" font-size="11" font-weight="600">Total</text><text x="80" y="96" text-anchor="middle" fill="#1E293B" font-size="14" font-weight="800">Rp 0</text></svg>';
      legendEl.innerHTML = '<div style="font-size:13px;color:var(--muted);">Belum ada data nominal tahun ini.</div>';
      return;
    }

    var R = 56, C = 2 * Math.PI * R;
    var offset = 0;
    var svg = ['<svg viewBox="0 0 160 160" style="width:155px;height:155px;" role="img" aria-label="Grafik Kategori Acara">'];
    svg.push('<circle cx="80" cy="80" r="' + R + '" fill="none" stroke="#F1F5F9" stroke-width="18"/>');

    var legHtml = [];
    kategoriList.forEach(function (k, idx) {
      if (k.total <= 0) return;
      var pct = (k.total / total);
      var dash = Math.max(4, pct * C - 4);
      var color = DONUT_COLORS[idx % DONUT_COLORS.length];

      svg.push('<circle cx="80" cy="80" r="' + R + '" fill="none" stroke="' + color + '" stroke-width="18" stroke-linecap="round" stroke-dasharray="' + dash + ' ' + (C - dash) + '" stroke-dashoffset="' + (-offset) + '" transform="rotate(-90 80 80)"><title>' + k.nama + ': ' + rpFull(k.total) + ' (' + Math.round(pct * 100) + '%)</title></circle>');
      offset += pct * C;

      legHtml.push(
        '<div class="donut-row">' +
          '<div class="donut-row-left"><span class="legend-dot" style="background:' + color + '"></span><span><b>' + Math.round(pct * 100) + '%</b> ' + k.nama + '</span></div>' +
          '<span class="num-tab" style="color:var(--muted);font-size:12px;font-weight:600;">' + rpSingkat(k.total) + '</span>' +
        '</div>'
      );
    });

    svg.push('<text x="80" y="74" text-anchor="middle" fill="#64748B" font-size="11" font-weight="600">Total Tahun</text>');
    svg.push('<text x="80" y="95" text-anchor="middle" fill="#1E293B" font-size="14" font-weight="800">' + rpSingkat(total) + '</text>');
    svg.push('</svg>');

    container.innerHTML = svg.join('');
    legendEl.innerHTML = legHtml.join('');
  }

  return { renderBarChart: renderBarChart, renderDonutChart: renderDonutChart };
})();
