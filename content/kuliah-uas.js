(window.PAGES = window.PAGES || []).push({id: 'kuliah-uas', label: 'Kuliah UAS', color: '#e0287a', title: 'Materi Kuliah UAS', html: String.raw`
<div class="ph" style="background:linear-gradient(135deg,#e0287a,#ff7a59)">
<svg class="dots" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="none" stroke="#fff" stroke-width="3"/><circle cx="35" cy="40" r="9" fill="#fff"/><circle cx="62" cy="58" r="6" fill="#fff"/><circle cx="55" cy="30" r="4" fill="#fff"/></svg>
<h1>Kuliah UAS: pertemuan 8 dan seterusnya</h1>
<p>Bagian yang paling ditekankan. Tujuh topik: infeksi & diagnostik, pengendalian mikrob & probiotik, mikrobiom, mikrobiologi pangan & industri, energi terbarukan, mikrobiologi lingkungan, serta biologi sintetik & rekayasa genetika.</p>
<div class="chips"><span class="chip">82 soal UAS lama sudah dipetakan ke tiap topik</span><span class="chip">Diagram & hafalan</span><span class="chip">Aplikasi sipil & lingkungan</span></div>
</div>

<div class="card"><h3 style="margin-top:0">Peta seberapa sering topik keluar di UAS</h3>
<p>Dihitung dari 82 soal UAS lama (beberapa soal mencakup dua topik). Pakai ini untuk mengatur waktu belajar.</p>
<div id="uasbar">
<div>Energi terbarukan (etanol, biogas, MFC, biodiesel) <b>19</b><div class="prog"><i style="width:95%"></i></div></div>
<div>Mikrobiom manusia, tanaman, hewan <b>17</b><div class="prog"><i style="width:85%"></i></div></div>
<div>Pengendalian mikrob, antibiotik, probiotik <b>12</b><div class="prog"><i style="width:60%"></i></div></div>
<div>Infeksi & diagnostik <b>11</b><div class="prog"><i style="width:55%"></i></div></div>
<div>Pangan & industri <b>9</b><div class="prog"><i style="width:45%"></i></div></div>
<div>Lingkungan (siklus, bioleaching, limbah, udara, perairan) <b>9</b><div class="prog"><i style="width:45%"></i></div></div>
<div>Biologi sintetik & rekayasa genetika <b>8</b><div class="prog"><i style="width:40%"></i></div></div>
</div></div>

<!-- ===================== 1. INFEKSI ===================== -->
<section class="sec card" id="uas-infeksi" data-t="1. Infeksi mikrob & diagnostik">
<h2><span class="n">1</span>Infeksi mikrob & diagnostik</h2>
<div class="baby">Bayangkan tubuhmu itu rumah. <b>Infeksi</b> = tamu tak diundang (mikrob) masuk lalu beranak-pinak di dalam rumah. Kalau tamunya bikin rusak, itu <b>penyakit</b>. <b>Diagnostik</b> = cara detektif mencari siapa tamunya: ditanam di cawan (konvensional), dicari "KTP"-nya lewat antibodi (imunologi), dicari "DNA"-nya (PCR), atau "sidik jari protein"-nya (MALDI-TOF).</div>

<h3>1.1 Apa itu infeksi?</h3>
<ul>
<li><b>Infeksi</b>: invasi inang oleh mikroorganisme yang kemudian <b>memperbanyak diri</b> dalam asosiasi dekat dengan jaringan inang.</li>
<li>Tingkat keparahan: dari <b>inapparent</b> (tidak tampak gejala) sampai <b>fulminating</b> (mendadak & sangat parah).</li>
<li><b>Patogen</b> = mikrob penyebab penyakit. <b>Patogen oportunis</b> = biasanya tidak berbahaya, tapi menyebabkan penyakit saat sistem tubuh inang terganggu (imunokompromais, mikrobiota terganggu/disbiosis). Ini jawaban soal UAS no. 41.</li>
<li><b>Mekanisme patologis infeksi bakteri</b> ada dua jalur besar: (1) <b>kerusakan langsung oleh bakteri</b> (toksin: eksotoksin & endotoksin/lipid A, enzim perusak, invasi sel); (2) <b>host-mediated pathogenesis</b> = kerusakan justru akibat respons imun inang sendiri (leukosit, sitokin, antibodi, inflamasi berlebihan).</li>
</ul>
<figure><svg viewBox="0 0 640 220" role="img" aria-label="Alur infeksi">
<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e0287a"/></marker></defs>
<g font-size="13" class="svgt">
<rect x="6" y="70" width="110" height="70" rx="14" fill="#ffd6e7"/><text x="61" y="100" text-anchor="middle" fill="#7a0d3d">Sumber /</text><text x="61" y="118" text-anchor="middle" fill="#7a0d3d">reservoir</text>
<rect x="136" y="70" width="110" height="70" rx="14" fill="#ffe7c2"/><text x="191" y="100" text-anchor="middle" fill="#7a4500">Transmisi</text><text x="191" y="118" text-anchor="middle" fill="#7a4500">(kontak/vehikel/vektor)</text>
<rect x="266" y="70" width="110" height="70" rx="14" fill="#d8f3ea"/><text x="321" y="100" text-anchor="middle" fill="#05523f">Adhesi &</text><text x="321" y="118" text-anchor="middle" fill="#05523f">kolonisasi</text>
<rect x="396" y="70" width="110" height="70" rx="14" fill="#dbe4ff"/><text x="451" y="100" text-anchor="middle" fill="#0f2a8a">Invasi &</text><text x="451" y="118" text-anchor="middle" fill="#0f2a8a">perbanyakan</text>
<rect x="526" y="20" width="108" height="70" rx="14" fill="#f1e3ff"/><text x="580" y="50" text-anchor="middle" fill="#46157e">Kerusakan</text><text x="580" y="68" text-anchor="middle" fill="#46157e">langsung (toksin)</text>
<rect x="526" y="130" width="108" height="70" rx="14" fill="#f1e3ff"/><text x="580" y="160" text-anchor="middle" fill="#46157e">Host-mediated</text><text x="580" y="178" text-anchor="middle" fill="#46157e">(respons imun)</text>
</g>
<g stroke="#e0287a" stroke-width="3" fill="none" marker-end="url(#ar)"><path d="M116 105H134"/><path d="M246 105H264"/><path d="M376 105H394"/><path d="M506 95L524 60"/><path d="M506 115L524 160"/></g>
</svg><figcaption>Rantai infeksi: dari sumber sampai kerusakan jaringan. Pemutusan salah satu mata rantai = pencegahan.</figcaption></figure>

<h3>1.2 Transmisi penyakit (Tabel Tortora 14.10 di slide)</h3>
<div class="tw"><table class="stack"><thead><tr><th>Cara</th><th>Penjelasan</th><th>Contoh penyakit</th></tr></thead><tbody>
<tr><td>Kontak langsung</td><td>sentuhan, ciuman, hubungan seksual, gigitan</td><td>kutil, anthrax kulit, gonore, herpes, rabies, infeksi stafilokokus, sifilis</td></tr>
<tr><td>Kontak tidak langsung</td><td>benda mati (fomit): gelas, handuk, sikat gigi, jarum suntik</td><td>common cold, infeksi enterovirus, influenza, campak, Q fever, tetanus, pneumonia</td></tr>
<tr><td>Droplet</td><td>percikan bersin/batuk dalam jarak &lt; 1 meter</td><td>whooping cough (pertusis), faringitis streptokokus</td></tr>
<tr><td>Vehikel: udara (airborne)</td><td>partikel debu/aerosol jarak jauh</td><td>cacar air, koksidioidomikosis, histoplasmosis, campak, tuberkulosis</td></tr>
<tr><td>Vehikel: air (waterborne)</td><td>air minum tercemar</td><td>Campylobacter, kolera, Giardia, shigelosis, leptospirosis</td></tr>
<tr><td>Vehikel: makanan (foodborne)</td><td>unggas, makanan laut, daging kurang matang</td><td>keracunan makanan (botulisme, stafilokokus), hepatitis A, listeriosis, cacing pita, <b>toksoplasmosis</b>, tifoid</td></tr>
<tr><td>Vektor mekanis</td><td>serangga membawa mikrob di permukaan tubuh (lalat, kecoa)</td><td>diare E. coli, salmonelosis, trakoma</td></tr>
<tr><td>Vektor biologis</td><td>mikrob berkembang di dalam vektor (nyamuk, kutu, caplak)</td><td>penyakit Chagas, Lyme, malaria, pes, DBD, demam kuning, tifus</td></tr>
</tbody></table></div>
<div class="flag"><b>Hati-hati soal UAS no. 37 (toksoplasma).</b> Di tabel slide, toksoplasmosis ada di baris <b>foodborne (makanan)</b>: tertular dari daging setengah matang atau makanan yang tercemar ookista dari feses kucing. Kunci teman memilih "kontak langsung". Jawaban yang paling sesuai slide: <b>makanan</b>.</div>

<h3>1.3 Penyakit infeksi = salah satu dari 10 penyebab kematian teratas</h3>
<ul><li>Influenza, pneumonia, bronkitis (infeksi saluran napas bawah), tuberkulosis, diare.</li>
<li><b>Diare</b>: biasanya oleh virus atau bakteri usus yang menular lewat air/makanan tercemar.</li>
<li><b>Tuberkulosis</b>: penyakit paru oleh <i>Mycobacterium tuberculosis</i>. TB penyebab kematian utama pada penderita HIV; sekitar 35% kematian terkait HIV disebabkan TB.</li>
<li>Peta infeksi bakteri tubuh (slide): meningitis (<i>S. pneumoniae, N. meningitidis, H. influenzae</i>), otitis media, pneumonia, infeksi kulit (<i>S. aureus, S. pyogenes, P. aeruginosa</i>), gastritis (<i>Helicobacter pylori</i>), keracunan makanan (<i>Campylobacter jejuni, Salmonella, Shigella, Clostridium, S. aureus, E. coli</i>), ISK (<i>E. coli</i>), IMS (<i>Chlamydia trachomatis, N. gonorrhoeae, Treponema pallidum</i>).</li></ul>

<h3>1.4 Isolasi patogen dari spesimen klinis (6 syarat)</h3>
<ol><li>Diambil dari <b>lokasi infeksi sebenarnya</b>.</li><li>Diambil secara <b>aseptik</b>.</li><li><b>Jumlah sampel</b> cukup (inokulum untuk ditumbuhkan).</li><li>Dijaga agar <b>organisme tetap hidup</b>.</li><li>Memperhatikan <b>penyimpanan & transportasi</b>.</li><li>Diproses <b>secepat mungkin</b>.</li></ol>
<p>Jenis sampel: feses, urin, darah, swab mukosa.</p>

<h3>1.5 Empat kelompok teknik diagnostik</h3>
<div class="tw"><table class="stack"><thead><tr><th>Kelompok</th><th>Contoh teknik</th><th>Prinsip singkat</th></tr></thead><tbody>
<tr><td><b>Konvensional</b> (berbasis kultur)</td><td>kultur di media selektif/diferensial, uji biokimia & fisiologi, <b>medium chromogenic</b></td><td>mikrob ditumbuhkan lalu dilihat ciri koloni/reaksinya</td></tr>
<tr><td><b>Imunologi</b></td><td>ELISA, uji serologi, <b>uji Widal</b> (tifoid), rapid test IgG/IgM</td><td>reaksi antigen–antibodi</td></tr>
<tr><td><b>Berbasis asam nukleat</b></td><td>hibridisasi (membrane filter, dipstick), PCR, multiplex PCR, RT-PCR, qPCR, DNA microarray, sekuensing</td><td>urutan DNA/RNA patogen itu unik</td></tr>
<tr><td><b>Teknik lain</b> (protein)</td><td><b>MALDI-TOF MS</b></td><td>sidik jari protein ribosom (proteomik), dicocokkan dengan database</td></tr>
</tbody></table></div>
<div class="mem"><b>"KIAL"</b> = <b>K</b>onvensional, <b>I</b>munologi, <b>A</b>sam nukleat, <b>L</b>ain-lain (MALDI). Widal & MALDI-TOF <b>bukan</b> asam nukleat (soal UAS 61). MALDI-TOF <b>bukan</b> imunologi (soal UAS 55).</div>

<h4>Kultur konvensional untuk diare</h4>
<p>Media yang disebut di slide: <b>APW</b> (Alkaline Peptone Water, pengayaan <i>Vibrio</i>), <b>EMB</b> (Eosin Methylene Blue agar), <b>SBG</b> (Selenite Brilliant Green broth, pengayaan <i>Salmonella</i>), <b>XLD</b> (Xylose Lysine Deoxycholate), DEC = diarrheagenic <i>E. coli</i>.</p>
<h4>Medium chromogenic</h4>
<ul><li>Kelebihan: mudah dipakai, relatif murah, tidak perlu keahlian tinggi.</li>
<li>Berisi <b>substrat enzim kromogenik</b> (ditargetkan pada enzim spesifik bakteri) + <b>agen antimikrob selektif</b> (menghambat spesies non-target).</li>
<li>Contoh chromID CARBA: <i>E. coli</i> koloni <b>merah</b> (aktivitas β-glukuronidase/β-galaktosidase), <i>K. pneumoniae</i> koloni <b>hijau-biru</b> (β-glukosidase).</li>
<li>Termasuk diagnostik <b>konvensional</b> (soal UAS 13: hanya no. 4).</li></ul>

<h4>Tiga jenis ELISA (sangat sering keluar)</h4>
<figure><svg viewBox="0 0 660 250" role="img" aria-label="Grafik tiga jenis ELISA">
<g font-size="13">
<g transform="translate(20,20)"><rect width="190" height="170" rx="12" fill="#fff0f6"/><path d="M30 140V20M30 140H175" stroke="#7a0d3d" stroke-width="2"/><path d="M32 135L170 35" stroke="#e0287a" stroke-width="4"/><text x="100" y="162" text-anchor="middle" fill="#7a0d3d">jumlah antigen</text><text x="95" y="-4" text-anchor="middle" class="svgt" font-weight="700">Direct ELISA</text></g>
<g transform="translate(235,20)"><rect width="190" height="170" rx="12" fill="#eef3ff"/><path d="M30 140V20M30 140H175" stroke="#0f2a8a" stroke-width="2"/><path d="M32 135L170 35" stroke="#2b59ff" stroke-width="4"/><text x="100" y="162" text-anchor="middle" fill="#0f2a8a">jumlah antibodi</text><text x="95" y="-4" text-anchor="middle" class="svgt" font-weight="700">Indirect ELISA</text></g>
<g transform="translate(450,20)"><rect width="190" height="170" rx="12" fill="#eafaf5"/><path d="M30 140V20M30 140H175" stroke="#05523f" stroke-width="2"/><path d="M32 35L170 135" stroke="#0aa38a" stroke-width="4"/><text x="100" y="162" text-anchor="middle" fill="#05523f">antigen di sampel</text><text x="95" y="-4" text-anchor="middle" class="svgt" font-weight="700">Competitive ELISA</text></g>
</g><text x="330" y="240" text-anchor="middle" font-size="13" class="svgm">Sumbu Y semua grafik = intensitas warna produk</text>
</svg><figcaption>Direct & indirect: warna berbanding lurus. Competitive: warna berbanding terbalik terhadap antigen dalam serum pasien.</figcaption></figure>
<div class="tw"><table class="stack"><thead><tr><th>Jenis</th><th>Yang dilapis di sumur</th><th>Langkah</th><th>Mendeteksi</th><th>Hubungan warna</th></tr></thead><tbody>
<tr><td>Direct</td><td>antibodi anti-virus</td><td>(1) antibodi di sumur → (2) sampel pasien (antigen) → cuci → (3) antibodi anti-virus berkonjugasi enzim → cuci → (5) substrat → warna</td><td>antigen (virus) di sampel</td><td>sebanding dengan antigen</td></tr>
<tr><td>Indirect</td><td>antigen (mis. partikel HIV yang dipecah)</td><td>antigen di sumur → serum pasien (antibodi spesifik HIV menempel) → cuci → anti-IgG berenzim → cuci → substrat</td><td>antibodi pasien</td><td>sebanding dengan konsentrasi antibodi</td></tr>
<tr><td>Competitive</td><td>antigen</td><td>sampel antigen dicampur antibodi spesifik yang jumlahnya diketahui → kompleks dimasukkan ke sumur berlapis antigen → cuci → anti-IgG berenzim → substrat</td><td>antigen di serum</td><td><b>berbanding terbalik</b>: makin banyak antigen pasien, makin sedikit antibodi bebas yang menempel, makin pucat</td></tr>
</tbody></table></div>

<h4>Diagnostik berbasis asam nukleat</h4>
<ul>
<li><b>Prinsip hibridisasi</b> (4 poin slide): (1) asam nukleat mudah diisolasi dari jaringan terinfeksi; (2) urutan genom tiap patogen unik sehingga identifikasinya tegas; (3) urutan dapat diamplifikasi; (4) mudah divisualisasi dan diukur. Format: <b>membrane filter assay</b> & <b>dipstick assay</b>.</li>
<li><b>PCR</b>: 2 primer oligonukleotida spesifik mengamplifikasi DNA target; adanya pita berukuran tepat di gel agarosa = target ada. Contoh: deteksi <i>Clostridium difficile</i> (penyebab utama diare nosokomial) dari feses pasien rawat inap, gen marka <b>cdtA/B</b> (adhesi ke usus) dan <b>tcdA/B</b> (sitotoksin).</li>
<li><b>RT-PCR</b>: memakai <b>RNA</b> patogen untuk membuat cDNA (reverse transcriptase), dipakai untuk retrovirus (HIV) dan virus RNA. Untuk COVID-19 <b>sampelnya RNA</b> (soal UAS 4); cDNA adalah hasil antaranya, bukan sampel.</li>
<li><b>qPCR (real-time)</b>: produk PCR berlabel fluoresen; fluoresensi naik sebanding jumlah DNA target. <b>Ct (cycle threshold)</b> = siklus saat fluoresensi melewati ambang.</li>
</ul>
<figure><svg viewBox="0 0 600 260" role="img" aria-label="Kurva qPCR dan nilai Ct">
<path d="M60 220V20M60 220H580" stroke="currentColor" class="svgl" stroke-width="2"/>
<path d="M60 205C150 205 190 205 215 195S270 80 300 55S400 32 560 30" stroke="#e0287a" stroke-width="4" fill="none"/>
<path d="M60 175C250 175 300 175 340 165S380 80 410 58S480 40 560 38" stroke="#2b59ff" stroke-width="4" fill="none" stroke-dasharray="7 5"/>
<path d="M60 150H580" stroke="#f06a12" stroke-width="2" stroke-dasharray="6 6"/>
<text x="575" y="143" text-anchor="end" font-size="13" fill="#f06a12">ambang (threshold)</text>
<path d="M247 150V220" stroke="#e0287a" stroke-width="2"/><text x="247" y="240" text-anchor="middle" font-size="13" fill="#e0287a">Ct = 19</text>
<path d="M372 150V220" stroke="#2b59ff" stroke-width="2"/><text x="372" y="240" text-anchor="middle" font-size="13" fill="#2b59ff">Ct = 30</text>
<text x="20" y="120" font-size="13" class="svgt" transform="rotate(-90 20 120)">Fluoresensi</text><text x="320" y="257" font-size="13" text-anchor="middle" class="svgm">Siklus PCR</text>
<text x="420" y="110" font-size="13" fill="#e0287a">virus banyak</text><text x="440" y="80" font-size="13" fill="#2b59ff">virus sedikit</text>
</svg><figcaption>Ct kecil = target banyak (cepat melewati ambang). <b>Ct berbanding terbalik</b> dengan konsentrasi virus (soal UAS 58: pernyataan "berbanding lurus" = SALAH). Contoh slide: hasil RT-PCR SARS-CoV-2 positif dengan CT 32,93/35,09; contoh lain qRT-PCR gen 18S rRNA <i>Plasmodium falciparum</i> (malaria).</figcaption></figure>
<ul><li><b>Rapid test IgG/IgM SARS-CoV-2</b>: IgM naik lebih dulu (infeksi baru), IgG menyusul (infeksi lampau/lebih lama). Garis kontrol C harus muncul agar hasil sah. IgM+/IgG− = infeksi baru; IgM+/IgG+ = infeksi baru (fase lanjut); IgM−/IgG+ = infeksi sebelumnya; IgM−/IgG− = tidak terinfeksi atau antibodi belum terdeteksi.</li>
<li><b>MALDI-TOF MS</b>: dipakai di laboratorium klinik maju sejak 2010; membaca sidik jari protein ribosom bakteri (khas tiap spesies); peptide mass fingerprint dibandingkan dengan database online. Contoh spektra: <i>P. aeruginosa, Ralstonia pickettii, Burkholderia multivorans, B. cenocepacia, B. contaminans</i>.</li>
<li><b>Teknik mana yang dipakai?</b> Metode ideal: sensitif, spesifik, cepat, mudah dikerjakan & diinterpretasi, murah, high-throughput. Tidak ada yang sempurna, jadi dianjurkan <b>kombinasi teknik molekuler yang cepat + kultur sebagai konfirmasi</b>.</li></ul>
<div class="app">Teknik lingkungan: PCR/qPCR dipakai untuk <b>surveilans air limbah</b> (wastewater-based epidemiology, misalnya memantau RNA SARS-CoV-2 di saluran kota), mendeteksi <i>Legionella</i> di menara pendingin gedung, dan patogen di air minum. Kultur selektif (EMB, medium chromogenic) dipakai untuk uji coliform/<i>E. coli</i> di air bersih sesuai baku mutu. Perencana instalasi pengolahan air harus tahu batasnya: PCR mendeteksi DNA sel mati juga, sedangkan kultur hanya menghitung sel hidup.</div>
<div class="ex"><b>Pertanyaan diskusi slide: "Name a bacterial infection disease and its transmission!"</b><br>Jawaban model: (1) Tuberkulosis, <i>Mycobacterium tuberculosis</i>, airborne/droplet; (2) Kolera, <i>Vibrio cholerae</i>, waterborne; (3) Tifoid, <i>Salmonella</i> Typhi, foodborne/waterborne (fekal-oral); (4) Gonore, <i>Neisseria gonorrhoeae</i>, kontak langsung seksual; (5) Tetanus, <i>Clostridium tetani</i>, luka tercemar spora (kontak tidak langsung).</div>
<div class="ex"><b>Slide "Which diagnostics technique should be used?"</b> Jawaban: pilih berdasarkan sensitivitas, spesifisitas, kecepatan, biaya, dan kapasitas sampel. Contoh COVID-19: rapid antigen untuk skrining cepat, RT-PCR sebagai standar konfirmasi; diare: kultur selektif + PCR gen toksin.</div>
<div data-fc="fc-infeksi"></div>
<h3>Latihan topik 1</h3><div data-quiz="uas-infeksi"></div>
<label class="done-chk"><input type="checkbox" data-k="uas1"> Saya sudah paham topik ini</label>
</section>

<!-- ===================== 2. PENGENDALIAN ===================== -->
<section class="sec card" id="uas-kontrol" data-t="2. Pengendalian mikrob & probiotik">
<h2><span class="n">2</span>Pengendalian mikrob, antibiotik, resistensi & probiotik</h2>
<div class="baby">Mikrob itu seperti rumput liar. Kamu bisa <b>menyetop tumbuhnya</b> (bakteriostatik, seperti memangkas) atau <b>membunuh sampai akar</b> (bakterisidal). Alatnya ada yang <b>fisik</b> (panas, sinar, saringan) dan ada yang <b>kimia</b> (alkohol, klorin, antibiotik). Tapi rumput yang pintar bisa jadi kebal (resisten). Lalu ada "rumput baik" yang justru kita tanam di usus: <b>probiotik</b>.</div>
<h3>2.1 Konsep dasar</h3>
<ul><li><b>Bakteriostatik</b> = menghambat pertumbuhan; <b>bakterisidal</b> = mematikan.</li>
<li><b>Dekontaminasi</b> → <b>disinfeksi</b> (mematikan sebagian besar patogen) → <b>sterilisasi</b> (mematikan semua kehidupan termasuk spora).</li>
<li><b>Antiseptik</b> = untuk jaringan hidup (kulit, luka): alkohol pembersih luka, iodium, hand sanitizer. <b>Desinfektan</b> = untuk benda mati: <b>cairan pembersih lantai</b> (soal UAS 50), klorin untuk air.</li></ul>
<h3>2.2 Sarana fisik</h3>
<div class="tw"><table class="stack"><thead><tr><th>Metode</th><th>Parameter dari slide</th><th>Catatan</th></tr></thead><tbody>
<tr><td>Autoklaf (panas lembap)</td><td>tekanan uap 1,1 kg/cm², 121 °C, 10–15 menit</td><td>membunuh spora; untuk medium</td></tr>
<tr><td>Pasteurisasi</td><td>71 °C 15 detik (HTST) atau 63–66 °C 30 menit</td><td>mengurangi patogen, bukan steril</td></tr>
<tr><td>Radiasi elektromagnetik</td><td>UV 220–300 nm, sinar-X, elektron, radioisotop ⁶⁰Co & ¹³⁷Cs, microwave</td><td>UV merusak DNA (dimer timin)</td></tr>
<tr><td>Filtrasi</td><td>pori 0,3–10 µm menahan sel mikrob; <b>28–200 nm menahan virus</b></td><td>untuk bahan tidak tahan panas; memurnikan produk farmasi dari virus (soal UAS 3)</td></tr>
</tbody></table></div>
<h3>2.3 Sarana kimia</h3>
<ul>
<li><b>Fenol</b>: toksik untuk jaringan (dipakai Lister).</li>
<li><b>Halogen</b>: klorinasi untuk disinfeksi air, iodium antiseptik, iodofor desinfektan-antiseptik.</li>
<li><b>Alkohol</b>: bakterisidal, fungisidal, desinfektan/antiseptik.</li>
<li><b>Logam berat</b>: Ag (nitrat, infeksi mata), Cu (sulfat: algisida), Hg (merthiolate, luka), Zn (antifungi).</li>
<li><b>Zat warna</b>: gentian violet (antiseptik).</li>
<li><b>Agen aktif permukaan</b>: deterjen anionik (penyingkiran mekanis), kationik (amonium kuaterner) sebagai desinfektan/antiseptik.</li>
<li><b>Asam & alkali</b>: asam organik pengawet (sorbat, benzoat, salisilat, laktat, propionat), benzoat, salisilat, undesilenat untuk cendawan.</li>
</ul>
<h4>Disinfeksi air (penting untuk teknik lingkungan)</h4>
<ul><li><b>Klorinasi</b>: murah, ada residu, tetapi menghasilkan <b>trihalometana (THM)</b>, karsinogen (batas maksimum di slide 100 mg/L; standar umum 0,08–0,1 mg/L).</li>
<li><b>Kloraminasi</b>: THM &lt; 20 mg/L (lebih sedikit).</li>
<li><b>Ozonisasi</b>: O₃ gas tidak stabil (harus dibuat di lokasi, tanpa residu).</li></ul>
<h4>Pengawet pangan (tabel slide)</h4>
<div class="tw"><table class="stack"><thead><tr><th>Pengawet</th><th>Maksimum</th><th>Target</th><th>Pangan</th></tr></thead><tbody>
<tr><td>Asam propionat</td><td>0,32%</td><td>cendawan</td><td>roti, kue, keju</td></tr><tr><td>Asam sorbat</td><td>0,2%</td><td>cendawan</td><td>keju, sirup</td></tr><tr><td>Asam benzoat</td><td>0,1%</td><td>cendawan</td><td>margarin</td></tr><tr><td>SO₂, sulfit, bisulfit</td><td>200–300 ppm</td><td>mikrob</td><td>buah/buah kering</td></tr><tr><td>Etilen-propilen oksida</td><td>700 ppm</td><td>cendawan</td><td>bumbu</td></tr><tr><td>Na diasetat</td><td>0,132%</td><td>cendawan</td><td>roti</td></tr><tr><td>Na nitrit</td><td>200 ppm</td><td>bakteri</td><td>daging, ikan</td></tr><tr><td>NaCl</td><td>tidak ada batas</td><td>mikrob</td><td>daging, ikan</td></tr><tr><td>Gula</td><td>tidak ada batas</td><td>mikrob</td><td>selai</td></tr><tr><td>Asap kayu</td><td>tidak ada batas</td><td>mikrob</td><td>daging, ikan</td></tr></tbody></table></div>
<p>Jadi nitrit, asam benzoat, klorin, NaCl <b>semuanya bisa</b> dipakai mengendalikan mikrob (soal UAS 63: jawaban "1,2,3,4 salah" untuk pertanyaan "yang tidak dapat digunakan").</p>

<h3>2.4 Antibiotik</h3>
<p><b>Pemilihan antibiotik</b>: sensitif terhadap mikrob infeksi, efek samping rendah bagi manusia, biotransformasi in vivo tetap toksik untuk patogen, efektif terhadap mikrob sasaran, kerentanan (susceptibility), konsentrasi tepat untuk mematikan, serum killing power.</p>
<div class="tip"><b>MIC (Minimum Inhibitory Concentration / Konsentrasi Hambat Minimum)</b> = konsentrasi terendah yang menghambat pertumbuhan bakteri target. <b>Makin rendah MIC → makin aktif/spesifik</b> antibiotik terhadap bakteri itu. Contoh soal UAS 2: rapamycin 0,5; tetrasiklin 0,3; vankomisin 1 µg/ml → <b>tetrasiklin</b> paling efektif.</div>
<figure><svg viewBox="0 0 640 300" role="img" aria-label="Target kerja antibiotik pada sel bakteri">
<rect x="150" y="40" width="340" height="220" rx="110" fill="#fff0f6" stroke="#e0287a" stroke-width="10"/>
<rect x="168" y="58" width="304" height="184" rx="92" fill="none" stroke="#f6b917" stroke-width="5" stroke-dasharray="10 5"/>
<path d="M260 150c20-40 60-40 80 0s60 40 80 0" stroke="#2b59ff" stroke-width="5" fill="none"/>
<circle cx="250" cy="200" r="10" fill="#0aa38a"/><circle cx="270" cy="200" r="7" fill="#0aa38a"/><circle cx="390" cy="95" r="10" fill="#7b3fe4"/>
<g font-size="13" class="svgt">
<text x="10" y="40">Dinding sel</text><text x="10" y="58" class="svgm">penisilin, sefalosporin,</text><text x="10" y="74" class="svgm">sikloserin, basitrasin, vankomisin</text>
<text x="510" y="70">Membran sel</text><text x="510" y="88" class="svgm">polimiksin B,</text><text x="510" y="104" class="svgm">kolistin (polimiksin E)</text>
<text x="10" y="215">Ribosom 70S (protein)</text><text x="10" y="233" class="svgm">kloramfenikol, tetrasiklin,</text><text x="10" y="249" class="svgm">streptomisin, eritromisin</text>
<text x="510" y="190">DNA / RNA</text><text x="510" y="208" class="svgm">kuinolon (DNA girase),</text><text x="510" y="224" class="svgm">rifampisin (RNA pol)</text>
<text x="510" y="250">Asam folat</text><text x="510" y="268" class="svgm">sulfonamida, trimetoprim</text></g>
<path d="M120 60L172 70M500 80L470 90M140 215L242 202M505 185L420 155" stroke="#e0287a" stroke-width="2"/>
</svg><figcaption>Target antibakteri: dinding sel (peptidoglikan), membran, ribosom 70S, asam nukleat, metabolisme folat. Ribosom 80S dan ergosterol bukan target antibakteri (itu milik eukariot).</figcaption></figure>
<ul><li><b>Penisilin</b> menghambat <b>sintesis</b> (pembentukan ikatan silang/transpeptidasi) peptidoglikan. Penisilin <b>tidak</b> menginaktivasi porin, tidak menghambat membran, tidak menghambat ergosterol, dan tidak "mendegradasi" peptidoglikan (yang mendegradasi adalah lisozim). Soal UAS 76: keempat pernyataan salah.</li>
<li><b>Antifungi</b> (4 target): (1) <b>ergosterol</b> membran (poliena: amfoterisin B, nistatin; azol: imidazol, triazol), (2) <b>β-glukan sintase</b> (dinding sel fungi yang tersusun kitin & glukan), (3) sintesis DNA/RNA (fluoropirimidin, flusitosin), (4) hambat mitosis (<b>griseofulvin</b>); juga pentamidin isetionat. Soal UAS 34: target antifungi dari pilihan = <b>dinding sel kitin</b>.</li>
<li><b>Antiprotozoa</b>: antimalaria klorokuin, amodiakuin; kloroguanid, primakuin, kuinakrin hidroklorida, pentamidin, diamin.</li>
<li><b>Antiviral</b>: amantadin hidroklorida (influenza), vidarabin (herpes), asiklovir (hambat DNA polimerase virus), zidovudin (AIDS), anti-HIV.</li></ul>
<h3>2.5 Resistensi antibiotik</h3>
<p>Gen resisten di plasmid berpindah lewat <b>konjugasi</b> (pilus), <b>transduksi</b> (virus/fage), <b>transformasi</b> (DNA bebas dari bakteri mati).</p>
<div class="tw"><table class="stack"><thead><tr><th>Antimikrob</th><th>Mekanisme resistensi</th><th>Contoh bakteri</th></tr></thead><tbody>
<tr><td>Aminoglikosida</td><td>modifikasi enzim; penghalang penetrasi</td><td>Enterobacteriaceae, <i>P. aeruginosa</i></td></tr>
<tr><td>β-laktam</td><td>modifikasi enzim (β-laktamase); protein pengikat penisilin berubah; penghalang penetrasi</td><td>Enterobacteriaceae, <i>N. gonorrhoeae</i>, <i>P. cepacia</i></td></tr>
<tr><td>Kloramfenikol</td><td>modifikasi enzim</td><td><i>C. perfringens</i></td></tr>
<tr><td>Klindamisin</td><td>modifikasi protein ribosom</td><td>Bacteroides</td></tr>
<tr><td>Eritromisin</td><td>modifikasi protein ribosom</td><td><i>S. pneumoniae</i>, Campylobacter</td></tr>
<tr><td>Etambutol</td><td>dinding sel berubah</td><td>Mycobacterium</td></tr>
<tr><td>Kuinolon</td><td>modifikasi DNA girase</td><td>Enterobacteriaceae</td></tr>
<tr><td>Rifampisin</td><td>modifikasi RNA polimerase</td><td>Mycobacterium</td></tr>
<tr><td>Spektinomisin / Streptomisin</td><td>modifikasi ribosom</td><td><i>N. gonorrhoeae</i> / <i>Enterococcus faecium</i></td></tr>
</tbody></table></div>
<div class="app">AMR adalah isu lingkungan: gen resisten menyebar lewat <b>sanitasi dan air limbah</b>, pupuk kandang di lahan pertanian, distribusi air, serangga, wisata dan impor pangan (Harbarth dkk. 2015). Instalasi pengolahan air limbah (IPAL) rumah sakit dan peternakan adalah "hotspot" pertukaran gen resisten; desinfeksi efluen (klorin, UV, ozon) menjadi bagian desain IPAL.</div>
<h3>2.6 Mikrob menguntungkan: probiotik</h3>
<ul><li><b>Probiotik</b>: suplemen pakan/makanan berisi mikrob <b>hidup</b> yang menguntungkan inang dengan memperbaiki keseimbangan mikrob usus (Fuller 1989). <b>Prebiotik</b> = bahan pangan tak tercerna yang <b>menjadi nutrisi bagi bakteri baik</b> di usus (soal UAS 1).</li>
<li>Sejarah: <b>Elie Metchnikoff</b> (Nobel, bapak imunologi modern) 1907: bakteri penghasil asam di susu fermentasi mencegah "pembusukan" usus besar dan memperpanjang umur. <b>Minoru Shirota</b> awal 1930-an: Yakult (<i>Lactobacillus casei</i> Shirota).</li>
<li>Pangan probiotik: yogurt (<i>Streptococcus thermophilus</i> + <i>L. acidophilus</i> atau <i>L. bulgaricus</i>), Yakult, rice yogurt (+ <i>Bifidobacterium bifidum</i>).</li>
<li><b>Ciri probiotik efektif (8)</b>: tahan melewati saluran cerna; menempel & berkolonisasi di epitel usus; viabilitas baik; memakai nutrien diet normal; nonpatogen & nontoksik; memberi efek baik; sifatnya stabil selama proses, simpan, transportasi; antiinflamasi, antimutagenik, imunostimulator.</li>
<li>Strain: <i>Lactobacillus</i> (acidophilus, plantarum, casei subsp. rhamnosus, gasseri, delbrueckii subsp. bulgaricus), <i>Bifidobacterium</i> (adolescentis, bifidum, longum, infantis), lainnya <i>S. thermophilus</i>, <i>Saccharomyces</i>.</li></ul>
<div class="tw"><table class="stack"><thead><tr><th>Kelompok manfaat</th><th>Isi (hafalkan pengelompokannya!)</th></tr></thead><tbody>
<tr><td><b>Normalisasi mikrobiota usus</b></td><td>menekan patogen endogen & eksogen; mengendalikan Irritable Bowel Syndrome; mengendalikan Inflammatory Bowel Disease</td></tr>
<tr><td><b>Imunomodulasi</b></td><td>respons imun seimbang; meredakan alergi makanan pada bayi; memperkuat imunitas bawaan</td></tr>
<tr><td><b>Efek metabolik</b></td><td>suplai vitamin (folat) ke epitel kolon; hidrolisis laktosa → <b>toleransi laktosa naik</b>; menurunkan reaksi toksigenik/mutagenik (risiko kanker kolon turun); dekonjugasi garam empedu → kolesterol serum turun</td></tr>
</tbody></table></div>
<div class="flag"><b>Soal UAS 38</b> menanyakan efek probiotik terhadap <b>metabolisme</b>. Menurut tabel di atas jawabannya <b>meningkatkan toleransi laktosa</b>; "menyeimbangkan mikrob" masuk kelompok normalisasi mikrobiota. <b>Soal 77</b>: pencegahan infeksi <b>tidak langsung</b> = meregulasi sistem imun (yang langsung: senyawa antimikrob, kompetisi substrat/tempat).</div>
<div class="mem"><b>"NIM"</b> manfaat probiotik: <b>N</b>ormalisasi mikrobiota, <b>I</b>munomodulasi, <b>M</b>etabolik (Vitamin, Laktosa, Kanker, Kolesterol = "VLKK").</div>
<div class="ex"><b>Slide: "Do you know what's the difference between antiseptic and disinfectant? Why do you use these products?"</b> Antiseptik untuk jaringan hidup (hand sanitizer, alkohol 70% untuk luka, povidon iodin); desinfektan untuk benda mati (pembersih lantai, klorin). Kita memakainya untuk memutus rantai transmisi, terutama setelah pandemi.</div>
<div data-fc="fc-kontrol"></div>
<h3>Latihan topik 2</h3><div data-quiz="uas-kontrol"></div>
<label class="done-chk"><input type="checkbox" data-k="uas2"> Saya sudah paham topik ini</label>
</section>

<!-- ===================== 3. MIKROBIOM ===================== -->
<section class="sec card" id="uas-mikrobiom" data-t="3. Mikrobiom manusia, tanaman, hewan">
<h2><span class="n">3</span>Mikrobiom: manusia, tanaman, hewan</h2>
<div class="baby">Kamu bukan "satu makhluk". Kamu seperti kota yang dihuni triliunan warga kecil. <b>Mikrobiota</b> = warganya (bakteri, arkea, virus, fage, fungi). <b>Mikrobiom</b> = warga + gen mereka + interaksinya dengan kota. Kalau warganya akur, kota sehat. Kalau kacau (<b>disbiosis</b>), kota sakit.</div>
<h3>3.1 Definisi</h3>
<ul><li><b>Mikrobiom</b>: "bioma kecil", ekosistem semua mikroorganisme di suatu lingkungan beserta gen dan interaksi lingkungannya.</li>
<li><b>Mikrobiota/komunitas mikrob</b>: kumpulan mikroorganisme: bakteri, arkea, virus, fage, fungi, eukarya mikrob lain.</li>
<li><b>Holobiom</b>: total genom pada organisme eukariot = genom inang + genom mikrobiota simbionnya.</li>
<li>Rasio klasik mikrob : sel manusia ≈ <b>10 : 1</b> (sel manusia ±10¹³–10¹⁴). "You are more microbes than human"; 99% mikrob di dalam tubuh masih misteri bagi sains.</li></ul>
<h3>3.2 Mikrobiota manusia</h3>
<ul><li>Lokasi: usus & rongga mulut, kulit, saluran urogenital, nasofaring, bahkan lokasi yang dulu dianggap steril: saluran napas bawah, paru, ASI, plasenta.</li>
<li>Komposisi berbeda menurut lokasi anatomi (Cho dkk. 2012). <b>Empat filum paling melimpah</b>: <b>Actinobacteria, Bacteroidetes, Firmicutes, Proteobacteria</b> (soal UAS 60 → Actinobacteria & Bacteroidetes). Mikrobiota kulit: <i>Propionibacterium acnes</i>, <i>Staphylococcus epidermidis</i>.</li>
<li><b>Peran mikrobiota sehat</b>: perilaku (lewat sistem saraf pusat), metabolisme (enzim yang tidak dimiliki inang, mengubah bioavailabilitas, memengaruhi obesitas & diabetes), proteksi (imunitas lokal & sistemik, toleransi, alergi, homeostasis).</li></ul>
<h3>3.3 Mikrobiota usus</h3>
<figure><svg viewBox="0 0 640 250" role="img" aria-label="Kepadatan mikrob sepanjang saluran cerna">
<g font-size="13">
<rect x="20" y="30" width="110" height="40" rx="10" fill="#ffe7c2"/><text x="75" y="55" text-anchor="middle" fill="#7a4500">Lambung</text>
<rect x="20" y="85" width="170" height="40" rx="10" fill="#ffd6e7"/><text x="105" y="110" text-anchor="middle" fill="#7a0d3d">Duodenum</text>
<rect x="20" y="140" width="330" height="40" rx="10" fill="#dbe4ff"/><text x="185" y="165" text-anchor="middle" fill="#0f2a8a">Jejunum / ileum</text>
<rect x="20" y="195" width="600" height="40" rx="10" fill="#e0287a"/><text x="320" y="220" text-anchor="middle" fill="#fff">USUS BESAR (kolon): 10¹⁰–10¹² CFU/ml, paling padat</text>
<text x="140" y="55" class="svgt">10¹–10³ CFU/ml (asam)</text><text x="200" y="110" class="svgt">10¹–10³ CFU/ml</text><text x="360" y="165" class="svgt">10⁴–10⁷ CFU/ml</text></g>
</svg><figcaption>Makin ke bawah makin padat. Usus besar = bagian saluran cerna yang paling banyak dihuni mikrob (soal UAS 5).</figcaption></figure>
<ul><li>Saluran cerna = salah satu antarmuka terbesar (250–400 m²) antara inang, faktor lingkungan, dan antigen. Mikrobiota GI ± 10¹⁴ sel, membawa konten genom &gt; 100 kali genom manusia.</li>
<li><b>Fungsi</b>: memperkuat integritas usus/membentuk epitel, memanen energi, melindungi dari patogen, mengatur imunitas, menyediakan nutrisi (vitamin K, biotin, folat), memodulasi hormon.</li>
<li>Kelompok fungsi (slide gut microbiota): <b>protektif</b> (menggeser patogen, kompetisi nutrien & reseptor, faktor antimikrob seperti bakteriosin, asam laktat); <b>struktural</b> (fortifikasi barier, induksi IgA, merapatkan tight junction, perkembangan imun); <b>metabolik</b> (diferensiasi sel epitel, metabolisme karsinogen diet, sintesis vitamin, absorpsi ion, fermentasi residu tak tercerna & mukus, menyelamatkan energi, <b>asam lemak rantai pendek (SCFA)</b>).</li>
<li><b>SCFA</b> (asetat, propionat, <b>butirat</b>) dari fermentasi serat: memengaruhi sistem imun, pencernaan, dan neuroendokrin (soal UAS 57). <b>Butirat</b> = sumber energi utama kolonosit dan menjaga lapisan mukus/barier usus (soal UAS 67).</li>
<li>Genus anaerob dominan: <i>Bifidobacterium, Clostridium, Bacteroides, Eubacterium</i>; aerob/fakultatif: <i>Escherichia, Enterococcus, Streptococcus, Klebsiella</i>.</li>
<li><b>Faktor yang memengaruhi</b> komposisi: makanan/diet, usia, geografi, olahraga, antibiotik & obat, cara lahir (normal vs caesar), ASI vs susu formula, stres, genetika inang, kebersihan (soal UAS 62: semua benar).</li>
<li>Komposisi berubah sepanjang hidup (Ottman 2012): bayi didominasi <i>Bifidobacterium</i>, dewasa stabil dan beragam, lansia keragaman menurun. Janin diduga sudah menerima mikrobiota mulut, usus, saluran kemih, vagina ibu lewat <b>hematogenous spread</b> (penyebaran lewat darah, soal UAS 81).</li></ul>
<h4>Sumbu mikrobiom–usus–otak</h4>
<p>Usus dan otak terhubung (saraf vagus, hormon, sistem imun). Mikrobiota menghasilkan <b>neurotransmiter</b> (serotonin, GABA, dopamin) dan <b>metabolit aktif</b> (SCFA, triptofan) yang memengaruhi otak (soal UAS 73; sitokin dan interleukin dihasilkan sel imun inang). Tikus bebas mikrobiota mengalami gangguan perilaku dan kognisi (Dinan dkk. 2015).</p>
<h4>Disbiosis</h4>
<ul><li>Disbiosis = komposisi/fungsi mikrobiota terganggu → patogen oportunis & aktivitas negatif meningkat → penyakit (IBD, obesitas, diabetes tipe 1, alergi, gangguan mental). Pemicu: <b>antibiotik</b> (soal UAS 36: benar), diet buruk, stres, infeksi.</li>
<li>Diabetes tipe 1: diet & mikrobiota memengaruhi autoimunitas (Leon & Barca 2015).</li>
<li><b>Fecal transplantation / Intestinal Microbiome Transplantation (IMT)</b>: suspensi cair feses donor (biasanya anggota keluarga) dimasukkan untuk memulihkan mikrobioma. Antibiotik dosis tinggi menggoyang mikrobiota sehingga rentan <i>Clostridium difficile</i>; IMT sukses untuk kasus C. difficile kambuhan berat. Risiko: dapat menularkan patogen lain. Ada 24 startup yang "menarget" mikrobiom.</li></ul>
<h3>3.4 Mikrobiom tanaman</h3>
<ul><li>Definisi: komunitas mikrob yang hidup, berkembang, dan berinteraksi dengan jaringan tanaman (akar, pucuk, daun, bunga, biji), di dalam maupun di luar jaringan.</li>
<li>Tiga habitat: <b>rizosfer</b> (tanah sekitar akar), <b>filosfer</b> (permukaan daun), <b>endosfer</b> (di dalam jaringan). Plus kelompok penting: Plant Growth-Promoting Bacteria (PGPB).</li>
<li><b>Kolonisasi awal</b>: tanaman <b>pertama kali dikolonisasi mikrob dari biji</b>, lalu dilengkapi & sebagian digantikan mikrob rizosfer yang masuk lewat akar (soal UAS 27: pernyataan "pertama dari akar" = SALAH). Mikrobiota biji berkisaran spesies <b>terbatas</b> (berperan pada perkecambahan, pemantapan awal, kelangsungan hidup), sedangkan mikrobiom rizosfer <b>sangat beragam</b> (soal UAS 24: benar).</li>
<li>Akar = hot spot interaksi; rizosfer sumber utama mikrob yang masuk ke tanaman. Peran mikrobiom rizosfer: akuisisi nutrisi, toleransi stres abiotik, pertahanan terhadap patogen.</li></ul>
<div class="tw"><table class="stack"><thead><tr><th>Faktor abiotik</th><th>Faktor biotik</th></tr></thead><tbody><tr><td>pH tanah; tipe & struktur tanah; ketersediaan nutrien; geografi (ketinggian, lintang, bujur); perubahan iklim (UV, CO₂, suhu); <b>domestikasi</b></td><td><b>spesies tanaman</b> (genom), tahap perkembangan tanaman, <b>kesehatan & kebugaran tanaman</b>, interaksi mikrob (netral, patogen, simbiotik) → mengubah sinyal tanaman & komposisi eksudat akar</td></tr></tbody></table></div>
<p>Soal UAS 70: faktor biotik dari pilihan = spesies tanaman & kesehatan tanaman (1 dan 3). Domestikasi & nutrisi = abiotik menurut slide.</p>
<h4>PGPR/PGPB</h4>
<ul><li>Aktivitas langsung: fiksasi N₂, pelarutan fosfat & kalium, produksi fitohormon (IAA), siderofor, ACC deaminase. Tidak langsung: biokontrol patogen, induksi resistensi sistemik, <b>mendegradasi xenobiotik</b> di tanah tercemar.</li>
<li><b>Bakteri penambat N₂</b>: hidup bebas aerob/fakultatif (<i>Azotobacter vinelandii</i>), hidup bebas anaerob (<i>Heliobacterium</i>), simbiotik pada legum (<i>Rhizobium</i>, <i>Bradyrhizobium</i> di bintil akar kedelai), simbiotik non-legum (<i>Anabaena</i>, heterosista pada sianobakteri). Jadi fiksasi N bebas <b>tidak hanya</b> oleh simbion (soal UAS 32: SALAH).</li>
<li>Bukti: kedelai toleran asam 38 hari dengan vs tanpa <i>Bradyrhizobium japonicum</i> (Mubarik dkk. 2010); <i>Vigna unguiculata</i> + Bradyrhizobium XBD2 (Hassen dkk. 2014).</li>
<li><b>Bakteri pelarut fosfat (PSM)</b>: mengubah fosfat tak larut menjadi larut, melalui asam organik, enzim fosfatase/<b>fitase</b>, dan <b>eksopolisakarida</b>. Contoh <i>Serratia marcescens</i>, <i>Burkholderia cepacia</i> (Mursyida dkk. 2015).</li>
<li><b>Biokontrol fungi patogen</b>: PGPR menghasilkan <b>kitinase</b> yang mendegradasi kitin dinding sel fungi. Aplikasi agen biokontrol: perlakuan benih, celup akar, siram tanah, semprot daun.</li></ul>
<h3>3.5 Mikrobiom hewan</h3>
<ul><li>Mikrobiota (usus, rongga mulut, kulit) saling bertukar sinyal dan berkomunikasi dengan sistem organ hewan, ikut menjaga homeostasis (McFall-Ngai dkk. 2013).</li>
<li><b>Rumen sapi</b>: biofilm di partikel pakan dibentuk bakteri <b>selulolitik</b> (pendegradasi selulosa) bersama mikrob lain (soal UAS 42).</li></ul>
<h3>3.6 Menganalisis mikrobiom</h3>
<div class="tw"><table class="stack"><thead><tr><th>Teknik</th><th>Menjawab pertanyaan</th></tr></thead><tbody>
<tr><td>Kultur (culturomics)</td><td>siapa yang bisa ditumbuhkan</td></tr>
<tr><td>Amplikon 16S rRNA (metataksonomi), DGGE, FISH, qPCR</td><td><b>profil komunitas</b>: siapa saja yang ada & berapa</td></tr>
<tr><td>Metagenomik (shotgun)</td><td>semua gen yang ada → <b>fungsi putatif</b> (potensi)</td></tr>
<tr><td><b>Metatranskriptomik</b></td><td>gen yang sedang diekspresikan → <b>lintasan metabolisme yang aktif</b> (soal UAS 71)</td></tr>
<tr><td>Metaproteomik / metabolomik</td><td>protein/metabolit yang benar-benar dihasilkan</td></tr></tbody></table></div>
<div class="mem">"<b>Siapa – Bisa apa – Sedang apa</b>": 16S = siapa; metagenom = bisa apa; metatranskriptom = sedang apa.</div>
<div class="app">Teknik lingkungan: analisis mikrobiom 16S dipakai untuk memantau kesehatan <b>lumpur aktif</b> dan digester anaerob (rasio metanogen, bakteri nitrifikasi), menilai keberhasilan bioremediasi tanah, dan merancang <b>biofilter</b>. PGPR dan bakteri penambat N₂ dipakai pada revegetasi lereng/tambang (bioengineering lereng) serta reklamasi lahan bekas tambang.</div>
<div data-fc="fc-mikrobiom"></div>
<h3>Latihan topik 3</h3><div data-quiz="uas-mikrobiom"></div>
<label class="done-chk"><input type="checkbox" data-k="uas3"> Saya sudah paham topik ini</label>
</section>

<!-- ===================== 4. PANGAN & INDUSTRI ===================== -->
<section class="sec card" id="uas-industri" data-t="4. Mikrobiologi pangan & industri">
<h2><span class="n">4</span>Mikrobiologi pangan & industri</h2>
<div class="baby">Mikrob itu pekerja pabrik super kecil: tidak minta gaji, cepat beranak, makanannya murah. Kita kasih gula, mereka buatkan roti, tempe, kecap, obat, enzim deterjen, sampai bioplastik. Ini disebut <b>bioteknologi putih</b> (industri).</div>
<ul><li><b>Mikrobiologi industri</b> = eksploitasi, produksi, dan komersialisasi produk yang berasal dari mikroorganisme. Bersih, efisien, modern & berkelanjutan, kualitas produk meningkat, solusi masalah industri.</li>
<li><b>Mengapa mikrob?</b> Aktivitas beragam, hasil (yield) tinggi, tumbuh cepat, skala besar.</li>
<li><b>Syarat mikrob industri</b>: mudah diinokulasi (spora), tidak butuh vitamin & faktor pertumbuhan tambahan, sumber C murah & tersedia, stabil & aman, mudah dipanen, mudah dipecah selnya, skala besar, sedikit produk samping.</li>
<li><b>Pemrosesan</b>: upstream (pemilihan strain, medium, sterilisasi, inokulum) → fermentasi di fermentor → downstream (pemisahan, pemurnian, pengemasan). Mode kultur: <b>batch</b>, <b>fed-batch</b>, <b>continuous</b>. Merancang medium fermentasi itu penting.</li></ul>
<div class="tw"><table class="stack"><thead><tr><th>Kelompok produk</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Bahan bakar & kimia (metabolit primer)</td><td>asam organik (sitrat, laktat), asam amino (glutamat/MSG, lisin), pelarut industri (etanol, aseton-butanol), biopolimer</td></tr>
<tr><td>Kesehatan</td><td>protein & peptida mamalia (insulin, hormon), antibiotik, vaksin</td></tr>
<tr><td>Pangan & minuman</td><td>pengawet, flavor/warna/aroma, tekstur, nutrien, antioksidan, pemanis</td></tr>
<tr><td>Biomassa mikrob</td><td>single cell protein, ragi roti, inokulan</td></tr>
<tr><td>Bioteknologi lingkungan</td><td>pengolahan limbah, bioremediasi, biofertilizer, biopestisida</td></tr>
<tr><td>Enzim mikrob</td><td>protease, selulase, amilase, lipase, hemiselulase, urease, fitase, oksidoreduktase</td></tr></tbody></table></div>
<p><b>Metabolit primer yang dimanfaatkan industri</b>: asam organik, asam amino, etanol (soal UAS 11 → 1,2,3). Antibiotik = metabolit sekunder.</p>
<h4>MSG (monosodium glutamat)</h4>
<p>Gula dari tebu/singkong → difermentasi bakteri (<i>Corynebacterium glutamicum</i>, <i>Brevibacterium lactofermentum</i>) → glutamat terakumulasi di kaldu → kristalisasi → MSG dikeringkan. Isu: "Chinese Restaurant Syndrome" dan isu halal (dibahas di slide). Asam sitrat diproduksi <i>Aspergillus niger</i> dari substrat gula/singkong.</p>
<h4>Pangan fermentasi</h4>
<div class="tw"><table class="stack"><thead><tr><th>Bahan</th><th>Produk</th><th>Mikrob utama</th></tr></thead><tbody>
<tr><td>Susu</td><td>yogurt, kefir, keju, dadih</td><td>bakteri asam laktat (<i>Lactobacillus, Streptococcus</i>)</td></tr>
<tr><td>Kedelai</td><td>tempe; miso & kecap; <b>natto</b></td><td><i>Rhizopus</i> spp.; <i>Aspergillus oryzae</i>, <i>Zygosaccharomyces rouxii</i>; <b><i>Bacillus subtilis</i> var. natto</b> (bukan <i>A. niger</i>, soal UAS 39)</td></tr>
<tr><td>Sayur/buah</td><td>kimchi, sauerkraut, sayur asin, nata de coco, asinan</td><td>BAL; <i>Acetobacter xylinum</i> (nata)</td></tr>
<tr><td>Beralkohol</td><td>wine, bir, spirit</td><td><i>Saccharomyces cerevisiae</i></td></tr>
<tr><td>Tepung</td><td>roti, kue, bika ambon, kue mangkok, serabi, pukis</td><td><i>S. cerevisiae</i>: menghasilkan <b>CO₂</b> yang mengembangkan adonan (soal UAS 12)</td></tr>
<tr><td>Daging</td><td>sosis fermentasi</td><td>BAL</td></tr>
<tr><td>Bungkil kacang</td><td>oncom</td><td><i>Neurospora</i> sp. (oncom merah, <i>N. crassa/sitophila</i>) atau <i>Rhizopus</i> (oncom hitam)</td></tr></tbody></table></div>
<p><b>Tahu bukan produk fermentasi</b> (penggumpalan protein dengan koagulan; soal UAS 56). Banyak pangan fermentasi tradisional hasil aktivitas mikrob campuran sehingga perlu alat untuk mempelajari komunitas, bukan hanya isolat.</p>
<p>Bakteri patogen di susu/sayuran umumnya tidak tumbuh pada pH &lt; 5 (prinsip pengawetan dengan asam/fermentasi asam laktat; soal UAS 72: benar).</p>
<h4>Enzim industri</h4>
<ul><li>Lipase & esterase, karbohidrase (amilase, glukanase, selulase, xilanase, mananase), fitase, oksidoreduktase.</li>
<li><b>Deterjen</b>: protease (paling utama, menghilangkan noda protein), juga amilase, lipase, selulase. <b>Invertase</b> bukan enzim deterjen (dipakai di industri gula/permen). Lihat catatan soal UAS 74 di bank soal.</li></ul>
<h4>Mikrob menguntungkan lain</h4><p>Biofertilizer, biopestisida (biofungisida, bioinsektisida), PGPR, pengolahan limbah & bioremediasi, antibiosis.</p>
<div class="app"><b>Enzim & bakteri untuk teknik sipil.</b> Bakteri ureolitik penghasil enzim <b>urease</b> (mis. <i>Sporosarcina pasteurii</i>, <i>Bacillus</i>) memicu pengendapan kalsium karbonat (MICP) untuk <b>beton self-healing</b>, perbaikan retak, dan stabilisasi tanah pasir. Lipase dan protease dipakai di unit pra-pengolahan limbah industri pangan yang kaya minyak dan protein. Fermentasi asam laktat menghasilkan asam laktat untuk bioplastik PLA.</div>
<div data-fc="fc-industri"></div>
<h3>Latihan topik 4</h3><div data-quiz="uas-industri"></div>
<label class="done-chk"><input type="checkbox" data-k="uas4"> Saya sudah paham topik ini</label>
</section>

<!-- ===================== 5. ENERGI ===================== -->
<section class="sec card" id="uas-energi" data-t="5. Mikrob & energi terbarukan">
<h2><span class="n">5</span>Mikrob & energi terbarukan (topik paling sering keluar)</h2>
<div class="baby">Minyak bumi itu warisan yang lama-lama habis dan bikin bumi panas. Mikrob bisa mengubah "sampah" tanaman, kotoran sapi, atau gas buang pabrik menjadi <b>bensin hijau (etanol)</b>, <b>gas kompor (biogas)</b>, <b>minyak diesel (biodiesel)</b>, bahkan <b>listrik langsung</b> (sel bahan bakar mikrob).</div>
<h3>5.1 Mengapa energi terbarukan?</h3>
<ul><li>Negara Asia: kebutuhan energi tinggi karena pertumbuhan ekonomi & industrialisasi; bahan bakar fosil terbatas dan berdampak lingkungan besar (perubahan iklim). Energi harus lebih beragam dan <b>CO₂-netral</b>.</li>
<li>Teknologi: termal, air, angin, surya, dan <b>biomassa</b>: (a) pembakaran → listrik; (b) bioteknologi konvensional → etanol, metana; (c) pendekatan baru → listrik & hidrogen.</li>
<li>Indonesia: energi baru terbarukan (EBT: panas bumi, biomassa, air, dll) diproyeksikan menyumbang ±19% kenaikan pasokan energi 11 tahun ke depan.</li></ul>
<h3>5.2 Generasi bahan baku biofuel</h3>
<div class="tw"><table class="stack"><thead><tr><th>Generasi</th><th>Bahan baku</th><th>Catatan</th></tr></thead><tbody>
<tr><td>1</td><td>tanaman pangan: <b>tebu</b>, bit gula, sorgum manis (gula); jagung, singkong, gandum (pati); minyak sawit/kedelai (biodiesel)</td><td>konflik pangan vs energi (food vs fuel)</td></tr>
<tr><td>2</td><td>lignoselulosa: limbah pertanian, jerami, kayu, rumput, limbah kertas; tanaman non-pangan (jarak)</td><td>perlu pretreatment & hidrolisis</td></tr>
<tr><td>3</td><td><b>alga/mikroalga</b></td><td>kandungan lipid tinggi, tidak bersaing lahan (soal UAS 28)</td></tr></tbody></table></div>
<h3>5.3 Fermentasi etanol</h3>
<p><b>Langsung</b>: biomassa di-pretreatment, dihidrolisis, lalu difermentasi. <b>Tidak langsung</b>: memakai substrat gas (CO, CO₂, H₂) = <b>syngas fermentation</b> (soal UAS 66: benar).</p>
<figure><svg viewBox="0 0 680 210" role="img" aria-label="Alur etanol dari pati">
<defs><marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f06a12"/></marker></defs>
<g font-size="13" text-anchor="middle">
<rect x="5" y="30" width="95" height="55" rx="12" fill="#ffe7c2"/><text x="52" y="55" fill="#7a4500">Milling</text><text x="52" y="72" fill="#7a4500">(giling)</text>
<rect x="115" y="30" width="105" height="55" rx="12" fill="#ffe7c2"/><text x="167" y="55" fill="#7a4500">Gelatinisasi &</text><text x="167" y="72" fill="#7a4500">liquefaction</text>
<rect x="235" y="30" width="110" height="55" rx="12" fill="#ffd6e7"/><text x="290" y="55" fill="#7a0d3d">Hidrolisis /</text><text x="290" y="72" fill="#7a0d3d">sakarifikasi</text>
<rect x="360" y="30" width="105" height="55" rx="12" fill="#dbe4ff"/><text x="412" y="55" fill="#0f2a8a">Fermentasi</text><text x="412" y="72" fill="#0f2a8a">(khamir/bakteri)</text>
<rect x="480" y="30" width="95" height="55" rx="12" fill="#d8f3ea"/><text x="527" y="55" fill="#05523f">DISTILASI</text><text x="527" y="72" fill="#05523f">(proses akhir)</text>
<rect x="590" y="30" width="85" height="55" rx="12" fill="#d8f3ea"/><text x="632" y="55" fill="#05523f">Dehidrasi</text><text x="632" y="72" fill="#05523f">→ etanol</text>
<text x="290" y="125" class="svgt">pati → (α & β-amilase) → dekstrin/maltosa → (dekstrinase) → (maltase) → glukosa</text>
<text x="290" y="150" class="svgt">α-, β-amilase: putus ikatan α(1-4) pada pati & dekstrin</text>
<text x="290" y="172" class="svgt">dekstrinase: putus ikatan cabang α(1-6) amilopektin</text>
<text x="290" y="194" class="svgt">maltase: lepas glukosa dari ujung non-pereduksi disakarida</text></g>
<g stroke="#f06a12" stroke-width="3" marker-end="url(#ar2)"><path d="M100 57H113"/><path d="M220 57H233"/><path d="M345 57H358"/><path d="M465 57H478"/><path d="M575 57H588"/></g>
</svg><figcaption>Generasi 1. Tebu langsung berisi gula fermentabel (glukosa, fruktosa, sukrosa); biji-bijian perlu hidrolisis pati dengan α-amilase & glukoamilase. Enzim pendegradasi pati: amilase, dekstrinase, maltase (soal UAS 25). Protease TIDAK dipakai (soal UAS 6). Etanol dipisahkan dengan <b>distilasi</b> lalu dehidrasi (soal UAS 23).</figcaption></figure>
<h4>Generasi 2 (lignoselulosa) dan 4 konfigurasi proses</h4>
<ul><li>Pretreatment fisik/kimia/biologis untuk memperoleh selulosa & hemiselulosa; liquefaction diganti hidrolisis → gula C5 (xilosa, arabinosa) & C6 (glukosa); ko-kultur & rekayasa genetika agen fermentasi; <b>lignin</b> tidak difermentasi tetapi dipakai sumber bioelektrisitas (soal UAS 75).</li>
<li>Bakteri/fungi memecah lignoselulosa → hemiselulosa, selulosa, lignin. Gula pentosa <b>tidak dapat</b> difermentasi <i>S. cerevisiae</i> industri; dipakai <i>Pichia stipitis</i>, <i>Kluyveromyces marxianus</i>.</li></ul>
<div class="tw"><table class="stack"><thead><tr><th>Konfigurasi</th><th>Apa yang digabung</th></tr></thead><tbody>
<tr><td><b>SHF</b> Separate Hydrolysis & Fermentation</td><td>hidrolisis enzim dan fermentasi di wadah terpisah</td></tr>
<tr><td><b>SSF</b> Simultaneous Saccharification & Fermentation</td><td>sakarifikasi + fermentasi heksosa dalam satu wadah</td></tr>
<tr><td><b>SSCF</b> Simultaneous Saccharification & Co-Fermentation</td><td>SSF + ko-fermentasi heksosa & pentosa sekaligus</td></tr>
<tr><td><b>CBP</b> Consolidated Bioprocessing</td><td><b>produksi enzim + sakarifikasi + fermentasi dalam satu fermentor</b> oleh satu mikrob/konsorsium (soal UAS 51)</td></tr></tbody></table></div>
<div class="mem">Urutan makin "malas": <b>SHF → SSF → SSCF → CBP</b>. Tiap langkah menggabungkan satu tahap lagi. Huruf C di SSCF = <b>C</b>o-fermentasi (pentosa ikut), C di CBP = <b>C</b>onsolidated (enzim ikut dibuat sendiri).</div>
<h4>Mikrob penghasil etanol</h4>
<div class="tw"><table class="stack"><thead><tr><th>Mikrob</th><th>Kelebihan</th><th>Kekurangan</th></tr></thead><tbody>
<tr><td><i>Saccharomyces cerevisiae</i> (khamir anaerob fakultatif)</td><td>teradaptasi alami untuk fermentasi etanol; yield tinggi (90%); toleran etanol tinggi (hingga 10% v/v) & inhibitor; mudah dimodifikasi genetik</td><td><b>tidak bisa fermentasi xilosa & arabinosa</b> (pentosa); <b>tidak tahan suhu tinggi</b> hidrolisis enzim (soal UAS 21, 44, 54 → A & C). Fluks karbon ke gliserol & 2,3-butanadiol diminimalkan. Strain direkayasa untuk selobiosa & xilosa (Ha dkk. 2011)</td></tr>
<tr><td><i>Zymomonas mobilis</i> (<b>bakteri</b> anaerob fakultatif)</td><td>yield mendekati teoretis (92–94% vs 88–90% khamir); fermentasi 300–400% lebih cepat; tak perlu O₂; toleran inhibitor & etanol; pH rendah; gula tinggi; produktivitas spesifik tinggi</td><td>rentang substrat sempit (hanya glukosa). Jalur: glikolisis (jalur ED) lalu siklus etanol bergantung NADH; laktat sebagai produk samping. <b>Prokariot utama untuk etanol industri</b> (soal UAS 29)</td></tr>
<tr><td>Bakteri termofilik (anaerob ekstrem): <i>Thermoanaerobacterium saccharolyticum, Thermoanaerobacter ethanolicus, <b>Clostridium thermocellum</b></i></td><td>tahan 70 °C; cocok SSCF/CBP; memfermentasi beragam gula; aktivitas selulolitik; bisa direkayasa (soal UAS 33)</td><td>toleransi etanol rendah</td></tr></tbody></table></div>
<h4>Fermentasi syngas (tidak langsung)</h4>
<p>Lignoselulosa (tanaman hutan, rumput, residu pertanian), batu bara, atau sampah kota digasifikasi → syngas (CO + H₂ + CO₂) → difermentasi bakteri <b>asetogen</b> (<i>Clostridium ljungdahlii</i>, <i>C. autoethanogenum</i>; <i>C. carboxidivorans</i> juga menghasilkan asetat, etanol, butirat, butanol) melalui <b>jalur Wood-Ljungdahl</b>. Jalur kimia memakai katalis logam; jalur mikrob memakai biokatalis.</p>
<div class="tip"><b>Stoikiometri (hafalkan dan cek kesetaraan atom):</b><br>6 CO + 3 H₂O → CH₃CH₂OH + 4 CO₂<br>2 CO₂ + 6 H₂ → CH₃CH₂OH + 3 H₂O<br>6 CO + 6 H₂ → 2 CH₃CH₂OH + 2 CO₂</div>
<h3>5.4 Biogas (digestasi anaerob)</h3>
<ul><li>Dari digestasi anaerob kotoran hewan, limbah domestik & pertanian. Komposisi: <b>55–65% CH₄</b>, 35–45% CO₂, 0,5–1,0% H₂S, uap air.</li>
<li>Empat tahap & kelompok mikrob: hidrolisis → asidogenesis (bakteri <b>fermentatif</b>) → asetogenesis (<b>asetogen</b>) → metanogenesis (<b>metanogen</b>, arkea). Metanotrof justru memakan metana (soal UAS 14 → 1,2,3).</li>
<li>Substrat metanogen: <b>H₂ + CO₂</b> (hidrogenotrofik) dan <b>asetat</b> (asetoklastik), juga metil. Butirat harus diubah dulu oleh asetogen (soal UAS 10 → D).</li></ul>
<figure><svg viewBox="0 0 680 200" role="img" aria-label="Empat tahap digestasi anaerob">
<g font-size="13" text-anchor="middle">
<rect x="5" y="70" width="120" height="60" rx="12" fill="#ffe7c2"/><text x="65" y="95" fill="#7a4500">Bahan organik</text><text x="65" y="112" fill="#7a4500">kompleks</text>
<rect x="150" y="70" width="110" height="60" rx="12" fill="#ffd6e7"/><text x="205" y="95" fill="#7a0d3d">Gula, asam</text><text x="205" y="112" fill="#7a0d3d">amino, asam lemak</text>
<rect x="285" y="70" width="110" height="60" rx="12" fill="#dbe4ff"/><text x="340" y="95" fill="#0f2a8a">Asam volatil</text><text x="340" y="112" fill="#0f2a8a">(propionat, butirat)</text>
<rect x="420" y="70" width="110" height="60" rx="12" fill="#f1e3ff"/><text x="475" y="95" fill="#46157e">Asetat, H₂,</text><text x="475" y="112" fill="#46157e">CO₂</text>
<rect x="555" y="70" width="120" height="60" rx="12" fill="#0aa38a"/><text x="615" y="95" fill="#fff">CH₄ + CO₂</text><text x="615" y="112" fill="#fff">(biogas)</text>
<text x="137" y="55" class="svgt">hidrolisis</text><text x="272" y="55" class="svgt">asidogenesis</text><text x="407" y="55" class="svgt">asetogenesis</text><text x="542" y="55" class="svgt">metanogenesis</text>
<text x="137" y="160" class="svgm">enzim ekstrasel</text><text x="272" y="160" class="svgm">bakteri fermentatif</text><text x="407" y="160" class="svgm">bakteri asetogen</text><text x="542" y="160" class="svgm">arkea metanogen</text></g>
<g stroke="#0aa38a" stroke-width="3" marker-end="url(#ar)"><path d="M125 100H148"/><path d="M260 100H283"/><path d="M395 100H418"/><path d="M530 100H553"/></g>
</svg></figure>
<h3>5.5 Microbial Fuel Cell (MFC)</h3>
<p>Bioreaktor yang mengubah energi kimia dalam ikatan senyawa organik menjadi <b>energi listrik</b> lewat reaksi katalitik mikrob pada kondisi <b>anaerob</b>.</p>
<figure><svg viewBox="0 0 660 270" role="img" aria-label="Skema microbial fuel cell">
<rect x="20" y="40" width="270" height="190" rx="16" fill="#fff0e3" stroke="#f06a12" stroke-width="3"/>
<rect x="370" y="40" width="270" height="190" rx="16" fill="#e8f0ff" stroke="#2b59ff" stroke-width="3"/>
<rect x="318" y="40" width="24" height="190" fill="#f6b917"/>
<rect x="45" y="70" width="22" height="140" fill="#444"/><rect x="593" y="70" width="22" height="140" fill="#444"/>
<path d="M56 70V20H604V70" stroke="currentColor" class="svgl" stroke-width="3" fill="none"/>
<circle cx="330" cy="20" r="14" fill="#f6b917"/><text x="330" y="25" font-size="14" text-anchor="middle">⚡</text>
<g fill="#e0287a"><ellipse cx="100" cy="110" rx="14" ry="8"/><ellipse cx="90" cy="150" rx="14" ry="8"/><ellipse cx="110" cy="185" rx="14" ry="8"/></g>
<g font-size="13" class="svgt">
<text x="150" y="65">ANODA (anaerob)</text><text x="80" y="245" class="svgm">bakteri eksoelektrogen</text>
<text x="140" y="110">Organik → CO₂ + H⁺ + e⁻</text><text x="140" y="130" class="svgm">(bakteri oksidasi substrat)</text>
<text x="390" y="65">KATODA (ada O₂)</text>
<text x="400" y="120">O₂ + 4H⁺ + 4e⁻ → 2H₂O</text><text x="400" y="140" class="svgm">pembentukan air</text>
<text x="292" y="258">membran (H⁺ lewat)</text>
<text x="200" y="35" fill="#f06a12">e⁻ mengalir lewat kabel →</text></g>
<path d="M200 160H316" stroke="#e0287a" stroke-width="3" marker-end="url(#ar)"/><text x="215" y="178" font-size="13" fill="#e0287a">H⁺</text>
</svg><figcaption>Bakteri mentransfer <b>elektron (e⁻)</b> ke anoda (soal UAS 35). Proton menembus membran ke katoda. Di <b>katoda</b> elektron + proton + O₂ membentuk <b>air</b> (soal UAS 16). Pelepasan CO₂, kultur bakteri, kondisi miskin O₂ = ciri kutub <b>anoda</b>.</figcaption></figure>
<ul><li>Cara elektron sampai ke elektroda: (1) <b>mediator/carrier</b> buatan atau buatan bakteri sendiri (<i>Pseudomonas</i> spp. menghasilkan <b>piosianin</b>, berwarna khas); (2) transfer langsung lewat sitokrom membran (biofilm <i>Geobacter sulfurreducens</i>); (3) reduksi Fe(III).</li>
<li><b>Geobacter</b>: <i>Geobacter metallireducens</i> GS-15 (1987) mengoksidasi senyawa organik menjadi CO₂ dengan oksida besi sebagai akseptor elektron; berguna memanen listrik dari limbah organik. "Geobatteries" bisa menyalakan kalkulator.</li>
<li><b>Gastrobot</b> (Univ. South Florida, 2000): robot "berperut", <i>E. coli</i> mengurai karbohidrat makanan → e⁻ → MFC mengisi baterai Ni-Cd untuk motor & kontrol.</li></ul>
<h3>5.6 Biodiesel</h3>
<ul><li>Bahan bakar alternatif mesin diesel dari minyak nabati, lemak hewan, atau mikrob; emisi lebih rendah, titik nyala tinggi (&gt;300 °F) sehingga aman; biodegradable, hampir nontoksik.</li>
<li>Reaksi: <b>trigliserida (minyak) + 3 alkohol (metanol) → 3 FAME (fatty acid methyl ester = biodiesel) + gliserol</b>. Disebut transesterifikasi/esterifikasi; substrat = <b>lipid + alkohol</b> (soal UAS 80). Bisa dengan katalis kimia atau <b>enzim lipase</b> (soal UAS 59: secara ilmiah benar).</li>
<li>Biodiesel Indonesia dibuat dari minyak <b>kelapa sawit</b> (B30/B35), bukan fermentasi singkong oleh khamir (soal UAS 65: salah).</li>
<li>Mikrob oleaginus (minyak, % berat kering): mikroalga <i>Botryococcus braunii</i> 25–75, <i>Cylindrotheca</i> 16–37, <i>Nitzschia</i> 45–47, <i>Schizochytrium</i> 50–77; bakteri <i>Arthrobacter</i> &gt;40, <i>Acinetobacter calcoaceticus</i> 27–38, <i>Rhodococcus opacus</i> 24–25, <i>Bacillus alcalophilus</i> 18–24; khamir <i>Candida curvata</i> 58, <i>Cryptococcus albidus</i> 65, <i>Lipomyces starkeyi</i> 64, <i>Rhodotorula glutinis</i> 72; fungi <i>Aspergillus oryzae</i> 57, <i>Mortierella isabellina</i> 86, <i>Humicola lanuginosa</i> 75, <i>Mortierella vinacea</i> 66. Kesimpulan slide: <b>khamir & fungi sangat potensial</b>.</li>
<li>Proses contoh: skrining mikrob oleaginus → kultivasi untuk akumulasi lipid maksimum → biomassa kering → ekstraksi lipid → transesterifikasi.</li></ul>
<div class="app"><b>Rekayasa lingkungan & sipil:</b> digester anaerob di IPAL kota dan peternakan menghasilkan biogas untuk listrik pabrik; desain memperhatikan waktu tinggal (HRT), suhu mesofilik 30–38 °C, pH 6,8–7,4, rasio C/N 20–30, dan H₂S (korosif bagi beton & logam, perlu scrubber). MFC dikembangkan sebagai IPAL yang sekaligus menghasilkan listrik. TPA modern menangkap gas metana (landfill gas). Kolam anaerob untuk limbah sawit (POME) dapat ditutup untuk biogas.</div>
<h4>Contoh hitungan biogas (pengayaan)</h4>
<div class="ex">Digester menghasilkan 500 m³ biogas/hari, kadar CH₄ 60%. CH₄ = 500 × 0,60 = <b>300 m³/hari</b>. Nilai kalor CH₄ ≈ 35,8 MJ/m³ → 300 × 35,8 = <b>10.740 MJ/hari</b> ≈ 2.983 kWh panas; jika efisiensi genset 35% → ≈ 1.044 kWh listrik/hari.</div>
<div data-gen="biogas"></div>
<div data-fc="fc-energi"></div>
<h3>Latihan topik 5</h3><div data-quiz="uas-energi"></div>
<label class="done-chk"><input type="checkbox" data-k="uas5"> Saya sudah paham topik ini</label>
</section>

<!-- ===================== 6. LINGKUNGAN ===================== -->
<section class="sec card" id="uas-lingkungan" data-t="6. Mikrobiologi lingkungan">
<h2><span class="n">6</span>Mikrobiologi lingkungan (paling dekat dengan jurusanmu)</h2>
<div class="baby">Bumi punya "petugas daur ulang" gratis: mikrob. Mereka memutar karbon, nitrogen, fosfor, belerang supaya bisa dipakai lagi. Mereka juga bisa memakan polutan, menambang logam dari batu, dan membersihkan air limbah.</div>
<h3>6.1 Definisi & peran</h3>
<ul><li>Studi mikroorganisme di lingkungan: komposisi, interaksi & fisiologi komunitas; interaksi dengan komponen abiotik & biotik → <b>siklus biogeokimia</b>. Lingkungan: air, udara, sedimen/tanah, lingkungan buatan (bioreaktor). Cabang: mikrobiologi udara, tanah, air.</li>
<li>Peran mikrob: produsen, konsumen, <b>dekomposer</b>; menguraikan polutan & limbah toksik, efisiensi pemanfaatan sumber daya, mentransformasi senyawa agar dapat dipakai organisme lain.</li></ul>
<h3>6.2 Siklus biogeokimia</h3>
<div class="tw"><table class="stack"><thead><tr><th>Siklus gas</th><th>Siklus sedimen</th></tr></thead><tbody><tr><td>transformasi gas antar reservoir (hidrosfer, biosfer, atmosfer): <b>nitrogen, oksigen, karbon, air</b></td><td>pelindian mineral & garam dari kerak bumi yang mengendap sebagai sedimen/batuan sebelum siklus berulang: <b>fosfor, sulfur, besi, kalsium</b> (soal UAS 47: semua)</td></tr></tbody></table></div>
<h4>Siklus karbon</h4>
<figure><svg viewBox="0 0 640 300" role="img" aria-label="Siklus karbon aerob dan anaerob">
<rect x="0" y="0" width="640" height="150" fill="#eaf6ff"/><rect x="0" y="150" width="640" height="150" fill="#f3ecdf"/>
<text x="10" y="20" font-size="13" fill="#0f2a8a">AEROB</text><text x="10" y="290" font-size="13" fill="#7a4500">ANAEROB</text>
<g font-size="14" font-weight="700" text-anchor="middle"><circle cx="160" cy="75" r="34" fill="#2b59ff"/><text x="160" y="80" fill="#fff">CO₂</text>
<circle cx="480" cy="75" r="34" fill="#0aa38a"/><text x="480" y="72" fill="#fff">C</text><text x="480" y="88" fill="#fff" font-size="11">organik</text>
<circle cx="160" cy="225" r="34" fill="#7b3fe4"/><text x="160" y="230" fill="#fff">CH₄</text>
<circle cx="480" cy="225" r="34" fill="#0aa38a"/><text x="480" y="222" fill="#fff">C</text><text x="480" y="238" fill="#fff" font-size="11">organik</text></g>
<g stroke-width="3" fill="none"><path d="M196 62Q320 20 444 62" stroke="#0aa38a" marker-end="url(#ar)"/><path d="M444 92Q320 130 196 92" stroke="#e0287a" marker-end="url(#ar)"/>
<path d="M444 225H198" stroke="#e0287a" marker-end="url(#ar)"/><path d="M160 190V112" stroke="#f06a12" marker-end="url(#ar)"/><path d="M480 112V190" stroke="#888" stroke-dasharray="5 5" marker-end="url(#ar)"/></g>
<g font-size="12" class="svgt" text-anchor="middle"><text x="320" y="28">fiksasi CO₂ (sianobakteri, alga, tanaman, kemoautotrof)</text><text x="320" y="135">respirasi (hewan, tanaman, mikrob)</text>
<text x="320" y="215">fermentasi + metanogen (arkea)</text><text x="95" y="155">metanotrof</text><text x="95" y="170">(oksidasi CH₄)</text><text x="555" y="155">fiksasi CO₂ anaerob</text><text x="555" y="170">(bakteri fototrof)</text></g>
</svg><figcaption>Sumber utama semua karbon = CO₂: bahan baku fotosintesis dan produk buangan respirasi & pembakaran. Siklus karbon terkait erat dengan aliran energi.</figcaption></figure>
<h4>Siklus nitrogen</h4>
<figure><svg viewBox="0 0 660 330" role="img" aria-label="Siklus nitrogen">
<rect x="0" y="0" width="660" height="165" fill="#eaf6ff"/><rect x="0" y="165" width="660" height="165" fill="#f3ecdf"/>
<text x="10" y="20" font-size="13" fill="#0f2a8a">AEROB</text><text x="10" y="320" font-size="13" fill="#7a4500">ANAEROB</text>
<g font-weight="700" font-size="14" text-anchor="middle">
<rect x="270" y="135" width="120" height="44" rx="22" fill="#e0287a"/><text x="330" y="163" fill="#fff">NH₃ / NH₄⁺</text>
<rect x="500" y="50" width="100" height="40" rx="20" fill="#2b59ff"/><text x="550" y="76" fill="#fff">NO₂⁻</text>
<rect x="500" y="135" width="100" height="40" rx="20" fill="#2b59ff"/><text x="550" y="161" fill="#fff">NO₃⁻</text>
<rect x="60" y="40" width="120" height="40" rx="20" fill="#0aa38a"/><text x="120" y="66" fill="#fff">N organik</text>
<rect x="500" y="250" width="100" height="40" rx="20" fill="#7b3fe4"/><text x="550" y="276" fill="#fff">N₂O</text>
<rect x="270" y="260" width="120" height="40" rx="20" fill="#7b3fe4"/><text x="330" y="286" fill="#fff">N₂</text></g>
<g stroke-width="3" fill="none" stroke="#333" class="svgl">
<path d="M390 145Q470 80 498 72" marker-end="url(#ar)"/><path d="M550 90V133" marker-end="url(#ar)"/><path d="M550 175V248" marker-end="url(#ar)"/><path d="M500 275H392" marker-end="url(#ar)"/>
<path d="M300 260V181" marker-end="url(#ar)"/><path d="M180 60Q300 70 320 133" marker-end="url(#ar)"/><path d="M290 140Q200 110 170 82" marker-end="url(#ar)"/><path d="M500 92Q420 200 370 258" marker-end="url(#ar)" stroke-dasharray="6 4"/></g>
<g font-size="12" class="svgt"><text x="420" y="100">nitrifikasi</text><text x="420" y="116" class="svgm">(Nitrosococcus)</text>
<text x="560" y="115">nitrifikasi (Nitrococcus/Nitrobacter)</text>
<text x="560" y="215">denitrifikasi</text><text x="560" y="231" class="svgm">(Pseudomonas)</text>
<text x="180" y="225">fiksasi N₂</text><text x="160" y="241" class="svgm">(Rhizobium aerob,</text><text x="160" y="255" class="svgm">Klebsiella anaerob)</text>
<text x="225" y="100">amonifikasi</text><text x="150" y="125">asimilasi</text>
<text x="400" y="215">anammox</text><text x="400" y="231" class="svgm">(Brocadia)</text></g>
</svg><figcaption>Nitrifikasi & amonifikasi terjadi pada kondisi aerob (soal UAS 53 → 1 dan 3). Denitrifikasi & anammox berlangsung anaerob.</figcaption></figure>
<div class="tw"><table class="stack"><thead><tr><th>Proses</th><th>Reaksi</th><th>Pelaku</th><th>Kondisi</th></tr></thead><tbody>
<tr><td>Fiksasi N₂</td><td>N₂ → NH₃ (enzim nitrogenase)</td><td><i>Rhizobium</i>, <i>Azotobacter</i>, <i>Klebsiella</i>, sianobakteri</td><td>aerob & anaerob</td></tr>
<tr><td>Amonifikasi</td><td>N organik → NH₃</td><td>banyak bakteri & fungi dekomposer</td><td>aerob (juga anaerob)</td></tr>
<tr><td>Nitrifikasi</td><td>NH₃ → NO₂⁻ → NO₃⁻</td><td><i>Nitrosococcus/Nitrosomonas</i>; <i>Nitrococcus/Nitrobacter</i> (kemolitotrof)</td><td><b>aerob</b></td></tr>
<tr><td>Denitrifikasi</td><td>NO₃⁻ → NO₂⁻ → N₂O → N₂</td><td><i>Pseudomonas</i>, <i>Paracoccus</i></td><td><b>anaerob</b></td></tr>
<tr><td>Anammox</td><td>NH₄⁺ + NO₂⁻ → N₂ + 2H₂O</td><td><i>Brocadia</i> (Planctomycetes)</td><td><b>anaerob</b></td></tr>
<tr><td>Asimilasi</td><td>NH₃/NO₃⁻ → N organik</td><td>tanaman, mikrob</td><td>keduanya</td></tr></tbody></table></div>
<div class="mem"><b>"Fiksasi Amoniak Naik, Denitrifikasi Anammox Turun"</b>: proses yang "menaikkan" bilangan oksidasi N (nitrifikasi) butuh O₂; proses yang membuang N ke udara (denitrifikasi, anammox) terjadi tanpa O₂.</div>
<h4>Siklus fosfor & sulfur</h4>
<ul><li><b>Fosfor</b>: siklus sedimen, tanpa fase gas utama; mikrob mengatur ketersediaan P bagi tanaman (pelarutan, mineralisasi).</li>
<li><b>Sulfur</b>: H₂S dioksidasi menjadi S⁰ dan SO₄²⁻ oleh <i>Beggiatoa, Thiothrix, Thiobacillus</i> (aerob) atau bakteri fototrof <i>Chromatium, Chlorobium</i> (anaerob); <b>reduksi sulfat disimilatoris</b> SO₄²⁻ → H₂S oleh <i>Desulfovibrio</i> (anaerob); asimilasi sulfat menjadi R-SH; desulfurilasi R-SH → H₂S.</li></ul>
<div class="app"><b>Penting untuk sipil:</b> bakteri pereduksi sulfat (<i>Desulfovibrio</i>) di saluran air limbah menghasilkan H₂S → dioksidasi <i>Thiobacillus</i> menjadi H₂SO₄ di dinding atas pipa → <b>korosi beton (crown corrosion)</b> dan korosi biologis baja (MIC). Pencegahannya: ventilasi, kecepatan aliran cukup, pelapis epoksi, semen tahan sulfat, dosis nitrat/besi. Proses nitrifikasi-denitrifikasi dan anammox dipakai untuk <b>menyisihkan nitrogen</b> di IPAL agar tidak terjadi eutrofikasi.</div>
<h3>6.3 Mikrobiologi tanah</h3>
<ul><li>Populasi mikrob tanah bergantung pada tipe tanah & tanaman yang ada (eksudat akar berbeda).</li>
<li><b>Bakteri</b> paling melimpah & beragam (di semua lapisan, membentuk biofilm, mudah beradaptasi); <b>fungi</b> kedua (hidup bebas & simbiotik seperti mikoriza); <b>alga</b> & <b>protozoa</b> lebih sedikit. Alga tanah = fotoautotrof sehingga berada di/dekat permukaan. Protozoa motil, memakan mikrob lain terutama bakteri. Ada juga virus.</li>
<li>Kelimpahan filotipe bakteri tanah dominan di seluruh dunia (Delgado-Baquerizo dkk. 2018, Science).</li></ul>
<h3>6.4 Interaksi logam–mikrob</h3>
<div class="tw"><table class="stack"><thead><tr><th>Proses</th><th>Arti</th><th>Contoh slide</th></tr></thead><tbody>
<tr><td><b>Biotransformasi</b></td><td>mikrob mereduksi logam multivalen; reduksi enzimatik langsung memakai logam teroksidasi sebagai akseptor elektron</td><td><i>Geobacter sulfurreducens</i> mereduksi U(VI) larut → U(IV) mengendap (ekstraseluler & periplasma)</td></tr>
<tr><td><b>Bioakumulasi</b></td><td>logam diambil dan ditimbun di dalam sel</td><td><i>Microbacterium flavescens</i> memakai siderofor desferrioxamine (DF) yang mengikat Pu(VI), Fe(III), U(VI)</td></tr>
<tr><td><b>Bioleaching (biomining)</b></td><td>bakteri "pemakan batu" melarutkan logam dari bijih</td><td><i>Acidithiobacillus (Thiobacillus) ferrooxidans</i> untuk tembaga</td></tr>
<tr><td>Biosorpsi</td><td>logam terikat pasif di permukaan sel/biomassa</td><td>biomassa alga/fungi</td></tr></tbody></table></div>
<ul><li><b>Bioleaching</b> dilakukan bakteri <b>kemolitotrof</b>: mendapat energi dari oksidasi senyawa anorganik (Fe²⁺, sulfida) yang dikopel dengan <b>respirasi (reduksi oksigen)</b>. <i>A. ferrooxidans</i> (γ-proteobacteria) = kemolitoautotrof. Soal UAS 7 (gambar U(IV)O₂ → UO₂²⁺, Fe³⁺ ⇄ Fe²⁺ oleh T. ferrooxidans) = <b>bioleaching</b>; soal 17 metabolisme pendukung reaksi X = <b>respirasi</b> (bukan fermentasi).</li>
<li>Efek negatif: <b>Acid mine drainage</b> (air asam tambang), contohnya Rio Tinto, Spanyol, dari bijih pirit alami dan bekas tambang.</li></ul>
<figure><svg viewBox="0 0 620 210" role="img" aria-label="Mekanisme bioleaching uranium dan besi">
<g font-size="14" text-anchor="middle" font-weight="700">
<rect x="20" y="30" width="150" height="50" rx="14" fill="#ffe7c2"/><text x="95" y="61" fill="#7a4500">U(IV)O₂ (tak larut)</text>
<rect x="430" y="30" width="170" height="50" rx="14" fill="#d8f3ea"/><text x="515" y="61" fill="#05523f">(U(VI)O₂)²⁺ larut</text>
<rect x="160" y="140" width="90" height="44" rx="14" fill="#dbe4ff"/><text x="205" y="168" fill="#0f2a8a">Fe³⁺</text>
<rect x="380" y="140" width="90" height="44" rx="14" fill="#ffd6e7"/><text x="425" y="168" fill="#7a0d3d">Fe²⁺</text></g>
<g stroke-width="3" fill="none"><path d="M170 55H428" stroke="#0aa38a" marker-end="url(#ar)"/><path d="M250 152H378" stroke="#2b59ff" marker-end="url(#ar)"/><path d="M380 175H252" stroke="#e0287a" marker-end="url(#ar)"/></g>
<g font-size="13" class="svgt" text-anchor="middle"><text x="300" y="45">Fe³⁺ mengoksidasi uranium (kimia)</text><text x="315" y="138">tereduksi</text><text x="315" y="202">reaksi X: <i>T. ferrooxidans</i> mengoksidasi Fe²⁺ → Fe³⁺ (energi untuk respirasi O₂)</text></g>
</svg><figcaption>Bakteri tidak menyentuh uranium langsung: ia meregenerasi Fe³⁺ sebagai oksidan (mekanisme tidak langsung).</figcaption></figure>
<h3>6.5 Mikrobiologi air</h3>
<ul><li>Air menutupi hampir ¾ permukaan bumi. Banyak mikrob akuatik membentuk <b>biofilm</b> menempel di permukaan untuk mengonsentrasikan nutrien.</li>
<li>Habitat: air tawar & laut. Sistem akuatik terganggu oleh buangan domestik dan industri → perlu pengolahan air limbah.</li>
<li><b>Zona danau</b>: <b>litoral</b> (tepi dangkal, tumbuhan berakar), <b>limnetik</b> (perairan terbuka yang terkena cahaya: sianobakteri, mikroalga, bakteri fotosintetik anoksigenik di lapisan bawahnya; soal UAS 46/82 → 1,2,3), <b>profundal</b> (dalam, gelap), <b>bentik</b> (sedimen dasar: bakteri pereduksi sulfat, metanogen).</li>
<li><b>Laut dalam</b>: bakteri barotoleran & barofilik; black smokers di ventilasi hidrotermal menunjukkan batas atas suhu untuk sel mikrob di bawah 150 °C.</li></ul>
<h3>6.6 Pengolahan air limbah</h3>
<ul><li>Sumber air limbah: limbah manusia & rumah tangga, industri, hewan, limpasan hujan, infiltrasi air tanah.</li>
<li><b>Tujuan</b> (5): mengubah materi menjadi produk akhir aman untuk dibuang tanpa efek negatif; melindungi kesehatan masyarakat; mendaur ulang & memulihkan komponen bernilai; proses pengolahan & pembuangan yang layak; memenuhi peraturan & baku mutu.</li>
<li><b>Metode</b>: (1) <b>bioremediasi</b>: a. aerob (kolam oksidasi/laguna aerasi, bioreaktor aerob, <b>lumpur aktif</b>, trickling filter, biofilter, rotating biological contactor, penyisihan nutrien biologis); b. anaerob (bioreaktor anaerob, laguna anaerob); (2) <b>fitoremediasi</b> (fitodegradasi, fitoakumulasi, fitotransformasi); (3) <b>mikoremediasi</b>.</li>
<li><b>Kolam oksidasi aerob</b>: simbiosis alga–bakteri. Bakteri aerob mengurai organik → melepas N, P, CO₂ → dipakai alga (energi matahari) → alga melepas O₂ → dipakai bakteri.</li>
<li><b>Laguna anaerob</b>: kolam dalam, tidak diaerasi/dipanaskan/diaduk; kedalaman <b>&gt; 2,5 m</b> (makin dalam makin efisien karena O₂ dari permukaan sulit berdifusi); untuk air limbah peternakan.</li>
<li><b>Digestasi anaerob</b>: organik diurai hingga CH₄ tanpa akseptor elektron seperti O₂; butuh populasi mikrob yang sangat berbeda namun saling bergantung. Produk akhir = <b>metana</b> (soal UAS 79).</li></ul>
<figure><svg viewBox="0 0 660 200" role="img" aria-label="Kolam oksidasi simbiosis alga bakteri">
<path d="M10 70Q330 40 650 70V190H10Z" fill="#cfeef7"/><circle cx="600" cy="30" r="22" fill="#f6b917"/>
<g font-size="13" text-anchor="middle"><circle cx="200" cy="130" r="40" fill="#0aa38a"/><text x="200" y="128" fill="#fff">Alga</text><text x="200" y="145" fill="#fff" font-size="11">fotosintesis</text>
<circle cx="460" cy="130" r="40" fill="#e0287a"/><text x="460" y="128" fill="#fff">Bakteri</text><text x="460" y="145" fill="#fff" font-size="11">aerob</text></g>
<g stroke-width="3" fill="none"><path d="M240 112Q330 85 420 112" stroke="#2b59ff" marker-end="url(#ar)"/><path d="M420 150Q330 178 240 150" stroke="#f06a12" marker-end="url(#ar)"/></g>
<g font-size="13" class="svgt" text-anchor="middle"><text x="330" y="88">O₂</text><text x="330" y="186">CO₂, NH₄⁺, PO₄³⁻ (hasil urai organik)</text><text x="560" y="80">limbah organik masuk</text></g>
</svg></figure>
<h3>6.7 Mikrobiologi udara</h3>
<ul><li>Komposisi komunitas mikrob atmosfer belum terdefinisi baik. Di udara mikrob menempel pada partikel atau masuk ke tetes air awan, kabut, presipitasi (hujan, salju, hujan es); lalu jatuh lagi lewat deposisi kering & basah → memengaruhi keragaman ekosistem akuatik/darat dan kesehatan manusia (penyebaran patogen).</li>
<li>Mikrob <b>tidak ditemukan di atmosfer atas</b> (mesosfer) karena suhu ekstrem, ketersediaan oksigen, tidak ada nutrien & kelembapan, tekanan rendah (soal UAS 69: salah). Mikrob sering ditemukan di bagian bawah troposfer; kebanyakan pembentuk spora atau yang mudah tersebar.</li></ul>
<div class="app"><b>Langsung ke praktik keinsinyuran:</b> desain lumpur aktif (rasio F/M, umur lumpur, DO 2 mg/L untuk nitrifikasi), laguna anaerob &gt; 2,5 m, kolam fakultatif, biofilter bau, bioremediasi tanah tercemar minyak, pengelolaan air asam tambang (pasif: wetland & bakteri pereduksi sulfat), bioaerosol di IPAL dan TPA (risiko kesehatan pekerja), serta pemantauan coliform dengan MPN untuk baku mutu air.</div>
<div data-fc="fc-lingkungan"></div>
<h3>Latihan topik 6</h3><div data-quiz="uas-lingkungan"></div>
<label class="done-chk"><input type="checkbox" data-k="uas6"> Saya sudah paham topik ini</label>
</section>

<!-- ===================== 7. BIOLOGI SINTETIK ===================== -->
<section class="sec card" id="uas-sintetik" data-t="7. Biologi sintetik & rekayasa genetika">
<h2><span class="n">7</span>Mikrob & biologi sintetik: genome editing & rekayasa genetika</h2>
<div class="baby">DNA itu buku resep. <b>Rekayasa genetika</b> = menyalin satu resep (gen) dari buku makhluk lain lalu menempelkannya ke buku bakteri/khamir, supaya mereka memasak produk yang kita mau (insulin, kimosin). <b>Genome editing</b> (CRISPR) = mengedit huruf di buku resep itu sendiri, seperti fitur "find & replace". <b>Biologi sintetik</b> = menulis buku resep baru dari nol.</div>
<ul><li><b>Dogma sentral</b>: DNA → (transkripsi) → RNA → (translasi) → protein. Tabel kodon: AUG = metionin/start; UAA, UAG, UGA = stop. RNAi = membungkam ekspresi gen lewat RNA.</li>
<li><b>Biologi sintetik</b>: <i>E. coli</i> dengan hanya <b>57 kodon</b> (kode genetik dipadatkan). <b>J. Craig Venter Institute (JCVI)</b>: mikrob sintetis hidup dengan <b>473 gen</b> (&lt; 500), genom dipangkas ke kebutuhan esensial untuk bertahan & bereproduksi. Tahun 2010 (Nature): genom bakteri disintesis kimia lalu "dinyalakan" dalam sel <b>Mycoplasma</b> (genom <i>M. mycoides</i> ditransplantasi ke <i>M. capricolum</i>). Soal UAS 49 → <b>Mycoplasma</b>.</li>
<li><b>DNA chips/microarray</b> dan <b>sekuensing genom</b>: WGS membaca 100% DNA (3,1 miliar pb); <b>exome sequencing</b> hanya ±1% (bagian penyandi protein, ±31 juta pb), jadi <b>intron tidak terbaca</b> (soal UAS 8: salah). Biaya: Human Genome Project 1991–2003 $2,7 miliar & 12+ tahun; 2017 WGS ±$1.500 &lt;2 hari, exome ±$530 ±3 hari. Biaya per genom turun lebih cepat dari hukum Moore.</li>
<li><b>Population sequencing</b> (DiscovEHR, 50.000+ relawan): membandingkan exome orang dengan & tanpa sifat (mis. kolesterol rendah) → gen terinaktivasi → target obat.</li>
<li><b>BRCA1</b>: gen yang membuat Angelina Jolie melakukan mastektomi ganda; indikator risiko kanker payudara (soal UAS 52).</li>
<li><b>Mitochondrial Replacement Therapy (MRT)</b>: "bayi tiga orang tua": inti sel telur ibu dipindah ke sel telur donor (mitokondria normal) yang intinya dibuang, lalu dibuahi sperma ayah. Mencegah penyakit mitokondria yang fatal (soal UAS 43: benar). Pasangan Shulman kehilangan anak karena penyakit mitokondria; dr. Zhang menangani bayi pertama dari teknik ini di Meksiko.</li></ul>
<h3>Genome editing</h3>
<ul><li>Contoh: monyet hasil genome editing; <b>Arctic apple</b> (2017): apel yang tidak cokelat saat jatuh karena gen penyandi enzim pencokelatan (polifenol oksidase) dimatikan; <b>jamur kancing <i>Agaricus bisporus</i></b> diedit dengan CRISPR agar tidak browning (2016) sehingga lolos dari regulasi GMO (soal UAS 20 → <b>pengeditan genom</b>); bayi CRISPR di Tiongkok (kontroversi etika).</li>
<li><b>Nyamuk</b> (vektor penyakit): <i>Aedes aegypti</i> rekayasa genetik Oxitec membawa <b>gen letal</b> yang mencegah keturunan betina mencapai dewasa → menekan kapasitas reproduksi betina. Soal UAS 18 → 2 dan 4.</li></ul>
<h3>Produk rekayasa genetika/genome editing</h3>
<div class="tw"><table class="stack"><thead><tr><th>Produk</th><th>Cara & mikrob</th></tr></thead><tbody>
<tr><td><b>Kimosin</b> (rennet rekombinan, FPC)</td><td>gen kimosin dari sel lambung anak sapi disisipkan ke plasmid lalu ke <b>khamir/fungi</b>; diproduksi lewat fermentasi. Diizinkan FDA (enzim rekombinan pertama). 1999 ±60% keju keras AS; 2008 ±80–90% keju AS & Inggris memakai FPC, terutama oleh <i>Aspergillus niger</i> atau <i>Kluyveromyces lactis</i> (khamir). Soal UAS 26 → <b>khamir; kimosin</b>. Kimosin = enzim penggumpal susu dari lambung anak sapi (bukan dari khamir normal).</td></tr>
<tr><td><b>Insulin manusia</b></td><td>gen insulin dari sel pankreas → disambung ke plasmid (dipotong enzim restriksi) → DNA rekombinan dimasukkan ke bakteri → bakteri rekombinan berlipat di tangki fermentasi → insulin diekstraksi & dimurnikan</td></tr>
<tr><td><b>Botulin (Botox)</b></td><td>neurotoksin protein sangat kuat dari <i>Clostridium botulinum</i>, menghambat transmisi asetilkolin di neuromuskular. "Madu dan racun": terapi blefarospasme (kedip tak terkendali), strabismus (mata juling), migrain, hiperhidrosis; kosmetik peremajaan wajah. Penjualan Botox kumulatif sampai 2013 ±$15,7 miliar.</td></tr>
<tr><td><b>Serat laba-laba (BioSteel)</b></td><td>serat <b>protein</b> kaya glisin & alanin (β-sheet & α-heliks); lebih tipis dari rambut, lebih ringan dari katun, 3× lebih kuat dari Kevlar, 5× lebih kuat dari kabel baja. Kevlar dibuat dengan tekanan tinggi & bahan kimia beracun. Jubah terbesar dari sutra 1 juta laba-laba Golden Orb (Madagaskar 2009, 82 orang, 4 tahun). Laba-laba kanibal sehingga tidak bisa diternak → produksi rekombinan (soal UAS 64, 68)</td></tr></tbody></table></div>
<h3>Mikrob sebagai "petugas kebersihan bumi"</h3>
<ul><li>Kantong plastik tidak biodegradable. <b><i>Ideonella sakaiensis</i></b> (Kyoto, dari 250 sampel sampah) memakan PET dengan enzim <b>PETase</b> & MHETase → asam tereftalat + etilen glikol (soal UAS 22: pemakan plastik).</li>
<li><b>Bioplastik</b>: tanaman (CO₂ → gula) → bakteri menghasilkan <b>asam laktat</b> → <b>polimerisasi</b> → PLA; bakteri menghasilkan <b>asam suksinat</b> → <b>polimerisasi</b> → PBS (polibutilen suksinat); bakteri langsung menimbun <b>PHA</b> (polihidroksialkanoat, termasuk PHB) di dalam sel → cukup <b>dimurnikan</b>. Lalu manufaktur, dipakai, dikomposkan mikrob → CO₂ kembali.</li>
<li>Pendekatan 4R: Reduce, Reuse, Recycle, <b>Return to Earth</b>; aditif oxo-biodegradable dan bioplastik berbasis singkong (contoh produk Indonesia).</li></ul>
<div class="flag"><b>Soal UAS 78 (bioplastik yang perlu polimerisasi):</b> menurut diagram slide, yang perlu <b>polimerisasi</b> adalah asam <b>suksinat</b> (→PBS) dan asam <b>laktat</b> (→PLA). PHB/PHA sudah berupa polimer di dalam sel bakteri sehingga hanya perlu pemurnian. Jawaban paling sesuai slide: <b>1 dan 3</b>. Kunci teman menulis 1, 2, 3.</div>
<div class="app">Bioplastik dan <i>Ideonella</i> relevan untuk pengelolaan sampah plastik di TPA; enzim PETase dikembangkan untuk daur ulang biologis. Organisme rekayasa juga dipakai sebagai <b>biosensor</b> logam berat & arsen di air, dan bakteri rekayasa untuk bioremediasi.</div>
<div data-fc="fc-sintetik"></div>
<h3>Latihan topik 7</h3><div data-quiz="uas-sintetik"></div>
<label class="done-chk"><input type="checkbox" data-k="uas7"> Saya sudah paham topik ini</label>
</section>
`});

