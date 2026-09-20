/**
 * ============================================================
 * ASMAUL HUSNA MASTER
 * JavaScript Application
 * ============================================================
 */

/**
 * @typedef {Object} AsmaulHusnaItem
 * @property {number} id
 * @property {string} latin
 * @property {string} arabic
 * @property {string} meaning
 * @property {string[]} aliases
 */

/**
 * ============================================================
 * DATABASE 99 ASMAUL HUSNA
 * ============================================================
 */

/** @type {AsmaulHusnaItem[]} */
const ASMAUL_HUSNA = [
    { id: 1, latin: "Ar-Rahman", arabic: "الرَّحْمٰنُ", meaning: "Yang Maha Pengasih", aliases: ["ar rahman", "ar-rahman", "arrahman", "rahman"] },
    { id: 2, latin: "Ar-Rahim", arabic: "الرَّحِيمُ", meaning: "Yang Maha Penyayang", aliases: ["ar rahim", "ar-rahim", "arrahim", "rahim", "ar rahiim"] },
    { id: 3, latin: "Al-Malik", arabic: "الْمَلِكُ", meaning: "Yang Maha Merajai", aliases: ["al malik", "al-malik", "almalik", "malik"] },
    { id: 4, latin: "Al-Quddus", arabic: "الْقُدُّوسُ", meaning: "Yang Maha Suci", aliases: ["al quddus", "al-quddus", "alquddus", "quddus"] },
    { id: 5, latin: "As-Salam", arabic: "السَّلَامُ", meaning: "Yang Maha Memberi Kesejahteraan", aliases: ["as salam", "as-salam", "assalam", "salam", "as salaam"] },
    { id: 6, latin: "Al-Mu'min", arabic: "الْمُؤْمِنُ", meaning: "Yang Maha Memberi Keamanan", aliases: ["al mu'min", "al-mu'min", "al mumin", "al-mumin", "almumin", "mumin"] },
    { id: 7, latin: "Al-Muhaimin", arabic: "الْمُهَيْمِنُ", meaning: "Yang Maha Pemelihara", aliases: ["al muhaimin", "al-muhaimin", "almuhaimin", "muhaimin"] },
    { id: 8, latin: "Al-'Aziz", arabic: "الْعَزِيزُ", meaning: "Yang Maha Perkasa", aliases: ["al 'aziz", "al-aziz", "al aziz", "alaziz", "aziz", "al aziiz"] },
    { id: 9, latin: "Al-Jabbar", arabic: "الْجَبَّارُ", meaning: "Yang Memiliki Mutlak Kegagahan", aliases: ["al jabbar", "al-jabbar", "aljabbar", "jabbar"] },
    { id: 10, latin: "Al-Mutakabbir", arabic: "الْمُتَكَبِّرُ", meaning: "Yang Maha Megah", aliases: ["al mutakabbir", "al-mutakabbir", "almutakabbir", "mutakabbir"] },
    { id: 11, latin: "Al-Khaliq", arabic: "الْخَالِقُ", meaning: "Yang Maha Pencipta", aliases: ["al khaliq", "al-khaliq", "alkhaliq", "khaliq", "al khaaliq"] },
    { id: 12, latin: "Al-Bari'", arabic: "الْبَارِئُ", meaning: "Yang Maha Melepaskan", aliases: ["al bari'", "al-bari'", "al bari", "al-bari", "albari", "bari"] },
    { id: 13, latin: "Al-Mushawwir", arabic: "الْمُصَوِّرُ", meaning: "Yang Maha Membentuk Rupa", aliases: ["al mushawwir", "al-mushawwir", "almushawwir", "mushawwir"] },
    { id: 14, latin: "Al-Ghaffar", arabic: "الْغَفَّارُ", meaning: "Yang Maha Pengampun", aliases: ["al ghaffar", "al-ghaffar", "alghaffar", "ghaffar"] },
    { id: 15, latin: "Al-Qahhar", arabic: "الْقَهَّارُ", meaning: "Yang Maha Memaksa", aliases: ["al qahhar", "al-qahhar", "alqahhar", "qahhar", "al qahhaar"] },
    { id: 16, latin: "Al-Wahhab", arabic: "الْوَهَّابُ", meaning: "Yang Maha Memberi Karunia", aliases: ["al wahhab", "al-wahhab", "alwahhab", "wahhab", "al wahhaab"] },
    { id: 17, latin: "Ar-Razzaq", arabic: "الرَّزَّاقُ", meaning: "Yang Maha Memberi Rezeki", aliases: ["ar razzaq", "ar-razzaq", "arrazzaq", "razzaq", "ar razzaaq"] },
    { id: 18, latin: "Al-Fattah", arabic: "الْفَتَّاحُ", meaning: "Yang Maha Pembuka Rahmat", aliases: ["al fattah", "al-fattah", "alfattah", "fattah", "al fattaah"] },
    { id: 19, latin: "Al-'Alim", arabic: "الْعَلِيمُ", meaning: "Yang Maha Mengetahui", aliases: ["al 'alim", "al-alim", "al alim", "alalim", "alim", "al aliim"] },
    { id: 20, latin: "Al-Qabidh", arabic: "الْقَابِضُ", meaning: "Yang Maha Menyempitkan", aliases: ["al qabidh", "al-qabidh", "alqabidh", "qabidh", "al qaabidh"] },
    { id: 21, latin: "Al-Basith", arabic: "الْبَاسِطُ", meaning: "Yang Maha Melapangkan", aliases: ["al basith", "al-basith", "albasith", "basith", "al baasith"] },
    { id: 22, latin: "Al-Khafidh", arabic: "الْخَافِضُ", meaning: "Yang Maha Merendahkan", aliases: ["al khafidh", "al-khafidh", "alkhafidh", "khafidh", "al khaafidh"] },
    { id: 23, latin: "Ar-Rafi'", arabic: "الرَّافِعُ", meaning: "Yang Maha Meninggikan", aliases: ["ar rafi'", "ar-rafi'", "ar rafi", "ar-rafi", "arrafi", "rafi"] },
    { id: 24, latin: "Al-Mu'izz", arabic: "الْمُعِزُّ", meaning: "Yang Maha Memuliakan", aliases: ["al mu'izz", "al-mu'izz", "al muizz", "al-muizz", "almuizz", "muizz"] },
    { id: 25, latin: "Al-Mudzill", arabic: "الْمُذِلُّ", meaning: "Yang Maha Menghinakan", aliases: ["al mudzill", "al-mudzill", "al mudzil", "al-mudzil", "almudzil", "mudzil"] },
    { id: 26, latin: "As-Sami'", arabic: "السَّمِيعُ", meaning: "Yang Maha Mendengar", aliases: ["as sami'", "as-sami'", "as sami", "as-sami", "assami", "sami", "as samii'"] },
    { id: 27, latin: "Al-Bashir", arabic: "الْبَصِيرُ", meaning: "Yang Maha Melihat", aliases: ["al bashir", "al-bashir", "albashir", "bashir", "al bashiir"] },
    { id: 28, latin: "Al-Hakam", arabic: "الْحَكَمُ", meaning: "Yang Maha Menetapkan Hukum", aliases: ["al hakam", "al-hakam", "alhakam", "hakam"] },
    { id: 29, latin: "Al-'Adl", arabic: "الْعَدْلُ", meaning: "Yang Maha Adil", aliases: ["al 'adl", "al-adl", "al adl", "aladl", "adl"] },
    { id: 30, latin: "Al-Lathif", arabic: "اللَّطِيفُ", meaning: "Yang Maha Lembut", aliases: ["al lathif", "al-lathif", "allathif", "lathif", "al lathiif"] },
    { id: 31, latin: "Al-Khabir", arabic: "الْخَبِيرُ", meaning: "Yang Maha Mengenal", aliases: ["al khabir", "al-khabir", "alkhabir", "khabir", "al khabiir"] },
    { id: 32, latin: "Al-Halim", arabic: "الْحَلِيمُ", meaning: "Yang Maha Penyantun", aliases: ["al halim", "al-halim", "alhalim", "halim", "al haliim"] },
    { id: 33, latin: "Al-'Azhim", arabic: "الْعَظِيمُ", meaning: "Yang Maha Agung", aliases: ["al 'azhim", "al-azhim", "al azhim", "alazhim", "azhim", "al 'azhiim"] },
    { id: 34, latin: "Al-Ghafur", arabic: "الْغَفُورُ", meaning: "Yang Maha Pengampun", aliases: ["al ghafur", "al-ghafur", "alghafur", "ghafur", "al ghafuur"] },
    { id: 35, latin: "Asy-Syakur", arabic: "الشَّكُورُ", meaning: "Yang Maha Pembalas Budi", aliases: ["asy syakur", "asy-syakur", "as syakur", "as-syakur", "syakur", "as syakuur"] },
    { id: 36, latin: "Al-'Aliy", arabic: "الْعَلِيُّ", meaning: "Yang Maha Tinggi", aliases: ["al 'aliy", "al-aliy", "al aliy", "alaliy", "aliy"] },
    { id: 37, latin: "Al-Kabir", arabic: "الْكَبِيرُ", meaning: "Yang Maha Besar", aliases: ["al kabir", "al-kabir", "alkabir", "kabir", "al kabiir"] },
    { id: 38, latin: "Al-Hafiz", arabic: "الْحَفِيظُ", meaning: "Yang Maha Memelihara", aliases: ["al hafiz", "al-hafiz", "alhafiizh", "al hafiizh", "hafiz"] },
    { id: 39, latin: "Al-Muqit", arabic: "الْمُقِيتُ", meaning: "Yang Maha Pemberi Kecukupan", aliases: ["al muqit", "al-muqit", "almuqit", "muqit", "al muqiit"] },
    { id: 40, latin: "Al-Hasib", arabic: "الْحَسِيبُ", meaning: "Yang Maha Membuat Perhitungan", aliases: ["al hasib", "al-hasib", "alhasib", "hasib", "al hasiib"] },
    { id: 41, latin: "Al-Jalil", arabic: "الْجَلِيلُ", meaning: "Yang Maha Mulia", aliases: ["al jalil", "al-jalil", "aljalil", "jalil", "al jaliil"] },
    { id: 42, latin: "Al-Karim", arabic: "الْكَرِيمُ", meaning: "Yang Maha Pemurah", aliases: ["al karim", "al-karim", "alkarim", "karim", "al kariim"] },
    { id: 43, latin: "Ar-Raqib", arabic: "الرَّقِيبُ", meaning: "Yang Maha Mengawasi", aliases: ["ar raqib", "ar-raqib", "arraqib", "raqib", "ar raqiib"] },
    { id: 44, latin: "Al-Mujib", arabic: "الْمُجِيبُ", meaning: "Yang Maha Mengabulkan", aliases: ["al mujib", "al-mujib", "almujib", "mujib", "al mujiib"] },
    { id: 45, latin: "Al-Wasi'", arabic: "الْوَاسِعُ", meaning: "Yang Maha Luas", aliases: ["al wasi'", "al-wasi'", "al wasi", "alwasi", "wasi", "al waasi'"] },
    { id: 46, latin: "Al-Hakim", arabic: "الْحَكِيمُ", meaning: "Yang Maha Bijaksana", aliases: ["al hakim", "al-hakim", "alhakim", "hakim", "al hakiim"] },
    { id: 47, latin: "Al-Wadud", arabic: "الْوَدُودُ", meaning: "Yang Maha Mengasihi", aliases: ["al wadud", "al-wadud", "alwadud", "wadud", "al waduud"] },
    { id: 48, latin: "Al-Majid", arabic: "الْمَجِيدُ", meaning: "Yang Maha Mulia", aliases: ["al majid", "al-majid", "almajid", "majid", "al majiid"] },
    { id: 49, latin: "Al-Ba'its", arabic: "الْبَاعِثُ", meaning: "Yang Maha Membangkitkan", aliases: ["al ba'its", "al-ba'its", "al baits", "albaits", "baits", "al baa'its"] },
    { id: 50, latin: "Asy-Syahid", arabic: "الشَّهِيدُ", meaning: "Yang Maha Menyaksikan", aliases: ["asy syahid", "asy-syahid", "as syahid", "as-syahid", "syahid", "as syahiid"] },
    { id: 51, latin: "Al-Haqq", arabic: "الْحَقُّ", meaning: "Yang Maha Benar", aliases: ["al haqq", "al-haqq", "al haq", "alhaq", "haqq", "haq"] },
    { id: 52, latin: "Al-Wakil", arabic: "الْوَكِيلُ", meaning: "Yang Maha Memelihara", aliases: ["al wakil", "al-wakil", "alwakil", "wakil", "al wakiil"] },
    { id: 53, latin: "Al-Qawiyy", arabic: "الْقَوِيُّ", meaning: "Yang Maha Kuat", aliases: ["al qawiyy", "al-qawiyy", "al qawiy", "alqawiy", "qawiyy"] },
    { id: 54, latin: "Al-Matin", arabic: "الْمَتِينُ", meaning: "Yang Maha Kokoh", aliases: ["al matin", "al-matin", "almatin", "matin", "al matiin"] },
    { id: 55, latin: "Al-Waliyy", arabic: "الْوَلِيُّ", meaning: "Yang Maha Melindungi", aliases: ["al waliyy", "al-waliyy", "al wali", "alwali", "waliyy"] },
    { id: 56, latin: "Al-Hamid", arabic: "الْحَمِيدُ", meaning: "Yang Maha Terpuji", aliases: ["al hamid", "al-hamid", "alhamid", "hamid", "al hamiid"] },
    { id: 57, latin: "Al-Muhshi", arabic: "الْمُحْصِي", meaning: "Yang Maha Menghitung", aliases: ["al muhshi", "al-muhshi", "almuhshi", "muhshi", "al muhshii"] },
    { id: 58, latin: "Al-Mubdi'", arabic: "الْمُبْدِئُ", meaning: "Yang Maha Memulai", aliases: ["al mubdi'", "al-mubdi'", "al mubdi", "almubdi", "mubdi"] },
    { id: 59, latin: "Al-Mu'id", arabic: "الْمُعِيدُ", meaning: "Yang Maha Mengembalikan", aliases: ["al mu'id", "al-mu'id", "al muid", "almuid", "muid", "al mu'iid"] },
    { id: 60, latin: "Al-Muhyi", arabic: "الْمُحْيِي", meaning: "Yang Maha Menghidupkan", aliases: ["al muhyi", "al-muhyi", "almuhyi", "muhyi", "al muhyii"] },
    { id: 61, latin: "Al-Mumit", arabic: "الْمُمِيتُ", meaning: "Yang Maha Mematikan", aliases: ["al mumit", "al-mumit", "almumit", "mumit", "al mumiit"] },
    { id: 62, latin: "Al-Hayyu", arabic: "الْحَيُّ", meaning: "Yang Maha Hidup", aliases: ["al hayyu", "al-hayyu", "al hayy", "alhayy", "hayyu"] },
    { id: 63, latin: "Al-Qayyum", arabic: "الْقَيُّومُ", meaning: "Yang Maha Mandiri", aliases: ["al qayyum", "al-qayyum", "alqayyum", "qayyum", "al qayyuum"] },
    { id: 64, latin: "Al-Wajid", arabic: "الْوَاجِدُ", meaning: "Yang Maha Penemu", aliases: ["al wajid", "al-wajid", "alwajid", "wajid", "al waajid"] },
    { id: 65, latin: "Al-Maajid", arabic: "الْمَاجِدُ", meaning: "Yang Maha Mulia", aliases: ["al maajid", "al-maajid", "al majid", "almajid", "maajid"] },
    { id: 66, latin: "Al-Wahid", arabic: "الْوَاحِدُ", meaning: "Yang Maha Tunggal", aliases: ["al wahid", "al-wahid", "alwahid", "wahid", "al waahid"] },
    { id: 67, latin: "Al-Ahad", arabic: "الْأَحَدُ", meaning: "Yang Maha Esa", aliases: ["al ahad", "al-ahad", "alahad", "ahad"] },
    { id: 68, latin: "As-Samad", arabic: "الصَّمَدُ", meaning: "Yang Maha Dibutuhkan", aliases: ["as samad", "as-samad", "assamad", "samad", "as shamad"] },
    { id: 69, latin: "Al-Qadir", arabic: "الْقَادِرُ", meaning: "Yang Maha Menentukan", aliases: ["al qadir", "al-qadir", "alqadir", "qadir", "al qaadir"] },
    { id: 70, latin: "Al-Muqtadir", arabic: "الْمُقْتَدِرُ", meaning: "Yang Maha Berkuasa", aliases: ["al muqtadir", "al-muqtadir", "almuqtadir", "muqtadir"] },
    { id: 71, latin: "Al-Muqaddim", arabic: "الْمُقَدِّمُ", meaning: "Yang Maha Mendahulukan", aliases: ["al muqaddim", "al-muqaddim", "almuqaddim", "muqaddim"] },
    { id: 72, latin: "Al-Mu'akkhir", arabic: "الْمُؤَخِّرُ", meaning: "Yang Maha Mengakhirkan", aliases: ["al mu'akkhir", "al-mu'akkhir", "al muakkhir", "almuakkhir", "muakkhir"] },
    { id: 73, latin: "Al-Awwal", arabic: "الْأَوَّلُ", meaning: "Yang Maha Awal", aliases: ["al awwal", "al-awwal", "alawwal", "awwal"] },
    { id: 74, latin: "Al-Akhir", arabic: "الْآخِرُ", meaning: "Yang Maha Akhir", aliases: ["al akhir", "al-akhir", "alakhir", "akhir", "al aakhir"] },
    { id: 75, latin: "Az-Zhahir", arabic: "الظَّاهِرُ", meaning: "Yang Maha Nyata", aliases: ["az zhahir", "az-zhahir", "azzhahir", "zhahir", "az zhaahir"] },
    { id: 76, latin: "Al-Bathin", arabic: "الْبَاطِنُ", meaning: "Yang Maha Gaib", aliases: ["al bathin", "al-bathin", "albathin", "bathin", "al baathin"] },
    { id: 77, latin: "Al-Wali", arabic: "الْوَالِي", meaning: "Yang Maha Memerintah", aliases: ["al wali", "al-wali", "alwali", "wali", "al waali"] },
    { id: 78, latin: "Al-Muta'ali", arabic: "الْمُتَعَالِي", meaning: "Yang Maha Tinggi", aliases: ["al muta'ali", "al-muta'ali", "al mutaali", "almutaali", "mutaali", "al muta'aalii"] },
    { id: 79, latin: "Al-Barr", arabic: "الْبَرُّ", meaning: "Yang Maha Penderma", aliases: ["al barr", "al-barr", "albarr", "barr", "al barru"] },
    { id: 80, latin: "At-Tawwab", arabic: "التَّوَّابُ", meaning: "Yang Maha Penerima Taubat", aliases: ["at tawwab", "at-tawwab", "attawwab", "tawwab"] },
    { id: 81, latin: "Al-Muntaqim", arabic: "الْمُنْتَقِمُ", meaning: "Yang Maha Pemberi Balasan", aliases: ["al muntaqim", "al-muntaqim", "almuntaqim", "muntaqim"] },
    { id: 82, latin: "Al-'Afuww", arabic: "الْعَفُوُّ", meaning: "Yang Maha Pemaaf", aliases: ["al 'afuww", "al-afuww", "al afuw", "alafuw", "afuww", "al afuuw"] },
    { id: 83, latin: "Ar-Ra'uf", arabic: "الرَّؤُوفُ", meaning: "Yang Maha Pengasuh", aliases: ["ar ra'uf", "ar-ra'uf", "ar rauf", "arrauf", "rauf", "ar ra'uuf"] },
    { id: 84, latin: "Malikul Mulk", arabic: "مَالِكُ الْمُلْكِ", meaning: "Yang Maha Penguasa Kerajaan", aliases: ["malikul mulk", "malikul-mulk", "malikulmulk"] },
    { id: 85, latin: "Dzul Jalaali Wal Ikram", arabic: "ذُو الْجَلَالِ وَالْإِكْرَامِ", meaning: "Yang Memiliki Keagungan dan Kemuliaan", aliases: ["dzul jalaali wal ikram", "dzul jalaali wal ikraam", "dzuljalal walikram"] },
    { id: 86, latin: "Al-Muqsith", arabic: "الْمُقْسِطُ", meaning: "Yang Maha Pemberi Keadilan", aliases: ["al muqsith", "al-muqsith", "almuqsith", "muqsith", "al muqsith"] },
    { id: 87, latin: "Al-Jami'", arabic: "الْجَامِعُ", meaning: "Yang Maha Mengumpulkan", aliases: ["al jami'", "al-jami'", "al jami", "aljami", "jami", "al jamii'"] },
    { id: 88, latin: "Al-Ghaniyy", arabic: "الْغَنِيُّ", meaning: "Yang Maha Kaya", aliases: ["al ghaniyy", "al-ghaniyy", "al ghani", "alghani", "ghaniyy"] },
    { id: 89, latin: "Al-Mughni", arabic: "الْمُغْنِي", meaning: "Yang Maha Memberi Kekayaan", aliases: ["al mughni", "al-mughni", "almughni", "mughni", "al mughnii"] },
    { id: 90, latin: "Al-Mani'", arabic: "الْمَانِعُ", meaning: "Yang Maha Mencegah", aliases: ["al mani'", "al-mani'", "al mani", "almani", "mani", "al maani'"] },
    { id: 91, latin: "Adh-Dharr", arabic: "الضَّارُّ", meaning: "Yang Maha Penimpa Kemudharatan", aliases: ["adh dharr", "adh-dharr", "ad dhaar", "ad-dhaar", "dharr", "dhaar"] },
    { id: 92, latin: "An-Nafi'", arabic: "النَّافِعُ", meaning: "Yang Maha Memberi Manfaat", aliases: ["an nafi'", "an-nafi'", "an nafi", "annafi", "nafi", "an nafii'"] },
    { id: 93, latin: "An-Nur", arabic: "النُّورُ", meaning: "Yang Maha Bercahaya", aliases: ["an nur", "an-nur", "annur", "nur", "an nuur"] },
    { id: 94, latin: "Al-Hadi", arabic: "الْهَادِي", meaning: "Yang Maha Memberi Petunjuk", aliases: ["al hadi", "al-hadi", "alhadi", "hadi", "al haadii"] },
    { id: 95, latin: "Al-Badi'", arabic: "الْبَدِيعُ", meaning: "Yang Maha Pencipta Tiada Bandingnya", aliases: ["al badi'", "al-badi'", "al badi", "albadi", "badi", "al badii'"] },
    { id: 96, latin: "Al-Baqi", arabic: "الْبَاقِي", meaning: "Yang Maha Kekal", aliases: ["al baqi", "al-baqi", "albaqi", "baqi", "al baaqii"] },
    { id: 97, latin: "Al-Warits", arabic: "الْوَارِثُ", meaning: "Yang Maha Pewaris", aliases: ["al warits", "al-warits", "alwarits", "warits", "al waarits"] },
    { id: 98, latin: "Ar-Rasyid", arabic: "الرَّشِيدُ", meaning: "Yang Maha Pandai", aliases: ["ar rasyid", "ar-rasyid", "arrasyid", "rasyid", "ar rasyiid"] },
    { id: 99, latin: "As-Shabur", arabic: "الصَّبُورُ", meaning: "Yang Maha Sabar", aliases: ["as shabur", "as-shabur", "asshabur", "shabur", "as shabuur"] }
];

