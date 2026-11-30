/**
 * JACK Wave 23 - 2026-11-30
 * 12 search-gap scholarship pages. Each one answers a term students typed into MyScholar
 * in the 90 days to 2026-11-30 that had no dedicated landing page, and each CTA runs a
 * directory search the live DB answers (active record counts checked 2026-11-30).
 *
 *  term (searches/90d)                      -> page                              active records
 *  architecture (14, 2 zero) + archi (10)   -> seni bina                          6
 *  mechanical (13) + mechanical eng (9)     -> kejuruteraan mekanikal             9
 *  civil (12) + civil engineering (5)       -> kejuruteraan awam                  7 relevant
 *  electrical (7) + electronic (8) + ele (9)-> elektrik dan elektronik            13
 *  marine (14, 1 zero)                      -> marin dan maritim                  5
 *  finance (12) + bank (9)                  -> kewangan dan perbankan             26 (category Banking)
 *  computer science (15) + computer (19)    -> sains komputer                     9
 *  communication (7) + mass (6)             -> komunikasi dan media               10
 *  economics (5) + eco (6)                  -> ekonomi                            16
 *  iium (5, 1 zero)                         -> UIA / IIUM                         4
 *  pinjaman (7)                             -> pinjaman pelajaran boleh ubah      13
 *  genting/astro/bsn/agrobank/ijm/ioi/fgv/aeon/boustead (weak individually) -> one roundup page
 *
 * Not built (no records, handed to DIANA): tabung haji (13/13 zero), forensic (7/7 zero),
 * counselling (8/9 zero), grep (8/8 zero, likely MARA GrEP), felda (5/5 zero), soichi (5/5 zero),
 * jordan (4/5 zero), fintech, semiconductor, upsi, yapeim.
 * Dropped after checking: "mba" (16 searches are mostly students typing "mbbs"), "trial"
 * (substring of "industrial", only 2 real records).
 *
 * Writing rules: no em dashes, plain hyphens only. Natural BM, not translated EN.
 */