/* ---------- FLASHCARD UAS ---------- */
Object.assign(window.FC = window.FC || {}, {
'fc-infeksi': [['Patogen oportunis', 'Menyebabkan penyakit hanya saat sistem tubuh inang terganggu'], ['Host-mediated pathogenesis', 'Kerusakan jaringan akibat respons imun inang sendiri (leukosit, antibodi, sitokin)'], ['Direct ELISA', 'Antibodi di sumur → menangkap antigen; warna ∝ antigen'], ['Indirect ELISA', 'Antigen di sumur → menangkap antibodi pasien; warna ∝ antibodi'], ['Competitive ELISA', 'Warna berbanding TERBALIK dengan antigen pasien'], ['RT-PCR', 'Sampel RNA → cDNA → amplifikasi (HIV, virus RNA, SARS-CoV-2)'], ['Ct qPCR', 'Siklus melewati ambang; makin kecil Ct makin banyak target'], ['MALDI-TOF', 'Sidik jari protein ribosom; proteomik, bukan imunologi/asam nukleat'], ['Uji Widal', 'Uji serologi (imunologi) untuk demam tifoid'], ['Medium chromogenic', 'Substrat enzim kromogenik + agen selektif; diagnostik konvensional']],
'fc-kontrol': [['Bakteriostatik vs bakterisidal', 'Menghambat vs membunuh'], ['Autoklaf', '121 °C, 1,1 kg/cm², 10–15 menit'], ['Pasteurisasi', '71 °C 15 detik atau 63–66 °C 30 menit'], ['Filter virus', 'Pori 28–200 nm'], ['UV', '220–300 nm, merusak DNA'], ['Kelemahan klorinasi', 'Membentuk trihalometana (THM), karsinogen'], ['MIC', 'Konsentrasi terendah yang menghambat; makin kecil makin efektif'], ['Penisilin', 'Hambat sintesis (ikatan silang) peptidoglikan'], ['Polimiksin', 'Merusak fungsi membran'], ['Antifungi poliena', 'Amfoterisin B, nistatin → ergosterol'], ['Prebiotik', 'Nutrisi untuk bakteri baik usus'], ['Efek metabolik probiotik', 'Vitamin, toleransi laktosa, risiko kanker kolon turun, kolesterol turun']],
'fc-mikrobiom': [['Holobiom', 'Genom inang + genom mikrobiota simbionnya'], ['Rasio mikrob : sel manusia', '± 10 : 1'], ['Bagian usus terpadat', 'Usus besar (kolon) 10¹⁰–10¹² CFU/ml'], ['4 filum terbanyak', 'Actinobacteria, Bacteroidetes, Firmicutes, Proteobacteria'], ['SCFA', 'Asetat, propionat, butirat: imun, cerna, neuroendokrin'], ['Butirat', 'Energi kolonosit, menjaga mukus usus'], ['Disbiosis', 'Mikrobiota terganggu, misalnya karena antibiotik'], ['Fecal transplantation', 'Terapi C. difficile kambuhan; risiko menularkan patogen'], ['Kolonisasi awal tanaman', 'Dari biji (keragaman rendah), lalu rizosfer (tinggi)'], ['Metatranskriptomik', 'Lintasan metabolisme yang aktif'], ['Biofilm rumen sapi', 'Bakteri selulolitik'], ['Penambat N₂ hidup bebas', 'Azotobacter vinelandii (aerob), Heliobacterium (anaerob)']],
'fc-industri': [['Natto', 'Bacillus subtilis natto'], ['Tempe', 'Rhizopus spp.'], ['Oncom', 'Neurospora sp.'], ['Roti mengembang', 'CO₂ dari Saccharomyces cerevisiae'], ['Tahu', 'Bukan fermentasi'], ['MSG', 'Fermentasi glutamat (Corynebacterium/Brevibacterium)'], ['Enzim deterjen utama', 'Protease'], ['Metabolit primer industri', 'Asam organik, asam amino, etanol'], ['Mode fermentasi', 'Batch, fed-batch, continuous'], ['Upstream vs downstream', 'Persiapan & fermentasi vs pemisahan & pemurnian']],
'fc-energi': [['Generasi 1', 'Tebu, jagung, singkong, sawit (pangan)'], ['Generasi 2', 'Lignoselulosa, limbah, jarak'], ['Generasi 3', 'Alga'], ['CBP', 'Enzim + sakarifikasi + fermentasi dalam 1 fermentor'], ['Kelemahan S. cerevisiae', 'Tak bisa xilosa/arabinosa, tak tahan suhu tinggi'], ['Zymomonas mobilis', 'Bakteri etanol: yield 92–94%, cepat, hanya glukosa'], ['Clostridium thermocellum', 'Termofilik, selulolitik, cocok SSCF/CBP'], ['Syngas fermentation', 'CO/CO₂/H₂ → etanol oleh asetogen (C. ljungdahlii), jalur Wood-Ljungdahl'], ['Biogas', '55–65% CH₄, 35–45% CO₂, 0,5–1% H₂S'], ['Substrat metanogen', 'H₂ + CO₂ dan asetat'], ['MFC anoda', 'Bakteri melepas e⁻; anaerob; CO₂ keluar'], ['MFC katoda', 'O₂ + H⁺ + e⁻ → H₂O'], ['Biodiesel', 'Lipid + alkohol → FAME + gliserol (kimia atau lipase)']],
'fc-lingkungan': [['Siklus sedimen', 'P, S, Fe, Ca'], ['Siklus gas', 'N, O, C, air'], ['Nitrifikasi', 'NH₃→NO₂⁻→NO₃⁻, aerob, Nitrosococcus/Nitrococcus'], ['Denitrifikasi', 'NO₃⁻→N₂, anaerob, Pseudomonas'], ['Anammox', 'NH₄⁺ + NO₂⁻ → N₂, anaerob, Brocadia'], ['Pereduksi sulfat', 'Desulfovibrio (anaerob)'], ['Bioleaching', 'A. ferrooxidans, kemolitotrof, respirasi O₂, tembaga'], ['Biotransformasi U', 'Geobacter sulfurreducens: U(VI) → U(IV)'], ['Bioakumulasi', 'Microbacterium flavescens + siderofor'], ['Laguna anaerob', 'Kedalaman > 2,5 m, tanpa aerasi, limbah ternak'], ['Kolam oksidasi', 'Simbiosis alga–bakteri'], ['Mikrob di mesosfer?', 'Tidak ada: suhu ekstrem, tanpa nutrien, tekanan rendah']],
'fc-sintetik': [['JCVI', 'Mikrob sintetis 473 gen'], ['Genom sintetis pertama', 'Mycoplasma (2010)'], ['Exome sequencing', '±1% genom (ekson), intron tidak terbaca'], ['BRCA1', 'Gen indikator kanker payudara'], ['MRT', 'Terapi pengganti mitokondria, bayi 3 orang tua'], ['Agaricus anti-browning', 'Genome editing (CRISPR)'], ['Kimosin rekombinan', 'Khamir/fungi (A. niger, K. lactis)'], ['Botulin', 'Neurotoksin C. botulinum; Botox'], ['Serat laba-laba', 'Protein, 3× Kevlar, 5× baja'], ['Ideonella sakaiensis', 'Bakteri pemakan PET'], ['PLA / PBS / PHA', 'Laktat (polimerisasi) / suksinat (polimerisasi) / PHA langsung (pemurnian)']]
});

