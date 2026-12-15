(window.PAGES = window.PAGES || []).push({id: 'praktikum-uts', label: 'Praktikum UTS', color: '#0aa38a', title: 'Praktikum UTS (Bab 1–9)', html: String.raw`
<div class="ph" style="background:linear-gradient(135deg,#0aa38a,#2bd9a8)">
<svg class="dots" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="#fff" stroke-width="4"/><circle cx="50" cy="50" r="36" fill="none" stroke="#fff" stroke-width="2"/><circle cx="38" cy="42" r="5" fill="#fff"/><circle cx="60" cy="58" r="7" fill="#fff"/><circle cx="58" cy="36" r="3" fill="#fff"/></svg>
<h1>Praktikum UTS: Bab 1 sampai 9</h1>
<p>Semua bab disusun Dr. Rika Indri Astuti, M.Si. Isinya keterampilan dasar: sterilisasi, membuat medium, mikrob di sekitar kita, mikroskop, teknik aseptik, pipet serologis, isolasi biakan murni, dan preparat hidup. Setiap bab berisi tujuan, prinsip, alat & bahan, langkah kerja, hasil yang diharapkan, titik rawan soal, dan latihan.</p>
<div class="chips"><span class="chip">Diagram alat & prosedur</span><span class="chip">Kalkulator medium</span><span class="chip">Soal ujian praktikum per bab</span></div>
</div>
<div class="warn"><b>Catatan urutan bab.</b> Catatan UPRAK teman memakai urutan berbeda (Bab 1 = mikroorganisme sekitar, Bab 8 = sterilisasi). Di sini dipakai urutan <b>panduan resmi</b> (Januari 2024). Ujian praktikum (UP) sering mencakup semua bab, jadi pelajari juga halaman Praktikum UAS.</div>

<!-- BAB 1 -->
<section class="sec card" id="p-steril" data-t="Bab 1. Sterilisasi bahan & peralatan">
<h2><span class="n">1</span>Sterilisasi bahan dan peralatan</h2>
<div class="baby"><b>Steril</b> = bersih total, semua makhluk hidup (sampai spora yang paling bandel) mati. Caranya bisa dengan <b>panas</b> (seperti memasak di panci presto), <b>radiasi</b>, <b>disaring</b>, atau <b>bahan kimia</b>. Autoklaf = panci presto laboratorium.</div>
<p><b>Tujuan:</b> memahami jenis metode sterilisasi dan menguasai sterilisasi dengan autoklaf.</p>
<h3>Prinsip</h3>
<ul><li><b>Sterilisasi</b>: pengendalian organisme dengan <b>mematikan semua organisme</b> dalam benda/bahan, termasuk spora tahan panas.</li>
<li>Sarana <b>fisik</b>: panas, radiasi, filtrasi. Sarana <b>kimia</b>: desinfektan & antiseptik. Saat aseptik: menyeka meja dengan <b>alkohol 70%</b> (kimia) & membakar lup (fisik, panas).</li></ul>
<div class="tw"><table class="stack"><thead><tr><th></th><th>Sterilisasi basah (panas lembap)</th><th>Sterilisasi kering (panas kering)</th></tr></thead><tbody>
<tr><td>Alat</td><td><b>Autoklaf</b> (sterilisator uap)</td><td><b>Oven</b></td></tr>
<tr><td>Kondisi</td><td><b>121 °C, 15 menit, tekanan 1 atm</b> (di atas tekanan atmosfer, ±2 atm absolut / 15 psi) di permukaan laut</td><td><b>160 °C ± 2 jam</b></td></tr>
<tr><td>Prinsip</td><td>Uap air jenuh bertekanan (seperti pressure cooker); denaturasi & koagulasi protein, lebih cepat karena uap menghantarkan panas lebih baik</td><td>Konduksi panas tanpa kelembapan; oksidasi komponen sel; butuh suhu lebih tinggi & lebih lama</td></tr>
<tr><td>Untuk</td><td><b>Medium pertumbuhan</b>, larutan, alat tahan uap</td><td><b>Alat gelas</b>: tabung reaksi, pipet, cawan petri kaca</td></tr>
</tbody></table></div>
<ul><li>Di tempat <b>lebih tinggi</b> dari permukaan laut perlu tekanan &gt; 1 atm untuk mencapai 121 °C (titik didih air turun).</li>
<li><b>Bahan tidak tahan panas</b> (vitamin, antibiotik, serum, urea, enzim): disterilkan dengan <b>filtrasi</b> membran 0,22–0,45 µm (pertanyaan UP Bab 1). Alat plastik/medis sekali pakai: radiasi gamma/UV atau gas etilen oksida.</li></ul>
<h3>Bagian autoklaf</h3>
<figure><svg viewBox="0 0 640 270" role="img" aria-label="Autoklaf digital"><g class="svgt" font-size="12">
<rect x="200" y="70" width="220" height="170" rx="20" fill="#e0f7f1" stroke="#0aa38a" stroke-width="4"/>
<path d="M190 70Q310 20 430 70Z" fill="#9fe5d2" stroke="#0aa38a" stroke-width="4"/>
<circle cx="260" cy="45" r="14" fill="#fff" stroke="#333" stroke-width="2"/><path d="M260 45l8-6" stroke="#e0287a" stroke-width="2"/>
<rect x="300" y="18" width="20" height="16" fill="#f6b917"/><rect x="345" y="26" width="16" height="14" fill="#7b3fe4"/>
<path d="M310 18c0-20 30-20 30-40" stroke="#555" stroke-width="2" fill="none"/>
<rect x="225" y="120" width="170" height="90" rx="8" fill="#fff" stroke="#999" stroke-dasharray="5 4"/><rect x="245" y="135" width="16" height="60" rx="6" fill="#ffd6e7"/><rect x="275" y="135" width="16" height="60" rx="6" fill="#ffd6e7"/><rect x="305" y="135" width="16" height="60" rx="6" fill="#ffd6e7"/>
<rect x="200" y="225" width="60" height="12" fill="#2b59ff"/><rect x="420" y="100" width="18" height="40" fill="#f06a12"/><rect x="420" y="200" width="30" height="8" fill="#555"/>
</g><g font-size="12" class="svgl">
<text x="20" y="40">1. Alat tolok tekanan (manometer)</text><line x1="200" y1="40" x2="246" y2="45" stroke="#555"/>
<text x="460" y="20">4. Katup pengatur uap otomatis</text><line x1="458" y1="16" x2="322" y2="24" stroke="#555"/>
<text x="460" y="45">5. Katup pengatur uap manual</text><line x1="458" y1="41" x2="362" y2="33" stroke="#555"/>
<text x="20" y="90">3. Tutup autoklaf</text><line x1="120" y1="86" x2="210" y2="62" stroke="#555"/>
<text x="460" y="120">7. Pengait tutup/pengunci</text><line x1="458" y1="117" x2="440" y2="117" stroke="#555"/>
<text x="460" y="210">6. Saluran pengeluaran air</text><line x1="458" y1="206" x2="452" y2="204" stroke="#555"/>
<text x="20" y="170">8. Badan sterilisator/kontainer</text><line x1="190" y1="166" x2="205" y2="166" stroke="#555"/>
<text x="20" y="255">Keranjang + tabung medium tegak dalam plastik tahan panas</text><text x="20" y="20">2. Pemutar tutup autoklaf (di atas tutup)</text>
</g></svg><figcaption>Bagian autoklaf digital (Gambar 1.2 panduan): 1 alat tolok tekanan, 2 pemutar tutup, 3 tutup, 4 katup pengatur uap otomatis, 5 katup pengatur uap manual, 6 saluran pengeluaran air, 7 pengait tutup/pengunci, 8 badan sterilisator. <b>Autoklaf konvensional</b> (Gambar 1.1): 1 alat tolok tekanan, 2 sumbat pengaman, 3 klep pengaman dengan pengatur aliran uap, 4 panah penunjuk, 5 saluran pengarah, 6 tabung pengeluaran fleksibel, 7 wadah aluminium dalam, 8 baut & mur, 9 badan sterilisator.</figcaption></figure>
<div class="mem">Digital: <b>"Tolok-Putar-Tutup, Otomatis-Manual, Air-Kait-Badan"</b> (1–8). Konvensional: <b>"Tolok-Sumbat-Klep-Panah, Arah-Fleksibel-Aluminium-Baut-Badan"</b> (1–9). Fungsi tolok tekanan = menunjukkan tekanan; klep/katup pengatur uap = mengatur keluarnya uap sehingga tekanan & suhu 121 °C tercapai.</div>
<h3>Langkah kerja autoklaf</h3>
<ol><li>Masukkan bahan dalam <b>plastik tahan panas</b>, tutup, letakkan di keranjang besi; larutan dalam tabung <b>tegak</b>.</li>
<li>Pastikan autoklaf tersambung listrik.</li>
<li>Tuang <b>air suling</b> ke tabung autoklaf, perhatikan ambang batas volume air.</li>
<li>Atur letak bahan, beri <b>ruang antarbahan</b> (agar uap merata).</li>
<li>Tutup rapat & pasang pengait. Tutup yang tidak rapat: air/uap keluar, terdengar <b>desis</b>, suhu 121 °C sulit tercapai.</li>
<li>Atur <b>121 °C, 15 menit</b>.</li>
<li>Tekan ON. Konvensional: buka klep pengaman saat menutup tutup; setelah air mendidih (bunyi desis) klep ditutup agar 121 °C tercapai. Digital: otomatis.</li>
<li>Selesai: pastikan <b>tekanan nol</b> sebelum membuka; jangan membuka saat suhu & tekanan tinggi; buka perlahan, angkat keranjang.</li></ol>
<div class="app"><b>Aplikasi sipil & lingkungan:</b> prinsip suhu-waktu-tekanan dipakai pada <b>sterilisasi limbah medis</b> (autoklaf limbah infeksius sebelum ke TPA), <b>pasteurisasi/higienisasi lumpur</b> IPAL (70 °C 30 menit) sebelum dipakai sebagai pupuk, dan <b>filtrasi membran</b> pada pengolahan air minum (bahan sensitif panas analog dengan air yang tidak mungkin direbus skala kota).</div>
<div data-quiz="pu-steril"></div>
<label class="done-chk"><input type="checkbox" data-k="pu1"> Bab 1 dikuasai</label>
</section>

<!-- BAB 2 -->
<section class="sec card" id="p-medium" data-t="Bab 2. Penyiapan medium pertumbuhan">
<h2><span class="n">2</span>Penyiapan medium pertumbuhan</h2>
<div class="baby">Medium = <b>makanan bakteri</b> di laboratorium. Isinya air, sumber karbon, nitrogen, energi, mineral, vitamin. Kalau ditambah <b>agar-agar</b> jadi padat seperti jeli. Bentuknya bisa di <b>cawan</b> (agar cawan) atau <b>tabung miring</b> (agar miring).</div>
<p><b>Tujuan:</b> memahami macam medium dan menguasai cara menyiapkannya.</p>
<h3>Konsep</h3>
<ul><li>Kebutuhan dasar: <b>air, sumber karbon, sumber nitrogen, sumber energi, mineral, faktor tumbuh</b> (vitamin, asam amino); sebagian butuh ion logam.</li>
<li>Faktor lingkungan: <b>pH</b> (bakteri asidofilik: pH 4–5), <b>suhu</b> (mikrobiota tubuh 37 °C; lainnya suhu ruang 25–28 °C), <b>oksigen</b> (anaerob: O₂ diganti N₂).</li>
<li>Medium kaya nutrisi seperti <b>kaldu nutrien</b> = <b>medium serbaguna</b>.</li></ul>
<div class="tw"><table class="stack"><thead><tr><th>Dasar penggolongan</th><th>Jenis</th><th>Keterangan</th></tr></thead><tbody>
<tr><td rowspan="2">Komposisi kimia</td><td><b>Sintetis (defined)</b></td><td>Semua komponen diketahui rumus & jumlahnya pasti</td></tr>
<tr><td><b>Kompleks/semi-alami</b></td><td>Mengandung ekstrak daging, ekstrak khamir, pepton (komposisi pasti tidak diketahui) → NA, NB, TSA, PDA</td></tr>
<tr><td rowspan="2">Fungsi/kandungan</td><td><b>Selektif</b></td><td>Menghambat satu/lebih kelompok tanpa menghambat organisme yang diinginkan</td></tr>
<tr><td><b>Diferensial</b></td><td>Membedakan tipe bakteri (warna/bentuk koloni)</td></tr>
<tr><td rowspan="3">Kepadatan</td><td>Cair</td><td>Membiakkan, uji fermentasi (NB)</td></tr>
<tr><td>Semi-padat (agar <b>0,75–1%</b>)</td><td>Uji <b>motilitas</b>, uji antagonisme</td></tr>
<tr><td>Padat (agar <b>1,5–2%</b>)</td><td>Pemurnian, isolasi, kuantitasi</td></tr>
</tbody></table></div>
<div class="mem">Pemadat = <b>agar-agar</b>, ditambahkan <b>SEBELUM sterilisasi</b>. Padat 1,5–2%, semi-padat 0,75–1%.</div>
<h3>Langkah kerja (NA 100 ml)</h3>
<ol><li>Baca komposisi pada botol NA; tentukan massa untuk 100 ml (panduan: <b>2 g NA / 100 ml</b>).</li>
<li>Ukur 100 ml air suling dengan gelas ukur, tuang ke gelas piala.</li>
<li>Timbang 2 g NA di atas kertas timbang/lensa; <b>tera (nol-kan) timbangan</b> dengan kertasnya dulu.</li>
<li>Masukkan ke air, aduk (batang pengaduk / <b>magnetic stir bar</b>).</li>
<li>Panaskan di <b>hot plate</b> sampai mendidih (larut sempurna), mulut gelas boleh ditutup aluminium foil.</li>
<li>Pipet <b>12 ml</b> ke masing-masing <b>8 tabung</b> (untuk agar cawan) dan <b>4 ml</b> ke 1 tabung (untuk agar miring).</li>
<li>Sumbat kapas, sterilkan <b>121 °C 15 menit</b>.</li>
<li>Penuangan: dinginkan hingga <b>±50 °C</b> (masih cair, bisa dipegang). Tabung 4 ml segera dimiringkan di <b>papan miring</b>. Cawan diberi label (kelompok, tanggal, nama medium) di <b>bagian bawah</b>; tuang 12 ml secara aseptik; biarkan memadat; simpan tertutup.</li></ol>
<div class="ex"><b>Contoh hitung UP:</b> massa bubuk untuk <b>480 ml</b> bila label 20 g/L: 20 × 0,48 = <b>9,6 g</b>. Catatan UPRAK teman: "1000 ml 30 g NA, 750 ml 22,5 g" (label 30 g/L: 30 × 0,75 = 22,5 g). Selalu pakai angka pada label yang diberikan soal.</div>
<div data-calc="med"></div><div data-gen="med"></div>
<div class="app"><b>Aplikasi sipil & lingkungan:</b> penyiapan medium (LSTB, BGLB, EMB, m-Endo) adalah pekerjaan rutin <b>laboratorium kualitas air</b> PDAM/Dinas Lingkungan Hidup untuk uji coliform sesuai baku mutu air minum (Permenkes). Medium selektif juga dipakai mengisolasi bakteri pendegradasi limbah (misalnya medium mineral + minyak sebagai satu-satunya sumber karbon).</div>
<div data-quiz="pu-medium"></div>
<label class="done-chk"><input type="checkbox" data-k="pu2"> Bab 2 dikuasai</label>
</section>

<!-- BAB 3 -->
<section class="sec card" id="p-sekitar" data-t="Bab 3. Mikroorganisme di sekitar kita">
<h2><span class="n">3</span>Mikroorganisme yang umum dijumpai di sekitar kita</h2>
<div class="baby">Mikrob ada di mana-mana: di udara, meja, jari, rambut, lidah. Kita "memancing" mereka dengan membuka cawan atau menempelkan jari di agar. Dua hari kemudian muncul bintik-bintik (koloni) yang membuktikan mereka ada.</div>
<p><b>Tujuan:</b> mengamati jenis mikroorganisme di area laboratorium & permukaan tubuh.</p>
<div class="tw"><table class="stack"><thead><tr><th>Cawan</th><th>Sumber</th><th>Cara</th><th>Inkubasi</th></tr></thead><tbody>
<tr><td><b>PDA</b> (agar dekstrosa kentang) atau SA (Sabouraud dextrose agar), untuk fungi</td><td><b>Udara</b></td><td>Cawan dibuka di meja <b>1 jam</b>, tutup, letakkan terbalik</td><td>Suhu ruang, 2 hari</td></tr>
<tr><td><b>NA</b> (agar nutrien)</td><td><b>Permukaan meja kerja</b></td><td>Penyeka steril dicelup air steril, diulas ke meja, dioles tanpa menekan ke agar</td><td>37 °C, 2 hari</td></tr>
<tr><td><b>TSA</b> (agar kedelai triptikase), nutrien lebih kompleks</td><td><b>Bagian tubuh</b>: jari, rambut, jilatan lidah, percikan bersin/batuk</td><td>Agar disentuhkan langsung</td><td>37 °C, 2 hari</td></tr>
</tbody></table></div>
<div class="warn">Panduan menulis "buka tutup cawan TSA atau PDA" untuk udara, padahal TSA dipakai juga untuk tubuh. Catatan teman: <b>TSA = bagian tubuh, PDA = udara, NA = meja</b>. Pakai pemetaan ini saat ujian.</div>
<ul><li>Label ditulis di <b>bagian bawah cawan</b> (bukan tutup, agar tutup tidak tertukar). Cawan diinkubasi <b>terbalik</b> (mencegah tetesan air kondensasi jatuh ke permukaan agar dan menyebarkan koloni).</li>
<li>Pengamatan: jumlah macam koloni, sketsa, ciri utama dua koloni terbanyak.</li></ul>
<h3>Morfologi koloni</h3>
<figure><svg viewBox="0 0 640 210" role="img" aria-label="Morfologi koloni"><g class="svgt" font-size="11.5">
<text x="10" y="18" font-weight="700">Bentuk (dilihat dari atas)</text>
<circle cx="40" cy="55" r="20" fill="#9fe5d2" stroke="#0aa38a" stroke-width="2"/><text x="40" y="92" text-anchor="middle">Circular</text>
<path d="M110 40c10-10 30 0 25 15s10 25-10 25-30-10-25-20 0-15 10-20z" fill="#9fe5d2" stroke="#0aa38a" stroke-width="2"/><text x="125" y="92" text-anchor="middle">Irregular</text>
<path d="M200 55c0-20 30-20 30 0M215 35l-15-15M215 35l15-15M215 75l-12 12M215 75l12 12M195 55l-18 0M235 55l18 0" stroke="#0aa38a" stroke-width="3" fill="none"/><text x="215" y="102" text-anchor="middle">Rhizoid/filamen</text>
<circle cx="300" cy="55" r="20" fill="#9fe5d2" stroke="#0aa38a" stroke-width="2"/><path d="M290 45l20 20M310 45l-20 20" stroke="#0aa38a"/><text x="300" y="92" text-anchor="middle">Punctiform (kecil)</text>
<text x="350" y="18" font-weight="700">Tepian</text>
<circle cx="380" cy="55" r="18" fill="none" stroke="#2b59ff" stroke-width="3"/><text x="380" y="92" text-anchor="middle">Entire (rata)</text>
<path d="M440 55a18 18 0 1 0 36 0a18 18 0 1 0-36 0" fill="none" stroke="#2b59ff" stroke-width="3" stroke-dasharray="4 3"/><text x="458" y="92" text-anchor="middle">Undulate (berombak)</text>
<path d="M525 40l8 6 8-8 6 10 10-2-2 10 8 6-8 6 2 10-10-2-6 10-8-8-8 6-2-10-10-2 6-8-6-8 10-2z" fill="none" stroke="#2b59ff" stroke-width="2"/><text x="545" y="92" text-anchor="middle">Lobate/serrate</text>
<text x="10" y="130" font-weight="700">Elevasi (dilihat dari samping)</text>
<path d="M30 180h80" stroke="#555" stroke-width="2"/><path d="M40 180h60v-4h-60z" fill="#f6b917"/><text x="70" y="200" text-anchor="middle">Flat</text>
<path d="M140 180h80" stroke="#555" stroke-width="2"/><path d="M150 180q30-15 60 0z" fill="#f6b917"/><text x="180" y="200" text-anchor="middle">Raised</text>
<path d="M250 180h80" stroke="#555" stroke-width="2"/><path d="M260 180q30-40 60 0z" fill="#f6b917"/><text x="290" y="200" text-anchor="middle">Convex</text>
<path d="M360 180h80" stroke="#555" stroke-width="2"/><path d="M370 180q30-15 25-30q5 15 35 30z" fill="#f6b917"/><text x="400" y="200" text-anchor="middle">Umbonate</text>
<path d="M470 180h80" stroke="#555" stroke-width="2"/><path d="M480 180q10-20 20-20q10 10 20 0q10 0 20 20z" fill="#f6b917"/><text x="510" y="200" text-anchor="middle">Crateriform/umbilicate</text>
</g></svg><figcaption>Ciri koloni: diameter, warna, elevasi, tepian, bentuk, konsistensi, bau. Contoh: <i>E. coli</i> circular, entire; <i>S. marcescens</i> merah; <i>S. aureus</i> kuning keemasan; koloni kapang berfilamen seperti kapas.</figcaption></figure>
<div class="app"><b>Aplikasi sipil & lingkungan:</b> metode "settle plate" (cawan terbuka) adalah dasar <b>pemantauan bioaerosol</b> dan kualitas udara dalam ruang (rumah sakit, gedung ber-AC, sick building syndrome), serta pemantauan udara di sekitar <b>IPAL & TPA</b>. Usap permukaan (swab) dipakai pada audit higienitas fasilitas air minum & pangan.</div>
<div data-quiz="pu-sekitar"></div>
<label class="done-chk"><input type="checkbox" data-k="pu3"> Bab 3 dikuasai</label>
</section>

<!-- BAB 4-5 -->
<section class="sec card" id="p-mikroskop" data-t="Bab 4–5. Mikroskop medan terang">
<h2><span class="n">4–5</span>Pengenalan & penggunaan mikroskop majemuk medan terang</h2>
<div class="baby">Mikroskop = <b>dua kaca pembesar bertumpuk</b>. Lensa bawah (<b>objektif</b>) membesarkan dulu, lensa atas tempat mata mengintip (<b>okuler</b>) membesarkan lagi. Untuk perbesaran paling kuat (100×) kita meneteskan <b>minyak imersi</b> supaya cahaya tidak "tumpah" ke samping.</div>
<h3>Jenis mikroskop</h3>
<ul><li><b>Mikroskop cahaya</b> (gelombang cahaya): <b>medan terang</b> (brightfield), medan gelap (darkfield), kontras fase, pendar fluor (fluoresensi).</li>
<li><b>Mikroskop elektron</b> (elektron): <b>TEM</b> (transmisi, struktur dalam) dan <b>SEM</b> (payar/scanning, permukaan 3D).</li>
<li><b>Medan terang</b>: medan sekeliling spesimen <b>terang</b>, spesimen <b>gelap</b>, karena cahaya diteruskan tanpa perubahan.</li>
<li><b>Majemuk</b> = dua sistem lensa terpisah (objektif + okuler); binokuler = dua okuler.</li></ul>
<figure><svg viewBox="0 0 640 330" role="img" aria-label="Bagian mikroskop"><g class="svgt">
<path d="M330 300h160v-20h-160z" fill="#5a6b8c"/>
<path d="M440 280c30-60 30-140-10-200" stroke="#5a6b8c" stroke-width="26" fill="none"/>
<rect x="300" y="40" width="40" height="80" rx="6" fill="#7b8db0" transform="rotate(-20 320 80)"/>
<rect x="280" y="20" width="22" height="30" fill="#333" transform="rotate(-20 290 35)"/><rect x="320" y="10" width="22" height="30" fill="#333" transform="rotate(-20 330 25)"/>
<path d="M300 125h70l-10 20h-50z" fill="#4a5a7a"/>
<rect x="312" y="145" width="10" height="28" fill="#c0c8d8"/><rect x="330" y="145" width="10" height="34" fill="#c0c8d8"/><rect x="348" y="145" width="10" height="22" fill="#c0c8d8"/>
<rect x="270" y="195" width="160" height="12" fill="#2b2b2b"/><rect x="300" y="190" width="40" height="5" fill="#9fe5d2"/>
<rect x="315" y="210" width="40" height="20" fill="#888"/><rect x="320" y="232" width="30" height="8" fill="#bbb"/>
<circle cx="335" cy="268" r="10" fill="#f6b917"/>
<circle cx="452" cy="200" r="16" fill="#2b2b2b"/><circle cx="452" cy="200" r="8" fill="#888"/>
</g><g font-size="12.5" class="svgl">
<text x="20" y="30">Lensa okuler (bayangan maya, 10×)</text><line x1="215" y1="26" x2="285" y2="26" stroke="#0aa38a"/>
<text x="20" y="140">Revolver/hidung berputar</text><line x1="175" y1="136" x2="300" y2="135" stroke="#0aa38a"/>
<text x="20" y="165">Lensa objektif 10×, 40–45×, 100×</text><line x1="225" y1="161" x2="310" y2="160" stroke="#0aa38a"/>
<text x="20" y="200">Meja pentas + penjepit preparat</text><line x1="210" y1="196" x2="270" y2="200" stroke="#0aa38a"/>
<text x="20" y="225">Kondensor (pengumpul cahaya)</text><line x1="200" y1="221" x2="315" y2="220" stroke="#0aa38a"/>
<text x="20" y="245">Diafragma iris (atur jumlah cahaya)</text><line x1="225" y1="241" x2="320" y2="236" stroke="#0aa38a"/>
<text x="20" y="272">Sumber iluminasi (lampu)</text><line x1="170" y1="268" x2="325" y2="268" stroke="#0aa38a"/>
<text x="480" y="190">Pemfokus kasar (makro)</text><text x="480" y="208">& halus (mikro)</text><line x1="478" y1="196" x2="468" y2="200" stroke="#0aa38a"/>
<text x="480" y="120">Lengan</text><text x="500" y="300">Kaki/dasar</text>
</g></svg><figcaption>Bagian mikroskop binokuler (Gambar 5.1 panduan).</figcaption></figure>
<div class="tw"><table class="stack"><thead><tr><th>Bagian</th><th>Fungsi</th></tr></thead><tbody>
<tr><td>Lensa okuler</td><td>Dekat mata; memperbesar bayangan nyata dari objektif menjadi <b>bayangan maya</b></td></tr>
<tr><td>Lensa objektif</td><td>Dekat spesimen; perbesaran awal, membentuk <b>bayangan nyata</b> yang diproyeksikan ke okuler. 10× (kekuatan rendah), 40–45× (kering kekuatan tinggi), 100× (imersi minyak)</td></tr>
<tr><td>Revolver (hidung berputar)</td><td>Tempat & pemutar lensa objektif</td></tr>
<tr><td>Meja pentas</td><td>Tempat preparat</td></tr>
<tr><td>Pemfokus kasar</td><td>Menaik-turunkan meja/tabung cepat, fokus awal</td></tr>
<tr><td>Pemfokus halus</td><td>Fokus tajam, gerakan lambat</td></tr>
<tr><td>Kondensor</td><td>Sistem lensa <b>pengumpul cahaya</b> di bawah meja pentas</td></tr>
<tr><td>Diafragma iris</td><td>Mengatur <b>jumlah cahaya</b> yang masuk (kontras)</td></tr>
<tr><td>Sumber iluminasi</td><td>Lampu</td></tr>
</tbody></table></div>
<ul><li><b>Perbesaran total = perbesaran objektif × okuler</b> (100× × 10× = 1.000×).</li>
<li><b>Numerical aperture (NA)</b>: pernyataan matematis kerucut cahaya dari kondensor yang dikumpulkan objektif. <b>NA makin tinggi → cahaya masuk makin banyak → resolusi makin tinggi.</b> Resolusi d = 0,61λ/NA (makin kecil d, makin tajam).</li>
<li><b>Minyak imersi</b> (lensa 100×): ujung lensa 100× sangat kecil sehingga sedikit cahaya masuk. Minyak imersi punya <b>indeks bias sama dengan kaca</b> (±1,52), mengisi ruang antara preparat & lensa, <b>mencegah cahaya hilang/terbiaskan</b> sehingga cahaya hemat dan fokus tajam.</li>
<li><b>Parfokal</b>: objek tetap (hampir) fokus saat lensa objektif diganti; cukup atur pemfokus halus.</li></ul>
<h3>Prosedur penggunaan (preparat khamir <i>Saccharomyces cerevisiae</i>)</h3>
<ol><li>Bawa mikroskop <b>tegak dengan dua tangan</b> (satu memegang lengan, satu menyangga dasar). Jangan sentuh lensa; bersihkan dengan <b>kertas lensa</b>.</li>
<li>Nyalakan lampu, letakkan preparat, buka diafragma penuh.</li>
<li>Mulai dari <b>10×</b>: naikkan meja hingga 5–6 mm dari lensa; sambil melihat okuler, putar pemfokus kasar <b>menjauhkan</b> meja dari lensa; lalu pemfokus halus. Gambar.</li>
<li>Ganti ke <b>40–45×</b> (hati-hati jangan menabrak preparat), atur fokus halus. Gambar.</li>
<li>Teteskan <b>minyak imersi</b> (ujung tusuk gigi) tanpa mengubah pemfokus kasar, putar ke <b>100×</b>, fokus halus. Gambar.</li>
<li>Bersihkan lensa dengan kertas lensa; simpan dengan lensa <b>terendah</b> pada posisi kerja.</li></ol>
<div class="mem"><b>"Rendah dulu, tinggi kemudian; kasar dulu, halus kemudian; minyak hanya untuk 100."</b></div>
<div class="app"><b>Aplikasi sipil & lingkungan:</b> mikroskop dipakai harian di IPAL lumpur aktif untuk menilai <b>kesehatan floc</b> (protozoa bertangkai/rotifera = lumpur sehat; bakteri filamen berlebih = <b>bulking</b>, lumpur sulit mengendap), menghitung alga pada <b>eutrofikasi</b>, mendeteksi telur cacing & kista Giardia pada air, dan SEM untuk mengamati biofilm & kristal kalsit pada <b>beton self-healing</b>.</div>
<div data-quiz="pu-mikroskop"></div>
<label class="done-chk"><input type="checkbox" data-k="pu4"> Bab 4–5 dikuasai</label>
</section>

<!-- BAB 6 -->
<section class="sec card" id="p-aseptik" data-t="Bab 6. Teknik aseptik">
<h2><span class="n">6</span>Teknik aseptik</h2>
<div class="baby"><b>Aseptik</b> = bekerja dengan cara yang membuat kuman luar tidak bisa masuk dan kuman kita tidak keluar. Kuncinya: <b>api</b> (membakar lup & mulut tabung), <b>alkohol 70%</b> (meja & tangan), dan <b>gerak cepat</b>.</div>
<ul><li><b>Biakan murni</b>: sel-selnya berasal dari pembelahan <b>satu sel tunggal</b>.</li>
<li>Tujuan aseptik: (1) mencegah <b>kontaminasi</b> biakan murni/medium sehingga hasil analisis valid; (2) melindungi diri & lingkungan dari pencemaran bakteri.</li>
<li>Prinsip utama: <b>sterilisasi peralatan dengan panas api</b> (lup inokulasi, mulut tabung, pipet).</li>
<li>Lup inokulasi: ujung lingkaran diameter <b>2–4 mm</b> (lup bulat) atau jarum (ujung runcing).</li></ul>
<figure><svg viewBox="0 0 640 200" role="img" aria-label="Langkah aseptik"><g class="svgt" font-size="11.5">
<g fill="#e0f7f1" stroke="#0aa38a" stroke-width="2"><rect x="10" y="20" width="110" height="140" rx="14"/><rect x="135" y="20" width="110" height="140" rx="14"/><rect x="260" y="20" width="110" height="140" rx="14"/><rect x="385" y="20" width="110" height="140" rx="14"/><rect x="510" y="20" width="120" height="140" rx="14"/></g>
<path d="M60 120c-10-20 10-30 5-50c15 15 20 30 5 50z" fill="#f06a12"/><path d="M65 110L100 40" stroke="#555" stroke-width="3"/><circle cx="101" cy="38" r="5" fill="none" stroke="#e0287a" stroke-width="2"/>
<rect x="165" y="50" width="14" height="70" rx="6" fill="#bfe8ff" stroke="#2b59ff"/><rect x="195" y="50" width="14" height="70" rx="6" fill="#bfe8ff" stroke="#2b59ff"/><rect x="163" y="38" width="18" height="10" fill="#fff3b0"/><rect x="193" y="38" width="18" height="10" fill="#fff3b0"/>
<path d="M310 125c-8-15 8-24 4-40c12 12 16 24 4 40z" fill="#f06a12"/><rect x="290" y="45" width="14" height="60" rx="6" fill="#bfe8ff" stroke="#2b59ff" transform="rotate(45 297 75)"/>
<rect x="420" y="50" width="14" height="70" rx="6" fill="#bfe8ff" stroke="#2b59ff"/><rect x="450" y="50" width="14" height="70" rx="6" fill="#ffd6e7" stroke="#e0287a"/><path d="M427 60C430 30 455 30 457 60" stroke="#555" stroke-width="2" fill="none"/>
<path d="M560 120c-10-20 10-30 5-50c15 15 20 30 5 50z" fill="#f06a12"/><path d="M565 110L600 40" stroke="#555" stroke-width="3"/>
<text x="65" y="178" text-anchor="middle">1. Bakar lup</text><text x="65" y="192" text-anchor="middle">pijar, dinginkan 10–20 s</text>
<text x="190" y="178" text-anchor="middle">2. Buka sumbat</text><text x="190" y="192" text-anchor="middle">kelingking & jari manis</text>
<text x="315" y="178" text-anchor="middle">3. Bakar mulut</text><text x="315" y="192" text-anchor="middle">tabung, miring 45°</text>
<text x="440" y="178" text-anchor="middle">4. Ambil & pindah</text><text x="440" y="192" text-anchor="middle">bakar mulut, tutup</text>
<text x="570" y="178" text-anchor="middle">5. Bakar lup lagi</text><text x="570" y="192" text-anchor="middle">sebelum disimpan</text>
</g></svg></figure>
<h3>Langkah rinci</h3>
<ol><li>Seka meja dengan <b>alkohol 70%</b> (semprot lalu lap), seka kedua tangan.</li>
<li>Pegang dua tabung di <b>tangan kiri</b> (tabung 1 di dalam telapak, tabung 2 di sampingnya di bagian luar), lup di <b>tangan kanan</b>.</li>
<li><b>Panaskan lup</b> hingga seluruh kawat <b>berpijar</b>, mulai dari <b>ujung</b> lalu ke dekat pegangan; diamkan <b>10–20 detik</b> agar tidak membunuh bakteri.</li>
<li>Buka sumbat dengan gerakan memutar: sumbat tabung 2 dengan <b>kelingking</b>, tabung 1 dengan <b>jari manis</b> (tangan kanan, sambil tetap memegang lup).</li>
<li><b>Lewatkan mulut tabung</b> di api, kemiringan ±<b>45°</b> (jangan terlalu miring agar cairan tidak tumpah).</li>
<li>Ambil biakan dari tabung 1, pindahkan ke tabung 2.</li>
<li>Panaskan lagi mulut kedua tabung, tutup dengan sumbat masing-masing (<b>jangan tertukar</b>).</li>
<li>Panaskan lup lagi (bakteri tersisa mati), tunggu 10–20 detik, simpan.</li></ol>
<h3>Perlakuan & hasil yang diharapkan</h3>
<div class="tw"><table class="stack"><thead><tr><th>Tabung</th><th>Perlakuan</th><th>Hasil bila aseptik benar</th></tr></thead><tbody>
<tr><td>NB1 → NB2</td><td>NB steril dipindah ke NB steril</td><td>NB1 & NB2 <b>tetap jernih</b></td></tr>
<tr><td>NB3</td><td>Dari agar miring <i>S. marcescens</i></td><td><b>Keruh</b> (bakteri tumbuh)</td></tr>
<tr><td>NA miring</td><td>Dari agar miring <i>S. marcescens</i>, gores <b>zig-zag</b> dari bawah ke atas</td><td>Koloni <b>merah</b> berbentuk zig-zag (prodigiosin)</td></tr>
</tbody></table></div>
<p>Inkubasi suhu kamar 48 jam. Kekeruhan pada NB1/NB2 atau koloni lain = <b>kontaminasi</b> (aseptik belum benar).</p>
<div class="app"><b>Aplikasi sipil & lingkungan:</b> pengambilan <b>sampel air untuk uji bakteriologis</b> wajib aseptik: botol steril, keran dibakar/disemprot alkohol, air dialirkan 2–3 menit, jangan menyentuh bagian dalam tutup, simpan dingin & periksa &lt; 24 jam. Kontaminasi saat sampling dapat menghasilkan "positif palsu" coliform yang berujung salah keputusan pengolahan.</div>
<div data-quiz="pu-aseptik"></div>
<label class="done-chk"><input type="checkbox" data-k="pu6"> Bab 6 dikuasai</label>
</section>

<!-- BAB 7 -->
<section class="sec card" id="p-pipet" data-t="Bab 7. Pipet serologis">
<h2><span class="n">7</span>Penggunaan pipet serologis</h2>
<div class="baby">Pipet serologis = <b>sedotan kaca bergaris</b> untuk memindahkan cairan dengan takaran tepat. Kita tidak menyedot dengan mulut, tetapi dengan <b>bola karet (rubber bulb)</b> yang punya tiga tombol: <b>A</b> (Air keluar), <b>S</b> (Sedot/Suction), <b>E</b> (Empty/keluarkan).</div>
<div class="tw"><table class="stack"><thead><tr><th></th><th>Pipet tiup</th><th>Pipet alir (Mohr)</th></tr></thead><tbody>
<tr><td>Ujung</td><td><b>Berskala sampai ujung</b>; ada <b>cincin etsa</b> & kode warna</td><td><b>Ujung tidak berskala</b>, tidak bercincin</td></tr>
<tr><td>Cara mengeluarkan</td><td>Volume penuh dikeluarkan sampai tetes terakhir <b>ditiup</b> (dengan bulb)</td><td>Dialirkan sesuai volume yang diinginkan, sisa di ujung tidak dikeluarkan</td></tr>
</tbody></table></div>
<ul><li>Ukuran: 1, 5, 10, 20, 25 ml (= volume maksimum).</li>
<li>Skala "<b>10 ml in 1/10</b>" atau "10 ml : 0,1": garis pendek terkecil = <b>0,1 ml</b>; antara garis panjang = 1 ml. "<b>10 ml × 0,2</b>": garis pendek = <b>0,2 ml (1/5)</b>, garis panjang = 1 ml.</li>
<li><b>Pilih pipet yang sesuai</b>: untuk 3 ml (atau 4 ml) pakai <b>pipet 5 ml</b>. Jangan pakai pipet 1 ml tiga kali (risiko kontaminasi naik) dan jangan pakai pipet 10 ml (sulit mengendalikan, galat volume besar).</li>
<li>Tombol bulb salah tekan → cairan masuk ke bola bulb, mengotori & menjadi sumber kontaminan.</li></ul>
<figure><svg viewBox="0 0 640 150" role="img" aria-label="Pipet dan bulb"><g class="svgt" font-size="12">
<rect x="40" y="60" width="430" height="14" rx="7" fill="#e0f7f1" stroke="#0aa38a" stroke-width="2"/><path d="M470 63l40 4-40 4z" fill="#0aa38a"/>
<g stroke="#0aa38a" stroke-width="1.5"><path d="M80 60v8M100 60v5M120 60v5M140 60v5M160 60v8M180 60v5M200 60v5M220 60v5M240 60v8M260 60v5M280 60v5M300 60v5M320 60v8M340 60v5M360 60v5M380 60v5M400 60v8"/></g>
<rect x="50" y="56" width="10" height="22" fill="#2b59ff"/><text x="40" y="100">kode warna</text><text x="330" y="100">skala 0,1 ml (garis pendek), 1 ml (garis panjang)</text>
<circle cx="580" cy="66" r="32" fill="#ffd6e7" stroke="#e0287a" stroke-width="3"/><rect x="510" y="62" width="40" height="8" fill="#e0287a"/>
<text x="572" y="40" font-weight="700">A</text><text x="600" y="110" font-weight="700">S</text><text x="540" y="110" font-weight="700">E</text>
<text x="420" y="140">A = keluarkan udara · S = hisap · E = keluarkan larutan</text>
</g></svg></figure>
<h3>Langkah kerja (latihan memindah 0,5 ml air)</h3>
<ol><li>Buka kertas pembungkus pipet steril; jangan biarkan pipet menyentuh meja/alat lain.</li>
<li>Pasang bulb di ujung atas pipet, tekan <b>A</b> sampai bola kempis. Pipet di tangan kanan.</li>
<li>Tabung berisi air di tangan kiri, buka sumbat dengan <b>kelingking</b> tangan kanan, lewatkan mulut tabung di api.</li>
<li>Lewatkan ujung pipet di api (sebentar saja, agar tidak pecah).</li>
<li>Masukkan ujung pipet ke dalam cairan; tekan <b>S</b> menghisap sampai 0,5 ml. Ujung pipet harus selalu di dalam cairan (agar tidak ada gelembung udara).</li>
<li>Bakar mulut tabung, tutup. Ambil tabung tujuan, buka, bakar mulutnya.</li>
<li>Tekan <b>E</b> untuk mengeluarkan 0,5 ml (perhatikan jenis pipet tiup/alir).</li>
<li>Keluarkan pipet, bakar ujungnya; bakar mulut tabung, tutup.</li>
<li>Lepas bulb dan kembalikan ke bentuk menggembung (jangan disimpan kempis). Pipet bekas masuk <b>wadah desinfektan</b>.</li></ol>
<div class="tw"><table class="stack"><thead><tr><th>Perlakuan</th><th>Inkubasi</th><th>Hasil yang diharapkan</th></tr></thead><tbody>
<tr><td>0,5 ml NB1 → NB2 (keduanya steril)</td><td>Suhu kamar 24 jam</td><td>NB1 & NB2 <b>jernih</b></td></tr>
<tr><td>0,5 ml kultur <i>E. coli</i> → NB3</td><td>37 °C 24 jam</td><td>NB3 <b>keruh</b></td></tr>
</tbody></table></div>
<div class="app"><b>Aplikasi sipil & lingkungan:</b> ketepatan pemipetan menentukan keakuratan <b>pengenceran serial</b> untuk uji TPC & coliform air, serta analisis kimia air (BOD, COD, titrasi). Galat 0,1 ml pada pengenceran 1:10 menggeser hasil hingga ±10% per tahap dan berlipat pada pengenceran bertingkat.</div>
<div data-quiz="pu-pipet"></div>
<label class="done-chk"><input type="checkbox" data-k="pu7"> Bab 7 dikuasai</label>
</section>

<!-- BAB 8 -->
<section class="sec card" id="p-isolasi" data-t="Bab 8. Isolasi bakteri dari campuran">
<h2><span class="n">8</span>Isolasi bakteri dari suatu campuran</h2>
<div class="baby">Di alam bakteri hidup <b>campur aduk</b>. Untuk mengenal satu jenis, kita harus memisahkannya sampai tiap koloni berasal dari <b>satu sel</b>. Caranya: <b>diencerkan</b> terus sampai sel-sel terpisah jauh, lewat goresan bertingkat (cawan gores) atau pengenceran dalam agar cair (cawan tuang).</div>
<ul><li><b>Isolasi</b>: memisahkan bakteri target dari populasi lain untuk dicirikan & diidentifikasi; hasilnya <b>biakan murni</b>.</li>
<li><b>Prinsip utama kedua teknik</b>: <b>mengencerkan</b> organisme sehingga individu dapat terpisah, dengan anggapan <b>setiap koloni terpisah berasal dari satu sel tunggal</b>.</li>
<li>Bahan: suspensi campuran <i>Serratia marcescens</i> (koloni <b>merah</b>), <i>Escherichia coli</i> (<b>putih/krem</b>), <i>Staphylococcus aureus</i> (<b>kuning</b>).</li></ul>
<div class="tw"><table class="stack"><thead><tr><th></th><th>Cawan gores (kuadran)</th><th>Cawan tuang</th></tr></thead><tbody>
<tr><td>Cara</td><td>1 ose campuran digores bertingkat di 4 bidang (0, I, II, III); lup dibakar tiap pindah bidang</td><td>Campuran diencerkan serial (2 lup penuh: biakan → NA1 → NA2 → NA3, NA cair ±50 °C), lalu dituang ke cawan</td></tr>
<tr><td>Kelebihan</td><td><b>Hemat bahan & waktu</b></td><td><b>Tidak menuntut keterampilan tinggi</b>; koloni tumbuh di permukaan & di dalam agar</td></tr>
<tr><td>Kekurangan</td><td><b>Menuntut keterampilan</b>; gores berulang atau ambil biakan berlebihan → koloni tunggal tidak terbentuk</td><td><b>Boros bahan</b>; bakteri sensitif panas dapat mati oleh agar 50 °C; koloni dalam agar kecil/lonjong</td></tr>
<tr><td>Hasil</td><td>Koloni makin jarang dari bidang 0 → III; koloni tunggal di bidang II–III</td><td>Koloni terpisah pada cawan pengenceran tertinggi (3)</td></tr>
</tbody></table></div>
<figure><svg viewBox="0 0 640 230" role="img" aria-label="Cawan gores dan tuang"><g class="svgt" font-size="12">
<circle cx="120" cy="115" r="95" fill="#fff8e1" stroke="#0aa38a" stroke-width="4"/>
<path d="M120 20V210M25 115H215" stroke="#bbb" stroke-dasharray="5 4"/>
<g stroke="#e0287a" stroke-width="3" fill="none"><path d="M45 90h55M45 100h60M45 80h50M50 70h45M60 60h35"/><path d="M135 40l5 55M150 40l5 55M165 45l5 50M180 55l4 40M195 70l2 25"/><path d="M140 135h60M140 150h55M145 165h45M150 180h35"/><path d="M110 140l-60 10M105 160l-50 15M100 180l-35 15"/></g>
<g fill="#e0287a"><circle cx="70" cy="185" r="4"/><circle cx="90" cy="195" r="4"/><circle cx="55" cy="170" r="4"/><circle cx="85" cy="172" r="4"/></g>
<text x="70" y="70">0</text><text x="190" y="40">I</text><text x="205" y="195">II</text><text x="20" y="200">III</text>
<text x="120" y="228" text-anchor="middle">Cawan gores kuadran: 0 → I → II → III (bakar lup di antaranya)</text>
<g transform="translate(260 0)"><rect x="20" y="40" width="30" height="80" rx="8" fill="#ffd6e7" stroke="#e0287a"/><text x="35" y="140" text-anchor="middle">Biakan</text>
<rect x="90" y="40" width="30" height="80" rx="8" fill="#fff3b0" stroke="#b47c00"/><rect x="160" y="40" width="30" height="80" rx="8" fill="#fff3b0" stroke="#b47c00"/><rect x="230" y="40" width="30" height="80" rx="8" fill="#fff3b0" stroke="#b47c00"/>
<text x="105" y="140" text-anchor="middle">NA1</text><text x="175" y="140" text-anchor="middle">NA2</text><text x="245" y="140" text-anchor="middle">NA3</text>
<g stroke="#0aa38a" stroke-width="2.5" fill="none" marker-end="url(#pa)"><path d="M50 60h38"/><path d="M120 60h38"/><path d="M190 60h38"/><path d="M105 120v40"/><path d="M175 120v40"/><path d="M245 120v40"/></g>
<text x="70" y="52" font-size="10">2 lup</text><text x="140" y="52" font-size="10">2 lup</text><text x="210" y="52" font-size="10">2 lup</text>
<ellipse cx="105" cy="185" rx="30" ry="12" fill="#fff8e1" stroke="#0aa38a"/><ellipse cx="175" cy="185" rx="30" ry="12" fill="#fff8e1" stroke="#0aa38a"/><ellipse cx="245" cy="185" rx="30" ry="12" fill="#fff8e1" stroke="#0aa38a"/>
<g fill="#e0287a"><circle cx="95" cy="183" r="2"/><circle cx="100" cy="187" r="2"/><circle cx="110" cy="182" r="2"/><circle cx="115" cy="188" r="2"/><circle cx="105" cy="185" r="2"/><circle cx="120" cy="184" r="2"/><circle cx="90" cy="186" r="2"/><circle cx="170" cy="183" r="3"/><circle cx="182" cy="188" r="3"/><circle cx="163" cy="187" r="3"/><circle cx="245" cy="185" r="4"/></g>
<text x="175" y="222" text-anchor="middle">Cawan tuang: pengenceran makin tinggi → koloni makin terpisah</text></g>
<defs><marker id="pa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0aa38a"/></marker></defs>
</g></svg></figure>
<h3>Langkah cawan gores</h3>
<ol><li>Label di dasar cawan; gambar 4 bidang gores (0, I, II, III) di bagian bawah cawan (setelah mahir tidak perlu).</li>
<li>Ambil 1 ose biakan campuran secara aseptik, gores di bidang 0.</li>
<li>Bakar lup, dinginkan, tarik sedikit dari bidang 0 → gores teratur di bidang I (goresan terpisah, tidak bertumpuk).</li>
<li>Bakar lup, tarik dari bidang I → bidang II. Bakar, tarik dari II → III.</li>
<li>Bakar lup, simpan. Inkubasi <b>terbalik 48 jam pada 30 °C</b>. Deskripsikan koloni tiap bidang.</li></ol>
<h3>Langkah cawan tuang</h3>
<ol><li>Label cawan 1, 2, 3 dan tabung NA cair (±50 °C) NA1, NA2, NA3.</li>
<li>Kocok biakan campuran; pindahkan <b>2 lup penuh</b> ke NA1, putar tabung di antara dua telapak tangan.</li>
<li>2 lup penuh NA1 → NA2, putar; 2 lup penuh NA2 → NA3, putar.</li>
<li>Tuang NA1, NA2, NA3 ke cawan 1, 2, 3 secara aseptik; biarkan padat.</li>
<li>Inkubasi terbalik 48 jam, 30 °C; deskripsikan koloni.</li></ol>
<p>Pengamatan ciri koloni tiap bakteri: diameter, warna, elevasi, tepian, bentuk, konsistensi, bau. Setelah itu koloni tunggal dipindah ke <b>3 agar miring NA</b> sebagai stok biakan murni.</p>
<div class="app"><b>Aplikasi sipil & lingkungan:</b> isolasi biakan murni adalah langkah awal mendapatkan <b>bakteri unggul</b> untuk bioremediasi (pendegradasi hidrokarbon, logam berat), bioaugmentasi IPAL, bakteri penghasil kalsit untuk <b>bio-beton</b>, dan bakteri pelarut fosfat untuk revegetasi lahan bekas tambang.</div>
<div data-quiz="pu-isolasi"></div>
<label class="done-chk"><input type="checkbox" data-k="pu8"> Bab 8 dikuasai</label>
</section>

<!-- BAB 9 -->
<section class="sec card" id="p-hidup" data-t="Bab 9. Preparat mikroorganisme hidup">
<h2><span class="n">9</span>Penyiapan preparat mikroorganisme hidup</h2>
<div class="baby">Untuk melihat mikrob <b>yang masih hidup dan bergerak</b>, kita tidak boleh memanaskan atau mewarnai keras. Kita cukup menaruh setetes cairan di kaca (lekapan basah) atau menggantungkan tetesan di kaca cekung (tetes gantung). Hati-hati: getaran acak partikel (<b>gerak Brown</b>) bukan berarti bakteri berenang.</div>
<div class="tw"><table class="stack"><thead><tr><th></th><th>Preparat basah (wet mount)</th><th>Olesan (smear) diwarnai</th></tr></thead><tbody>
<tr><td>Kondisi sel</td><td><b>Hidup</b> (lingkungan cair, lembap)</td><td><b>Mati</b> (fiksasi panas)</td></tr>
<tr><td>Bisa mengamati</td><td><b>Motilitas</b>, bentuk, ukuran, penataan sel</td><td>Bentuk, struktur (Gram, spora, kapsul); motilitas tidak bisa</td></tr>
</tbody></table></div>
<h3>Tiga kegiatan</h3>
<ol><li><b>Lekapan basah dari biakan cair</b>: setetes suspensi di tengah kaca objek; tepi kaca penutup diberi <b>vaselin</b> (mencegah kering & arus); tutup perlahan; amati 10×, 45×, 100× (minyak imersi). Amati bentuk & penataan.</li>
<li><b>Lekapan basah dari biakan padat (kapang)</b>: setetes <b>lactophenol cotton blue</b> (memberi kontras biru pada kapang; fenol membunuh, asam laktat mempertahankan struktur, gliserol mencegah kering); ambil satu lup kapang dari PDA (hasil Bab 3); tutup, amati. Ulangi untuk cendawan kedua. (Untuk bakteri dari agar padat: teteskan air destilata dulu, aduk biakan sampai rata.)</li>
<li><b>Tetes gantung</b> (air rendaman jerami, kaya protozoa & bakteri): kaca penutup bertepi vaselin menghadap ke atas; setetes air jerami di tengahnya; tempelkan <b>kaca objek cekung</b> (cekungan menghadap bawah) sehingga cekungan melingkupi tetes; balik cepat sehingga <b>tetes menggantung</b> di cekungan; amati.</li></ol>
<figure><svg viewBox="0 0 640 150" role="img" aria-label="Tetes gantung"><g class="svgt" font-size="12">
<rect x="30" y="60" width="240" height="14" fill="#e0f7f1" stroke="#0aa38a" stroke-width="2"/><path d="M110 74q40 40 80 0" fill="#fff" stroke="#0aa38a" stroke-width="2"/>
<rect x="105" y="54" width="90" height="6" fill="#bfe8ff" stroke="#2b59ff"/><ellipse cx="150" cy="68" rx="18" ry="8" fill="#ffd6e7" stroke="#e0287a"/>
<text x="150" y="130" text-anchor="middle">Kaca objek cekung + kaca penutup (vaselin) + tetes menggantung</text>
<rect x="360" y="70" width="240" height="14" fill="#e0f7f1" stroke="#0aa38a" stroke-width="2"/><ellipse cx="480" cy="66" rx="40" ry="5" fill="#ffd6e7"/><rect x="430" y="58" width="100" height="5" fill="#bfe8ff" stroke="#2b59ff"/>
<text x="480" y="130" text-anchor="middle">Lekapan basah: tetes di kaca objek + kaca penutup</text>
</g></svg></figure>
<ul><li><b>Gerak Brown</b>: gerakan bergetar partikel (motil & non-motil) secara <b>acak, tak terarah</b>, karena terus dipukul molekul cairan. <b>Motilitas sejati</b>: <b>progresif & terarah</b>, oleh flagela, silia, atau pseudopodia. Pastikan juga gerak bukan karena <b>arus cairan</b> (sering akibat gelembung udara).</li>
<li>Bentuk & penataan (Gambar 9.1): kokus (tunggal, diplokokus, streptokokus, stafilokokus, tetrad, kubus/sarcina); batang (tunggal, diplobasil, streptobasil, bentuk pagar/palisade, basil berendospora, bentuk V/X/Y); kokobasilus & koma; spiral (spiroketa kumparan ketat panjang; spirilum kumparan longgar, pendek, kaku).</li>
<li>Praktikum: <i>E. coli</i> (batang, Gram negatif), <i>S. aureus</i> (kokus, Gram positif), kapang dari PDA, mikrob hidup air jerami (protozoa: Paramecium, Vorticella, dll.).</li></ul>
<div class="mem"><b>"Brown bergetar, bakteri berlayar"</b>: Brown di tempat, acak; motilitas pindah tempat, terarah.</div>
<div class="app"><b>Aplikasi sipil & lingkungan:</b> preparat basah lumpur aktif adalah alat cepat operator IPAL: komunitas protozoa (ciliata bertangkai, rotifera) menandakan efluen jernih & umur lumpur cukup; dominasi flagellata & amoeba menandakan beban organik tinggi/start-up. Air rendaman jerami adalah model ekosistem perairan tercemar organik.</div>
<div data-quiz="pu-hidup"></div>
<label class="done-chk"><input type="checkbox" data-k="pu9"> Bab 9 dikuasai</label>
</section>

<section class="sec card" id="pu-hafalan" data-t="Kartu hafalan praktikum UTS">
<h2><span class="n">★</span>Kartu hafalan praktikum UTS</h2>
<div data-fc="fc-puts"></div>
</section>
`});

