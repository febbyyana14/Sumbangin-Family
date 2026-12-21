/**
 * Sumbangin Family — Aplikasi Utama (SPA + Router Instan + 5 Modul Halaman)
 */
(function () {
  // ============================================
  // 1. IKON SVG INLINE (Zero CDN)
  // ============================================
  var SVG_PATHS = {
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    history: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    upRight: '<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>',
    downLeft: '<line x1="17" y1="7" x2="7" y2="17"/><polyline points="17 17 7 17 7 7"/>',
    gift: '<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'
  };

  function ico(name, size) {
    size = size || 18;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (SVG_PATHS[name] || '') + '</svg>';
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function rp(n) {
    return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function tglIndo(s) {
    var m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? (m[3] + ',' + m[2] + ',' + m[1]) : String(s || '');
  }

  function formatRibuan(val) {
    var digits = String(val == null ? '' : val).replace(/\D/g, '');
    if (!digits) return '';
    return Number(digits).toLocaleString('id-ID');
  }

  function parseRibuan(val) {
    var digits = String(val == null ? '' : val).replace(/\D/g, '');
    return digits ? Number(digits) : 0;
  }

  function tanggalSekarangIndo() {
    var d = new Date();
    var hari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][d.getDay()];
    var bln = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'][d.getMonth()];
    return hari + ', ' + d.getDate() + ' ' + bln + ' ' + d.getFullYear();
  }

  function toTitleCase(s) {
    return String(s || '').trim().replace(/\s+/g, ' ').replace(/\S+/g, function (w) {
      return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    });
  }

  function ketKontakText(obj) {
    if (!obj) return '';
    var ket = obj.Keterangan_Pembeda || obj.Alamat_atau_Keterangan || '';
    var alm = obj.Alamat || '';
    if (ket && alm) return ket + ' · ' + alm;
    return ket || alm;
  }

  function applyTheme(tema, uid) {
    var key = 'sumbangin_tema_' + (uid || (window.Sesi && Sesi.uid) || 'anon');
    if (!tema) {
      try { tema = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
    }
    tema = tema || { warna: 'indigo', mode: 'light' };
    var root = document.documentElement;
    if (tema.warna && tema.warna !== 'indigo') root.setAttribute('data-accent', tema.warna);
    else root.removeAttribute('data-accent');
    if (tema.mode === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    try { localStorage.setItem(key, JSON.stringify(tema)); } catch (e) {}
  }

  function avatarHtml(a) {
    var src = (a && (a.fotoBase64 || a.fotoUrl)) || '';
    if (src) return '<img src="' + esc(src) + '" alt="' + esc((a && a.nama) || 'Profil') + '">';
    return esc(((a && a.nama) || 'K').charAt(0).toUpperCase());
  }

  function getBranding() {
    var br = Sesi.boot && Sesi.boot.pengaturan && Sesi.boot.pengaturan.branding;
    if (!br) {
      try { br = JSON.parse(localStorage.getItem('sumbangin_branding') || 'null'); } catch (e) {}
    }
    return br || { namaWeb: 'Sumbangin Family', logoUrl: '' };
  }

  function applyBranding(br) {
    if (!br) return;
    var nama = br.namaWeb || 'Sumbangin Family';
    document.title = nama + ' — Catatan Sumbangan Keluarga';
    try { localStorage.setItem('sumbangin_branding', JSON.stringify(br)); } catch (e) {}
  }

  function logoHtml(br, iconSize) {
    var src = (br && (br.logoBase64 || br.logoUrl)) || '';
    if (src) return '<img src="' + esc(src) + '" alt="' + esc((br && br.namaWeb) || 'Logo') + '">';
    return ico('gift', iconSize || 22);
  }

  applyTheme();
  applyBranding(getBranding());

  // ============================================
  // 2. TOAST & MODAL
  // ============================================
  var Toast = {
    show: function (msg, type) {
      type = type || 'info';
      var root = document.getElementById('toast-root');
      if (!root) return;
      var el = document.createElement('div');
      el.className = 'toast ' + type;
      el.innerHTML = ico(type === 'ok' ? 'check' : type === 'err' ? 'x' : 'bell', 16) + '<span>' + esc(msg) + '</span>';
      root.appendChild(el);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3400);
    }
  };
  window.Toast = Toast;

  var Modal = {
    open: function (title, html) {
      var root = document.getElementById('modal-root');
      root.innerHTML =
        '<div class="modal-backdrop" id="modal-bd">' +
          '<div class="modal-box" role="dialog" aria-modal="true">' +
            '<div class="modal-head"><h3 style="font-size:18px;font-weight:800;">' + esc(title) + '</h3>' +
            '<button class="btn-icon btn-secondary" id="modal-close" aria-label="Tutup">' + ico('x', 18) + '</button></div>' +
            '<div>' + html + '</div>' +
          '</div>' +
        '</div>';
      document.getElementById('modal-close').onclick = Modal.close;
      document.getElementById('modal-bd').onclick = function (e) { if (e.target.id === 'modal-bd') Modal.close(); };
    },
    close: function () {
      var root = document.getElementById('modal-root');
      if (root) root.innerHTML = '';
    }
  };

  // ============================================
  // 3. ROUTER INSTAN (gas-scale-turbo2)
  // ============================================
  var Halaman = {};
  var HST = {};
  var Router = {
    seq: 0,
    aktifId: 'home',
    aktifQ: {},
    daftar: function (id, def) { Halaman[id] = def; },
    parseHash: function () {
      var h = (location.hash || '#/home').replace(/^#\/?/, '');
      var parts = h.split('?');
      var id = parts[0] || 'home';
      var q = {};
      if (parts[1]) {
        parts[1].split('&').forEach(function (kv) {
          var p = kv.split('=');
          if (p[0]) q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
        });
      }
      return { id: Halaman[id] ? id : 'home', q: q };
    },
    pergi: function (hash) {
      if (location.hash === hash) this.tampilkan();
      else location.hash = hash;
    },
    tampilkan: function (opts) {
      opts = opts || {};
      var parsed = this.parseHash();
      var id = parsed.id, q = parsed.q;
      var def = Halaman[id];
      if (!def) return;

      this.aktifId = id;
      this.aktifQ = q;
      this.updateNavActive(id);

      var wadah = document.getElementById('isi');
      if (!wadah) return;

      var mySeq = ++this.seq;
      var timerSkel = null;

      if (opts.muatUlang) {
        var cur = wadah.querySelector('.isi-hal');
        if (cur) cur.classList.add('memuat-ulang');
      } else {
        // Skeleton hanya muncul bila render > 90 ms (data cache tampil tanpa kedip)
        timerSkel = setTimeout(function () {
          if (mySeq === Router.seq) {
            wadah.innerHTML = '<div class="isi-hal">' + (def.skeleton ? def.skeleton() : '<div class="card"><div class="skeleton" style="height:180px;"></div></div>') + '</div>';
          }
        }, 90);
      }

      var el = document.createElement('div');
      el.className = 'isi-hal';
      var nantiFns = [];
      var ctx = {
        el: el,
        q: q,
        basi: function () { return mySeq !== Router.seq; },
        nanti: function (fn) { nantiFns.push(fn); }
      };

      Promise.resolve(def.render(ctx)).then(function () {
        clearTimeout(timerSkel);
        if (ctx.basi()) return;
        var scrollY = opts.diam ? window.scrollY : 0;
        wadah.innerHTML = '';
        wadah.appendChild(el);
        nantiFns.forEach(function (fn) { try { fn(); } catch (e) {} });
        if (opts.diam) window.scrollTo(0, scrollY);
      }, function (err) {
        clearTimeout(timerSkel);
        if (ctx.basi()) return;
        wadah.innerHTML = '<div class="card empty-state"><div class="empty-icon">' + ico('x', 24) + '</div><b>Gagal memuat halaman</b><p>' + esc(err.message) + '</p><button class="btn btn-primary" onclick="Router.tampilkan()">Coba Lagi</button></div>';
      });
    },
    segarkanDiam: debounce(function () {
      Router.tampilkan({ diam: true, muatUlang: true });
    }, 120),
    muatUlang: function () {
      this.tampilkan({ muatUlang: true });
    },
    updateNavActive: function (id) {
      document.querySelectorAll('[data-nav]').forEach(function (el) {
        el.classList.toggle('active', el.getAttribute('data-nav') === id);
      });
    }
  };
  window.Router = Router;

  // Prefetch per niat (kursor/sentuhan/fokus pada menu)
  var niatTerakhir = {};
  ['mouseover', 'touchstart', 'focusin'].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#/"]');
      if (!a) return;
      var id = a.getAttribute('href').slice(2).split(/[?\/]/)[0];
      var d = Halaman[id];
      if (!d || !d.muat || Date.now() - (niatTerakhir[id] || 0) < 30000) return;
      niatTerakhir[id] = Date.now();
      Data.prefetch(d.muat({}), true);
    }, { passive: true });
  });

  // ============================================
  // 4. MODAL RIWAYAT KONTAK (CEK BALASAN)
  // ============================================
  function bukaModalKontak(idKontak, namaFallback) {
    Modal.open('Riwayat Sumbangan Kontak', '<div class="skeleton" style="height:140px;"></div>');
    Promise.all([Q('kontak.list', {}), Q('transaksi.list', {})]).then(function (res) {
      var kontaks = res[0] || [];
      var txs = res[1] || [];
      var k = kontaks.filter(function (x) { return x.ID_Kontak === idKontak; })[0];
      var list = txs.filter(function (t) { return idKontak ? t.ID_Kontak === idKontak : t.Nama_Pihak === namaFallback; });

      var nama = k ? k.Nama_Pihak : (namaFallback || 'Kontak');
      var ket = ketKontakText(k);
      var memberiUang = k ? k.memberiUang : 0;
      var menerimaUang = k ? k.menerimaUang : 0;
      var belum = k ? k.belumDibalas : 0;

      var html =
        '<div style="display:grid;gap:14px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
            '<div><b style="font-size:17px;">' + esc(nama) + '</b>' + (ket ? '<div style="font-size:13px;color:var(--muted);">' + esc(ket) + ' · <span class="badge badge-neutral">' + esc(idKontak) + '</span></div>' : '') + '</div>' +
            (belum > 0 ? '<button class="btn btn-success btn-sm" id="btn-modal-balas">' + ico('check', 14) + ' Tandai Sudah Dibalas (' + belum + ')</button>' : '') +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
            '<div style="background:var(--coral-soft);color:var(--coral-ink);padding:12px;border-radius:14px;"><small style="font-size:11.5px;display:block;">Kita Memberi</small><b class="num-tab" style="font-size:16px;">' + rp(memberiUang) + '</b></div>' +
            '<div style="background:var(--cyan-soft);color:var(--primary-dark);padding:12px;border-radius:14px;"><small style="font-size:11.5px;display:block;">Kita Menerima</small><b class="num-tab" style="font-size:16px;">' + rp(menerimaUang) + '</b></div>' +
          '</div>' +
          '<div style="max-height:280px;overflow-y:auto;display:grid;gap:8px;">' +
            list.map(function (t) {
              var badge = t.Status_Balasan === 'Belum Dibalas' ? '<span class="badge badge-warn">Belum Dibalas</span>' : (t.Status_Balasan === 'Sudah Dibalas' ? '<span class="badge badge-ok">Sudah Dibalas</span>' : '');
              return '<div style="border:1px solid var(--border);border-radius:12px;padding:10px 12px;display:flex;justify-content:space-between;gap:10px;align-items:center;">' +
                '<div>' +
                  '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;"><span class="badge ' + (t.Arah === 'Memberi' ? 'badge-beri' : 'badge-terima') + '">' + esc(t.Arah) + '</span><b>' + esc(t.Kategori_Acara) + '</b> ' + badge + '</div>' +
                  '<small style="color:var(--muted);">' + esc(tglIndo(t.Tanggal)) + ' · Atas nama: ' + esc(t.Atas_Nama) + (t.Detail_Barang ? ' · ' + esc(t.Detail_Barang) : '') + '</small>' +
                '</div>' +
                '<div class="num-tab" style="font-weight:700;white-space:nowrap;">' + (Number(t.Nominal_Uang) > 0 ? rp(t.Nominal_Uang) : 'Barang') + '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
          '<div style="display:flex;justify-content:flex-end;gap:8px;">' +
            '<a href="#/catat?kontak=' + encodeURIComponent(idKontak || '') + '&arah=Memberi" class="btn btn-primary btn-sm" id="btn-modal-catat">' + ico('plus', 14) + ' Catat Balas Sumbangan</a>' +
          '</div>' +
        '</div>';

      Modal.open('Histori Timbal Balik', html);
      var btnCatat = document.getElementById('btn-modal-catat');
      if (btnCatat) btnCatat.onclick = function () { Modal.close(); };
      var btnBalas = document.getElementById('btn-modal-balas');
      if (btnBalas) {
        btnBalas.onclick = function () {
          btnBalas.disabled = true;
          T('transaksi.tandaiBalas', { ID_Kontak: idKontak, Status_Balasan: 'Sudah Dibalas' }, {
            sesudah: [['dash.data', {}], ['transaksi.list', {}], ['kontak.list', {}]]
          }).then(function () {
            Toast.show('Semua riwayat kontak ditandai Sudah Dibalas!', 'ok');
            Modal.close();
            Router.muatUlang();
          }, function (er) { Toast.show(er.message, 'err'); btnBalas.disabled = false; });
        };
      }
    });
  }

  // ============================================
  // 5. HALAMAN 1: DASHBOARD (HOME)
  // ============================================
  Router.daftar('home', {
    muat: function (q) {
      var th = (HST.home && HST.home.tahun) || String(new Date().getFullYear());
      return [['dash.data', { tahun: th }]];
    },
    skeleton: function () {
      return '<div class="dash-grid"><div class="dash-col"><div class="card skeleton" style="height:260px;"></div><div class="card skeleton" style="height:220px;"></div></div><div class="dash-col"><div class="skeleton" style="height:150px;border-radius:22px;"></div><div class="card skeleton" style="height:300px;"></div></div></div>';
    },
    render: function (ctx) {
      var tahun = (HST.home && HST.home.tahun) || String(new Date().getFullYear());
      return Q('dash.data', { tahun: tahun }).then(function (d) {
        if (ctx.basi() || !d) return;
        var curYear = new Date().getFullYear();
        var years = [curYear, curYear - 1, curYear - 2];

        var jam = new Date().getHours();
        var sapaan = jam < 11 ? 'Selamat Pagi' : jam < 15 ? 'Selamat Siang' : jam < 18 ? 'Selamat Sore' : 'Selamat Malam';
        var namaAktif = (Sesi.me && Sesi.me.nama) || 'Keluarga';

        var html =
          '<div style="margin-bottom:16px;">' +
            '<h1 style="font-size:22px;font-weight:800;letter-spacing:-0.02em;line-height:1.25;">' + sapaan + ', ' + esc(namaAktif) + '! 👋</h1>' +
            '<p style="font-size:13.5px;color:var(--muted);margin-top:2px;">' + esc(tanggalSekarangIndo()) + '</p>' +
          '</div>' +
          '<div class="topbar">' +
            '<div class="search-box">' + ico('search', 17) + '<input id="dash-search" type="search" placeholder="Cari nama kerabat atau tetangga..."></div>' +
            '<div class="topbar-actions">' +
              '<button class="btn btn-secondary btn-sm" id="btn-dash-refresh" title="Segarkan data">' + ico('refresh', 15) + '</button>' +
              '<a href="#/catat" class="btn btn-primary btn-sm">' + ico('plus', 15) + ' Catat Sumbangan</a>' +
            '</div>' +
          '</div>' +
          '<div class="dash-grid">' +
            '<div class="dash-col">' +
              '<div class="card">' +
                '<div class="card-head"><h2 class="card-title">Statistik Sumbangan</h2>' +
                  '<select id="dash-year" class="select" style="width:auto;height:34px;padding:0 12px;font-size:13px;font-weight:700;">' +
                    years.map(function (y) { return '<option value="' + y + '"' + (String(y) === String(d.tahun) ? ' selected' : '') + '>' + y + '</option>'; }).join('') +
                  '</select>' +
                '</div>' +
                '<div class="chart-legend">' +
                  '<span class="legend-item"><i class="legend-dot" style="background:var(--primary)"></i> Menerima</span>' +
                  '<span class="legend-item"><i class="legend-dot" style="background:var(--cyan)"></i> Memberi</span>' +
                '</div>' +
                '<div id="bar-chart-box"></div>' +
              '</div>' +
              '<div class="card">' +
                '<div class="card-head"><h2 class="card-title">Per Kategori Acara (' + esc(d.tahun) + ')</h2></div>' +
                '<div class="donut-wrap"><div id="donut-chart-box"></div><div class="donut-legend" id="donut-legend-box"></div></div>' +
              '</div>' +
            '</div>' +
            '<div class="dash-col">' +
              '<div class="hero-slider-wrap">' +
                '<div class="hero-slider" id="hero-slider">' +
                  '<div class="hero-card">' +
                    '<div class="hero-top"><span>Ringkasan Bulan Ini</span><span>' + esc(d.bulan + '/' + d.tahun) + '</span></div>' +
                    '<div class="hero-stats">' +
                      '<div class="hero-stat"><small>Total Memberi</small><b class="num-tab">' + rp(d.totBulan.memberi) + '</b></div>' +
                      '<div class="hero-stat"><small>Total Menerima</small><b class="num-tab">' + rp(d.totBulan.menerima) + '</b></div>' +
                    '</div>' +
                    '<div style="display:flex;justify-content:space-between;font-size:12px;opacity:0.9;border-top:1px solid rgba(255,255,255,0.2);padding-top:10px;position:relative;z-index:1;">' +
                      '<span>Barang Bulan Ini: <b>' + (d.totBulan.barangMemberi + d.totBulan.barangMenerima) + 'x</b></span>' +
                      '<span>Geser untuk lihat tahun →</span>' +
                    '</div>' +
                  '</div>' +
                  '<div class="hero-card slide-2">' +
                    '<div class="hero-top"><span>Ringkasan Tahun ' + esc(d.tahun) + '</span><span>Tahunan</span></div>' +
                    '<div class="hero-stats">' +
                      '<div class="hero-stat"><small>Memberi Setahun</small><b class="num-tab">' + rp(d.totTahun.memberi) + '</b></div>' +
                      '<div class="hero-stat"><small>Menerima Setahun</small><b class="num-tab">' + rp(d.totTahun.menerima) + '</b></div>' +
                    '</div>' +
                    '<div style="display:flex;justify-content:space-between;font-size:12px;opacity:0.9;border-top:1px solid rgba(255,255,255,0.2);padding-top:10px;position:relative;z-index:1;">' +
                      '<span>Selisih: <b class="num-tab">' + rp(d.totTahun.menerima - d.totTahun.memberi) + '</b></span>' +
                      '<span>← Geser →</span>' +
                    '</div>' +
                  '</div>' +
                  '<div class="hero-card slide-3">' +
                    '<div class="hero-top"><span>Sumbangan Barang &amp; Balasan</span><span>' + esc(d.bulan + '/' + d.tahun) + '</span></div>' +
                    '<div class="hero-stats">' +
                      '<div class="hero-stat"><small>Barang Memberi</small><b class="num-tab">' + d.totBulan.barangMemberi + 'x</b></div>' +
                      '<div class="hero-stat"><small>Barang Menerima</small><b class="num-tab">' + d.totBulan.barangMenerima + 'x</b></div>' +
                    '</div>' +
                    '<div style="display:flex;justify-content:space-between;font-size:12px;opacity:0.9;border-top:1px solid rgba(255,255,255,0.2);padding-top:10px;position:relative;z-index:1;">' +
                      '<span>Perlu Dibalas: <b>' + (d.belumBalas ? d.belumBalas.length : 0) + ' Kontak</b></span>' +
                      '<span>← Geser</span>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<div class="hero-dots" id="hero-dots">' +
                  '<button type="button" class="hero-dot active" data-slide="0" aria-label="Slide 1"></button>' +
                  '<button type="button" class="hero-dot" data-slide="1" aria-label="Slide 2"></button>' +
                  '<button type="button" class="hero-dot" data-slide="2" aria-label="Slide 3"></button>' +
                '</div>' +
              '</div>' +
              (d.belumBalas && d.belumBalas.length ? (
                '<div class="card" style="padding:16px 18px;border:1.5px solid #FDE047;background:#FFFBEB;">' +
                  '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
                    '<b style="font-size:14px;color:var(--amber-ink);">Perlu Dibalas (' + d.belumBalas.length + ' Kontak)</b>' +
                    '<a href="#/riwayat?status=Belum+Dibalas" style="font-size:12px;font-weight:700;color:var(--primary);">Lihat semua</a>' +
                  '</div>' +
                  '<div style="display:grid;gap:6px;">' +
                    d.belumBalas.slice(0, 3).map(function (b) {
                      return '<div class="tx-item" data-kontak="' + esc(b.ID_Kontak) + '" style="padding:6px 8px;background:#fff;">' +
                        '<div class="tx-info"><b>' + esc(b.Nama_Pihak) + '</b><small>' + esc(ketKontakText(b) || 'Kerabat') + '</small></div>' +
                        '<span class="badge badge-warn num-tab">' + (b.totalUang > 0 ? rp(b.totalUang) : b.jumlah + ' Barang') + '</span>' +
                      '</div>';
                    }).join('') +
                  '</div>' +
                '</div>'
              ) : '') +
              '<div class="card">' +
                '<div class="card-head"><h2 class="card-title">Transaksi Terbaru</h2><a href="#/riwayat" style="font-size:12.5px;font-weight:700;color:var(--primary);">Semua</a></div>' +
                (d.terbaru.length ? (
                  '<div class="tx-list">' +
                    d.terbaru.map(function (t) {
                      var isBeri = t.Arah === 'Memberi';
                      return '<div class="tx-item" data-kontak="' + esc(t.ID_Kontak) + '" data-nama="' + esc(t.Nama_Pihak) + '">' +
                        '<div class="tx-left">' +
                          '<div class="tx-icon ' + (isBeri ? 'beri' : 'terima') + '">' + ico(isBeri ? 'upRight' : 'downLeft', 18) + '</div>' +
                          '<div class="tx-info"><b>' + esc(t.Nama_Pihak) + '</b><small>' + esc(t.Kategori_Acara) + ' · ' + esc(tglIndo(t.Tanggal)) + '</small></div>' +
                        '</div>' +
                        '<div class="tx-amt num-tab ' + (isBeri ? 'minus' : 'plus') + '">' +
                          (Number(t.Nominal_Uang) > 0 ? (isBeri ? '- ' : '+ ') + rp(t.Nominal_Uang) : esc(t.Jenis_Sumbangan)) +
                        '</div>' +
                      '</div>';
                    }).join('') +
                  '</div>'
                ) : '<div class="empty-state"><div class="empty-icon">' + ico('gift', 24) + '</div><b>Belum ada transaksi</b><a href="#/catat" class="btn btn-primary btn-sm">+ Catat Sekarang</a></div>') +
              '</div>' +
            '</div>' +
          '</div>';

        ctx.el.innerHTML = html;

        ctx.nanti(function () {
          var slider = ctx.el.querySelector('#hero-slider');
          var dots = ctx.el.querySelectorAll('#hero-dots .hero-dot');
          if (slider && dots.length) {
            slider.addEventListener('scroll', function () {
              var idx = Math.round(slider.scrollLeft / Math.max(1, slider.clientWidth));
              dots.forEach(function (dt, i) { dt.classList.toggle('active', i === idx); });
            }, { passive: true });
            dots.forEach(function (dt) {
              dt.onclick = function () {
                var idx = Number(dt.getAttribute('data-slide'));
                slider.scrollTo({ left: idx * slider.clientWidth, behavior: 'smooth' });
              };
            });
          }

          Charts.renderBarChart(ctx.el.querySelector('#bar-chart-box'), d.bulanan);
          Charts.renderDonutChart(ctx.el.querySelector('#donut-chart-box'), ctx.el.querySelector('#donut-legend-box'), d.kategori);

          var inpSearch = ctx.el.querySelector('#dash-search');
          if (inpSearch) {
            inpSearch.addEventListener('keydown', function (e) {
              if (e.key === 'Enter' && inpSearch.value.trim()) {
                HST.riwayat = Object.assign({}, HST.riwayat || {}, { q: inpSearch.value.trim() });
                Router.pergi('#/riwayat');
              }
            });
          }

          var selYear = ctx.el.querySelector('#dash-year');
          if (selYear) {
            selYear.onchange = function () {
              HST.home = { tahun: selYear.value };
              Router.muatUlang();
            };
          }

          var btnRef = ctx.el.querySelector('#btn-dash-refresh');
          if (btnRef) {
            btnRef.onclick = function () {
              Q('dash.data', { tahun: d.tahun, _fresh: true }, { paksa: true }).then(function () {
                Router.muatUlang();
                Toast.show('Data diperbarui', 'ok');
              });
            };
          }

          ctx.el.querySelectorAll('[data-kontak]').forEach(function (item) {
            item.onclick = function () {
              bukaModalKontak(item.getAttribute('data-kontak'), item.getAttribute('data-nama'));
            };
          });
        });
      });
    }
  });

  // ============================================
  // 6. HALAMAN 2: CATAT SUMBANGAN (FORM CEPAT)
  // ============================================
  function kompresGambar(file) {
    return new Promise(function (resolve) {
      var reader = new FileReader();
      reader.onload = function (e) {
        var img = new Image();
        img.onload = function () {
          var maxW = 1000, w = img.width, h = img.height;
          if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
          var cv = document.createElement('canvas');
          cv.width = w; cv.height = h;
          cv.getContext('2d').drawImage(img, 0, 0, w, h);
          resolve(cv.toDataURL('image/jpeg', 0.75));
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  Router.daftar('catat', {
    muat: function () { return [['kontak.list', {}], ['transaksi.list', {}]]; },
    render: function (ctx) {
      return Promise.all([Q('kontak.list', {}), Q('transaksi.list', {})]).then(function (res) {
        if (ctx.basi()) return;
        var kontaks = res[0] || [];
        var txs = res[1] || [];
        var cfg = (Sesi.boot && Sesi.boot.pengaturan) || {
          kategori: ['Pernikahan', 'Kelahiran', 'Khitanan', 'Takziah', 'Lainnya'],
          atasNama: ['Bapak/Ibu', 'Keluarga Kecil', 'Anak']
        };

        var editTx = ctx.q.id ? txs.filter(function (t) { return t.ID_Transaksi === ctx.q.id; })[0] : null;
        var preKontak = ctx.q.kontak ? kontaks.filter(function (k) { return k.ID_Kontak === ctx.q.kontak; })[0] : null;

        var state = {
          ID_Transaksi: editTx ? editTx.ID_Transaksi : '',
          Arah: editTx ? editTx.Arah : (ctx.q.arah || 'Memberi'),
          Tanggal: editTx ? editTx.Tanggal : todayStr(),
          ID_Kontak: editTx ? editTx.ID_Kontak : (preKontak ? preKontak.ID_Kontak : ''),
          Nama_Pihak: editTx ? editTx.Nama_Pihak : (preKontak ? preKontak.Nama_Pihak : ''),
          Alamat: editTx ? (editTx.Alamat || '') : (preKontak ? (preKontak.Alamat || '') : ''),
          Keterangan_Pembeda: editTx ? (editTx.Keterangan_Pembeda || editTx.Alamat_atau_Keterangan || '') : (preKontak ? (preKontak.Keterangan_Pembeda || preKontak.Alamat_atau_Keterangan || '') : ''),
          Atas_Nama: editTx ? editTx.Atas_Nama : (cfg.atasNama[0] || 'Keluarga Kecil'),
          Kategori_Acara: editTx ? editTx.Kategori_Acara : (cfg.kategori[0] || 'Pernikahan'),
          Jenis_Sumbangan: editTx ? editTx.Jenis_Sumbangan : 'Uang',
          Nominal_Uang: editTx ? editTx.Nominal_Uang : '',
          Detail_Barang: editTx ? editTx.Detail_Barang : '',
          Status_Balasan: editTx ? editTx.Status_Balasan : '',
          Catatan: editTx ? editTx.Catatan : '',
          Link_Bukti: editTx ? editTx.Link_Bukti : '',
          fotoBase64: '',
          tandaiSudahDibalas: true
        };

        ctx.el.innerHTML =
          '<div class="card form-card">' +
            '<div class="card-head"><h2 class="card-title">' + (editTx ? 'Edit Catatan Sumbangan' : 'Catat Sumbangan Baru') + '</h2><a href="#/home" class="btn btn-secondary btn-sm">Kembali</a></div>' +
            '<div class="arah-toggle">' +
              '<button type="button" class="arah-btn beri' + (state.Arah === 'Memberi' ? ' active' : '') + '" data-arah="Memberi">' + ico('upRight', 17) + ' Memberi (Keluar)</button>' +
              '<button type="button" class="arah-btn terima' + (state.Arah === 'Menerima' ? ' active' : '') + '" data-arah="Menerima">' + ico('downLeft', 17) + ' Menerima (Masuk)</button>' +
            '</div>' +
            '<div id="balas-banner-slot"></div>' +
            '<form id="form-catat" class="form-grid" novalidate>' +
              '<div class="field"><label>Tanggal</label><input class="input" type="date" id="f-tgl" value="' + esc(state.Tanggal) + '"></div>' +
              '<div class="field"><label>Nama Pihak *</label><input class="input" type="text" id="f-nama" placeholder="Ketik nama kerabat/tetangga..." value="' + esc(state.Nama_Pihak) + '" autocomplete="off"><div id="ac-box" class="ac-list" style="display:none;"></div><span class="field-err" id="err-nama"></span></div>' +
              '<div class="field"><label>Alamat</label><input class="input" type="text" id="f-alamat" placeholder="Misal: Jl. Melati RT 02, Blok C4..." value="' + esc(state.Alamat) + '"></div>' +
              '<div class="field"><label>Hubungan</label><input class="input" type="text" id="f-ket" placeholder="Misal: Tetangga, Teman Kantor, Sepupu..." value="' + esc(state.Keterangan_Pembeda) + '"></div>' +
              '<div class="field full"><label>Atas Nama (Keluarga)</label><div class="chip-group" id="chips-atas">' +
                cfg.atasNama.map(function (a) { return '<button type="button" class="chip' + (state.Atas_Nama === a ? ' active' : '') + '" data-val="' + esc(a) + '">' + esc(a) + '</button>'; }).join('') +
              '</div></div>' +
              '<div class="field full"><label>Kategori Acara</label><div class="chip-group" id="chips-kat">' +
                cfg.kategori.map(function (k) { return '<button type="button" class="chip' + (state.Kategori_Acara === k ? ' active' : '') + '" data-val="' + esc(k) + '">' + esc(k) + '</button>'; }).join('') +
              '</div></div>' +
              '<div class="field full"><label>Jenis Sumbangan</label><div class="chip-group" id="chips-jenis">' +
                ['Uang', 'Barang/Sembako', 'Uang & Barang'].map(function (j) { return '<button type="button" class="chip' + (state.Jenis_Sumbangan === j ? ' active' : '') + '" data-val="' + esc(j) + '">' + esc(j) + '</button>'; }).join('') +
              '</div></div>' +
              '<div class="field" id="wrap-uang"><label>Nominal Uang (Rp)</label><input class="input num-tab" type="text" inputmode="numeric" id="f-uang" placeholder="0" value="' + esc(formatRibuan(state.Nominal_Uang)) + '"><div class="chip-group" id="chips-nominal" style="margin-top:4px;">' +
                [50000, 100000, 150000, 200000, 500000].map(function (n) { return '<button type="button" class="chip" style="padding:4px 10px;font-size:12px;" data-nom="' + n + '">' + formatRibuan(n) + '</button>'; }).join('') +
              '</div></div>' +
              '<div class="field" id="wrap-barang"><label>Detail Barang / Sembako</label><input class="input" type="text" id="f-barang" placeholder="Misal: Beras 5kg, Gula 2kg" value="' + esc(state.Detail_Barang) + '"></div>' +
              '<div class="field full"><label>Catatan Tambahan</label><input class="input" type="text" id="f-catatan" placeholder="Opsional..." value="' + esc(state.Catatan) + '"></div>' +
              '<div class="field full"><label>Foto Bukti (Opsional)</label>' +
                '<div class="dropzone" id="dz-foto"><input type="file" id="f-foto" accept="image/*" style="display:none;">' + ico('camera', 22) + '<span style="font-size:13px;color:var(--muted);">Ketuk untuk ambil foto atau pilih dari galeri</span><img id="img-preview" class="preview-img" style="display:' + (state.Link_Bukti ? 'block' : 'none') + ';" src="' + esc(state.Link_Bukti) + '"></div>' +
              '</div>' +
              '<div class="field full" style="display:flex;justify-content:flex-end;gap:10px;margin-top:6px;">' +
                '<a href="#/home" class="btn btn-secondary">Batal</a>' +
                '<button type="submit" class="btn btn-primary" id="btn-simpan">' + ico('check', 16) + ' Simpan Catatan</button>' +
              '</div>' +
            '</form>' +
          '</div>';

        ctx.nanti(function () {
          var elForm = ctx.el.querySelector('#form-catat');
          var elNama = ctx.el.querySelector('#f-nama');
          var elAlamat = ctx.el.querySelector('#f-alamat');
          var elKet = ctx.el.querySelector('#f-ket');
          var acBox = ctx.el.querySelector('#ac-box');

          [elNama, elAlamat, elKet].forEach(function (inp) {
            inp.addEventListener('blur', function () {
              if (inp.value) inp.value = toTitleCase(inp.value);
            });
          });

          function updateJenisVisibility() {
            ctx.el.querySelector('#wrap-uang').style.display = state.Jenis_Sumbangan === 'Barang/Sembako' ? 'none' : 'grid';
            ctx.el.querySelector('#wrap-barang').style.display = state.Jenis_Sumbangan === 'Uang' ? 'none' : 'grid';
          }

          function updateBalasBanner() {
            var slot = ctx.el.querySelector('#balas-banner-slot');
            if (state.Arah !== 'Memberi' || !state.ID_Kontak) { slot.innerHTML = ''; return; }
            var k = kontaks.filter(function (x) { return x.ID_Kontak === state.ID_Kontak; })[0];
            if (!k || !k.belumDibalas) { slot.innerHTML = ''; return; }
            slot.innerHTML =
              '<div class="balas-banner">' +
                '<div><b>' + esc(k.Nama_Pihak) + ' memiliki ' + k.belumDibalas + ' riwayat "Belum Dibalas"</b><small>Total pernah menerima dari beliau: ' + rp(k.menerimaUang) + '</small></div>' +
                '<label style="display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;cursor:pointer;"><input type="checkbox" id="chk-balas"' + (state.tandaiSudahDibalas ? ' checked' : '') + '> Tandai Sudah Dibalas otomatis</label>' +
              '</div>';
            ctx.el.querySelector('#chk-balas').onchange = function (e) { state.tandaiSudahDibalas = e.target.checked; };
          }

          updateJenisVisibility();
          updateBalasBanner();

          ctx.el.querySelectorAll('.arah-btn').forEach(function (b) {
            b.onclick = function () {
              state.Arah = b.getAttribute('data-arah');
              ctx.el.querySelectorAll('.arah-btn').forEach(function (x) { x.classList.remove('active'); });
              b.classList.add('active');
              updateBalasBanner();
            };
          });

          function bindChips(id, key, onChange) {
            ctx.el.querySelectorAll('#' + id + ' .chip').forEach(function (c) {
              c.onclick = function () {
                state[key] = c.getAttribute('data-val');
                ctx.el.querySelectorAll('#' + id + ' .chip').forEach(function (x) { x.classList.remove('active'); });
                c.classList.add('active');
                if (onChange) onChange();
              };
            });
          }
          bindChips('chips-atas', 'Atas_Nama');
          bindChips('chips-kat', 'Kategori_Acara');
          bindChips('chips-jenis', 'Jenis_Sumbangan', updateJenisVisibility);

          var elUang = ctx.el.querySelector('#f-uang');
          elUang.oninput = function () {
            elUang.value = formatRibuan(elUang.value);
          };
          ctx.el.querySelectorAll('#chips-nominal .chip').forEach(function (c) {
            c.onclick = function () {
              elUang.value = formatRibuan(c.getAttribute('data-nom'));
            };
          });

          elNama.oninput = function () {
            state.ID_Kontak = '';
            updateBalasBanner();
            var val = elNama.value.trim().toLowerCase();
            if (!val) { acBox.style.display = 'none'; return; }
            var matches = kontaks.filter(function (k) {
              return k.Nama_Pihak.toLowerCase().indexOf(val) > -1 || ketKontakText(k).toLowerCase().indexOf(val) > -1;
            }).slice(0, 6);
            if (!matches.length) { acBox.style.display = 'none'; return; }
            acBox.innerHTML = matches.map(function (k) {
              var sub = ketKontakText(k);
              return '<div class="ac-item" data-id="' + esc(k.ID_Kontak) + '"><div><b>' + esc(k.Nama_Pihak) + '</b>' + (sub ? ' — <small>' + esc(sub) + '</small>' : '') + '</div>' +
                (k.belumDibalas ? '<span class="badge badge-warn">Belum Dibalas</span>' : '<span class="badge badge-neutral">' + esc(k.ID_Kontak) + '</span>') + '</div>';
            }).join('');
            acBox.style.display = 'block';
            acBox.querySelectorAll('.ac-item').forEach(function (it) {
              it.onclick = function () {
                var k = kontaks.filter(function (x) { return x.ID_Kontak === it.getAttribute('data-id'); })[0];
                if (k) {
                  state.ID_Kontak = k.ID_Kontak;
                  elNama.value = toTitleCase(k.Nama_Pihak);
                  elAlamat.value = toTitleCase(k.Alamat || '');
                  elKet.value = toTitleCase(k.Keterangan_Pembeda || k.Alamat_atau_Keterangan || '');
                  acBox.style.display = 'none';
                  updateBalasBanner();
                }
              };
            });
          };

          document.addEventListener('click', function (e) { if (e.target !== elNama) acBox.style.display = 'none'; });

          var dz = ctx.el.querySelector('#dz-foto');
          var inpFoto = ctx.el.querySelector('#f-foto');
          dz.onclick = function () { inpFoto.click(); };
          inpFoto.onchange = function () {
            if (inpFoto.files && inpFoto.files[0]) {
              kompresGambar(inpFoto.files[0]).then(function (b64) {
                state.fotoBase64 = b64;
                var img = ctx.el.querySelector('#img-preview');
                img.src = b64; img.style.display = 'block';
              });
            }
          };

          elForm.onsubmit = function (e) {
            e.preventDefault();
            var nama = elNama.value.trim();
            if (!nama) {
              ctx.el.querySelector('#err-nama').textContent = 'Nama pihak wajib diisi.';
              elNama.focus();
              return;
            }
            ctx.el.querySelector('#err-nama').textContent = '';

            var tglInp = ctx.el.querySelector('#f-tgl').value;
            var namaTitle = toTitleCase(nama);
            if (!state.ID_Transaksi) {
              var dobel = txs.filter(function (x) {
                if (x.Tanggal !== tglInp || x.Arah !== state.Arah) return false;
                if (state.ID_Kontak && x.ID_Kontak === state.ID_Kontak) return true;
                return String(x.Nama_Pihak || '').toLowerCase() === namaTitle.toLowerCase();
              })[0];
              if (dobel) {
                var ketDobel = Number(dobel.Nominal_Uang) > 0 ? rp(dobel.Nominal_Uang) : (dobel.Detail_Barang || dobel.Jenis_Sumbangan);
                if (!confirm('Hari ini sudah ada catatan ' + dobel.Arah + ' untuk ' + dobel.Nama_Pihak + ' oleh ' + dobel.Dicatat_Oleh + ' (' + ketDobel + ').\n\nTetap simpan catatan baru?')) {
                  return;
                }
              }
            }

            var btn = ctx.el.querySelector('#btn-simpan');
            btn.disabled = true; btn.textContent = 'Menyimpan...';

            var payload = {
              ID_Transaksi: state.ID_Transaksi,
              Tanggal: tglInp,
              Arah: state.Arah,
              ID_Kontak: state.ID_Kontak,
              Nama_Pihak: namaTitle,
              Alamat: toTitleCase(elAlamat.value),
              Keterangan_Pembeda: toTitleCase(elKet.value),
              Atas_Nama: state.Atas_Nama,
              Kategori_Acara: state.Kategori_Acara,
              Jenis_Sumbangan: state.Jenis_Sumbangan,
              Nominal_Uang: state.Jenis_Sumbangan === 'Barang/Sembako' ? 0 : parseRibuan(ctx.el.querySelector('#f-uang').value),
              Detail_Barang: state.Jenis_Sumbangan === 'Uang' ? '' : ctx.el.querySelector('#f-barang').value.trim(),
              Status_Balasan: (editTx && editTx.Arah === state.Arah) ? state.Status_Balasan : '',
              Catatan: ctx.el.querySelector('#f-catatan').value.trim(),
              Link_Bukti: state.Link_Bukti,
              fotoBase64: state.fotoBase64,
              tandaiSudahDibalas: state.tandaiSudahDibalas
            };

            var th = payload.Tanggal.slice(0, 4);
            T('transaksi.save', payload, {
              sesudah: [['dash.data', { tahun: th }], ['transaksi.list', {}], ['kontak.list', {}]]
            }).then(function (res) {
              var msg = 'Catatan berhasil disimpan!';
              if (res.ditandaiCount > 0) msg += ' (' + res.ditandaiCount + ' riwayat lama ditandai Sudah Dibalas)';
              Toast.show(msg, 'ok');
              Router.pergi('#/home');
            }, function (er) {
              Toast.show(er.message, 'err');
              btn.disabled = false; btn.innerHTML = ico('check', 16) + ' Simpan Catatan';
            });
          };
        });
      });
    }
  });

  // ============================================
  // 7. HALAMAN 3: RIWAYAT & CEK BALASAN
  // ============================================
  Router.daftar('riwayat', {
    muat: function () { return [['transaksi.list', {}]]; },
    render: function (ctx) {
      return Q('transaksi.list', {}).then(function (txs) {
        if (ctx.basi() || !txs) return;
        var f = HST.riwayat || {};
        if (ctx.q.status) f.status = ctx.q.status;
        var isAdmin = Sesi.me && Sesi.me.role === 'Admin';
        var cfg = (Sesi.boot && Sesi.boot.pengaturan) || { kategori: ['Pernikahan', 'Kelahiran', 'Khitanan', 'Takziah', 'Lainnya'], atasNama: ['Bapak/Ibu', 'Keluarga Kecil', 'Anak'] };
        var tahunSet = {};
        tahunSet[String(new Date().getFullYear())] = 1;
        txs.forEach(function (t) { if (t.Tanggal && t.Tanggal.length >= 4) tahunSet[t.Tanggal.slice(0, 4)] = 1; });
        var tahunList = Object.keys(tahunSet).sort(function (a, b) { return b.localeCompare(a); });
        var BULAN_LIST = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

        ctx.el.innerHTML =
          '<div class="card">' +
            '<div class="card-head">' +
              '<h2 class="card-title">Riwayat & Cek Balasan</h2>' +
              '<div style="display:flex;gap:8px;" class="no-print">' +
                '<button class="btn btn-secondary btn-sm" id="btn-csv">' + ico('download', 14) + ' CSV</button>' +
                '<button class="btn btn-secondary btn-sm" id="btn-pdf">' + ico('printer', 14) + ' PDF</button>' +
              '</div>' +
            '</div>' +
            '<div class="filter-bar no-print">' +
              '<input class="input" id="f-q" style="max-width:210px;" placeholder="Cari nama, alamat, barang..." value="' + esc(f.q || '') + '">' +
              '<select class="select" id="f-tahun" style="width:auto;"><option value="">Semua Tahun</option>' + tahunList.map(function (y) { return '<option value="' + y + '"' + (f.tahun === y ? ' selected' : '') + '>' + y + '</option>'; }).join('') + '</select>' +
              '<select class="select" id="f-bulan" style="width:auto;"><option value="">Semua Bulan</option>' + BULAN_LIST.map(function (b, i) { var mm = String(i + 1).padStart(2, '0'); return '<option value="' + mm + '"' + (f.bulan === mm ? ' selected' : '') + '>' + b + '</option>'; }).join('') + '</select>' +
              '<select class="select" id="f-arah" style="width:auto;"><option value="">Semua Arah</option><option value="Memberi"' + (f.arah === 'Memberi' ? ' selected' : '') + '>Memberi</option><option value="Menerima"' + (f.arah === 'Menerima' ? ' selected' : '') + '>Menerima</option></select>' +
              '<select class="select" id="f-kat" style="width:auto;"><option value="">Semua Acara</option>' + cfg.kategori.map(function (k) { return '<option value="' + esc(k) + '"' + (f.kat === k ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') + '</select>' +
              '<select class="select" id="f-status" style="width:auto;"><option value="">Semua Status</option><option value="Belum Dibalas"' + (f.status === 'Belum Dibalas' ? ' selected' : '') + '>Belum Dibalas</option><option value="Sudah Dibalas"' + (f.status === 'Sudah Dibalas' ? ' selected' : '') + '>Sudah Dibalas</option></select>' +
            '</div>' +
            '<div id="riwayat-table-box"></div>' +
          '</div>';

        ctx.nanti(function () {
          var filtered = [];
          function renderTable() {
            var q = (ctx.el.querySelector('#f-q').value || '').trim().toLowerCase();
            var tahunF = ctx.el.querySelector('#f-tahun').value;
            var bulanF = ctx.el.querySelector('#f-bulan').value;
            var arah = ctx.el.querySelector('#f-arah').value;
            var kat = ctx.el.querySelector('#f-kat').value;
            var status = ctx.el.querySelector('#f-status').value;
            HST.riwayat = { q: q, tahun: tahunF, bulan: bulanF, arah: arah, kat: kat, status: status };

            filtered = txs.filter(function (t) {
              if (tahunF && String(t.Tanggal || '').slice(0, 4) !== tahunF) return false;
              if (bulanF && String(t.Tanggal || '').slice(5, 7) !== bulanF) return false;
              if (arah && t.Arah !== arah) return false;
              if (kat && t.Kategori_Acara !== kat) return false;
              if (status && t.Status_Balasan !== status) return false;
              if (q) {
                var hay = (t.Nama_Pihak + ' ' + ketKontakText(t) + ' ' + t.Detail_Barang + ' ' + t.Atas_Nama).toLowerCase();
                if (hay.indexOf(q) === -1) return false;
              }
              return true;
            });

            var box = ctx.el.querySelector('#riwayat-table-box');
            if (!filtered.length) {
              box.innerHTML = '<div class="empty-state"><div class="empty-icon">' + ico('search', 24) + '</div><b>Tidak ada riwayat yang cocok</b><button class="btn btn-secondary btn-sm" id="btn-reset-f">Reset Filter</button></div>';
              box.querySelector('#btn-reset-f').onclick = function () {
                HST.riwayat = {};
                ctx.el.querySelector('#f-q').value = '';
                ctx.el.querySelector('#f-tahun').value = '';
                ctx.el.querySelector('#f-bulan').value = '';
                ctx.el.querySelector('#f-arah').value = '';
                ctx.el.querySelector('#f-kat').value = '';
                ctx.el.querySelector('#f-status').value = '';
                renderTable();
              };
              return;
            }

            var desktopTable =
              '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tanggal</th><th>Kontak</th><th>Arah & Acara</th><th>Atas Nama</th><th>Nominal / Barang</th><th>Status</th><th class="no-print">Aksi</th></tr></thead><tbody>' +
              filtered.map(function (t) {
                var stBadge = t.Status_Balasan === 'Belum Dibalas'
                  ? '<span class="badge badge-warn">Belum Dibalas</span>'
                  : (t.Status_Balasan === 'Sudah Dibalas' ? '<span class="badge badge-ok">Sudah Dibalas</span>' : '<span class="badge badge-neutral">-</span>');
                return '<tr>' +
                  '<td class="num-tab">' + esc(tglIndo(t.Tanggal)) + '</td>' +
                  '<td><a href="javascript:void(0)" class="lnk-kontak" data-id="' + esc(t.ID_Kontak) + '" data-nama="' + esc(t.Nama_Pihak) + '" style="font-weight:700;color:var(--primary);">' + esc(t.Nama_Pihak) + '</a>' +
                  (ketKontakText(t) ? '<div style="font-size:12px;color:var(--muted);">' + esc(ketKontakText(t)) + '</div>' : '') + '</td>' +
                  '<td><span class="badge ' + (t.Arah === 'Memberi' ? 'badge-beri' : 'badge-terima') + '">' + esc(t.Arah) + '</span> <span style="font-size:12.5px;">' + esc(t.Kategori_Acara) + '</span></td>' +
                  '<td>' + esc(t.Atas_Nama) + '<div style="font-size:11.5px;color:var(--muted);">Oleh: ' + esc(t.Dicatat_Oleh) + '</div></td>' +
                  '<td class="num-tab">' + (Number(t.Nominal_Uang) > 0 ? '<b>' + rp(t.Nominal_Uang) + '</b>' : '') + (t.Detail_Barang ? '<div style="font-size:12px;color:var(--muted);">' + esc(t.Detail_Barang) + '</div>' : '') + '</td>' +
                  '<td>' + stBadge + '</td>' +
                  '<td class="no-print" style="white-space:nowrap;">' +
                    (t.Link_Bukti ? '<button type="button" class="btn-icon btn-secondary btn-foto" data-foto="' + esc(t.Link_Bukti) + '" data-nama="' + esc(t.Nama_Pihak) + '" title="Lihat Foto Bukti">' + ico('camera', 14) + '</button> ' : '') +
                    '<a href="#/catat?id=' + encodeURIComponent(t.ID_Transaksi) + '" class="btn-icon btn-secondary" style="display:inline-grid;place-items:center;" title="Edit">' + ico('edit', 14) + '</a> ' +
                    (isAdmin ? '<button class="btn-icon btn-secondary btn-del" data-del="' + esc(t.ID_Transaksi) + '" style="color:var(--danger);" title="Hapus">' + ico('trash', 14) + '</button>' : '') +
                  '</td>' +
                '</tr>';
              }).join('') +
              '</tbody></table></div>';

            var mobileCards =
              '<div class="riwayat-cards">' +
              filtered.map(function (t) {
                var isBeri = t.Arah === 'Memberi';
                var stBadge = t.Status_Balasan === 'Belum Dibalas'
                  ? '<span class="badge badge-warn">Belum Dibalas</span>'
                  : (t.Status_Balasan === 'Sudah Dibalas' ? '<span class="badge badge-ok">Sudah Dibalas</span>' : '');
                return '<div class="r-card">' +
                  '<div class="r-card-top">' +
                    '<div><a href="javascript:void(0)" class="lnk-kontak" data-id="' + esc(t.ID_Kontak) + '" data-nama="' + esc(t.Nama_Pihak) + '" style="font-weight:800;font-size:15px;color:var(--primary);">' + esc(t.Nama_Pihak) + '</a>' +
                      (ketKontakText(t) ? '<div style="font-size:12px;color:var(--muted);">' + esc(ketKontakText(t)) + '</div>' : '') +
                    '</div>' +
                    '<div class="num-tab" style="font-weight:800;font-size:14.5px;color:' + (isBeri ? 'var(--coral)' : 'var(--success)') + ';">' +
                      (Number(t.Nominal_Uang) > 0 ? (isBeri ? '- ' : '+ ') + rp(t.Nominal_Uang) : esc(t.Jenis_Sumbangan)) +
                    '</div>' +
                  '</div>' +
                  '<div class="r-card-mid">' +
                    '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><span class="badge ' + (isBeri ? 'badge-beri' : 'badge-terima') + '">' + esc(t.Arah) + '</span><span class="badge badge-neutral">' + esc(t.Kategori_Acara) + '</span>' + stBadge + '</div>' +
                  '</div>' +
                  (t.Detail_Barang ? '<div style="font-size:12.5px;color:var(--muted);">Barang: ' + esc(t.Detail_Barang) + '</div>' : '') +
                  '<div class="r-card-foot">' +
                    '<span>' + esc(tglIndo(t.Tanggal)) + ' · ' + esc(t.Atas_Nama) + ' (' + esc(t.Dicatat_Oleh) + ')</span>' +
                    '<div class="no-print" style="display:flex;gap:6px;">' +
                      (t.Link_Bukti ? '<button type="button" class="btn-icon btn-secondary btn-foto" data-foto="' + esc(t.Link_Bukti) + '" data-nama="' + esc(t.Nama_Pihak) + '" title="Lihat Foto Bukti">' + ico('camera', 14) + '</button>' : '') +
                      '<a href="#/catat?id=' + encodeURIComponent(t.ID_Transaksi) + '" class="btn-icon btn-secondary" style="display:inline-grid;place-items:center;" title="Edit">' + ico('edit', 14) + '</a>' +
                      (isAdmin ? '<button class="btn-icon btn-secondary btn-del" data-del="' + esc(t.ID_Transaksi) + '" style="color:var(--danger);" title="Hapus">' + ico('trash', 14) + '</button>' : '') +
                    '</div>' +
                  '</div>' +
                '</div>';
              }).join('') +
              '</div>';

            box.innerHTML = desktopTable + mobileCards;

            box.querySelectorAll('.lnk-kontak').forEach(function (a) {
              a.onclick = function () { bukaModalKontak(a.getAttribute('data-id'), a.getAttribute('data-nama')); };
            });
            box.querySelectorAll('.btn-foto').forEach(function (b) {
              b.onclick = function () {
                var url = b.getAttribute('data-foto');
                var nm = b.getAttribute('data-nama') || 'Bukti';
                Modal.open('Foto Bukti — ' + nm, '<div style="text-align:center;"><img src="' + esc(url) + '" alt="Foto Bukti" style="max-width:100%;max-height:68vh;border-radius:14px;border:1px solid var(--border);"></div>');
              };
            });
            box.querySelectorAll('.btn-del').forEach(function (b) {
              b.onclick = function () {
                if (!confirm('Hapus catatan ini secara permanen?')) return;
                T('transaksi.delete', { ID_Transaksi: b.getAttribute('data-del') }, {
                  sesudah: [['transaksi.list', {}], ['dash.data', {}], ['kontak.list', {}]]
                }).then(function () { Toast.show('Catatan dihapus', 'ok'); Router.muatUlang(); }, function (er) { Toast.show(er.message, 'err'); });
              };
            });
          }

          renderTable();
          ['#f-q', '#f-tahun', '#f-bulan', '#f-arah', '#f-kat', '#f-status'].forEach(function (sel) {
            ctx.el.querySelector(sel).oninput = renderTable;
            ctx.el.querySelector(sel).onchange = renderTable;
          });

          ctx.el.querySelector('#btn-pdf').onclick = function () { window.print(); };
          ctx.el.querySelector('#btn-csv').onclick = function () {
            var cols = ['ID_Transaksi', 'Tanggal', 'Arah', 'Nama_Pihak', 'Alamat', 'Keterangan_Pembeda', 'Atas_Nama', 'Kategori_Acara', 'Jenis_Sumbangan', 'Nominal_Uang', 'Detail_Barang', 'Status_Balasan', 'Dicatat_Oleh'];
            var csv = '\uFEFF' + cols.join(',') + '\n' + filtered.map(function (r) {
              return cols.map(function (c) { return '"' + String(r[c] == null ? '' : r[c]).replace(/"/g, '""') + '"'; }).join(',');
            }).join('\n');
            var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url; a.download = 'Sumbangin_Riwayat_' + todayStr() + '.csv';
            a.click();
            URL.revokeObjectURL(url);
          };
        });
      });
    }
  });

  // ============================================
  // 7B. HALAMAN BUKU KONTAK
  // ============================================
  Router.daftar('kontak', {
    muat: function () { return [['kontak.list', {}]]; },
    render: function (ctx) {
      return Q('kontak.list', {}).then(function (kontaks) {
        if (ctx.basi() || !kontaks) return;
        var f = HST.kontak || {};

        ctx.el.innerHTML =
          '<div class="card">' +
            '<div class="card-head">' +
              '<h2 class="card-title">Buku Kontak &amp; Timbal Balik</h2>' +
              '<span class="badge badge-neutral">' + kontaks.length + ' Kontak</span>' +
            '</div>' +
            '<div class="filter-bar">' +
              '<input class="input" id="k-q" style="max-width:260px;" placeholder="Cari nama, alamat, hubungan..." value="' + esc(f.q || '') + '">' +
              '<select class="select" id="k-st" style="width:auto;">' +
                '<option value="">Semua Kontak</option>' +
                '<option value="belum"' + (f.st === 'belum' ? ' selected' : '') + '>Perlu Dibalas</option>' +
              '</select>' +
            '</div>' +
            '<div id="kontak-grid-box"></div>' +
          '</div>';

        ctx.nanti(function () {
          function renderGrid() {
            var q = (ctx.el.querySelector('#k-q').value || '').trim().toLowerCase();
            var st = ctx.el.querySelector('#k-st').value;
            HST.kontak = { q: q, st: st };

            var list = kontaks.filter(function (k) {
              if (st === 'belum' && !k.belumDibalas) return false;
              if (q) {
                var hay = (k.Nama_Pihak + ' ' + ketKontakText(k)).toLowerCase();
                if (hay.indexOf(q) === -1) return false;
              }
              return true;
            });

            var box = ctx.el.querySelector('#kontak-grid-box');
            if (!list.length) {
              box.innerHTML = '<div class="empty-state"><div class="empty-icon">' + ico('users', 24) + '</div><b>Belum ada kontak yang cocok</b><a href="#/catat" class="btn btn-primary btn-sm">+ Catat Sumbangan</a></div>';
              return;
            }

            box.innerHTML = '<div class="kontak-grid">' +
              list.map(function (k) {
                var sub = ketKontakText(k);
                return '<div class="kontak-card">' +
                  '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">' +
                    '<div style="min-width:0;">' +
                      '<b style="font-size:15.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(k.Nama_Pihak) + '</b>' +
                      '<small style="color:var(--muted);font-size:12px;">' + esc(sub || k.ID_Kontak) + '</small>' +
                    '</div>' +
                    (k.belumDibalas ? '<span class="badge badge-warn">Belum Dibalas (' + k.belumDibalas + ')</span>' : '<span class="badge badge-neutral">' + esc(k.ID_Kontak) + '</span>') +
                  '</div>' +
                  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
                    '<div style="background:var(--bg);padding:8px 10px;border-radius:12px;"><small style="font-size:11px;color:var(--muted);display:block;">Memberi (' + (k.memberiKali || 0) + 'x)</small><b class="num-tab" style="font-size:13px;color:var(--coral);">' + rp(k.memberiUang) + '</b></div>' +
                    '<div style="background:var(--bg);padding:8px 10px;border-radius:12px;"><small style="font-size:11px;color:var(--muted);display:block;">Menerima (' + (k.menerimaKali || 0) + 'x)</small><b class="num-tab" style="font-size:13px;color:var(--primary);">' + rp(k.menerimaUang) + '</b></div>' +
                  '</div>' +
                  '<div style="display:flex;justify-content:space-between;gap:8px;">' +
                    '<button type="button" class="btn btn-secondary btn-sm btn-k-hist" data-id="' + esc(k.ID_Kontak) + '" data-nama="' + esc(k.Nama_Pihak) + '" style="flex:1;">Lihat Histori</button>' +
                    '<a href="#/catat?kontak=' + encodeURIComponent(k.ID_Kontak) + '" class="btn btn-primary btn-sm">' + ico('plus', 14) + ' Catat</a>' +
                  '</div>' +
                '</div>';
              }).join('') +
            '</div>';

            box.querySelectorAll('.btn-k-hist').forEach(function (b) {
              b.onclick = function () { bukaModalKontak(b.getAttribute('data-id'), b.getAttribute('data-nama')); };
            });
          }

          renderGrid();
          ctx.el.querySelector('#k-q').oninput = renderGrid;
          ctx.el.querySelector('#k-st').onchange = renderGrid;
        });
      });
    }
  });

  // ============================================
  // 8. HALAMAN 4: PENGATURAN PRIBADI & KELUARGA
  // ============================================
  Router.daftar('pengaturan', {
    muat: function () { return [['auth.boot', {}]]; },
    render: function (ctx) {
      return Q('auth.boot', {}).then(function (boot) {
        if (ctx.basi() || !boot) return;
        var me = boot.me || Sesi.me || {};
        var d = boot.pengaturan || { anggota: [], kategori: [], atasNama: [], branding: { namaWeb: 'Sumbangin Family', logoUrl: '' } };
        var branding = d.branding || { namaWeb: 'Sumbangin Family', logoUrl: '' };
        var isAdmin = me.role === 'Admin';
        var temaSaya = me.tema || { warna: 'indigo', mode: 'light' };
        var THEME_COLORS = [
          { id: 'indigo', nama: 'Royal Indigo', hex: '#3F47D6' },
          { id: 'emerald', nama: 'Emerald', hex: '#059669' },
          { id: 'ocean', nama: 'Ocean Blue', hex: '#0284C7' },
          { id: 'rose', nama: 'Rose Coral', hex: '#E11D48' },
          { id: 'amber', nama: 'Amber Gold', hex: '#D97706' }
        ];

        ctx.el.innerHTML =
          '<div style="display:grid;gap:20px;max-width:760px;margin:0 auto;">' +
            '<div class="card">' +
              '<div class="card-head"><h2 class="card-title">Pengaturan Pribadi Saya (' + esc(me.nama) + ')</h2><span class="badge badge-neutral">Hanya berlaku untuk akun Anda</span></div>' +
              '<input type="file" id="inp-foto-saya" accept="image/*" style="display:none;">' +
              '<div style="display:flex;align-items:center;gap:14px;margin-bottom:16px;flex-wrap:wrap;">' +
                '<div class="ang-avatar" id="av-saya" style="width:52px;height:52px;font-size:20px;">' + avatarHtml(me) + '</div>' +
                '<div style="flex:1;min-width:180px;"><label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">Nama Tampilan</label><input class="input" id="inp-nama-saya" value="' + esc(me.nama) + '" style="height:38px;"></div>' +
                '<button type="button" class="btn btn-secondary btn-sm" id="btn-foto-saya" style="margin-top:18px;">' + ico('camera', 14) + ' Ganti Foto</button>' +
              '</div>' +
              '<div class="field" style="margin-bottom:14px;"><label>Warna Tema Pribadi</label><div class="theme-swatches" id="theme-swatches">' +
                THEME_COLORS.map(function (c) {
                  return '<button type="button" class="theme-swatch' + (temaSaya.warna === c.id ? ' active' : '') + '" data-warna="' + c.id + '"><span class="swatch-dot" style="background:' + c.hex + ';"></span>' + c.nama + '</button>';
                }).join('') +
              '</div></div>' +
              '<div class="field" style="margin-bottom:14px;"><label>Mode Layar Pribadi</label><div class="chip-group" id="theme-mode">' +
                '<button type="button" class="chip' + (temaSaya.mode !== 'dark' ? ' active' : '') + '" data-mode="light">☀️ Terang</button>' +
                '<button type="button" class="chip' + (temaSaya.mode === 'dark' ? ' active' : '') + '" data-mode="dark">🌙 Gelap (Dark Mode)</button>' +
              '</div></div>' +
              '<div class="field" style="margin-bottom:16px;"><label>Ubah PIN Pribadi Saya (Opsional, minimal 4 digit)</label><input class="input" type="password" inputmode="numeric" id="pin-saya" placeholder="Kosongkan jika tidak ingin mengubah PIN Anda"></div>' +
              '<div style="display:flex;justify-content:flex-end;"><button type="button" class="btn btn-primary" id="btn-save-self">' + ico('check', 16) + ' Simpan Pengaturan Saya</button></div>' +
            '</div>' +
            (isAdmin ? (
              '<div class="card">' +
                '<div class="card-head"><h2 class="card-title">Identitas &amp; Logo Website (Admin)</h2></div>' +
                '<input type="file" id="inp-logo-web" accept="image/*" style="display:none;">' +
                '<div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;flex-wrap:wrap;">' +
                  '<div class="auth-logo" id="prev-logo-web" style="width:54px;height:54px;flex-shrink:0;">' + logoHtml(branding, 24) + '</div>' +
                  '<div style="flex:1;min-width:190px;"><label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">Nama Website</label><input class="input" id="inp-nama-web" value="' + esc(branding.namaWeb || 'Sumbangin Family') + '" placeholder="Misal: Sumbangin Family"></div>' +
                '</div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;">' +
                  '<div style="display:flex;gap:8px;"><button type="button" class="btn btn-secondary btn-sm" id="btn-up-logo">' + ico('camera', 14) + ' Unggah Logo</button><button type="button" class="btn btn-secondary btn-sm" id="btn-rst-logo">Reset Logo Default</button></div>' +
                  '<button type="button" class="btn btn-primary btn-sm" id="btn-save-brand">' + ico('check', 15) + ' Simpan Identitas Web</button>' +
                '</div>' +
              '</div>' +
              '<div class="card">' +
                '<div class="card-head"><h2 class="card-title">Kelola Anggota Keluarga (Admin)</h2></div>' +
                '<input type="file" id="inp-foto-profil" accept="image/*" style="display:none;">' +
                '<div id="list-anggota" style="display:grid;gap:10px;margin-bottom:14px;">' +
                  d.anggota.map(function (a, i) {
                    return '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border:1px solid var(--border);border-radius:14px;gap:10px;flex-wrap:wrap;">' +
                      '<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:180px;">' +
                        '<div class="ang-avatar" id="ang-av-' + i + '">' + avatarHtml(a) + '</div>' +
                        '<input class="input ang-nama-inp" data-idx="' + i + '" value="' + esc(a.nama) + '" style="height:36px;font-weight:700;max-width:170px;" aria-label="Nama anggota">' +
                        '<span class="badge ' + (a.role === 'Admin' ? 'badge-terima' : 'badge-neutral') + '">' + esc(a.role) + '</span>' +
                      '</div>' +
                      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
                        '<button type="button" class="btn btn-secondary btn-sm up-foto-ang" data-idx="' + i + '">' + ico('camera', 14) + ' Foto</button>' +
                        '<button type="button" class="btn btn-secondary btn-sm rst-pin-ang" data-id="' + esc(a.id) + '" data-nama="' + esc(a.nama) + '" title="Kembalikan PIN user ke PIN awal">Reset PIN</button>' +
                        (d.anggota.length > 1 ? '<button type="button" class="btn-icon btn-secondary rm-ang" data-idx="' + i + '" style="color:var(--danger);">' + ico('trash', 14) + '</button>' : '') +
                      '</div>' +
                    '</div>';
                  }).join('') +
                '</div>' +
                '<div class="form-grid">' +
                  '<input class="input" id="new-ang-nama" placeholder="Nama anggota baru (misal: Kakak)">' +
                  '<div style="display:flex;gap:8px;"><select class="select" id="new-ang-role"><option value="Anggota">Anggota</option><option value="Admin">Admin</option></select><button type="button" class="btn btn-secondary" id="btn-add-ang">' + ico('plus', 15) + ' Tambah</button></div>' +
                '</div>' +
              '</div>' +
              '<div class="card">' +
                '<div class="card-head"><h2 class="card-title">Kategori Acara &amp; Opsi "Atas Nama" (Admin)</h2></div>' +
                '<div class="field" style="margin-bottom:14px;"><label>Kategori Acara (pisahkan dengan koma)</label><input class="input" id="inp-kat" value="' + esc(d.kategori.join(', ')) + '"></div>' +
                '<div class="field" style="margin-bottom:16px;"><label>Opsi Atas Nama (pisahkan dengan koma)</label><input class="input" id="inp-atas" value="' + esc(d.atasNama.join(', ')) + '"></div>' +
                '<div style="display:flex;justify-content:flex-end;"><button type="button" class="btn btn-primary" id="btn-save-cfg">' + ico('check', 16) + ' Simpan Pengaturan Keluarga</button></div>' +
              '</div>' +
              '<div class="card">' +
                '<div class="card-head"><h2 class="card-title">Backup Penuh Database (Admin)</h2></div>' +
                '<p style="font-size:13.5px;color:var(--muted);margin-bottom:14px;">Unduh salinan lengkap seluruh catatan transaksi, daftar kontak, dan pengaturan keluarga sebagai arsip cadangan pribadi.</p>' +
                '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
                  '<button type="button" class="btn btn-secondary" id="btn-backup-json">' + ico('download', 15) + ' Unduh Backup JSON (Lengkap)</button>' +
                  '<button type="button" class="btn btn-secondary" id="btn-backup-csv">' + ico('download', 15) + ' Unduh Semua Transaksi (CSV)</button>' +
                '</div>' +
              '</div>'
            ) : '') +
          '</div>';

        ctx.nanti(function () {
          var temaState = Object.assign({}, temaSaya);
          var fotoSayaB64 = '';

          ctx.el.querySelectorAll('#theme-swatches .theme-swatch').forEach(function (b) {
            b.onclick = function () {
              temaState.warna = b.getAttribute('data-warna');
              ctx.el.querySelectorAll('#theme-swatches .theme-swatch').forEach(function (x) { x.classList.remove('active'); });
              b.classList.add('active');
              applyTheme(temaState, me.id);
            };
          });

          ctx.el.querySelectorAll('#theme-mode .chip').forEach(function (c) {
            c.onclick = function () {
              temaState.mode = c.getAttribute('data-mode');
              ctx.el.querySelectorAll('#theme-mode .chip').forEach(function (x) { x.classList.remove('active'); });
              c.classList.add('active');
              applyTheme(temaState, me.id);
            };
          });

          var inpFotoSaya = ctx.el.querySelector('#inp-foto-saya');
          ctx.el.querySelector('#btn-foto-saya').onclick = function () { inpFotoSaya.value = ''; inpFotoSaya.click(); };
          inpFotoSaya.onchange = function () {
            if (inpFotoSaya.files && inpFotoSaya.files[0]) {
              kompresGambar(inpFotoSaya.files[0]).then(function (b64) {
                fotoSayaB64 = b64;
                ctx.el.querySelector('#av-saya').innerHTML = '<img src="' + b64 + '" alt="Preview">';
                Toast.show('Foto dipilih! Klik "Simpan Pengaturan Saya".', 'info');
              });
            }
          };

          ctx.el.querySelector('#btn-save-self').onclick = function () {
            var namaBaru = ctx.el.querySelector('#inp-nama-saya').value.trim();
            var pinBaru = ctx.el.querySelector('#pin-saya').value.trim();
            if (pinBaru && pinBaru.length < 4) {
              Toast.show('PIN pribadi minimal 4 digit.', 'err');
              return;
            }
            var btn = ctx.el.querySelector('#btn-save-self');
            btn.disabled = true; btn.textContent = 'Menyimpan...';
            T('profil.saveSelf', { nama: namaBaru, tema: temaState, fotoBase64: fotoSayaB64, pinBaru: pinBaru }, {
              sesudah: [['auth.boot', {}]]
            }).then(function (res) {
              applyTheme(temaState, me.id);
              if (res.pinChanged) {
                Sesi.berakhir('PIN pribadi Anda berhasil diubah. Silakan masuk dengan PIN baru.');
              } else {
                Q('auth.boot', {}).then(function (b) {
                  Sesi.terapkanBoot(b);
                  Toast.show('Pengaturan pribadi Anda tersimpan!', 'ok');
                  App.renderShell();
                  Router.muatUlang();
                });
              }
            }, function (er) {
              Toast.show(er.message, 'err');
              btn.disabled = false; btn.innerHTML = ico('check', 16) + ' Simpan Pengaturan Saya';
            });
          };

          if (!isAdmin) return;

          var brandState = Object.assign({}, branding);
          var inpLogo = ctx.el.querySelector('#inp-logo-web');
          ctx.el.querySelector('#btn-up-logo').onclick = function () { inpLogo.value = ''; inpLogo.click(); };
          inpLogo.onchange = function () {
            if (inpLogo.files && inpLogo.files[0]) {
              kompresGambar(inpLogo.files[0]).then(function (b64) {
                brandState.logoBase64 = b64;
                brandState.resetLogo = false;
                ctx.el.querySelector('#prev-logo-web').innerHTML = '<img src="' + b64 + '" alt="Logo">';
                Toast.show('Logo dipilih! Klik "Simpan Identitas Web".', 'info');
              });
            }
          };
          ctx.el.querySelector('#btn-rst-logo').onclick = function () {
            brandState.logoBase64 = '';
            brandState.logoUrl = '';
            brandState.resetLogo = true;
            ctx.el.querySelector('#prev-logo-web').innerHTML = ico('gift', 24);
          };
          ctx.el.querySelector('#btn-save-brand').onclick = function () {
            brandState.namaWeb = ctx.el.querySelector('#inp-nama-web').value.trim() || 'Sumbangin Family';
            T('pengaturan.save', { branding: brandState }, { sesudah: [['auth.boot', {}]] }).then(function () {
              Q('auth.boot', {}).then(function (b) {
                Sesi.terapkanBoot(b);
                applyBranding(b.pengaturan && b.pengaturan.branding);
                Toast.show('Identitas website disimpan!', 'ok');
                App.renderShell();
                Router.muatUlang();
              });
            }, function (er) { Toast.show(er.message, 'err'); });
          };

          ctx.el.querySelectorAll('.rst-pin-ang').forEach(function (b) {
            b.onclick = function () {
              var uid = b.getAttribute('data-id');
              var unama = b.getAttribute('data-nama');
              if (!confirm('Reset PIN ' + unama + ' kembali ke PIN awal keluarga?')) return;
              T('pengaturan.save', { resetPinUserId: uid }, {}).then(function () {
                Toast.show('PIN ' + unama + ' berhasil direset ke PIN awal.', 'ok');
              }, function (er) { Toast.show(er.message, 'err'); });
            };
          });

          var anggotaList = d.anggota.map(function (a) { return Object.assign({}, a); });
          var fotoTargetIdx = -1;
          var inpFoto = ctx.el.querySelector('#inp-foto-profil');
          ctx.el.querySelectorAll('.up-foto-ang').forEach(function (b) {
            b.onclick = function () {
              fotoTargetIdx = Number(b.getAttribute('data-idx'));
              inpFoto.value = '';
              inpFoto.click();
            };
          });

          inpFoto.onchange = function () {
            if (fotoTargetIdx < 0 || !inpFoto.files || !inpFoto.files[0]) return;
            kompresGambar(inpFoto.files[0]).then(function (b64) {
              anggotaList[fotoTargetIdx].fotoBase64 = b64;
              var av = ctx.el.querySelector('#ang-av-' + fotoTargetIdx);
              if (av) av.innerHTML = '<img src="' + b64 + '" alt="Preview">';
              Toast.show('Foto dipilih! Klik "Simpan Pengaturan Keluarga".', 'info');
            });
          };

          ctx.el.querySelectorAll('.ang-nama-inp').forEach(function (inp) {
            inp.oninput = function () {
              var idx = Number(inp.getAttribute('data-idx'));
              if (anggotaList[idx]) anggotaList[idx].nama = inp.value.trim() || anggotaList[idx].nama;
            };
          });

          ctx.el.querySelectorAll('.rm-ang').forEach(function (b) {
            b.onclick = function () {
              anggotaList.splice(Number(b.getAttribute('data-idx')), 1);
              saveAdmin();
            };
          });
          ctx.el.querySelector('#btn-add-ang').onclick = function () {
            var nm = ctx.el.querySelector('#new-ang-nama').value.trim();
            if (!nm) return;
            anggotaList.push({ id: nm.toLowerCase().replace(/\W+/g, '') || ('u' + Date.now()), nama: nm, role: ctx.el.querySelector('#new-ang-role').value, tema: { warna: 'indigo', mode: 'light' } });
            saveAdmin();
          };
          ctx.el.querySelector('#btn-save-cfg').onclick = saveAdmin;

          function saveAdmin() {
            var kat = ctx.el.querySelector('#inp-kat').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
            var atas = ctx.el.querySelector('#inp-atas').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
            T('pengaturan.save', { anggota: anggotaList, kategori: kat, atasNama: atas }, {
              sesudah: [['auth.boot', {}]]
            }).then(function () {
              Toast.show('Pengaturan keluarga disimpan!', 'ok');
              App.renderShell();
              Router.muatUlang();
            }, function (er) { Toast.show(er.message, 'err'); });
          }

          ctx.el.querySelector('#btn-backup-json').onclick = function () {
            API.panggil('backup.all', {}).then(function (bk) {
              var blob = new Blob([JSON.stringify(bk, null, 2)], { type: 'application/json;charset=utf-8;' });
              var url = URL.createObjectURL(blob);
              var a = document.createElement('a');
              a.href = url; a.download = 'Backup_Sumbangin_' + todayStr() + '.json';
              a.click(); URL.revokeObjectURL(url);
              Toast.show('Backup JSON berhasil diunduh', 'ok');
            }, function (er) { Toast.show(er.message, 'err'); });
          };

          ctx.el.querySelector('#btn-backup-csv').onclick = function () {
            API.panggil('backup.all', {}).then(function (bk) {
              var rows = bk.transaksi || [];
              var cols = ['ID_Transaksi', 'Tanggal', 'Arah', 'ID_Kontak', 'Nama_Pihak', 'Alamat', 'Keterangan_Pembeda', 'Atas_Nama', 'Kategori_Acara', 'Jenis_Sumbangan', 'Nominal_Uang', 'Detail_Barang', 'Status_Balasan', 'Catatan', 'Link_Bukti', 'Dicatat_Oleh', 'Waktu_Input'];
              var csv = '\uFEFF' + cols.join(',') + '\n' + rows.map(function (r) {
                return cols.map(function (c) { return '"' + String(r[c] == null ? '' : r[c]).replace(/"/g, '""') + '"'; }).join(',');
              }).join('\n');
              var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
              var url = URL.createObjectURL(blob);
              var a = document.createElement('a');
              a.href = url; a.download = 'Backup_Transaksi_Sumbangin_' + todayStr() + '.csv';
              a.click(); URL.revokeObjectURL(url);
              Toast.show('Backup CSV berhasil diunduh', 'ok');
            }, function (er) { Toast.show(er.message, 'err'); });
          };
        });
      });
    }
  });

  // ============================================
  // 9. APP SHELL & LOGIN GATE
  // ============================================
  var App = {
    _keyHandler: null,
    renderLogin: function () {
      API.hangatkan('admin');
      if (this._keyHandler) {
        document.removeEventListener('keydown', this._keyHandler);
        this._keyHandler = null;
      }

      var AVATAR_COLORS = [
        'linear-gradient(135deg, #3F47D6, #5B63EB)',
        'linear-gradient(135deg, #00A8E8, #00C4FF)',
        'linear-gradient(135deg, #F59E0B, #FFB800)',
        'linear-gradient(135deg, #FF6B6B, #F43F5E)',
        'linear-gradient(135deg, #10B981, #059669)'
      ];

      var br = getBranding();
      var root = document.getElementById('app');
      root.innerHTML =
        '<div class="auth-wrap">' +
          '<div class="auth-card">' +
            '<div class="auth-brand">' +
              '<div class="auth-logo" id="login-logo-box">' + logoHtml(br, 24) + '</div>' +
              '<h1 id="login-web-title">' + esc(br.namaWeb || 'Sumbangin Family') + '</h1>' +
              '<p>Catatan Sumbangan Keluarga Dua Arah</p>' +
              (API.isDemo() ? '<span class="demo-pill">Mode Demo Lokal · PIN: 123456</span>' : '') +
            '</div>' +
            '<div id="profil-wrap"><div class="skeleton" style="height:88px;"></div></div>' +
            '<div class="pin-greeting" id="pin-greeting">Pilih profil &amp; masukkan PIN keluarga</div>' +
            '<div style="display:grid;gap:12px;">' +
              '<div class="pin-display-wrap" id="pin-display-wrap">' +
                '<div id="pin-dots-area" class="pin-dots" style="flex:1;"></div>' +
                '<button type="button" class="pin-peek-btn" id="btn-peek-pin" title="Lihat/sembunyikan PIN" aria-label="Lihat PIN">👁</button>' +
              '</div>' +
              '<span class="field-err" id="err-pin" style="text-align:center;"></span>' +
              '<div class="keypad-grid" id="keypad-grid">' +
                ['1','2','3','4','5','6','7','8','9','C','0','⌫'].map(function (k) {
                  var isFn = k === 'C' || k === '⌫';
                  return '<button type="button" class="key-btn' + (isFn ? ' key-fn' : '') + '" data-key="' + k + '">' + k + '</button>';
                }).join('') +
              '</div>' +
              '<button type="button" class="btn btn-primary" id="btn-login" style="height:46px;">Masuk ke Sumbangin</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      var selectedProfil = '';
      var pinVal = '';
      var peekPin = false;

      function updateGreeting(nama) {
        var gr = document.getElementById('pin-greeting');
        if (gr && nama) gr.innerHTML = 'Halo, <b>' + esc(nama) + '</b>! Masukkan PIN keluarga';
      }

      function renderPinDots() {
        var area = document.getElementById('pin-dots-area');
        if (!area) return;
        if (peekPin) {
          area.className = 'pin-text-peek';
          area.style.flex = '1';
          area.style.textAlign = 'center';
          area.textContent = pinVal || '••••••';
          if (!pinVal) area.style.opacity = '0.35';
          else area.style.opacity = '1';
        } else {
          area.className = 'pin-dots';
          area.style.flex = '1';
          area.style.opacity = '1';
          var totalDots = Math.max(6, pinVal.length);
          var dots = [];
          for (var i = 0; i < totalDots; i++) {
            dots.push('<span class="pin-dot' + (i < pinVal.length ? ' filled' : '') + '"></span>');
          }
          area.innerHTML = dots.join('');
        }
      }

      renderPinDots();

      Q('auth.profil', {}).then(function (d) {
        if (d && d.branding) {
          applyBranding(d.branding);
          var lt = document.getElementById('login-web-title');
          var ll = document.getElementById('login-logo-box');
          if (lt) lt.textContent = d.branding.namaWeb || 'Sumbangin Family';
          if (ll) ll.innerHTML = logoHtml(d.branding, 24);
        }
        var list = (d && d.anggota) || [{ id: 'ayah', nama: 'Ayah', role: 'Admin' }, { id: 'ibu', nama: 'Ibu', role: 'Admin' }];
        var lastId = '';
        try { lastId = localStorage.getItem('sumbangin_last_profil') || ''; } catch (e) {}
        var defItem = list.filter(function (a) { return a.id === lastId; })[0] || list[0];
        selectedProfil = defItem.id;
        updateGreeting(defItem.nama);
        applyTheme(defItem.tema, defItem.id);

        var wrap = document.getElementById('profil-wrap');
        if (!wrap) return;
        wrap.innerHTML = '<div class="profil-grid">' +
          list.map(function (a, i) {
            var bg = AVATAR_COLORS[i % AVATAR_COLORS.length];
            var isAct = a.id === selectedProfil;
            return '<button type="button" class="profil-chip' + (isAct ? ' active' : '') + '" data-pid="' + esc(a.id) + '" data-pname="' + esc(a.nama) + '">' +
              '<div class="profil-avatar" style="background:' + bg + ';">' + avatarHtml(a) + '</div>' +
              '<b>' + esc(a.nama) + '</b>' +
              '<span class="profil-role">' + esc(a.role || 'Anggota') + '</span>' +
            '</button>';
          }).join('') + '</div>';

        wrap.querySelectorAll('.profil-chip').forEach(function (c) {
          c.onclick = function () {
            selectedProfil = c.getAttribute('data-pid');
            var pnama = c.getAttribute('data-pname');
            var item = list.filter(function (a) { return a.id === selectedProfil; })[0];
            if (item) applyTheme(item.tema, item.id);
            try { localStorage.setItem('sumbangin_last_profil', selectedProfil); } catch (e) {}
            wrap.querySelectorAll('.profil-chip').forEach(function (x) { x.classList.remove('active'); });
            c.classList.add('active');
            updateGreeting(pnama);
          };
        });
      });

      function submitLogin() {
        if (!pinVal) {
          document.getElementById('err-pin').textContent = 'Masukkan PIN keluarga terlebih dahulu.';
          var dw = document.getElementById('pin-display-wrap');
          dw.classList.remove('shake'); void dw.offsetWidth; dw.classList.add('shake');
          return;
        }
        var btn = document.getElementById('btn-login');
        btn.disabled = true; btn.textContent = 'Memeriksa...';
        document.getElementById('err-pin').textContent = '';

        try { if (selectedProfil) localStorage.setItem('sumbangin_last_profil', selectedProfil); } catch (e) {}

        var th = String(new Date().getFullYear());
        // Login 1 panggilan (_sesudah: boot + dash.data)
        T('auth.login', { pin: pinVal, profilId: selectedProfil }, {
          lengkap: true,
          sesudah: [['auth.boot', {}], ['dash.data', { tahun: th }]]
        }).then(function (res) {
          if (App._keyHandler) {
            document.removeEventListener('keydown', App._keyHandler);
            App._keyHandler = null;
          }
          Sesi.simpan(res.data.token, res.data.me);
          var boot = res.sesudah && res.sesudah[0];
          if (boot && boot.ok) {
            Sesi.terapkanBoot(boot.data);
            App.renderShell();
            Router.tampilkan();
            Data.prefetch([['transaksi.list', {}], ['kontak.list', {}]]);
          } else {
            Q('auth.boot', {}).then(function (b) {
              Sesi.terapkanBoot(b);
              App.renderShell();
              Router.tampilkan();
            });
          }
        }, function (er) {
          document.getElementById('err-pin').textContent = er.message;
          var dw = document.getElementById('pin-display-wrap');
          if (dw) { dw.classList.remove('shake'); void dw.offsetWidth; dw.classList.add('shake'); }
          pinVal = '';
          renderPinDots();
          btn.disabled = false; btn.textContent = 'Masuk ke Sumbangin';
        });
      }

      function handleKeyInput(k) {
        document.getElementById('err-pin').textContent = '';
        if (k === 'C' || k === 'Escape') {
          pinVal = '';
        } else if (k === '⌫' || k === 'Backspace') {
          pinVal = pinVal.slice(0, -1);
        } else if (/^\d$/.test(k) && pinVal.length < 10) {
          pinVal += k;
        }
        renderPinDots();
      }

      document.getElementById('btn-peek-pin').onclick = function () {
        peekPin = !peekPin;
        renderPinDots();
      };

      document.querySelectorAll('#keypad-grid .key-btn').forEach(function (b) {
        b.onclick = function () { handleKeyInput(b.getAttribute('data-key')); };
      });

      document.getElementById('btn-login').onclick = submitLogin;

      this._keyHandler = function (e) {
        if (!document.getElementById('keypad-grid')) return;
        if (/^\d$/.test(e.key)) { e.preventDefault(); handleKeyInput(e.key); }
        else if (e.key === 'Backspace' || e.key === 'Escape') { e.preventDefault(); handleKeyInput(e.key); }
        else if (e.key === 'Enter') { e.preventDefault(); submitLogin(); }
      };
      document.addEventListener('keydown', this._keyHandler);
    },

    renderShell: function () {
      var me = Sesi.me || { id: 'anon', nama: 'Keluarga', role: 'Admin' };
      var belum = (Sesi.boot && Sesi.boot.belumBalasCount) || 0;
      var br = getBranding();
      applyTheme(me.tema, me.id);
      applyBranding(br);

      document.getElementById('app').innerHTML =
        '<div class="shell">' +
          '<aside class="sidebar">' +
            '<div>' +
              '<div class="sb-user" id="btn-switch-sb" style="cursor:pointer;" title="Ketuk untuk ganti profil">' +
                '<div class="sb-avatar">' + avatarHtml(me) + '</div>' +
                '<div class="sb-user-info"><b>' + esc(me.nama) + ' ▾</b><span>' + esc(br.namaWeb || 'Sumbangin') + '</span></div>' +
              '</div>' +
              '<nav class="sb-nav">' +
                '<a href="#/home" class="sb-link" data-nav="home">' + ico('home', 18) + ' Home</a>' +
                '<a href="#/catat" class="sb-link" data-nav="catat">' + ico('plus', 18) + ' Catat</a>' +
                '<a href="#/riwayat" class="sb-link" data-nav="riwayat">' + ico('history', 18) + ' Riwayat</a>' +
                '<a href="#/kontak" class="sb-link" data-nav="kontak">' + ico('users', 18) + ' Kontak</a>' +
                '<a href="#/pengaturan" class="sb-link" data-nav="pengaturan">' + ico('settings', 18) + ' Pengaturan</a>' +
              '</nav>' +
            '</div>' +
            '<div class="sb-bottom">' +
              '<a href="#/riwayat?status=Belum+Dibalas" class="sb-mini-card">' +
                '<div class="sb-mini-icon">' + ico('bell', 18) + '</div>' +
                '<div><small>Belum Dibalas</small><b>' + belum + ' Catatan</b></div>' +
              '</a>' +
              '<button type="button" class="sb-logout" id="btn-logout">' + ico('logout', 16) + ' Keluar</button>' +
            '</div>' +
          '</aside>' +
          '<main class="main">' +
            '<div class="mobile-header">' +
              '<div id="btn-switch-mob" style="display:flex;align-items:center;gap:10px;cursor:pointer;" title="Ketuk untuk ganti profil"><div class="auth-logo" style="width:36px;height:36px;border-radius:12px;">' + logoHtml(br, 18) + '</div><div><b style="font-size:15px;">' + esc(br.namaWeb || 'Sumbangin') + '</b><div style="font-size:11.5px;color:var(--muted);">' + esc(me.nama) + ' ▾</div></div></div>' +
              '<button class="btn btn-secondary btn-sm" id="btn-m-logout">' + ico('logout', 14) + '</button>' +
            '</div>' +
            '<div id="isi"></div>' +
          '</main>' +
          '<nav class="mobile-nav">' +
            '<a href="#/home" class="m-nav-item" data-nav="home">' + ico('home', 20) + '<span>Home</span></a>' +
            '<a href="#/riwayat" class="m-nav-item" data-nav="riwayat">' + ico('history', 20) + '<span>Riwayat</span></a>' +
            '<a href="#/catat" class="m-nav-fab" aria-label="Catat">' + ico('plus', 24) + '</a>' +
            '<a href="#/kontak" class="m-nav-item" data-nav="kontak">' + ico('users', 20) + '<span>Kontak</span></a>' +
            '<a href="#/pengaturan" class="m-nav-item" data-nav="pengaturan">' + ico('settings', 20) + '<span>Atur</span></a>' +
          '</nav>' +
        '</div>';

      var doLogout = function () { Sesi.hapus(); App.renderLogin(); };
      document.getElementById('btn-logout').onclick = doLogout;
      document.getElementById('btn-m-logout').onclick = doLogout;

      var openSwitch = function () {
        var list = (Sesi.boot && Sesi.boot.pengaturan && Sesi.boot.pengaturan.anggota) || [];
        if (!list.length) return;
        var html = '<div style="display:grid;gap:10px;">' +
          list.map(function (a) {
            var aktif = Sesi.me && Sesi.me.id === a.id;
            return '<button type="button" class="profil-chip' + (aktif ? ' active' : '') + '" data-sw="' + esc(a.id) + '" data-swnama="' + esc(a.nama) + '" style="flex-direction:row;justify-content:flex-start;gap:12px;padding:12px 14px;">' +
              '<div class="ang-avatar">' + avatarHtml(a) + '</div>' +
              '<div style="text-align:left;"><b>' + esc(a.nama) + '</b><div class="profil-role">' + esc(a.role || 'Anggota') + (aktif ? ' · Aktif' : '') + '</div></div>' +
            '</button>';
          }).join('') +
          '<div id="sw-pin-box" style="display:none;gap:10px;padding-top:8px;border-top:1px solid var(--border);">' +
            '<div class="field"><label id="sw-pin-lbl">Masukkan PIN profil</label><input class="input" type="password" inputmode="numeric" id="sw-pin-inp" placeholder="PIN..."></div>' +
            '<div style="display:flex;justify-content:flex-end;gap:8px;"><button type="button" class="btn btn-primary btn-sm" id="sw-pin-go">Pindah Profil</button></div>' +
          '</div>' +
        '</div>';
        Modal.open('Ganti Profil Pencatat', html);
        var chosenId = '';
        document.querySelectorAll('[data-sw]').forEach(function (b) {
          b.onclick = function () {
            var pid = b.getAttribute('data-sw');
            if (Sesi.me && Sesi.me.id === pid) { Modal.close(); return; }
            chosenId = pid;
            document.querySelectorAll('[data-sw]').forEach(function (x) { x.classList.remove('active'); });
            b.classList.add('active');
            document.getElementById('sw-pin-lbl').textContent = 'Masukkan PIN untuk ' + b.getAttribute('data-swnama');
            var box = document.getElementById('sw-pin-box');
            box.style.display = 'grid';
            var inp = document.getElementById('sw-pin-inp');
            inp.value = '';
            inp.focus();
          };
        });
        document.getElementById('sw-pin-go').onclick = function () {
          var pin = document.getElementById('sw-pin-inp').value.trim();
          if (!chosenId || !pin) { Toast.show('Masukkan PIN profil tujuan.', 'err'); return; }
          T('auth.switch', { profilId: chosenId, pin: pin }, { sesudah: [['auth.boot', {}]] }).then(function (res) {
            Sesi.simpan(res.token || Sesi.token, res.me);
            if (res.me) {
              try { localStorage.setItem('sumbangin_last_profil', res.me.id); } catch (e) {}
            }
            Q('auth.boot', {}).then(function (boot) {
              Sesi.terapkanBoot(boot);
              Modal.close();
              App.renderShell();
              Router.tampilkan();
              Toast.show('Profil aktif: ' + (res.me && res.me.nama), 'ok');
            });
          }, function (er) { Toast.show(er.message, 'err'); });
        };
      };
      document.getElementById('btn-switch-sb').onclick = openSwitch;
      document.getElementById('btn-switch-mob').onclick = openSwitch;
    },

    init: function () {
      if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
        navigator.serviceWorker.register('sw.js').catch(function () {});
      }
      window.addEventListener('hashchange', function () {
        if (Sesi.me) Router.tampilkan();
      });

      var punyaSesi = Sesi.pulihkan();
      var bootLama = punyaSesi ? Sesi.bootTersimpan() : null;

      if (punyaSesi && bootLama) {
        // F5 tanpa menunggu (gas-scale-turbo2)
        Sesi.terapkanBoot(bootLama);
        Data.pulihkanSesi();
        this.renderShell();
        Router.tampilkan();
        API.panggil('auth.boot', {}, { diam: true }).then(function (b) {
          if (hashData(b) !== hashData(bootLama)) {
            Sesi.terapkanBoot(b);
            App.renderShell();
            Router.tampilkan({ diam: true });
          }
        }).catch(function () {});
      } else {
        this.renderLogin();
      }
    }
  };

  window.App = App;
  document.addEventListener('DOMContentLoaded', function () { App.init(); });
})();
