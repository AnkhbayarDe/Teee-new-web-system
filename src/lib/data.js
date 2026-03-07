// ============================================================
// TEE Education - Complete Data Layer
// All real data from tee.education + structured content
// ============================================================

export const siteInfo = {
    name: "The Essential Engineering Education",
    shortName: "TEE",
    tagline: "Боловсролыг инженерчлэв",
    heroTitle: "МОНГОЛЫН №1 ДИЖИТАЛ ТЕХНОЛОГИЙН СУРГУУЛЬ",
    phone: "+976 90806161",
    email: "info@tee.education",
    hours: "10:00 - 17:30",
    address: "СБД, 6-р хороо, СУИС-ийн урд Gem Castle 15 давхарт 1501 тоот",
    registrationUrl: "https://forms.gle/yAiBXxUn2Pxz8HNGA",
    studentPortal: "https://www.student.tee.education/",
    social: {
        facebook: "https://facebook.com/tee.education",
        instagram: "https://instagram.com/tee.education",
        youtube: "https://youtube.com/@tee.education"
    }
};

export const stats = [
    { value: 1000, suffix: "+", label: "Сурагчид" },
    { value: 30, suffix: "+", label: "Багш нар" },
    { value: 7, suffix: "", label: "Ангиуд" },
    { value: 10, suffix: "+", label: "Жилийн туршлага" }
];

export const values = [
    {
        icon: "💡",
        title: "Бүтээлч & HiTech",
        desc: "Бүтээлч, сонирхолтой, практикал бас HiTech."
    },
    {
        icon: "🎓",
        title: "Чөлөөт боловсрол",
        desc: "Үр дүн дээр суурилсан чөлөөт боловсролын бодлого."
    },
    {
        icon: "🌍",
        title: "Дэлхийн стандарт",
        desc: "Дэлхийн стандартаас үргэлж давсан чадварт сургах."
    },
    {
        icon: "🚀",
        title: "Шинэчлэгдэн сайжрах",
        desc: "Үргэлж шинэчлэгдэн сайжрах технологийн шинэ соргогийг хүргэх."
    }
];

export const teachers = [
    {
        id: "bilguun",
        name: "Б. Билгүүн",
        role: "Захирал",
        category: "management",
        years: 12,
        bio: "TEE сургуулийн үүсгэн байгуулагч, захирал. Австралийн дижитал технологийн хөтөлбөрийг Монголд нэвтрүүлсэн.",
        classes: [],
        skills: ["Удирдлага", "EdTech", "Стратеги"]
    },
    {
        id: "ankhbayar-g",
        name: "Г. Анхбаяр",
        role: "Үйл ажиллагаа хариуцсан захирал",
        category: "management",
        years: 8,
        bio: "Сургуулийн өдөр тутмын үйл ажиллагааг удирдан зохион байгуулдаг. Боловсрол, менежментийн чиглэлээр туршлагатай.",
        classes: ["6"],
        skills: ["Менежмент", "Боловсрол", "Зохион байгуулалт"]
    },
    {
        id: "ariunchimeg",
        name: "Ө. Ариунчимэг",
        role: "Инженер багш",
        category: "engineer",
        years: 5,
        bio: "Програм хангамжийн инженерчлэлийн чиглэлээр мэргэшсэн. Сурагчдад кодчиллын суурийгсургадаг.",
        classes: [],
        skills: ["Python", "JavaScript", "Web Development"]
    },
    {
        id: "sanj-ochir",
        name: "У. Санж-Очир",
        role: "Инженер багш",
        category: "engineer",
        years: 4,
        bio: "9 дүгээр ангийн хөтөлбөрийг хариуцдаг. Роботик, вэб технологийн чиглэлээр мэргэшсэн.",
        classes: ["9"],
        skills: ["Robotics", "Web Technologies", "Python"]
    },
    {
        id: "batzorig",
        name: "Г. Батзориг",
        role: "Инженер багш",
        category: "engineer",
        years: 3,
        bio: "Электроник инженерчлэл, IoT чиглэлээр мэргэшсэн. Хардвэйр программчлалыг заадаг.",
        classes: [],
        skills: ["Electronics", "IoT", "Arduino"]
    },
    {
        id: "bolor",
        name: "Ш. Болор",
        role: "Инженер багш",
        category: "engineer",
        years: 4,
        bio: "3 дугаар ангийн хөтөлбөрийг хариуцдаг. Визуал программчлал, Scratch заадаг.",
        classes: ["3"],
        skills: ["Scratch", "Visual Programming", "Digital Literacy"]
    },
    {
        id: "buyandelger",
        name: "Х. Буяндэлгэр",
        role: "Инженер багш",
        category: "engineer",
        years: 3,
        bio: "Програм хангамжийн хөгжүүлэлт, тоглоом хөгжүүлэлтийн чиглэлээр мэргэшсэн.",
        classes: [],
        skills: ["Game Dev", "Python", "Unity"]
    },
    {
        id: "saibayar",
        name: "Б. Сайнбаяр",
        role: "Инженер багш",
        category: "engineer",
        years: 3,
        bio: "Кибер аюулгүй байдал, сүлжээний инженерчлэлийн чиглэлээр мэргэшсэн.",
        classes: [],
        skills: ["Cybersecurity", "Networking", "Linux"]
    },
    {
        id: "nomin-erdene",
        name: "З. Номин-Эрдэнэ",
        role: "Удирдагч багш",
        category: "lead",
        years: 5,
        bio: "Сургалтын хөтөлбөр боловсруулах, багш нарыг чиглүүлэх үүрэгтэй. Боловсролын технологийн мэргэжилтэн.",
        classes: [],
        skills: ["Curriculum Design", "EdTech", "Leadership"]
    },
    {
        id: "solongo",
        name: "Ж. Солонго",
        role: "Удирдагч багш",
        category: "lead",
        years: 4,
        bio: "7 дугаар ангийн хөтөлбөрийг хариуцдаг. Гар утасны аппликейшн, UX/UI дизайн заадаг.",
        classes: ["7"],
        skills: ["Mobile Apps", "UX/UI Design", "Flutter"]
    },
    {
        id: "bulgantsaya",
        name: "Б. Булганзаяа",
        role: "Удирдагч багш",
        category: "lead",
        years: 4,
        bio: "4 дүгээр ангийн хөтөлбөрийг хариуцдаг. Дижитал медиа, анимэйшн заадаг.",
        classes: ["4"],
        skills: ["Digital Media", "Animation", "Scratch"]
    },
    {
        id: "zorigt",
        name: "М. Зоригт",
        role: "Удирдагч багш",
        category: "lead",
        years: 3,
        bio: "5 дугаар ангийн хөтөлбөрийг хариуцдаг. Программчлалын суурь ойлголтуудыг заадаг.",
        classes: ["5"],
        skills: ["Programming Basics", "Algorithms", "Code.org"]
    },
    {
        id: "olziikhishig",
        name: "М. Өлзийхишиг",
        role: "Удирдагч багш",
        category: "lead",
        years: 3,
        bio: "Электроник, робот угсрах болон программчлал заадаг.",
        classes: [],
        skills: ["Robotics", "Electronics", "Programming"]
    },
    {
        id: "enkh",
        name: "М. Энх",
        role: "Удирдагч багш",
        category: "lead",
        years: 3,
        bio: "8 дугаар ангийн хөтөлбөрийг хариуцдаг. Вэб хөгжүүлэлт, JavaScript заадаг.",
        classes: ["8"],
        skills: ["Web Development", "JavaScript", "HTML/CSS"]
    },
    {
        id: "olziitogs",
        name: "Г. Өлзийтөгс",
        role: "Удирдагч багш",
        category: "lead",
        years: 2,
        bio: "Програм хангамжийн шинжилгээ, тестчлэлийн чиглэлээр мэргэшсэн.",
        classes: [],
        skills: ["Software Testing", "QA", "Programming"]
    },
    {
        id: "enguunbayar",
        name: "Г. Энгүүнбаяр",
        role: "Инженер багш",
        category: "engineer",
        years: 2,
        bio: "Дата шинжилгээ, машин сургалтын чиглэлээр мэргэшсэн.",
        classes: [],
        skills: ["Data Science", "Machine Learning", "Python"]
    },
    {
        id: "ankhbayar-d",
        name: "Д. Анхбаяр",
        role: "Инженер багш",
        category: "engineer",
        years: 2,
        bio: "Видео тоглоом хөгжүүлэлт, 3D загварчлалын чиглэлээр мэргэшсэн.",
        classes: [],
        skills: ["Game Development", "3D Modeling", "Unity"]
    },
    {
        id: "munkhbagana",
        name: "М. Мөнхбагана",
        role: "Инженер багш",
        category: "engineer",
        years: 2,
        bio: "Вэб технологи, фронтэнд хөгжүүлэлтийн чиглэлээр мэргэшсэн.",
        classes: [],
        skills: ["React", "Frontend", "CSS"]
    }
];

