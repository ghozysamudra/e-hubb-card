export type Locale = "id" | "en";

export interface Translations {
    // App title and meta
    appName: string;
    appTagline: string;
    appDescription: string;
    designedWithLove: string;

    // Landing page
    startPlaying: string;
    featureQuestions: string;
    featureActions: string;
    featureMinigames: string;

    // Mode selection
    choosePlayMode: string;
    howToPlay: string;
    sameDevice: string;
    sameDeviceDesc: string;
    onlineMode: string;
    onlineModeDesc: string;
    comingSoon: string;
    back: string;

    // Game
    cardsRemaining: string;
    tapToReveal: string;
    drawACard: string;
    cardsLeft: string;
    nextTurn: string;
    endSession: string;
    endSessionConfirm: string;
    cancel: string;
    noMoreCards: string;

    // Turn indicator
    spouseA: string;
    spouseB: string;

    // Complete page
    sessionComplete: string;
    blessingMessage: string;
    sessionSummary: string;
    questions: string;
    actions: string;
    minigames: string;
    playAgain: string;
    backToHome: string;

    // Card types
    questionLabel: string;
    actionLabel: string;
    minigameLabel: string;

    // Categories
    categoryCommUnderstanding: string;
    categoryDreamsGoals: string;
    categoryGratitude: string;
    categoryFunPlayful: string;
    categorySpiritualConnection: string;

    // Settings
    language: string;
    theme: string;
    lightTheme: string;
    darkTheme: string;
    systemTheme: string;
}

