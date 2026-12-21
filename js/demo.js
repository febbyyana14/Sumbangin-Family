/**
 * Sumbangin Family — Adaptor Mode Demo Lokal (Aktif otomatis jika GAS_API_URL belum diisi)
 * Memungkinkan preview dan pengujian penuh seluruh alur UI/UX tanpa server GAS.
 * PIN Demo default: 123456
 */
window.DemoAPI = (function () {
  var STORE_KEY = 'sumbangin_demo_db_v1';
  var DEMO_PIN = '123456';

  function initDb() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (saved && saved.tx && saved.kontak) return saved;
    } catch (e) {}

    var db = {
      pins: { ayah: DEMO_PIN, ibu: DEMO_PIN, ortu: DEMO_PIN },
      branding: { namaWeb: 'Sumbangin Family', logoUrl: '' },
      anggota: [
        { id: 'ayah', nama: 'Ayah', role: 'Admin', tema: { warna: 'indigo', mode: 'light' } },
        { id: 'ibu', nama: 'Ibu', role: 'Admin', tema: { warna: 'indigo', mode: 'light' } },
        { id: 'ortu', nama: 'Orang Tua', role: 'Anggota', tema: { warna: 'indigo', mode: 'light' } }
      ],
      kategori: ['Pernikahan', 'Kelahiran', 'Khitanan', 'Takziah', 'Lainnya'],
      atasNama: ['Bapak/Ibu', 'Keluarga Kecil', 'Anak'],
      kontak: [
        { ID_Kontak: 'KNT-001', Nama_Pihak: 'Pak Budi', Alamat: 'Jl. Melati RT 02', Keterangan_Pembeda: 'Tetangga', Terakhir_Interaksi: '2026-12-18' },
        { ID_Kontak: 'KNT-002', Nama_Pihak: 'Pak Budi', Alamat: 'Jl. Sudirman', Keterangan_Pembeda: 'Teman Kantor', Terakhir_Interaksi: '2026-11-10' },
        { ID_Kontak: 'KNT-003', Nama_Pihak: 'Bu Siti Aminah', Alamat: 'Perum Blok C4', Keterangan_Pembeda: 'Tetangga', Terakhir_Interaksi: '2026-12-12' },
        { ID_Kontak: 'KNT-004', Nama_Pihak: 'Mas Andi', Alamat: 'Surabaya', Keterangan_Pembeda: 'Sepupu', Terakhir_Interaksi: '2026-10-05' }
      ],
      tx: [
        { ID_Transaksi: 'TX-20261218-01', Tanggal: '2026-12-18', Arah: 'Memberi', ID_Kontak: 'KNT-001', Nama_Pihak: 'Pak Budi', Alamat: 'Jl. Melati RT 02', Keterangan_Pembeda: 'Tetangga', Atas_Nama: 'Keluarga Kecil', Kategori_Acara: 'Pernikahan', Jenis_Sumbangan: 'Uang', Nominal_Uang: 250000, Detail_Barang: '', Status_Balasan: '-', Catatan: 'Resepsi anak pertama', Link_Bukti: '', Dicatat_Oleh: 'Ibu', Waktu_Input: '2026-12-18 10:15:00' },
        { ID_Transaksi: 'TX-20261212-02', Tanggal: '2026-12-12', Arah: 'Menerima', ID_Kontak: 'KNT-003', Nama_Pihak: 'Bu Siti Aminah', Alamat: 'Perum Blok C4', Keterangan_Pembeda: 'Tetangga', Atas_Nama: 'Keluarga Kecil', Kategori_Acara: 'Kelahiran', Jenis_Sumbangan: 'Uang & Barang', Nominal_Uang: 150000, Detail_Barang: 'Perlengkapan bayi + susu', Status_Balasan: 'Belum Dibalas', Catatan: 'Jenguk adik', Link_Bukti: '', Dicatat_Oleh: 'Ayah', Waktu_Input: '2026-12-12 16:40:00' },
        { ID_Transaksi: 'TX-20261110-03', Tanggal: '2026-11-10', Arah: 'Menerima', ID_Kontak: 'KNT-002', Nama_Pihak: 'Pak Budi', Alamat: 'Jl. Sudirman', Keterangan_Pembeda: 'Teman Kantor', Atas_Nama: 'Keluarga Kecil', Kategori_Acara: 'Khitanan', Jenis_Sumbangan: 'Uang', Nominal_Uang: 300000, Detail_Barang: '', Status_Balasan: 'Belum Dibalas', Catatan: 'Transfer BCA', Link_Bukti: '', Dicatat_Oleh: 'Ayah', Waktu_Input: '2026-11-10 09:20:00' },
        { ID_Transaksi: 'TX-20261005-04', Tanggal: '2026-10-05', Arah: 'Memberi', ID_Kontak: 'KNT-004', Nama_Pihak: 'Mas Andi', Alamat: 'Surabaya', Keterangan_Pembeda: 'Sepupu', Atas_Nama: 'Bapak/Ibu', Kategori_Acara: 'Takziah', Jenis_Sumbangan: 'Uang', Nominal_Uang: 500000, Detail_Barang: '', Status_Balasan: '-', Catatan: 'Titip lewat transfer', Link_Bukti: '', Dicatat_Oleh: 'Orang Tua', Waktu_Input: '2026-10-05 14:00:00' },
        { ID_Transaksi: 'TX-20260914-05', Tanggal: '2026-09-14', Arah: 'Memberi', ID_Kontak: 'KNT-001', Nama_Pihak: 'Pak Budi', Alamat: 'Jl. Melati RT 02', Keterangan_Pembeda: 'Tetangga', Atas_Nama: 'Keluarga Kecil', Kategori_Acara: 'Takziah', Jenis_Sumbangan: 'Barang/Sembako', Nominal_Uang: 0, Detail_Barang: 'Beras 10kg + Gula 2kg + Teh', Status_Balasan: '-', Catatan: '', Link_Bukti: '', Dicatat_Oleh: 'Ibu', Waktu_Input: '2026-09-14 08:30:00' }
      ]
    };
    saveDb(db);
    return db;
  }

  function saveDb(db) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); } catch (e) {}
  }

  function runAction(action, payload, token) {
    var db = initDb();
    var me = db.anggota[0];
    if (token && token.indexOf('demo.') === 0) {
      var uid = token.split('.')[1];
      me = db.anggota.filter(function (a) { return a.id === uid; })[0] || db.anggota[0];
    }

    if (action === 'auth.profil') {
      var br = db.branding || { namaWeb: 'Sumbangin Family', logoUrl: '' };
      return { ok: true, data: { anggota: db.anggota, branding: br, appName: br.namaWeb } };
    }
    if (action === 'auth.login') {
      var expectedPin = (db.pins && db.pins[payload.profilId]) || DEMO_PIN;
      if (String(payload.pin || '') !== expectedPin) {
        return { ok: false, error: { code: 'VALIDATION', message: 'PIN salah untuk profil ini. (Demo default: 123456)' } };
      }
      var pilih = db.anggota.filter(function (a) { return a.id === payload.profilId; })[0] || db.anggota[0];
      return { ok: true, data: { token: 'demo.' + pilih.id, me: pilih } };
    }
    if (action === 'auth.boot') {
      var bCount = db.tx.filter(function (r) { return r.Arah === 'Menerima' && r.Status_Balasan === 'Belum Dibalas'; }).length;
      return { ok: true, data: { me: me, pengaturan: { anggota: db.anggota, kategori: db.kategori, atasNama: db.atasNama, branding: db.branding || { namaWeb: 'Sumbangin Family', logoUrl: '' } }, belumBalasCount: bCount } };
    }
    if (action === 'auth.switch') {
      var target = db.anggota.filter(function (a) { return a.id === payload.profilId; })[0];
      if (!target) return { ok: false, error: { code: 'NOT_FOUND', message: 'Profil tidak ditemukan.' } };
      var targetPin = (db.pins && db.pins[target.id]) || DEMO_PIN;
      if (String(payload.pin || '') !== targetPin) {
        return { ok: false, error: { code: 'VALIDATION', message: 'PIN tidak sesuai untuk profil ' + target.nama + '.' } };
      }
      return { ok: true, data: { token: 'demo.' + target.id, me: target } };
    }
    if (action === 'dash.data') {
      var tahun = String(payload.tahun || new Date().getFullYear());
      var bulan = String(payload.bulan || (new Date().getMonth() + 1));
      if (bulan.length === 1) bulan = '0' + bulan;
      var prefixBulan = tahun + '-' + bulan;
      var bulanan = [];
      for (var m = 0; m < 12; m++) bulanan.push({ bulan: m + 1, memberi: 0, menerima: 0 });
      var totBulan = { memberi: 0, menerima: 0, barangMemberi: 0, barangMenerima: 0 };
      var totTahun = { memberi: 0, menerima: 0 };
      var perKat = {}, belumMap = {};

      db.tx.forEach(function (r) {
        var nom = Number(r.Nominal_Uang || 0);
        if (r.Tanggal.indexOf(tahun + '-') === 0) {
          var bi = parseInt(r.Tanggal.slice(5, 7), 10) - 1;
          if (bi >= 0 && bi < 12) {
            if (r.Arah === 'Memberi') { bulanan[bi].memberi += nom; totTahun.memberi += nom; }
            if (r.Arah === 'Menerima') { bulanan[bi].menerima += nom; totTahun.menerima += nom; }
          }
          perKat[r.Kategori_Acara] = (perKat[r.Kategori_Acara] || 0) + nom;
        }
        if (r.Tanggal.indexOf(prefixBulan) === 0) {
          if (r.Arah === 'Memberi') { totBulan.memberi += nom; if (r.Jenis_Sumbangan !== 'Uang') totBulan.barangMemberi++; }
          if (r.Arah === 'Menerima') { totBulan.menerima += nom; if (r.Jenis_Sumbangan !== 'Uang') totBulan.barangMenerima++; }
        }
        if (r.Arah === 'Menerima' && r.Status_Balasan === 'Belum Dibalas') {
          if (!belumMap[r.ID_Kontak]) belumMap[r.ID_Kontak] = { ID_Kontak: r.ID_Kontak, Nama_Pihak: r.Nama_Pihak, Alamat: r.Alamat || '', Keterangan_Pembeda: r.Keterangan_Pembeda || r.Alamat_atau_Keterangan || '', totalUang: 0, jumlah: 0 };
          belumMap[r.ID_Kontak].totalUang += nom;
          belumMap[r.ID_Kontak].jumlah++;
        }
      });

      var terbaru = db.tx.slice().sort(function (a, b) { return b.Tanggal.localeCompare(a.Tanggal); }).slice(0, 8);
      var katList = Object.keys(perKat).map(function (k) { return { nama: k, total: perKat[k] }; }).sort(function (a, b) { return b.total - a.total; });
      return { ok: true, data: { tahun: tahun, bulan: bulan, totBulan: totBulan, totTahun: totTahun, bulanan: bulanan, kategori: katList, belumBalas: Object.keys(belumMap).map(function (k) { return belumMap[k]; }), terbaru: terbaru } };
    }
    if (action === 'transaksi.list') {
      return { ok: true, data: db.tx.slice().sort(function (a, b) { return b.Tanggal.localeCompare(a.Tanggal); }) };
    }
    if (action === 'kontak.list') {
      return {
        ok: true,
        data: db.kontak.map(function (k) {
          var s = { memberiUang: 0, menerimaUang: 0, memberiKali: 0, menerimaKali: 0, belumDibalas: 0 };
          db.tx.forEach(function (r) {
            if (r.ID_Kontak !== k.ID_Kontak) return;
            if (r.Arah === 'Memberi') { s.memberiUang += Number(r.Nominal_Uang || 0); s.memberiKali++; }
            if (r.Arah === 'Menerima') { s.menerimaUang += Number(r.Nominal_Uang || 0); s.menerimaKali++; if (r.Status_Balasan === 'Belum Dibalas') s.belumDibalas++; }
          });
          return Object.assign({}, k, s);
        })
      };
    }
    if (action === 'transaksi.save') {
      var idK = payload.ID_Kontak;
      var alm = payload.Alamat || '';
      var ket = payload.Keterangan_Pembeda || '';
      if (!idK) {
        var found = db.kontak.filter(function (k) {
          return k.Nama_Pihak.toLowerCase() === payload.Nama_Pihak.toLowerCase() &&
                 (k.Keterangan_Pembeda || '').toLowerCase() === ket.toLowerCase() &&
                 (k.Alamat || '').toLowerCase() === alm.toLowerCase();
        })[0];
        if (found) idK = found.ID_Kontak;
        else {
          idK = 'KNT-' + Math.random().toString(36).slice(2, 6).toUpperCase();
          db.kontak.push({ ID_Kontak: idK, Nama_Pihak: payload.Nama_Pihak, Alamat: alm, Keterangan_Pembeda: ket, Terakhir_Interaksi: payload.Tanggal });
        }
      }
      var row = {
        ID_Transaksi: payload.ID_Transaksi || ('TX-' + Date.now()),
        Tanggal: payload.Tanggal,
        Arah: payload.Arah,
        ID_Kontak: idK,
        Nama_Pihak: payload.Nama_Pihak,
        Alamat: alm,
        Keterangan_Pembeda: ket,
        Atas_Nama: payload.Atas_Nama || 'Keluarga Kecil',
        Kategori_Acara: payload.Kategori_Acara || 'Pernikahan',
        Jenis_Sumbangan: payload.Jenis_Sumbangan || 'Uang',
        Nominal_Uang: Number(payload.Nominal_Uang || 0),
        Detail_Barang: payload.Detail_Barang || '',
        Status_Balasan: payload.Status_Balasan || (payload.Arah === 'Menerima' ? 'Belum Dibalas' : '-'),
        Catatan: payload.Catatan || '',
        Link_Bukti: payload.fotoBase64 || payload.Link_Bukti || '',
        Dicatat_Oleh: me.nama,
        Waktu_Input: new Date().toISOString().slice(0, 19).replace('T', ' ')
      };
      var idx = -1;
      db.tx.forEach(function (t, i) { if (t.ID_Transaksi === row.ID_Transaksi) idx = i; });
      if (idx > -1) db.tx[idx] = row;
      else db.tx.unshift(row);

      var ditandai = 0;
      if (payload.Arah === 'Memberi' && payload.tandaiSudahDibalas) {
        db.tx.forEach(function (t) {
          if (t.ID_Kontak === idK && t.Arah === 'Menerima' && t.Status_Balasan === 'Belum Dibalas') {
            t.Status_Balasan = 'Sudah Dibalas';
            ditandai++;
          }
        });
      }
      saveDb(db);
      return { ok: true, data: { ID_Transaksi: row.ID_Transaksi, ID_Kontak: idK, ditandaiCount: ditandai } };
    }
    if (action === 'transaksi.tandaiBalas') {
      db.tx.forEach(function (t) {
        if ((payload.ID_Transaksi && t.ID_Transaksi === payload.ID_Transaksi) || (payload.ID_Kontak && t.ID_Kontak === payload.ID_Kontak && t.Arah === 'Menerima')) {
          t.Status_Balasan = payload.Status_Balasan || 'Sudah Dibalas';
        }
      });
      saveDb(db);
      return { ok: true, data: { updated: 1 } };
    }
    if (action === 'transaksi.delete') {
      db.tx = db.tx.filter(function (t) { return t.ID_Transaksi !== payload.ID_Transaksi; });
      saveDb(db);
      return { ok: true, data: { deleted: payload.ID_Transaksi } };
    }
    if (action === 'pengaturan.get') {
      return { ok: true, data: { anggota: db.anggota, kategori: db.kategori, atasNama: db.atasNama, tema: db.tema || { warna: 'indigo', mode: 'light' } } };
    }
    if (action === 'pengaturan.save') {
      if (payload.anggota) {
        db.anggota = payload.anggota.map(function (a) {
          var copy = Object.assign({}, a);
          if (copy.fotoBase64) { copy.fotoUrl = copy.fotoBase64; delete copy.fotoBase64; }
          return copy;
        });
      }
      if (payload.kategori) db.kategori = payload.kategori;
      if (payload.atasNama) db.atasNama = payload.atasNama;
      if (payload.branding) {
        db.branding = {
          namaWeb: payload.branding.namaWeb || 'Sumbangin Family',
          logoUrl: payload.branding.resetLogo ? '' : (payload.branding.logoBase64 || payload.branding.logoUrl || '')
        };
      }
      if (payload.resetPinUserId && db.pins) {
        db.pins[payload.resetPinUserId] = DEMO_PIN;
      }
      saveDb(db);
      return { ok: true, data: { saved: true } };
    }
    if (action === 'profil.saveSelf') {
      db.anggota = db.anggota.map(function (a) {
        if (a.id !== me.id) return a;
        var copy = Object.assign({}, a);
        if (payload.tema) copy.tema = payload.tema;
        if (payload.fotoBase64) copy.fotoUrl = payload.fotoBase64;
        if (payload.nama) copy.nama = payload.nama;
        return copy;
      });
      var pinChanged = false;
      if (payload.pinBaru && String(payload.pinBaru).trim().length >= 4) {
        if (!db.pins) db.pins = {};
        db.pins[me.id] = String(payload.pinBaru).trim();
        pinChanged = true;
      }
      saveDb(db);
      return { ok: true, data: { saved: true, pinChanged: pinChanged } };
    }
    if (action === 'backup.all') {
      return { ok: true, data: { exportedAt: new Date().toISOString(), appVersion: '1.0.0-demo', transaksi: db.tx, kontak: db.kontak, pengaturan: { anggota: db.anggota, kategori: db.kategori, atasNama: db.atasNama, tema: db.tema || { warna: 'indigo', mode: 'light' } } } };
    }
    return { ok: false, error: { code: 'NOT_FOUND', message: 'Aksi tidak dikenal.' } };
  }

  return {
    handle: function (req) {
      return new Promise(function (resolve) {
        setTimeout(function () {
          var res;
          if (req.action === 'batch') {
            res = {
              ok: true,
              data: (req.payload.calls || []).map(function (c) { return runAction(c.action, c.payload || {}, req.token); })
            };
          } else {
            var sesudah = req.payload && req.payload._sesudah;
            res = runAction(req.action, req.payload || {}, req.token);
            if (res.ok && sesudah) {
              var tok = (res.data && res.data.token) || req.token;
              res.sesudah = sesudah.map(function (c) { return runAction(c[0], c[1] || {}, tok); });
            }
          }
          res.ms = 65;
          res.v = '1.0.0-demo';
          resolve(res);
        }, 70);
      });
    }
  };
})();