export const programs = [
    {
        id: "grade-3",
        grade: 3,
        title: "3 дугаар ангийн хөтөлбөр",
        shortTitle: "3-р анги",
        type: "regular",
        level: "Анхан шат",
        duration: "9 сар (хичээлийн жил)",
        ageRange: "8-9 нас",
        teacherId: "bolor",
        price: null,
        description: "Тоон технологийн бүтэц /hardware/, түүн дээр ажиллах программуудыг /software/ танилцуулан ойлгуулна.",
        fullDescription: "3-р ангийн хөтөлбөр нь сурагчдад тоон технологийн бүтэц /hardware/, түүн дээр ажиллах программуудыг /software/ танилцуулан ойлгуулна. Аливаа дижитал системтэй ажиллах эхний шат болох кодчиллын анхны мэдэгдэхүүнийг өгч, программын урсгал, шийдвэр гаргалт гэх мэт энгийн ойлголтыг тоглоомчилсон платформ ашиглан ойлгуулснаар сурагчид программ хэрхэн ажилладаг талаар ойлголттой болно.",
        skills: [
            "Computational Thinking суурь ойлголттой болох",
            "Дижитал технологийн бүрдэл хэсгүүдтэй танилцах",
            "Визуал программчлал ашиглан анимэйшн, тоглоом, программ бүтээх",
            "Асуудал шийдвэрлэхэд алгоритмчлал ашиглах",
            "Дижитал медиа болон холбоо харилцааны технологийн суурийг ойлгох",
            "Өгөгдөл болон мэдээллийг зөв таних"
        ],
        tools: ["Scratch", "Code.org", "Digital Systems"],
        color: "#58B47C"
    },
    {
        id: "grade-4",
        grade: 4,
        title: "4 дүгээр ангийн хөтөлбөр",
        shortTitle: "4-р анги",
        type: "regular",
        level: "Анхан шат",
        duration: "9 сар (хичээлийн жил)",
        ageRange: "9-10 нас",
        teacherId: "bulgantsaya",
        price: null,
        description: "Визуал программчлалын ахисан шатны ойлголтуудыг олж авч, анимэйшн, тоглоом бүтээх чадварыг хөгжүүлнэ.",
        fullDescription: "4 дүгээр ангийн хөтөлбөрт визуал программчлалын ахисан шатны ойлголтуудыг олж авч, анимэйшн болон тоглоом бүтээх чадварыг хөгжүүлнэ. Дижитал медиа үүсгэх, өгөгдөл боловсруулах дадлыг эзэмшинэ.",
        skills: [
            "Scratch програмчлалын ахисан шатны ойлголт",
            "Дижитал анимэйшн бүтээх",
            "Дижитал медиа үүсгэх, засварлах",
            "Алгоритмчлалын суурь ойлголт",
            "Багаар ажиллах ур чадвар",
            "Бүтээлч сэтгэлгээг хөгжүүлэх"
        ],
        tools: ["Scratch", "Code.org", "Canva"],
        color: "#00A3E0"
    },
    {
        id: "grade-5",
        grade: 5,
        title: "5 дугаар ангийн хөтөлбөр",
        shortTitle: "5-р анги",
        type: "regular",
        level: "Суурь шат",
        duration: "9 сар (хичээлийн жил)",
        ageRange: "10-11 нас",
        teacherId: "zorigt",
        price: null,
        description: "Программчлалын суурь ойлголтуудыг бататгаж, алгоритмчлалын ухагдахууныг гүнзгийрүүлнэ.",
        fullDescription: "5 дугаар ангийн хөтөлбөр нь программчлалын суурь ойлголтуудыг бататгаж, алгоритмчлалын ухагдахууныг гүнзгийрүүлнэ. Сурагчид энгийн програм, тоглоом бүтээж сурна.",
        skills: [
            "Текст програмчлалын анхны алхам",
            "Алгоритмчлалын гүнзгийрүүлсэн ойлголт",
            "Өгөгдлийн бүтцийн суурь ойлголт",
            "Интерактив тоглоом бүтээх",
            "Дижитал системийг ойлгох",
            "Проблем шийдвэрлэх чадвар"
        ],
        tools: ["Scratch", "Python (intro)", "Code.org"],
        color: "#FEC42C"
    },
    {
        id: "grade-6",
        grade: 6,
        title: "6 дугаар ангийн хөтөлбөр",
        shortTitle: "6-р анги",
        type: "regular",
        level: "Дунд шат",
        duration: "9 сар (хичээлийн жил)",
        ageRange: "11-12 нас",
        teacherId: "ankhbayar-g",
        price: null,
        description: "Кибер аюулгүй байдлын суурь, сүлжээний топологи, электроник төхөөрөмж программчлах чадвар.",
        fullDescription: "6 дугаар ангийн хөтөлбөр нь кибер аюулгүй байдлын суурийг ойлгох, хэрэглэх; дижитал технологийн сүлжээний топологиудыг ойлгох, ашиглаж шийдэл бүтээх; электроник төхөөрөмжүүдийг загварчлах, кодчилох чадваруудыг эзэмшүүлнэ.",
        skills: [
            "Кибер аюулгүй байдлын суурийг ойлгох, хэрэглэх",
            "Сүлжээний топологиудыг ойлгох",
            "Электроник төхөөрөмж программчлах",
            "Гар утасны апп хөгжүүлэлтийн суурь",
            "Процедурт программчлалын арга",
            "Багаар ажиллах ур чадвар"
        ],
        tools: ["Python", "Arduino", "App Inventor"],
        color: "#F26522"
    },
    {
        id: "grade-7",
        grade: 7,
        title: "7 дугаар ангийн хөтөлбөр",
        shortTitle: "7-р анги",
        type: "regular",
        level: "Дунд шат",
        duration: "9 сар (хичээлийн жил)",
        ageRange: "12-13 нас",
        teacherId: "solongo",
        price: null,
        description: "Гар утасны аппликэйшн хөгжүүлэлт, UX/UI дизайн, вэб технологийн суурь чиглэлээр сурна.",
        fullDescription: "7 дугаар ангийн хөтөлбөрт гар утасны аппликейшн хөгжүүлэлт, UX/UI дизайн, вэб технологийн суурь чиглэлээр гүнзгийрч суралцана.",
        skills: [
            "Гар утасны апп хөгжүүлэлт",
            "UX/UI дизайны суурь",
            "Вэб технологийн суурь",
            "Хэрэглэгч төвт дизайн",
            "Прототип хийх",
            "Төслийн менежмент"
        ],
        tools: ["Flutter", "Figma", "HTML/CSS"],
        color: "#9B59B6"
    },
    {
        id: "grade-8",
        grade: 8,
        title: "8 дугаар ангийн хөтөлбөр",
        shortTitle: "8-р анги",
        type: "regular",
        level: "Ахисан шат",
        duration: "9 сар (хичээлийн жил)",
        ageRange: "13-14 нас",
        teacherId: "enkh",
        price: null,
        description: "Вэб хөгжүүлэлт, JavaScript, видео тоглоом хөгжүүлэлт, роботик чиглэлээр суралцана.",
        fullDescription: "8 дугаар ангийн хөтөлбөрт вэб хөгжүүлэлт, JavaScript программчлал, видео тоглоом хөгжүүлэлт, роботик зэрэг ахисан шатны чиглэлүүдээр суралцана.",
        skills: [
            "Роботикын үндсийг ойлгох",
            "Вебсайт бүтээх",
            "JavaScript программчлал",
            "Ахисан шатны алгоритмчлал",
            "Видео тоглоом хөгжүүлэх",
            "Хардвэйр инженерчлэлийн суурь"
        ],
        tools: ["JavaScript", "HTML/CSS", "Arduino", "Unity"],
        color: "#E74C3C"
    },
    {
        id: "grade-9",
        grade: 9,
        title: "9 дүгээр ангийн хөтөлбөр",
        shortTitle: "9-р анги",
        type: "regular",
        level: "Ахисан шат",
        duration: "9 сар (хичээлийн жил)",
        ageRange: "14-15 нас",
        teacherId: "sanj-ochir",
        price: null,
        description: "Софтвэйр инженерчлэл, кибер аюулгүй байдал, IoT, 3D загварчлал зэрэг мэргэжлийн чиглэлүүд.",
        fullDescription: "9 дүгээр ангийн хөтөлбөр нь софтвэйр инженерчлэлийн суурь ойлголтуудыг олж авах, кибер аюулгүй байдлын ахисан шатны ойлголт, IoT, 3D загварчлал зэрэг мэргэжлийн ур чадваруудыг эзэмшүүлнэ.",
        skills: [
            "Софтвэйр инженерчлэлийн суурь",
            "Кибер аюулгүй байдлын ахисан шат",
            "IoT (Юмсын интернет) ашиглах",
            "3D загварчлал",
            "Төслийн менежмент",
            "Багийн ажиллагаа"
        ],
        tools: ["Python", "JavaScript", "IoT Sensors", "Blender"],
        color: "#2C3E50"
    }
];

