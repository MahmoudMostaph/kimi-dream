
import { Product, BlogPost, DiscountCode } from './types';

export const CONTACT_WHATSAPP = '966580154064';
export const ADMIN_PASSWORD = '01146554181';

export const INITIAL_PRODUCTS: Product[] = [
    // --- فئة الرياضيين (Proteins & Muscle Build) ---
    {
      "id": "dym-iso-100-5lb",
      "name": "Dymatize ISO 100 (5lb) - شوكولاتة",
      "description": "أفضل واي بروتين آيزو في العالم، سريع الامتصاص، مثالي لبناء العضلات الصافية والاستشفاء.",
      "imageUrl": "https://m.media-amazon.com/images/I/716mYyIomHL._AC_SL1500_.jpg",
      "price": 399,
      "salePrice": 365,
      "category": "athlete",
      "stock": 12
    },
    {
      "id": "محمود",
      "name": "محمود (5lb)",
      "description": "الواي بروتين الأكثر مبيعاً عالمياً، جودة عالية وطعم رائع، نكهة الفانيليا.",
      "imageUrl": "https://m.media-amazon.com/images/I/71X8Xm8y1WL._AC_SL1500_.jpg",
      "price": 385,
      "salePrice": 340,
      "category": "athlete",
      "stock": 15
    },
    {
      "id": "basix-beef-4lb",
      "name": "Basix Beef Protein (4.4lb)",
      "description": "بروتين لحم بقري معزول، خالي من اللاكتوز والسكر، نكهة التوت الأزرق.",
      "imageUrl": "https://m.media-amazon.com/images/I/71X8Xm8y1WL._AC_SL1500_.jpg",
      "price": 320,
      "salePrice": 295,
      "category": "athlete",
      "stock": 8
    },
    {
      "id": "rule1-iso-5lb",
      "name": "Rule 1 Protein (5lb)",
      "description": "آيزو بروتين نقي 100%، خالي من الجلوتين والدهون، نكهة الفراولة.",
      "imageUrl": "https://m.media-amazon.com/images/I/719F0DqP7tL._AC_SL1500_.jpg",
      "price": 360,
      "salePrice": 315,
      "category": "athlete",
      "stock": 10
    },

    // --- فئة الطاقة والكرياتين (Pre-workout & Creatine) ---
    {
      "id": "creatine-mono-300g",
      "name": "Creatine Monohydrate (300g)",
      "description": "كرياتين خام ميكرونايزد لزيادة القوة البدنية والضخامة العضلية.",
      "imageUrl": "https://m.media-amazon.com/images/I/61+U+3P5MFL._AC_SL1500_.jpg",
      "price": 125,
      "salePrice": 99,
      "category": "athlete",
      "stock": 40
    },
    {
      "id": "c4-original-30serv",
      "name": "C4 Original Pre-Workout",
      "description": "مكمل الطاقة الأشهر قبل التمرين لزيادة التركيز والتحمل، نكهة الفواكه.",
      "imageUrl": "https://m.media-amazon.com/images/I/71nI6P6fGSL._AC_SL1500_.jpg",
      "price": 185,
      "salePrice": 155,
      "category": "athlete",
      "stock": 22
    },
    {
      "id": "the-curse-50serv",
      "name": "The Curse Pre-Workout",
      "description": "طاقة جبارة وتركيز حاد للتمارين الشاقة، نكهة الليمون.",
      "imageUrl": "https://m.media-amazon.com/images/I/71B4R7r7-SL._AC_SL1500_.jpg",
      "price": 195,
      "salePrice": 170,
      "category": "athlete",
      "stock": 18
    },

    // --- فئة التخسيس والرشاقة (Fat Burners) ---
    {
      "id": "lipo6-black-ultra",
      "name": "Lipo-6 Black Ultra Concentrate",
      "description": "أقوى حارق دهون في كبسولة واحدة يومياً، يساعد في سد الشهية وحرق السعرات.",
      "imageUrl": "https://m.media-amazon.com/images/I/61NlXv67ZSL._AC_SL1500_.jpg",
      "price": 220,
      "salePrice": 185,
      "category": "slimming",
      "stock": 30
    },
    {
      "id": "hydroxycut-next-gen",
      "name": "Hydroxycut Hardcore Next Gen",
      "description": "تركيبة متطورة لحرق الدهون وزيادة التمثيل الغذائي والطاقة.",
      "imageUrl": "https://m.media-amazon.com/images/I/71Y-A+E-p4L._AC_SL1500_.jpg",
      "price": 240,
      "salePrice": 210,
      "category": "slimming",
      "stock": 15
    },
    {
      "id": "animal-cuts-42pack",
      "name": "Animal Cuts (42 Packs)",
      "description": "المكمل الشامل للتنشيف والتخلص من المياه الزائدة في الجسم، المفضل للمحترفين.",
      "imageUrl": "https://m.media-amazon.com/images/I/71VfI1h7KNL._AC_SL1500_.jpg",
      "price": 280,
      "salePrice": 255,
      "category": "slimming",
      "stock": 10
    },
    {
      "id": "cla-1000-90soft",
      "name": "CLA 1000mg (90 Softgels)",
      "description": "حمض اللينوليك للمساعدة في تقليل دهون الجسم والحفاظ على العضلات.",
      "imageUrl": "https://m.media-amazon.com/images/I/61-vH-X5VvL._AC_SL1200_.jpg",
      "price": 95,
      "salePrice": 79,
      "category": "slimming",
      "stock": 35
    },

    // --- فئة الاستشفاء والفيتامينات (Amino & Vitamins) ---
    {
      "id": "xtend-bcaa-30serv",
      "name": "Xtend BCAA (30 Servings)",
      "description": "مكمل الاستشفاء الأول، يحتوي على الأحماض الأمينية الأساسية لمنع الهدم العضلي.",
      "imageUrl": "https://m.media-amazon.com/images/I/71EwzK-7K6L._AC_SL1500_.jpg",
      "price": 175,
      "salePrice": 145,
      "category": "athlete",
      "stock": 25
    },
    {
      "id": "animal-pak-44pack",
      "name": "Animal Pak Multivitamin",
      "description": "الفيتامينات الأساسية للرياضيين، دعم المناعة والصحة العامة والأداء.",
      "imageUrl": "https://m.media-amazon.com/images/I/71-xK6G6UML._AC_SL1500_.jpg",
      "price": 245,
      "salePrice": 215,
      "category": "athlete",
      "stock": 12
    },
    {
      "id": "opti-men-150tab",
      "name": "Opti-Men Multivitamin",
      "description": "فيتامينات متعددة مخصصة للرجال لزيادة الحيوية والنشاط اليومي.",
      "imageUrl": "https://m.media-amazon.com/images/I/71Wj+zL-YSL._AC_SL1500_.jpg",
      "price": 190,
      "salePrice": 165,
      "category": "athlete",
      "stock": 20
    },
    {
      "id": "omega3-fishoil-100",
      "name": "Omega-3 Fish Oil (100 Softgels)",
      "description": "زيت السمك النقي لدعم صحة القلب والمفاصل والتركيز.",
      "imageUrl": "https://m.media-amazon.com/images/I/61NlXv67ZSL._AC_SL1500_.jpg",
      "price": 85,
      "salePrice": 65,
      "category": "slimming",
      "stock": 50
    }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
    {
      "id": "creatine-blog",
      "title": "الكرياتين: المكمل رقم 1 لزيادة القوة البدنية",
      "content": "يُعد الكرياتين من أكثر المكملات الغذائية بحثاً ودراسة في العالم. يعمل الكرياتين على زيادة مستويات الفوسفوكرياتين في العضلات، مما يساعد في إنتاج طاقة ATP بسرعة أكبر أثناء التمارين عالية الكثافة.",
      "date": "2024-05-20",
      "imageUrl": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
      "author": "كابتن حلم"
    }
];

export const INITIAL_DISCOUNTS: DiscountCode[] = [
    {
      "id": "d1",
      "code": "HULUM10",
      "type": "percentage",
      "value": 10,
      "isActive": true
    }
];