export const translations: Record<Locale, Translations> = {
    id: {
        // App title and meta
        appName: "e-Hubb Card",
        appTagline: "Terhubung dengan Pasanganmu",
        appDescription:
            "Permainan kartu digital yang dirancang untuk pasangan suami istri guna membangun percakapan bermakna, hubungan emosional, dan ikatan yang menyenangkan.",
        designedWithLove: "Dirancang dengan cinta, menghormati nilai-nilai Islami",

        // Landing page
        startPlaying: "Mulai Bermain",
        featureQuestions: "Pertanyaan Bermakna",
        featureActions: "Aksi Mempererat",
        featureMinigames: "Mini-game Seru",

        // Mode selection
        choosePlayMode: "Pilih Mode Bermain",
        howToPlay: "Bagaimana kamu ingin bermain bersama?",
        sameDevice: "Satu Perangkat",
        sameDeviceDesc:
            "Berbagi satu perangkat dan bermain bergantian. Cocok untuk malam yang intim bersama.",
        onlineMode: "Mode Online",
        onlineModeDesc:
            "Bermain jarak jauh dengan masing-masing pasangan di perangkatnya. Untuk pasangan LDR.",
        comingSoon: "Segera Hadir",
        back: "Kembali",

        // Game
        cardsRemaining: "kartu tersisa",
        tapToReveal: "Ketuk untuk membuka",
        drawACard: "Ambil Kartu",
        cardsLeft: "kartu tersisa",
        nextTurn: "Giliran Berikutnya →",
        endSession: "Akhiri Sesi",
        endSessionConfirm: "Akhiri sesi ini? Progres akan hilang.",
        cancel: "Batal",
        noMoreCards: "Tidak ada lagi kartu di dek",

        // Turn indicator
        spouseA: "Suami",
        spouseB: "Istri",

        // Complete page
        sessionComplete: "Sesi Selesai!",
        blessingMessage:
            "Semoga Allah SWT memberkahi ikatan kalian dan memperkuat cinta di antara kalian.",
        sessionSummary: "Ringkasan Sesi",
        questions: "Pertanyaan",
        actions: "Aksi",
        minigames: "Mini-game",
        playAgain: "Main Lagi",
        backToHome: "Kembali ke Beranda",

        // Card types
        questionLabel: "Pertanyaan",
        actionLabel: "Aksi",
        minigameLabel: "Mini-game",

        // Categories
        categoryCommUnderstanding: "Komunikasi & Pengertian",
        categoryDreamsGoals: "Mimpi & Tujuan",
        categoryGratitude: "Rasa Syukur & Apresiasi",
        categoryFunPlayful: "Seru & Menyenangkan",
        categorySpiritualConnection: "Koneksi Spiritual",

        // Settings
        language: "Bahasa",
        theme: "Tema",
        lightTheme: "Terang",
        darkTheme: "Gelap",
        systemTheme: "Sistem",
    },
    en: {
        // App title and meta
        appName: "e-Hubb Card",
        appTagline: "Connect with Your Spouse",
        appDescription:
            "A digital card game designed for married couples to foster meaningful conversations, emotional connection, and playful bonding.",
        designedWithLove: "Designed with love, respecting Islamic values",

        // Landing page
        startPlaying: "Start Playing",
        featureQuestions: "Thoughtful Questions",
        featureActions: "Bonding Actions",
        featureMinigames: "Fun Mini-games",

        // Mode selection
        choosePlayMode: "Choose Play Mode",
        howToPlay: "How would you like to play together?",
        sameDevice: "Same Device",
        sameDeviceDesc:
            "Share a single device and take turns. Perfect for cozy evenings together.",
        onlineMode: "Online Mode",
        onlineModeDesc:
            "Play remotely with each spouse on their own device. For long-distance couples.",
        comingSoon: "Coming Soon",
        back: "Back",

        // Game
        cardsRemaining: "cards remaining",
        tapToReveal: "Tap to reveal",
        drawACard: "Draw a Card",
        cardsLeft: "cards left",
        nextTurn: "Next Turn →",
        endSession: "End Session",
        endSessionConfirm: "End this session? Progress will be lost.",
        cancel: "Cancel",
        noMoreCards: "No more cards in deck",

        // Turn indicator
        spouseA: "Husband",
        spouseB: "Wife",

        // Complete page
        sessionComplete: "Session Complete!",
        blessingMessage:
            "May Allah bless your bond and strengthen your love for each other.",
        sessionSummary: "Session Summary",
        questions: "Questions",
        actions: "Actions",
        minigames: "Mini-games",
        playAgain: "Play Again",
        backToHome: "Back to Home",

        // Card types
        questionLabel: "Question",
        actionLabel: "Action",
        minigameLabel: "Mini-game",

        // Categories
        categoryCommUnderstanding: "Communication & Understanding",
        categoryDreamsGoals: "Dreams & Goals",
        categoryGratitude: "Gratitude & Appreciation",
        categoryFunPlayful: "Fun & Playfulness",
        categorySpiritualConnection: "Spiritual Connection",

        // Settings
        language: "Language",
        theme: "Theme",
        lightTheme: "Light",
        darkTheme: "Dark",
        systemTheme: "System",
    },
};