export const paidCourses = [
    {
        id: "scratch-pixels",
        title: "Scratch Pixels",
        subtitle: "9-11 насны хүүхдүүдэд зориулагдсан программчлалын анхан шатны сургалт",
        type: "camp",
        category: "Зуслан",
        price: 850000,
        currency: "₮",
        duration: "5 өдөр",
        ageRange: "9-11 нас",
        level: "Анхан шат",
        location: "Нарс Хүүхдийн Зуслан",
        teacherId: "bolor",
        description: "Scratch програмчлалын хэлээр тоглоом, анимэйшн бүтээх сургалт. Хүүхдүүд визуал программчлалын суурийг эзэмшинэ.",
        whatYouLearn: [
            "Scratch програмчлалын суурь ойлголт",
            "Анимэйшн бүтээх",
            "Тоглоом хөгжүүлэх",
            "Алгоритмчлалын анхны алхам",
            "Бүтээлч сэтгэлгээ хөгжүүлэх"
        ],
        schedule: "2026 оны зун",
        color: "#58B47C",
        featured: true
    },
    {
        id: "zero2hero",
        title: "Zero 2 Hero",
        subtitle: "12-16 насныханд зориулсан Python хэл дээрх тоглоом хөгжүүлэлтийн сургалт",
        type: "camp",
        category: "Зуслан",
        price: 850000,
        currency: "₮",
        duration: "5 өдөр",
        ageRange: "12-16 нас",
        level: "Суурь - Дунд шат",
        location: "Нарс Хүүхдийн Зуслан",
        teacherId: "buyandelger",
        description: "Python програмчлалын хэл дээр тоглоом хөгжүүлэхийг суралцах эрчимжүүлсэн сургалт. Сурагчид өөрсдийн тоглоомыг бүтээж сурна.",
        whatYouLearn: [
            "Python програмчлалын суурь",
            "Pygame ашиглан тоглоом хөгжүүлэх",
            "Обьект хандлагат програмчлал",
            "Тоглоомын физик, collision detection",
            "Өөрийн тоглоомын төсөл хэрэгжүүлэх"
        ],
        schedule: "2026 оны зун",
        color: "#F26522",
        featured: true
    },
    {
        id: "electrikid",
        title: "Electrikid",
        subtitle: "9-13 насныханд зориулсан электроникийн анхан шатны сургалт",
        type: "camp",
        category: "Зуслан",
        price: 850000,
        currency: "₮",
        duration: "5 өдөр",
        ageRange: "9-13 нас",
        level: "Анхан шат",
        location: "Нарс Хүүхдийн Зуслан",
        teacherId: "batzorig",
        description: "Электроникийн суурь ойлголт өгөх сургалт. Хүүхдүүд LED, мотор, сенсор ашиглан прототип бүтээнэ.",
        whatYouLearn: [
            "Электроникийн суурь ойлголт",
            "Цахилгаан хэлхээ зурах, угсрах",
            "Arduino програмчлалын суурь",
            "Сенсор, мотор ашиглах",
            "Робот прототип бүтээх"
        ],
        schedule: "2026 оны зун",
        color: "#00A3E0",
        featured: true
    },
    {
        id: "electrikid-crash",
        title: "Electrikid Crash Course",
        subtitle: "9-13 насныханд зориулсан электроникийн түргэвчилсэн сургалт",
        type: "short",
        category: "Хот",
        price: 350000,
        currency: "₮",
        duration: "3 өдөр",
        ageRange: "9-13 нас",
        level: "Анхан шат",
        location: "TEE Education хичээлийн танхим",
        teacherId: "batzorig",
        description: "Амралтын өдрүүдэд электроникийн суурь ойлголтыг богино хугацаанд олгох түргэвчилсэн сургалт.",
        whatYouLearn: [
            "Цахилгаан хэлхээний суурь",
            "LED, товч ашиглах",
            "Энгийн робот хийх",
            "Arduino суурь"
        ],
        schedule: "Амралтын өдрүүдэд",
        color: "#9B59B6",
        featured: false
    },
    {
        id: "web-design-101",
        title: "Web Design 101",
        subtitle: "Вэб дизайн, HTML/CSS-ийн суурь сургалт",
        type: "short",
        category: "Богино хугацааны",
        price: 250000,
        currency: "₮",
        duration: "4 долоо хоног (8 цаг)",
        ageRange: "12-16 нас",
        level: "Анхан шат",
        location: "TEE Education хичээлийн танхим",
        teacherId: "enkh",
        description: "Өөрийн вебсайтыг тэгээс эхлэн бүтээж сурах сургалт. HTML, CSS, энгийн JavaScript ашиглана.",
        whatYouLearn: [
            "HTML бүтцийн суурь",
            "CSS загварчлал",
            "Responsive дизайн",
            "Энгийн JavaScript",
            "Өөрийн вебсайт бүтээх"
        ],
        schedule: "Долоо хоног бүр",
        color: "#E74C3C",
        featured: false
    },
    {
        id: "python-beginner",
        title: "Python Programmer",
        subtitle: "Python програмчлалын анхан шатны сургалт",
        type: "short",
        category: "Богино хугацааны",
        price: 300000,
        currency: "₮",
        duration: "6 долоо хоног (12 цаг)",
        ageRange: "11-15 нас",
        level: "Анхан шат",
        location: "TEE Education хичээлийн танхим",
        teacherId: "ariunchimeg",
        description: "Python програмчлалын хэлний суурийг эзэмшүүлэх хөтөлбөр. Тоглоом, програм бичих замаар суралцана.",
        whatYouLearn: [
            "Python синтакс, хувьсагч",
            "Нөхцөлт оператор, давталт",
            "Функц, модул",
            "Файлтай ажиллах",
            "Энгийн тоглоом бүтээх"
        ],
        schedule: "Долоо хоног бүр",
        color: "#3498DB",
        featured: false
    }
];

