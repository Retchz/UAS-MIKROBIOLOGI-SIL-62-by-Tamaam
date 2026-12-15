(window.PAGES = window.PAGES || []).push({id: 'cheatsheet', label: 'Cheatsheet', color: '#f6b917', title: 'Cheatsheet super lengkap + hafalan', html: String.raw`
<div class="ph" style="background:linear-gradient(135deg,#f6b917,#f06a12);color:#241a00">
<svg class="dots" viewBox="0 0 100 100"><path d="M50 8l11 27 29 2-22 19 7 28-25-15-25 15 7-28-22-19 29-2z" fill="none" stroke="#241a00" stroke-width="5" stroke-linejoin="round"/></svg>
<h1>Cheatsheet super lengkap</h1>
<p>Semua yang paling sering keluar, dipadatkan dalam tabel. Baca ini malam sebelum ujian, lalu tes diri dengan kartu hafalan di bagian paling bawah. Bagian UAS ditaruh paling atas karena itu prioritasmu.</p>
<div class="chips"><span class="chip" style="background:#00000018">UAS kuliah</span><span class="chip" style="background:#00000018">UTS kuliah</span><span class="chip" style="background:#00000018">Praktikum: angka, warna, rumus</span><span class="chip" style="background:#00000018">Jembatan keledai</span></div>
</div>

<section class="sec card" id="cs-uas1" data-t="UAS: infeksi, diagnostik, pengendalian">
<h2><span class="n">1</span>UAS: infeksi, diagnostik, pengendalian mikrob</h2>
<div class="tw"><table class="stack"><thead><tr><th>Topik</th><th>Isi padat</th></tr></thead><tbody>
<tr><td>Jenis patogen</td><td><b>Primer/true</b>: sakit pada inang sehat. <b>Oportunistik</b>: sakit saat imun turun atau salah tempat (<i>P. aeruginosa</i>, <i>Candida</i>). Patogenisitas = kemampuan; virulensi = derajat keparahan (LD₅₀, ID₅₀).</td></tr>
<tr><td>Tahap infeksi</td><td>Masuk (portal of entry) → menempel (adhesin, fimbria) → kolonisasi/invasi → menghindari imun (kapsul, protein A, variasi antigen) → kerusakan (toksin) → keluar dan menular.</td></tr>
<tr><td>Toksin</td><td><b>Eksotoksin</b>: protein disekresi, sangat kuat, spesifik (toksin A-B: kolera, difteri, botulinum, tetanus), bisa dijadikan toksoid. <b>Endotoksin</b>: lipid A dari LPS Gram −, dilepas saat sel lisis, demam/syok septik, tahan panas.</td></tr>
<tr><td>Pathogen- vs host-mediated</td><td>Pathogen-mediated: kerusakan langsung oleh toksin/enzim mikrob. <b>Host-mediated</b>: kerusakan karena respons imun inang sendiri (<b>leukosit</b>, sitokin, granuloma TBC, badai sitokin COVID).</td></tr>
<tr><td>Cara penularan</td><td>Kontak langsung/tidak langsung (fomit), droplet (&gt;5 µm, &lt;1–2 m), airborne (aerosol &lt;5 µm: TBC, campak), makanan/air (fekal-oral: kolera, tifoid, <b>toksoplasma</b>), vektor (DBD <i>Aedes</i>, malaria <i>Anopheles</i>), vertikal ibu-janin.</td></tr>
<tr><td>Kematian global (WHO)</td><td>Nomor 1 semua penyebab: penyakit jantung iskemik (<b>bukan</b> infeksi). Infeksi di 10 besar: infeksi saluran napas bawah, diare, TBC (dan COVID-19 pada 2020–2021).</td></tr>
<tr><td>COVID-19</td><td>SARS-CoV-2, (+)ssRNA berselubung, spike → reseptor <b>ACE2</b> + TMPRSS2. Inang imunokompromi paling rentan.</td></tr>
<tr><td>Diagnostik konvensional</td><td>Kultur di medium selektif/diferensial/<b>kromogenik</b>, mikroskop + pewarnaan, uji biokimia (API). Murah tapi lambat (2–7 hari).</td></tr>
<tr><td>Imunologi/serologi</td><td>ELISA, rapid test (lateral flow), aglutinasi, <b>Widal</b> (tifoid), Western blot. ELISA direct/indirect/sandwich: warna <b>naik</b> seiring antigen; competitive: warna <b>turun</b>.</td></tr>
<tr><td>Molekuler</td><td>PCR, multiplex PCR, <b>RT-PCR</b> (sampel <b>RNA</b> → cDNA), qPCR (<b>Ct</b> berbanding <b>terbalik</b> dengan jumlah target), microarray (hibridisasi), sekuensing (WGS, 16S). <b>MALDI-TOF MS</b> = protein (spektrometri massa), bukan asam nukleat, bukan imunologi.</td></tr>
<tr><td>Fisik pengendalian</td><td>Panas basah (autoklaf 121 °C 15 menit; pasteurisasi 63 °C 30 menit / 72 °C 15 detik), panas kering (oven 160–180 °C), filtrasi (0,22 µm; nanofiltrasi untuk virus), radiasi (UV permukaan, gamma), dingin/kering (menghambat, tidak membunuh).</td></tr>
<tr><td>Kimia</td><td>Desinfektan (benda mati: lantai, klorin, fenol), antiseptik (jaringan hidup: alkohol 70%, povidon iodin, hand sanitizer), sanitizer, pengawet pangan (nitrit, benzoat, sorbat, NaCl, gula). Sterilisasi = semua mikrob termasuk endospora.</td></tr>
<tr><td>Target antibiotik</td><td>Dinding peptidoglikan: <b>penisilin/β-laktam</b> (hambat transpeptidase/PBP), vankomisin. Membran: polimiksin. Ribosom 30S: tetrasiklin, aminoglikosida (streptomisin). 50S: kloramfenikol, makrolida. RNA polimerase: rifampisin. DNA girase: kuinolon. Folat: sulfonamida, trimetoprim. <b>Antifungal</b>: ergosterol (azol, amfoterisin B), dinding kitin/β-glukan (ekinokandin).</td></tr>
<tr><td>MIC / MBC</td><td>MIC = konsentrasi terendah yang menghambat; <b>MIC kecil = paling ampuh</b>. MBC = membunuh 99,9%.</td></tr>
<tr><td>Probiotik</td><td>Mikrob hidup bermanfaat (<i>Lactobacillus</i>, <i>Bifidobacterium</i>, <i>S. boulardii</i>). <b>Prebiotik</b> = nutrisi bakteri baik (inulin, FOS, GOS). Sinbiotik = gabungan. Langsung: bakteriosin, asam organik, kompetisi substrat/tempat, degradasi toksin. <b>Tidak langsung: regulasi sistem imun</b>. Manfaat metabolik: toleransi laktosa, turunkan kolesterol, vitamin.</td></tr>
</tbody></table></div>
</section>

<section class="sec card" id="cs-uas2" data-t="UAS: mikrobiom manusia, tanaman, hewan">
<h2><span class="n">2</span>UAS: mikrobiom</h2>
<div class="tw"><table class="stack"><thead><tr><th>Topik</th><th>Isi padat</th></tr></thead><tbody>
<tr><td>Lokasi terpadat</td><td><b>Usus besar (kolon)</b> ±10¹¹–10¹² sel/g. Lambung paling sedikit (asam).</td></tr>
<tr><td>Filum dominan manusia</td><td>Firmicutes, <b>Bacteroidetes</b>, <b>Actinobacteria</b>, Proteobacteria (Fusobacteria, Verrucomicrobia minor).</td></tr>
<tr><td>Faktor komposisi</td><td>Makanan, usia, geografi, olahraga, cara lahir (normal: mikrob vagina; caesar: kulit/RS), ASI, antibiotik (<b>dysbiosis</b>), genetika, stres.</td></tr>
<tr><td>Kolonisasi awal</td><td>Dugaan in utero lewat <b>hematogenous spread</b> (plasenta mirip mikrobiota mulut). Setelah lahir: vagina/kulit, ASI (<i>Bifidobacterium</i>).</td></tr>
<tr><td>Produk mikrobiota</td><td><b>SCFA</b> (asetat, propionat, <b>butirat</b> = makanan sel kolon, jaga mukus), vitamin K & B12, neurotransmiter (GABA, serotonin), metabolit aktif. Sitokin/interleukin = buatan inang.</td></tr>
<tr><td>Gut-brain axis</td><td>Mikrobiota → saraf vagus, SCFA, neurotransmiter, metabolit triptofan → otak (mood, stres).</td></tr>
<tr><td>Kulit, mulut, vagina</td><td>Kulit: <i>Propionibacterium (Cutibacterium) acnes</i>, <i>Staphylococcus epidermidis</i>. Mulut: <i>Streptococcus mutans</i> (karies). Vagina: <i>Lactobacillus</i> (pH rendah).</td></tr>
<tr><td>Teknik analisis</td><td>Amplikon 16S/ITS = <b>siapa</b> (profil komunitas). Metagenomik = <b>potensi</b> fungsi (putatif). <b>Metatranskriptomik</b> = jalur yang <b>aktif</b>. Metaproteomik/metabolomik = produk nyata. Exome = ekson saja (tanpa intron).</td></tr>
<tr><td>Tanaman</td><td>Rizosfer (paling beragam), endosfer, filosfer, spermosfer. Mikrobiota pertama dari <b>biji</b> (vertikal). Biji lebih rendah keragamannya dari akar. Faktor biotik: spesies/genotipe, kesehatan; abiotik: tanah, nutrisi, iklim.</td></tr>
<tr><td>PGPR</td><td>Fiksasi N₂, <b>pelarut fosfat</b> (asam organik, fosfatase, <b>fitase</b>, EPS), siderofor, hormon IAA, ACC deaminase (turunkan etilen stres), biokontrol.</td></tr>
<tr><td>Hewan</td><td>Rumen sapi: bakteri <b>selulolitik</b> membentuk biofilm di serat (<i>Fibrobacter</i>, <i>Ruminococcus</i>), arkaea metanogen (CH₄ sendawa), protozoa, fungi anaerob. Rayap, <i>Wolbachia</i> pada serangga.</td></tr>
</tbody></table></div>
</section>

<section class="sec card" id="cs-uas3" data-t="UAS: pangan, industri, energi">
<h2><span class="n">3</span>UAS: pangan, industri, energi terbarukan</h2>
<div class="tw"><table class="stack"><thead><tr><th>Produk</th><th>Mikrob</th></tr></thead><tbody>
<tr><td>Roti, bir, anggur, tapai</td><td><i>Saccharomyces cerevisiae</i> (CO₂ mengembangkan roti)</td></tr>
<tr><td>Tempe</td><td><i>Rhizopus oligosporus</i>/<i>R. oryzae</i></td></tr>
<tr><td>Kecap, miso, tauco, sake (koji)</td><td><i>Aspergillus oryzae</i> (+ <i>Zygosaccharomyces rouxii</i>, <i>Tetragenococcus</i> pada moromi kecap)</td></tr>
<tr><td>Natto</td><td><i>Bacillus subtilis</i> var. natto (<b>bukan</b> <i>Aspergillus</i>)</td></tr>
<tr><td>Oncom merah</td><td><i>Neurospora crassa</i>/<i>sitophila</i></td></tr>
<tr><td>Tahu</td><td><b>Bukan fermentasi</b> (koagulasi protein)</td></tr>
<tr><td>Yogurt</td><td><i>L. delbrueckii</i> subsp. <i>bulgaricus</i> + <i>Streptococcus thermophilus</i></td></tr>
<tr><td>Keju</td><td>Bakteri asam laktat + chymosin rekombinan dari <b>khamir</b>/kapang (FPC)</td></tr>
<tr><td>Cuka</td><td><i>Acetobacter</i> (etanol → asam asetat)</td></tr>
<tr><td>Asam sitrat</td><td><i>Aspergillus niger</i></td></tr>
<tr><td>Asam glutamat (MSG), lisin</td><td><i>Corynebacterium glutamicum</i> (<i>Brevibacterium</i>)</td></tr>
<tr><td>Enzim deterjen</td><td>Protease (subtilisin) <i>Bacillus</i>; juga amilase, lipase</td></tr>
<tr><td>Metabolit primer vs sekunder</td><td>Primer (fase log): etanol, asam organik, asam amino, vitamin. Sekunder (stasioner): antibiotik, pigmen, toksin</td></tr>
</tbody></table></div>
<div class="tw"><table class="stack"><thead><tr><th>Generasi biofuel</th><th>Bahan</th><th>Contoh</th></tr></thead><tbody>
<tr><td>1</td><td>Bahan pangan</td><td>Etanol: <b>tebu</b>, jagung, singkong; biodiesel: <b>sawit</b>, kedelai</td></tr>
<tr><td>2</td><td>Non-pangan/limbah lignoselulosa</td><td>Jerami, bagas, limbah kertas, tongkol; jarak pagar, minyak jelantah</td></tr>
<tr><td>3</td><td><b>Mikroalga</b></td><td>Lipid alga → biodiesel</td></tr>
<tr><td>4</td><td>Alga/mikrob rekayasa genetika + penangkapan CO₂</td><td>Electrofuel, fotosintesis rekayasa</td></tr>
</tbody></table></div>
<div class="tw"><table class="stack"><thead><tr><th>Etanol</th><th>Inti</th></tr></thead><tbody>
<tr><td>Alur pati</td><td>Milling → gelatinisasi → likuifaksi (α-amilase) → sakarifikasi (glukoamilase, dekstrinase/pullulanase, maltase) → fermentasi → <b>distilasi</b> → dehidrasi. Protease <b>tidak</b> memecah pati.</td></tr>
<tr><td>Lignoselulosa</td><td>Selulosa (glukosa), hemiselulosa (xilosa, arabinosa, manosa), <b>lignin (tidak difermentasi)</b>. Pretreatment → selulase/xilanase → fermentasi.</td></tr>
<tr><td><i>S. cerevisiae</i></td><td>Kelebihan: tahan etanol tinggi, GRAS, tahan pH rendah. Kelemahan: <b>tak bisa pentosa</b> (xilosa, arabinosa), <b>kurang tahan suhu tinggi</b>.</td></tr>
<tr><td>Mikrob lain</td><td><i>Zymomonas mobilis</i> (<b>prokariot</b>, jalur ED), <i>Pichia (Scheffersomyces) stipitis</i> (xilosa), <i>Kluyveromyces marxianus</i> (termotoleran), <i>Clostridium thermocellum</i> (<b>CBP</b>, selulosom), <i>C. ljungdahlii</i> (syngas).</td></tr>
<tr><td>SHF / SSF / SSCF / CBP</td><td>SHF: terpisah. SSF: sakarifikasi + fermentasi satu tangki. SSCF: + ko-fermentasi pentosa. <b>CBP</b>: produksi enzim + sakarifikasi + fermentasi satu tangki, satu mikrob.</td></tr>
<tr><td>Syngas</td><td>Biomassa → gasifikasi (CO, H₂, CO₂) → bakteri asetogen → etanol (fermentasi <b>tidak langsung</b>).</td></tr>
<tr><td>Biodiesel</td><td>Lipid/trigliserida + <b>alkohol</b> (metanol) → FAME + gliserol; katalis basa/asam atau enzim <b>lipase</b>. Indonesia: sawit (B35/B40), bukan fermentasi singkong.</td></tr>
<tr><td>MFC</td><td>Anoda (anaerob): <i>Geobacter</i>/<i>Shewanella</i> mengoksidasi organik, kirim <b>e⁻</b> ke anoda, lepas CO₂ + H⁺. H⁺ lewat membran (PEM). <b>Katoda</b> (aerob): O₂ + 4H⁺ + 4e⁻ → <b>2H₂O</b>.</td></tr>
<tr><td>Biogas</td><td>Hidrolisis → asidogenesis (fermentatif) → asetogenesis (asetogen) → metanogenesis (metanogen: <b>H₂ + CO₂</b> dan <b>asetat</b>). Metanotrof memakan CH₄.</td></tr>
<tr><td>Bioplastik</td><td>PHB/PHA = polimer langsung dari bakteri (<i>Cupriavidus necator</i>). PLA dari asam laktat, PBS dari asam suksinat (perlu polimerisasi).</td></tr>
</tbody></table></div>
</section>

<section class="sec card" id="cs-uas4" data-t="UAS: lingkungan & biologi sintetik">
<h2><span class="n">4</span>UAS: lingkungan & biologi sintetik</h2>
<div class="tw"><table class="stack"><thead><tr><th>Topik</th><th>Isi padat</th></tr></thead><tbody>
<tr><td>Siklus N</td><td>Fiksasi N₂ (nitrogenase; simbiotik <i>Rhizobium</i> dan <b>hidup bebas</b> <i>Azotobacter</i>, <i>Clostridium</i>, sianobakteri) · amonifikasi (aerob & anaerob) · <b>nitrifikasi aerob</b> (<i>Nitrosomonas</i> NH₄⁺→NO₂⁻, <i>Nitrobacter</i> NO₂⁻→NO₃⁻) · denitrifikasi anoksik (NO₃⁻→N₂) · <b>anammox</b> anaerob (NH₄⁺ + NO₂⁻ → N₂).</td></tr>
<tr><td>Siklus S & Fe</td><td>Pereduksi sulfat (<i>Desulfovibrio</i>, anaerob, H₂S, korosi), pengoksidasi sulfur/besi (<i>Acidithiobacillus/Thiobacillus ferrooxidans</i>, kemolitoautotrof, <b>respirasi</b> dengan O₂, air asam tambang).</td></tr>
<tr><td>Siklus sedimenter</td><td>Fosfor, besi, sulfur, kalsium (bersumber dari batuan/sedimen).</td></tr>
<tr><td>Zona perairan</td><td>Litoral (tepi), <b>limnetik</b> (air terbuka bercahaya: sianobakteri, mikroalga, fotosintetik anoksigenik di batas anoksik), profundal (gelap), bentik (sedimen: pereduksi sulfat, metanogen).</td></tr>
<tr><td>Atmosfer</td><td>Mikrob ditemukan sampai troposfer-stratosfer; <b>mesosfer tidak</b>.</td></tr>
<tr><td>Logam</td><td><b>Bioleaching</b> (melarutkan logam dari bijih: U⁴⁺ → U⁶⁺, Cu), biosorpsi (menempel pasif), bioakumulasi (masuk aktif), biomineralisasi (mengendapkan: CaCO₃ MICP, sulfida logam).</td></tr>
<tr><td>Bioremediasi</td><td>Biostimulasi (tambah N, P, O₂), bioaugmentasi (tambah mikrob), natural attenuation, landfarming, biopile, bioventing, fitoremediasi. Plastik PET: <i>Ideonella sakaiensis</i> (PETase).</td></tr>
<tr><td>IPAL</td><td>Lumpur aktif (aerob), trickling filter, anaerob (UASB → CH₄), nitrifikasi-denitrifikasi, anammox. Anaerob produk akhir: <b>metana</b>.</td></tr>
<tr><td>Rekayasa genetika</td><td>Transgenik (gen asing), overekspresi, <b>pengeditan genom CRISPR-Cas9</b> (sgRNA menentukan lokasi; <i>Agaricus</i> tidak browning karena gen PPO dimatikan), rekombinasi homolog.</td></tr>
<tr><td>Contoh sintetik</td><td>Genom sintetik <b><i>Mycoplasma mycoides</i> JCVI-syn1.0</b> (2010), insulin di <i>E. coli</i>, artemisinin di khamir, serat laba-laba (<b>protein</b> spidroin), <i>Aedes aegypti</i> OX513A (larva mati sebelum dewasa), <i>Wolbachia</i>, Mitochondrial Replacement Therapy, gen kanker payudara <b>BRCA1/2</b>.</td></tr>
</tbody></table></div>
</section>

<section class="sec card" id="cs-uts" data-t="UTS kuliah dalam satu halaman">
<h2><span class="n">5</span>UTS kuliah dalam satu halaman</h2>
<div class="tw"><table class="stack"><thead><tr><th>Topik</th><th>Isi padat</th></tr></thead><tbody>
<tr><td>Tokoh</td><td>Leeuwenhoek (mikroskop, "animalcules"), Pasteur (tolak generasi spontan, labu leher angsa, fermentasi, pasteurisasi, vaksin rabies), Koch (postulat, kultur murni, TBC), Hesse (agar), Petri (cawan), Lister (antiseptik fenol), Jenner (vaksin cacar), Fleming (penisilin), Winogradsky (kemolitotrof, kolom), Beijerinck (virus, kultur pengayaan), Woese (3 domain 16S rRNA), Gram (pewarnaan).</td></tr>
<tr><td>Prokariot vs eukariot</td><td>Prokariot: tanpa inti/organel bermembran, ribosom 70S (30S+50S), DNA sirkuler, plasmid. Eukariot: inti, 80S, mitokondria/kloroplas (asal endosimbiosis).</td></tr>
<tr><td>Gram + vs −</td><td>+: peptidoglikan tebal, asam teikoat, tanpa membran luar (ungu). −: peptidoglikan tipis, periplasma, membran luar LPS + porin (merah). Lisozim memutus β-1,4 NAM–NAG. Mycoplasma tanpa dinding; arkaea tanpa peptidoglikan (pseudomurein, lipid eter).</td></tr>
<tr><td>Struktur lain</td><td>Kapsul (anti-fagosit), flagela (run & tumble; gerak <b>swarming</b> berkelompok), fimbria/pili (menempel; sex pilus konjugasi), endospora (<i>Bacillus</i>, <i>Clostridium</i>; dipikolinat Ca), inklusi (PHB, polifosfat, magnetosom), sistem transpor (difusi, ABC, <b>translokasi gugus</b> PTS dengan PEP).</td></tr>
<tr><td>Pertumbuhan</td><td>Lag → log → stasioner → kematian. N = N₀ × 2ⁿ, n = t/g. Suhu: psikrofil, mesofil, termofil, hipertermofil. pH: asidofil, neutrofil, alkalifil. O₂: aerob, anaerob obligat, fakultatif, aerotoleran, mikroaerofil.</td></tr>
<tr><td>Nutrisi</td><td>Sumber energi: foto/kemo. Elektron: lito (anorganik)/organo. Karbon: auto (CO₂)/hetero. Contoh: <i>Thiobacillus</i> kemolitoautotrof (H₂S/Fe²⁺ untuk energi). Siklus glioksilat: tumbuh pada asetat.</td></tr>
<tr><td>Metabolit sekunder</td><td>Fase stasioner, tidak esensial, fungsi ekologi (kompetisi, sinyal, struktur komunitas). Jalur PKS (poliketida) & NRPS (peptida nonribosom); terpenoid. <i>Streptomyces</i>/Actinobacteria penghasil &gt;70% antibiotik. <b>Arkaea</b> belum dilaporkan punya PKS. Quorum sensing = komunikasi sinyal kimia (AHL, peptida).</td></tr>
<tr><td>Genetika</td><td>Replikasi semikonservatif; mutasi titik (transisi/transversi; silent, missense, nonsense), frameshift; transfer gen horizontal: <b>transformasi</b> (DNA bebas, sel kompeten, Griffith <i>S. pneumoniae</i>), <b>transduksi</b> (umum: fag litik apa pun; khusus: fag temperat λ, gen di sebelah situs integrasi), <b>konjugasi</b> (plasmid F, Hfr, sex pilus). Plasmid tidak dimiliki semua bakteri.</td></tr>
<tr><td>Evolusi</td><td>3 domain (Bacteria, Archaea, Eukarya) dari 16S/18S rRNA. Arkaea lebih dekat ke Eukarya. Ekstremofil (termofil, halofil, asidofil). LUCA. Endosimbiosis (mitokondria dari α-proteobakteri, kloroplas dari sianobakteri).</td></tr>
<tr><td>Virus</td><td>Asam nukleat + kapsid (± selubung). Simetri helikal, ikosahedral, kompleks (fag T4). Baltimore I–VII (I dsDNA, II ssDNA, III dsRNA, IV (+)ssRNA, V (−)ssRNA influenza, VI ssRNA-RT HIV, VII dsDNA-RT hepatitis B). Litik vs lisogenik (profag). Kuantifikasi: <b>plaque assay</b> (PFU), mikroskop epifluoresensi, TEM. Viroid = RNA sirkuler tanpa kapsid; prion = protein.</td></tr>
</tbody></table></div>
</section>

<section class="sec card" id="cs-prak" data-t="Praktikum: angka keramat, warna, rumus">
<h2><span class="n">6</span>Praktikum: angka keramat, warna, dan rumus</h2>
<div class="grid">
<div class="tile" style="--c:#0aa38a"><h3>Angka keramat</h3><p>Autoklaf 121 °C · 1 atm (15 psi) · 15 menit<br>Oven 160–180 °C · 1–2 jam<br>Filter 0,22 µm<br>Alkohol meja 70% · peluntur Gram 95%<br>NaCl 0,85%<br>Agar 1,5–2% (semi 0,5–1%)<br>Tuang medium ±45–50 °C</p></div>
<div class="tile" style="--c:#2b59ff"><h3>Hitung</h3><p>30–300 koloni/cawan<br>TSUD &lt; 30 · TBUD &gt; 300<br>Hemasitometer: 1 mm² · 0,04 · 0,0025 mm² · dalam 0,1 mm<br>Turbidimetri λ 620 nm<br>MPN 3-2-1 = 150</p></div>
<div class="tile" style="--c:#e0287a"><h3>Warna</h3><p>Gram + ungu · Gram − merah<br>Spora hijau · vegetatif merah<br>Kapsul = halo bening<br><i>Serratia</i> merah · <i>S. aureus</i> kuning · <i>E. coli</i> putih<br>Khamir mati + biru metilen = biru</p></div>
<div class="tile" style="--c:#f06a12"><h3>Pipet & bulb</h3><p>3–4 ml → pipet 5 ml<br>0,1–1 ml → pipet 1 ml<br>"10 ml in 1/10" → skala 0,1 ml<br>A = udara keluar · S = hisap · E = keluarkan</p></div>
</div>
<div class="tw"><table class="stack"><thead><tr><th>Rumus</th><th>Bentuk</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Massa medium</td><td>g = (g/L) × L</td><td>20 g/L, 480 ml → 9,6 g</td></tr>
<tr><td>Pengenceran</td><td>faktor = X / (X + Y); X = V × faktor</td><td>10 ml 10⁻² → X 0,1 ml, Y 9,9 ml</td></tr>
<tr><td>CFU/ml</td><td>koloni ÷ (faktor pengenceran × volume tanam)</td><td>45 koloni, 0,1 ml dari 10⁻⁴ → 4,5 × 10⁶</td></tr>
<tr><td>Hemasitometer</td><td>sel/ml = (sel ÷ volume mm³) × 10³ × pengenceran; cepat: rata-rata per kotak besar × 25 × 10⁴</td><td>120 sel/80 kotak kecil → 6 × 10⁶ sel/ml</td></tr>
<tr><td>Absorbansi</td><td>A = 2 − log %T</td><td>%T 25 → A 0,602</td></tr>
<tr><td>MPN/ml</td><td>nilai tabel × (1/pengenceran tengah) ÷ 100</td><td>3-2-1, tengah 10⁻² → 150 MPN/ml</td></tr>
<tr><td>Pertumbuhan</td><td>N = N₀ × 2ⁿ; n = t/g; g = t / (3,3 log(N/N₀))</td><td>500 sel, 3 jam, g 20 menit → 2,56 × 10⁵</td></tr>
</tbody></table></div>
<div class="tw"><table class="stack"><thead><tr><th>Uji</th><th>Reagen</th><th>Positif</th></tr></thead><tbody>
<tr><td>Fermentasi glukosa</td><td>Merah fenol + Durham</td><td>Kuning + gas</td></tr>
<tr><td>Indol</td><td>Kovacs</td><td>Cincin merah</td></tr>
<tr><td>MR / VP</td><td>Merah metil / Barritt (α-naftol + KOH)</td><td>Merah / merah muda</td></tr>
<tr><td>Sitrat</td><td>Biru bromtimol</td><td>Biru</td></tr>
<tr><td>Urease</td><td>Merah fenol</td><td>Merah muda</td></tr>
<tr><td>H₂S</td><td>Garam besi</td><td>Hitam</td></tr>
<tr><td>Pati</td><td>Iodin</td><td>Zona bening</td></tr>
<tr><td>Katalase / oksidase</td><td>H₂O₂ 3% / reagen oksidase</td><td>Gelembung / ungu</td></tr>
</tbody></table></div>
</section>

<section class="sec card" id="cs-sipil" data-t="Aplikasi di teknik sipil & lingkungan">
<h2><span class="n">7</span>Aplikasi di teknik sipil & lingkungan (ringkas)</h2>
<div class="tw"><table class="stack"><thead><tr><th>Bidang</th><th>Peran mikrob</th></tr></thead><tbody>
<tr><td>Air minum</td><td>Indikator coliform/<i>E. coli</i> (MPN, membran filter), klorinasi, filtrasi pasir lambat (biofilm schmutzdecke).</td></tr>
<tr><td>Air limbah</td><td>Lumpur aktif, nitrifikasi-denitrifikasi, anammox, UASB/digester (biogas), MFC.</td></tr>
<tr><td>Persampahan</td><td>Kompos (termofilik), landfill (metana, lindi), biodegradasi plastik.</td></tr>
<tr><td>Tanah tercemar</td><td>Bioremediasi minyak (biostimulasi/augmentasi), logam (biosorpsi, biopresipitasi), fitoremediasi.</td></tr>
<tr><td>Material & struktur</td><td>Beton swa-pulih (MICP, <i>Bacillus</i>/<i>Sporosarcina</i>), biocementation tanah pasir, korosi mikrobiologis (SRB pada pipa baja, SOB pada beton saluran → H₂SO₄), biofouling.</td></tr>
<tr><td>Pertambangan</td><td>Bioleaching tembaga/uranium/emas, air asam tambang dan pengolahannya (SRB).</td></tr>
<tr><td>Energi</td><td>Biogas dari kotoran/limbah, bioetanol dari limbah pertanian, biodiesel, MFC sebagai sensor BOD.</td></tr>
<tr><td>Kesehatan lingkungan</td><td>Penularan penyakit lewat air/makanan/vektor, sanitasi, desinfeksi, AMR (resistensi antibiotik) di IPAL.</td></tr>
</tbody></table></div>
</section>

<section class="sec card" id="cs-mem" data-t="Jembatan keledai + kartu hafalan">
<h2><span class="n">8</span>Jembatan keledai + kartu hafalan kilat</h2>
<div class="mem"><b>Gram:</b> "<b>U</b>ngu <b>I</b>kut <b>A</b>lkohol <b>S</b>afranin" (Ungu kristal → Iodin → Alkohol → Safranin). "PURPLE = POSITIF" (dua-duanya P).</div>
<div class="mem"><b>Baltimore:</b> "Dua Satu Dua Plus Minus RT RT": I dsDNA, II ssDNA, III dsRNA, IV +RNA, V −RNA, VI RNA-RT (HIV), VII DNA-RT (HepB).</div>
<div class="mem"><b>Biogas:</b> "Hari Asik Asik Menyala" = Hidrolisis, Asidogenesis, Asetogenesis, Metanogenesis.</div>
<div class="mem"><b>Etanol lignoselulosa:</b> "SHF Sendiri-sendiri, SSF Sekamar, SSCF Sekamar Campur pentosa, CBP Cuma Butuh Pemain satu".</div>
<div class="mem"><b>MFC:</b> "ANoda ANaerob, KAtoda KAsih air (H₂O)". Elektron lewat kabel, proton lewat membran.</div>
<div class="mem"><b>Bulb:</b> "A-S-E" = Air keluar, Sedot, Empty (keluarkan).</div>
<div class="mem"><b>Ct PCR:</b> "Ct kecil, virusnya gede" (terbalik).</div>
<div class="mem"><b>MIC:</b> "Mini Itu Calon juara": MIC terkecil = antibiotik terkuat.</div>
<div class="mem"><b>Nitrifikasi:</b> "Nitroso dulu, Nitro belakang": <i>Nitrosomonas</i> NH₄⁺ → NO₂⁻, <i>Nitrobacter</i> NO₂⁻ → NO₃⁻.</div>
<div data-fc="fc-cs"></div>
</section>
`});