Object.assign(window.FC = window.FC || {}, {
'fc-puts': [['Autoklaf', '121 °C, 15 menit, 1 atm; medium'], ['Oven', '160 °C ± 2 jam; alat gelas'], ['Bahan tak tahan panas', 'Filtrasi membran 0,22–0,45 µm'], ['Agar padat', '1,5–2%'], ['Agar semi-padat', '0,75–1% (uji motilitas)'], ['Pemadat ditambah kapan', 'Sebelum sterilisasi'], ['NA panduan', '2 g / 100 ml'], ['Tuang medium', '±50 °C; agar cawan 12 ml, agar miring 4 ml'], ['TSA', 'Bagian tubuh'], ['PDA', 'Udara (fungi)'], ['NA', 'Permukaan meja'], ['Label cawan', 'Di bagian bawah'], ['Inkubasi terbalik', 'Cegah tetesan kondensasi'], ['Medan terang', 'Spesimen gelap, medan terang'], ['Objektif', 'Bayangan nyata; 10×, 40–45×, 100×'], ['Okuler', 'Bayangan maya'], ['Kondensor', 'Pengumpul cahaya'], ['Diafragma', 'Mengatur jumlah cahaya'], ['Minyak imersi', 'Indeks bias = kaca, hemat cahaya, fokus tajam 100×'], ['NA (numerical aperture)', 'Makin tinggi, resolusi makin tinggi'], ['Alkohol 70%', 'Menyeka meja & tangan'], ['Lup', 'Diameter 2–4 mm, bakar pijar, dinginkan 10–20 s'], ['Sumbat tabung', 'Kelingking & jari manis'], ['Mulut tabung', 'Dilewatkan api, miring 45°'], ['NB1/NB2 aseptik benar', 'Jernih'], ['NB3', 'Keruh'], ['Bulb A', 'Keluarkan udara'], ['Bulb S', 'Hisap'], ['Bulb E', 'Keluarkan larutan'], ['10 ml in 1/10', 'Skala terkecil 0,1 ml'], ['Pindah 3 ml', 'Pipet 5 ml'], ['Pipet tiup', 'Berskala sampai ujung, cincin etsa'], ['Pipet alir', 'Ujung tak berskala'], ['Prinsip isolasi', 'Pengenceran, 1 koloni = 1 sel'], ['Cawan gores', 'Hemat, butuh keterampilan'], ['Cawan tuang', 'Boros, tidak butuh keterampilan tinggi'], ['Isolasi inkubasi', '30 °C, 48 jam, terbalik'], ['S. marcescens / E. coli / S. aureus', 'Merah / putih / kuning'], ['Lactophenol cotton blue', 'Pewarna kapang'], ['Tetes gantung', 'Kaca cekung, vaselin, air jerami'], ['Gerak Brown', 'Acak, tak terarah'], ['Preparat basah', 'Sel hidup, motilitas']]
});