export const freeCourses = [
    {
        id: "free-js",
        title: "JavaScript (JS)",
        description: "JavaScript програмчлалын хэлний үнэгүй цуврал хичээлүүд.",
        level: "Анхан - Дунд шат",
        url: "https://www.student.tee.education/"
    },
    {
        id: "free-html",
        title: "HYPER TEXT MARKUP LANGUAGE (HTML)",
        description: "Вэб хуудасны бүтцийг бий болгох HTML хэлний үнэгүй хичээлүүд.",
        level: "Анхан шат",
        url: "https://www.student.tee.education/"
    },
    {
        id: "free-css",
        title: "Cascading Style Sheets (CSS)",
        description: "Вэб хуудасны загварыг тохируулах CSS хэлний үнэгүй хичээлүүд.",
        level: "Анхан шат",
        url: "https://www.student.tee.education/"
    }
];

export const articles = [
    {
        id: "ai-agents-vs-agentic-ai",
        slug: "ai-agents-vs-agentic-ai",
        title: "AI Agents vs Agentic AI",
        excerpt: "Орчин үеийн хиймэл оюун ухааны салбар нь зөвхөн 'Generative AI'-аар хязгаарлагдахгүй болж, бие даан даалгавар гүйцэтгэдэг AI Агентууд болон илүү нарийн төвөгтэй Agentic AI систем рүү хөгжиж байна.",
        content: `<h2>AI Agents: Тодорхой зорилго бүхий бие даасан нэгжүүд</h2>
<p>AI Агентууд гэдэг нь тодорхой хүрээний хүрээнд, өгөгдсөн зорилгодоо хүрэхийн тулд бие даан шийдвэр гаргаж, үйлдэл хийдэг програм хангамжийн системүүд юм.</p>
<p>Жишээ нь, хэрэглэгчийн асуултад хариулдаг chatbot, имэйл ангилдаг систем, эсвэл тодорхой workflow-г автоматжуулдаг робот зэрэг нь AI Agent-ийн жишээнүүд юм.</p>
<h2>Agentic AI: Олон агентын хамтын ажиллагаа</h2>
<p>Agentic AI нь нэг агентаас цааш ахисан, олон AI агентуудыг зохион байгуулж, нарийн төвөгтэй даалгавруудыг шийддэг систем юм. Энэ нь агентуудын хоорондын харилцаа, хамтын ажиллагаа, даалгавраа хуваалцах чадварыг агуулдаг.</p>`,
        author: "Зоригтбаатар Номин-Эрдэнэ",
        category: "1 минутын уншлага",
        publishedAt: "2026-02-27",
        readingTime: "1 мин"
    },
    {
        id: "what-is-dad",
        slug: "what-is-dad",
        title: "Disciplined Agile Delivery буюу DAD гэж юу вэ?",
        excerpt: "DAD нь програм хангамжийн хөгжүүлэлтийн процессыг удирдах Agile фреймворк бөгөөд Scrum, Kanban зэрэг аргачлалуудыг нэгтгэсэн иж бүрэн аргачлал юм.",
        content: `<h2>DAD гэж юу вэ?</h2>
<p>Disciplined Agile Delivery (DAD) нь програм хангамжийн хөгжүүлэлтийн процессын фреймворк бөгөөд Scrum, Extreme Programming, Kanban зэрэг аргачлалуудын хамгийн сайн туршлагуудыг нэгтгэсэн иж бүрэн арга юм.</p>
<h2>DAD-ийн давуу тал</h2>
<p>DAD нь бусад Agile аргачлалуудаас ялгарах гол давуу тал нь илүү практикал, уян хатан байдаг. Багуудад тохирсон аргыг сонгох боломжийг олгодог.</p>`,
        author: "TEE Education",
        category: "1 минутын уншлага",
        publishedAt: "2026-02-25",
        readingTime: "1 мин"
    },
    {
        id: "tableau-data-stories",
        slug: "tableau-data-stories",
        title: "Tableau: Өгөгдлийг өгүүлэмж болгох урлаг",
        excerpt: "Tableau бол дэлхийд тэргүүлэгч өгөгдлийн визуалчлалын хэрэгсэл бөгөөд өгөгдлийг ойлгомжтой, харааны хэлбэрээр дүрслэх боломжийг олгодог.",
        content: `<h2>Tableau гэж юу вэ?</h2>
<p>Tableau бол дэлхийд тэргүүлэгч өгөгдлийн визуалчлалын хэрэгсэл юм. Энэ нь бизнесийн мэдээллийг ойлгомжтой, интерактив график, диаграм хэлбэрээр дүрслэх боломжийг олгодог.</p>
<h2>Яагаад Tableau?</h2>
<p>Өгөгдлийг зүгээр л тоо, хүснэгт хэлбэрээр харахаас ялгаатай нь Tableau ашигласнаар та өгөгдлийнхөө дотор нуугдсан хандлага, хэв маягийг хурдан олж харах боломжтой.</p>`,
        author: "TEE Education",
        category: "1 минутын уншлага",
        publishedAt: "2026-02-24",
        readingTime: "1 мин"
    },
    {
        id: "game-physics",
        slug: "game-physics",
        title: "Тоглоом доторх физик хэрхэн ажилладаг вэ?",
        excerpt: "Видео тоглоомууд дахь физикийн симуляци хэрхэн ажилладаг, gravity, collision detection, rigid body dynamics зэрэг ойлголтуудыг авч үзнэ.",
        content: `<h2>Тоглоомын физик</h2>
<p>Видео тоглоомуудад бодит ертөнцийн физикийг симуляци хийх нь тоглоомын реализмыг нэмэгдүүлдэг. Хамгийн энгийн жишээ нь хүндийн хүчний нөлөө юм.</p>
<h2>Collision Detection</h2>
<p>Тоглоомын объектууд хоорондоо мөргөлдөхийг илрүүлэх нь тоглоомын хамгийн чухал хэсгүүдийн нэг юм. AABB, Circle collision зэрэг аргуудыг ашигладаг.</p>`,
        author: "TEE Education",
        category: "Тоглоом хөгжүүлэлт",
        publishedAt: "2026-02-20",
        readingTime: "3 мин"
    },
    {
        id: "ciphertext",
        slug: "ciphertext",
        title: "Ciphertext — Шифрлэлтийн нууц ертөнц",
        excerpt: "Мэдээллийн аюулгүй байдалд шифрлэлт хэрхэн ажилладаг, Caesar cipher-ээс AES хүртэлх шифрлэлтийн хөгжлийг авч үзнэ.",
        content: `<h2>Шифрлэлт гэж юу вэ?</h2>
<p>Шифрлэлт гэдэг нь мэдээллийг нууцалж, зөвхөн зөвшөөрөгдсөн хүмүүс уншиж чадахаар хувиргах процесс юм. Энэ нь кибер аюулгүй байдлын хамгийн чухал суурь ойлголтуудын нэг юм.</p>
<h2>Caesar Cipher</h2>
<p>Хамгийн эртний шифрлэлтийн аргуудын нэг бол Caesar cipher юм. Энэ нь үсэг бүрийг тодорхой тооны алхамаар шилжүүлдэг энгийн арга юм.</p>`,
        author: "TEE Education",
        category: "Кибер аюулгүй байдал",
        publishedAt: "2026-02-15",
        readingTime: "2 мин",
        tags: ["cyber-security"]
    },
    { id: "a6", slug: "what-is-python", title: "Python гэж юу вэ?", excerpt: "Python програмчлалын хэлний тухай суурь мэдлэг.", content: "<h2>Python</h2><p>Python бол хамгийн алдартай програмчлалын хэлүүдийн нэг юм.</p>", author: "TEE Education", category: "Програмчлал", publishedAt: "2026-02-12", readingTime: "2 мин", tags: ["software"] },
    { id: "a7", slug: "intro-to-robotics", title: "Роботик гэж юу вэ?", excerpt: "Роботикийн салбарын тухай танилцуулга.", content: "<h2>Роботик</h2><p>Роботик нь инженерчлэл, электроник, програмчлалыг нэгтгэсэн салбар юм.</p>", author: "TEE Education", category: "Роботик", publishedAt: "2026-02-10", readingTime: "2 мин", tags: ["robotic"] },
    { id: "a8", slug: "ai-intro", title: "Хиймэл оюун ухаан гэж юу вэ?", excerpt: "AI-ийн суурь ойлголт, түүний хэрэглээ.", content: "<h2>AI</h2><p>Хиймэл оюун ухаан нь машинд хүний оюун ухааны чадварыг олгох технологи юм.</p>", author: "TEE Education", category: "AI", publishedAt: "2026-02-08", readingTime: "3 мин", tags: ["ai"] },
    { id: "a9", slug: "scratch-basics", title: "Scratch програмчлалын суурь", excerpt: "Scratch ашиглан програмчлал сурах.", content: "<h2>Scratch</h2><p>Scratch бол визуал програмчлалын хэл юм.</p>", author: "TEE Education", category: "Програмчлал", publishedAt: "2026-02-06", readingTime: "2 мин", tags: ["software"] },
    { id: "a10", slug: "web-development", title: "Вэб хөгжүүлэлтийн суурь", excerpt: "HTML, CSS, JavaScript ашиглан вэбсайт хийх.", content: "<h2>Вэб хөгжүүлэлт</h2><p>Вэб хөгжүүлэлт бол орчин үеийн хамгийн чухал ур чадваруудын нэг юм.</p>", author: "TEE Education", category: "Програмчлал", publishedAt: "2026-02-04", readingTime: "3 мин", tags: ["software"] },
    { id: "a11", slug: "arduino-projects", title: "Arduino төслүүд", excerpt: "Arduino ашиглан хийж болох сонирхолтой төслүүд.", content: "<h2>Arduino</h2><p>Arduino бол электроник прототип хийх платформ юм.</p>", author: "TEE Education", category: "Роботик", publishedAt: "2026-02-02", readingTime: "3 мин", tags: ["robotic"] },
    { id: "a12", slug: "cyber-safety-kids", title: "Хүүхдийн кибер аюулгүй байдал", excerpt: "Хүүхдүүдийг онлайн орчинд хэрхэн хамгаалах вэ?", content: "<h2>Кибер аюулгүй байдал</h2><p>Хүүхдүүд интернэт ашиглах үедээ аюулгүй байх нь маш чухал.</p>", author: "TEE Education", category: "Кибер аюулгүй байдал", publishedAt: "2026-01-30", readingTime: "2 мин", tags: ["cyber-security"] },
    { id: "a13", slug: "machine-learning", title: "Machine Learning гэж юу вэ?", excerpt: "Машин сургалтын суурь ойлголт.", content: "<h2>Machine Learning</h2><p>Машин сургалт нь AI-ийн нэг салбар юм.</p>", author: "TEE Education", category: "AI", publishedAt: "2026-01-28", readingTime: "3 мин", tags: ["ai"] },
    { id: "a14", slug: "unity-game-dev", title: "Unity тоглоом хөгжүүлэлт", excerpt: "Unity engine ашиглан тоглоом хийх.", content: "<h2>Unity</h2><p>Unity бол дэлхийн хамгийн алдартай тоглоомын engine юм.</p>", author: "TEE Education", category: "Тоглоом хөгжүүлэлт", publishedAt: "2026-01-25", readingTime: "3 мин", tags: ["software"] },
    { id: "a15", slug: "iot-basics", title: "IoT гэж юу вэ?", excerpt: "Юмсын интернетийн суурь ойлголт.", content: "<h2>IoT</h2><p>IoT буюу юмсын интернет нь эд зүйлсийг интернетэд холбох технологи юм.</p>", author: "TEE Education", category: "Роботик", publishedAt: "2026-01-22", readingTime: "2 мин", tags: ["robotic"] },
    { id: "a16", slug: "flutter-mobile", title: "Flutter гар утасны апп", excerpt: "Flutter ашиглан гар утасны апп хийх.", content: "<h2>Flutter</h2><p>Flutter бол Google-ийн бүтээсэн cross-platform framework юм.</p>", author: "TEE Education", category: "Програмчлал", publishedAt: "2026-01-20", readingTime: "3 мин", tags: ["software"] },
    { id: "a17", slug: "phishing-attacks", title: "Фишинг халдлагаас хэрхэн хамгаалах вэ?", excerpt: "Фишинг халдлагын тухай мэдэх ёстой зүйлс.", content: "<h2>Фишинг</h2><p>Фишинг бол кибер гэмт хэргийн хамгийн түгээмэл хэлбэр юм.</p>", author: "TEE Education", category: "Кибер аюулгүй байдал", publishedAt: "2026-01-18", readingTime: "2 мин", tags: ["cyber-security"] },
    { id: "a18", slug: "neural-networks", title: "Neural Network гэж юу вэ?", excerpt: "Мэдрэлийн сүлжээний суурь ойлголт.", content: "<h2>Neural Network</h2><p>Мэдрэлийн сүлжээ нь тархины бүтцийг загварчилсан AI систем юм.</p>", author: "TEE Education", category: "AI", publishedAt: "2026-01-15", readingTime: "3 мин", tags: ["ai"] },
    { id: "a19", slug: "3d-modeling", title: "3D загварчлалын суурь", excerpt: "Blender ашиглан 3D загварчлал хийх.", content: "<h2>3D загварчлал</h2><p>3D загварчлал нь тоглоом, анимэйшн, архитектурт өргөн ашиглагддаг.</p>", author: "TEE Education", category: "Програмчлал", publishedAt: "2026-01-12", readingTime: "3 мин", tags: ["software"] },
    { id: "a20", slug: "password-security", title: "Нууц үгийн аюулгүй байдал", excerpt: "Хүчтэй нууц үг хэрхэн үүсгэх вэ?", content: "<h2>Нууц үг</h2><p>Хүчтэй нууц үг нь таны онлайн аюулгүй байдлын суурь юм.</p>", author: "TEE Education", category: "Кибер аюулгүй байдал", publishedAt: "2026-01-10", readingTime: "2 мин", tags: ["cyber-security"] },
    { id: "a21", slug: "drone-programming", title: "Дрон програмчлал", excerpt: "Дроныг програмчлах суурь мэдлэг.", content: "<h2>Дрон</h2><p>Дрон програмчлал нь роботикийн сонирхолтой салбар юм.</p>", author: "TEE Education", category: "Роботик", publishedAt: "2026-01-08", readingTime: "2 мин", tags: ["robotic"] },
    { id: "a22", slug: "chatgpt-education", title: "ChatGPT боловсролд", excerpt: "ChatGPT-г боловсролд хэрхэн ашиглах вэ?", content: "<h2>ChatGPT</h2><p>ChatGPT нь суралцахад маш хүчирхэг хэрэгсэл юм.</p>", author: "TEE Education", category: "AI", publishedAt: "2026-01-05", readingTime: "3 мин", tags: ["ai"] },
    { id: "a23", slug: "html-css-tips", title: "HTML/CSS зөвлөмжүүд", excerpt: "Вэб хөгжүүлэлтийн ашигтай зөвлөмжүүд.", content: "<h2>HTML/CSS</h2><p>Вэб хөгжүүлэлтэд ашиглах хэрэгтэй зөвлөмжүүд.</p>", author: "TEE Education", category: "Програмчлал", publishedAt: "2026-01-03", readingTime: "2 мин", tags: ["software"] },
    { id: "a24", slug: "figma-design", title: "Figma дизайн хэрэгсэл", excerpt: "Figma ашиглан UI/UX дизайн хийх.", content: "<h2>Figma</h2><p>Figma бол хамгийн алдартай UI дизайн хэрэгсэл юм.</p>", author: "TEE Education", category: "Програмчлал", publishedAt: "2025-12-30", readingTime: "2 мин", tags: ["software"] },
    { id: "a25", slug: "sensor-projects", title: "Сенсор ашигласан төслүүд", excerpt: "Arduino сенсор ашиглан төсөл хийх.", content: "<h2>Сенсор</h2><p>Сенсорууд нь физик ертөнцийг дижитал өгөгдөл болгон хувиргадаг.</p>", author: "TEE Education", category: "Роботик", publishedAt: "2025-12-28", readingTime: "3 мин", tags: ["robotic"] },
    { id: "a26", slug: "vpn-explained", title: "VPN гэж юу вэ?", excerpt: "VPN хэрхэн ажилладаг, яагаад хэрэгтэй вэ?", content: "<h2>VPN</h2><p>VPN нь таны интернет холболтыг шифрлэдэг технологи юм.</p>", author: "TEE Education", category: "Кибер аюулгүй байдал", publishedAt: "2025-12-25", readingTime: "2 мин", tags: ["cyber-security"] },
    { id: "a27", slug: "computer-vision", title: "Computer Vision", excerpt: "Компьютерийн харааны технологийн тухай.", content: "<h2>Computer Vision</h2><p>Computer Vision нь AI-ийн тусламжтай зургийг ойлгох технологи юм.</p>", author: "TEE Education", category: "AI", publishedAt: "2025-12-22", readingTime: "3 мин", tags: ["ai"] }
];