/**
 * ============================================================
 * AUDIO
 * ============================================================
 */

let soundEnabled = true;
let audioCtx = null;

/**
 * @param {'correct'|'wrong'|'win'} type
 */
function playSound(type) {
    if (!soundEnabled) return;

    try {
        if (!audioCtx) {
            const AudioContextClass =
                window.AudioContext ||
                window.webkitAudioContext;

            if (!AudioContextClass) return;

            audioCtx = new AudioContextClass();
        }

        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (type === 'correct') {
            osc.type = 'sine';

            osc.frequency.setValueAtTime(
                523.25,
                audioCtx.currentTime
            );

            osc.frequency.exponentialRampToValueAtTime(
                659.25,
                audioCtx.currentTime + 0.15
            );

            gain.gain.setValueAtTime(
                0.2,
                audioCtx.currentTime
            );

            gain.gain.exponentialRampToValueAtTime(
                0.01,
                audioCtx.currentTime + 0.25
            );

            osc.start();
            osc.stop(audioCtx.currentTime + 0.25);

        } else if (type === 'wrong') {
            osc.type = 'sawtooth';

            osc.frequency.setValueAtTime(
                220,
                audioCtx.currentTime
            );

            osc.frequency.exponentialRampToValueAtTime(
                130,
                audioCtx.currentTime + 0.2
            );

            gain.gain.setValueAtTime(
                0.25,
                audioCtx.currentTime
            );

            gain.gain.exponentialRampToValueAtTime(
                0.01,
                audioCtx.currentTime + 0.25
            );

            osc.start();
            osc.stop(audioCtx.currentTime + 0.25);

        } else if (type === 'win') {
            osc.type = 'triangle';

            osc.frequency.setValueAtTime(
                440,
                audioCtx.currentTime
            );

            osc.frequency.setValueAtTime(
                554.37,
                audioCtx.currentTime + 0.1
            );

            osc.frequency.setValueAtTime(
                659.25,
                audioCtx.currentTime + 0.2
            );

            gain.gain.setValueAtTime(
                0.3,
                audioCtx.currentTime
            );

            gain.gain.exponentialRampToValueAtTime(
                0.01,
                audioCtx.currentTime + 0.5
            );

            osc.start();
            osc.stop(audioCtx.currentTime + 0.5);
        }
    } catch (e) {
        console.log("Audio speech/context issue");
    }
}

