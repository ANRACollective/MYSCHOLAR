/**
 * JACK Wave 22 - 2026-11-30
 * 12 scholarship pages for the SPM 2026 results season. Built in December so they are
 * indexed before results day. Every date below is from a source checked on 2026-11-30:
 *  - SPM 2026 written papers run 23 Nov to 17 Dec 2026 (KPM statement, Aug 2026).
 *  - SPM 2025 results were released 31 March 2026. The SPM 2026 results date is NOT announced yet.
 *  - UPUOnline 2026/2027 for SPM leavers ran 29 Jan to 12 Apr 2026, update phase 4 to 12 Apr,
 *    offers announced 22 May 2026 (KPT). The 2027/2028 dates are NOT announced yet.
 *  - Provider windows are the deadline_text values on the live scholarships table.
 * Copy never states a 2027 date as fact unless the provider has published it.
 *
 * Demand evidence (search_logs, 90 days to 2026-11-30): mara 111, tesp 68, jpa 37, lepasan 18,
 * "mara scholarship 2027" 10 searches with 10 zero-results, petronas 6, khazanah 5 + yayasan khazanah 6,
 * lepasan stpm 7, foundation 6, spm 7.
 *
 * Slug collision check: all 12 clean vs manifest (585 slugs).
 * Writing rules: no em dashes, plain hyphens only. Natural BM, not translated EN.
 */