// Add tags to original articles
articles[0].tags = ["ai"];
articles[1].tags = ["software"];
articles[2].tags = ["software"];
articles[3].tags = ["software"];

export const testimonials = [
    { name: "Б. Батбаяр", role: "Эцэг, 7-р ангийн сурагчийн", text: "Хүүхэд маань TEE-д 2 жил суралцсанаас хойш технологид маш их сонирхолтой болсон. Одоо өөрийн вебсайт хийж чаддаг болсон.", rating: 5, avatarColor: "#58B47C" },
    { name: "Д. Сарангэрэл", role: "Ээж, 5-р ангийн сурагчийн", text: "Scratch програмчлал сурснаас хойш хүүхэд маань логик сэтгэлгээ маш их хөгжсөн. Математикийн хичээлд ч илүү сайн болсон.", rating: 5, avatarColor: "#00A3E0" },
    { name: "Э. Тэмүүлэн", role: "6-р ангийн сурагч", text: "Би TEE-д Arduino робот хийж сурсан. Маш сонирхолтой! Ирээдүйд робот инженер болмоор байна.", rating: 5, avatarColor: "#F26522" },
    { name: "О. Номин", role: "Ээж, 3-р ангийн сурагчийн", text: "Бага ангиас эхлэн технологийн суурийг тавьж байгаа нь маш чухал. TEE-ийн хөтөлбөр нь олон улсын стандартад нийцсэн.", rating: 5, avatarColor: "#FEC42C" },
    { name: "А. Анужин", role: "8-р ангийн сурагч", text: "TEE-д Python сурснаас хойш тоглоом хөгжүүлж чаддаг болсон. Маш их зүйл сурлаа!", rating: 5, avatarColor: "#9B59B6" },
    { name: "Г. Ганбат", role: "Аав, 4-р ангийн сурагчийн", text: "Хүүхэд маань компьютерийн өмнө зөвхөн тоглоом тоглодог байсан. Одоо өөрөө тоглоом бүтээдэг болсон.", rating: 5, avatarColor: "#E74C3C" },
    { name: "Б. Солонго", role: "9-р ангийн сурагч", text: "Вэб хөгжүүлэлт сурснаас хойш ирээдүйн мэргэжлээ олсон юм шиг санагддаг. TEE-д баярлалаа!", rating: 5, avatarColor: "#3498DB" },
    { name: "Т. Энхжин", role: "Ээж, 6-р ангийн сурагчийн", text: "Хүүхэд маань кибер аюулгүй байдлын талаар маш сайн мэдлэгтэй болсон. Интернэтэд илүү аюулгүй болсон.", rating: 5, avatarColor: "#2C3E50" }
];