function toggleSound() {
    soundEnabled = !soundEnabled;

    const btn = document.getElementById('sound-btn');
    const icon = document.getElementById('sound-icon');

    if (!btn || !icon) return;

    if (soundEnabled) {
        btn.className =
            "p-2 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-gold-400 border border-gold-500/20 transition";

        icon.className =
            "fa-solid fa-volume-high";
    } else {
        btn.className =
            "p-2 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-400 border border-rose-500/20 transition";

        icon.className =
            "fa-solid fa-volume-xmark";
    }
}

/**
 * @param {string} latinText
 */
function speakAsmaulHusna(latinText) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();

        const utterance =
            new SpeechSynthesisUtterance(latinText);

        utterance.lang = 'id-ID';
        utterance.rate = 0.85;

        window.speechSynthesis.speak(utterance);
    }
}

/**
 * ============================================================
 * NAVIGATION
 * ============================================================
 */

/** @type {'lobby'|'mode1'|'mode2'|'mode3'} */
let currentTab = 'lobby';

/**
 * @param {'lobby'|'mode1'|'mode2'|'mode3'} tabId
 */
function switchTab(tabId) {
    currentTab = tabId;

    ['lobby', 'mode1', 'mode2', 'mode3'].forEach(id => {
        const view =
            document.getElementById(`view-${id}`);

        const tab =
            document.getElementById(`tab-${id}`);

        if (!view) return;

       if (id === currentTab)  {
            view.classList.remove('hidden');

            if (tab) {
                tab.className =
                    "px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-semibold transition flex items-center gap-2 bg-emerald-700 text-white shadow";
            }
        } else {
            view.classList.add('hidden');

            if (tab) {
                tab.className =
                    "px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-semibold transition flex items-center gap-2 text-slate-300 hover:text-white";
            }
        }
    });

    if (tabId === 'mode2') {
        setTimeout(() => {
            const input =
                document.getElementById('mode2-input');

            if (input) {
                input.focus();
            }
        }, 100);
    }

    if (tabId === 'lobby') {
        updateLobbyStats();
    }
}