module.exports = [

{
  slug: "biasiswa-lepasan-spm-2027",
  type: "scholarship",
  cta_query: "SPM",
  keywords: {
    primary: "scholarships for SPM leavers 2027",
    primary_bm: "biasiswa lepasan SPM 2027",
    longtail_en: ["scholarship after SPM 2026 results", "SPM leavers scholarship list 2027", "which scholarships open after SPM results", "scholarship for SPM 2026 candidates"],
    longtail_bm: ["biasiswa selepas keputusan SPM 2026", "senarai biasiswa lepasan SPM 2027", "biasiswa dibuka selepas keputusan SPM", "biasiswa calon SPM 2026"]
  },
  meta: {
    title: "Biasiswa Lepasan SPM 2027 - Senarai, Bila Buka & Cara Sedia | MyScholar",
    title_bm: "Scholarships for SPM Leavers 2027 - The List, the Windows and How to Prepare | MyScholar",
    description: "Finished SPM 2026? Most scholarships for SPM leavers open in the weeks around results day and close fast. Which ones, in what order, and what to have ready before the slip arrives.",
    description_bm: "Baru habis SPM 2026? Kebanyakan biasiswa lepasan SPM dibuka dalam minggu-minggu sekitar hari keputusan dan tutup cepat. Yang mana, ikut turutan apa, dan apa perlu sedia sebelum slip sampai."
  },
  landing: {
    h1_en: "Scholarships for SPM Leavers 2027",
    h1_bm: "Biasiswa Lepasan SPM 2027",
    intro_en: "SPM 2026 written papers end on 17 December, and then comes the wait. The results date has not been announced yet. For reference, SPM 2025 results came out on 31 March 2026, so plan as if you have about three months. That matters because the scholarship season for SPM leavers is short and it bunches up around results day. Last cycle the PETRONAS sponsorship, Maybank, Shell and Maxis windows ran March to April, Bank Negara's Kijang scholarships closed on 26 April, Yayasan Tunku Abdul Rahman closed on 8 April, and The Star Education Fund and the Jeffrey Cheah Foundation each gave about two weeks from results. MARA's TESP followed in May to June. Some providers shortlist on trial or forecast results, so do not wait for the slip to start reading requirements. What to do in the gap: fill in UPUOnline when it opens, get your co-curricular certificates scanned, ask a teacher for a reference before school gets busy, and draft one personal statement you can adapt. The list below shows every scholarship on MyScholar that accepts SPM leavers, with last cycle's windows.",
    intro_bm: "Kertas bertulis SPM 2026 tamat pada 17 Disember, kemudian bermulalah tempoh menunggu. Tarikh keputusan belum diumumkan. Sebagai rujukan, keputusan SPM 2025 keluar pada 31 Mac 2026, jadi rancang seolah-olah anda ada kira-kira tiga bulan. Ini penting sebab musim biasiswa lepasan SPM pendek dan bertumpu sekitar hari keputusan. Kitaran lepas, tajaan PETRONAS, Maybank, Shell dan Maxis dibuka Mac hingga April, biasiswa Kijang Bank Negara tutup 26 April, Yayasan Tunku Abdul Rahman tutup 8 April, manakala The Star Education Fund dan Jeffrey Cheah Foundation masing-masing beri kira-kira dua minggu dari hari keputusan. TESP MARA menyusul pada Mei hingga Jun. Ada penyedia yang buat senarai pendek guna keputusan percubaan, jadi jangan tunggu slip baru nak baca syarat. Apa boleh dibuat sementara menunggu: isi UPUOnline bila dibuka, imbas sijil kokurikulum, minta surat sokongan daripada guru sebelum sekolah sibuk, dan tulis satu pernyataan peribadi yang boleh diubah suai. Senarai di bawah tunjukkan semua biasiswa di MyScholar yang terima lepasan SPM, bersama tetingkap kitaran lepas.",
    cta_en: "See scholarships that accept SPM leavers",
    cta_bm: "Lihat biasiswa yang terima lepasan SPM"
  }
},

{
  slug: "keputusan-spm-2026-apa-seterusnya",
  type: "scholarship",
  cta_query: "",
  keywords: {
    primary: "after SPM 2026 results what next",
    primary_bm: "keputusan SPM 2026 apa seterusnya",
    longtail_en: ["what to do after SPM results", "SPM 2026 results date", "options after SPM Malaysia 2027", "first week after SPM results checklist"],
    longtail_bm: ["apa nak buat lepas keputusan SPM", "tarikh keputusan SPM 2026", "pilihan selepas SPM 2027", "senarai semak minggu pertama lepas keputusan SPM"]
  },
  meta: {
    title: "Keputusan SPM 2026: Apa Seterusnya - Biasiswa, UPU & Minggu Pertama | MyScholar",
    title_bm: "SPM 2026 Results: What Next - Scholarships, UPU and the First Week | MyScholar",
    description: "The first two weeks after SPM results decide more than most students realise. A plain order of work: update UPUOnline, apply for the short-window scholarships, then compare your study routes.",
    description_bm: "Dua minggu pertama selepas keputusan SPM menentukan lebih banyak daripada yang pelajar sangka. Turutan kerja yang mudah: kemas kini UPUOnline, mohon biasiswa bertetingkap pendek, kemudian banding laluan pengajian."
  },
  landing: {
    h1_en: "SPM 2026 Results: What to Do Next",
    h1_bm: "Keputusan SPM 2026: Apa Perlu Dibuat Seterusnya",
    intro_en: "The Ministry of Education has not announced the SPM 2026 results date yet. Last year's came out on 31 March, so late March or April is a fair working assumption until KPM says otherwise. Whatever the date, the two weeks after it are the busiest of the whole year for a school leaver, and the order you do things in matters. First, UPUOnline. Last cycle SPM leavers could update their programme choices for about nine days after results, and that window does not reopen. Second, the short scholarship windows. The Star Education Fund and the Jeffrey Cheah Foundation both worked on roughly two weeks from results day, and several corporate programmes closed within the same month. Third, the slower decisions: matriculation, asasi, STPM, diploma, TVET or a private foundation. These have more time, so do not let them crowd out the first two. If your results are lower than you hoped, you still have options: many state foundations, zakat bodies and TVET sponsors look at household income and need more than grades. MyScholar lists them all in one place, free, with no login.",
    intro_bm: "Kementerian Pendidikan belum umumkan tarikh keputusan SPM 2026. Tahun lepas ia keluar pada 31 Mac, jadi hujung Mac atau April ialah andaian kerja yang munasabah sehingga KPM maklumkan. Apa pun tarikhnya, dua minggu selepas itu ialah tempoh paling sibuk sepanjang tahun bagi lepasan sekolah, dan turutan kerja anda penting. Pertama, UPUOnline. Kitaran lepas, lepasan SPM boleh kemas kini pilihan program selama kira-kira sembilan hari selepas keputusan, dan tetingkap itu tidak dibuka semula. Kedua, biasiswa bertetingkap pendek. The Star Education Fund dan Jeffrey Cheah Foundation kedua-duanya beri lebih kurang dua minggu dari hari keputusan, dan beberapa program korporat tutup dalam bulan yang sama. Ketiga, keputusan yang lebih perlahan: matrikulasi, asasi, STPM, diploma, TVET atau asasi swasta. Semua ini ada lebih masa, jadi jangan biar ia menenggelamkan dua yang pertama. Kalau keputusan anda lebih rendah daripada harapan, pilihan masih ada: banyak yayasan negeri, badan zakat dan penaja TVET menilai pendapatan isi rumah dan keperluan, bukan gred semata-mata. MyScholar senaraikan semuanya di satu tempat, percuma, tanpa login.",
    cta_en: "Browse every scholarship on MyScholar",
    cta_bm: "Lihat semua biasiswa di MyScholar"
  }
},

{
  slug: "biasiswa-tutup-selepas-keputusan-spm-2027",
  type: "scholarship",
  cta_query: "SPM results",
  cta_query_bm: "SPM results",
  keywords: {
    primary: "scholarships closing two weeks after SPM results",
    primary_bm: "biasiswa tutup selepas keputusan SPM",
    longtail_en: ["scholarship deadline after SPM results 2027", "Star Education Fund SPM 2027", "Jeffrey Cheah Foundation scholarship SPM", "scholarships that open on SPM results day"],
    longtail_bm: ["tarikh tutup biasiswa selepas keputusan SPM 2027", "Star Education Fund lepasan SPM", "biasiswa Jeffrey Cheah lepasan SPM", "biasiswa dibuka hari keputusan SPM"]
  },
  meta: {
    title: "Biasiswa Yang Tutup 2 Minggu Selepas Keputusan SPM 2027 | MyScholar",
    title_bm: "Scholarships That Close Within Weeks of SPM Results 2027 | MyScholar",
    description: "Some scholarships count their deadline from SPM results day, not from a calendar date. The ones on MyScholar that worked this way last cycle, and how to be ready on the day.",
    description_bm: "Ada biasiswa yang kira tarikh tutup dari hari keputusan SPM, bukan tarikh kalendar. Senarai di MyScholar yang berfungsi begini kitaran lepas, dan cara bersedia pada hari itu."
  },
  landing: {
    h1_en: "Scholarships That Close Soon After SPM Results",
    h1_bm: "Biasiswa Yang Tutup Sejurus Selepas Keputusan SPM",
    intro_en: "A handful of scholarships do not publish a fixed closing date. Their clock starts on SPM results day, and they are the easiest ones to miss. On MyScholar the clearest examples are The Star Education Fund, which asked for applications within two weeks of SPM results, and the Jeffrey Cheah Foundation at Sunway, which also worked on about two weeks after SPM or pre-university results. Sin Chew Daily's education fund closed its SPM route on 14 April 2026, two weeks after results came out on 31 March. DRB-Hicom, FGV and Pahang's Biasiswa Kecemerlangan Menteri Besar all describe their window simply as after SPM results. None of these have confirmed 2027 dates, because the results date itself is not announced. So the only safe approach is to prepare before the day: certified copies of your IC and your parents' payslips or income declaration, a co-curricular list with dates, a reference letter, and a short essay on why you chose your course. If those are sitting in a folder on results day, a two-week window is plenty. If you start from zero, it is not.",
    intro_bm: "Segelintir biasiswa tidak umumkan tarikh tutup yang tetap. Jam mereka bermula pada hari keputusan SPM, dan inilah yang paling mudah terlepas. Di MyScholar, contoh paling jelas ialah The Star Education Fund, yang minta permohonan dalam masa dua minggu dari keputusan SPM, dan Jeffrey Cheah Foundation di Sunway, yang juga beri kira-kira dua minggu selepas keputusan SPM atau pra-universiti. Tabung pendidikan Sin Chew Daily tutup laluan SPM pada 14 April 2026, dua minggu selepas keputusan keluar pada 31 Mac. DRB-Hicom, FGV dan Biasiswa Kecemerlangan Menteri Besar Pahang semuanya nyatakan tetingkap mereka sebagai selepas keputusan SPM. Tiada satu pun yang sahkan tarikh 2027, sebab tarikh keputusan sendiri belum diumumkan. Jadi cara paling selamat ialah bersedia sebelum hari itu: salinan IC yang disahkan dan slip gaji atau akuan pendapatan ibu bapa, senarai kokurikulum bertarikh, surat sokongan, dan esei pendek tentang sebab anda pilih kursus. Kalau semua itu sudah ada dalam satu folder pada hari keputusan, dua minggu memang cukup. Kalau mula dari kosong, tidak.",
    cta_en: "See scholarships tied to SPM results",
    cta_bm: "Lihat biasiswa yang terikat dengan keputusan SPM"
  }
},

{
  slug: "biasiswa-februari-2027",
  type: "scholarship",
  cta_query: "",
  keywords: {
    primary: "scholarships February 2027 Malaysia",
    primary_bm: "biasiswa Februari 2027",
    longtail_en: ["scholarships open February 2027", "February 2027 scholarship deadlines", "Turkiye Burslari 2027 deadline", "NUS ASEAN scholarship 2027 application"],
    longtail_bm: ["biasiswa dibuka Februari 2027", "tarikh tutup biasiswa Februari 2027", "Turkiye Burslari 2027 tarikh tutup", "biasiswa NUS ASEAN 2027 permohonan"]
  },
  meta: {
    title: "Biasiswa Februari 2027 - Apa Dibuka, Apa Tutup | MyScholar",
    title_bm: "Scholarships in February 2027 - What Opens and What Closes | MyScholar",
    description: "February is quiet for local undergraduate awards but busy for overseas ones and for the first corporate windows. What ran in February last cycle, from Turkiye Burslari to Maybank and Shell.",
    description_bm: "Februari sunyi untuk biasiswa prasiswazah tempatan tetapi sibuk untuk luar negara dan tetingkap korporat terawal. Apa yang berjalan pada Februari kitaran lepas, dari Turkiye Burslari hingga Maybank dan Shell."
  },
  landing: {
    h1_en: "Scholarships in February 2027",
    h1_bm: "Biasiswa Pada Februari 2027",
    intro_en: "February sits in the gap between SPM papers and SPM results, so it is easy to assume nothing is happening. Going by last cycle's windows on MyScholar, quite a lot is. Overseas first: the Turkiye Burslari window runs 10 January to 20 February, Taiwan ICDF and the Canada-ASEAN SEED scholarship take applications in February to March, and the NUS and NTU ASEAN undergraduate scholarships are tied to university admissions that close around March. For students already holding pre-university results, JPA's medicine, dentistry and pharmacy programme (PPF) and KPM's teaching scholarship have historically run January to March. February is also when the first corporate programmes open their forms: Maybank, Shell and Maxis all listed a February opening with March to April deadlines, and PETRONAS has opened as early as January or February. In the states, MAINS in Negeri Sembilan opens its annual aid window around February and the MAIPs-KUIPs award in Perlis has a February round. These are last cycle's patterns, not confirmed 2027 dates, so treat them as a watch list and check each official link.",
    intro_bm: "Februari terletak di celah antara kertas SPM dan keputusan SPM, jadi mudah untuk sangka tiada apa yang berlaku. Berdasarkan tetingkap kitaran lepas di MyScholar, sebenarnya banyak. Luar negara dulu: Turkiye Burslari dibuka 10 Januari hingga 20 Februari, Taiwan ICDF dan biasiswa Canada-ASEAN SEED terima permohonan Februari hingga Mac, dan biasiswa prasiswazah ASEAN di NUS dan NTU terikat dengan kemasukan universiti yang tutup sekitar Mac. Bagi pelajar yang sudah ada keputusan pra-universiti, program perubatan, pergigian dan farmasi JPA (PPF) serta biasiswa perguruan KPM lazimnya berjalan Januari hingga Mac. Februari juga masa program korporat terawal buka borang: Maybank, Shell dan Maxis semua senaraikan pembukaan Februari dengan tarikh tutup Mac hingga April, dan PETRONAS pernah buka seawal Januari atau Februari. Di peringkat negeri, MAINS di Negeri Sembilan buka tetingkap bantuan tahunan sekitar Februari dan anugerah MAIPs-KUIPs di Perlis ada pusingan Februari. Ini corak kitaran lepas, bukan tarikh 2027 yang disahkan, jadi anggap ia senarai pantau dan semak setiap pautan rasmi.",
    cta_en: "See what is open on MyScholar now",
    cta_bm: "Lihat apa yang dibuka di MyScholar sekarang"
  }
},

{
  slug: "biasiswa-mac-2027",
  type: "scholarship",
  cta_query: "",
  keywords: {
    primary: "scholarships March 2027 Malaysia",
    primary_bm: "biasiswa Mac 2027",
    longtail_en: ["scholarships open March 2027", "March 2027 scholarship deadlines Malaysia", "corporate scholarships March April 2027", "scholarships before SPM results 2027"],
    longtail_bm: ["biasiswa dibuka Mac 2027", "tarikh tutup biasiswa Mac 2027", "biasiswa korporat Mac April 2027", "biasiswa sebelum keputusan SPM 2027"]
  },
  meta: {
    title: "Biasiswa Mac 2027 - Musim Korporat & GLC Bermula | MyScholar",
    title_bm: "Scholarships in March 2027 - The Corporate and GLC Season Starts | MyScholar",
    description: "March is when the corporate and GLC season starts. Last cycle PETRONAS, Maybank, Shell, Maxis, Khazanah Watan-ACCA, BYDPA and the Securities Commission all had March windows.",
    description_bm: "Mac ialah permulaan musim korporat dan GLC. Kitaran lepas PETRONAS, Maybank, Shell, Maxis, Khazanah Watan-ACCA, BYDPA dan Suruhanjaya Sekuriti semua ada tetingkap Mac."
  },
  landing: {
    h1_en: "Scholarships in March 2027",
    h1_bm: "Biasiswa Pada Mac 2027",
    intro_en: "If one month deserves a reminder on your phone, it is March. Last cycle it was when the corporate and GLC scholarship season properly began, and SPM 2025 results landed on the last day of the month. From the records on MyScholar: the PETRONAS Education Sponsorship Programme, Maybank's local and overseas scholarships, Shell, Maxis and Generali all carried March to April deadlines. JPA's Biasiswa Yang di-Pertuan Agong was March to April, the Khazanah Watan-ACCA programme the same, and the Khazanah-Cambridge scholarship ran for under two weeks, 4 to 16 March 2026. The Securities Commission and UTP's merit scholarship opened in March and ran into May. Gamuda and Yayasan Tunku Abdul Rahman opened in February or March and closed in April. In Kedah, the BAKIPT entry aid opened in March. For overseas study, Japan's MEXT and the Otsuka Toshimi scholarship open in March, and the Ernst Mach grant for Austria closes on 1 March. Expect the same shape in 2027, but not the same dates: providers publish each year's window only weeks ahead. The listings below update as they do.",
    intro_bm: "Kalau ada satu bulan yang patut dipasang peringatan di telefon, ia Mac. Kitaran lepas, bulan inilah musim biasiswa korporat dan GLC betul-betul bermula, dan keputusan SPM 2025 keluar pada hari terakhir bulan itu. Daripada rekod di MyScholar: Program Penajaan Pendidikan PETRONAS, biasiswa Maybank dalam dan luar negara, Shell, Maxis dan Generali semuanya ada tarikh tutup Mac hingga April. Biasiswa Yang di-Pertuan Agong JPA ialah Mac hingga April, program Khazanah Watan-ACCA pun sama, dan biasiswa Khazanah-Cambridge berjalan kurang dua minggu, 4 hingga 16 Mac 2026. Suruhanjaya Sekuriti dan biasiswa merit UTP dibuka Mac dan berterusan hingga Mei. Gamuda dan Yayasan Tunku Abdul Rahman dibuka Februari atau Mac dan tutup April. Di Kedah, bantuan kemasukan BAKIPT dibuka pada Mac. Untuk luar negara, MEXT Jepun dan biasiswa Otsuka Toshimi dibuka Mac, dan geran Ernst Mach untuk Austria tutup 1 Mac. Jangkakan bentuk yang sama pada 2027, tetapi bukan tarikh yang sama: penyedia umumkan tetingkap setiap tahun hanya beberapa minggu lebih awal. Senarai di bawah dikemas kini apabila mereka umumkan.",
    cta_en: "See what is open on MyScholar now",
    cta_bm: "Lihat apa yang dibuka di MyScholar sekarang"
  }
},

{
  slug: "biasiswa-petronas-2027",
  type: "scholarship",
  cta_query: "PETRONAS",
  keywords: {
    primary: "PETRONAS scholarship 2027",
    primary_bm: "biasiswa PETRONAS 2027",
    longtail_en: ["PESP 2027 application", "PETRONAS Education Sponsorship Programme SPM 2026", "when does PETRONAS scholarship open 2027", "UTP merit scholarship 2027"],
    longtail_bm: ["permohonan PESP 2027", "tajaan PETRONAS lepasan SPM 2026", "bila biasiswa PETRONAS 2027 dibuka", "biasiswa merit UTP 2027"]
  },
  meta: {
    title: "Biasiswa PETRONAS 2027 (PESP) - Bila Buka, Syarat & Persediaan | MyScholar",
    title_bm: "PETRONAS Scholarship 2027 (PESP) - When It Opens, Requirements and Preparation | MyScholar",
    description: "PESP is one of the most sought-after scholarships for SPM leavers. Last cycle's window ran March to April. What PETRONAS looks for, the UTP merit route, and what to prepare before the 2027 form opens.",
    description_bm: "PESP antara biasiswa paling dikejar lepasan SPM. Tetingkap kitaran lepas berjalan Mac hingga April. Apa yang PETRONAS cari, laluan merit UTP, dan apa perlu sedia sebelum borang 2027 dibuka."
  },
  landing: {
    h1_en: "PETRONAS Scholarship 2027: What to Expect",
    h1_bm: "Biasiswa PETRONAS 2027: Apa Yang Dijangka",
    intro_en: "The PETRONAS Education Sponsorship Programme (PESP) is the one most SPM leavers have heard of, and for good reason: it is a full sponsorship with a clear path into the company afterwards. On MyScholar its last recorded window was March to April, opening as early as January or February, which puts it before or right around SPM results. That timing is the thing to plan for. PETRONAS has not published its 2027 dates, so watch the official page from January. Two related records are worth knowing. The UTP Merit Scholarship, for students entering Universiti Teknologi PETRONAS, ran March to May. And MISC, the shipping arm of the group, sponsors cadets through Akademi Laut Malaysia with August and December intakes, which suits students drawn to a seagoing career. PESP selection has several stages beyond the form, so strong results alone do not carry you through. Use the waiting months to get comfortable talking about why you want your field, what you did outside class, and what you know about the energy industry. The records below hold the official links.",
    intro_bm: "Program Penajaan Pendidikan PETRONAS (PESP) ialah biasiswa yang kebanyakan lepasan SPM pernah dengar, dan ada sebabnya: tajaan penuh dengan laluan jelas ke dalam syarikat selepas tamat. Di MyScholar, tetingkap terakhir yang direkod ialah Mac hingga April, dibuka seawal Januari atau Februari, iaitu sebelum atau betul-betul sekitar keputusan SPM. Masa itulah yang perlu dirancang. PETRONAS belum umumkan tarikh 2027, jadi pantau laman rasmi mulai Januari. Dua rekod berkaitan yang patut tahu. Biasiswa Merit UTP, untuk pelajar yang masuk Universiti Teknologi PETRONAS, berjalan Mac hingga Mei. Dan MISC, cabang perkapalan kumpulan itu, menaja kadet melalui Akademi Laut Malaysia dengan kemasukan Ogos dan Disember, sesuai untuk pelajar yang minat kerjaya di laut. Pemilihan PESP ada beberapa peringkat selepas borang, jadi keputusan cemerlang sahaja tidak cukup untuk bawa anda sampai ke hujung. Gunakan bulan-bulan menunggu ini untuk biasakan diri bercakap tentang sebab anda pilih bidang, apa yang anda buat di luar kelas, dan apa yang anda tahu tentang industri tenaga. Rekod di bawah ada pautan rasmi.",
    cta_en: "See PETRONAS programmes on MyScholar",
    cta_bm: "Lihat program PETRONAS di MyScholar"
  }
},

{
  slug: "biasiswa-yayasan-khazanah-2027",
  type: "scholarship",
  cta_query: "Khazanah",
  keywords: {
    primary: "Yayasan Khazanah scholarship 2027",
    primary_bm: "biasiswa Yayasan Khazanah 2027",
    longtail_en: ["Khazanah Watan scholarship 2027", "Khazanah Global scholarship application", "Khazanah Watan ACCA 2027", "Khazanah Cambridge scholarship 2027"],
    longtail_bm: ["biasiswa Khazanah Watan 2027", "permohonan biasiswa Khazanah", "Khazanah Watan ACCA 2027", "biasiswa Khazanah Cambridge 2027"]
  },
  meta: {
    title: "Biasiswa Yayasan Khazanah 2027 - Watan, ACCA, Cambridge & Lestari | MyScholar",
    title_bm: "Yayasan Khazanah Scholarships 2027 - Watan, ACCA, Cambridge and Lestari | MyScholar",
    description: "Yayasan Khazanah runs several programmes on different clocks. Watan for local study, Watan-ACCA, Khazanah-Cambridge, the postgraduate fellowship and Lestari. Which fits you and when each ran last cycle.",
    description_bm: "Yayasan Khazanah jalankan beberapa program ikut jadual berbeza. Watan untuk pengajian tempatan, Watan-ACCA, Khazanah-Cambridge, fellowship pascasiswazah dan Lestari. Mana sesuai dan bila setiap satu berjalan."
  },
  landing: {
    h1_en: "Yayasan Khazanah Scholarships 2027",
    h1_bm: "Biasiswa Yayasan Khazanah 2027",
    intro_en: "Students search for the Khazanah scholarship as if it were one award. It is a family of them, and picking the right one is half the work. Khazanah Watan is the local-study programme and the one most school leavers mean. The Khazanah Watan-ACCA programme, for the professional accounting route, carried a March to April window last cycle. The Khazanah-Cambridge scholarship ran for a short window in March 2026, the Yayasan Khazanah Postgraduate Fellowship usually falls in the first quarter, and Khazanah Lestari runs an annual cycle announced on the foundation's site. Khazanah also co-funds the Chevening-Khazanah award, whose 2027/28 round closed on 6 October 2026, and works with CIMB Foundation on an Islamic finance postgraduate scholarship that ran March to May. What they have in common is a selection process that goes well past grades: assessments, group work and interviews that test how you think and what you have done for other people. That is something you can build between now and the next window. All of the Khazanah records, with official links, are in the list below.",
    intro_bm: "Pelajar cari biasiswa Khazanah seolah-olah ia satu anugerah. Sebenarnya ia satu keluarga program, dan memilih yang betul itu separuh daripada kerja. Khazanah Watan ialah program pengajian tempatan, dan inilah yang dimaksudkan kebanyakan lepasan sekolah. Program Khazanah Watan-ACCA, untuk laluan perakaunan profesional, ada tetingkap Mac hingga April kitaran lepas. Biasiswa Khazanah-Cambridge berjalan dalam tetingkap pendek pada Mac 2026, Fellowship Pascasiswazah Yayasan Khazanah biasanya jatuh pada suku pertama, dan Khazanah Lestari ada kitaran tahunan yang diumumkan di laman yayasan. Khazanah juga biaya bersama anugerah Chevening-Khazanah, yang pusingan 2027/28 tutup pada 6 Oktober 2026, dan bekerjasama dengan CIMB Foundation untuk biasiswa pascasiswazah kewangan Islam yang berjalan Mac hingga Mei. Persamaan semuanya ialah proses pemilihan yang jauh melangkaui gred: penilaian, kerja berkumpulan dan temuduga yang menguji cara anda berfikir dan apa yang anda pernah buat untuk orang lain. Itu sesuatu yang boleh dibina dari sekarang hingga tetingkap seterusnya. Semua rekod Khazanah, dengan pautan rasmi, ada dalam senarai di bawah.",
    cta_en: "See all Khazanah programmes on MyScholar",
    cta_bm: "Lihat semua program Khazanah di MyScholar"
  }
},

{
  slug: "biasiswa-kijang-bank-negara-2027",
  type: "scholarship",
  cta_query: "Kijang",
  keywords: {
    primary: "Bank Negara Kijang scholarship 2027",
    primary_bm: "biasiswa Kijang Bank Negara 2027",
    longtail_en: ["BNM Kijang scholarship SPM 2026", "Kijang Emas scholarship 2027", "Bank Negara pre-university scholarship", "BNM scholarship application 2027"],
    longtail_bm: ["biasiswa Kijang BNM lepasan SPM 2026", "biasiswa Kijang Emas 2027", "biasiswa pra-universiti Bank Negara", "permohonan biasiswa BNM 2027"]
  },
  meta: {
    title: "Biasiswa Kijang Bank Negara 2027 - Pra-U & Ijazah, Bila Buka | MyScholar",
    title_bm: "Bank Negara Kijang Scholarship 2027 - Pre-U and Undergraduate, When It Opens | MyScholar",
    description: "Bank Negara's Kijang scholarships closed on 26 April 2026 last cycle, less than four weeks after SPM results. The pre-university and undergraduate tracks, and how to prepare for 2027.",
    description_bm: "Biasiswa Kijang Bank Negara tutup pada 26 April 2026 kitaran lepas, kurang empat minggu selepas keputusan SPM. Laluan pra-universiti dan ijazah, serta cara bersedia untuk 2027."
  },
  landing: {
    h1_en: "Bank Negara Kijang Scholarship 2027",
    h1_bm: "Biasiswa Kijang Bank Negara 2027",
    intro_en: "Bank Negara Malaysia runs two Kijang tracks that matter to school leavers: the Kijang Pre-University Scholarship for students going straight from SPM, and the Kijang Undergraduate Scholarship for those who already hold pre-university results. Both closed on 26 April 2026 last cycle. SPM results had come out on 31 March, so applicants had under four weeks from slip to submission. That is the planning fact for 2027: when the central bank opens the form, the window is short and it sits right on top of UPUOnline updates and every other post-results deadline. BNM has not announced 2027 dates. The Kijang awards are known for a demanding selection process and for sending scholars to strong universities in fields the bank needs, such as economics, finance, accounting, actuarial science, law and increasingly data and technology. They come with a service bond at the bank. If central banking interests you, start reading BNM's annual report summaries and economic bulletins now. It makes the essay and the interview far easier. Both Kijang records, with the official application link, are below.",
    intro_bm: "Bank Negara Malaysia jalankan dua laluan Kijang yang penting bagi lepasan sekolah: Biasiswa Kijang Pra-Universiti untuk pelajar terus dari SPM, dan Biasiswa Kijang Ijazah untuk yang sudah ada keputusan pra-universiti. Kedua-duanya tutup pada 26 April 2026 kitaran lepas. Keputusan SPM keluar pada 31 Mac, jadi pemohon ada kurang empat minggu dari slip hingga hantar. Itulah fakta perancangan untuk 2027: bila bank pusat buka borang, tetingkapnya pendek dan bertindih dengan kemas kini UPUOnline serta semua tarikh tutup lain selepas keputusan. BNM belum umumkan tarikh 2027. Anugerah Kijang terkenal dengan proses pemilihan yang mencabar dan menghantar penerima ke universiti yang kukuh dalam bidang yang bank perlukan, seperti ekonomi, kewangan, perakaunan, sains aktuari, undang-undang dan semakin banyak data serta teknologi. Ia datang dengan ikatan perkhidmatan di bank. Kalau perbankan pusat menarik minat anda, mula baca ringkasan laporan tahunan dan buletin ekonomi BNM sekarang. Ia sangat memudahkan esei dan temuduga. Kedua-dua rekod Kijang, dengan pautan permohonan rasmi, ada di bawah.",
    cta_en: "See the Kijang scholarships on MyScholar",
    cta_bm: "Lihat biasiswa Kijang di MyScholar"
  }
},

{
  slug: "upu-2027-dan-biasiswa",
  type: "scholarship",
  cta_query: "",
  keywords: {
    primary: "UPU 2027 and scholarships",
    primary_bm: "UPU 2027 dan biasiswa",
    longtail_en: ["UPUOnline 2027 application SPM leavers", "UPU or scholarship which first", "UPUOnline 2027/2028 dates", "scholarship after UPU offer"],
    longtail_bm: ["permohonan UPUOnline 2027 lepasan SPM", "UPU atau biasiswa mana dulu", "tarikh UPUOnline 2027/2028", "biasiswa selepas tawaran UPU"]
  },
  meta: {
    title: "UPU 2027 & Biasiswa - Mana Dulu, Tarikh Penting & Cara Susun | MyScholar",
    title_bm: "UPU 2027 and Scholarships - Which Comes First, Key Dates and How to Plan | MyScholar",
    description: "UPUOnline gets you a place. A scholarship pays for it. They are separate applications on overlapping clocks. Last cycle's UPU dates and how to line them up with scholarship windows.",
    description_bm: "UPUOnline dapatkan tempat. Biasiswa bayar kosnya. Dua permohonan berasingan dengan jadual bertindih. Tarikh UPU kitaran lepas dan cara selaraskan dengan tetingkap biasiswa."
  },
  landing: {
    h1_en: "UPU 2027 and Scholarships: How They Fit Together",
    h1_bm: "UPU 2027 dan Biasiswa: Cara Kedua-duanya Bersambung",
    intro_en: "A common mix-up: applying through UPUOnline does not apply you for any scholarship. UPU is the Ministry of Higher Education's system for a place at a public university, polytechnic, community college or MARA institution. Funding is a separate set of applications, and the two run on overlapping clocks. For the 2026/2027 session, UPUOnline opened to SPM leavers on 29 January 2026 and closed on 12 April after an extension. Results came out on 31 March, an update phase ran 4 to 12 April so students could adjust choices to their real grades, and offers were announced on 22 May. The 2027/2028 dates are not published yet, but the pattern has been stable: apply before results, update after. Here is why it matters for funding. Many scholarships and state loans ask for an offer letter, so they only become possible after UPU offers. Others, like the big corporate programmes, close before offers arrive and choose your university for you. So keep two lists: awards you apply for around results day, and aid you claim once you hold an offer, such as state foundation loans, zakat and registration assistance.",
    intro_bm: "Kekeliruan biasa: memohon melalui UPUOnline tidak bermakna anda memohon mana-mana biasiswa. UPU ialah sistem Kementerian Pendidikan Tinggi untuk tempat di universiti awam, politeknik, kolej komuniti atau institusi MARA. Pembiayaan ialah set permohonan berasingan, dan kedua-duanya berjalan dengan jadual bertindih. Bagi sesi 2026/2027, UPUOnline dibuka kepada lepasan SPM pada 29 Januari 2026 dan tutup pada 12 April selepas dilanjutkan. Keputusan SPM keluar 31 Mac, fasa kemas kini berjalan 4 hingga 12 April supaya pelajar boleh selaraskan pilihan dengan gred sebenar, dan tawaran diumumkan pada 22 Mei. Tarikh 2027/2028 belum dikeluarkan, tetapi coraknya stabil: mohon sebelum keputusan, kemas kini selepas. Ini sebabnya ia penting untuk pembiayaan. Banyak biasiswa dan pinjaman negeri minta surat tawaran, jadi ia hanya boleh dimohon selepas tawaran UPU. Yang lain, seperti program korporat besar, tutup sebelum tawaran sampai dan mereka yang pilih universiti untuk anda. Jadi simpan dua senarai: anugerah yang dimohon sekitar hari keputusan, dan bantuan yang dituntut selepas ada tawaran, seperti pinjaman yayasan negeri, zakat dan bantuan pendaftaran.",
    cta_en: "Browse every scholarship on MyScholar",
    cta_bm: "Lihat semua biasiswa di MyScholar"
  }
},

{
  slug: "biasiswa-asasi-matrikulasi-2027",
  type: "scholarship",
  cta_query: "asasi",
  keywords: {
    primary: "scholarships for foundation and matriculation 2027",
    primary_bm: "biasiswa asasi dan matrikulasi 2027",
    longtail_en: ["foundation scholarship Malaysia 2027", "financial aid for asasi students", "matriculation allowance and scholarship", "pre-university scholarship after SPM"],
    longtail_bm: ["biasiswa asasi 2027", "bantuan kewangan pelajar asasi", "elaun dan biasiswa matrikulasi", "biasiswa pra-universiti lepasan SPM"]
  },
  meta: {
    title: "Biasiswa Asasi & Matrikulasi 2027 - Bantuan Untuk Pra-Universiti | MyScholar",
    title_bm: "Scholarships for Asasi and Matriculation 2027 - Aid for Pre-University Students | MyScholar",
    description: "Most scholarships fund degrees, which leaves the pre-university year exposed. The aid that does cover asasi, matriculation and foundation: BKA from KPT, Kijang Pre-U, state aid and more.",
    description_bm: "Kebanyakan biasiswa biaya ijazah, jadi tahun pra-universiti selalu terdedah. Bantuan yang memang liputi asasi, matrikulasi dan foundation: BKA daripada KPT, Kijang Pra-U, bantuan negeri dan lain-lain."
  },
  landing: {
    h1_en: "Scholarships for Asasi, Matriculation and Foundation",
    h1_bm: "Biasiswa Untuk Asasi, Matrikulasi dan Foundation",
    intro_en: "The pre-university year is the awkward one for funding. Most scholarships are built around a degree, so a student doing asasi, matriculation or a private foundation often finds the first twelve months are on the family. There is help, it is just scattered. From the Ministry of Higher Education, Bantuan Kewangan Asasi covers students in public university asasi programmes, with a TVET version as well. Bank Negara's Kijang Pre-University Scholarship funds the pre-university stage directly and closed on 26 April 2026 last cycle. Agrobank's scholarship has an asasi and matriculation route that asked for SPM 6A 2B. Sabah students have BUDI Sabah registration aid and the state scholarship, and Baitulmal bodies in several states give one-off entry assistance if you apply within a few months of your offer letter. For private foundation programmes, the university's own entrance awards are usually the biggest source, and they are based on SPM grades. One planning note: several degree scholarships take applications from students who are already in asasi or matriculation, so the pre-university year is also when you apply for the big ones.",
    intro_bm: "Tahun pra-universiti ialah tahun yang janggal untuk pembiayaan. Kebanyakan biasiswa dibina sekitar ijazah, jadi pelajar asasi, matrikulasi atau foundation swasta selalu dapati dua belas bulan pertama ditanggung keluarga. Bantuan ada, cuma berselerak. Daripada Kementerian Pendidikan Tinggi, Bantuan Kewangan Asasi meliputi pelajar program asasi universiti awam, dan ada versi TVET juga. Biasiswa Kijang Pra-Universiti Bank Negara membiayai peringkat pra-universiti secara terus dan tutup pada 26 April 2026 kitaran lepas. Biasiswa Agrobank ada laluan asasi dan matrikulasi yang minta SPM 6A 2B. Pelajar Sabah ada bantuan pendaftaran BUDI Sabah dan biasiswa negeri, dan badan Baitulmal di beberapa negeri beri bantuan awal kemasukan sekali bayar jika memohon dalam beberapa bulan dari surat tawaran. Untuk foundation swasta, anugerah kemasukan universiti itu sendiri biasanya sumber terbesar, dan ia berasaskan gred SPM. Satu nota perancangan: beberapa biasiswa ijazah terima permohonan daripada pelajar yang sedang dalam asasi atau matrikulasi, jadi tahun pra-universiti juga masa untuk memohon yang besar-besar.",
    cta_en: "See aid that covers asasi students",
    cta_bm: "Lihat bantuan yang meliputi pelajar asasi"
  }
},

{
  slug: "biasiswa-lepasan-stpm-2027",
  type: "scholarship",
  cta_query: "STPM",
  keywords: {
    primary: "scholarships for STPM leavers 2027",
    primary_bm: "biasiswa lepasan STPM 2027",
    longtail_en: ["scholarship after STPM results 2027", "STPM leavers degree scholarship", "UPU phase 2 STPM and scholarships", "scholarship for STPM 2026 candidates"],
    longtail_bm: ["biasiswa selepas keputusan STPM 2027", "biasiswa ijazah lepasan STPM", "UPU fasa 2 STPM dan biasiswa", "biasiswa calon STPM 2026"]
  },
  meta: {
    title: "Biasiswa Lepasan STPM 2027 - Senarai & Jadual Yang Berbeza | MyScholar",
    title_bm: "Scholarships for STPM Leavers 2027 - The List and a Different Calendar | MyScholar",
    description: "STPM leavers run on a later calendar than SPM leavers. Results came in June last year, after many corporate windows had closed. Which scholarships still fit, and which to apply for early.",
    description_bm: "Lepasan STPM ikut kalendar yang lebih lewat daripada lepasan SPM. Keputusan keluar pada Jun tahun lepas, selepas banyak tetingkap korporat tutup. Biasiswa mana yang masih sesuai, dan mana perlu dimohon awal."
  },
  landing: {
    h1_en: "Scholarships for STPM Leavers 2027",
    h1_bm: "Biasiswa Lepasan STPM 2027",
    intro_en: "STPM students have a timing problem that nobody warns them about. STPM 2025 results were announced in June 2026, but many of the well-known corporate and GLC scholarships had already closed in April and May. The fix is to apply early, using your Semester 1 and 2 results, rather than waiting for the final slip. Programmes that listed March to May windows last cycle include PETRONAS, Maybank, the Securities Commission, Bank Negara's Kijang Undergraduate Scholarship and Yayasan Telekom Malaysia. MARA's TESP ran May to June. A few are designed around the STPM clock: The Star Education Fund has a July round for STPM leavers and Sin Chew's STPM route opens 14 days after STPM results. UPUOnline also treats STPM leavers separately, with a first phase alongside SPM leavers and a second phase that ran 13 April to 15 May 2026. After offers come the awards that need an offer letter: state foundation loans and scholarships, zakat assistance and university bursaries. STPM is still the cheapest pre-university route in the country, and a strong CGPA is a real advantage with providers that set a minimum. The list below shows every record that accepts STPM.",
    intro_bm: "Pelajar STPM ada masalah masa yang jarang diberitahu. Keputusan STPM 2025 diumumkan pada Jun 2026, tetapi banyak biasiswa korporat dan GLC yang terkenal sudah tutup pada April dan Mei. Jalan keluarnya ialah memohon awal, guna keputusan Semester 1 dan 2, bukan tunggu slip akhir. Program yang senaraikan tetingkap Mac hingga Mei kitaran lepas termasuk PETRONAS, Maybank, Suruhanjaya Sekuriti, Biasiswa Kijang Ijazah Bank Negara dan Yayasan Telekom Malaysia. TESP MARA berjalan Mei hingga Jun. Ada beberapa yang direka ikut jadual STPM: The Star Education Fund ada pusingan Julai untuk lepasan STPM dan laluan STPM Sin Chew dibuka 14 hari selepas keputusan STPM. UPUOnline juga asingkan lepasan STPM, dengan fasa pertama bersama lepasan SPM dan fasa kedua yang berjalan 13 April hingga 15 Mei 2026. Selepas tawaran, barulah datang bantuan yang perlukan surat tawaran: pinjaman dan biasiswa yayasan negeri, bantuan zakat dan dermasiswa universiti. STPM masih laluan pra-universiti paling murah di negara ini, dan PNGK yang kukuh memang kelebihan dengan penyedia yang tetapkan minimum. Senarai di bawah tunjukkan semua rekod yang terima STPM.",
    cta_en: "See scholarships that accept STPM",
    cta_bm: "Lihat biasiswa yang terima STPM"
  }
},

{
  slug: "senarai-semak-dokumen-biasiswa-2027",
  type: "scholarship",
  cta_query: "",
  keywords: {
    primary: "scholarship application documents checklist Malaysia",
    primary_bm: "senarai semak dokumen permohonan biasiswa",
    longtail_en: ["documents needed for scholarship application", "scholarship checklist SPM leavers 2027", "income proof for scholarship Malaysia", "certified true copy for scholarship"],
    longtail_bm: ["dokumen diperlukan untuk mohon biasiswa", "senarai semak biasiswa lepasan SPM 2027", "bukti pendapatan untuk biasiswa", "salinan disahkan untuk biasiswa"]
  },
  meta: {
    title: "Senarai Semak Dokumen Biasiswa 2027 - Sedia Sebelum Keputusan SPM | MyScholar",
    title_bm: "Scholarship Document Checklist 2027 - Ready Before SPM Results | MyScholar",
    description: "Most scholarship windows are two to four weeks. The documents take longer than that to collect. A plain checklist of what nearly every Malaysian provider asks for, and what to do now.",
    description_bm: "Kebanyakan tetingkap biasiswa dua hingga empat minggu. Dokumennya ambil masa lebih lama untuk dikumpul. Senarai semak mudah tentang apa yang hampir semua penyedia di Malaysia minta, dan apa perlu dibuat sekarang."
  },
  landing: {
    h1_en: "Scholarship Document Checklist: Do This Before Results Day",
    h1_bm: "Senarai Semak Dokumen Biasiswa: Buat Sebelum Hari Keputusan",
    intro_en: "Applications are rarely lost on grades alone. They are lost on a missing payslip, an uncertified copy or a reference letter that arrived a day late. Since most windows on MyScholar run two to four weeks, and some only two weeks from SPM results, the paperwork has to exist before the window opens. Nearly every Malaysian provider asks for the same core set. Identity: your IC, and your parents' or guardians' ICs. Results: the SPM slip when it arrives, and your trial results in the meantime. Income: latest payslips or EA forms for working parents, or an income declaration confirmed by a penghulu, ketua kampung or employer for those without payslips, plus utility bills in some cases. Household: birth certificates of siblings still studying. Activities: co-curricular certificates, sorted by level from school to national. Then the written parts: a personal statement, a reference from a teacher or principal, and a passport photo. Scan everything to PDF, name the files clearly and keep certified copies ready. Bumiputera, state and zakat programmes may ask for extra proof of status or residency, so read each provider's list on its official page.",
    intro_bm: "Permohonan jarang gagal kerana gred semata-mata. Ia gagal kerana slip gaji yang tiada, salinan yang tidak disahkan atau surat sokongan yang sampai lewat sehari. Oleh sebab kebanyakan tetingkap di MyScholar berjalan dua hingga empat minggu, malah ada yang hanya dua minggu dari keputusan SPM, kertas kerja mesti wujud sebelum tetingkap dibuka. Hampir semua penyedia di Malaysia minta set teras yang sama. Pengenalan: IC anda, dan IC ibu bapa atau penjaga. Keputusan: slip SPM bila sampai, dan keputusan percubaan buat sementara. Pendapatan: slip gaji terkini atau borang EA bagi ibu bapa bekerja, atau akuan pendapatan yang disahkan penghulu, ketua kampung atau majikan bagi yang tiada slip gaji, serta bil utiliti dalam sesetengah kes. Isi rumah: sijil lahir adik-beradik yang masih belajar. Aktiviti: sijil kokurikulum, disusun ikut peringkat dari sekolah hingga kebangsaan. Kemudian bahagian bertulis: pernyataan peribadi, surat sokongan guru atau pengetua, dan gambar pasport. Imbas semuanya ke PDF, namakan fail dengan jelas dan simpan salinan yang disahkan. Program Bumiputera, negeri dan zakat mungkin minta bukti status atau pemastautin tambahan, jadi baca senarai setiap penyedia di laman rasminya.",
    cta_en: "Find scholarships to apply for",
    cta_bm: "Cari biasiswa untuk dimohon"
  }
}

];
