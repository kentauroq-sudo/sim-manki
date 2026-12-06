// 심만기 화백 포트폴리오 데이터셋 (작품, 출판 도서, 작가 노트, 연보, 문의)

const ARTIST_DATA = {
  profile: {
    nameKo: "심만기",
    nameHanja: "沈萬基",
    nameEn: "Shim Mangi",
    birthYear: 1942,
    alias: "동심(童心)의 작가",
    tagline: "갈 수 없는 그 시절, 그 향기를 다시 만나다",
    summary: "홍익대학교 서양화과를 졸업하고 1960년대부터 반세기 넘게 동화 삽화와 서양화의 경계를 넘나들며, 동심의 순수한 세계를 조감기법과 서정적 색채로 화폭에 담아낸 원로 화백입니다.",
    education: [
      "홍익대학교 미술대학 서양화과 졸업",
      "고려대학교 대학원 졸업"
    ],
    roles: [
      "공주대학교 교수 역임 · 관동대학교 교수",
      "KASF / SETEC 상임위원장 (2008~2011)",
      "독서신문 편집국장 · 체신부 편집실장",
      "KBS 해설위원 · 삼성코닝 경영자문",
      "경기문화예술신문 · 장애인 권익신문 발행인"
    ]
  },

  artistNote: {
    poem: `이 떠나버린 내 마음 동화 속의 순수를 찾아서 가본다.\n갈 수 없는 그 시절, 동화를 꿈꾸는 나이는 지났지만\n어쩌다 스치는 바람 한 줄에 그 시절 향수는 남아있네.`,
    quote: `누구에게나 어린 시절은 잊혀지지 않으며, 어린 추억은 가장 기억에 남으며 아름답게 각인되는 것이다.`,
    body: [
      `조감기법으로 초현실주의 화법을 도입하고 싶은 욕망이 앞서서 도식적인 선과 면으로 완성해보고 있다. 편안함을 주는 빛깔의 색채를 택해 지나간 추억의 세계를 펼치며 기하학적인 공간 분할에 역점을 두었으며, 장황하고 설명적인 것을 피해 생략기법에 욕심을 냈다.`,
      `그리움은 언제부터인가 회상으로 바뀌었고, 추한 마음 순수에 정화되어 우리 모두 다같이 "그 시절 그 향기"를 다시 만나 보자는 심정으로 표현한 작품이다.`,
      `화가에게 예술양식은 중요한 의미를 갖는다. 독자적 언어와 그만의 독특한 아이덴티티가 살아 있어야 하고 고집스런 길을 택해야 하기 때문이다. 작품은 나를 표현한 자화상이며, 시각적인 것을 통하여 어느 화가의 것인가를 판별할 수 있을 때 비로소 그 위치를 확인하게 될 것이다.`
    ]
  },

  processNotes: [
    {
      title: "조감기법(鳥瞰)",
      desc: "하늘 높은 곳에서 마을과 설원을 내려다보는 시선으로, 유년의 기억을 초현실주의 화법으로 다시 짓습니다."
    },
    {
      title: "기하학적 공간 분할",
      desc: "장황한 묘사를 덜어내고 도식적인 선과 면으로 나누어, 동화 같은 서정을 정제된 현대회화로 끌어올립니다."
    },
    {
      title: "정화의 색과 마티에르",
      desc: "깊은 밤하늘의 군청, 보름달의 주황, 순백의 설원, 그리고 캔버스 위에 도톰하게 얹은 질감이 마음을 맑게 합니다."
    },
    {
      title: "아이와 강아지, 그리고 집",
      desc: "빨간 외투의 아이와 하얀 강아지, 굽이진 길, 불 켜진 창문. 누구나 마음속에 품고 있는 안식처를 그립니다."
    }
  ],

  categories: [
    { id: "all", label: "전체 작품" },
    { id: "dongsim", label: "동심으로의 초대" },
    { id: "haengbok", label: "행복으로의 초대" },
    { id: "seolguk", label: "雪國으로의 초대" },
    { id: "paradise", label: "초록빛 낙원" },
    { id: "books", label: "출판·삽화" }
  ],

  paintings: [
    {
      id: "dalbaragi",
      category: "dongsim",
      featured: true,
      title: "달바라기",
      titleEn: "Yearning for the Moon",
      year: "2015",
      size: "38 × 45.5 cm (8호P)",
      material: "캔버스에 혼합재료",
      image: "assets/paintings/hero_moon.jpg",
      dim: [742, 900],
      detailImages: ["assets/paintings/hero_moon.jpg"],
      desc: "화면 위쪽을 가득 채운 주황빛 보름달 아래, 눈 덮인 전나무 숲과 통나무집이 고요히 자리합니다. 빨간 외투를 입은 작은 아이가 달을 올려다보며 말을 건넵니다.",
      note: "거대한 달의 마티에르와 순백의 눈밭을 대비해, 말없이 품어주는 유년의 밤을 한 장의 그림책 표지처럼 구성한 대표작입니다.",
      history: "개인 아카이브 · artlife.kr 정식 소장 문의 가능",
      features: ["주황빛 대형 보름달", "눈 덮인 전나무", "빨간 옷의 아이", "통나무집"]
    },
    {
      id: "seolguk_hero",
      category: "seolguk",
      title: "눈 덮인 설국",
      titleEn: "Snow-Covered Village",
      year: "2016",
      size: "45.5 × 53 cm (10호F)",
      material: "캔버스에 혼합재료",
      image: "assets/paintings/hero_snow.jpg",
      dim: [720, 900],
      detailImages: ["assets/paintings/hero_snow.jpg"],
      desc: "함박눈이 소복이 내려앉은 언덕 위로 길이 열리고, 잎 진 나무 곁에 따뜻한 불빛이 켜진 작은 집이 보입니다.",
      note: "조감 시선으로 언덕의 완만한 곡선과 설원의 여백을 넓게 펼쳐, 겨울 동화 속 한 장면에 들어선 듯한 정적을 담았습니다.",
      history: "설국 연작 대표작 · artlife.kr 소장 문의 가능",
      features: ["함박눈", "눈 덮인 언덕", "불빛 켜진 집", "조감 구도"]
    },
    {
      id: "dongsim_daeboreum",
      category: "dongsim",
      title: "동심으로의 초대 — 대보름달",
      titleEn: "Invitation to Innocence — Full Moon",
      year: "2013",
      size: "41 × 53 cm (10호P)",
      material: "캔버스에 혼합재료",
      image: "assets/paintings/daeboreum_crop.jpg",
      dim: [343, 443],
      detailImages: [
        "assets/paintings/daeboreum_crop.jpg",
        "assets/paintings/item_4999_1475484492-74-2.jpg",
        "assets/paintings/item_4999_1475484492-77-3.jpg"
      ],
      desc: "푸른 밤하늘에 커다란 보름달이 걸리고, 초록 언덕 위에 붉은 잎을 활짝 펼친 나무가 한 그루 서 있습니다. 풀밭의 굽은 길 끝에는 작은 집이 보이고, 나무 아래에서 흰 강아지가 뛰어놉니다.",
      note: "불필요한 묘사를 생략하고 달과 나무, 언덕의 면 분할에 집중하여 동화적 서정과 현대회화의 간결함을 함께 살렸습니다.",
      history: "2013년 제작 · artlife.kr 정식 감정 원화",
      features: ["황금빛 보름달", "붉은 잎의 나무", "초록 언덕", "흰 강아지"]
    },
    {
      id: "green_paradise_20",
      category: "paradise",
      featured: true,
      title: "초록빛 낙원 (대작 20호)",
      titleEn: "Green Paradise (20P)",
      year: "2015",
      size: "52.5 × 72.5 cm (20호P)",
      material: "캔버스에 아크릴",
      image: "assets/paintings/hero_green.jpg",
      dim: [643, 900],
      detailImages: ["assets/paintings/hero_green.jpg"],
      desc: "안개처럼 번진 연둣빛 하늘 아래 키 큰 나무 세 그루가 긴 그림자를 드리웁니다. 흰 길 위로 강아지와 빨간 옷의 아이, 자전거 탄 사람이 나란히 지나갑니다.",
      note: "20호 대형 화면에 맑은 연두와 깊은 초록을 겹겹이 올리고, 길 위의 작은 인물들로 시간의 여유와 평화를 그려냈습니다.",
      history: "2015년 대작 · artlife.kr 소장 문의 가능",
      features: ["키 큰 나무 세 그루", "긴 그림자", "빨간 옷의 아이", "자전거 탄 사람"]
    },
    {
      id: "haengbok_stroll",
      category: "haengbok",
      title: "행복으로의 초대 — 달빛 산책",
      titleEn: "Invitation to Happiness — Moonlight Walk",
      year: "2017",
      size: "35.5 × 45 cm (8호)",
      material: "캔버스에 혼합재료",
      image: "assets/paintings/item_9044_4b_600.jpg",
      dim: [600, 764],
      detailImages: [
        "assets/paintings/item_9044_4b_600.jpg",
        "assets/paintings/item_9044_41.jpg",
        "assets/paintings/item_9044_42.jpg",
        "assets/paintings/item_9044_43.jpg"
      ],
      desc: "군청색 밤하늘 아래 황금빛 보름달이 뜨고, 푸른 꽃송이가 흐드러진 커다란 나무가 가지를 뻗습니다. 노란 언덕 위 작은 인물과 흰 건물이 나무 그늘에 자리합니다.",
      note: "노란 언덕과 군청 하늘의 보색 대비가 화면에 온기를 불어넣으며, 액자 설치 시 공간의 중심이 되는 작품입니다.",
      history: "2017년 제작 · artlife.kr 정식 감정 원화",
      features: ["황금빛 달", "푸른 꽃송이 나무", "군청색 밤하늘", "노란 언덕"]
    },
    {
      id: "haengbok_moonlight",
      category: "haengbok",
      title: "행복으로의 초대 — 달밤의 온기",
      titleEn: "Invitation to Happiness — Moonlight Haven",
      year: "2017",
      size: "33 × 45 cm (8호P)",
      material: "캔버스에 혼합재료",
      image: "assets/paintings/item_9051_3b_600.jpg",
      dim: [600, 807],
      detailImages: [
        "assets/paintings/item_9051_3b_600.jpg",
        "assets/paintings/item_9051_31.jpg",
        "assets/paintings/item_9051_32.jpg",
        "assets/paintings/item_9051_33.jpg"
      ],
      desc: "도톰한 질감의 짙은 밤하늘에 노란 달이 떠 있습니다. 창문이 빼곡한 흰 건물 곁 풀언덕에서 분홍 옷의 아이가 흰 강아지, 키 큰 붉은 꽃과 함께 팔을 벌려 춤춥니다.",
      note: "두터운 아크릴과 혼합재료의 마티에르로 밤공기의 결을 살리고, 아이와 꽃의 붉은빛으로 생동감을 더했습니다.",
      history: "2017년 제작 · artlife.kr 정식 감정 원화",
      features: ["노란 달", "분홍 옷의 아이", "흰 강아지", "키 큰 붉은 꽃"]
    },
    {
      id: "seolguk_winter",
      category: "seolguk",
      title: "雪國으로의 초대 — 설국의 침묵",
      titleEn: "Invitation to Snow Country",
      year: "2017",
      size: "45.5 × 38 cm (8호F)",
      material: "캔버스에 혼합재료",
      image: "assets/paintings/item_9042_1b_600.jpg",
      dim: [600, 714],
      detailImages: [
        "assets/paintings/item_9042_1b_600.jpg",
        "assets/paintings/item_9042_11.jpg",
        "assets/paintings/item_9042_12.jpg",
        "assets/paintings/item_9042_13.jpg"
      ],
      desc: "군청색 밤하늘에 초승달이 걸리고, 굽이진 길이 난 순백의 설원이 화면 대부분을 채웁니다. 먼 마을 지붕에서 연기가 오르고, 눈 위에는 작은 인물들이 흩어져 있습니다.",
      note: "화면의 3분의 2를 차지하는 흰 설원의 여백 속에 작은 연기와 발걸음을 배치해 겨울밤의 고요함을 극대화했습니다.",
      history: "2017년 제작 · artlife.kr 정식 감정 원화",
      features: ["초승달", "굽이진 눈길", "마을의 연기", "순백의 설원"]
    },
    {
      id: "green_paradise_10",
      category: "paradise",
      title: "초록빛 낙원 — 풍요의 대지",
      titleEn: "Green Paradise — Land of Abundance",
      year: "2013",
      size: "45.5 × 53 cm (10호F)",
      material: "캔버스에 혼합재료",
      image: "assets/paintings/item_5000_1475484586-65-0.jpg",
      dim: [500, 595],
      detailImages: [
        "assets/paintings/item_5000_1475484586-65-0.jpg",
        "assets/paintings/item_5000_1475484586-60-2.jpg",
        "assets/paintings/item_5000_1475484586-80-3.jpg"
      ],
      desc: "군청색 바탕을 가르며 하늘빛 줄기가 길게 뻗고, 위에서는 초록 잎이 장막처럼 드리웁니다. 거친 풀빛 언덕 위에 연둣빛 건물과 작은 인물이 서 있습니다.",
      note: "수직으로 뻗은 나무 줄기와 수평의 언덕이 교차하는 기하학적 구도로 대지의 생명력을 표현했습니다.",
      history: "2013년 제작 · artlife.kr 정식 감정 원화",
      features: ["하늘빛 나무 줄기", "초록 잎의 장막", "연둣빛 건물", "거친 풀 질감"]
    },
    {
      id: "dongsim_winter_fairy",
      category: "dongsim",
      title: "동심으로의 초대 — 겨울동화",
      titleEn: "Invitation to Innocence — Winter Fairy Tale",
      year: "2012",
      size: "38 × 45.5 cm (8호P)",
      material: "캔버스에 혼합재료",
      image: "assets/paintings/item_4312_1451893520-22-0.jpg",
      dim: [405, 529],
      detailImages: ["assets/paintings/item_4312_1451893520-22-0.jpg"],
      desc: "별이 흩뿌려진 밤하늘에 하얀 달이 뜨고, 눈 덮인 언덕이 완만하게 펼쳐집니다. 멀리 붉은 지붕이 보이고, 눈길 위를 작은 사람들이 걸어갑니다.",
      note: "어린 시절 창밖으로 바라보던 겨울밤의 풍경을 맑은 색면과 점묘 같은 별빛으로 되살린 작품입니다.",
      history: "2012년 제작 · artlife.kr 소장 문의 가능",
      features: ["별 가득한 하늘", "하얀 달", "눈 덮인 언덕", "멀리 붉은 지붕"]
    },
    {
      id: "dongsim_chodae_master",
      category: "dongsim",
      title: "동심으로의 초대 (원화 10호)",
      titleEn: "Invitation to Innocence (10P)",
      year: "2015",
      size: "40.8 × 53 cm (10호P)",
      material: "캔버스에 혼합재료",
      image: "assets/paintings/dongsim_chodae_10hoP.jpg",
      dim: [450, 588],
      detailImages: ["assets/paintings/dongsim_chodae_10hoP.jpg"],
      desc: "하늘을 가득 채운 주황빛 달 아래, 눈 덮인 언덕에 잎 진 하얀 나무가 한 그루 서 있습니다. 빨간 옷의 아이와 흰 강아지가 그 곁에 있습니다.",
      note: "심만기 화백의 시그니처 모티프인 보름달·하얀 나무·빨간 외투의 아이·흰 강아지가 한 화면에 모인 원화입니다.",
      history: "2015년 제작 · artlife.kr 정식 소장 문의 가능",
      features: ["주황빛 보름달", "잎 진 하얀 나무", "빨간 옷의 아이", "흰 강아지"]
    },
    {
      id: "haengbok_poppy",
      category: "haengbok",
      title: "행복으로의 초대 — 양귀비 언덕",
      titleEn: "Invitation to Happiness — Poppy Hill",
      year: "2017",
      size: "35.5 × 45 cm (8호)",
      material: "캔버스에 혼합재료",
      image: "assets/paintings/item_9043_2b_700.jpg",
      dim: [700, 886],
      detailImages: [
        "assets/paintings/item_9043_2b_700.jpg",
        "assets/paintings/item_9043_21.jpg"
      ],
      desc: "짙은 하늘에 푸른 회색의 커다란 달이 떠 있고, 노란 언덕 위로 길이 굽이쳐 오릅니다. 길 위에는 작은 인물들이, 언덕 너머에는 붉은 지붕의 집이 보입니다.",
      note: "노란 언덕을 따라 시선이 자연스럽게 붉은 지붕의 집으로 이어지도록 곡선 리듬을 설계한 작품입니다.",
      history: "2017년 제작 · artlife.kr 정식 감정 원화",
      features: ["회청색 거대한 달", "노란 언덕", "굽이진 길", "붉은 지붕의 집"]
    }
  ],

  books: [
    {
      id: "book_joseon_1",
      category: "books",
      title: "아침의 나라 조선왕조 500년사 1 (건국편)",
      role: "심만기 엮음 · 그림",
      publisher: "햇빛출판사",
      year: "2013",
      cover: "assets/books/joseon500_1_cover.jpg",
      desc: "조선의 건국부터 역사의 격동기를 어린이와 청소년의 눈높이에 맞춰 직접 엮고, 수려한 역사 회화로 그려낸 대표 역작 도서입니다.",
      note: "단순한 삽화를 넘어 각 시대의 복식과 건축을 고증하고, 어린 독자가 장면만 보고도 서사를 따라갈 수 있도록 화면을 구성했습니다.",
      samples: [
        "assets/books/sample_ill_1.jpg",
        "assets/books/sample_ill_2.jpg"
      ]
    },
    {
      id: "book_joseon_2",
      category: "books",
      title: "아침의 나라 조선왕조 500년사 2 (야망의 씨앗편)",
      role: "심만기 엮음 · 그림",
      publisher: "햇빛출판사",
      year: "2013",
      cover: "assets/books/joseon500_2_cover.jpg",
      desc: "태종, 세종, 단종, 세조로 이어지는 조선 전기의 파란만장한 역사를 생생한 인물 묘사와 고증이 담긴 작화로 완성했습니다.",
      note: "역사적 인물의 표정과 긴장감을 동화적 색채 감각과 결합해, 한 권의 화집처럼 읽히는 역사서를 지향했습니다.",
      samples: [
        "assets/books/sample_ill_3.jpg",
        "assets/books/sample_ill_4.jpg"
      ]
    },
    {
      title: "한국전래동화 전집",
      volumes: "총 60권",
      role: "시리즈 전권 작화",
      publisher: "윤진출판사",
      desc: "수많은 한국 어린이들의 머리맡을 지켰던 전래동화의 정수. 따뜻한 한국적 정서와 동심의 원형을 화폭에 구현한 방대한 일러스트레이션 작업입니다."
    },
    {
      title: "세계명작동화 전집",
      volumes: "총 60권",
      role: "시리즈 전권 작화",
      publisher: "윤진출판사",
      desc: "안데르센, 그림 형제 등 세계의 명작들을 특유의 몽환적이고 따뜻한 색채로 재해석하여 어린이들에게 꿈을 심어주었습니다."
    },
    {
      title: "이솝이야기 전집",
      volumes: "총 60권",
      role: "시리즈 전권 작화",
      publisher: "범우사",
      desc: "지혜와 교훈이 담긴 고전을 생동감 넘치는 동물 묘사와 정겨운 선으로 풀어낸 기념비적 전집입니다."
    },
    {
      title: "과학이야기 & 지구의 역사",
      volumes: "총 84권",
      role: "정밀 과학 일러스트레이션",
      publisher: "삼성당",
      desc: "예술적 상상력과 과학적 정밀함을 결합하여 교육 출판계에 굵직한 족적을 남긴 대형 프로젝트입니다."
    },
    {
      title: "중학교 국사교과서 & 동아전과 정밀작화",
      volumes: "교과서·참고서",
      role: "교과서 작화 및 정밀화",
      publisher: "교육인적자원부 / 동아출판사",
      desc: "정확한 고증과 단단한 데생 실력을 바탕으로 대한민국 세대의 배움터에 공헌한 교과서 및 참고서 대표 작화입니다."
    }
  ],

  timeline: [
    { year: "1942", title: "출생", desc: "대한민국 출생" },
    { year: "1962", title: "잡지 「아리랑」 표지 작화작가", desc: "당대 대중잡지 『아리랑』 표지 작화로 화단 및 출판계 주목" },
    { year: "1963", title: "한국일보 작화작가", desc: "한국일보 미술부 작화 및 일러스트레이션 담당" },
    { year: "1965", title: "육군 홍보화 작가", desc: "군 복무 중 육군 공식 홍보화 및 기록화 작화" },
    { year: "1966", title: "신아일보 만평작가", desc: "신아일보 시사 만평 및 시각 예술 칼럼 연재" },
    { year: "1967~1973", title: "잡지 「여학생」 · 「학원」 · 「소년세계」 미술부", desc: "청소년·어린이 잡지의 황금기를 이끈 대표 작화가로 활약" },
    { year: "1980~1990s", title: "한국 출판 미술의 거장", desc: "한국전래동화 60권, 세계명작동화 60권, 이솝이야기 60권, 과학이야기 60권 등 총 300여 권의 대형 전집 작화 지휘" },
    { year: "1990s~2000s", title: "언론·학계 활동 및 후학 양성", desc: "독서신문 편집국장, 체신부 편집실장, KBS 해설위원, 공주대학교 서양화 교수 역임, 관동대학교 교수" },
    { year: "2008~2011", title: "KASF / SETEC 상임위원장 & 심사위원장", desc: "대한민국 대표 미술아트페어 KASF 상임위원장 연임, 신상미술대전 심사위원장, 단원미술대전 심사위원" },
    { year: "2009", title: "유엔(UN) 본부 특별 초대전", desc: "미국 뉴욕 유엔본부에서 한국의 동심과 평화를 알리는 특별 개인초대전 개최" },
    { year: "2010~2011", title: "SETEC & 수덕사 선(禪) 미술관 초대전", desc: "개인전 15회, 국내외 그룹전 200여 회 출품" },
    { year: "현재", title: "‘동심의 작가’ 원화 아카이브", desc: "독자적인 조감기법과 순수의 미학을 담은 원화들을 artlife.kr 등을 통해 영구 소장 및 전시 중" }
  ],

  themes: [
    {
      id: "dalbaragi",
      label: "달바라기",
      line: "하늘을 가득 채운 보름달, 그 아래서 달을 올려다보는 작은 아이",
      meta: "2015 · 캔버스에 혼합재료 · 8호P",
      image: "assets/paintings/hero_moon.jpg",
      alt: "화면 위쪽을 채운 주황빛 보름달과 눈 덮인 전나무 숲, 빨간 옷의 아이"
    },
    {
      id: "seolguk_hero",
      label: "눈 덮인 설국",
      line: "함박눈 내리는 언덕, 잎 진 나무 곁에 불빛이 켜진 작은 집",
      meta: "2016 · 캔버스에 혼합재료 · 10호F",
      image: "assets/paintings/hero_snow.jpg",
      alt: "함박눈 내리는 언덕을 걷는 사람과 멀리 보이는 집"
    },
    {
      id: "haengbok_stroll",
      label: "달빛 산책",
      line: "달빛 아래 꽃나무가 피어나고, 작은 사람이 쉬어 가는 노란 언덕",
      meta: "2017 · 캔버스에 혼합재료 · 8호",
      image: "assets/paintings/item_9044_4b_600.jpg",
      alt: "군청색 밤하늘의 황금빛 달과 푸른 꽃송이가 핀 커다란 나무"
    },
    {
      id: "green_paradise_20",
      label: "초록빛 낙원",
      line: "안개처럼 번진 초록빛 하늘 아래, 긴 그림자를 끌며 길을 지나는 사람들",
      meta: "2015 · 캔버스에 아크릴 · 20호P",
      image: "assets/paintings/hero_green.jpg",
      alt: "초록 들판 위 키 큰 나무와 자전거를 타는 사람"
    }
  ],

  contact: {
    site: "https://artlife.kr",
    email: "archive@artlife.kr",
    address: "경기도 안산시 상록구 예술광장1로 47 로얄프라자 지층 (아트라이프 상설 전시장)",
    tel: "031-460-6987",
    hotline: "010-8073-8831"
  }
};