function updateLobbyStats() {
    const best =
        localStorage.getItem('asmaul_best_streak') || '0';

    const element =
        document.getElementById('lobby-best-streak');

    if (element) {
        element.innerText = best;
    }
}

/**
 * ============================================================
 * MODE 1
 * ============================================================
 */

/** @type {{
 * remainingIds: number[],
 * currentTarget: AsmaulHusnaItem|null,
 * correctCount: number,
 * wrongCount: number,
 * startTime: number|null,
 * timerInterval: number|null,
 * displayMode: 'both'|'num'|'name',
 * answeredMap: Record<number, boolean>
 * }} */
let mode1State = {
    remainingIds: [],
    currentTarget: null,
    correctCount: 0,
    wrongCount: 0,
    startTime: null,
    timerInterval: null,
    displayMode: 'both',
    answeredMap: {}
};

function initMode1Game() {
    mode1State.remainingIds =
        Array.from(
            { length: 99 },
            (_, i) => i + 1
        );

    mode1State.correctCount = 0;
    mode1State.wrongCount = 0;
    mode1State.answeredMap = {};
    mode1State.startTime = Date.now();

    updateMode1Counters();
    renderMode1Grid();
    nextMode1Target();

    if (mode1State.timerInterval !== null) {
        clearInterval(mode1State.timerInterval);
    }

    mode1State.timerInterval =
        window.setInterval(
            updateMode1Timer,
            1000
        );
}