/* ---------- KUIS UAS PER TOPIK (soal baru, gaya UAS) ---------- */
Object.assign(window.QZ = window.QZ || {}, {
'uas-infeksi': [
{q: 'Seorang pasien imunokompromais terinfeksi <i>Pseudomonas aeruginosa</i> yang biasanya tidak berbahaya bagi orang sehat. Bakteri ini tergolong…', o: ['True pathogen', 'Patogen oportunis', 'Primary pathogen', 'Mikrobiota komensal murni', 'Virulence pathogen'], a: 1, e: 'Patogen oportunis menyerang saat pertahanan inang turun.'},
{q: 'Grafik intensitas warna terhadap konsentrasi antigen dalam serum pasien turun secara linear. Teknik yang digunakan adalah…', o: ['Direct ELISA', 'Indirect ELISA', 'Competitive ELISA', 'Sandwich ELISA', 'Western blot'], a: 2, e: 'Hanya competitive ELISA yang berbanding terbalik.'},
{q: 'Sampel A memiliki Ct 18, sampel B Ct 31 pada qRT-PCR SARS-CoV-2. Pernyataan yang benar…', o: ['A memiliki virus lebih sedikit', 'B memiliki virus lebih banyak', 'A memiliki virus lebih banyak', 'Keduanya sama karena sama-sama positif', 'Ct tidak berhubungan dengan jumlah virus'], a: 2, e: 'Ct kecil = template banyak sehingga cepat mencapai ambang.'},
{q: 'Teknik diagnostik berikut yang berbasis proteomik adalah…', o: ['PCR multiplex', 'Microarray DNA', 'MALDI-TOF MS', 'Uji Widal', 'Hibridisasi dipstick'], a: 2, e: 'MALDI-TOF membaca sidik jari protein ribosom.'},
{q: 'Deteksi <i>Clostridium difficile</i> dengan PCR memakai gen marka…', o: ['16S dan 18S', 'cdtA/B dan tcdA/B', 'mecA dan vanA', 'stx1 dan stx2', 'BRCA1'], a: 1, e: 'cdtA/B (adherensi), tcdA/B (sitotoksin) sesuai slide.'},
{q: 'Penularan kolera melalui air minum tercemar tergolong transmisi…', o: ['Kontak langsung', 'Droplet', 'Vehikel (waterborne)', 'Vektor biologis', 'Vektor mekanis'], a: 2},
{q: 'Malaria dan DBD ditularkan melalui…', o: ['Vektor mekanis', 'Vektor biologis', 'Fomit', 'Droplet', 'Airborne'], a: 1, e: 'Patogen berkembang di dalam tubuh nyamuk.'},
{q: 'Syarat pengambilan spesimen klinis berikut benar, KECUALI…', o: ['Dari lokasi infeksi', 'Secara aseptik', 'Disimpan berhari-hari sebelum diproses agar mikrob beradaptasi', 'Jumlah inokulum cukup', 'Transport menjaga viabilitas'], a: 2, e: 'Sampel harus diproses secepat mungkin.'},
{q: 'Pada rapid test, hasil IgM negatif dan IgG positif paling mungkin berarti…', o: ['Infeksi sangat baru', 'Infeksi sebelumnya', 'Tidak pernah terinfeksi', 'Tes tidak valid', 'Infeksi bakteri'], a: 1},
{q: 'Mengapa metode kultur tetap direkomendasikan walau PCR lebih cepat?', o: ['Kultur lebih murah dari semua metode', 'Kultur mengonfirmasi sel hidup & diterima luas', 'PCR tidak spesifik', 'PCR tidak bisa mendeteksi bakteri', 'Kultur selalu lebih cepat'], a: 1, e: 'Slide: kombinasi molekuler cepat + kultur untuk konfirmasi.'},
{q: 'Pada medium chromID CARBA, <i>K. pneumoniae</i> tampak hijau-biru karena aktivitas…', o: ['β-glukuronidase', 'β-galaktosidase', 'β-glukosidase', 'Katalase', 'Urease'], a: 2},
{q: 'Penyakit infeksi berikut yang merupakan penyebab utama kematian pada penderita HIV adalah…', o: ['Diare', 'Tuberkulosis', 'Influenza', 'Hepatitis', 'Kolera'], a: 1, e: '±35% kematian terkait HIV akibat TB.'}],
'uas-kontrol': [
{q: 'Bahan berikut yang tergolong desinfektan…', o: ['Hand sanitizer', 'Alkohol pembersih luka', 'Povidon iodin untuk luka', 'Karbol pembersih lantai', 'Sabun mandi'], a: 3},
{q: 'Untuk memisahkan virus dari larutan obat tidak tahan panas digunakan…', o: ['Autoklaf', 'Pasteurisasi', 'Filtrasi pori 28–200 nm', 'Oven 160 °C', 'Radiasi microwave'], a: 2},
{q: 'Kelemahan utama klorinasi air minum…', o: ['Tidak ada residu', 'Membentuk THM karsinogenik', 'Sangat mahal', 'Gas tidak stabil', 'Tidak membunuh bakteri'], a: 1, e: 'Gas tidak stabil = kelemahan ozon.'},
{q: 'MIC tiga antibiotik terhadap E. coli: A 8 µg/ml, B 2 µg/ml, C 0,5 µg/ml. Yang paling efektif…', o: ['A', 'B', 'C', 'Sama efektif', 'Tidak bisa ditentukan'], a: 2},
{q: 'Antibiotik yang menghambat sintesis protein pada ribosom 70S…', o: ['Penisilin', 'Vankomisin', 'Tetrasiklin', 'Polimiksin B', 'Basitrasin'], a: 2},
{q: 'Resistensi Mycobacterium terhadap rifampisin terjadi karena…', o: ['Modifikasi DNA girase', 'Modifikasi RNA polimerase', 'β-laktamase', 'Dinding sel berubah', 'Pompa efluks'], a: 1},
{q: 'Antifungi golongan poliena (amfoterisin B, nistatin) bekerja pada…', o: ['Kitin', 'Ergosterol membran', 'Peptidoglikan', 'Ribosom 70S', 'β-glukan sintase'], a: 1},
{q: 'Antiviral asiklovir bekerja dengan…', o: ['Menghambat neuraminidase', 'Menghambat DNA polimerase virus', 'Merusak kapsid', 'Menghambat ribosom', 'Menghambat ergosterol'], a: 1},
{q: 'Ilmuwan yang pertama mengonseptualisasikan probiotik…', o: ['Minoru Shirota', 'Elie Metchnikoff', 'Louis Pasteur', 'Fuller', 'Robert Koch'], a: 1},
{q: 'Manfaat probiotik yang termasuk efek imunomodulasi…', o: ['Toleransi laktosa', 'Suplai folat', 'Meredakan alergi makanan pada bayi', 'Dekonjugasi garam empedu', 'Menekan IBS'], a: 2},
{q: 'Ciri probiotik efektif, KECUALI…', o: ['Tahan asam lambung & empedu', 'Mampu menempel ke epitel usus', 'Bersifat patogen ringan agar imun terstimulasi', 'Stabil selama penyimpanan', 'Memakai nutrien diet normal'], a: 2},
{q: 'Gen resistensi pada plasmid dapat berpindah ke bakteri lain melalui…', o: ['Konjugasi saja', 'Transduksi saja', 'Konjugasi, transduksi, transformasi', 'Mutasi titik', 'Sporulasi'], a: 2}],
'uas-mikrobiom': [
{q: 'Total genom inang ditambah genom mikrobiota simbionnya disebut…', o: ['Mikrobiota', 'Metagenom', 'Holobiom', 'Viriom', 'Pangenom'], a: 2},
{q: 'Bagian saluran cerna dengan kepadatan mikrob tertinggi…', o: ['Lambung', 'Duodenum', 'Jejunum', 'Ileum', 'Kolon'], a: 4},
{q: 'Senyawa hasil fermentasi serat oleh mikrobiota yang menjadi energi utama kolonosit…', o: ['Asetat', 'Propionat', 'Butirat', 'Laktat', 'Etanol'], a: 2},
{q: 'Untuk mengetahui jalur metabolisme yang sedang aktif pada mikrobiota usus dipakai…', o: ['Sekuensing 16S', 'Metagenomik shotgun', 'Metatranskriptomik', 'Kultur', 'FISH'], a: 2},
{q: 'Terapi untuk infeksi <i>C. difficile</i> kambuhan setelah antibiotik dosis tinggi…', o: ['Vaksinasi', 'Fecal microbiota transplantation', 'Antibiotik spektrum luas lagi', 'Puasa', 'Fage T4'], a: 1},
{q: 'Mikrobiota biji tanaman dibanding rizosfer…', o: ['Lebih beragam', 'Keragamannya terbatas', 'Sama', 'Tidak ada mikrob di biji', 'Hanya fungi'], a: 1},
{q: 'Faktor ABIOTIK yang memengaruhi mikrobiom tanaman menurut slide…', o: ['Spesies tanaman', 'Tahap perkembangan', 'Kesehatan tanaman', 'Domestikasi', 'Interaksi mikrob'], a: 3},
{q: 'Bakteri penambat nitrogen yang hidup bebas & aerob…', o: ['Rhizobium', 'Azotobacter vinelandii', 'Heliobacterium', 'Anabaena', 'Bradyrhizobium'], a: 1},
{q: 'PGPR melindungi tanaman dari fungi patogen dengan menghasilkan enzim…', o: ['Amilase', 'Kitinase', 'Urease', 'Lipase', 'Nitrogenase'], a: 1},
{q: 'Molekul dari mikrobiota usus yang dapat memengaruhi otak secara langsung…', o: ['Neurotransmiter (serotonin, GABA)', 'Interleukin', 'Antibodi', 'Insulin', 'Kolagen'], a: 0},
{q: 'Disbiosis dapat dipicu oleh hal berikut, KECUALI…', o: ['Antibiotik', 'Diet rendah serat', 'Stres', 'Konsumsi prebiotik seimbang', 'Infeksi'], a: 3},
{q: 'Pada rumen sapi, biofilm pada serat pakan dibentuk oleh bakteri…', o: ['Metanotrof', 'Selulolitik', 'Metilotrof', 'Nitrifikasi', 'Pereduksi sulfat'], a: 1}],
'uas-industri': [
{q: 'Natto difermentasi oleh…', o: ['Rhizopus oligosporus', 'Aspergillus oryzae', 'Bacillus subtilis var. natto', 'Aspergillus niger', 'Neurospora sitophila'], a: 2},
{q: 'Fungi pada oncom merah…', o: ['Rhizopus', 'Neurospora', 'Penicillium', 'Aspergillus flavus', 'Saccharomyces'], a: 1},
{q: 'Produk berikut BUKAN pangan fermentasi…', o: ['Kecap', 'Tempe', 'Miso', 'Tahu', 'Natto'], a: 3},
{q: 'Syarat mikrob industri yang baik, KECUALI…', o: ['Tumbuh pada sumber C murah', 'Membutuhkan banyak vitamin tambahan', 'Mudah dipanen', 'Produk samping sedikit', 'Stabil & aman'], a: 1},
{q: 'Metabolit sekunder yang diproduksi industri…', o: ['Etanol', 'Asam sitrat', 'Glutamat', 'Penisilin', 'Asam laktat'], a: 3},
{q: 'Mode fermentasi di mana nutrien ditambahkan bertahap tanpa mengeluarkan kultur…', o: ['Batch', 'Fed-batch', 'Continuous', 'Solid state', 'Chemostat'], a: 1},
{q: 'Enzim utama pada deterjen bio untuk noda darah/telur…', o: ['Amilase', 'Protease', 'Invertase', 'Pektinase', 'Laktase'], a: 1},
{q: 'Gas yang membuat adonan roti mengembang…', o: ['O₂', 'CH₄', 'CO₂', 'H₂', 'N₂'], a: 2},
{q: 'Pemisahan & pemurnian produk setelah fermentasi disebut…', o: ['Upstream', 'Downstream', 'Inokulasi', 'Scale-up', 'Sterilisasi'], a: 1},
{q: 'Bakteri patogen di sayuran fermentasi tidak tumbuh terutama karena…', o: ['Suhu tinggi', 'pH rendah dari asam laktat', 'Kadar O₂ tinggi', 'Cahaya', 'Tekanan'], a: 1}],
'uas-energi': [
{q: 'Substrat etanol generasi pertama…', o: ['Jerami padi', 'Limbah kertas', 'Tebu', 'Mikroalga', 'Tongkol jagung'], a: 2},
{q: 'Substrat biodiesel generasi ketiga…', o: ['Sawit', 'Jarak', 'Alga', 'Jagung', 'Lignoselulosa'], a: 2},
{q: 'Komponen lignoselulosa yang tidak difermentasi menjadi etanol, tetapi dapat menjadi sumber bioelektrisitas…', o: ['Selulosa', 'Hemiselulosa', 'Lignin', 'Xilan', 'Manan'], a: 2},
{q: 'Enzim pemutus ikatan cabang α(1-6) pada amilopektin…', o: ['α-amilase', 'β-amilase', 'Dekstrinase', 'Maltase', 'Selulase'], a: 2},
{q: 'Mikrob yang dapat memfermentasi xilosa…', o: ['S. cerevisiae liar', 'Zymomonas mobilis liar', 'Pichia stipitis', 'Lactobacillus casei', 'Aspergillus oryzae'], a: 2},
{q: 'Keunggulan Zymomonas mobilis dibanding khamir…', o: ['Rentang substrat sangat luas', 'Yield etanol mendekati teoretis & lebih cepat', 'Butuh oksigen', 'Tahan 70 °C', 'Bisa fermentasi lignin'], a: 1},
{q: 'Kelemahan bakteri termofilik (C. thermocellum) untuk etanol…', o: ['Tidak tahan panas', 'Toleransi etanol rendah', 'Tidak selulolitik', 'Tidak bisa direkayasa', 'Hanya memakai glukosa'], a: 1},
{q: 'Reaksi 2 CO₂ + 6 H₂ → C₂H₅OH + 3 H₂O terjadi pada…', o: ['Fermentasi langsung', 'Fermentasi syngas', 'Biogas', 'MFC', 'Transesterifikasi'], a: 1},
{q: 'Kadar metana dalam biogas…', o: ['5–15%', '20–30%', '55–65%', '85–95%', '100%'], a: 2},
{q: 'Bakteri yang MENGONSUMSI metana dan tidak berperan dalam produksi biogas…', o: ['Metanogen', 'Asetogen', 'Fermentatif', 'Metanotrof', 'Hidrolitik'], a: 3},
{q: 'Pada MFC, kompartemen yang berisi biofilm bakteri dan miskin oksigen…', o: ['Katoda', 'Anoda', 'Membran', 'Kabel', 'Resistor'], a: 1},
{q: 'Mediator elektron alami yang dihasilkan Pseudomonas pada MFC…', o: ['Piosianin', 'Sitokrom c', 'NADH', 'Riboflavin sintetis', 'Ferrosianida'], a: 0},
{q: 'Produk samping transesterifikasi biodiesel…', o: ['Metanol', 'Gliserol', 'Asam lemak bebas', 'CO₂', 'Etanol'], a: 1},
{q: 'Khamir dengan kandungan minyak 72% berat kering menurut tabel slide…', o: ['Candida curvata', 'Cryptococcus albidus', 'Rhodotorula glutinis', 'Lipomyces starkeyi', 'Mortierella isabellina'], a: 2}],
'uas-lingkungan': [
{q: 'Siklus berikut tergolong siklus gas…', o: ['Fosfor', 'Sulfur', 'Nitrogen', 'Besi', 'Kalsium'], a: 2},
{q: 'Bakteri anammox…', o: ['Nitrosococcus', 'Brocadia', 'Pseudomonas', 'Rhizobium', 'Klebsiella'], a: 1},
{q: 'Bakteri yang menghasilkan H₂S penyebab korosi pipa beton…', o: ['Thiobacillus', 'Desulfovibrio', 'Beggiatoa', 'Chromatium', 'Nitrobacter'], a: 1, e: 'Desulfovibrio mereduksi sulfat menjadi H₂S; Thiobacillus kemudian mengoksidasinya menjadi asam sulfat.'},
{q: 'Bioleaching tembaga dilakukan bakteri…', o: ['Kemoorganotrof', 'Kemolitotrof', 'Fotoautotrof', 'Metanogen', 'Fermentatif'], a: 1},
{q: 'Geobacter sulfurreducens mengubah U(VI) menjadi U(IV). Proses ini disebut…', o: ['Bioakumulasi', 'Biotransformasi (reduksi enzimatik)', 'Bioleaching', 'Biosorpsi', 'Biomineralisasi kalsit'], a: 1},
{q: 'Kedalaman laguna anaerob menurut slide…', o: ['< 0,5 m', '1 m', '> 2,5 m', 'tepat 1,5 m', 'tidak berpengaruh'], a: 2},
{q: 'Pada kolam oksidasi aerob, oksigen untuk bakteri berasal dari…', o: ['Aerator mekanis wajib', 'Fotosintesis alga', 'Metanogen', 'Denitrifikasi', 'Hujan'], a: 1},
{q: 'Mikrob tidak ditemukan di atmosfer atas karena…', o: ['Terlalu banyak nutrien', 'Suhu ekstrem, tanpa nutrien & lembap, tekanan rendah', 'Kadar O₂ terlalu tinggi', 'Terlalu gelap', 'Banyak virus'], a: 1},
{q: 'Zona danau yang berupa perairan terbuka dan terkena cahaya…', o: ['Litoral', 'Limnetik', 'Profundal', 'Bentik', 'Hiporheik'], a: 1},
{q: 'Mikroorganisme paling melimpah dan beragam di tanah…', o: ['Fungi', 'Alga', 'Protozoa', 'Bakteri', 'Virus'], a: 3},
{q: 'Fitoremediasi air limbah meliputi, KECUALI…', o: ['Fitodegradasi', 'Fitoakumulasi', 'Fitotransformasi', 'Bioleaching', 'Semua termasuk'], a: 3},
{q: 'Batas atas suhu sel mikrob menurut pengamatan black smokers…', o: ['< 50 °C', '< 80 °C', '< 150 °C', '< 300 °C', 'tidak terbatas'], a: 2}],
'uas-sintetik': [
{q: 'Mikrob sintetis JCVI hidup dengan jumlah gen…', o: ['57', '473', '1.000', '4.288', '20.000'], a: 1},
{q: '57 pada biologi sintetik merujuk pada…', o: ['Jumlah gen Mycoplasma', '<i>E. coli</i> dengan 57 kodon', '57 asam amino', '57 plasmid', 'Suhu 57 °C'], a: 1},
{q: 'Exome sequencing membaca…', o: ['100% genom', 'Hanya intron', '±1% genom (bagian penyandi protein)', 'Hanya mitokondria', 'RNA total'], a: 2},
{q: 'Apel Arctic tidak cokelat saat memar karena…', o: ['Ditambah gen dari bakteri', 'Gen enzim pencokelatan dimatikan', 'Disemprot antioksidan', 'Diradiasi', 'Hibridisasi'], a: 1},
{q: 'Insulin rekombinan diproduksi dengan menyisipkan gen insulin ke dalam…', o: ['Virus', 'Plasmid bakteri', 'Mitokondria', 'Ribosom', 'Kloroplas'], a: 1},
{q: 'Botulin bekerja dengan…', o: ['Merusak DNA', 'Menghambat pelepasan asetilkolin di sambungan saraf-otot', 'Menghambat ribosom', 'Memecah kolagen', 'Merangsang insulin'], a: 1},
{q: 'Bakteri pemakan PET dari Jepang…', o: ['Geobacter', 'Ideonella sakaiensis', 'Zymomonas', 'Pseudomonas putida', 'Bacillus thuringiensis'], a: 1},
{q: 'Bioplastik yang langsung disintesis sebagai polimer di dalam sel bakteri…', o: ['PLA', 'PBS', 'PHA/PHB', 'PET', 'PVC'], a: 2},
{q: 'Nyamuk Aedes aegypti rekayasa Oxitec membawa…', o: ['Wolbachia', 'Gen letal pencegah keturunan betina dewasa', 'Gen kebal virus', 'Gen bioluminesens saja', 'Gen resisten insektisida'], a: 1},
{q: 'Serat laba-laba dibanding baja…', o: ['5× lebih kuat', '5× lebih lemah', 'Sama', '3× lebih berat', 'Tersusun selulosa'], a: 0}]
});
