/* ============================================================
   BAZ PLAY — data.js
   البيانات الثابتة للمشروع (منفصلة عن المنطق)
   ============================================================ */

window.WORKS = [
  {id:"mistletoe",title:"Mistletoe Murders",type:"series",genre:"غموض · جريمة",year:"2024",quality:"HD",rating:"8.1",duration:"موسمان",desc:"موسم الأعياد يخفي أسرارًا غير متوقعة في بلدة صغيرة.",image:"image/image1.webp",focus:"center 25%"},
  {id:"anime-sunset",title:"حكاية عند الغروب",type:"movie",genre:"أنمي · دراما",year:"2025",quality:"HD",rating:"8.6",duration:"فيلم",desc:"حكاية أنمي شاعرية عن لقاءات وذكريات تتشكل تحت سماء الغروب.",image:"image/image2.webp",focus:"center 40%"},
  {id:"perfect-lie",title:"The Perfect Lie",type:"series",genre:"دراما · غموض",year:"2025",quality:"HD",rating:"8.3",duration:"موسم واحد",desc:"وجهان لحقيقة واحدة، وأسرار تجعل الثقة أصعب من أي وقت.",image:"image/image3.webp",focus:"center 20%"},
  {id:"tasacak",title:"Taşacak Bu Deniz",type:"series",genre:"دراما · رومانسي",year:"2025",quality:"HD",rating:"8.4",duration:"موسم واحد",desc:"حكاية عاطفية تتشابك فيها الروابط العائلية والاختيارات الصعبة.",image:"image/image4.webp",focus:"center 30%"},
  {id:"121212",title:"12/12/12",type:"movie",genre:"تشويق · غموض",year:"2025",quality:"HD",rating:"7.9",duration:"فيلم",desc:"في يوم يحمل تاريخًا استثنائيًا، تتقاطع مصائر شخصيات متعددة.",image:"image/image5.webp",focus:"center 25%"},
  {id:"warrior-kid",title:"Way of the Warrior Kid",type:"movie",genre:"عائلي · مغامرة",year:"2025",quality:"HD",rating:"8.0",duration:"فيلم",desc:"رحلة عائلية عن الشجاعة والانضباط واكتشاف القوة الداخلية.",image:"image/image6.webp",focus:"center 30%"},
  {id:"blade-runner",title:"Blade Runner 2099",type:"series",genre:"خيال علمي",year:"2026",quality:"4K",rating:"8.8",duration:"موسم واحد",desc:"عالم مستقبلي يطرح أسئلة عن الهوية والذاكرة والإنسانية.",image:"image/image7.webp",focus:"center 25%"},
  {id:"ghosts",title:"Ghosts: The Possession of Button House",type:"series",genre:"كوميديا · فانتازيا",year:"2025",quality:"HD",rating:"8.2",duration:"موسم واحد",desc:"مواقف غير متوقعة داخل منزل تسكنه شخصيات من عصور مختلفة.",image:"image/image8.webp",focus:"center 20%"},
  {id:"muhtesem-ask",title:"Muhteşem Aşk",type:"movie",genre:"رومانسي · كوميديا",year:"2025",quality:"HD",rating:"8.1",duration:"فيلم",desc:"حكاية حب خفيفة وسط أجواء إسطنبول الملونة.",image:"image/image9.webp",focus:"center 30%"},
  {id:"where-sun",title:"Where the Sun Rises",type:"series",genre:"دراما",year:"2025",quality:"HD",rating:"8.5",duration:"موسم واحد",desc:"دراما عائلية تدور حول أسرار الماضي وبدايات جديدة.",image:"image/image10.webp",focus:"center 65%"},
  {id:"swat-exiles",title:"S.W.A.T. Exiles",type:"series",genre:"أكشن · جريمة",year:"2025",quality:"HD",rating:"8.3",duration:"موسم واحد",desc:"فريق متخصص يواجه تحديات جديدة خارج المألوف.",image:"image/image11.webp",focus:"center 30%"},
  {id:"outlander-blood",title:"Outlander: Blood of My Blood",type:"series",genre:"دراما · تاريخي",year:"2025",quality:"HD",rating:"8.6",duration:"موسم واحد",desc:"حكاية تمتد عبر الأجيال وتكشف جذور قصة عائلية.",image:"image/image12.webp",focus:"center 35%"},
  {id:"yaga",title:"Yaga",type:"series",genre:"غموض · فانتازيا",year:"2025",quality:"HD",rating:"8.0",duration:"موسم واحد",desc:"غموض يحيط بشخصيات وأسرار تتجاوز المألوف.",image:"image/image13.webp",focus:"center 30%"},
  {id:"trap-desire",title:"A Trap Called Desire",type:"series",genre:"دراما · تشويق",year:"2025",quality:"HD",rating:"8.2",duration:"موسم واحد",desc:"حين تتداخل الرغبات والأسرار، يصبح كل قرار فخًا جديدًا.",image:"image/image14.webp",focus:"center 25%"}
];

window.TRANSLATORS = [
  {
    id:"ahmed",
    name:"أحمد",
    avatar:"أ",
    rating:"4.9",
    votes:428,
    followers:"2.4K",
    count:86,
    languages:"العربية · الإنجليزية",
    bio:"أهتم بتقديم ترجمة عربية واضحة وسلسة تحافظ على روح الحوار وسياقه.",
    works:["ليالٍ لا تُنسى","صدى المدينة","رسائل مؤجلة"]
  },
  {
    id:"mohammed",
    name:"محمد",
    avatar:"م",
    rating:"4.8",
    votes:315,
    followers:"1.8K",
    count:64,
    languages:"العربية · الإنجليزية",
    bio:"مترجم مهتم بالدراما والخيال العلمي ومراجعة التوقيت وجودة النص.",
    works:["العمق الأخير","مدار أخير","ليالٍ لا تُنسى"]
  },
  {
    id:"salem",
    name:"سالم",
    avatar:"س",
    rating:"4.7",
    votes:192,
    followers:"980",
    count:51,
    languages:"العربية",
    bio:"أعمل على ترجمة الحوارات بأسلوب عربي مفهوم ومتناسق.",
    works:["ما وراء الأفق","اللحظة صفر","صدى المدينة"]
  }
];