function updateMode1Timer() {
    if (!mode1State.startTime) return;

    const elapsed =
        Math.floor(
            (Date.now() - mode1State.startTime) / 1000
        );

    const mins =
        String(
            Math.floor(elapsed / 60)
        ).padStart(2, '0');

    const secs =
        String(
            elapsed % 60
        ).padStart(2, '0');

    const timer =
        document.getElementById('mode1-timer');

    if (timer) {
        timer.innerText =
            `${mins}:${secs}`;
    }
}

function updateMode1Counters() {
    const correct =
        document.getElementById('mode1-correct');

    const wrong =
        document.getElementById('mode1-wrong');

    const progressText =
        document.getElementById('mode1-progress-text');

    const progressBar =
        document.getElementById('mode1-progress-bar');

    if (correct) {
        correct.innerText =
            String(mode1State.correctCount);
    }

    if (wrong) {
        wrong.innerText =
            String(mode1State.wrongCount);
    }

    const progress =
        mode1State.correctCount;

    if (progressText) {
        progressText.innerText =
            `${progress} / 99`;
    }

    if (progressBar) {
        progressBar.style.width =
            `${(progress / 99) * 100}%`;
    }
}

function nextMode1Target() {
    if (mode1State.remainingIds.length === 0) {
        if (mode1State.timerInterval !== null) {
            clearInterval(
                mode1State.timerInterval
            );

            mode1State.timerInterval = null;
        }

        playSound('win');

        if (typeof confetti === 'function') {
            confetti({
                particleCount: 120,
                spread: 80,
                origin: { y: 0.6 }
            });
        }

        const timer =
            document.getElementById('mode1-timer');

        showModal(
            'MasyaAllah, Selesai!',
            'Kamu berhasil menemukan seluruh 99 Asmaul Husna dalam tabel!',
            [
                `Waktu Tempuh: ${timer ? timer.innerText : '00:00'}`,
                `Jawaban Benar: ${mode1State.correctCount}`,
                `Jawaban Salah: ${mode1State.wrongCount}`
            ]
        );

        return;
    }

    const randomIndex =
        Math.floor(
            Math.random() *
            mode1State.remainingIds.length
        );

    const targetId =
        mode1State.remainingIds[randomIndex];

    const target =
        ASMAUL_HUSNA.find(
            item => item.id === targetId
        );

    if (!target) return;

    mode1State.currentTarget = target;

    const card =
        document.getElementById(
            'mode1-prompt-card'
        );

    if (card) {
        card.classList.remove(
            'animate-shake'
        );

        void card.offsetWidth;
    }

    const arabic =
        document.getElementById(
            'mode1-prompt-arabic'
        );

    const latin =
        document.getElementById(
            'mode1-prompt-latin'
        );

    const meaning =
        document.getElementById(
            'mode1-prompt-meaning'
        );

    if (arabic) {
        arabic.innerText =
            target.arabic;
    }

    if (latin) {
        latin.innerText =
            target.latin;
    }

    if (meaning) {
        meaning.innerText =
            `"${target.meaning}"`;
    }
}

function renderMode1Grid() {
    const grid =
        document.getElementById(
            'mode1-grid'
        );

    if (!grid) return;

    const fragment =
        document.createDocumentFragment();

    for (let i = 1; i <= 99; i++) {
        const item =
            ASMAUL_HUSNA.find(
                a => a.id === i
            );

        if (!item) continue;

        const tile =
            document.createElement('button');

        tile.id = `tile-${i}`;

        const isAnswered =
            Boolean(
                mode1State.answeredMap[i]
            );

        let baseStyle =
            "glass-card rounded-xl p-1.5 sm:p-2 text-center flex flex-col items-center justify-center min-h-[58px] sm:min-h-[66px] relative overflow-hidden border transition select-none cursor-pointer";

        if (isAnswered) {
            baseStyle +=
                " tile-correct text-white";
        } else {
            baseStyle +=
                " hover:bg-emerald-800/60 border-emerald-800/60 text-slate-200";
        }

        tile.className =
            baseStyle;

        tile.onclick =
            () => handleTileClick(i);

        if (mode1State.displayMode === 'both') {
            tile.innerHTML = `
                <span class="text-[10px] font-mono text-gold-400 font-bold leading-none mb-0.5">${i}</span>
                <span class="text-[11px] sm:text-xs font-bold leading-tight line-clamp-1 ${isAnswered ? 'text-gold-300' : 'text-slate-100'}">${item.latin}</span>
                ${isAnswered ? '<i class="fa-solid fa-check text-gold-400 text-[10px] mt-0.5"></i>' : ''}
            `;
        } else if (mode1State.displayMode === 'num') {
            tile.innerHTML = `
                <span class="text-base sm:text-lg font-black font-mono tracking-tight ${isAnswered ? 'text-gold-300' : 'text-slate-100'}">${i}</span>
                ${isAnswered ? '<i class="fa-solid fa-check text-gold-400 text-xs mt-0.5"></i>' : ''}
            `;
        } else {
            tile.innerHTML = `
                <span class="text-[11px] sm:text-xs font-bold leading-tight line-clamp-2">${item.latin}</span>
                ${isAnswered ? '<i class="fa-solid fa-check text-gold-400 text-[10px] mt-0.5"></i>' : ''}
            `;
        }

        fragment.appendChild(tile);
    }

    grid.innerHTML = '';
    grid.appendChild(fragment);
}

/**
 * @param {number} clickedId
 */
