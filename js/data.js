(function () {
  const icon = {
    mobiles: `<svg viewBox="0 0 64 64" fill="none"><rect x="18" y="8" width="28" height="48" rx="6" fill="#FF4500"/><rect x="22" y="14" width="20" height="32" rx="2" fill="#fff"/><circle cx="32" cy="50" r="2.5" fill="#fff"/></svg>`,
    vehicles: `<svg viewBox="0 0 64 64" fill="none"><rect x="8" y="30" width="48" height="16" rx="4" fill="#FF4500"/><path d="M16 30l8-12h16l8 12" fill="#FF7A45"/><circle cx="20" cy="48" r="6" fill="#002F34"/><circle cx="44" cy="48" r="6" fill="#002F34"/><circle cx="20" cy="48" r="2.5" fill="#fff"/><circle cx="44" cy="48" r="2.5" fill="#fff"/></svg>`,
    propertySale: `<svg viewBox="0 0 64 64" fill="none"><path d="M10 30 L32 12 L54 30 V54 H10Z" fill="#FF4500"/><rect x="26" y="36" width="12" height="18" fill="#fff"/><rect x="16" y="34" width="8" height="8" fill="#fff3e8"/><rect x="40" y="34" width="8" height="8" fill="#fff3e8"/></svg>`,
    propertyRent: `<svg viewBox="0 0 64 64" fill="none"><rect x="12" y="16" width="40" height="36" rx="3" fill="#FF7A45"/><rect x="18" y="22" width="10" height="10" fill="#fff"/><rect x="36" y="22" width="10" height="10" fill="#fff"/><rect x="18" y="36" width="10" height="10" fill="#fff"/><rect x="28" y="40" width="8" height="12" fill="#002F34"/></svg>`,
    electronics: `<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="16" width="44" height="28" rx="3" fill="#002F34"/><rect x="14" y="20" width="36" height="20" fill="#8ec8ff"/><rect x="26" y="44" width="12" height="4" fill="#FF4500"/><rect x="18" y="48" width="28" height="4" rx="1" fill="#FF4500"/></svg>`,
    bikes: `<svg viewBox="0 0 64 64" fill="none"><circle cx="18" cy="42" r="10" stroke="#002F34" stroke-width="3" fill="none"/><circle cx="48" cy="42" r="10" stroke="#002F34" stroke-width="3" fill="none"/><path d="M18 42 L32 22 L40 42 L32 22 L28 30 H40" stroke="#FF4500" stroke-width="3" fill="none" stroke-linejoin="round"/></svg>`,
    business: `<svg viewBox="0 0 64 64" fill="none"><rect x="8" y="28" width="16" height="24" fill="#FF7A45"/><rect x="24" y="18" width="16" height="34" fill="#FF4500"/><rect x="40" y="24" width="16" height="28" fill="#c43600"/><rect x="12" y="32" width="4" height="4" fill="#fff"/><rect x="28" y="24" width="4" height="4" fill="#fff"/><rect x="44" y="30" width="4" height="4" fill="#fff"/></svg>`,
    services: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="20" fill="#fff1ea"/><path d="M24 36c0-6 16-6 16 0v8H24z" fill="#FF4500"/><circle cx="32" cy="24" r="6" fill="#FF4500"/><path d="M44 18l4 2-6 10-4-2z" fill="#002F34"/></svg>`,
    jobs: `<svg viewBox="0 0 64 64" fill="none"><rect x="12" y="22" width="40" height="28" rx="4" fill="#FF4500"/><path d="M24 22v-4a8 8 0 0116 0v4" stroke="#002F34" stroke-width="3" fill="none"/><rect x="28" y="32" width="8" height="6" rx="1" fill="#fff"/></svg>`,
    animals: `<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="36" rx="16" ry="14" fill="#FF7A45"/><circle cx="22" cy="20" r="6" fill="#FF4500"/><circle cx="42" cy="20" r="6" fill="#FF4500"/><circle cx="26" cy="34" r="2" fill="#002F34"/><circle cx="38" cy="34" r="2" fill="#002F34"/><ellipse cx="32" cy="40" rx="4" ry="2" fill="#002F34"/></svg>`,
    furniture: `<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="28" width="44" height="12" rx="2" fill="#FF4500"/><rect x="14" y="40" width="6" height="12" fill="#002F34"/><rect x="44" y="40" width="6" height="12" fill="#002F34"/><rect x="18" y="18" width="28" height="12" rx="6" fill="#FF7A45"/></svg>`,
    fashion: `<svg viewBox="0 0 64 64" fill="none"><path d="M20 12l12 8 12-8 6 10-10 4v26H24V26L14 22z" fill="#FF4500"/><path d="M32 20v30" stroke="#fff" stroke-width="2"/></svg>`,
    books: `<svg viewBox="0 0 64 64" fill="none"><rect x="14" y="12" width="12" height="40" rx="1" fill="#002F34"/><rect x="26" y="16" width="12" height="36" rx="1" fill="#FF4500"/><rect x="38" y="14" width="12" height="38" rx="1" fill="#FF7A45"/></svg>`,
    kids: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="20" r="8" fill="#FF7A45"/><path d="M18 52c2-14 24-14 28 0" fill="#FF4500"/><rect x="28" y="28" width="8" height="14" fill="#FF4500"/></svg>`
  };

  window.NARNJ_CATEGORIES = [
    { id: "mobiles", icon: icon.mobiles, children: ["phones", "tablets", "accessories", "watches"], vertical: null },
    { id: "vehicles", icon: icon.vehicles, children: ["cars", "spare", "vans", "otherVehicles"], vertical: "motors" },
    { id: "propertySale", icon: icon.propertySale, children: ["houses", "apartments", "land", "shops"], vertical: "property" },
    { id: "propertyRent", icon: icon.propertyRent, children: ["houses", "apartments", "rooms", "shops"], vertical: "property" },
    { id: "electronics", icon: icon.electronics, children: ["tv", "ac", "fridge", "computers"], vertical: null },
    { id: "bikes", icon: icon.bikes, children: ["motorcycles", "bicycles", "spare"], vertical: "motors" },
    { id: "business", icon: icon.business, children: ["machinery", "agriculture", "shops"], vertical: null },
    { id: "services", icon: icon.services, children: ["homeRepair", "education"], vertical: null },
    { id: "jobs", icon: icon.jobs, children: ["fulltime", "parttime"], vertical: null },
    { id: "animals", icon: icon.animals, children: ["cats", "dogs", "birds"], vertical: null },
    { id: "furniture", icon: icon.furniture, children: ["sofa", "beds"], vertical: null },
    { id: "fashion", icon: icon.fashion, children: ["clothes", "shoes", "watches"], vertical: null },
    { id: "books", icon: icon.books, children: ["gym", "books"], vertical: null },
    { id: "kids", icon: icon.kids, children: ["toys", "baby"], vertical: null }
  ];

  window.NARNJ_CITIES = [
    { id: "iraq", neighborhoods: { en: "All cities", ar: "كل المدن", ku: "هەموو شارەکان" } },
    { id: "erbil", neighborhoods: { en: "Ankawa", ar: "عنكاوة", ku: "عەنکاوە" } },
    { id: "sulaymaniyah", neighborhoods: { en: "Bakhtyari", ar: "بختياري", ku: "بەختیاری" } },
    { id: "dohuk", neighborhoods: { en: "Malta", ar: "مالطا", ku: "ماڵتا" } },
    { id: "baghdad", neighborhoods: { en: "Karrada", ar: "الكرادة", ku: "کەڕادە" } },
    { id: "basra", neighborhoods: { en: "Ashar", ar: "العشار", ku: "عەشار" } },
    { id: "mosul", neighborhoods: { en: "Al-Majmoa", ar: "المجموعة", ku: "مەجموعە" } },
    { id: "kirkuk", neighborhoods: { en: "Rahimawa", ar: "رحيماوة", ku: "ڕەحیماوا" } },
    { id: "najaf", neighborhoods: { en: "Old City", ar: "المدينة القديمة", ku: "شارە کۆنەکە" } },
    { id: "karbala", neighborhoods: { en: "Al-Hur", ar: "الحر", ku: "حور" } }
  ];

  const img = {
    phone1: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=70",
    phone2: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=70",
    phone3: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=70",
    car1: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=70",
    car2: "https://images.unsplash.com/photo-1549927681-0b673b8243ab?auto=format&fit=crop&w=800&q=70",
    car3: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=70",
    bike1: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=70",
    house1: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=70",
    house2: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=70",
    apt1: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=70",
    land1: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=70",
    tv1: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=70",
    ac1: "https://images.unsplash.com/photo-1631545806608-56eb66d08068?auto=format&fit=crop&w=800&q=70",
    wash1: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=70",
    fridge1: "https://images.unsplash.com/photo-1571175443880-49e1f75b0d58?auto=format&fit=crop&w=800&q=70",
    sofa1: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=70",
    table1: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=800&q=70",
    fashion1: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=70",
    shoes1: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=70",
    cat1: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=70",
    job1: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=70",
    kid1: "https://images.unsplash.com/photo-1515488044360-fb630319c780?auto=format&fit=crop&w=800&q=70",
    laptop1: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=70"
  };

  window.NARNJ_ADS = [
    {
      id: "iphone-13-erbil",
      cat: "mobiles",
      sub: "phones",
      city: "erbil",
      area: { en: "Ankawa", ar: "عنكاوة", ku: "عەنکاوە" },
      currency: "USD",
      price: 420,
      hours: 9,
      featured: true,
      images: [img.phone1, img.phone2],
      title: { en: "iPhone 13 128GB, excellent condition", ar: "آيفون 13 سعة 128GB حالة ممتازة", ku: "ئایفۆن ١٣، ١٢٨ گێگ، باری نایاب" },
      desc: {
        en: "Original battery health 89%. Box and charger included. No scratches on screen. Pickup in Ankawa.",
        ar: "صحة البطارية 89%. العلبة والشاحن موجودان. الشاشة بدون خدوش. الاستلام في عنكاوة.",
        ku: "تەندروستی باتری ٨٩٪. سندوق و شارژەر لەگەڵیدایە. شاشە بێ خەوش. وەرگرتن لە عەنکاوە."
      },
      specs: { brand: "Apple", model: "iPhone 13", condition: "used" },
      seller: { name: { en: "Hiwa A.", ar: "هيوا أ.", ku: "هیوا ا." }, since: "2023", phone: "+9647501002001" }
    },
    {
      id: "samsung-s23-baghdad",
      cat: "mobiles",
      sub: "phones",
      city: "baghdad",
      area: { en: "Karrada", ar: "الكرادة", ku: "کەڕادە" },
      currency: "USD",
      price: 510,
      hours: 20,
      featured: false,
      images: [img.phone2, img.phone3],
      title: { en: "Samsung Galaxy S23 256GB", ar: "سامسونج جالكسي S23 سعة 256GB", ku: "سامسۆنگ گالاکسی S23، ٢٥٦ گێگ" },
      desc: {
        en: "Used for 8 months, still under warranty. Face unlock and all cameras working.",
        ar: "مستعمل 8 أشهر وما زال في الضمان. فتح الوجه وكل الكاميرات تعمل.",
        ku: "٨ مانگ بەکارهاتووە و هێشتا گەرەنتیی هەیە. هەموو کامێراکانی کار دەکەن."
      },
      specs: { brand: "Samsung", model: "S23", condition: "used" },
      seller: { name: { en: "Ali H.", ar: "علي ح.", ku: "عەلی ح." }, since: "2022", phone: "+9647703004002" }
    },
    {
      id: "redmi-note-sulay",
      cat: "mobiles",
      sub: "phones",
      city: "sulaymaniyah",
      area: { en: "Bakhtyari", ar: "بختياري", ku: "بەختیاری" },
      currency: "IQD",
      price: 185000,
      hours: 30,
      featured: false,
      images: [img.phone3, img.phone1],
      title: { en: "Xiaomi Redmi Note 13, like new", ar: "شاومي ريدمي نوت 13 كالجديد", ku: "شیاۆمی ڕێدمی نۆت ١٣، وەک نوێ" },
      desc: {
        en: "Bought 2 months ago. Protective glass installed. Reason for selling: upgraded.",
        ar: "اشتريته قبل شهرين. عليه حماية شاشة. سبب البيع: الترقية.",
        ku: "٢ مانگ لەمەوبەر کڕدراوە. پارێزەری شاشەی لەسەرە. هۆکاری فرۆشتن: گۆڕینی مۆدێل."
      },
      specs: { brand: "Xiaomi", model: "Redmi Note 13", condition: "used" },
      seller: { name: { en: "Shanaz M.", ar: "شاناز م.", ku: "شاناز م." }, since: "2024", phone: "+9647501112233" }
    },
    {
      id: "corolla-erbil",
      cat: "vehicles",
      sub: "cars",
      city: "erbil",
      area: { en: "Italian City 2", ar: "إيطالي سيتي 2", ku: "ئیتاڵیان سیتی ٢" },
      currency: "USD",
      price: 14500,
      hours: 6,
      featured: true,
      images: [img.car1, img.car2],
      title: { en: "Toyota Corolla 2017, 87,000 km", ar: "تويوتا كورولا 2017، 87000 كم", ku: "تۆیۆتا کۆرۆلا ٢٠١٧، ٨٧٠٠٠ کم" },
      desc: {
        en: "One owner, full service history. Cold AC, clean interior. Gulf spec.",
        ar: "مالك واحد وسجل صيانة كامل. التكييف بارد والداخل نظيف. مواصفات خليجية.",
        ku: "یەک خاوەن، مێژووی چاککردنەوەی تەواو. سپلیت سارد و ناوەوە پاک. سپێسیفیکەیشنی کەنداو."
      },
      specs: { brand: "Toyota", model: "Corolla", year: "2017", mileage: "87000", fuel: "Petrol" },
      seller: { name: { en: "Karwan S.", ar: "كاروان س.", ku: "کاروان س." }, since: "2021", phone: "+9647502223344" }
    },
    {
      id: "santafe-baghdad",
      cat: "vehicles",
      sub: "cars",
      city: "baghdad",
      area: { en: "Mansour", ar: "المنصور", ku: "مەنسوور" },
      currency: "USD",
      price: 18800,
      hours: 14,
      featured: false,
      images: [img.car2, img.car3],
      title: { en: "Hyundai Santa Fe 2016, family use", ar: "هيونداي سنتافي 2016 استعمال عائلي", ku: "هیوندای سانتاڤی ٢٠١٦، بەکارهێنانی خێزانی" },
      desc: {
        en: "7 seats, leather, panoramic roof. Accident-free. Price slightly negotiable.",
        ar: "7 مقاعد، جلد، فتحة سقف. بدون حوادث. السعر قابل للتفاوض قليلاً.",
        ku: "٧ کورسی، چەرم، سەقفی پانۆراما. بێ ڕووداو. نرخ کەمێک دەگۆڕدرێت."
      },
      specs: { brand: "Hyundai", model: "Santa Fe", year: "2016", mileage: "124000", fuel: "Petrol" },
      seller: { name: { en: "Omar K.", ar: "عمر ك.", ku: "عومەر ک." }, since: "2020", phone: "+9647705556677" }
    },
    {
      id: "kia-cerato-basra",
      cat: "vehicles",
      sub: "cars",
      city: "basra",
      area: { en: "Jazaer", ar: "الجزائر", ku: "جەزائیر" },
      currency: "USD",
      price: 9200,
      hours: 40,
      featured: false,
      images: [img.car3, img.car1],
      title: { en: "Kia Cerato 2014, good engine", ar: "كيا سيراتو 2014 مكينة جيدة", ku: "کیا سێراتۆ ٢٠١٤، بزوێنەری باش" },
      desc: {
        en: "City car, fuel efficient. New tires. Ready to transfer.",
        ar: "سيارة مدينة واقتصادية. إطارات جديدة. جاهزة للتحويل.",
        ku: "سەیارەی شار، سووتەمەنی کەم. تایەی نوێ. ئامادەی گواستنەوە."
      },
      specs: { brand: "Kia", model: "Cerato", year: "2014", mileage: "156000", fuel: "Petrol" },
      seller: { name: { en: "Hassan B.", ar: "حسن ب.", ku: "حەسەن ب." }, since: "2019", phone: "+9647801234567" }
    },
    {
      id: "honda-cg-dohuk",
      cat: "bikes",
      sub: "motorcycles",
      city: "dohuk",
      area: { en: "Malta", ar: "مالطا", ku: "ماڵتا" },
      currency: "USD",
      price: 780,
      hours: 18,
      featured: false,
      images: [img.bike1],
      title: { en: "Honda CG 125, 2022 model", ar: "هوندا CG 125 موديل 2022", ku: "هۆندا CG ١٢٥، مۆدێلی ٢٠٢٢" },
      desc: {
        en: "Low mileage, papers complete. Perfect for daily city rides.",
        ar: "مسافة قليلة وأوراق كاملة. مناسبة للتنقل اليومي.",
        ku: "مەودای کەم و کاغەزی تەواو. بۆ هاتوچۆی ڕۆژانەی شار."
      },
      specs: { brand: "Honda", model: "CG 125", year: "2022", mileage: "6400" },
      seller: { name: { en: "Dilshad", ar: "دلشاد", ku: "دڵشاد" }, since: "2023", phone: "+9647503332211" }
    },
    {
      id: "villa-sulay",
      cat: "propertySale",
      sub: "houses",
      city: "sulaymaniyah",
      area: { en: "Toimalik", ar: "توي ملك", ku: "توی مەلیک" },
      currency: "USD",
      price: 185000,
      hours: 50,
      featured: true,
      images: [img.house1, img.house2],
      title: { en: "Villa 250m² for sale in Toimalik", ar: "فيلا 250م للبيع في توي ملك", ku: "ڤێلای ٢٥٠ مەتر لە توی مەلیک بۆ فرۆشتن" },
      desc: {
        en: "3 bedrooms, 2 baths, garden and parking. Quiet street near schools.",
        ar: "3 غرف نوم وحمامان وحديقة وموقف. شارع هادئ قرب المدارس.",
        ku: "٣ ژووری نووستن، ٢ حەمام، باخچە و پارکینگ. شەقامی هێمن لە تەنیشت قوتابخانە."
      },
      specs: { area: "250 m²", bedrooms: "3", rooms: "6" },
      seller: { name: { en: "Narin Real Estate", ar: "نارين عقارات", ku: "نارین خانووبەرە" }, since: "2018", phone: "+9647504445566" }
    },
    {
      id: "house-erbil-sale",
      cat: "propertySale",
      sub: "houses",
      city: "erbil",
      area: { en: "Gulan Street", ar: "شارع گولان", ku: "شەقامی گوڵان" },
      currency: "USD",
      price: 220000,
      hours: 70,
      featured: false,
      images: [img.house2, img.house1],
      title: { en: "Two-floor house, Gulan Street", ar: "منزل طابقين في شارع گولان", ku: "خانووی دوو نهۆم لە شەقامی گوڵان" },
      desc: {
        en: "Corner plot, new finishing, 24h water tank and generator share.",
        ar: "قطعة ركنية وتشطيب جديد وخزان ماء ومولد مشترك.",
        ku: "زەوی گۆشە، تەواوکاری نوێ، تانکی ئاو و جێنەراتۆری هاوبەش."
      },
      specs: { area: "200 m²", bedrooms: "4", rooms: "8" },
      seller: { name: { en: "Rebin", ar: "ريبين", ku: "ڕێبین" }, since: "2021", phone: "+9647507778899" }
    },
    {
      id: "apt-baghdad-rent",
      cat: "propertyRent",
      sub: "apartments",
      city: "baghdad",
      area: { en: "Zayouna", ar: "الزيونة", ku: "زەیوونە" },
      currency: "USD",
      price: 450,
      hours: 11,
      featured: false,
      images: [img.apt1, img.house2],
      title: { en: "2-bed apartment for rent, Zayouna", ar: "شقة غرفتين للإيجار في الزيونة", ku: "شوقەی ٢ نووستن بۆ کرێ لە زەیوونە" },
      desc: {
        en: "Monthly rent, unfurnished, elevator building. Families only.",
        ar: "إيجار شهري، بدون أثاث، بناية فيها مصعد. للعائلات فقط.",
        ku: "کرێی مانگانە، بێ کەلوپەل، بینای لیفت. تەنها بۆ خێزان."
      },
      specs: { area: "110 m²", bedrooms: "2", rooms: "4" },
      seller: { name: { en: "Maha", ar: "مها", ku: "مەها" }, since: "2022", phone: "+9647708889990" }
    },
    {
      id: "land-erbil",
      cat: "propertySale",
      sub: "land",
      city: "erbil",
      area: { en: "Kasnazan", ar: "كسنزان", ku: "کەسنەزان" },
      currency: "USD",
      price: 38000,
      hours: 90,
      featured: false,
      images: [img.land1],
      title: { en: "Residential plot 200m², Kasnazan", ar: "قطعة سكنية 200م في كسنزان", ku: "زەوی نیشتەجێبوون ٢٠٠ مەتر، کەسنەزان" },
      desc: {
        en: "Straight deed, street 12m, electricity nearby. Ready to build.",
        ar: "طابو صرف، شارع 12م والكهرباء قريبة. جاهزة للبناء.",
        ku: "تاپۆی سەرف، شەقامی ١٢ مەتر و کارەبا نزیکە. ئامادەی دروستکردن."
      },
      specs: { area: "200 m²" },
      seller: { name: { en: "Land Office Erbil", ar: "مكتب أراضي أربيل", ku: "ئۆفیسی زەوی هەولێر" }, since: "2017", phone: "+9647501212121" }
    },
    {
      id: "hisense-tv-sulay",
      cat: "electronics",
      sub: "tv",
      city: "sulaymaniyah",
      area: { en: "Salim Street", ar: "شارع سالم", ku: "شەقامی سالم" },
      currency: "USD",
      price: 310,
      hours: 22,
      featured: false,
      images: [img.tv1],
      title: { en: "Hisense 55\" smart TV, new", ar: "تلفزيون هايسنس 55 بوصة ذكي جديد", ku: "تەلەفزیۆنی هایسێنس ٥٥ اینچ، نوێ" },
      desc: {
        en: "Sealed box, 2 year local warranty. 4K HDR, Wi-Fi.",
        ar: "علبة مغلقة وضمان محلي سنتين. 4K HDR وواي فاي.",
        ku: "سندوقی نەکراوەتەوە، گەرەنتی ٢ ساڵی ناوخۆیی. ٤ک و وایفاى."
      },
      specs: { brand: "Hisense", condition: "new" },
      seller: { name: { en: "Kurdistan Electronics", ar: "كردستان إلكترونيك", ku: "کوردستان ئەلیکترۆنیک" }, since: "2016", phone: "+9647509090909" }
    },
    {
      id: "split-ac-erbil",
      cat: "electronics",
      sub: "ac",
      city: "erbil",
      area: { en: "Naz City", ar: "ناز سيتي", ku: "ناز سیتی" },
      currency: "USD",
      price: 330,
      hours: 28,
      featured: false,
      images: [img.ac1],
      title: { en: "Hisense wall split 1.5 ton, new", ar: "سبليت هايسنس جداري 1.5 طن جديد", ku: "سپلیتی دیواری هایسێنس ١.٥ تەن، نوێ" },
      desc: {
        en: "Includes installation in Erbil. Energy saving inverter.",
        ar: "يشمل التركيب في أربيل. إنverter موفر للطاقة.",
        ku: "دامەزراندن لە هەولێر لەگەڵیدایە. ئینڤێرتەری پاشەکەوتی کارەبا."
      },
      specs: { brand: "Hisense", condition: "new" },
      seller: { name: { en: "Cool Air", ar: "كول إير", ku: "کووڵ ئەیر" }, since: "2020", phone: "+9647506060707" }
    },
    {
      id: "washer-sulay",
      cat: "electronics",
      sub: "fridge",
      city: "sulaymaniyah",
      area: { en: "Ibrahim Ahmed", ar: "إبراهيم أحمد", ku: "ئیبراهیم ئەحمەد" },
      currency: "USD",
      price: 400,
      hours: 36,
      featured: false,
      images: [img.wash1],
      title: { en: "Hisense 13kg fully automatic washer", ar: "غسالة هايسنس 13 كغم أوتوماتيك", ku: "جلشۆری هایسێنس ١٣ کیلۆ، تەواو ئۆتۆماتیک" },
      desc: {
        en: "Brand new. White color. Delivery inside Sulaymaniyah.",
        ar: "جديدة بالكامل. لون أبيض. توصيل داخل السليمانية.",
        ku: "تەواو نوێ. ڕەنگی سپی. گەیاندن لە ناو سلێمانی."
      },
      specs: { brand: "Hisense", condition: "new" },
      seller: { name: { en: "Home Point", ar: "هوم بوينت", ku: "هۆم پۆینت" }, since: "2019", phone: "+9647503030404" }
    },
    {
      id: "fridge-dohuk",
      cat: "electronics",
      sub: "fridge",
      city: "dohuk",
      area: { en: "Masike", ar: "ماسيكيه", ku: "ماسیکێ" },
      currency: "USD",
      price: 235,
      hours: 44,
      featured: false,
      images: [img.fridge1],
      title: { en: "Hisense medium fridge, new", ar: "ثلاجة هايسنس حجم متوسط جديدة", ku: "سەلاجەی قەبارە ناوەند هایسێنس، نوێ" },
      desc: {
        en: "Perfect for apartments. Low electricity use.",
        ar: "مناسبة للشقق واستهلاك كهرباء منخفض.",
        ku: "باشە بۆ شوقە. کارەبای کەم بەکاردەهێنێت."
      },
      specs: { brand: "Hisense", condition: "new" },
      seller: { name: { en: "Dohuk Home", ar: "دهوك هوم", ku: "دهۆک هۆم" }, since: "2021", phone: "+9647502020303" }
    },
    {
      id: "sofa-erbil",
      cat: "furniture",
      sub: "sofa",
      city: "erbil",
      area: { en: "Dream City", ar: "دريم سيتي", ku: "دریم سیتی" },
      currency: "USD",
      price: 280,
      hours: 16,
      featured: false,
      images: [img.sofa1],
      title: { en: "L-shape sofa, grey fabric", ar: "كنب حرف L قماش رمادي", ku: "قەنەفەی L، قوماشی خۆڵەمێشی" },
      desc: {
        en: "Used 6 months, no stains. Moving sale.",
        ar: "مستعمل 6 أشهر بدون بقع. للبيع بسبب الانتقال.",
        ku: "٦ مانگ بەکارهاتووە، بێ پەڵە. فرۆشتن بەهۆی گواستنەوە."
      },
      specs: { condition: "used" },
      seller: { name: { en: "Lana", ar: "لانا", ku: "لانا" }, since: "2024", phone: "+9647501010102" }
    },
    {
      id: "table-hawler",
      cat: "furniture",
      sub: "beds",
      city: "erbil",
      area: { en: "Kurdistan Street", ar: "شارع كردستان", ku: "شەقامی کوردستان" },
      currency: "USD",
      price: 28,
      hours: 60,
      featured: false,
      images: [img.table1],
      title: { en: "Wooden table legs / ironing table", ar: "أرجل طاولة خشبية / طاولة كي", ku: "پێچکەی مێز / مێزی ئوتووکردن" },
      desc: {
        en: "Solid wood, handmade. Pickup from Kurdistan Street.",
        ar: "خشب صلب صناعة يدوية. الاستلام من شارع كردستان.",
        ku: "دارێکی بەهێز، دەستکرد. وەرگرتن لە شەقامی کوردستان."
      },
      specs: { condition: "new" },
      seller: { name: { en: "Workshop Hawler", ar: "ورشة هولير", ku: "کارگەی هەولێر" }, since: "2018", phone: "+9647504040505" }
    },
    {
      id: "jacket-baghdad",
      cat: "fashion",
      sub: "clothes",
      city: "baghdad",
      area: { en: "Bab Al-Sharqi", ar: "باب الشرقي", ku: "بابولشەرقی" },
      currency: "IQD",
      price: 35000,
      hours: 8,
      featured: false,
      images: [img.fashion1],
      title: { en: "Men's jacket, size L, new", ar: "جاكيت رجالي مقاس L جديد", ku: "جاکێتی پیاوان، قەبارە L، نوێ" },
      desc: {
        en: "Winter collection, black. Still with tag.",
        ar: "مجموعة شتاء لون أسود وما زال بالبطاقة.",
        ku: "کۆڵێکشنی زستان، ڕەش. هێشتا تاگی لەسەرە."
      },
      specs: { condition: "new" },
      seller: { name: { en: "Style Shop", ar: "ستايل شوب", ku: "ستایل شۆپ" }, since: "2023", phone: "+9647701212345" }
    },
    {
      id: "shoes-basra",
      cat: "fashion",
      sub: "shoes",
      city: "basra",
      area: { en: "Ashar", ar: "العشار", ku: "عەشار" },
      currency: "USD",
      price: 25,
      hours: 26,
      featured: false,
      images: [img.shoes1],
      title: { en: "Running shoes, size 42", ar: "حذاء جري مقاس 42", ku: "پێڵاوی ڕاکردن، قەبارە ٤٢" },
      desc: {
        en: "Worn twice. Clean and comfortable.",
        ar: "لبس مرتين فقط. نظيف ومريح.",
        ku: "دوو جار لەپێکراوە. پاک و ئاسوودە."
      },
      specs: { condition: "used" },
      seller: { name: { en: "Nader", ar: "نادر", ku: "نادەر" }, since: "2024", phone: "+9647805554443" }
    },
    {
      id: "cat-erbil",
      cat: "animals",
      sub: "cats",
      city: "erbil",
      area: { en: "Ankawa", ar: "عنكاوة", ku: "عەنکاوە" },
      currency: "USD",
      price: 40,
      hours: 12,
      featured: false,
      images: [img.cat1],
      title: { en: "Persian kitten, vaccinated", ar: "قط شيرازي صغير مطعم", ku: "بچکۆلەی پشیلەی فارسی، ڤاکسینکراو" },
      desc: {
        en: "8 weeks old, litter trained. Delivery in Erbil.",
        ar: "عمر 8 أسابيع ومتدرب على الصندوق. توصيل داخل أربيل.",
        ku: "٨ هەفتەیە، فێری سندووق کراوە. گەیاندن لە هەولێر."
      },
      specs: {},
      seller: { name: { en: "Pet House", ar: "بيت الحيوانات", ku: "ماڵی ئاژەڵ" }, since: "2022", phone: "+9647508887776" }
    },
    {
      id: "job-sales-erbil",
      cat: "jobs",
      sub: "fulltime",
      city: "erbil",
      area: { en: "Downtown", ar: "وسط المدينة", ku: "ناوەندی شار" },
      currency: "USD",
      price: 500,
      hours: 5,
      featured: false,
      images: [img.job1],
      title: { en: "Sales officer, English required", ar: "موظف مبيعات يشترط الإنجليزية", ku: "فەرمانبەری فرۆشتن، ئینگلیزی پێویستە" },
      desc: {
        en: "Full-time, Saturday–Thursday. Experience in retail preferred. Salary + commission.",
        ar: "دوام كامل من السبت للخميس. يفضل خبرة تجزئة. راتب وعمولة.",
        ku: "کاتی تەواو، شەممە تا پێنجشەممە. ئەزموونی فرۆشگا باشترە. مووچە + کۆمیسیۆن."
      },
      specs: {},
      seller: { name: { en: "Narin Market", ar: "نارين ماركت", ku: "ناڕین مارکێت" }, since: "2015", phone: "+9647501122334" }
    },
    {
      id: "toys-dohuk",
      cat: "kids",
      sub: "toys",
      city: "dohuk",
      area: { en: "Shindokha", ar: "شندوخة", ku: "شندۆخە" },
      currency: "USD",
      price: 15,
      hours: 33,
      featured: false,
      images: [img.kid1],
      title: { en: "Kids wooden toys set", ar: "مجموعة ألعاب خشب للأطفال", ku: "سێتی یاری دار بۆ منداڵان" },
      desc: {
        en: "Safe paints, ages 3+. Lightly used.",
        ar: "ألوان آمنة من عمر 3 سنوات. استعمال خفيف.",
        ku: "ڕەنگی سەلامەت، لە ٣ ساڵەوە. کەم بەکارهاتوو."
      },
      specs: { condition: "used" },
      seller: { name: { en: "Aveen", ar: "آفين", ku: "ئافین" }, since: "2025", phone: "+9647506677889" }
    },
    {
      id: "macbook-sulay",
      cat: "electronics",
      sub: "computers",
      city: "sulaymaniyah",
      area: { en: "Salem", ar: "سالم", ku: "سالم" },
      currency: "USD",
      price: 720,
      hours: 7,
      featured: true,
      images: [img.laptop1, img.phone3],
      title: { en: "MacBook Air 2020, 8/256", ar: "ماك بوك إير 2020، 8/256", ku: "ماکبووک ئەیر ٢٠٢٠، ٨/٢٥٦" },
      desc: {
        en: "Battery cycle 241. Keyboard English. Charger original.",
        ar: "دورات البطارية 241. كيبورد إنجليزي. الشاحن أصلي.",
        ku: "سایکڵی باتری ٢٤١. کیبۆردی ئینگلیزی. شارژەری ڕەسەن."
      },
      specs: { brand: "Apple", model: "MacBook Air 2020", condition: "used" },
      seller: { name: { en: "Peshawa", ar: "بيشوا", ku: "پێشەوا" }, since: "2021", phone: "+9647509988776" }
    },
    {
      id: "apt-erbil-sale",
      cat: "propertySale",
      sub: "apartments",
      city: "erbil",
      area: { en: "Empire World", ar: "إمباير وورلد", ku: "ئیمپایەر وۆرڵد" },
      currency: "USD",
      price: 95000,
      hours: 80,
      featured: false,
      images: [img.apt1, img.house1],
      title: { en: "1-bed apartment, Empire World", ar: "شقة غرفة نوم في إمباير وورلد", ku: "شوقەی یەک نووستن لە ئیمپایەر وۆرڵد" },
      desc: {
        en: "High floor, city view, gym and pool access included.",
        ar: "طابق مرتفع وإطلالة مدينة مع جيم ومسبح.",
        ku: "نهۆمی بەرز، دیمەنی شار، جیم و مەلەوانگە لەگەڵیدایە."
      },
      specs: { area: "78 m²", bedrooms: "1", rooms: "3" },
      seller: { name: { en: "Empire Desk", ar: "مكتب إمباير", ku: "ئۆفیسی ئیمپایەر" }, since: "2016", phone: "+9647501357911" }
    }
  ];

  window.NARNJ_HOME_RAILS = [
    { cat: "mobiles", key: "mobiles" },
    { cat: "vehicles", key: "vehicles" },
    { cat: "bikes", key: "bikes" },
    { cat: "propertySale", key: "propertySale" },
    { cat: "electronics", key: "electronics" }
  ];
})();