Object.assign(window.FC = window.FC || {}, {
'fc-cs': [
['Prebiotik', 'Nutrisi bakteri baik (inulin, FOS, GOS)'], ['Probiotik tidak langsung', 'Meregulasi sistem imun'], ['MIC terkecil', 'Antibiotik paling ampuh'], ['RT-PCR sampel', 'RNA'], ['Ct', 'Berbanding terbalik dengan jumlah virus'], ['MALDI-TOF', 'Protein, spektrometri massa'], ['Widal', 'Serologi aglutinasi (tifoid)'], ['ELISA competitive', 'Warna turun bila antigen naik'], ['Host-mediated pathogenesis', 'Leukosit / respons imun inang'], ['Toksoplasma', 'Lewat makanan (daging, ookista)'], ['Reseptor SARS-CoV-2', 'ACE2'], ['Desinfektan vs antiseptik', 'Benda mati vs jaringan hidup'], ['Penisilin', 'Hambat transpeptidase (ikatan silang peptidoglikan)'], ['Antifungal', 'Ergosterol, dinding kitin/glukan'], ['Usus terpadat mikrob', 'Usus besar'], ['Butirat', 'Makanan kolonosit, jaga mukus'], ['Metatranskriptomik', 'Jalur metabolisme aktif'], ['Mikrobiota pertama tanaman', 'Dari biji'], ['Pelarut fosfat', 'Asam organik, fosfatase, fitase, EPS'], ['Rumen biofilm', 'Bakteri selulolitik'], ['Natto', 'Bacillus subtilis'], ['Tahu', 'Bukan fermentasi'], ['Chymosin keju AS', 'Khamir/kapang rekombinan'], ['Etanol gen 1', 'Tebu, jagung, singkong'], ['Biodiesel gen 3', 'Mikroalga'], ['Prokariot etanol', 'Zymomonas mobilis'], ['CBP', 'Clostridium thermocellum'], ['S. cerevisiae lemah di', 'Pentosa & suhu tinggi'], ['Lignin', 'Tidak difermentasi'], ['Katoda MFC', 'Membentuk H₂O'], ['Anoda MFC menerima', 'Elektron'], ['Metanogen substrat', 'H₂ + CO₂ dan asetat'], ['Metanotrof', 'Memakan metana'], ['Bioleaching', 'Melarutkan logam (U⁴⁺→U⁶⁺)'], ['T. ferrooxidans', 'Kemolitoautotrof, respirasi O₂'], ['Nitrifikasi', 'Aerob'], ['Anammox', 'NH₄⁺ + NO₂⁻ → N₂ anaerob'], ['Genom sintetik pertama', 'Mycoplasma mycoides (JCVI-syn1.0)'], ['Agaricus tak browning', 'Pengeditan genom CRISPR'], ['Serat laba-laba', 'Protein'], ['BRCA1', 'Gen kanker payudara'], ['PHB', 'Sudah polimer dari bakteri'], ['PLA', 'Polimerisasi asam laktat'], ['Autoklaf', '121 °C, 1 atm, 15 menit'], ['Bahan tak tahan panas', 'Filtrasi 0,22 µm'], ['Hemasitometer kotak kecil', '0,0025 mm², dalam 0,1 mm'], ['Syarat cawan', '30–300 koloni'], ['A = ?', '2 − log %T']
]
});