function handleTileClick(clickedId) {
    if (!mode1State.currentTarget) return;

    if (mode1State.answeredMap[clickedId]) {
        return;
    }

    const tile =
        document.getElementById(
            `tile-${clickedId}`
        );

    if (!tile) return;

    const currentTarget =
        mode1State.currentTarget;

    if (clickedId === currentTarget.id) {
        playSound('correct');

        mode1State.correctCount++;
        mode1State.answeredMap[clickedId] =
            true;

        mode1State.remainingIds =
            mode1State.remainingIds.filter(
                id => id !== clickedId
            );

        tile.className =
            "glass-card rounded-xl p-1.5 sm:p-2 text-center flex flex-col items-center justify-center min-h-[58px] sm:min-h-[66px] relative overflow-hidden border tile-correct text-white select-none";

        const item =
            ASMAUL_HUSNA.find(
                a => a.id === clickedId
            );

        if (!item) return;

        if (mode1State.displayMode === 'both') {
            tile.innerHTML = `
                <span class="text-[10px] font-mono text-gold-400 font-bold leading-none mb-0.5">${clickedId}</span>
                <span class="text-[11px] sm:text-xs font-bold leading-tight line-clamp-1 text-gold-300">${item.latin}</span>
                <i class="fa-solid fa-check text-gold-400 text-[10px] mt-0.5"></i>
            `;
        } else if (mode1State.displayMode === 'num') {
            tile.innerHTML = `
                <span class="text-base sm:text-lg font-black font-mono tracking-tight text-gold-300">${clickedId}</span>
                <i class="fa-solid fa-check text-gold-400 text-xs mt-0.5"></i>
            `;
        } else {
            tile.innerHTML = `
                <span class="text-[11px] sm:text-xs font-bold leading-tight line-clamp-2">${item.latin}</span>
                <i class="fa-solid fa-check text-gold-400 text-[10px] mt-0.5"></i>
            `;
        }

        updateMode1Counters();
        nextMode1Target();

    } else {
        playSound('wrong');

        mode1State.wrongCount++;

        tile.classList.add(
            'animate-shake',
            'bg-rose-900/80',
            'border-rose-500'
        );

        setTimeout(() => {
            tile.classList.remove(
                'animate-shake',
                'bg-rose-900/80',
                'border-rose-500'
            );
        }, 400);

        updateMode1Counters();
    }
}

/**
 * @param {'both'|'num'|'name'} mode
 */
function setGridDisplayMode(mode) {
    mode1State.displayMode = mode;

    const btnBoth =
        document.getElementById(
            'btn-disp-both'
        );

    const btnNum =
        document.getElementById(
            'btn-disp-num'
        );

    const btnName =
        document.getElementById(
            'btn-disp-name'
        );

    if (!btnBoth || !btnNum || !btnName) {
        return;
    }

    btnBoth.className =
        "px-2.5 py-1 rounded-lg text-emerald-200 hover:bg-emerald-800 bg-emerald-900";

    btnNum.className =
        "px-2.5 py-1 rounded-lg text-emerald-200 hover:bg-emerald-800 bg-emerald-900";

    btnName.className =
        "px-2.5 py-1 rounded-lg text-emerald-200 hover:bg-emerald-800 bg-emerald-900";

    if (mode === 'both') {
        btnBoth.className =
            "px-2.5 py-1 rounded-lg bg-gold-500 text-emerald-950 font-bold shadow";
    } else if (mode === 'num') {
        btnNum.className =
            "px-2.5 py-1 rounded-lg bg-gold-500 text-emerald-950 font-bold shadow";
    } else {
        btnName.className =
            "px-2.5 py-1 rounded-lg bg-gold-500 text-emerald-950 font-bold shadow";
    }

    renderMode1Grid();
}

function giveMode1Hint() {
    if (!mode1State.currentTarget) {
        return;
    }

    const targetId =
        mode1State.currentTarget.id;

    const start =
        Math.floor(
            (targetId - 1) / 25
        ) * 25 + 1;

    const end =
        Math.min(
            start + 24,
            99
        );

    for (let i = start; i <= end; i++) {
        const t =
            document.getElementById(
                `tile-${i}`
            );

        if (
            t &&
            !mode1State.answeredMap[i]
        ) {
            t.classList.add(
                'ring-2',
                'ring-gold-400',
                'bg-gold-500/30'
            );

            setTimeout(() => {
                t.classList.remove(
                    'ring-2',
                    'ring-gold-400',
                    'bg-gold-500/30'
                );
            }, 1800);
        }
    }
}

function restartMode1Game() {
    initMode1Game();
}

/**
 * ============================================================
 * MODE 2
 * ============================================================
 */

/** @type {{
 * currentNumber: number,
 * history: AsmaulHusnaItem[],
 * bestStreak: number
 * }} */
let mode2State = {
    currentNumber: 1,
    history: [],
    bestStreak:
        Number(
            localStorage.getItem(
                'asmaul_best_streak'
            ) || 0
        )
};

function initMode2Game() {
    mode2State.currentNumber = 1;
    mode2State.history = [];

    updateMode2UI();
    renderMode2Suggestions();

    const best =
        document.getElementById(
            'mode2-best-streak'
        );

    if (best) {
        best.innerText =
            String(
                mode2State.bestStreak
            );
    }
}

function updateMode2UI() {
    const numberElement =
        document.getElementById(
            'mode2-current-num'
        );

    const streakElement =
        document.getElementById(
            'mode2-streak'
        );

    const input =
        document.getElementById(
            'mode2-input'
        );

    if (numberElement) {
        numberElement.innerText =
            `#${mode2State.currentNumber}`;
    }

    if (streakElement) {
        streakElement.innerText =
            `${mode2State.currentNumber - 1} / 99`;
    }

    if (input) {
        input.value = '';
    }

    const histDiv =
        document.getElementById(
            'mode2-history'
        );

    if (!histDiv) return;

    histDiv.innerHTML = '';

    mode2State.history
        .slice(-5)
        .forEach(item => {
            const badge =
                document.createElement(
                    'span'
                );

            badge.className =
                "px-2.5 py-1 rounded-lg bg-emerald-800/80 border border-emerald-600 text-xs text-emerald-200 font-mono flex items-center gap-1 whitespace-nowrap shadow-sm";

            badge.innerHTML =
                `<i class="fa-solid fa-check text-gold-400 text-[10px]"></i> #${item.id} ${item.latin}`;

            histDiv.appendChild(
                badge
            );
        });
}

/**
 * @param {string} str
 * @returns {string}
 */
