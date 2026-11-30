/**
 * JACK Wave 24 - 2026-11-30
 * 12 cara-jadi career pages, engineering, tech and service careers.
 * Picked from the ~87 active careers with no landing page, favouring ones students
 * already search for on MyScholar (90 days to 2026-11-30): chemical 15 + chemical engineering 8,
 * marine 14, aviation 16, biomedical 6, fashion 5, tourism 6, electronic 8, data 10.
 *
 * All 12 career_ids verified built + active in the Supabase careers table on 2026-11-30.
 * Pay figures in copy match the careers table start_pay field exactly. Facts about
 * regulators and routes come from the same career records.
 *
 * Writing rules: no em dashes, plain hyphens only. Natural BM, not translated EN.
 */

module.exports = [

{
  slug: "cara-jadi-jurutera-kimia-malaysia",
  type: "journey", career_id: "engineer-chem",
  keywords: {
    primary: "how to become chemical engineer Malaysia",
    primary_bm: "cara jadi jurutera kimia malaysia",
    longtail_en: ["chemical engineer salary Malaysia fresh graduate", "chemical engineering degree Malaysia requirements", "PETRONAS chemical engineer career", "chemical engineering SPM subjects"],
    longtail_bm: ["gaji jurutera kimia graduan baru", "syarat ijazah kejuruteraan kimia", "kerjaya jurutera kimia PETRONAS", "subjek SPM kejuruteraan kimia"]
  },
  meta: {
    title: "Cara Jadi Jurutera Kimia di Malaysia 2027 - Laluan, Subjek SPM & Gaji | MyJourney",
    title_bm: "How to Become a Chemical Engineer in Malaysia 2027 - Route, SPM Subjects and Pay | MyJourney",
    description: "Chemical engineers run the processes behind oil, gas, petrochemicals, palm oil and water treatment. The SPM subjects you need, the degree route, and starting pay from RM4,000.",
    description_bm: "Jurutera kimia mengendalikan proses di sebalik minyak, gas, petrokimia, sawit dan rawatan air. Subjek SPM yang diperlukan, laluan ijazah, dan gaji permulaan dari RM4,000."
  },
  landing: {
    h1_en: "How to Become a Chemical Engineer in Malaysia",
    h1_bm: "Cara Jadi Jurutera Kimia di Malaysia",
    intro_en: "Chemical engineers design and improve industrial processes: refining oil, processing gas, making petrochemicals and pharmaceuticals, treating water. In Malaysia the field is anchored by PETRONAS and the oil and gas industry around it, which is why it is one of the better paid engineering disciplines here. Starting pay on MyJourney is RM4,000, and fresh engineers at PETRONAS start higher with a technical allowance. Outside oil and gas, the work is in palm oil processing, water treatment and pharmaceutical plants. The route is demanding from the start. You need Additional Mathematics, Chemistry and Physics at SPM, and most programmes want credits in all three. After SPM comes a pre-university year, then a four-year accredited degree, then supervised experience towards professional registration with the Board of Engineers Malaysia. Counting everything, expect seven to nine years before you are a Professional Engineer. One thing to check before you enrol anywhere: the programme must be accredited by the Engineering Accreditation Council, or the registration path closes. Chemical engineering is also one of the most searched fields on MyScholar, and sponsors do fund it.",
    intro_bm: "Jurutera kimia mereka bentuk dan menambah baik proses perindustrian: menapis minyak, memproses gas, menghasilkan petrokimia dan farmaseutikal, merawat air. Di Malaysia bidang ini berpaksikan PETRONAS dan industri minyak dan gas di sekelilingnya, sebab itu ia antara disiplin kejuruteraan yang lebih baik bayarannya di sini. Gaji permulaan di MyJourney ialah RM4,000, dan jurutera baru di PETRONAS bermula lebih tinggi dengan elaun teknikal. Di luar minyak dan gas, kerjanya di pemprosesan sawit, rawatan air dan kilang farmaseutikal. Laluannya mencabar dari awal. Anda perlukan Matematik Tambahan, Kimia dan Fizik di SPM, dan kebanyakan program mahu kepujian dalam ketiga-tiganya. Selepas SPM ada setahun pra-universiti, kemudian ijazah berakreditasi empat tahun, kemudian pengalaman diselia ke arah pendaftaran profesional dengan Lembaga Jurutera Malaysia. Kira semuanya, jangka tujuh hingga sembilan tahun sebelum bergelar Jurutera Profesional. Satu perkara perlu disemak sebelum mendaftar di mana-mana: program mesti diakreditasi oleh Majlis Akreditasi Kejuruteraan, kalau tidak laluan pendaftaran tertutup. Kejuruteraan kimia juga antara bidang paling dicari di MyScholar, dan penaja memang membiayainya.",
    cta_en: "See the chemical engineer career path",
    cta_bm: "Lihat laluan kerjaya jurutera kimia"
  }
},

{
  slug: "cara-jadi-jurutera-marin-malaysia",
  type: "journey", career_id: "marine-engineer",
  keywords: {
    primary: "how to become marine engineer Malaysia",
    primary_bm: "cara jadi jurutera marin malaysia",
    longtail_en: ["marine engineer salary Malaysia", "marine engineering course Malaysia", "seagoing engineer career Malaysia", "offshore marine engineer Malaysia"],
    longtail_bm: ["gaji jurutera marin malaysia", "kursus kejuruteraan marin", "kerjaya jurutera kapal", "jurutera marin luar pesisir"]
  },
  meta: {
    title: "Cara Jadi Jurutera Marin di Malaysia 2027 - Kapal atau Luar Pesisir & Gaji | MyJourney",
    title_bm: "How to Become a Marine Engineer in Malaysia 2027 - Ships or Offshore, and Pay | MyJourney",
    description: "Marine engineers keep ships and offshore platforms running. The seagoing and offshore tracks, the certificates you need on top of a degree, and starting pay of RM3,500 to RM7,000.",
    description_bm: "Jurutera marin memastikan kapal dan pelantar luar pesisir terus beroperasi. Laluan di kapal dan luar pesisir, sijil yang diperlukan selain ijazah, dan gaji permulaan RM3,500 hingga RM7,000."
  },
  landing: {
    h1_en: "How to Become a Marine Engineer in Malaysia",
    h1_bm: "Cara Jadi Jurutera Marin di Malaysia",
    intro_en: "A marine engineer looks after the machinery that keeps a vessel or platform alive: propulsion engines, power generation, fuel systems, pumps and cooling. In Malaysia the career splits into two tracks, and it helps to know which one you want early. Seagoing engineers work on commercial ships such as tankers, container vessels and bulk carriers. Offshore engineers work on oil rigs and floating production units. Both draw on the same foundation: Physics, Mathematics and Additional Mathematics at SPM, then a degree or diploma in marine engineering, plus the international STCW certificates every seafarer needs. Starting pay on MyJourney is RM3,500 to RM7,000, and it climbs steeply with rank. The cost is time away. Seagoing rotations are typically two to three months at sea followed by about a month ashore, while offshore work usually runs on more regular rotations. That lifestyle suits some people very well and others not at all, so talk to someone who has done it before you commit. On the funding side, this is one of the few fields where shipping companies sponsor training through cadet programmes.",
    intro_bm: "Jurutera marin menjaga jentera yang menghidupkan kapal atau pelantar: enjin pendorong, penjanaan kuasa, sistem bahan api, pam dan penyejukan. Di Malaysia kerjaya ini terbahagi kepada dua laluan, dan elok tahu awal yang mana anda mahu. Jurutera di kapal bekerja atas kapal dagang seperti kapal tangki, kapal kontena dan kapal pukal. Jurutera luar pesisir bekerja di pelantar minyak dan unit pengeluaran terapung. Kedua-duanya berasaskan asas yang sama: Fizik, Matematik dan Matematik Tambahan di SPM, kemudian ijazah atau diploma kejuruteraan marin, serta sijil antarabangsa STCW yang diperlukan setiap pelaut. Gaji permulaan di MyJourney ialah RM3,500 hingga RM7,000, dan ia naik mendadak mengikut pangkat. Harganya ialah masa berjauhan. Giliran di kapal lazimnya dua hingga tiga bulan di laut diikuti kira-kira sebulan di darat, manakala kerja luar pesisir biasanya ikut giliran yang lebih tetap. Gaya hidup itu sangat sesuai untuk sesetengah orang dan langsung tidak untuk yang lain, jadi berbual dengan orang yang pernah melaluinya sebelum membuat keputusan. Dari segi pembiayaan, ini antara sedikit bidang di mana syarikat perkapalan menaja latihan melalui program kadet.",
    cta_en: "See the marine engineer career path",
    cta_bm: "Lihat laluan kerjaya jurutera marin"
  }
},

{
  slug: "cara-jadi-jurutera-bioperubatan-malaysia",
  type: "journey", career_id: "biomedical-engineer",
  keywords: {
    primary: "how to become biomedical engineer Malaysia",
    primary_bm: "cara jadi jurutera bioperubatan malaysia",
    longtail_en: ["biomedical engineer salary Malaysia", "biomedical engineering degree Malaysia", "medical device industry jobs Malaysia", "clinical engineer hospital Malaysia"],
    longtail_bm: ["gaji jurutera bioperubatan", "ijazah kejuruteraan bioperubatan malaysia", "kerja industri peranti perubatan", "jurutera klinikal hospital"]
  },
  meta: {
    title: "Cara Jadi Jurutera Bioperubatan di Malaysia 2027 - Laluan & Gaji | MyJourney",
    title_bm: "How to Become a Biomedical Engineer in Malaysia 2027 - Route and Pay | MyJourney",
    description: "Biomedical engineers design and maintain medical devices. Malaysia's device industry, the hospital route, the SPM subjects you need, and starting pay of RM3,200 to RM5,500.",
    description_bm: "Jurutera bioperubatan mereka bentuk dan menyelenggara peranti perubatan. Industri peranti Malaysia, laluan hospital, subjek SPM yang diperlukan, dan gaji permulaan RM3,200 hingga RM5,500."
  },
  landing: {
    h1_en: "How to Become a Biomedical Engineer in Malaysia",
    h1_bm: "Cara Jadi Jurutera Bioperubatan di Malaysia",
    intro_en: "Biomedical engineering is where engineering meets medicine. The work is designing, testing and maintaining the equipment hospitals depend on: imaging systems, prosthetics, pacemakers, diagnostic machines, surgical tools. Malaysia is a serious place to do it. The country is a major exporter of medical devices, with international manufacturers and many local ones running plants here, and hospitals employ biomedical engineers as clinical engineers to keep equipment safe and working. You need Physics, Chemistry and Additional Mathematics at SPM, with Biology a useful extra, and then a four-year accredited degree. Starting pay on MyJourney is RM3,200 to RM5,500. Here is the part students rarely hear before they graduate: the regulatory side matters as much as the engineering. Devices cannot be sold without meeting standards such as ISO 13485 and registration with Malaysia's Medical Device Authority, and engineers who understand that process are noticeably more valuable than those who only know design. If you enjoy both biology and building things, and you would rather improve the tools of medicine than practise it, this is worth a close look.",
    intro_bm: "Kejuruteraan bioperubatan ialah tempat kejuruteraan bertemu perubatan. Kerjanya mereka bentuk, menguji dan menyelenggara peralatan yang hospital bergantung padanya: sistem pengimejan, prostetik, perentak jantung, mesin diagnostik, alat pembedahan. Malaysia tempat yang serius untuk bidang ini. Negara ini pengeksport utama peranti perubatan, dengan pengeluar antarabangsa dan banyak syarikat tempatan mengendalikan kilang di sini, dan hospital mengambil jurutera bioperubatan sebagai jurutera klinikal untuk memastikan peralatan selamat dan berfungsi. Anda perlukan Fizik, Kimia dan Matematik Tambahan di SPM, dengan Biologi sebagai tambahan yang berguna, kemudian ijazah berakreditasi empat tahun. Gaji permulaan di MyJourney ialah RM3,200 hingga RM5,500. Ini bahagian yang pelajar jarang dengar sebelum tamat belajar: aspek kawal selia sama penting dengan kejuruteraannya. Peranti tidak boleh dijual tanpa memenuhi piawaian seperti ISO 13485 dan pendaftaran dengan Pihak Berkuasa Peranti Perubatan Malaysia, dan jurutera yang faham proses itu jelas lebih bernilai daripada yang hanya tahu reka bentuk. Kalau anda suka biologi dan suka membina sesuatu, serta lebih rela menambah baik alat perubatan daripada mengamalkan perubatan, bidang ini patut diteliti.",
    cta_en: "See the biomedical engineer career path",
    cta_bm: "Lihat laluan kerjaya jurutera bioperubatan"
  }
},

{
  slug: "cara-jadi-juruteknik-penerbangan-malaysia",
  type: "journey", career_id: "aviation-technician",
  keywords: {
    primary: "how to become aircraft maintenance engineer Malaysia",
    primary_bm: "cara jadi juruteknik penerbangan malaysia",
    longtail_en: ["aircraft maintenance engineer licence CAAM", "AME course Malaysia after SPM", "aviation technician salary Malaysia", "aircraft maintenance training Malaysia"],
    longtail_bm: ["lesen jurutera penyelenggaraan pesawat CAAM", "kursus AME lepasan SPM", "gaji juruteknik penerbangan", "latihan penyelenggaraan pesawat malaysia"]
  },
  meta: {
    title: "Cara Jadi Juruteknik Penerbangan (AME) di Malaysia 2027 - Lesen CAAM & Gaji | MyJourney",
    title_bm: "How to Become an Aircraft Maintenance Engineer in Malaysia 2027 - CAAM Licence and Pay | MyJourney",
    description: "Aircraft maintenance engineers certify that planes are safe to fly. The CAAM licence route after SPM, what training involves, and starting pay of RM2,800 to RM5,000.",
    description_bm: "Jurutera penyelenggaraan pesawat mengesahkan pesawat selamat untuk terbang. Laluan lesen CAAM selepas SPM, apa yang latihan libatkan, dan gaji permulaan RM2,800 hingga RM5,000."
  },
  landing: {
    h1_en: "How to Become an Aircraft Maintenance Engineer in Malaysia",
    h1_bm: "Cara Jadi Jurutera Penyelenggaraan Pesawat di Malaysia",
    intro_en: "Students search MyScholar for aircraft and aviation more than almost any other technical field, and most of them mean this job. Aviation technicians, formally Aircraft Maintenance Engineers or AMEs, inspect and maintain aircraft, and after each task a licensed AME signs to certify the aircraft is safe to fly. It is a tightly regulated career. The Civil Aviation Authority of Malaysia (CAAM) issues the licence after approved training, examinations and logged practical experience, and the usual route takes three to four years of training before the licence. You need credits in Physics and Mathematics at SPM, and students from technical or vocational streams have a natural head start. Starting pay on MyJourney is RM2,800 to RM5,000. What makes it stand out among TVET careers is that the licence is recognised internationally, so licensed AMEs can work in Singapore, the Middle East and Australia. The training is demanding and the exams are strict, which is as it should be for a job where a signature carries that much weight. Training costs are significant, so look at sponsorship before you sign with a school.",
    intro_bm: "Pelajar mencari aircraft dan aviation di MyScholar lebih kerap daripada hampir mana-mana bidang teknikal lain, dan kebanyakannya maksudkan kerja ini. Juruteknik penerbangan, secara rasminya Jurutera Penyelenggaraan Pesawat atau AME, memeriksa dan menyelenggara pesawat, dan selepas setiap tugasan AME berlesen menandatangani pengesahan bahawa pesawat selamat untuk terbang. Ini kerjaya yang dikawal ketat. Pihak Berkuasa Penerbangan Awam Malaysia (CAAM) mengeluarkan lesen selepas latihan yang diluluskan, peperiksaan dan pengalaman praktikal yang direkod, dan laluan biasa ambil tiga hingga empat tahun latihan sebelum lesen. Anda perlukan kepujian Fizik dan Matematik di SPM, dan pelajar aliran teknikal atau vokasional memang ada kelebihan. Gaji permulaan di MyJourney ialah RM2,800 hingga RM5,000. Yang menjadikannya menonjol antara kerjaya TVET ialah lesennya diiktiraf antarabangsa, jadi AME berlesen boleh bekerja di Singapura, Timur Tengah dan Australia. Latihannya mencabar dan peperiksaannya ketat, dan memang patut begitu untuk kerja di mana satu tandatangan membawa tanggungjawab sebesar itu. Kos latihan agak tinggi, jadi lihat tajaan dulu sebelum menandatangani apa-apa dengan sekolah latihan.",
    cta_en: "See the aviation technician career path",
    cta_bm: "Lihat laluan kerjaya juruteknik penerbangan"
  }
},

{
  slug: "cara-jadi-pereka-fesyen-malaysia",
  type: "journey", career_id: "fashion-designer",
  keywords: {
    primary: "how to become fashion designer Malaysia",
    primary_bm: "cara jadi pereka fesyen malaysia",
    longtail_en: ["fashion design course Malaysia", "fashion designer salary Malaysia", "modest fashion career Malaysia", "fashion design portfolio for admission"],
    longtail_bm: ["kursus rekaan fesyen malaysia", "gaji pereka fesyen", "kerjaya fesyen muslimah", "portfolio rekaan fesyen untuk kemasukan"]
  },
  meta: {
    title: "Cara Jadi Pereka Fesyen di Malaysia 2027 - Kursus, Portfolio & Gaji | MyJourney",
    title_bm: "How to Become a Fashion Designer in Malaysia 2027 - Courses, Portfolio and Pay | MyJourney",
    description: "Fashion designers take a collection from sketch to store. Malaysia's modest wear market, why the business side matters, the portfolio you need, and starting pay of RM2,200 to RM4,000.",
    description_bm: "Pereka fesyen membawa koleksi dari lakaran hingga ke kedai. Pasaran pakaian sopan Malaysia, kenapa sisi perniagaan penting, portfolio yang diperlukan, dan gaji permulaan RM2,200 hingga RM4,000."
  },
  landing: {
    h1_en: "How to Become a Fashion Designer in Malaysia",
    h1_bm: "Cara Jadi Pereka Fesyen di Malaysia",
    intro_en: "A fashion designer does far more than sketch. The job covers choosing fabrics, overseeing pattern-making, managing samples and working with manufacturers until a garment is ready to sell. Malaysia has its own shape of industry: a large modest wear and Muslimah fashion market, a growing streetwear and contemporary scene, and an established textile manufacturing base. Any SPM stream is accepted. Visual Arts is the most relevant subject, and many programmes ask for a portfolio of sketches or creative work at admission, so start collecting yours now. Routes run from a two-year diploma to a three or four year degree. Starting pay on MyJourney is RM2,200 to RM4,000, which is modest, and the field is competitive everywhere. The designers who last are the ones who learn the business side as seriously as the creative side: production costs, working with factories, building a brand. Social media has lowered the cost of launching a label, and plenty of Malaysian designers now start by selling online before they ever open a boutique. If you can sew, cost a garment and tell a story about it, you are already ahead of most applicants.",
    intro_bm: "Pereka fesyen buat jauh lebih daripada melakar. Kerjanya meliputi memilih fabrik, menyelia pembuatan pola, mengurus sampel dan bekerja dengan pengilang sehingga pakaian sedia dijual. Malaysia ada bentuk industrinya sendiri: pasaran pakaian sopan dan fesyen Muslimah yang besar, senario streetwear dan kontemporari yang berkembang, serta asas pembuatan tekstil yang mantap. Mana-mana aliran SPM diterima. Seni Visual subjek paling berkaitan, dan banyak program minta portfolio lakaran atau karya kreatif semasa kemasukan, jadi mula kumpul sekarang. Laluannya dari diploma dua tahun hingga ijazah tiga atau empat tahun. Gaji permulaan di MyJourney ialah RM2,200 hingga RM4,000, yang sederhana, dan bidang ini kompetitif di mana-mana. Pereka yang bertahan ialah mereka yang belajar sisi perniagaan seserius sisi kreatif: kos pengeluaran, bekerja dengan kilang, membina jenama. Media sosial telah merendahkan kos melancarkan label, dan ramai pereka Malaysia kini bermula dengan menjual dalam talian sebelum membuka butik. Kalau anda boleh menjahit, mengira kos sehelai pakaian dan bercerita tentangnya, anda sudah di depan kebanyakan pemohon.",
    cta_en: "See the fashion designer career path",
    cta_bm: "Lihat laluan kerjaya pereka fesyen"
  }
},

{
  slug: "cara-jadi-jurutera-mekatronik-malaysia",
  type: "journey", career_id: "mechatronics-engineer",
  keywords: {
    primary: "how to become mechatronics engineer Malaysia",
    primary_bm: "cara jadi jurutera mekatronik malaysia",
    longtail_en: ["mechatronics engineering degree Malaysia", "mechatronics engineer salary Malaysia", "automation engineer career Malaysia", "mechatronics vs mechanical engineering"],
    longtail_bm: ["ijazah kejuruteraan mekatronik malaysia", "gaji jurutera mekatronik", "kerjaya jurutera automasi", "mekatronik atau mekanikal"]
  },
  meta: {
    title: "Cara Jadi Jurutera Mekatronik di Malaysia 2027 - Laluan, Subjek & Gaji | MyJourney",
    title_bm: "How to Become a Mechatronics Engineer in Malaysia 2027 - Route, Subjects and Pay | MyJourney",
    description: "Mechatronics engineers combine mechanics, electronics and software into automated machines. Why factories need them, the degree route, and starting pay of RM3,200 to RM5,500.",
    description_bm: "Jurutera mekatronik menggabungkan mekanik, elektronik dan perisian menjadi mesin automatik. Kenapa kilang perlukan mereka, laluan ijazah, dan gaji permulaan RM3,200 hingga RM5,500."
  },
  landing: {
    h1_en: "How to Become a Mechatronics Engineer in Malaysia",
    h1_bm: "Cara Jadi Jurutera Mekatronik di Malaysia",
    intro_en: "Mechatronics is the engineering of machines that think a little. It combines mechanics, electronics and computer control, and the results are things like robotic arms on production lines, automated vehicles in warehouses, precision assembly machines in semiconductor plants and smart sensors in medical devices. Malaysia's factories are in the middle of automating, pushed along by the national Industry4WRD policy, and that is where the demand comes from. Additional Mathematics is essential at SPM, with Physics and Chemistry close behind, and any programming experience helps. The standard route is a four-year accredited degree in mechatronics or mechanical engineering, which you need for registration with the Board of Engineers. Starting pay on MyJourney is RM3,200 to RM5,500. The honest description is that the course is hard precisely because it is three subjects at once. You have to be reasonably good at mechanics, electronics and code, not excellent at one. Students who enjoy tinkering, taking things apart and fixing problems that cross subject lines tend to do well. If you prefer going deep on a single discipline, mechanical or electrical engineering may suit you better.",
    intro_bm: "Mekatronik ialah kejuruteraan mesin yang boleh berfikir sedikit. Ia menggabungkan mekanik, elektronik dan kawalan komputer, dan hasilnya seperti lengan robot di barisan pengeluaran, kenderaan automatik di gudang, mesin pemasangan jitu di kilang semikonduktor dan penderia pintar dalam peranti perubatan. Kilang di Malaysia sedang dalam proses automasi, didorong dasar Industry4WRD negara, dan dari situlah datangnya permintaan. Matematik Tambahan wajib di SPM, diikuti rapat oleh Fizik dan Kimia, dan sebarang pengalaman pengaturcaraan membantu. Laluan biasa ialah ijazah berakreditasi empat tahun dalam mekatronik atau kejuruteraan mekanikal, yang diperlukan untuk pendaftaran dengan Lembaga Jurutera. Gaji permulaan di MyJourney ialah RM3,200 hingga RM5,500. Gambaran jujurnya, kursus ini susah tepat kerana ia tiga subjek serentak. Anda perlu agak baik dalam mekanik, elektronik dan kod, bukan cemerlang dalam satu sahaja. Pelajar yang suka mengutak-atik, membuka barang dan menyelesaikan masalah yang merentas subjek biasanya berjaya. Kalau anda lebih suka mendalami satu disiplin, kejuruteraan mekanikal atau elektrik mungkin lebih sesuai.",
    cta_en: "See the mechatronics engineer career path",
    cta_bm: "Lihat laluan kerjaya jurutera mekatronik"
  }
},

{
  slug: "cara-jadi-jurutera-robotik-automasi-malaysia",
  type: "journey", career_id: "robotics-engineer",
  keywords: {
    primary: "how to become robotics engineer Malaysia",
    primary_bm: "cara jadi jurutera robotik malaysia",
    longtail_en: ["robotics and automation engineer salary Malaysia", "robotics engineering degree Malaysia", "PLC programming career Malaysia", "smart manufacturing jobs Malaysia"],
    longtail_bm: ["gaji jurutera robotik dan automasi", "ijazah kejuruteraan robotik malaysia", "kerjaya pengaturcaraan PLC", "kerja pembuatan pintar malaysia"]
  },
  meta: {
    title: "Cara Jadi Jurutera Robotik & Automasi di Malaysia 2027 - Laluan & Gaji | MyJourney",
    title_bm: "How to Become a Robotics and Automation Engineer in Malaysia 2027 - Route and Pay | MyJourney",
    description: "Robotics and automation engineers build and program the machines running Malaysia's factories and warehouses. What the first two years are really like, and starting pay of RM4,500 to RM7,000.",
    description_bm: "Jurutera robotik dan automasi membina serta memprogram mesin yang menggerakkan kilang dan gudang Malaysia. Realiti dua tahun pertama, dan gaji permulaan RM4,500 hingga RM7,000."
  },
  landing: {
    h1_en: "How to Become a Robotics and Automation Engineer in Malaysia",
    h1_bm: "Cara Jadi Jurutera Robotik dan Automasi di Malaysia",
    intro_en: "Robotics and automation engineers design, build and program the machines and automated systems used in manufacturing, logistics and industrial plants. In Malaysia that means semiconductor plants, automotive factories, food processing lines and smart warehouses, with demand supported by the New Industrial Master Plan 2030. The route is an engineering degree, usually a four-year BEng in mechatronics or robotics, built on strong Physics and Additional Mathematics at SPM and at least five credits. Starting pay on MyJourney is RM4,500 to RM7,000 a month, which is at the higher end for fresh engineers. Now the part the brochures skip. Your first two years will mostly be spent on a factory floor, debugging sensors and writing PLC code, not designing robots from a desk. That is where you learn how real production lines fail, and it is what makes you useful later. Automation is removing low-skill jobs and creating high-skill ones at the same time, so the ceiling is high for people who keep learning: machine vision, industrial networking, data. If you like the idea of making a line run faster with fewer errors, and you do not mind noise, this is a strong choice.",
    intro_bm: "Jurutera robotik dan automasi mereka bentuk, membina dan memprogram mesin serta sistem automatik yang digunakan dalam pembuatan, logistik dan loji perindustrian. Di Malaysia ini bermakna kilang semikonduktor, kilang automotif, barisan pemprosesan makanan dan gudang pintar, dengan permintaan disokong Pelan Induk Perindustrian Baharu 2030. Laluannya ialah ijazah kejuruteraan, biasanya BEng empat tahun dalam mekatronik atau robotik, berasaskan Fizik dan Matematik Tambahan yang kukuh di SPM serta sekurang-kurangnya lima kepujian. Gaji permulaan di MyJourney ialah RM4,500 hingga RM7,000 sebulan, di hujung atas bagi jurutera baru. Sekarang bahagian yang risalah tidak sebut. Dua tahun pertama anda kebanyakannya dihabiskan di lantai kilang, membaiki masalah penderia dan menulis kod PLC, bukan mereka bentuk robot dari meja. Di situlah anda belajar bagaimana barisan pengeluaran sebenar gagal, dan itulah yang menjadikan anda berguna kemudian. Automasi menghapuskan kerja kemahiran rendah dan pada masa sama mencipta kerja kemahiran tinggi, jadi silingnya tinggi bagi yang terus belajar: penglihatan mesin, rangkaian perindustrian, data. Kalau anda suka idea menjadikan barisan berjalan lebih laju dengan kurang ralat, dan tidak kisah bising, ini pilihan yang kukuh.",
    cta_en: "See the robotics engineer career path",
    cta_bm: "Lihat laluan kerjaya jurutera robotik"
  }
},

{
  slug: "cara-jadi-jurutera-tenaga-boleh-baharu-malaysia",
  type: "journey", career_id: "renewable-energy-engineer",
  keywords: {
    primary: "how to become renewable energy engineer Malaysia",
    primary_bm: "cara jadi jurutera tenaga boleh baharu malaysia",
    longtail_en: ["renewable energy engineer salary Malaysia", "solar engineer career Malaysia", "green energy jobs Malaysia", "electrical engineering for solar industry"],
    longtail_bm: ["gaji jurutera tenaga boleh baharu", "kerjaya jurutera solar malaysia", "kerja tenaga hijau malaysia", "kejuruteraan elektrik untuk industri solar"]
  },
  meta: {
    title: "Cara Jadi Jurutera Tenaga Boleh Baharu di Malaysia 2027 - Solar, Grid & Gaji | MyJourney",
    title_bm: "How to Become a Renewable Energy Engineer in Malaysia 2027 - Solar, Grid and Pay | MyJourney",
    description: "Renewable energy engineers design and run solar farms, hydro, biogas and storage systems. Why an electrical degree is the usual way in, and starting pay from RM3,500.",
    description_bm: "Jurutera tenaga boleh baharu mereka bentuk dan mengendalikan ladang solar, hidro, biogas dan sistem storan. Kenapa ijazah elektrik laluan masuk yang biasa, dan gaji permulaan dari RM3,500."
  },
  landing: {
    h1_en: "How to Become a Renewable Energy Engineer in Malaysia",
    h1_bm: "Cara Jadi Jurutera Tenaga Boleh Baharu di Malaysia",
    intro_en: "Renewable energy engineers design, build, commission and manage clean energy systems: solar farms, rooftop installations, hydroelectric plants, biogas facilities and battery storage. Malaysia has committed to a large shift towards renewable capacity over the coming decades, and the build-out is already visible in the large-scale solar projects going up across the country and in the demand from data centres and manufacturers for green power. There is rarely a degree called renewable energy engineering at the start. The most common and direct way in is a degree in electrical engineering, because power systems, grid connection and electrical design sit at the centre of solar and other renewable projects. Physics and Additional Mathematics are essential at SPM. Starting pay on MyJourney is RM3,500, and the route takes three to four years after pre-university. The work is a mix of design at a desk and time on site during construction and commissioning, often in open fields in the heat. SEDA Malaysia, the Sustainable Energy Development Authority, is the body to know, since it oversees the sector's programmes and competency certifications. It is one of the few engineering fields with decades of committed work ahead.",
    intro_bm: "Jurutera tenaga boleh baharu mereka bentuk, membina, mentauliah dan mengurus sistem tenaga bersih: ladang solar, pemasangan atas bumbung, loji hidroelektrik, kemudahan biogas dan storan bateri. Malaysia telah berkomitmen kepada peralihan besar ke arah kapasiti boleh baharu dalam dekad-dekad akan datang, dan pembinaannya sudah kelihatan pada projek solar berskala besar di seluruh negara serta permintaan pusat data dan pengilang terhadap tenaga hijau. Jarang ada ijazah bernama kejuruteraan tenaga boleh baharu pada permulaan. Laluan masuk yang paling biasa dan terus ialah ijazah kejuruteraan elektrik, kerana sistem kuasa, sambungan grid dan reka bentuk elektrik berada di tengah-tengah projek solar dan boleh baharu yang lain. Fizik dan Matematik Tambahan wajib di SPM. Gaji permulaan di MyJourney ialah RM3,500, dan laluannya ambil tiga hingga empat tahun selepas pra-universiti. Kerjanya campuran reka bentuk di meja dan masa di tapak semasa pembinaan dan pentauliahan, selalunya di padang terbuka dalam panas. SEDA Malaysia, Pihak Berkuasa Pembangunan Tenaga Lestari, ialah badan yang perlu dikenali kerana ia menyelia program dan pensijilan kekompetenan sektor ini. Ia antara sedikit bidang kejuruteraan dengan kerja berdekad-dekad yang sudah dijanjikan.",
    cta_en: "See the renewable energy engineer career path",
    cta_bm: "Lihat laluan kerjaya jurutera tenaga boleh baharu"
  }
},

{
  slug: "cara-jadi-jurutera-rangkaian-malaysia",
  type: "journey", career_id: "network-engineer",
  keywords: {
    primary: "how to become network engineer Malaysia",
    primary_bm: "cara jadi jurutera rangkaian malaysia",
    longtail_en: ["network engineer salary Malaysia", "CCNA certification Malaysia career", "networking diploma Malaysia", "data centre network jobs Malaysia"],
    longtail_bm: ["gaji jurutera rangkaian malaysia", "sijil CCNA kerjaya malaysia", "diploma rangkaian komputer", "kerja rangkaian pusat data malaysia"]
  },
  meta: {
    title: "Cara Jadi Jurutera Rangkaian di Malaysia 2027 - Diploma, CCNA & Gaji | MyJourney",
    title_bm: "How to Become a Network Engineer in Malaysia 2027 - Diploma, CCNA and Pay | MyJourney",
    description: "Network engineers build and run the systems that connect everything else. The diploma plus CCNA route, why data centres are driving demand, and starting pay from RM3,200.",
    description_bm: "Jurutera rangkaian membina dan mengendalikan sistem yang menghubungkan segala yang lain. Laluan diploma dan CCNA, kenapa pusat data memacu permintaan, dan gaji permulaan dari RM3,200."
  },
  landing: {
    h1_en: "How to Become a Network Engineer in Malaysia",
    h1_bm: "Cara Jadi Jurutera Rangkaian di Malaysia",
    intro_en: "Every hospital, bank, school and data centre runs on a network that somebody designed and somebody keeps alive. Network engineers do that work: building, configuring and maintaining the systems that connect computers and servers to each other and to the internet. Two things are sustaining demand in Malaysia. One is the JENDELA national connectivity plan, which is extending high-speed broadband and 5G across the country. The other is the rapid growth of data centres in the Klang Valley, Johor Bahru and Penang. This is a skills-over-grades career. Mathematics and ICT are the most useful SPM subjects, but the fastest practical route is a diploma in IT or networking of about two and a half to three years, combined with the CCNA certification from Cisco. CCNA is widely recognised here, can be earned in three to six months of self-study, and many employers accept it for junior network operations roles even without a degree. Starting pay on MyJourney is RM3,200. Expect shift work early on, since networks are monitored around the clock. From there the paths lead into cloud, security or data centre design, all of which pay more.",
    intro_bm: "Setiap hospital, bank, sekolah dan pusat data berjalan atas rangkaian yang seseorang reka dan seseorang pastikan terus hidup. Jurutera rangkaian buat kerja itu: membina, mengkonfigurasi dan menyelenggara sistem yang menghubungkan komputer dan pelayan sesama sendiri serta ke internet. Dua perkara mengekalkan permintaan di Malaysia. Satu ialah pelan kesalinghubungan negara JENDELA, yang meluaskan jalur lebar berkelajuan tinggi dan 5G ke seluruh negara. Satu lagi ialah pertumbuhan pesat pusat data di Lembah Klang, Johor Bahru dan Pulau Pinang. Ini kerjaya yang mengutamakan kemahiran berbanding gred. Matematik dan ICT subjek SPM paling berguna, tetapi laluan praktikal terpantas ialah diploma IT atau rangkaian selama kira-kira dua setengah hingga tiga tahun, digabung dengan pensijilan CCNA daripada Cisco. CCNA diiktiraf meluas di sini, boleh diperoleh dalam tiga hingga enam bulan belajar sendiri, dan banyak majikan menerimanya untuk jawatan operasi rangkaian junior walaupun tanpa ijazah. Gaji permulaan di MyJourney ialah RM3,200. Jangkakan kerja syif pada awalnya, sebab rangkaian dipantau sepanjang masa. Dari situ laluannya menuju ke awan, keselamatan atau reka bentuk pusat data, yang semuanya bayar lebih.",
    cta_en: "See the network engineer career path",
    cta_bm: "Lihat laluan kerjaya jurutera rangkaian"
  }
},

{
  slug: "cara-jadi-product-manager-malaysia",
  type: "journey", career_id: "product-manager",
  keywords: {
    primary: "how to become product manager Malaysia",
    primary_bm: "cara jadi product manager malaysia",
    longtail_en: ["product manager salary Malaysia", "associate product manager programme Malaysia", "product management career path tech", "what degree for product manager"],
    longtail_bm: ["gaji product manager malaysia", "program associate product manager", "laluan kerjaya pengurusan produk", "ijazah apa untuk jadi product manager"]
  },
  meta: {
    title: "Cara Jadi Product Manager di Malaysia 2027 - Laluan Sebenar & Gaji | MyJourney",
    title_bm: "How to Become a Product Manager in Malaysia 2027 - The Real Route and Pay | MyJourney",
    description: "Product managers decide what a tech product should do and why. It is not an entry-level job. The realistic path from degree to PM in Malaysia, and pay from RM5,000.",
    description_bm: "Product manager menentukan apa yang produk teknologi patut buat dan kenapa. Ia bukan kerja peringkat permulaan. Laluan realistik dari ijazah ke PM di Malaysia, dan gaji dari RM5,000."
  },
  landing: {
    h1_en: "How to Become a Product Manager in Malaysia",
    h1_bm: "Cara Jadi Product Manager di Malaysia",
    intro_en: "A product manager decides what a tech product should do, in what order and why, and then keeps engineering, design and business teams pulling in the same direction to deliver it. It is one of the better paid roles in Malaysia's tech sector, with pay on MyJourney starting at RM5,000. It is also the career on this site with the least direct route, so here it is plainly. You cannot apply for a product manager job straight out of university. Almost everyone moves into it after one to two years as a software developer, UX designer, business analyst or data analyst. A few companies run structured associate product manager programmes, but those places are scarce. There are no required SPM subjects, and the degree can be in almost anything, though computer science or engineering makes it easier to earn the trust of the engineers you will work with. Counting the degree and the first job, plan on four to six years. What you can do as a student is build something. Ship a small app, run a project with real users, learn to read data. Product managers are hired on evidence that they have made decisions and lived with the results.",
    intro_bm: "Product manager menentukan apa yang produk teknologi patut buat, ikut turutan apa dan kenapa, kemudian memastikan pasukan kejuruteraan, reka bentuk dan perniagaan bergerak ke arah yang sama untuk menghasilkannya. Ia antara jawatan yang lebih baik bayarannya dalam sektor teknologi Malaysia, dengan gaji di MyJourney bermula pada RM5,000. Ia juga kerjaya di laman ini yang laluannya paling tidak langsung, jadi ini penjelasan terus terang. Anda tidak boleh memohon jawatan product manager terus selepas universiti. Hampir semua orang beralih ke situ selepas satu hingga dua tahun sebagai pembangun perisian, pereka UX, penganalisis perniagaan atau penganalisis data. Segelintir syarikat ada program associate product manager yang berstruktur, tetapi tempatnya sangat terhad. Tiada subjek SPM yang diwajibkan, dan ijazah boleh dalam hampir apa sahaja, walaupun sains komputer atau kejuruteraan memudahkan anda mendapat kepercayaan jurutera yang akan bekerja dengan anda. Kira ijazah dan kerja pertama, rancang empat hingga enam tahun. Yang boleh dibuat semasa belajar ialah membina sesuatu. Lancarkan aplikasi kecil, kendalikan projek dengan pengguna sebenar, belajar membaca data. Product manager diambil berdasarkan bukti bahawa mereka pernah membuat keputusan dan menanggung hasilnya.",
    cta_en: "See the product manager career path",
    cta_bm: "Lihat laluan kerjaya product manager"
  }
},

{
  slug: "cara-jadi-pengurus-media-sosial-malaysia",
  type: "journey", career_id: "social-media-manager",
  keywords: {
    primary: "how to become social media manager Malaysia",
    primary_bm: "cara jadi pengurus media sosial malaysia",
    longtail_en: ["social media manager salary Malaysia", "social media executive career Malaysia", "digital marketing course Malaysia", "freelance social media manager Malaysia"],
    longtail_bm: ["gaji pengurus media sosial", "kerjaya eksekutif media sosial", "kursus pemasaran digital malaysia", "pengurus media sosial freelance"]
  },
  meta: {
    title: "Cara Jadi Pengurus Media Sosial di Malaysia 2027 - Kemahiran, Portfolio & Gaji | MyJourney",
    title_bm: "How to Become a Social Media Manager in Malaysia 2027 - Skills, Portfolio and Pay | MyJourney",
    description: "Social media managers build a brand's voice online with content, ads and data. Why any SPM stream works, how freelancing helps you start, and starting pay of RM2,500 to RM4,000.",
    description_bm: "Pengurus media sosial membina suara jenama dalam talian dengan kandungan, iklan dan data. Kenapa mana-mana aliran SPM boleh, bagaimana freelance membantu bermula, dan gaji permulaan RM2,500 hingga RM4,000."
  },
  landing: {
    h1_en: "How to Become a Social Media Manager in Malaysia",
    h1_bm: "Cara Jadi Pengurus Media Sosial di Malaysia",
    intro_en: "A social media manager is not paid to post. The job is planning a content calendar, running paid ads, reading what the numbers say, and answering the community in real time, all in the voice of a brand. Demand in Malaysia is very high, because nearly every business from a neighbourhood cafe to a listed company now needs someone who can do this properly. Any SPM stream leads here. What counts is a strong command of both English and Bahasa Malaysia, since bilingual content is a real advantage in this market. The structured route is a three to four year degree in communications or marketing, but this is also a field where shorter courses and a proven track record are accepted. Starting pay on MyJourney is RM2,500 to RM4,000. The title sounds fun, and parts of it are. The rest is late-night scheduling, rounds of client feedback, and platforms that change their rules every few months. The people who last stay curious, test new formats and adapt. Freelancing is very workable early on, so you can start building a portfolio now by running accounts for a school club, a family business or a local shop.",
    intro_bm: "Pengurus media sosial tidak dibayar untuk membuat hantaran semata-mata. Kerjanya merancang kalendar kandungan, menjalankan iklan berbayar, membaca apa yang angka tunjukkan, dan menjawab komuniti secara langsung, semuanya dalam suara sesebuah jenama. Permintaan di Malaysia sangat tinggi, sebab hampir setiap perniagaan dari kafe kejiranan hingga syarikat tersenarai kini perlukan orang yang boleh buat kerja ini dengan betul. Mana-mana aliran SPM boleh sampai ke sini. Yang penting ialah penguasaan kukuh Bahasa Inggeris dan Bahasa Malaysia, kerana kandungan dwibahasa satu kelebihan sebenar dalam pasaran ini. Laluan berstruktur ialah ijazah komunikasi atau pemasaran selama tiga hingga empat tahun, tetapi ini juga bidang yang menerima kursus lebih pendek dan rekod kerja yang terbukti. Gaji permulaan di MyJourney ialah RM2,500 hingga RM4,000. Gelarannya nampak seronok, dan sebahagiannya memang begitu. Selebihnya ialah menjadual hantaran lewat malam, pusingan maklum balas pelanggan, dan platform yang menukar peraturan setiap beberapa bulan. Yang bertahan ialah mereka yang kekal ingin tahu, menguji format baharu dan menyesuaikan diri. Freelance sangat boleh dibuat pada peringkat awal, jadi anda boleh mula bina portfolio sekarang dengan mengurus akaun kelab sekolah, perniagaan keluarga atau kedai tempatan.",
    cta_en: "See the social media manager career path",
    cta_bm: "Lihat laluan kerjaya pengurus media sosial"
  }
},

{
  slug: "cara-jadi-pengurus-hotel-malaysia",
  type: "journey", career_id: "hotel-manager",
  keywords: {
    primary: "how to become hotel manager Malaysia",
    primary_bm: "cara jadi pengurus hotel malaysia",
    longtail_en: ["hotel management course Malaysia", "hotel manager salary Malaysia", "hospitality management diploma Malaysia", "hotel career path general manager"],
    longtail_bm: ["kursus pengurusan hotel malaysia", "gaji pengurus hotel", "diploma pengurusan hospitaliti", "laluan kerjaya pengurus besar hotel"]
  },
  meta: {
    title: "Cara Jadi Pengurus Hotel di Malaysia 2027 - Diploma, Laluan & Gaji | MyJourney",
    title_bm: "How to Become a Hotel Manager in Malaysia 2027 - Diploma, Route and Pay | MyJourney",
    description: "Hotel managers run everything behind the lobby. The hospitality diploma route, why English matters most, the long climb to general manager, and starting pay of RM2,500 to RM4,500.",
    description_bm: "Pengurus hotel mengendalikan segala yang ada di sebalik lobi. Laluan diploma hospitaliti, kenapa Bahasa Inggeris paling penting, pendakian panjang ke pengurus besar, dan gaji permulaan RM2,500 hingga RM4,500."
  },
  landing: {
    h1_en: "How to Become a Hotel Manager in Malaysia",
    h1_bm: "Cara Jadi Pengurus Hotel di Malaysia",
    intro_en: "A hotel manager oversees the daily running of a hotel: front desk, housekeeping, food and beverage, revenue and the guest experience that ties them together. In Malaysia that could mean a boutique guesthouse in Penang, a five-star city hotel in Kuala Lumpur or a beach resort in Sabah or Langkawi, working for an international chain or a local group. English is the single most important SPM subject, because the work is guest-facing all day. Accounts and Economics help. The quickest practical route is a diploma in hospitality management, about two and a half to three years with a minimum of three SPM credits including English, and most diploma graduates enter at supervisory level and rise through operations. Starting pay on MyJourney is RM2,500 to RM4,500 a month. Be clear-eyed about the hours. Hotels run on shifts, weekends and public holidays, and the people who serve guests during Raya and Chinese New Year are not at home. Reaching general manager at a five-star property typically takes eight to twelve years. Those who enjoy it describe it as a career where no two days match and where being good with people is the whole job.",
    intro_bm: "Pengurus hotel menyelia operasi harian sesebuah hotel: kaunter hadapan, pengemasan, makanan dan minuman, hasil, serta pengalaman tetamu yang mengikat semuanya. Di Malaysia itu boleh bermakna rumah tamu butik di Pulau Pinang, hotel lima bintang di Kuala Lumpur atau resort pantai di Sabah atau Langkawi, bekerja dengan rangkaian antarabangsa atau kumpulan tempatan. Bahasa Inggeris ialah subjek SPM paling penting, sebab kerjanya berdepan tetamu sepanjang hari. Prinsip Perakaunan dan Ekonomi membantu. Laluan praktikal terpantas ialah diploma pengurusan hospitaliti, kira-kira dua setengah hingga tiga tahun dengan minimum tiga kepujian SPM termasuk Bahasa Inggeris, dan kebanyakan graduan diploma masuk di peringkat penyelia lalu naik melalui operasi. Gaji permulaan di MyJourney ialah RM2,500 hingga RM4,500 sebulan. Lihat waktu kerjanya dengan mata terbuka. Hotel berjalan ikut syif, hujung minggu dan cuti umum, dan mereka yang melayan tetamu semasa Raya dan Tahun Baru Cina tidak berada di rumah. Untuk sampai ke pengurus besar hartanah lima bintang lazimnya ambil lapan hingga dua belas tahun. Mereka yang menikmatinya menyifatkannya sebagai kerjaya di mana tiada dua hari yang sama dan pandai bergaul dengan orang itulah keseluruhan kerjanya.",
    cta_en: "See the hotel manager career path",
    cta_bm: "Lihat laluan kerjaya pengurus hotel"
  }
}

];