export const locations = [
    { id: "gem-castle", name: "Gem Castle салбар - СУИС-ийн урд", address: "СБД, 6-р хороо, СУИС-ийн урд Gem Castle 15 давхарт 1501 тоот", lat: 47.9184, lng: 106.9177 },
    { id: "natur", name: "Натур салбар", address: "БЗД, Натур оффис", lat: 47.9130, lng: 106.9400 },
    { id: "yarmag", name: "Яармаг салбар", address: "ХУД, Яармаг", lat: 47.8900, lng: 106.9100 },
    { id: "gem-mall", name: "Gem mall салбар - 25-р эмийн сан", address: "СХД, Gem Mall", lat: 47.9350, lng: 106.8900 },
    { id: "tusgal", name: "Тусгал салбар - Тэнгис кино театрын хойно", address: "БГД, Тусгал", lat: 47.9080, lng: 106.8750 }
];

export const gradeCategories = {
    'бага анги': [3, 4, 5],
    'дунд анги': [6, 7],
    'ахлах анги': [8, 9]
};

export const studentAchievements = [
    { name: "А. Тэмүүжин", grade: "7-р анги", achievement: "Scratch тоглоом хөгжүүлэлтийн тэмцээнд 1-р байр", icon: "🏆", color: "#FEC42C" },
    { name: "Б. Номин-Эрдэнэ", grade: "9-р анги", achievement: "Олон улсын роботикийн олимпиадад оролцсон", icon: "🤖", color: "#00A3E0" },
    { name: "Д. Ариунзаяа", grade: "5-р анги", achievement: "Хамгийн бүтээлч програмчлалын төсөл шагнал", icon: "🎨", color: "#58B47C" },
    { name: "Г. Бат-Эрдэнэ", grade: "8-р анги", achievement: "Python тэмцээнд алтан медаль", icon: "🥇", color: "#F26522" },
    { name: "Э. Сарнай", grade: "6-р анги", achievement: "Arduino робот бүтээх уралдаанд шилдэг төсөл", icon: "⚡", color: "#9B59B6" },
    { name: "М. Ганзориг", grade: "4-р анги", achievement: "Scratch анимэйшн уралдаанд тусгай шагнал", icon: "🌟", color: "#E74C3C" }
];