function normalizeText(str) {
    return str
        .toLowerCase()
        .replace(/['’`-]/g, '')
        .replace(/\s+/g, '')
        .trim();
}

/**
 * @param {SubmitEvent} e
 */
function handleMode2Submit(e) {
    e.preventDefault();

    const input =
        document.getElementById(
            'mode2-input'
        );

    if (!(input instanceof HTMLInputElement)) {
        return;
    }

    const inputVal =
        input.value;

    if (!inputVal.trim()) {
        return;
    }

    const targetItem =
        ASMAUL_HUSNA.find(
            a =>
                a.id ===
                mode2State.currentNumber
        );

    if (!targetItem) {
        return;
    }

    const normalizedInput =
        normalizeText(inputVal);

    const isMatch =
        targetItem.aliases.some(
            alias =>
                normalizeText(alias) ===
                normalizedInput
        );

    if (isMatch) {
        playSound('correct');

        mode2State.history.push(
            targetItem
        );

        mode2State.currentNumber++;

        if (
            mode2State.currentNumber - 1 >
            mode2State.bestStreak
        ) {
            mode2State.bestStreak =
                mode2State.currentNumber - 1;

            localStorage.setItem(
                'asmaul_best_streak',
                String(
                    mode2State.bestStreak
                )
            );

            const best =
                document.getElementById(
                    'mode2-best-streak'
                );

            if (best) {
                best.innerText =
                    String(
                        mode2State.bestStreak
                    );
            }

            updateLobbyStats();
        }

        if (
            mode2State.currentNumber > 99
        ) {
            playSound('win');

            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 150,
                    spread: 90
                });
            }

            showModal(
                'MasyaAllah, Sempurna!',
                'Kamu berhasil mengurutkan seluruh 99 Asmaul Husna secara presisi tanpa kesalahan!',
                [
                    'Streak Terus-Menerus: 99 / 99',
                    'Status: Hafal Sempurna!'
                ]
            );

            restartMode2Game();

            return;
        }

        updateMode2UI();
        renderMode2Suggestions();

    } else {
        playSound('wrong');

        const streakReached =
            mode2State.currentNumber - 1;

        showModal(
            'Game Over! Salah Kata',
            `Jawabanmu "${inputVal}" salah untuk nomor #${mode2State.currentNumber}.`,
            [
                `Nomor #${mode2State.currentNumber} yang benar: ${targetItem.latin} (${targetItem.arabic})`,
                `Arti: "${targetItem.meaning}"`,
                `Streak Hafalan Berhasil: ${streakReached} Nama`
            ],
            true
        );

        restartMode2Game();
    }
}

function renderMode2Suggestions() {
    const container =
        document.getElementById(
            'mode2-suggestions'
        );

    if (!container) return;

    container.innerHTML = '';

    const currentItem =
        ASMAUL_HUSNA.find(
            a =>
                a.id ===
                mode2State.currentNumber
        );

    if (!currentItem) return;

    let pool =
        ASMAUL_HUSNA.filter(
            a =>
                a.id !==
                mode2State.currentNumber
        );

    const distractors =
        [];

    for (let i = 0; i < 5; i++) {
        if (pool.length === 0) {
            break;
        }

        const randIdx =
            Math.floor(
                Math.random() *
                pool.length
            );

        distractors.push(
            pool[randIdx]
        );

        pool.splice(
            randIdx,
            1
        );
    }

    const candidates =
        [
            currentItem,
            ...distractors
        ];

    candidates.sort(
        () =>
            Math.random() - 0.5
    );

    candidates.forEach(cand => {
        const btn =
            document.createElement(
                'button'
            );

        btn.type = 'button';

        btn.className =
            "px-3 py-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-emerald-200 border border-emerald-700/80 text-xs transition font-medium cursor-pointer shadow-sm active:scale-95";

        btn.innerText =
            cand.latin;

        btn.onclick = () => {
            const input =
                document.getElementById(
                    'mode2-input'
                );

            const form =
                document.getElementById(
                    'mode2-form'
                );

            if (
                input instanceof
                HTMLInputElement
            ) {
                input.value =
                    cand.latin;
            }

            if (
                form instanceof
                HTMLFormElement
            ) {
                form.requestSubmit();
            }
        };

        container.appendChild(
            btn
        );
    });
}

function restartMode2Game() {
    initMode2Game();
}

/**
 * ============================================================
 * MODE 3
 * ============================================================
 */

let mode3TableView = false;

/**
 * @param {AsmaulHusnaItem[]} filteredList
 */
function renderMode3Content(
    filteredList = ASMAUL_HUSNA
) {
    const gridContainer =
        document.getElementById(
            'mode3-container-grid'
        );

    const tableBody =
        document.getElementById(
            'mode3-table-body'
        );

    if (!gridContainer || !tableBody) {
        return;
    }

    const gridFrag =
        document.createDocumentFragment();

    const tableFrag =
        document.createDocumentFragment();

    filteredList.forEach(item => {

        const card =
            document.createElement(
                'div'
            );

        card.className =
            "glass-card rounded-2xl p-4 flex flex-col justify-between relative group hover:border-gold-400 transition shadow-md";

        card.innerHTML = `
            <div class="flex justify-between items-start mb-2">
                <span class="w-7 h-7 rounded-lg bg-gold-500/20 text-gold-400 font-mono text-xs font-bold flex items-center justify-center border border-gold-500/30">
                    ${item.id}
                </span>

                <button
                    type="button"
                    onclick="speakAsmaulHusna('${item.latin}')"
                    class="text-slate-400 hover:text-gold-400 transition p-1"
                    title="Dengarkan Suara"
                >
                    <i class="fa-solid fa-volume-high text-sm"></i>
                </button>
            </div>

            <div class="text-center my-2">
                <div class="arabic-text text-3xl font-bold text-slate-100 mb-1">
                    ${item.arabic}
                </div>

                <div class="text-base font-bold text-gold-300">
                    ${item.latin}
                </div>

                <div class="text-xs text-emerald-200/80 italic mt-0.5">
                    "${item.meaning}"
                </div>
            </div>

            <div class="pt-2 border-t border-emerald-800/40 mt-2 flex justify-end">
                <button
                    type="button"
                    onclick="openDetailModal(${item.id})"
                    class="text-[11px] text-emerald-300 hover:text-white flex items-center gap-1 font-medium"
                >
                    <span>Detail</span>
                    <i class="fa-solid fa-chevron-right text-[9px]"></i>
                </button>
            </div>
        `;

        gridFrag.appendChild(
            card
        );

        const row =
            document.createElement(
                'tr'
            );

        row.className =
            "hover:bg-emerald-900/40 transition";

        row.innerHTML = `
            <td class="py-3 px-4 font-mono font-bold text-gold-400">
                ${item.id}
            </td>

            <td class="py-3 px-4 arabic-text text-xl font-bold">
                ${item.arabic}
            </td>

            <td class="py-3 px-4 font-bold text-slate-100">
                ${item.latin}
            </td>

            <td class="py-3 px-4 text-emerald-200">
                ${item.meaning}
            </td>

            <td class="py-3 px-4 text-center">
                <div class="flex items-center justify-center gap-2">

                    <button
                        type="button"
                        onclick="speakAsmaulHusna('${item.latin}')"
                        class="p-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-gold-400 transition"
                        title="Suara"
                    >
                        <i class="fa-solid fa-volume-high text-xs"></i>
                    </button>

                    <button
                        type="button"
                        onclick="openDetailModal(${item.id})"
                        class="p-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-slate-200 transition"
                        title="Detail"
                    >
                        <i class="fa-solid fa-circle-info text-xs"></i>
                    </button>

                </div>
            </td>
        `;

        tableFrag.appendChild(
            row
        );
    });

    gridContainer.innerHTML = '';
    gridContainer.appendChild(
        gridFrag
    );

    tableBody.innerHTML = '';
    tableBody.appendChild(
        tableFrag
    );
}