module.exports = [

{
  slug: "biasiswa-seni-bina-architecture-2027",
  type: "scholarship",
  cta_query: "architecture",
  keywords: {
    primary: "architecture scholarship Malaysia 2027",
    primary_bm: "biasiswa seni bina 2027",
    longtail_en: ["scholarship for architecture students Malaysia", "PAM scholarship architecture", "Gamuda scholarship architecture", "built environment scholarship Malaysia"],
    longtail_bm: ["biasiswa pelajar seni bina", "biasiswa PAM seni bina", "biasiswa Gamuda seni bina", "biasiswa alam bina malaysia"]
  },
  meta: {
    title: "Biasiswa Seni Bina (Architecture) 2027 - PAM, Gamuda, SP Setia | MyScholar",
    title_bm: "Architecture Scholarships Malaysia 2027 - PAM, Gamuda, SP Setia | MyScholar",
    description: "Architecture is a long and costly course, and the scholarships for it are few and specific. The PAM awards, the developer foundations, and when each one ran last cycle.",
    description_bm: "Seni bina kursus yang panjang dan mahal, dan biasiswanya sedikit serta khusus. Anugerah PAM, yayasan pemaju, dan bila setiap satu berjalan kitaran lepas."
  },
  landing: {
    h1_en: "Architecture Scholarships in Malaysia",
    h1_bm: "Biasiswa Seni Bina di Malaysia",
    intro_en: "Architecture takes longer than most degrees. Part 1 and Part 2 together run about five years before you can even start logging experience for registration, and studio materials, printing and models add costs that fee tables never show. Scholarships that name architecture are few, so it pays to know exactly where they are. Pertubuhan Akitek Malaysia (PAM), the professional institute, runs two awards on MyScholar: the PAM Inovar Scholarship Award, which typically falls in the last quarter of the year, and the PAM AGROW Yayasan Canone Kianjoo award, which usually runs in the third quarter. Property developers are the other main source, because they hire architects. Yayasan Gamuda's scholarship closed on 30 April 2026 with the next cycle expected in 2027, the SP Setia Foundation runs an annual round around the second quarter, and the Eco World Foundation closed its 2026 round on 31 October. For study in Singapore, SUTD's ASEAN undergraduate scholarship covers its architecture and sustainable design programme. Most of these are for students already enrolled, so the first year often leans on general awards from JPA, MARA, the state foundations or the university itself.",
    intro_bm: "Seni bina ambil masa lebih lama daripada kebanyakan ijazah. Part 1 dan Part 2 bersama-sama kira-kira lima tahun sebelum anda boleh mula kumpul pengalaman untuk pendaftaran, dan bahan studio, cetakan serta model menambah kos yang tidak pernah muncul dalam jadual yuran. Biasiswa yang menyebut seni bina memang sedikit, jadi elok tahu betul-betul di mana ia berada. Pertubuhan Akitek Malaysia (PAM), institut profesionalnya, jalankan dua anugerah di MyScholar: PAM Inovar Scholarship Award, yang lazimnya jatuh pada suku akhir tahun, dan anugerah PAM AGROW Yayasan Canone Kianjoo, yang biasanya berjalan pada suku ketiga. Pemaju hartanah ialah sumber utama yang satu lagi, sebab mereka mengambil arkitek bekerja. Biasiswa Yayasan Gamuda tutup pada 30 April 2026 dengan kitaran seterusnya dijangka 2027, SP Setia Foundation ada pusingan tahunan sekitar suku kedua, dan Eco World Foundation tutup pusingan 2026 pada 31 Oktober. Untuk belajar di Singapura, biasiswa prasiswazah ASEAN SUTD meliputi program seni bina dan reka bentuk lestari. Kebanyakan ini untuk pelajar yang sudah mendaftar, jadi tahun pertama selalunya bergantung pada anugerah umum daripada JPA, MARA, yayasan negeri atau universiti sendiri.",
    cta_en: "See architecture scholarships",
    cta_bm: "Lihat biasiswa seni bina"
  }
},

{
  slug: "biasiswa-kejuruteraan-mekanikal-2027",
  type: "scholarship",
  cta_query: "mechanical",
  keywords: {
    primary: "mechanical engineering scholarship Malaysia 2027",
    primary_bm: "biasiswa kejuruteraan mekanikal 2027",
    longtail_en: ["scholarship for mechanical engineering students", "DRB-Hicom scholarship engineering", "Yayasan UEM scholarship engineering", "mechanical engineering diploma sponsorship"],
    longtail_bm: ["biasiswa pelajar kejuruteraan mekanikal", "biasiswa DRB-Hicom kejuruteraan", "biasiswa Yayasan UEM kejuruteraan", "tajaan diploma kejuruteraan mekanikal"]
  },
  meta: {
    title: "Biasiswa Kejuruteraan Mekanikal 2027 - Korporat, GLC & TVET | MyScholar",
    title_bm: "Mechanical Engineering Scholarships Malaysia 2027 - Corporate, GLC and TVET | MyScholar",
    description: "Mechanical is the broadest engineering field, and sponsors reflect that: automotive, construction, plantations and utilities all fund it. The records on MyScholar that name mechanical engineering.",
    description_bm: "Mekanikal ialah bidang kejuruteraan paling luas, dan penajanya pun begitu: automotif, pembinaan, perladangan dan utiliti semua membiayainya. Rekod di MyScholar yang menyebut kejuruteraan mekanikal."
  },
  landing: {
    h1_en: "Mechanical Engineering Scholarships in Malaysia",
    h1_bm: "Biasiswa Kejuruteraan Mekanikal di Malaysia",
    intro_en: "Mechanical engineering is the generalist's engineering degree, which is good news for funding: almost every industry that builds or runs machines sponsors it. On MyScholar the records that name it directly come from four directions. Automotive and industrial groups: DRB-Hicom opens annually after SPM results. Construction and infrastructure: Yayasan Gamuda closed on 30 April 2026, and Yayasan UEM's Wira scholarship ran 7 to 27 September 2026 with the next window expected around September 2027. Plantations: Yayasan KLK funds engineering alongside agriculture. Universities: UTHM's Vice Chancellor Scholarship and UTeM's Merit Award are offered each intake at two of the technical universities. If a diploma or skills route suits you better, Selangor's IKTISASS programme and BUDI PNB-TVET fund technical training through partner institutions. Beyond these, the big general sponsors such as JPA, MARA, PETRONAS and TNB all take mechanical engineering students under their engineering quotas, so search those too. Whichever you apply for, check that your programme is accredited by the Engineering Accreditation Council, because most sponsors and the Board of Engineers require it.",
    intro_bm: "Kejuruteraan mekanikal ialah ijazah kejuruteraan serba boleh, dan itu berita baik untuk pembiayaan: hampir setiap industri yang membina atau mengendalikan mesin menajanya. Di MyScholar, rekod yang menyebutnya secara terus datang dari empat arah. Kumpulan automotif dan perindustrian: DRB-Hicom dibuka setiap tahun selepas keputusan SPM. Pembinaan dan infrastruktur: Yayasan Gamuda tutup pada 30 April 2026, dan biasiswa Wira Yayasan UEM berjalan 7 hingga 27 September 2026 dengan tetingkap seterusnya dijangka sekitar September 2027. Perladangan: Yayasan KLK membiayai kejuruteraan di samping pertanian. Universiti: Biasiswa Naib Canselor UTHM dan Anugerah Merit UTeM ditawarkan setiap kemasukan di dua universiti teknikal. Kalau laluan diploma atau kemahiran lebih sesuai, program IKTISASS Selangor dan BUDI PNB-TVET membiayai latihan teknikal melalui institusi rakan. Selain itu, penaja umum yang besar seperti JPA, MARA, PETRONAS dan TNB semua mengambil pelajar kejuruteraan mekanikal di bawah kuota kejuruteraan mereka, jadi cari yang itu juga. Mana pun yang anda mohon, pastikan program anda diakreditasi oleh Majlis Akreditasi Kejuruteraan, kerana kebanyakan penaja dan Lembaga Jurutera mensyaratkannya.",
    cta_en: "See mechanical engineering scholarships",
    cta_bm: "Lihat biasiswa kejuruteraan mekanikal"
  }
},

{
  slug: "biasiswa-kejuruteraan-awam-2027",
  type: "scholarship",
  cta_query: "civil",
  keywords: {
    primary: "civil engineering scholarship Malaysia 2027",
    primary_bm: "biasiswa kejuruteraan awam 2027",
    longtail_en: ["scholarship for civil engineering students", "Gamuda scholarship civil engineering", "WCT scholarship", "IEM scholarship engineering students"],
    longtail_bm: ["biasiswa pelajar kejuruteraan awam", "biasiswa Gamuda kejuruteraan awam", "biasiswa WCT", "biasiswa IEM pelajar kejuruteraan"]
  },
  meta: {
    title: "Biasiswa Kejuruteraan Awam 2027 - Gamuda, UEM, WCT, IEM | MyScholar",
    title_bm: "Civil Engineering Scholarships Malaysia 2027 - Gamuda, UEM, WCT, IEM | MyScholar",
    description: "Civil engineering is funded mostly by the companies that build Malaysia's roads, rail and townships. Gamuda, Yayasan UEM, WCT, Eco World and the IEM award, with last cycle's dates.",
    description_bm: "Kejuruteraan awam dibiayai terutamanya oleh syarikat yang membina jalan, rel dan perbandaran Malaysia. Gamuda, Yayasan UEM, WCT, Eco World dan anugerah IEM, dengan tarikh kitaran lepas."
  },
  landing: {
    h1_en: "Civil Engineering Scholarships in Malaysia",
    h1_bm: "Biasiswa Kejuruteraan Awam di Malaysia",
    intro_en: "Look at who builds the highways, rail lines and townships, and you have found most of the civil engineering scholarships in the country. Contractors and developers sponsor students because they need graduate engineers on site. On MyScholar: Yayasan Gamuda's scholarship closed on 30 April 2026 and is expected again in 2027. Yayasan UEM's Wira scholarship ran for three weeks in September 2026. WCT Holdings opens annually and was closed at last check. The Eco World Foundation closed its 2026 round on 31 October. The Institution of Engineers Malaysia offers the IEM TT Chiam Scholarship for engineering students, and UTHM's Vice Chancellor Scholarship is available each intake at a university with a strong civil faculty. For skills and site supervision routes, CIDB funds construction training with intakes usually in the first half of the year. A practical point about these awards: several come with a period of service at the company, and for a civil engineer that is often a benefit, since site experience counts towards professional registration with the Board of Engineers. Read the bond terms, then decide.",
    intro_bm: "Lihat siapa yang membina lebuh raya, laluan rel dan perbandaran, dan anda sudah jumpa kebanyakan biasiswa kejuruteraan awam di negara ini. Kontraktor dan pemaju menaja pelajar kerana mereka perlukan jurutera siswazah di tapak. Di MyScholar: biasiswa Yayasan Gamuda tutup pada 30 April 2026 dan dijangka lagi pada 2027. Biasiswa Wira Yayasan UEM berjalan tiga minggu pada September 2026. WCT Holdings dibuka setiap tahun dan sedang tutup semasa semakan terakhir. Eco World Foundation tutup pusingan 2026 pada 31 Oktober. Institusi Jurutera Malaysia menawarkan IEM TT Chiam Scholarship untuk pelajar kejuruteraan, dan Biasiswa Naib Canselor UTHM ada setiap kemasukan di universiti yang kukuh fakulti awamnya. Untuk laluan kemahiran dan penyeliaan tapak, CIDB membiayai latihan pembinaan dengan kemasukan biasanya pada separuh pertama tahun. Satu perkara praktikal tentang anugerah ini: beberapa datang dengan tempoh perkhidmatan di syarikat, dan bagi jurutera awam itu selalunya satu kelebihan, sebab pengalaman tapak dikira untuk pendaftaran profesional dengan Lembaga Jurutera. Baca syarat ikatan, kemudian buat keputusan.",
    cta_en: "See civil engineering scholarships",
    cta_bm: "Lihat biasiswa kejuruteraan awam"
  }
},

{
  slug: "biasiswa-kejuruteraan-elektrik-elektronik-2027",
  type: "scholarship",
  cta_query: "electrical",
  keywords: {
    primary: "electrical and electronic engineering scholarship Malaysia 2027",
    primary_bm: "biasiswa kejuruteraan elektrik dan elektronik 2027",
    longtail_en: ["scholarship for electrical engineering students", "electronic engineering scholarship Malaysia", "E&E scholarship Penang", "electrical TVET sponsorship Malaysia"],
    longtail_bm: ["biasiswa pelajar kejuruteraan elektrik", "biasiswa kejuruteraan elektronik", "biasiswa E&E", "tajaan TVET elektrik malaysia"]
  },
  meta: {
    title: "Biasiswa Kejuruteraan Elektrik & Elektronik 2027 - Ijazah & TVET | MyScholar",
    title_bm: "Electrical and Electronic Engineering Scholarships Malaysia 2027 - Degree and TVET | MyScholar",
    description: "E&E is Malaysia's largest export industry, and funding for it runs from full degree scholarships to free skills training. The records on MyScholar that cover electrical and electronic study.",
    description_bm: "E&E ialah industri eksport terbesar Malaysia, dan pembiayaannya merangkumi biasiswa ijazah penuh hingga latihan kemahiran percuma. Rekod di MyScholar yang meliputi pengajian elektrik dan elektronik."
  },
  landing: {
    h1_en: "Electrical and Electronic Engineering Scholarships",
    h1_bm: "Biasiswa Kejuruteraan Elektrik dan Elektronik",
    intro_en: "Electrical and electronic engineering has more funded routes than almost any other field, because it has two front doors: the degree and the skills certificate. On the degree side, TNB's scholarship programmes are the obvious first search for power engineering, and the records on MyScholar that name electrical study include Yayasan Gamuda (closed 30 April 2026), Yayasan UEM's Wira scholarship (7 to 27 September 2026), Yayasan KLK, and the intake-based awards at UTHM and UTeM. For students aiming at research, MBZUAI in Abu Dhabi funds graduate study with a deadline around 15 December 2026 for the Fall 2027 intake. On the skills side the list is longer than most students expect. ILP has intakes in January, May and September. GIATMARA runs multiple intakes a year at more than 200 centres. IKBN has three intakes a year. CIDB funds construction-related electrical training, Selangor's IKTISASS and BUDI PNB-TVET sponsor technical courses, and MAIWP's Institut Kemahiran Baitulmal offers free training for asnaf and B40 students in the Federal Territories. A wireman or chargeman competency from this route is a licence to earn, not a second prize.",
    intro_bm: "Kejuruteraan elektrik dan elektronik ada lebih banyak laluan berbiaya daripada hampir mana-mana bidang lain, sebab ia ada dua pintu depan: ijazah dan sijil kemahiran. Di sebelah ijazah, program biasiswa TNB ialah carian pertama yang jelas untuk kejuruteraan kuasa, dan rekod di MyScholar yang menyebut pengajian elektrik termasuk Yayasan Gamuda (tutup 30 April 2026), biasiswa Wira Yayasan UEM (7 hingga 27 September 2026), Yayasan KLK, serta anugerah setiap kemasukan di UTHM dan UTeM. Bagi pelajar yang menyasarkan penyelidikan, MBZUAI di Abu Dhabi membiayai pengajian siswazah dengan tarikh tutup sekitar 15 Disember 2026 untuk kemasukan musim luruh 2027. Di sebelah kemahiran, senarainya lebih panjang daripada yang pelajar jangka. ILP ada kemasukan Januari, Mei dan September. GIATMARA jalankan beberapa kemasukan setahun di lebih 200 pusat. IKBN ada tiga kemasukan setahun. CIDB membiayai latihan elektrik berkaitan pembinaan, IKTISASS Selangor dan BUDI PNB-TVET menaja kursus teknikal, dan Institut Kemahiran Baitulmal MAIWP menawarkan latihan percuma untuk pelajar asnaf dan B40 di Wilayah Persekutuan. Kekompetenan pendawai atau penjaga jentera daripada laluan ini ialah lesen untuk mencari rezeki, bukan hadiah saguhati.",
    cta_en: "See electrical engineering scholarships",
    cta_bm: "Lihat biasiswa kejuruteraan elektrik"
  }
},

{
  slug: "biasiswa-marin-maritim-2027",
  type: "scholarship",
  cta_query: "marine",
  keywords: {
    primary: "marine and maritime scholarship Malaysia 2027",
    primary_bm: "biasiswa marin dan maritim 2027",
    longtail_en: ["ALAM cadet sponsorship", "MISC sponsorship programme", "marine engineering scholarship Malaysia", "nautical studies sponsorship Malaysia"],
    longtail_bm: ["tajaan kadet ALAM", "program tajaan MISC", "biasiswa kejuruteraan marin", "tajaan pengajian nautika malaysia"]
  },
  meta: {
    title: "Biasiswa Marin & Maritim 2027 - Tajaan Kadet ALAM, MISC, UMT | MyScholar",
    title_bm: "Marine and Maritime Scholarships Malaysia 2027 - ALAM Cadets, MISC, UMT | MyScholar",
    description: "Seafaring is one of the few careers where the industry pays for your training. ALAM cadet sponsorship, the MISC programme and marine science awards at UMT and UMS.",
    description_bm: "Pelayaran antara sedikit kerjaya di mana industri bayar latihan anda. Tajaan kadet ALAM, program MISC dan anugerah sains marin di UMT dan UMS."
  },
  landing: {
    h1_en: "Marine and Maritime Scholarships in Malaysia",
    h1_bm: "Biasiswa Marin dan Maritim di Malaysia",
    intro_en: "Students type marine into MyScholar meaning two quite different things, so this page covers both. The first is going to sea. Akademi Laut Malaysia (ALAM) in Melaka trains deck officers and marine engineers, and its Cadet Sponsorship Programme places cadets with shipping companies that pay for the training. MISC Berhad, the national shipping line, sponsors cadets through ALAM as well. Both take students on a rolling basis for August and December intakes, which means an SPM 2026 leaver can realistically aim for August 2027. Expect a medical and eyesight check, and for deck cadets a colour vision test, before any offer. The pay after qualifying is among the best available to diploma holders, and the trade-off is months away from home. The second meaning is marine science: biology, oceanography, fisheries, aquaculture. Universiti Malaysia Terengganu and Universiti Malaysia Sabah are the two public universities built around it, and both list merit and excellence scholarships at each intake. State scholarships in Sabah, Sarawak and Terengganu also fund these degrees. The MyJourney pages for marine engineer, deck officer and marine biologist show what each path looks like.",
    intro_bm: "Pelajar menaip marine di MyScholar dengan dua maksud yang agak berbeza, jadi halaman ini meliputi kedua-duanya. Yang pertama ialah bekerja di laut. Akademi Laut Malaysia (ALAM) di Melaka melatih pegawai dek dan jurutera marin, dan Program Tajaan Kadet ALAM menempatkan kadet dengan syarikat perkapalan yang membayar latihan. MISC Berhad, syarikat perkapalan nasional, juga menaja kadet melalui ALAM. Kedua-duanya ambil pelajar secara berterusan untuk kemasukan Ogos dan Disember, bermakna lepasan SPM 2026 boleh sasarkan Ogos 2027 secara realistik. Jangkakan pemeriksaan perubatan dan penglihatan, dan bagi kadet dek ujian buta warna, sebelum sebarang tawaran. Gaji selepas layak antara yang terbaik untuk pemegang diploma, dan tukar gantinya ialah berbulan-bulan jauh dari rumah. Maksud kedua ialah sains marin: biologi, oseanografi, perikanan, akuakultur. Universiti Malaysia Terengganu dan Universiti Malaysia Sabah ialah dua universiti awam yang dibina di sekitarnya, dan kedua-duanya senaraikan biasiswa merit dan kecemerlangan setiap kemasukan. Biasiswa negeri di Sabah, Sarawak dan Terengganu juga membiayai ijazah ini. Halaman MyJourney untuk jurutera marin, pegawai dek dan ahli biologi marin tunjukkan rupa setiap laluan.",
    cta_en: "See marine and maritime sponsorships",
    cta_bm: "Lihat tajaan marin dan maritim"
  }
},

{
  slug: "biasiswa-kewangan-perbankan-2027",
  type: "scholarship",
  cta_query: "banking",
  keywords: {
    primary: "finance and banking scholarship Malaysia 2027",
    primary_bm: "biasiswa kewangan dan perbankan 2027",
    longtail_en: ["bank scholarship Malaysia 2027", "finance degree scholarship Malaysia", "Securities Commission scholarship", "Islamic finance scholarship Malaysia"],
    longtail_bm: ["biasiswa bank malaysia 2027", "biasiswa ijazah kewangan", "biasiswa Suruhanjaya Sekuriti", "biasiswa kewangan Islam malaysia"]
  },
  meta: {
    title: "Biasiswa Kewangan & Perbankan 2027 - Senarai Bank & Pengawal Selia | MyScholar",
    title_bm: "Finance and Banking Scholarships Malaysia 2027 - Banks and Regulators | MyScholar",
    description: "Banks are among Malaysia's most reliable scholarship providers. Bank Negara, Maybank, CIMB, RHB, Public Bank, Hong Leong, the Securities Commission and more, with last cycle's windows.",
    description_bm: "Bank antara penyedia biasiswa paling konsisten di Malaysia. Bank Negara, Maybank, CIMB, RHB, Public Bank, Hong Leong, Suruhanjaya Sekuriti dan lain-lain, dengan tetingkap kitaran lepas."
  },
  landing: {
    h1_en: "Finance and Banking Scholarships in Malaysia",
    h1_bm: "Biasiswa Kewangan dan Perbankan di Malaysia",
    intro_en: "Banking is the most crowded corner of the MyScholar directory, and that is useful, because the windows are spread through the first half of the year instead of landing on one week. Going by last cycle: Maybank's local and overseas scholarships ran March to April. The Securities Commission ran March to May. Bank Negara's Kijang scholarships closed on 26 April 2026 and CIMB's ASEAN Scholarship on 25 April. Hong Leong Foundation closed in May, as did Bank Pembangunan's BAGUS scholarship. Yayasan Bank Rakyat's BRIGHT programme ran April to June, Standard Chartered around April to June, and RHB Foundation's xCEL from May to July. Public Bank's Tan Sri Teh Hong Piow Legacy Scholarship took applications from 1 June to 31 July, and OCBC closed on 30 June. Later in the year, Great Eastern closed on 1 September. Yayasan Bursa Malaysia and MIDF also fund finance students. You do not need to be studying finance for most of these. Banks sponsor accounting, economics, law, actuarial science, IT and data too. What they do share is a preference for students who can explain why they want to work in the industry.",
    intro_bm: "Perbankan ialah sudut paling padat dalam direktori MyScholar, dan itu berguna, sebab tetingkapnya tersebar sepanjang separuh pertama tahun, bukan jatuh serentak dalam satu minggu. Berdasarkan kitaran lepas: biasiswa Maybank dalam dan luar negara berjalan Mac hingga April. Suruhanjaya Sekuriti berjalan Mac hingga Mei. Biasiswa Kijang Bank Negara tutup pada 26 April 2026 dan CIMB ASEAN Scholarship pada 25 April. Hong Leong Foundation tutup pada Mei, begitu juga biasiswa BAGUS Bank Pembangunan. Program BRIGHT Yayasan Bank Rakyat berjalan April hingga Jun, Standard Chartered sekitar April hingga Jun, dan xCEL RHB Foundation dari Mei hingga Julai. Tan Sri Teh Hong Piow Legacy Scholarship Public Bank terima permohonan dari 1 Jun hingga 31 Julai, dan OCBC tutup pada 30 Jun. Lewat sedikit dalam tahun, Great Eastern tutup pada 1 September. Yayasan Bursa Malaysia dan MIDF juga membiayai pelajar kewangan. Anda tidak perlu belajar kewangan untuk kebanyakan ini. Bank menaja perakaunan, ekonomi, undang-undang, sains aktuari, IT dan data juga. Persamaan mereka ialah kecenderungan kepada pelajar yang boleh terangkan sebab mahu bekerja dalam industri ini.",
    cta_en: "See banking and finance scholarships",
    cta_bm: "Lihat biasiswa perbankan dan kewangan"
  }
},

{
  slug: "biasiswa-sains-komputer-2027",
  type: "scholarship",
  cta_query: "computer science",
  keywords: {
    primary: "computer science scholarship Malaysia 2027",
    primary_bm: "biasiswa sains komputer 2027",
    longtail_en: ["scholarship for computer science students Malaysia", "Generation Google scholarship Malaysia", "software engineering scholarship Malaysia", "AI scholarship for Malaysians"],
    longtail_bm: ["biasiswa pelajar sains komputer", "biasiswa Generation Google malaysia", "biasiswa kejuruteraan perisian", "biasiswa AI untuk rakyat malaysia"]
  },
  meta: {
    title: "Biasiswa Sains Komputer 2027 - Korporat, Universiti & AI | MyScholar",
    title_bm: "Computer Science Scholarships Malaysia 2027 - Corporate, University and AI | MyScholar",
    description: "Computer science is searched on MyScholar every week. The records that name it: Generali, Yayasan UEM, Eco World, Generation Google for women, MBZUAI for AI, and university awards.",
    description_bm: "Sains komputer dicari di MyScholar setiap minggu. Rekod yang menyebutnya: Generali, Yayasan UEM, Eco World, Generation Google untuk wanita, MBZUAI untuk AI, dan anugerah universiti."
  },
  landing: {
    h1_en: "Computer Science Scholarships in Malaysia",
    h1_bm: "Biasiswa Sains Komputer di Malaysia",
    intro_en: "Computer science shows up in MyScholar searches every week, and the honest picture is this: few scholarships are reserved for it, but a great many accept it. The records that name computer science directly are a mixed group. Generali Malaysia's Volare Scholarship runs March to April each year. Yayasan UEM's Wira scholarship opened 7 to 27 September 2026. The Eco World Foundation closed on 31 October 2026. AEON Credit's sponsorship is selected through UM, UPM and USM, so you apply through the university's financial aid office. Yayasan JCorp opens annually for Johor students. For women in computing, the Generation Google Scholarship for Asia Pacific opens mid-year with a deadline that is typically in August. At university level, Heriot-Watt Malaysia and Al-Bukhary International University offer awards with each intake. For postgraduate AI, MBZUAI in Abu Dhabi closes around 15 December 2026 for Fall 2027. Then widen the search. The banks, the telcos, Khazanah, PETRONAS, JPA and MARA all fund computing students under technology or digital quotas, and their awards are larger. Search by provider as well as by field.",
    intro_bm: "Sains komputer muncul dalam carian MyScholar setiap minggu, dan gambaran jujurnya begini: sedikit biasiswa yang dikhaskan untuknya, tetapi sangat banyak yang menerimanya. Rekod yang menyebut sains komputer secara terus ialah kumpulan yang bercampur. Volare Scholarship Generali Malaysia berjalan Mac hingga April setiap tahun. Biasiswa Wira Yayasan UEM dibuka 7 hingga 27 September 2026. Eco World Foundation tutup pada 31 Oktober 2026. Tajaan AEON Credit dipilih melalui UM, UPM dan USM, jadi anda memohon melalui pejabat bantuan kewangan universiti. Yayasan JCorp dibuka setiap tahun untuk pelajar Johor. Untuk wanita dalam pengkomputeran, Generation Google Scholarship bagi Asia Pasifik dibuka pertengahan tahun dengan tarikh tutup lazimnya pada Ogos. Di peringkat universiti, Heriot-Watt Malaysia dan Al-Bukhary International University menawarkan anugerah setiap kemasukan. Untuk AI pascasiswazah, MBZUAI di Abu Dhabi tutup sekitar 15 Disember 2026 bagi kemasukan musim luruh 2027. Kemudian luaskan carian. Bank, syarikat telekomunikasi, Khazanah, PETRONAS, JPA dan MARA semua membiayai pelajar pengkomputeran di bawah kuota teknologi atau digital, dan anugerah mereka lebih besar. Cari ikut penyedia, bukan ikut bidang sahaja.",
    cta_en: "See computer science scholarships",
    cta_bm: "Lihat biasiswa sains komputer"
  }
},

{
  slug: "biasiswa-komunikasi-media-2027",
  type: "scholarship",
  cta_query: "communication",
  keywords: {
    primary: "mass communication and media scholarship Malaysia 2027",
    primary_bm: "biasiswa komunikasi dan media 2027",
    longtail_en: ["mass communication scholarship Malaysia", "journalism scholarship Malaysia", "Astro scholarship award", "MCMC scholarship Malaysia"],
    longtail_bm: ["biasiswa komunikasi massa", "biasiswa kewartawanan malaysia", "biasiswa Astro", "biasiswa MCMC malaysia"]
  },
  meta: {
    title: "Biasiswa Komunikasi & Media 2027 - Astro, The Star, MCMC | MyScholar",
    title_bm: "Communication and Media Scholarships Malaysia 2027 - Astro, The Star, MCMC | MyScholar",
    description: "Media houses and the communications regulator fund communication students. Astro, The Star Education Fund, Sin Chew, MCMC and university awards, with the windows from last cycle.",
    description_bm: "Syarikat media dan pengawal selia komunikasi membiayai pelajar komunikasi. Astro, The Star Education Fund, Sin Chew, MCMC dan anugerah universiti, dengan tetingkap kitaran lepas."
  },
  landing: {
    h1_en: "Communication and Media Scholarships in Malaysia",
    h1_bm: "Biasiswa Komunikasi dan Media di Malaysia",
    intro_en: "Mass communication is one of the most popular courses in the country and one of the least sponsored, so it helps to know where the money actually is. Start with the media houses. The Astro Scholarship Award typically opens May to June. The Star Education Fund partners with private colleges and asked for applications within two weeks of SPM results, with a July round for STPM leavers. Sin Chew Daily's Education Fund closed its SPM route on 14 April 2026. Next, the regulator: the Malaysian Communications and Multimedia Commission runs the MCMC LEGASI and MCMC CARE scholarships on an annual cycle, announced through its academy page. Among universities, Sunway's Art and Design Scholarship has interview rounds in early April and early September, and BERJAYA University College awards scholarships and bursaries with each intake. If none of those fit, the general sponsors still apply: state foundations, MARA and university entrance awards fund communication degrees like any other. One thing sets this field apart. Selection panels ask to see work, so a portfolio of writing, video or campaign pieces often counts for more than one extra A.",
    intro_bm: "Komunikasi massa antara kursus paling popular di negara ini dan antara yang paling kurang ditaja, jadi elok tahu di mana wangnya sebenarnya. Mula dengan syarikat media. Astro Scholarship Award lazimnya dibuka Mei hingga Jun. The Star Education Fund bekerjasama dengan kolej swasta dan minta permohonan dalam masa dua minggu dari keputusan SPM, dengan pusingan Julai untuk lepasan STPM. Tabung Pendidikan Sin Chew Daily tutup laluan SPM pada 14 April 2026. Seterusnya, pengawal selia: Suruhanjaya Komunikasi dan Multimedia Malaysia jalankan biasiswa MCMC LEGASI dan MCMC CARE dalam kitaran tahunan, diumumkan melalui laman akademinya. Dalam kalangan universiti, Art and Design Scholarship Sunway ada pusingan temuduga awal April dan awal September, dan BERJAYA University College beri biasiswa serta dermasiswa setiap kemasukan. Kalau tiada yang sesuai, penaja umum masih terpakai: yayasan negeri, MARA dan anugerah kemasukan universiti membiayai ijazah komunikasi seperti kursus lain. Satu perkara membezakan bidang ini. Panel pemilihan minta lihat hasil kerja, jadi portfolio penulisan, video atau kempen selalunya lebih bernilai daripada satu A tambahan.",
    cta_en: "See communication scholarships",
    cta_bm: "Lihat biasiswa komunikasi"
  }
},

{
  slug: "biasiswa-ekonomi-2027",
  type: "scholarship",
  cta_query: "economics",
  keywords: {
    primary: "economics scholarship Malaysia 2027",
    primary_bm: "biasiswa ekonomi 2027",
    longtail_en: ["scholarship for economics students Malaysia", "Bursa Malaysia scholarship", "Securities Commission scholarship economics", "YTL LSE scholarship Malaysia"],
    longtail_bm: ["biasiswa pelajar ekonomi", "biasiswa Bursa Malaysia", "biasiswa Suruhanjaya Sekuriti ekonomi", "biasiswa YTL LSE malaysia"]
  },
  meta: {
    title: "Biasiswa Ekonomi 2027 - Pengawal Selia, Bank & Luar Negara | MyScholar",
    title_bm: "Economics Scholarships Malaysia 2027 - Regulators, Banks and Overseas | MyScholar",
    description: "Economics graduates are hired by regulators, banks and policy bodies, and those are the sponsors. Bank Negara, the Securities Commission, Bursa Malaysia, Standard Chartered and overseas awards.",
    description_bm: "Graduan ekonomi diambil bekerja oleh pengawal selia, bank dan badan dasar, dan merekalah penajanya. Bank Negara, Suruhanjaya Sekuriti, Bursa Malaysia, Standard Chartered dan anugerah luar negara."
  },
  landing: {
    h1_en: "Economics Scholarships in Malaysia",
    h1_bm: "Biasiswa Ekonomi di Malaysia",
    intro_en: "An economics degree leads to a short list of employers in Malaysia: the central bank, the capital market regulators, commercial banks, insurers and the policy side of government. The scholarships come from the same list. Bank Negara's Kijang scholarships are the best known and closed on 26 April 2026. The Securities Commission Malaysia Scholarship ran March to May. Yayasan Bursa Malaysia funds students in fields the exchange needs. Standard Chartered's scholarship ran around April to June, MNRB's fund has had windows in February and August, and Agrobank's Scholarship Award Programme asked for a CGPA of 3.50 on the degree route. AEON Credit sponsors economics students through UM, UPM and USM. For study abroad, SMU's ASEAN Undergraduate Scholarship in Singapore covers its economics school, and the YTL Malaysian Scholarship Programme sent its first nine scholars to the London School of Economics in September 2026, with no public application window published at last check. Postgraduates have the Khazanah-CIMB Islamic finance award and the Islamic Development Bank's programme, which closes in January. Most of these want to see mathematics as well as interest, so keep your Additional Mathematics and statistics grades strong.",
    intro_bm: "Ijazah ekonomi membawa kepada senarai majikan yang pendek di Malaysia: bank pusat, pengawal selia pasaran modal, bank perdagangan, syarikat insurans dan bahagian dasar kerajaan. Biasiswanya pun datang daripada senarai yang sama. Biasiswa Kijang Bank Negara paling dikenali dan tutup pada 26 April 2026. Securities Commission Malaysia Scholarship berjalan Mac hingga Mei. Yayasan Bursa Malaysia membiayai pelajar dalam bidang yang bursa perlukan. Biasiswa Standard Chartered berjalan sekitar April hingga Jun, tabung MNRB pernah ada tetingkap pada Februari dan Ogos, dan Scholarship Award Programme Agrobank minta PNGK 3.50 untuk laluan ijazah. AEON Credit menaja pelajar ekonomi melalui UM, UPM dan USM. Untuk belajar di luar negara, ASEAN Undergraduate Scholarship SMU di Singapura meliputi sekolah ekonominya, dan YTL Malaysian Scholarship Programme menghantar sembilan penerima pertama ke London School of Economics pada September 2026, tanpa tetingkap permohonan awam diumumkan setakat semakan terakhir. Pelajar pascasiswazah ada anugerah kewangan Islam Khazanah-CIMB dan program Bank Pembangunan Islam, yang tutup pada Januari. Kebanyakan ini mahu lihat kekuatan matematik di samping minat, jadi jaga gred Matematik Tambahan dan statistik anda.",
    cta_en: "See economics scholarships",
    cta_bm: "Lihat biasiswa ekonomi"
  }
},

{
  slug: "biasiswa-uia-iium-2027",
  type: "scholarship",
  cta_query: "IIUM",
  keywords: {
    primary: "IIUM scholarship 2027",
    primary_bm: "biasiswa UIA 2027",
    longtail_en: ["UIAM scholarship for students", "IIUM Ummatic scholarship", "financial aid IIUM students", "scholarship for UIA undergraduates"],
    longtail_bm: ["biasiswa UIAM untuk pelajar", "biasiswa Ummatic UIA", "bantuan kewangan pelajar UIA", "biasiswa prasiswazah UIA"]
  },
  meta: {
    title: "Biasiswa UIA (IIUM) 2027 - Ummatic, AIA Public Takaful & Lain-lain | MyScholar",
    title_bm: "IIUM Scholarships 2027 - Ummatic, AIA Public Takaful and More | MyScholar",
    description: "Studying at IIUM or about to? The awards on MyScholar open to UIA students: the IIUM Ummatic Scholarship each semester, the AIA Public Takaful programme, and corporate awards that name IIUM.",
    description_bm: "Belajar di UIA atau bakal masuk? Anugerah di MyScholar yang terbuka kepada pelajar UIA: IIUM Ummatic Scholarship setiap semester, program AIA Public Takaful, dan anugerah korporat yang menyebut UIA."
  },
  landing: {
    h1_en: "Scholarships for IIUM Students",
    h1_bm: "Biasiswa Untuk Pelajar UIA",
    intro_en: "The International Islamic University Malaysia has its own funding routes, and students usually find out about them from a senior rather than a website. Here they are in one place. The IIUM Ummatic Scholarship is the university's own award, announced each semester by the Finance Division, so the habit to build is checking that page at the start of every term. The AIA Public Takaful Penyala Harapan Scholarship began with IIUM: its first cohort closed on 18 February 2026, and in September 2026 the programme was expanded to RM4.8 million in total with UM added alongside IIUM. Applications run through the universities, and the next intake was expected in late 2026 or early 2027. Maybank's scholarship for local universities, which ran March to April, lists IIUM among its eligible institutions. Architecture students at the Kulliyyah of Architecture and Environmental Design can look at the PAM Inovar award. Beyond those, IIUM students qualify for the same broad pool as anyone at a public university: JPA, MARA, state foundations and the zakat bodies, several of which give priority to Islamic studies and Shariah programmes.",
    intro_bm: "Universiti Islam Antarabangsa Malaysia ada laluan pembiayaan sendiri, dan pelajar biasanya tahu daripada senior, bukan daripada laman web. Ini semuanya di satu tempat. IIUM Ummatic Scholarship ialah anugerah universiti sendiri, diumumkan setiap semester oleh Bahagian Kewangan, jadi tabiat yang perlu dibina ialah semak laman itu pada awal setiap semester. Biasiswa AIA Public Takaful Penyala Harapan bermula dengan UIA: kohort pertamanya tutup pada 18 Februari 2026, dan pada September 2026 program ini diperluas kepada jumlah RM4.8 juta dengan UM ditambah bersama UIA. Permohonan dibuat melalui universiti, dan kemasukan seterusnya dijangka hujung 2026 atau awal 2027. Biasiswa Maybank untuk universiti tempatan, yang berjalan Mac hingga April, menyenaraikan UIA antara institusi yang layak. Pelajar seni bina di Kulliyyah Seni Bina dan Reka Bentuk Alam Sekitar boleh lihat anugerah PAM Inovar. Selain itu, pelajar UIA layak untuk kumpulan umum yang sama seperti pelajar universiti awam lain: JPA, MARA, yayasan negeri dan badan zakat, yang beberapa daripadanya beri keutamaan kepada program pengajian Islam dan Syariah.",
    cta_en: "See scholarships that name IIUM",
    cta_bm: "Lihat biasiswa yang menyebut UIA"
  }
},

{
  slug: "pinjaman-pelajaran-boleh-ubah-2027",
  type: "scholarship",
  cta_query: "pinjaman",
  keywords: {
    primary: "convertible education loan Malaysia 2027",
    primary_bm: "pinjaman pelajaran boleh ubah 2027",
    longtail_en: ["study loan other than PTPTN", "state education loan Malaysia", "loan that converts to scholarship", "Yayasan Terengganu convertible loan"],
    longtail_bm: ["pinjaman pelajaran selain PTPTN", "pinjaman pendidikan negeri", "pinjaman yang ditukar jadi biasiswa", "pinjaman boleh ubah Yayasan Terengganu"]
  },
  meta: {
    title: "Pinjaman Pelajaran Boleh Ubah 2027 - Selain PTPTN, Ikut Negeri | MyScholar",
    title_bm: "Convertible Education Loans Malaysia 2027 - Beyond PTPTN, State by State | MyScholar",
    description: "A convertible loan becomes a scholarship if your results are good enough. The state and federal schemes on MyScholar, from Terengganu and Selangor to the JPA-MARA programme.",
    description_bm: "Pinjaman boleh ubah bertukar jadi biasiswa kalau keputusan anda cukup baik. Skim negeri dan persekutuan di MyScholar, dari Terengganu dan Selangor hingga program JPA-MARA."
  },
  landing: {
    h1_en: "Convertible Education Loans: The Scholarship You Earn Later",
    h1_bm: "Pinjaman Boleh Ubah: Biasiswa Yang Diperoleh Kemudian",
    intro_en: "Missing out on a scholarship does not leave PTPTN as the only option. A convertible loan, pinjaman boleh ubah, starts as a loan and is written off in part or in full if you graduate with good enough results. The terms differ by provider, so read each one, but the idea is the same: your CGPA decides how much you repay. On MyScholar the state schemes include Yayasan Terengganu's Pinjaman Boleh Ubah, which opens around early April each year for about two weeks, and Selangor's Peduli Siswa PBUDN, whose windows are announced on the state education fund portal. Yayasan Pahang's education loan has two sessions a year, January and July. Penang's state loan and Yayasan Perak's student incentive are open throughout the year. Sarawak, Kelantan, Negeri Sembilan and Yayasan Selangor run their own loans, mostly for students born or resident in the state. At federal level, the JPA-MARA programme opens for roughly two weeks in April. For skills courses there is PTPK, and the KWBTSM study loan takes online applications with an interview in Kuala Lumpur. Nearly all of these ask for an offer letter first.",
    intro_bm: "Tidak dapat biasiswa tidak bermakna PTPTN satu-satunya pilihan. Pinjaman boleh ubah bermula sebagai pinjaman dan dihapus kira sebahagian atau sepenuhnya kalau anda tamat dengan keputusan yang cukup baik. Syaratnya berbeza ikut penyedia, jadi baca setiap satu, tetapi ideanya sama: PNGK anda menentukan berapa banyak perlu dibayar balik. Di MyScholar, skim negeri termasuk Pinjaman Boleh Ubah Yayasan Terengganu, yang dibuka sekitar awal April setiap tahun selama kira-kira dua minggu, dan Peduli Siswa PBUDN Selangor, yang tetingkapnya diumumkan di portal dana pendidikan negeri. Pinjaman pendidikan Yayasan Pahang ada dua sesi setahun, Januari dan Julai. Pinjaman negeri Pulau Pinang dan insentif siswa Yayasan Perak dibuka sepanjang tahun. Sarawak, Kelantan, Negeri Sembilan dan Yayasan Selangor jalankan pinjaman sendiri, kebanyakannya untuk pelajar yang lahir atau bermastautin di negeri itu. Di peringkat persekutuan, program JPA-MARA dibuka kira-kira dua minggu pada April. Untuk kursus kemahiran ada PTPK, dan pinjaman pelajaran KWBTSM terima permohonan dalam talian dengan temuduga di Kuala Lumpur. Hampir semuanya minta surat tawaran dahulu.",
    cta_en: "See education loans on MyScholar",
    cta_bm: "Lihat pinjaman pelajaran di MyScholar"
  }
},

{
  slug: "biasiswa-syarikat-korporat-kurang-dikenali-2027",
  type: "scholarship",
  cta_query: "corporate",
  keywords: {
    // v8 builder: one directory search per pill, in the same order as the longtails,
    // so each pill opens the record it names instead of a zero-result phrase search.
    pill_q_en: ["Genting", "IOI", "FGV", "Agrobank", "AEON", "Boustead", "IJM", "Astro"],
    pill_q_bm: ["Genting", "IOI", "FGV", "Agrobank", "AEON", "Boustead", "IJM", "Astro"],
    primary: "lesser known corporate scholarships Malaysia 2027",
    primary_bm: "biasiswa korporat kurang dikenali 2027",
    longtail_en: ["Genting scholarship award", "IOI Foundation scholarship", "FGV scholarship programme", "Agrobank scholarship award", "AEON Credit scholarship", "Boustead scholarship", "IJM scholarship", "Astro scholarship award"],
    longtail_bm: ["biasiswa Genting Malaysia", "biasiswa Yayasan IOI", "biasiswa FGV", "biasiswa Agrobank", "biasiswa AEON Credit", "biasiswa Boustead", "biasiswa IJM", "biasiswa Astro"]
  },
  meta: {
    title: "Biasiswa Korporat Kurang Dikenali 2027 - Genting, IOI, FGV, Agrobank | MyScholar",
    title_bm: "Lesser Known Corporate Scholarships Malaysia 2027 - Genting, IOI, FGV, Agrobank | MyScholar",
    description: "Everyone applies to PETRONAS and Khazanah. Fewer apply to Genting, IOI, FGV, Agrobank, AEON Credit, Astro, IJM and Boustead. Nine corporate awards with shorter queues.",
    description_bm: "Semua orang mohon PETRONAS dan Khazanah. Lebih sedikit yang mohon Genting, IOI, FGV, Agrobank, AEON Credit, Astro, IJM dan Boustead. Sembilan anugerah korporat dengan barisan lebih pendek."
  },
  landing: {
    h1_en: "Corporate Scholarships Fewer Students Apply For",
    h1_bm: "Biasiswa Korporat Yang Kurang Dimohon",
    intro_en: "The famous scholarships draw thousands of applications each. The ones on this page are just as real, and far fewer students think to look for them. Genting Malaysia's Scholarship Award closed its 2026 round on 20 August, with the next expected to open around May 2027. The IOI Foundation says its next window opens in April 2027, for bachelor's degree study in Malaysia. FGV Holdings opens each year after SPM results. Agrobank's Scholarship Award Programme takes applicants aged 18 to 23, with a degree route at CGPA 3.50 and an asasi or matriculation route at SPM 6A 2B. AEON Credit's sponsorship is awarded through UM, UPM and USM, so the application goes to your university's financial aid office. The Astro Scholarship Award typically opens May to June. IJM Corporation and Boustead Holdings both run annual programmes with dates that vary. And Bank Simpanan Nasional's MyRinggit education financing is a loan you can apply for at any time. Each of these is one tap away in the pills below. A smaller applicant pool does not mean a lower bar, but it does improve the odds for a well prepared application.",
    intro_bm: "Biasiswa yang terkenal menarik beribu-ribu permohonan setiap satu. Yang ada di halaman ini sama sahih, cuma jauh lebih sedikit pelajar yang terfikir untuk mencarinya. Genting Malaysia Scholarship Award tutup pusingan 2026 pada 20 Ogos, dengan pusingan seterusnya dijangka dibuka sekitar Mei 2027. IOI Foundation menyatakan tetingkap seterusnya dibuka pada April 2027, untuk pengajian ijazah sarjana muda di Malaysia. FGV Holdings dibuka setiap tahun selepas keputusan SPM. Scholarship Award Programme Agrobank ambil pemohon berumur 18 hingga 23, dengan laluan ijazah pada PNGK 3.50 dan laluan asasi atau matrikulasi pada SPM 6A 2B. Tajaan AEON Credit diberi melalui UM, UPM dan USM, jadi permohonan dihantar ke pejabat bantuan kewangan universiti anda. Astro Scholarship Award lazimnya dibuka Mei hingga Jun. IJM Corporation dan Boustead Holdings kedua-duanya ada program tahunan dengan tarikh yang berubah-ubah. Dan pembiayaan pendidikan MyRinggit Bank Simpanan Nasional ialah pinjaman yang boleh dimohon bila-bila masa. Setiap satu hanya satu ketikan dalam pautan di bawah. Kumpulan pemohon yang lebih kecil tidak bermakna syarat lebih rendah, tetapi ia menambah peluang bagi permohonan yang disediakan dengan baik.",
    cta_en: "Browse all corporate scholarships",
    cta_bm: "Lihat semua biasiswa korporat"
  }
}

];