export const partnerSchools = [
    { id: 1, name: "Сургууль №1" }, { id: 2, name: "Сургууль №2" }, { id: 3, name: "Сургууль №3" },
    { id: 4, name: "Сургууль №4" }, { id: 5, name: "Сургууль №5" }, { id: 6, name: "Сургууль №6" },
    { id: 7, name: "Сургууль №7" }, { id: 8, name: "Сургууль №8" }, { id: 9, name: "Сургууль №9" },
    { id: 10, name: "Сургууль №10" }, { id: 11, name: "Сургууль №11" }, { id: 12, name: "Сургууль №12" },
    { id: 13, name: "Сургууль №13" }, { id: 14, name: "Сургууль №14" }, { id: 15, name: "Сургууль №15" }
];

export const aboutHistory = [
    { year: '2015', title: 'TEE байгуулагдсан', desc: 'The Essential Engineering Education Монголд үүсгэн байгуулагдсан.', icon: '🚀' },
    { year: '2017', title: 'Австралийн хөтөлбөр', desc: 'Австралийн дижитал технологийн хөтөлбөрийг Монголд нэвтрүүлсэн.', icon: '🇦🇺' },
    { year: '2019', title: 'Зусланы хөтөлбөр', desc: 'Scratch Pixels, Zero 2 Hero, Electrikid зусланы хөтөлбөрүүд эхэлсэн.', icon: '🏕' },
    { year: '2021', title: 'Онлайн сургалт', desc: 'Үнэгүй онлайн хичээлүүдийг хүн бүхэнд нээлттэй болгосон.', icon: '💻' },
    { year: '2023', title: '1000+ сурагч', desc: '1000 гаруй сурагч суралцсан, 30+ багш ажилладаг болсон.', icon: '🎓' },
    { year: '2025', title: 'Шинэ кампус', desc: 'Gem Castle 15 давхарт шинэ сургалтын кампус нээгдсэн.', icon: '🏢' }
];