function filterMode3Table() {
    const search =
        document.getElementById(
            'mode3-search'
        );

    if (!search) return;

    const query =
        search.value
            .toLowerCase()
            .trim();

    if (!query) {
        renderMode3Content(
            ASMAUL_HUSNA
        );

        return;
    }

    const filtered =
        ASMAUL_HUSNA.filter(
            item => {
                return (
                    item.id
                        .toString() ===
                        query ||

                    item.latin
                        .toLowerCase()
                        .includes(query) ||

                    item.meaning
                        .toLowerCase()
                        .includes(query) ||

                    item.arabic.includes(
                        query
                    )
                );
            }
        );

    renderMode3Content(
        filtered
    );
}

function toggleMode3View() {
    mode3TableView =
        !mode3TableView;

    const gridView =
        document.getElementById(
            'mode3-container-grid'
        );

    const tableView =
        document.getElementById(
            'mode3-container-table'
        );

    if (!gridView || !tableView) {
        return;
    }

    if (mode3TableView) {
        gridView.classList.add(
            'hidden'
        );

        tableView.classList.remove(
            'hidden'
        );
    } else {
        gridView.classList.remove(
            'hidden'
        );

        tableView.classList.add(
            'hidden'
        );
    }
}

/**
 * @param {string} title
 * @param {string} desc
 * @param {string[]} statsArray
 * @param {boolean} isError
 */
function showModal(
    title,
    desc,
    statsArray = [],
    isError = false
) {
    const modal =
        document.getElementById(
            'game-modal'
        );

    const icon =
        document.getElementById(
            'modal-icon'
        );

    const modalTitle =
        document.getElementById(
            'modal-title'
        );

    const modalDesc =
        document.getElementById(
            'modal-desc'
        );

    const statsDiv =
        document.getElementById(
            'modal-stats'
        );

    if (
        !modal ||
        !icon ||
        !modalTitle ||
        !modalDesc ||
        !statsDiv
    ) {
        return;
    }

    modalTitle.innerText =
        title;

    modalDesc.innerText =
        desc;

    if (isError) {
        icon.className =
            "text-5xl mb-3 text-rose-500 animate-bounce";

        icon.innerHTML =
            '<i class="fa-solid fa-circle-exclamation"></i>';
    } else {
        icon.className =
            "text-5xl mb-3 text-gold-400 animate-bounce";

        icon.innerHTML =
            '<i class="fa-solid fa-trophy"></i>';
    }

    statsDiv.innerHTML =
        statsArray
            .map(
                s =>
                    `<p>${s}</p>`
            )
            .join('');

    modal.classList.remove(
        'hidden'
    );
}

function closeModal() {
    const modal =
        document.getElementById(
            'game-modal'
        );

    if (modal) {
        modal.classList.add(
            'hidden'
        );
    }
}

/**
 * @param {number} id
 */
function openDetailModal(id) {
    const item =
        ASMAUL_HUSNA.find(
            a => a.id === id
        );

    if (!item) return;

    const detailNum =
        document.getElementById(
            'detail-num'
        );

    const detailArabic =
        document.getElementById(
            'detail-arabic'
        );

    const detailLatin =
        document.getElementById(
            'detail-latin'
        );

    const detailMeaning =
        document.getElementById(
            'detail-meaning'
        );

    const detailDesc =
        document.getElementById(
            'detail-desc'
        );

    const audioBtn =
        document.getElementById(
            'detail-audio-btn'
        );

    const detailModal =
        document.getElementById(
            'detail-modal'
        );

    if (detailNum) {
        detailNum.innerText =
            `No. ${item.id} dari 99`;
    }

    if (detailArabic) {
        detailArabic.innerText =
            item.arabic;
    }

    if (detailLatin) {
        detailLatin.innerText =
            item.latin;
    }

    if (detailMeaning) {
        detailMeaning.innerText =
            `"${item.meaning}"`;
    }

    if (detailDesc) {
        detailDesc.innerText =
            `Allah SWT memiliki nama ${item.latin} yang bermakna ${item.meaning}. Mengingat, membaca, serta meyakini maknanya membawa kedamaian jiwa dan keberkahan hidup.`;
    }

    if (audioBtn) {
        audioBtn.onclick =
            () =>
                speakAsmaulHusna(
                    item.latin
                );
    }

    if (detailModal) {
        detailModal.classList.remove(
            'hidden'
        );
    }
}

function closeDetailModal() {
    const modal =
        document.getElementById(
            'detail-modal'
        );

    if (modal) {
        modal.classList.add(
            'hidden'
        );
    }
}

/**
 * ============================================================
 * APPLICATION INITIALIZATION
 * ============================================================
 */

function initializeApp() {
    updateLobbyStats();

    initMode1Game();

    initMode2Game();

    renderMode3Content();

    const mode2Form =
        document.getElementById(
            'mode2-form'
        );

    if (
        mode2Form instanceof
        HTMLFormElement
    ) {
        /*
         * Hapus inline onsubmit jika masih
         * ada pada index.html.
         *
         * Ini mencegah submit dipanggil dua kali.
         */
        mode2Form.removeAttribute(
            'onsubmit'
        );

        mode2Form.addEventListener(
            'submit',
            handleMode2Submit
        );
    }
}

/**
 * ============================================================
 * HTML INLINE HANDLER REGISTRATION
 * ============================================================
 *
 * Acode/TypeScript sering tidak mengenali bahwa fungsi-fungsi
 * berikut dipanggil dari onclick/onsubmit pada HTML.
 *
 * Dengan memasukkannya ke window, fungsi tetap dapat dipanggil
 * oleh HTML dan tidak dianggap sebagai "never read".
 * ============================================================
 */

Object.assign(window, {
    playSound,
    toggleSound,
    speakAsmaulHusna,
    switchTab,
    updateLobbyStats,

    initMode1Game,
    updateMode1Timer,
    updateMode1Counters,
    nextMode1Target,
    renderMode1Grid,
    handleTileClick,
    setGridDisplayMode,
    giveMode1Hint,
    restartMode1Game,

    initMode2Game,
    updateMode2UI,
    normalizeText,
    handleMode2Submit,
    renderMode2Suggestions,
    restartMode2Game,

    renderMode3Content,
    filterMode3Table,
    toggleMode3View,

    showModal,
    closeModal,
    openDetailModal,
    closeDetailModal
});

/**
 * Jalankan aplikasi setelah seluruh DOM siap.
 */
if (
    document.readyState ===
    'loading'
) {
    document.addEventListener(
        'DOMContentLoaded',
        initializeApp,
        { once: true }
    );
} else {
    initializeApp();
}