// Card content translations
export const cardTranslations: Record<Locale, Record<string, string>> = {
    id: {
        // Questions
        q1: "Apa satu hal yang aku lakukan yang membuatmu merasa paling dicintai?",
        q2: "Mimpi apa yang kamu punya tapi belum pernah ceritakan padaku?",
        q3: "Kapan kamu merasa paling dekat denganku?",
        q4: "Apa yang bisa aku lakukan untuk membuat keseharianmu lebih mudah?",
        q5: "Apa momen favorit kita dari setahun terakhir?",
        q6: "Jika kita bisa tinggal di mana saja di dunia selama setahun, di mana kamu akan memilih?",
        q7: "Apa yang kamu hargai dariku tapi jarang kamu ungkapkan?",
        q8: "Seperti apa akhir pekan sempurna menurutmu?",
        q9: "Kebiasaan apa yang ingin kita kembangkan bersama?",
        q10: "Kapan momen kamu tahu ingin menikah denganku?",
        q11: "Doa apa yang paling sering kamu panjatkan untuk keluarga kita?",
        q12: "Hal baru apa yang ingin kita pelajari bersama?",
        q13: "Bagaimana aku bisa lebih mendukungmu saat stres?",
        q14: "Apa satu hal dari hubungan kita yang paling membuatmu bangga?",
        q15: "Perbuatan kecil apa yang pernah aku lakukan yang sangat berarti untukmu?",
        q16: "Kenangan masa kecil apa yang membentuk siapa kamu hari ini?",
        q17: "Tradisi apa yang ingin kamu mulai di keluarga kita?",
        q18: "Nasihat terbaik apa yang pernah kamu terima tentang pernikahan?",
        q19: "Jika bisa mengulang satu hari bersamaku, hari mana yang kamu pilih?",
        q20: "Ayat Quran mana yang paling berbicara tentang cinta dan kasih sayang menurutmu?",
        q21: "Apa satu hal yang selalu membuatmu tertawa?",
        q22: "Tujuan apa yang ingin kamu capai dalam lima tahun ke depan?",
        q23: "Sifat apa dariku yang kamu harap anak-anak kita warisi?",
        q24: "Bagaimana kamu lebih suka menerima permintaan maaf?",
        q25: "Ketakutan apa yang belum pernah kamu ceritakan sepenuhnya padaku?",
        q26: "Apa perjalanan imanmu yang ingin kamu bagikan padaku?",
        q27: "Kapan kamu merasa paling damai?",
        q28: "Keahlian atau hobi apa dariku yang kamu kagumi?",
        q29: "Bagaimana kita bisa membuat rumah kita lebih damai?",
        q30: "Ibadah apa yang paling bermakna bagimu?",
        q31: "Tantangan apa yang sudah kita lewati bersama yang membuat kita lebih kuat?",
        q32: "Nasihat apa yang akan kamu berikan ke diri kita yang lebih muda?",
        q33: "Buku atau podcast apa yang ingin kita eksplorasi bersama?",
        q34: "Menurutmu bagaimana cara kita menangani perbedaan pendapat, dan bagaimana kita bisa lebih baik?",
        q35: "Apa satu hal yang aku lakukan yang selalu mencerahkan harimu?",

        // Actions
        a1: "Berpegangtangan dan bagikan tiga hal yang kalian syukuri tentang satu sama lain.",
        a2: "Berikan pasanganmu pujian tulus tentang sesuatu yang bukan fisik.",
        a3: "Berdoa bersama untuk pernikahan dan keluarga kalian.",
        a4: "Ceritakan momen ketika pasanganmu membuatmu bangga.",
        a5: "Deskripsikan pasanganmu hanya dengan lima kata sifat positif.",
        a6: "Bagikan kenangan lucu dari masa pertunangan atau pernikahan kalian.",
        a7: "Ungkapkan satu cara pasanganmu membantumu bertumbuh sebagai pribadi.",
        a8: "Bergantian berbagi satu hal yang ingin kalian perbaiki dari diri sendiri.",
        a9: "Ceritakan kesan pertamamu tentang pasanganmu.",
        a10: "Bagikan hadis atau hikmah Islam yang menginspirasi pandanganmu tentang pernikahan.",
        a11: "Beri pelukan virtual dan katakan 'Aku menghargaimu karena...'",
        a12: "Bagikan destinasi liburan impianmu dan kenapa kamu ingin pergi ke sana bersama.",
        a13: "Minta maaf untuk sesuatu kecil yang selama ini ingin kamu sampaikan.",
        a14: "Bagikan pelajaran dari pernikahan orang tuamu yang ingin kamu terapkan.",
        a15: "Rencanakan kencan sederhana untuk minggu depan sekarang juga.",
        a16: "Bagikan sifat dari pasanganmu yang kamu doakan dimiliki anak-anak kalian.",
        a17: "Baca surah pendek bersama dan diskusikan maknanya bagi kalian masing-masing.",
        a18: "Tuliskan satu tujuan untuk pernikahan kalian tahun ini dan bagikan.",
        a19: "Deskripsikan bagaimana pasanganmu positif mempengaruhi karaktermu.",
        a20: "Bagikan momen ketika kamu merasa sangat bersyukur memiliki pasanganmu.",

        // Minigames
        m1: "Sebutkan 5 hal yang kalian setuju penting untuk pernikahan bahagia. Waktu 60 detik!",
        m2: "Bergantian melengkapi kalimat: 'Aku suka ketika kamu...' Lakukan 3 ronde masing-masing.",
        m3: "Tebak 3 makanan favorit pasanganmu. Berapa yang benar?",
        m4: "Masing-masing sebut satu kata yang menggambarkan hubungan kalian, lalu gabungkan jadi frasa.",
        m5: "Cepat-cepatan: Sebutkan 10 hal yang kamu suka dari pasanganmu dalam 30 detik!",
        m6: "Tanpa bicara, sampaikan 'Aku cinta kamu' hanya dengan gestur. Pasanganmu harus menebak!",
        m7: "Tulis kenangan bersama favorit kalian, lalu bandingkan. Apakah sama?",
        m8: "Tebak pilihan pasanganmu: Gunung atau pantai untuk liburan? Bandingkan jawaban!",
        m9: "Deskripsikan hari sempurna bersama dalam tepat 3 kalimat masing-masing.",
        m10: "Bergantian mengatakan 'Terima kasih untuk...' tanpa mengulang. Seberapa jauh kalian bisa?",
        m11: "Tukar peran: Bicara seolah kamu adalah pasanganmu selama 1 menit. Akurat tidak?",
        m12: "Buat 'hashtag pasangan' yang mewakili hubungan kalian. Jelaskan kenapa!",
        m13: "Pilih surah yang ingin kalian hafal bersama. Jelaskan pilihan kalian.",
        m14: "Sebutkan 3 sifat dari perlakuan Rasulullah SAW kepada istrinya yang ingin kamu tiru.",
        m15: "Rencanakan menu iftar Ramadan bersama—masing-masing pilih 3 hidangan!",
        m16: "Diam-diam pilih angka 1-10 untuk tingkat stresmu. Bandingkan dan diskusikan.",
        m17: "Buat puisi 2 baris tentang pernikahan kalian bersama.",
        m18: "Gambarkan hubungan kalian hanya dengan emoji. Bisakah pasanganmu menebak?",
        m19: "Bagikan 3 hal di bucket list kalian. Temukan satu untuk dilakukan bersama tahun ini!",
        m20: "Beri satu sama lain 'superlative' seperti 'Paling mungkin membuatku tersenyum' dan jelaskan kenapa.",
    },
    en: {
        q1: "What is one thing I do that makes you feel most loved?",
        q2: "What dream do you have that you haven't shared with me yet?",
        q3: "When do you feel closest to me?",
        q4: "What is something I could do to make your day-to-day life easier?",
        q5: "What is your favorite memory of us from the past year?",
        q6: "If we could live anywhere in the world for a year, where would you choose?",
        q7: "What is something you appreciate about me that you rarely mention?",
        q8: "What does a perfect weekend together look like to you?",
        q9: "What is one habit you'd like us to develop together?",
        q10: "What was the moment you knew you wanted to marry me?",
        q11: "What dua do you make for our family most often?",
        q12: "What is something new you'd like to learn together?",
        q13: "How can I better support you during stressful times?",
        q14: "What is one thing about our relationship you're most proud of?",
        q15: "What is a small act of kindness I did that meant a lot to you?",
        q16: "What childhood memory shaped who you are today?",
        q17: "What is a tradition you'd like to start in our family?",
        q18: "What is the best piece of advice you've received about marriage?",
        q19: "If you could relive one day with me, which would it be?",
        q20: "What verse from the Quran speaks to you most about love and mercy?",
        q21: "What is one thing that always makes you laugh?",
        q22: "What is a goal you want to achieve in the next five years?",
        q23: "What quality in me do you hope our children will inherit?",
        q24: "How do you prefer to receive apologies?",
        q25: "What is a fear you've never fully shared with me?",
        q26: "What is something about your faith journey you'd like to share with me?",
        q27: "When do you feel most at peace?",
        q28: "What is a skill or hobby you admire in me?",
        q29: "How can we make our home more peaceful?",
        q30: "What act of worship do you find most meaningful?",
        q31: "What is a challenge we've overcome together that made us stronger?",
        q32: "If you could give our younger selves advice, what would it be?",
        q33: "What is a book or podcast you'd like us to explore together?",
        q34: "How do you feel we handle disagreements, and how could we improve?",
        q35: "What is one thing I do that always brightens your day?",

        a1: "Hold hands and share three things you're grateful for about each other.",
        a2: "Give your spouse a sincere compliment about something non-physical.",
        a3: "Make dua together for your marriage and family.",
        a4: "Share a moment when your spouse made you proud.",
        a5: "Describe your spouse using only five positive adjectives.",
        a6: "Share a funny memory from your engagement or wedding.",
        a7: "Express one way your spouse has helped you grow as a person.",
        a8: "Take turns sharing one thing you'd like to improve about yourself.",
        a9: "Tell your spouse about your first impression of them.",
        a10: "Share a hadith or Islamic wisdom that inspires your view of marriage.",
        a11: "Give a virtual hug and say 'I appreciate you because...'",
        a12: "Share a dream vacation destination and why you'd love to go there together.",
        a13: "Apologize for something small you've been meaning to say sorry for.",
        a14: "Share a lesson from your parents' marriage that you want to apply.",
        a15: "Plan a simple date night for next week right now.",
        a16: "Share a quality from your spouse that you pray your children will have.",
        a17: "Read a short surah together and discuss what it means to each of you.",
        a18: "Write down one goal for your marriage this year and share it.",
        a19: "Describe how your spouse has positively influenced your character.",
        a20: "Share a moment when you felt especially blessed to have your spouse.",

        m1: "Name 5 things you both agree are essential for a happy marriage. You have 60 seconds!",
        m2: "Take turns finishing this sentence: 'I love it when you...' Go for 3 rounds each.",
        m3: "Guess your spouse's top 3 favorite foods. How many did you get right?",
        m4: "Each share a word that describes your relationship, then combine them into a phrase.",
        m5: "Quick fire: Name 10 things you love about your spouse in 30 seconds!",
        m6: "Without speaking, communicate 'I love you' using only gestures. Your spouse must guess!",
        m7: "Both write down your favorite shared memory, then compare. Are they the same?",
        m8: "Guess what your spouse would choose: Mountains or beach for vacation? Compare answers!",
        m9: "Describe your perfect day together in exactly 3 sentences each.",
        m10: "Take turns saying 'Thank you for...' without repeating anything. How far can you go?",
        m11: "Role reversal: Speak as if you were your spouse for 1 minute. Was it accurate?",
        m12: "Create a 'couple hashtag' that represents your relationship. Explain why!",
        m13: "Both pick a surah you'd like to memorize together. Explain your choices.",
        m14: "Name 3 qualities from the Prophet's (PBUH) treatment of his wives you want to emulate.",
        m15: "Plan a future Ramadan iftar menu together—each pick 3 dishes!",
        m16: "Both secretly pick a number 1-10 for how stressed you feel. Compare and discuss.",
        m17: "Create a 2-line poem about your marriage together.",
        m18: "Describe your relationship using only emojis. Can your spouse interpret it?",
        m19: "Each share 3 things on your bucket list. Find one to do together this year!",
        m20: "Give each other 'superlatives' like 'Most likely to make me smile' and explain why.",
    },
};

// Category translations mapping
export const categoryKeyMap: Record<string, keyof Translations> = {
    "Communication & Understanding": "categoryCommUnderstanding",
    "Dreams & Goals": "categoryDreamsGoals",
    "Gratitude & Appreciation": "categoryGratitude",
    "Fun & Playfulness": "categoryFunPlayful",
    "Spiritual Connection": "categorySpiritualConnection",
};