export const faqChoices = [
    { label: "📚 Хөтөлбөрийн тухай", question: "хөтөлбөр", answer: "TEE нь 3-9 дүгээр ангийн сурагчдад зориулсан дижитал технологийн хөтөлбөртэй. Бага анги (3-5), дунд анги (6-7), ахлах анги (8-9) гэсэн 3 түвшинтэй." },
    { label: "📝 Бүртгүүлэх", question: "бүртгэл", answer: "Бүртгүүлэхийн тулд 'Бүртгүүлэх' товчийг дарж, маягтыг бөглөнө үү. Мөн +976 90806161 руу залгаж болно." },
    { label: "💰 Сургалтын төлбөр", question: "үнэ", answer: "Зусланы сургалт ₮850,000. Богино хугацааны курсууд ₮250,000-₮350,000. Үнэгүй онлайн хичээлүүд бас бий!" },
    { label: "👨‍🏫 Багш нарын тухай", question: "багш", answer: "TEE-д 30+ мэргэжлийн багш ажилладаг. Бүгд инженерчлэлийн чиглэлээр мэргэшсэн." },
    { label: "📍 Байршил, хаяг", question: "хаяг", answer: "Бид 5 салбартай: Gem Castle, Натур, Яармаг, Gem Mall, Тусгал. Утас: +976 90806161" },
    { label: "🕐 Цагийн хуваарь", question: "цаг", answer: "Ажлын цаг: Даваа-Баасан 10:00-17:30. Хичээлийн хуваарийг салбар тус бүрээс лавлана уу." }
];

export const chatResponses = {
    "хөтөлбөр": "TEE нь 3-9 дүгээр ангийн сурагчдад зориулсан дижитал технологийн хөтөлбөртэй. Мөн амралтын зуслан (Scratch Pixels, Zero 2 Hero, Electrikid) болон богино хугацааны сургалтууд байдаг. Дэлгэрэнгүйг 'Хөтөлбөр' хуудаснаас харна уу!",
    "бүртгэл": "Бүртгүүлэхийн тулд 'Бүртгүүлэх' товчийг дарна уу эсвэл +976 90806161 дугаарт залгана уу.",
    "багш": "TEE-д 30+ мэргэжлийн багш ажилладаг. Захирал Б. Билгүүн тэргүүтэй инженер багш, удирдагч багш нар сурагчдыг хөтлөн чиглүүлдэг.",
    "хаяг": "Бид 5 салбартай: Gem Castle (СУИС-ийн урд), Натур, Яармаг, Gem Mall, Тусгал. Утас: +976 90806161. Ажлын цаг: 10:00-17:30",
    "үнэ": "Амралтын зусланы сургалт ₮850,000. Богино хугацааны курсууд ₮250,000-₮350,000. Мөн үнэгүй онлайн хичээлүүд бий!",
    "цаг": "Ажлын цаг: Даваа-Баасан 10:00-17:30. Хичээлийн хуваарийг салбар тус бүрээс лавлана уу.",
    "default": "Баярлалаа! Би TEE Education-ийн AI туслах юм. Хөтөлбөр, бүртгэл, багш нар, үнэ, хаяг зэрэг мэдээллийг надаас асуугаарай!"
};

// Helper functions
export function getTeacherById(id) {
    return teachers.find(t => t.id === id);
}

export function getProgramById(id) {
    return programs.find(p => p.id === id);
}

export function getCourseById(id) {
    return paidCourses.find(c => c.id === id);
}

export function getArticleBySlug(slug) {
    return articles.find(a => a.slug === slug);
}

export function formatPrice(price) {
    return new Intl.NumberFormat('mn-MN').format(price);
}

export function getGradeRoadmap(grade) {
    const g = parseInt(grade);
    if (g >= 3 && g <= 5) {
        const needed = [];
        for (let i = 3; i <= g; i++) needed.push(i);
        return { group: 'бага анги', startGrade: 3, grades: needed, programs: programs.filter(p => needed.includes(p.grade)) };
    }
    if (g >= 6) {
        const needed = [];
        for (let i = 6; i <= Math.min(g, 9); i++) needed.push(i);
        return { group: 'дунд/ахлах анги', startGrade: 6, grades: needed, programs: programs.filter(p => needed.includes(p.grade)) };
    }
    return null;
}