Object.assign(window.QZ = window.QZ || {}, {
'pu-steril': [
{q: 'Kondisi standar sterilisasi basah dengan autoklaf…', o: ['100 °C, 30 menit', '121 °C, 15 menit, 1 atm', '160 °C, 2 jam', '70 °C, 30 menit', '121 °C, 2 jam, 0 atm'], a: 1},
{q: 'Alat gelas seperti cawan petri kaca dan pipet umumnya disterilkan dengan…', o: ['Autoklaf', 'Oven 160 °C ± 2 jam', 'Filtrasi', 'Alkohol 70%', 'UV'], a: 1},
{q: 'Larutan medium berisi vitamin/antibiotik yang tidak tahan panas disterilkan dengan…', o: ['Autoklaf', 'Oven', 'Filtrasi membran', 'Pembakaran', 'Tyndalisasi saja'], a: 2},
{q: 'Bagian autoklaf yang menunjukkan besar tekanan di dalam tabung…', o: ['Katup pengatur uap otomatis', 'Alat tolok tekanan', 'Pengait tutup', 'Saluran pengeluaran air', 'Badan sterilisator'], a: 1},
{q: 'Tutup autoklaf tidak rapat menyebabkan…', o: ['Suhu lebih cepat 121 °C', 'Uap/air keluar, bunyi desis, suhu 121 °C sulit tercapai', 'Medium memadat', 'Tekanan naik berlebihan', 'Tidak ada pengaruh'], a: 1},
{q: 'Autoklaf boleh dibuka segera setelah waktu sterilisasi habis walaupun tekanan belum nol.', a: false},
{q: 'Di dataran tinggi, untuk mencapai 121 °C diperlukan tekanan lebih besar dari 1 atm.', a: true},
{q: 'Sarana kimia sterilisasi…', o: ['Panas & radiasi', 'Filtrasi', 'Desinfektan & antiseptik', 'Oven', 'Autoklaf'], a: 2}],
'pu-medium': [
{q: 'Medium yang seluruh komponennya diketahui rumus & jumlahnya pasti…', o: ['Kompleks', 'Sintetis', 'Diferensial', 'Selektif', 'Alami'], a: 1},
{q: 'Medium yang mengandung ekstrak daging atau ekstrak khamir disebut medium kompleks karena…', o: ['Semua bahan diketahui pasti', 'Komposisi kimia pastinya tidak diketahui', 'Mengandung antibiotik', 'Padat', 'Berwarna'], a: 1},
{q: 'Bahan pemadat medium dan waktu penambahannya…', o: ['Gelatin, sesudah sterilisasi', 'Agar-agar, sebelum sterilisasi', 'Pepton, sebelum sterilisasi', 'Agar-agar, sesudah dituang', 'NaCl, sebelum sterilisasi'], a: 1},
{q: 'Medium semi-padat (agar 0,75–1%) digunakan untuk uji…', o: ['Isolasi', 'Motilitas', 'Kuantitasi', 'Fermentasi gas', 'Pewarnaan'], a: 1},
{q: 'Label medium 20 g/L. Massa untuk 480 ml…', o: ['4,8 g', '9,6 g', '20 g', '96 g', '0,96 g'], a: 1, e: '20 × 0,48 L = 9,6 g'},
{q: 'Medium steril didinginkan sampai sekitar … sebelum dituang ke cawan.', o: ['10 °C', '25 °C', '50 °C', '80 °C', '121 °C'], a: 2},
{q: 'Volume medium untuk agar cawan dan agar miring menurut panduan…', o: ['12 ml dan 4 ml', '4 ml dan 12 ml', '20 ml dan 10 ml', '10 ml dan 2 ml', '15 ml dan 15 ml'], a: 0},
{q: 'Medium yang menghambat sekelompok bakteri tanpa menghambat organisme yang diinginkan…', o: ['Diferensial', 'Selektif', 'Kompleks', 'Serbaguna', 'Transport'], a: 1},
{q: 'Menimbang bubuk medium: timbangan ditera (dinolkan) bersama kertas timbang terlebih dahulu.', a: true}],
'pu-sekitar': [
{q: 'Cawan untuk menangkap mikrob dari udara (fungi)…', o: ['NA', 'PDA', 'TSA', 'MHA', 'EMB'], a: 1},
{q: 'Cawan TSA dipakai untuk mikrob dari…', o: ['Udara', 'Meja', 'Bagian tubuh (jari, rambut, lidah, bersin)', 'Tanah', 'Air jerami'], a: 2, e: 'TSA mengandung nutrien lebih kompleks untuk bakteri tubuh.'},
{q: 'Label kegiatan ditulis pada…', o: ['Tutup cawan', 'Bagian bawah cawan', 'Kertas terpisah', 'Sisi agar', 'Tidak perlu'], a: 1},
{q: 'Cawan diinkubasi dalam posisi terbalik untuk…', o: ['Menghemat tempat', 'Mencegah tetes kondensasi jatuh ke permukaan agar', 'Mempercepat tumbuh', 'Menambah O₂', 'Membuat koloni besar'], a: 1},
{q: 'Lama cawan dibiarkan terbuka di meja untuk sampel udara…', o: ['5 menit', '15 menit', '1 jam', '24 jam', '2 hari'], a: 2},
{q: 'Bentuk koloni E. coli pada NA umumnya…', o: ['Rhizoid, lobate', 'Circular, entire', 'Filamen', 'Irregular, undulate', 'Punctiform'], a: 1}],
'pu-mikroskop': [
{q: 'Fungsi minyak imersi pada lensa objektif 100×…', o: ['Membersihkan lensa', 'Indeks bias sama dengan kaca, mencegah cahaya hilang sehingga fokus tajam', 'Melumasi revolver', 'Mewarnai sel', 'Membunuh bakteri'], a: 1},
{q: 'Bagian yang mengumpulkan cahaya di bawah meja pentas…', o: ['Diafragma', 'Kondensor', 'Okuler', 'Revolver', 'Pemfokus halus'], a: 1},
{q: 'Bagian yang mengatur banyaknya cahaya masuk…', o: ['Kondensor', 'Diafragma iris', 'Lampu', 'Objektif', 'Meja pentas'], a: 1},
{q: 'Lensa objektif menghasilkan bayangan … dan okuler menghasilkan bayangan …', o: ['maya; nyata', 'nyata; maya', 'nyata; nyata', 'maya; maya', 'tegak; terbalik'], a: 1},
{q: 'Perbesaran total objektif 40× dan okuler 10×…', o: ['50×', '400×', '4.000×', '40×', '100×'], a: 1},
{q: 'Semakin tinggi numerical aperture, resolusi semakin…', o: ['Rendah', 'Tinggi', 'Tetap', 'Tak terkait', 'Buram'], a: 1},
{q: 'Mikroskop elektron yang memindai permukaan spesimen…', o: ['TEM', 'SEM', 'Medan gelap', 'Kontras fase', 'Fluoresensi'], a: 1},
{q: 'Pengamatan dimulai dari lensa objektif perbesaran terendah (10×).', a: true},
{q: 'Mikroskop dibawa dengan satu tangan agar tangan lain bebas.', a: false},
{q: 'Preparat yang diamati saat praktikum penggunaan mikroskop…', o: ['E. coli Gram', 'Khamir Saccharomyces cerevisiae', 'Air jerami', 'Darah', 'Kapang PDA'], a: 1}],
'pu-aseptik': [
{q: 'Larutan untuk menyeka meja kerja dan tangan sebelum praktikum…', o: ['Alkohol 95%', 'Alkohol 70%', 'Air steril', 'Iodin', 'Safranin'], a: 1},
{q: 'Tujuan utama teknik aseptik…', o: ['Mempercepat pertumbuhan', 'Mencegah kontaminasi biakan & melindungi diri/lingkungan', 'Membunuh biakan', 'Mewarnai bakteri', 'Menghitung koloni'], a: 1},
{q: 'Lup inokulasi dipanaskan hingga berpijar lalu didiamkan 10–20 detik agar…', o: ['Lebih steril', 'Tidak membunuh biakan saat menyentuhnya', 'Tidak patah', 'Lebih panas', 'Medium mencair'], a: 1},
{q: 'Mulut tabung dilewatkan di api dengan kemiringan sekitar…', o: ['0°', '15°', '45°', '90°', '180°'], a: 2},
{q: 'Bila aseptik benar, NB1 dan NB2 (keduanya steril) setelah inkubasi akan…', o: ['Keruh', 'Jernih', 'Merah', 'Berkoloni', 'Bergelembung'], a: 1},
{q: 'Pemindahan S. marcescens ke agar miring NA digores dengan pola…', o: ['Kuadran', 'Zig-zag dari bawah ke atas', 'Lurus dari atas', 'Melingkar', 'Ditusuk'], a: 1},
{q: 'Warna koloni S. marcescens pada agar miring…', o: ['Kuning', 'Putih', 'Merah', 'Hijau metalik', 'Hitam'], a: 2},
{q: 'Sumbat dua tabung dipegang dengan jari kelingking dan jari manis tangan kanan.', a: true}],
'pu-pipet': [
{q: 'Tombol bulb untuk menghisap larutan…', o: ['A', 'S', 'E', 'B', 'H'], a: 1},
{q: 'Arti tulisan "10 ml in 1/10" pada pipet…', o: ['Volume minimum 1/10 ml', 'Skala terkecil 0,1 ml dengan volume maksimal 10 ml', '10 kali pakai', 'Skala 1 ml', 'Akurasi 10%'], a: 1},
{q: 'Untuk memindahkan 3 ml larutan, pipet yang paling tepat…', o: ['1 ml (3 kali)', '5 ml', '10 ml', '25 ml', '20 ml'], a: 1},
{q: 'Pipet yang ujungnya tidak berskala sehingga larutan cukup dialirkan…', o: ['Pipet tiup', 'Pipet alir', 'Pipet tetes', 'Mikropipet', 'Pipet volumetrik'], a: 1},
{q: 'Pada pipet "10 ml × 0,2", garis pendek terkecil menunjukkan…', o: ['0,1 ml', '0,2 ml', '1 ml', '2 ml', '0,5 ml'], a: 1},
{q: 'Pipet bekas pakai dimasukkan ke…', o: ['Tempat sampah biasa', 'Wadah desinfektan', 'Rak pipet', 'Autoklaf langsung tanpa wadah', 'Laci'], a: 1},
{q: 'Setelah inkubasi, NB3 yang diberi 0,5 ml kultur E. coli akan keruh.', a: true},
{q: 'Bulb sebaiknya disimpan dalam keadaan kempis.', a: false}],
'pu-isolasi': [
{q: 'Prinsip utama metode cawan gores dan cawan tuang…', o: ['Pemanasan', 'Pengenceran sehingga tiap koloni berasal dari satu sel', 'Pewarnaan', 'Filtrasi', 'Penambahan antibiotik'], a: 1},
{q: 'Kelebihan teknik cawan gores dibanding cawan tuang…', o: ['Tidak butuh keterampilan', 'Hemat bahan & waktu', 'Koloni tumbuh di dalam agar', 'Bisa menghitung sel', 'Boros bahan'], a: 1},
{q: 'Kelemahan teknik cawan tuang…', o: ['Butuh keterampilan tinggi', 'Boros bahan', 'Tidak bisa isolasi', 'Selalu terkontaminasi', 'Tanpa pengenceran'], a: 1},
{q: 'Pada cawan gores, koloni tunggal biasanya muncul di bidang…', o: ['0', 'I', 'II–III', 'Semua bidang sama', 'Tutup cawan'], a: 2},
{q: 'Jumlah biakan yang dipindah antartabung NA cair pada cawan tuang menurut panduan…', o: ['1 ml', '2 lup penuh', '0,1 ml', '1 tetes', '5 lup'], a: 1},
{q: 'Suhu dan lama inkubasi isolasi menurut panduan…', o: ['37 °C, 24 jam', '30 °C, 48 jam', '25 °C, 7 hari', '50 °C, 48 jam', '4 °C, 48 jam'], a: 1},
{q: 'Warna koloni Staphylococcus aureus…', o: ['Merah', 'Kuning keemasan', 'Hijau', 'Hitam', 'Biru'], a: 1},
{q: 'Biakan murni adalah biakan yang sel-selnya berasal dari pembelahan satu sel tunggal.', a: true}],
'pu-hidup': [
{q: 'Preparat yang memungkinkan pengamatan motilitas…', o: ['Olesan Gram', 'Preparat basah (lekapan basah/tetes gantung)', 'Pewarnaan spora', 'Pewarnaan kapsul', 'Olesan negatif'], a: 1},
{q: 'Gerak Brown adalah…', o: ['Gerak sejati oleh flagela', 'Getaran acak partikel karena tumbukan molekul cairan', 'Arus akibat gelembung', 'Gerak pseudopodia', 'Kemotaksis'], a: 1},
{q: 'Pewarna kapang pada preparat basah biakan padat…', o: ['Kristal violet', 'Lactophenol cotton blue', 'Safranin', 'Nigrosin', 'Hijau malakit'], a: 1},
{q: 'Sampel untuk tetes gantung pada praktikum…', o: ['Kultur E. coli', 'Air rendaman jerami', 'Darah', 'Susu', 'Tanah kering'], a: 1},
{q: 'Fungsi vaselin di tepi kaca penutup…', o: ['Mewarnai', 'Merekatkan & mencegah preparat kering', 'Membunuh sel', 'Menambah cahaya', 'Indeks bias'], a: 1},
{q: 'Spiroketa berbeda dari spirilum karena spiroketa berkumparan ketat dan panjang (lentur), spirilum longgar, pendek, kaku.', a: true},
{q: 'Bentuk sel E. coli dan S. aureus berturut-turut…', o: ['Kokus, batang', 'Batang, kokus', 'Spiral, kokus', 'Batang, batang', 'Kokus, kokus'], a: 1}]
});
