// BookWithBook.com - Chiang Mai Jigsaw Tour CMS Configuration
window.DEFAULT_CMS_CONFIG = {
  "brand": {
    "name": "BookWithBook.com",
    "subtitle": "CHIANG MAI PRIVATE JIGSAW TOUR",
    "lineOA": "@007ehjdu",
    "lineUrl": "https://line.me/R/ti/p/@007ehjdu",
    "whatsapp": "66974452966",
    "wechat": "bookcoolcool",
    "email": "support@bookwithbook.com",
    "wiseId": "@keeratik27",
    "wiseEnabled": true
  },
  "pricing": {
    "sedanBase": 2200,
    "suvBase": 2700,
    "vanBase": 3200,
    "anchorMarkupPercent": 20,
    "halfDayMultiplier": 0.65,
    "overtimePerHour": 350,
    "includedHoursFullDay": 10,
    "includedHoursHalfDay": 5,
    "crossZoneNear": 800,
    "crossZoneFar": 1000,
    "depositMode": "percent",
    "depositValue": 30
  },
  "promoCodes": [
    {
      "code": "DEC25",
      "discountPercent": 25,
      "applyTo": "vehicle_only",
      "active": true,
      "label": {
        "th": "โปรโมชันเดือนธันวาคม: ลดเฉพาะค่ารถเช่า 25%",
        "en": "December Special: 25% OFF Vehicle Rental Only",
        "zh": "12月冬季特惠：仅包车费用立减25%"
      }
    },
    {
      "code": "DEC2026",
      "discountPercent": 25,
      "applyTo": "vehicle_only",
      "active": true,
      "label": {
        "th": "โค้ดพิเศษส่งท้ายปี 2026: ลดเฉพาะค่ารถ 25%",
        "en": "Year-End 2026 Deal: 25% OFF Vehicle Rental Only",
        "zh": "2026年终特惠：包车费立减25%"
      }
    }
  ],
  "zoneAdjacency": {
    "Doi Suthep & Old City": [
      "Doi Suthep & Old City",
      "Nimman & City Lifestyle",
      "Mae Rim & Samoeng",
      "Hang Dong & South"
    ],
    "Nimman & City Lifestyle": [
      "Nimman & City Lifestyle",
      "Doi Suthep & Old City",
      "Mae Rim & Samoeng",
      "Hang Dong & South",
      "Mae On & San Kamphaeng"
    ],
    "Mae Rim & Samoeng": [
      "Mae Rim & Samoeng",
      "Doi Suthep & Old City",
      "Nimman & City Lifestyle",
      "Mae Taeng & Chiang Dao"
    ],
    "Mae Taeng & Chiang Dao": [
      "Mae Taeng & Chiang Dao",
      "Mae Rim & Samoeng"
    ],
    "Mae On & San Kamphaeng": [
      "Mae On & San Kamphaeng",
      "Nimman & City Lifestyle"
    ],
    "Hang Dong & South": [
      "Hang Dong & South",
      "Doi Suthep & Old City",
      "Nimman & City Lifestyle",
      "Doi Inthanon & Chom Thong"
    ],
    "Doi Inthanon & Chom Thong": [
      "Doi Inthanon & Chom Thong",
      "Hang Dong & South"
    ],
    "Chiang Rai Day Trip": [
      "Chiang Rai Day Trip"
    ]
  },
  "drivers": {},
  "attractions": [
    {
      "id": "doi-suthep",
      "zone": "Doi Suthep & Old City",
      "zoneTh": "ดอยสุเทพ & ตัวเมือง",
      "name": {
        "th": "วัดพระธาตุดอยสุเทพ",
        "en": "Wat Phra That Doi Suthep",
        "zh": "素贴山双龙寺"
      },
      "duration": 90,
      "driveMins": 35,
      "feeThai": 0,
      "feeForeign": 30,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? บันไดนาค 306 ขั้นสร้างขึ้นตั้งแต่ปี พ.ศ. 2100 และจุดชมวิวด้านหลังมองเห็นตัวเมืองเชียงใหม่ได้แบบพาโนรามา",
        "en": "Did you know? The 306-step Naga staircase dates back to 1557, and the rear terrace overlooks all of Chiang Mai.",
        "zh": "你知道吗？306级纳迦阶梯建于1557年，寺后观景台可俯瞰整个清迈市区。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Phra_That_Doi_Suthep_01.jpg/960px-Phra_That_Doi_Suthep_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Wat_Phra_That_Doi_Suthep_Chaing_Mai.jpg/960px-Wat_Phra_That_Doi_Suthep_Chaing_Mai.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Wat_Phra_That_Doi_Suthep_in_Chiang_Mai_01.jpg/960px-Wat_Phra_That_Doi_Suthep_in_Chiang_Mai_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Wat_Phra_That_Doi_Suthep_in_Chiang_Mai_03.jpg/960px-Wat_Phra_That_Doi_Suthep_in_Chiang_Mai_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/20171106_Wat_Phra_That_Doi_Suthep_0103_DxO.jpg/960px-20171106_Wat_Phra_That_Doi_Suthep_0103_DxO.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "wat-pha-lat",
      "zone": "Doi Suthep & Old City",
      "zoneTh": "ดอยสุเทพ & ตัวเมือง",
      "name": {
        "th": "วัดผาลาด (วัดลับกลางป่า)",
        "en": "Wat Pha Lat (Hidden Jungle Temple)",
        "zh": "帕拉寺（森林秘境古寺）"
      },
      "duration": 60,
      "driveMins": 25,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? เดิมเป็นจุดพักครึ่งทางของพระสงฆ์สมัยเดินเท้าขึ้นดอยสุเทพ มีน้ำตกและงานแกะสลักหินโบราณปกคลุมด้วยมอส",
        "en": "Did you know? Once a halfway resting monastery for monks hiking up Doi Suthep, surrounded by forest streams and moss carvings.",
        "zh": "你知道吗？曾是僧侣徒步上素贴山的半山歇脚处，溪流与青苔古佛相映成趣。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Chiang_Mai_-_Wat_Pha_Lat_-_0001.jpg/960px-Chiang_Mai_-_Wat_Pha_Lat_-_0001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Wat_Pha_Lat_Buddha.jpg/960px-Wat_Pha_Lat_Buddha.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Wat_Pha_Lat_1.jpg/960px-Wat_Pha_Lat_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Wat_Pha_Lat_3.jpg/960px-Wat_Pha_Lat_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Wat_Pha_Lat_2.jpg/960px-Wat_Pha_Lat_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "bhuping-palace",
      "zone": "Doi Suthep & Old City",
      "zoneTh": "ดอยสุเทพ & ตัวเมือง",
      "name": {
        "th": "พระตำหนักภูพิงคราชนิเวศน์",
        "en": "Bhubing Palace & Royal Rose Gardens",
        "zh": "蒲屏皇宫与皇家玫瑰园"
      },
      "duration": 75,
      "driveMins": 45,
      "feeThai": 20,
      "feeForeign": 50,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? พระตำหนักฤดูหนาวกลางหุบเขาดอยบวกห้า รวบรวมกุหลาบสายพันธุ์หายากจากทั่วโลกที่บานสะพรั่งตลอดปี",
        "en": "Did you know? Built in 1961 on Doi Buak Ha, its cool mountain gardens showcase rare rose varieties blooming year-round.",
        "zh": "你知道吗？建于1961年的皇家避暑行宫，高山花园内珍稀玫瑰四季盛开。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Bhubing_Palace_%287981858020%29.jpg/960px-Bhubing_Palace_%287981858020%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Bhubing_Palace_garden_view_from_the_rose_garden_P1040291.jpg/960px-Bhubing_Palace_garden_view_from_the_rose_garden_P1040291.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Bhubing_Palace_garden_P1040279.jpg/960px-Bhubing_Palace_garden_P1040279.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bhubing_Palace_garden_P1040296a.jpg/960px-Bhubing_Palace_garden_P1040296a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Bhubing_Palace_garden_the_big_pond_P1040302.jpg/960px-Bhubing_Palace_garden_the_big_pond_P1040302.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "doi-pui-hmong",
      "zone": "Doi Suthep & Old City",
      "zoneTh": "ดอยสุเทพ & ตัวเมือง",
      "name": {
        "th": "หมู่บ้านม้งดอยปุย & สวนดอกไม้",
        "en": "Doi Pui Hmong Hill-Tribe Village",
        "zh": "培山苗族村与高山花园"
      },
      "duration": 60,
      "driveMins": 52,
      "feeThai": 10,
      "feeForeign": 10,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ชุมชนชาวไทยภูเขาเผ่าม้งบนดอยปุย มีพิพิธภัณฑ์วิถีชีวิตชาวเขา ชุดชนเผ่าให้เช่าถ่ายรูป และสวนดอกไม้เมืองหนาว",
        "en": "Did you know? A traditional Hmong mountain community featuring a tribal museum, colorful costumes, and hillside flower terraces.",
        "zh": "你知道吗？传统苗族高山村落，可参观民俗博物馆、体验民族服饰并漫步花海。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/12_year_old_restoration_plot_Doi_Suthep-Pui_National_Park_N._Thailand.jpg/960px-12_year_old_restoration_plot_Doi_Suthep-Pui_National_Park_N._Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Doi_Pui_foothills%2C_Chiang_Mai._-_panoramio.jpg/960px-Doi_Pui_foothills%2C_Chiang_Mai._-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Doi_Suthep-Pui_National_Park.jpg/960px-Doi_Suthep-Pui_National_Park.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/20171106_Doi_Pui_Village_0140_DxO.jpg/960px-20171106_Doi_Pui_Village_0140_DxO.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/D85_0168_Doi_Suthep_Pui_National_Park.jpg/960px-D85_0168_Doi_Suthep_Pui_National_Park.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "wat-umong",
      "zone": "Doi Suthep & Old City",
      "zoneTh": "ดอยสุเทพ & ตัวเมือง",
      "name": {
        "th": "วัดอุโมงค์ (สวนพุทธธรรม)",
        "en": "Wat Umong (Forest Tunnel Temple)",
        "zh": "悟孟寺（森林隧道古寺）"
      },
      "duration": 60,
      "driveMins": 20,
      "feeThai": 0,
      "feeForeign": 20,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? อุโมงค์อิฐโบราณอายุกว่า 700 ปี สร้างขึ้นสมัยพญามังราย ภายในเย็นสบายและเงียบสงบเหมาะแก่การเดินชมศิลปะล้านนา",
        "en": "Did you know? Built over 700 years ago under King Mangrai, its brick meditation tunnels remain cool and serene.",
        "zh": "你知道吗？拥有700多年历史的砖砌禅修隧道终年清凉宁静。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Wat_Umong_Suan_Phutthatham_1.jpg/960px-Wat_Umong_Suan_Phutthatham_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Talking_tree_at_Wat_Umong_Suan_Phutthatham.jpg/960px-Talking_tree_at_Wat_Umong_Suan_Phutthatham.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Wat_Umong_Suan_Phutthatham_garden.jpg/960px-Wat_Umong_Suan_Phutthatham_garden.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Statues_at_Wat_Umong_Suan_Phutthatham.jpg/960px-Statues_at_Wat_Umong_Suan_Phutthatham.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Garden_of_Wat_Umong_Suan_Phutthatham.jpg/960px-Garden_of_Wat_Umong_Suan_Phutthatham.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "wat-chedi-luang",
      "zone": "Doi Suthep & Old City",
      "zoneTh": "ดอยสุเทพ & ตัวเมือง",
      "name": {
        "th": "วัดเจดีย์หลวงวรวิหาร",
        "en": "Wat Chedi Luang",
        "zh": "契迪龙寺（大佛塔寺）"
      },
      "duration": 50,
      "driveMins": 10,
      "feeThai": 0,
      "feeForeign": 50,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? เคยเป็นที่ประดิษฐานพระแก้วมรกตยาวนานถึง 80 ปี และเป็นมหาเจดีย์ที่ใหญ่ที่สุดในใจกลางคูเมืองเชียงใหม่",
        "en": "Did you know? This massive 14th-century Lanna stupa once housed the sacred Emerald Buddha for 80 years.",
        "zh": "你知道吗？这座14世纪的兰纳大佛塔曾供奉玉佛长达80年。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Wat_Chedi_Luang_Assembly_Hall%2C_Chiang_Mai%2C_Thailand_-_Diliff.jpg/960px-Wat_Chedi_Luang_Assembly_Hall%2C_Chiang_Mai%2C_Thailand_-_Diliff.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/20171105_Wat_Chedi_Luang_Chiang_Mai_9897_DxO.jpg/960px-20171105_Wat_Chedi_Luang_Chiang_Mai_9897_DxO.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/20171105_Wat_Chedi_Luang_Chiang_Mai_9911_DxO.jpg/960px-20171105_Wat_Chedi_Luang_Chiang_Mai_9911_DxO.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/20171105_Wat_Chedi_Luang_Chiang_Mai_9910_DxO.jpg/960px-20171105_Wat_Chedi_Luang_Chiang_Mai_9910_DxO.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Wat_Chedi_Luang%2C_Buddhist_monks%2C_Chiang_Mai%2C_Thailand.jpg/960px-Wat_Chedi_Luang%2C_Buddhist_monks%2C_Chiang_Mai%2C_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "wat-phra-singh",
      "zone": "Doi Suthep & Old City",
      "zoneTh": "ดอยสุเทพ & ตัวเมือง",
      "name": {
        "th": "วัดพระสิงห์วรมหาวิหาร",
        "en": "Wat Phra Singh Woramahawihan",
        "zh": "帕辛寺（清迈古城核心名刹）"
      },
      "duration": 45,
      "driveMins": 12,
      "feeThai": 0,
      "feeForeign": 50,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ประดิษฐานพระพุทธสิหิงค์ พระพุทธรูปคู่บ้านคู่เมืองเชียงใหม่ และวิหารลายคำอันวิจิตรงดงาม",
        "en": "Did you know? Home to the revered Phra Buddha Sihing image and classic Lanna gilded woodcarving architecture.",
        "zh": "你知道吗？供奉着清迈镇城之宝帕辛佛像，兰纳木雕建筑极为精湛。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Chiang_Mai_-_Wat_Phra_Singh_-_0001.jpg/960px-Chiang_Mai_-_Wat_Phra_Singh_-_0001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Chiang_Mai_-_Wat_Phra_Singh_-_0006.jpg/960px-Chiang_Mai_-_Wat_Phra_Singh_-_0006.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Chiang_Mai_-_Wat_Phra_Singh_-_0019.jpg/960px-Chiang_Mai_-_Wat_Phra_Singh_-_0019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Chiang_Mai_-_Wat_Phra_Singh_-_0004.jpg/960px-Chiang_Mai_-_Wat_Phra_Singh_-_0004.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "wat-chiang-man",
      "zone": "Doi Suthep & Old City",
      "zoneTh": "ดอยสุเทพ & ตัวเมือง",
      "name": {
        "th": "วัดเชียงมั่น (วัดเก่าแก่ที่สุดในเชียงใหม่)",
        "en": "Wat Chiang Man (Oldest Temple in Chiang Mai)",
        "zh": "清曼寺（清迈最古老寺庙）"
      },
      "duration": 45,
      "driveMins": 12,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? สร้างขึ้นพร้อมกับการสถาปนาเมืองเชียงใหม่ในปี พ.ศ. 1839 โดดเด่นด้วยเจดีย์ช้างล้อมโบราณ",
        "en": "Did you know? Founded in 1296 when King Mangrai established Chiang Mai, famous for its elephant-buttressed chedi.",
        "zh": "你知道吗？建于1296年清迈建城之初，以古象环绕佛塔闻名。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Chiang_Mai_-_Wat_Chiang_Man_-_0002.jpg/960px-Chiang_Mai_-_Wat_Chiang_Man_-_0002.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Chiang_Mai_-_Wat_Chiang_Man_-_0001.jpg/960px-Chiang_Mai_-_Wat_Chiang_Man_-_0001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Chiang_Mai_-_Wat_Chiang_Man_-_0007.jpg/960px-Chiang_Mai_-_Wat_Chiang_Man_-_0007.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Chiang_Mai_-_Wat_Chiang_Man_-_0006.jpg/960px-Chiang_Mai_-_Wat_Chiang_Man_-_0006.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Chiang_Mai_-_Wat_Chiang_Man_-_0005.jpg/960px-Chiang_Mai_-_Wat_Chiang_Man_-_0005.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "wat-suan-dok",
      "zone": "Doi Suthep & Old City",
      "zoneTh": "ดอยสุเทพ & ตัวเมือง",
      "name": {
        "th": "วัดสวนดอก พระอารามหลวง",
        "en": "Wat Suan Dok (Royal White Stupas)",
        "zh": "松德寺（白色兰纳塔林）"
      },
      "duration": 45,
      "driveMins": 15,
      "feeThai": 0,
      "feeForeign": 20,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? กลุ่มกู่เจดีย์สีขาวเรียงรายบรรจุพระอัฐิเจ้านายฝ่ายเหนือ ตัดกับฉากหลังดอยสุเทพสวยงามมากช่วงเย็น",
        "en": "Did you know? Clusters of gleaming white royal Lanna mausoleums set against Doi Suthep create dramatic sunset silhouettes.",
        "zh": "你知道吗？成排洁白的兰纳王室佛塔背靠素贴山，黄昏时分尤为壮美。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Wat_Suan_Dok_chedi_1.jpg/960px-Wat_Suan_Dok_chedi_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Wat_Suan_Dok_1.jpg/960px-Wat_Suan_Dok_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Wat_Suan_Dok_3.jpg/960px-Wat_Suan_Dok_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Wat_Suan_Dok_2.jpg/960px-Wat_Suan_Dok_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Wat_Suan_Dok_4.jpg/960px-Wat_Suan_Dok_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "mon-jam",
      "zone": "Mae Rim & Samoeng",
      "zoneTh": "แม่ริม & สะเมิง",
      "name": {
        "th": "ม่อนแจ่ม (จุดชมวิวทะเลหมอก & ไร่สตรอว์เบอร์รี)",
        "en": "Mon Jam Viewpoint & Highland Farms",
        "zh": "蒙占山观景台与高山果园"
      },
      "duration": 75,
      "driveMins": 60,
      "feeThai": 40,
      "feeForeign": 40,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? สูงจากระดับน้ำทะเล 1,350 เมตร อากาศเย็นสบายตลอดปี มองเห็นทิวเขาสลับซับซ้อนของแม่ริมได้ 360 องศา",
        "en": "Did you know? Sitting at 1,350m elevation, Mon Jam offers cool mountain breezes year-round and 360-degree ridge views.",
        "zh": "你知道吗？海拔1350米的蒙占山全年凉爽，可360度俯瞰层峦叠嶂。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/%E0%B8%94%E0%B8%AD%E0%B8%A2%E0%B8%A1%E0%B9%88%E0%B8%AD%E0%B8%99%E0%B9%81%E0%B8%88%E0%B9%88%E0%B8%A1_%E0%B8%95%E0%B8%B3%E0%B8%9A%E0%B8%A5_%E0%B9%81%E0%B8%A1%E0%B9%88%E0%B9%81%E0%B8%A3%E0%B8%A1_%E0%B8%88%E0%B8%B1%E0%B8%87%E0%B8%AB%E0%B8%A7%E0%B8%B1%E0%B8%94_%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88_%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%97%E0%B8%A8%E0%B9%84%E0%B8%97%E0%B8%A2_-_panoramio.jpg/960px-%E0%B8%94%E0%B8%AD%E0%B8%A2%E0%B8%A1%E0%B9%88%E0%B8%AD%E0%B8%99%E0%B9%81%E0%B8%88%E0%B9%88%E0%B8%A1_%E0%B8%95%E0%B8%B3%E0%B8%9A%E0%B8%A5_%E0%B9%81%E0%B8%A1%E0%B9%88%E0%B9%81%E0%B8%A3%E0%B8%A1_%E0%B8%88%E0%B8%B1%E0%B8%87%E0%B8%AB%E0%B8%A7%E0%B8%B1%E0%B8%94_%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88_%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%97%E0%B8%A8%E0%B9%84%E0%B8%97%E0%B8%A2_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Mon_Cham_%28I%29.jpg/960px-Mon_Cham_%28I%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Mon_Cham_%28II%29.jpg/960px-Mon_Cham_%28II%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "mon-jam-sheep-farm",
      "zone": "Mae Rim & Samoeng",
      "zoneTh": "แม่ริม & สะเมิง",
      "name": {
        "th": "ฟาร์มแกะ ม่อนแจ่ม (บ้านแกะแม่ขิ & อัลปาก้า)",
        "en": "Mon Jam Sheep & Alpaca Farm (Maekee Sheep House)",
        "zh": "蒙占山绵羊与羊驼牧场"
      },
      "duration": 60,
      "driveMins": 55,
      "feeThai": 100,
      "feeForeign": 100,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ฟาร์มแกะขนฟูและอัลปาก้าสุดน่ารักท่ามกลางหุบเขาม่อนแจ่ม ค่าเข้า 100 บาทสามารถนำไปแลกเครื่องดื่มหรือส่วนลดอาหารน้องแกะได้",
        "en": "Did you know? Surrounded by misty hills near Mon Jam, this scenic farm lets you feed fluffy sheep & alpacas (฿100 entry includes drink/treat voucher).",
        "zh": "你知道吗？坐落于蒙占山谷中的可爱牧场，可近距离投喂绵羊和羊驼（100泰铢门票含饮品/饲料抵用券）。"
      },
      "photos": [
        "https://upload.wikimedia.org/wikipedia/commons/0/0b/Sheep_grazing_in_spring_meadow_-_geograph.org.uk_-_258747.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "https://upload.wikimedia.org/wikipedia/commons/4/4b/Sheep_grazing_on_Colonsay_coastal_meadow_-_geograph.org.uk_-_1416454.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Chachani%2C_Peru_ESA413331.png/960px-Chachani%2C_Peru_ESA413331.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Dia_Nacional_de_la_Alpaca_09.jpg/960px-Dia_Nacional_de_la_Alpaca_09.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "mon-jam-flower-castle",
      "zone": "Mae Rim & Samoeng",
      "zoneTh": "แม่ริม & สะเมิง",
      "name": {
        "th": "ปราสาทดอกไม้ ม่อนแจ่ม (The First Miracle)",
        "en": "Flower Castle Mon Jam (The First Miracle)",
        "zh": "蒙占山鲜花城堡"
      },
      "duration": 60,
      "driveMins": 58,
      "feeThai": 120,
      "feeForeign": 200,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? แลนด์มาร์กปราสาทสไตล์ยุโรปกลางทุ่งดอกไม้เมืองหนาวบนม่อนแจ่ม มุมถ่ายรูปเจ้าหญิงสุดอลังการ พร้อมส่วนลดเครื่องดื่มในบัตรเข้าชม",
        "en": "Did you know? A fairytale European-style castle surrounded by vibrant highland flower terraces on Mon Jam, complete with panoramic photo decks.",
        "zh": "你知道吗？蒙占山高山花海中的童话欧式城堡，拥有绝美公主风拍照机位，门票含饮品优惠券。"
      },
      "photos": [
        "https://upload.wikimedia.org/wikipedia/commons/a/a6/Acceso_al_pabellon-jardin_de_Espa%C3%B1a_en_Royal_Flora_Ratchaphruek.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/%E7%94%9C%E8%8F%8A_Stevia_rebaudiana_-%E6%B3%B0%E5%9C%8B%E6%B8%85%E9%82%81%E8%8A%B1%E5%B1%95_Royal_Flora_Ratchaphruek%2C_Thailand-_%289240149538%29.jpg/960px-%E7%94%9C%E8%8F%8A_Stevia_rebaudiana_-%E6%B3%B0%E5%9C%8B%E6%B8%85%E9%82%81%E8%8A%B1%E5%B1%95_Royal_Flora_Ratchaphruek%2C_Thailand-_%289240149538%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/%E9%95%B7%E7%AF%80%E7%8F%A0_Parameria_barbata_-%E6%B3%B0%E5%9C%8B%E6%B8%85%E9%82%81%E8%8A%B1%E5%B1%95_Royal_Flora_Ratchaphruek%2C_Thailand-_%289237497841%29.jpg/960px-%E9%95%B7%E7%AF%80%E7%8F%A0_Parameria_barbata_-%E6%B3%B0%E5%9C%8B%E6%B8%85%E9%82%81%E8%8A%B1%E5%B1%95_Royal_Flora_Ratchaphruek%2C_Thailand-_%289237497841%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/%E8%B6%8A%E5%8D%97%E9%A6%99%E8%8F%9C_Polygonum_odoratum_-%E6%B3%B0%E5%9C%8B%E6%B8%85%E9%82%81%E8%8A%B1%E5%B1%95_Royal_Flora_Ratchaphruek%2C_Thailand-_%289240252668%29.jpg/960px-%E8%B6%8A%E5%8D%97%E9%A6%99%E8%8F%9C_Polygonum_odoratum_-%E6%B3%B0%E5%9C%8B%E6%B8%85%E9%82%81%E8%8A%B1%E5%B1%95_Royal_Flora_Ratchaphruek%2C_Thailand-_%289240252668%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "botanic-garden",
      "zone": "Mae Rim & Samoeng",
      "zoneTh": "แม่ริม & สะเมิง",
      "name": {
        "th": "สวนพฤกษศาสตร์สมเด็จพระนางเจ้าสิริกิติ์ (Canopy Walk)",
        "en": "Queen Sirikit Botanic Garden & Canopy Walk",
        "zh": "诗丽吉王后植物园与天空步道"
      },
      "duration": 90,
      "driveMins": 48,
      "feeThai": 40,
      "feeForeign": 150,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ทางเดินเหนือเรือนยอดไม้ (Canopy Walkway) ยาวกว่า 400 เมตร สูงจากพื้นดิน 20 เมตร พร้อมพื้นกระจกใสชมวิวป่า",
        "en": "Did you know? Its 400-meter Canopy Walkway stands 20m above the forest floor with glass-bottom viewing decks.",
        "zh": "你知道吗？全长400米、离地20米的树冠天空步道设有玻璃观景台。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/The_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2490.jpg/960px-The_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2490.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/The_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2491.jpg/960px-The_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2491.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/The_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2515.jpg/960px-The_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2515.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/The_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2534.jpg/960px-The_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2534.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/The_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2617.jpg/960px-The_Queen_Sirikit_Botanic_Garden_-_Chiang_Mai_2013_2617.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "mae-sa-waterfall",
      "zone": "Mae Rim & Samoeng",
      "zoneTh": "แม่ริม & สะเมิง",
      "name": {
        "th": "น้ำตกแม่สา (น้ำตก 10 ชั้นกลางป่าใหญ่)",
        "en": "Mae Sa 10-Tier Forest Waterfall",
        "zh": "湄沙十级森林瀑布"
      },
      "duration": 75,
      "driveMins": 40,
      "feeThai": 20,
      "feeForeign": 100,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? น้ำตกชื่อดังของแม่ริมที่มีสายน้ำไหลลดหลั่นถึง 10 ชั้นท่ามกลางป่าดิบชื้นร่มรื่นตลอดทั้งปี",
        "en": "Did you know? One of Chiang Mai's best-known waterfalls, cascading down 10 shaded forest tiers year-round.",
        "zh": "你知道吗？清迈著名瀑布，十级飞瀑隐匿于郁郁葱葱的热带雨林中。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Doisuthepnationalpark0408b.jpg/960px-Doisuthepnationalpark0408b.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Mae_sa1.jpg/960px-Mae_sa1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Mae_sa2.jpg/960px-Mae_sa2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Mae_sa3.jpg/960px-Mae_sa3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/MAE_SA_WATERFALL.jpg/960px-MAE_SA_WATERFALL.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "pong-yang-jungle",
      "zone": "Mae Rim & Samoeng",
      "zoneTh": "แม่ริม & สะเมิง",
      "name": {
        "th": "โป่งแยง จังเกิ้ล โคสเตอร์ & ซิปไลน์",
        "en": "Pong Yang Jungle Coaster & Zipline",
        "zh": "蓬央丛林过山车与高空滑索"
      },
      "duration": 90,
      "driveMins": 52,
      "feeThai": 240,
      "feeForeign": 240,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? รถรางจังเกิ้ลโคสเตอร์ความเร็วสูงลัดเลาะไปตามไหล่เขาแม่ริม สนุกได้ทั้งครอบครัวและสายแอดเวนเจอร์",
        "en": "Did you know? Ride Thailand's thrilling alpine-style jungle coaster winding through Mae Rim's treetops.",
        "zh": "你知道吗？穿梭于湄林山林树冠间的刺激丛林过山车，老少皆宜。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Pong_Yaeng%2C_Mae_Rim_District%2C_Chiang_Mai%2C_Thailand_-_panoramio.jpg/960px-Pong_Yaeng%2C_Mae_Rim_District%2C_Chiang_Mai%2C_Thailand_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/%E0%B8%A0%E0%B8%B9%E0%B8%AB%E0%B8%A1%E0%B8%AD%E0%B8%81%E0%B8%94%E0%B8%B2%E0%B8%A7%E0%B8%A3%E0%B8%B5%E0%B8%AA%E0%B8%AD%E0%B8%A3%E0%B9%8C%E0%B8%97._Phu_Mork_Dao_Resort_-_panoramio.jpg/960px-%E0%B8%A0%E0%B8%B9%E0%B8%AB%E0%B8%A1%E0%B8%AD%E0%B8%81%E0%B8%94%E0%B8%B2%E0%B8%A7%E0%B8%A3%E0%B8%B5%E0%B8%AA%E0%B8%AD%E0%B8%A3%E0%B9%8C%E0%B8%97._Phu_Mork_Dao_Resort_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Street_in_Ban_Pong_Yaeng_Nai_%281%29.jpg/960px-Street_in_Ban_Pong_Yaeng_Nai_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "i-love-flower-farm",
      "zone": "Mae Rim & Samoeng",
      "zoneTh": "แม่ริม & สะเมิง",
      "name": {
        "th": "สวนดอกไม้ ไอเลิฟฟลาวเวอร์ฟาร์ม (I Love Flower Farm)",
        "en": "I Love Flower Farm Mae Rim",
        "zh": "我爱花农场（湄林花海）"
      },
      "duration": 60,
      "driveMins": 32,
      "feeThai": 120,
      "feeForeign": 120,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? สวนดอกไม้ชื่อดังของชุมชนเหมืองแก้ว แม่ริม ปลูกดอกมากาเร็ต คัตเตอร์ และซีโลเซียสลับสีสวยงามเหมือนพรมดอกไม้",
        "en": "Did you know? A beloved community-run flower estate in Mae Rim featuring colorful Margaret and Celosia carpets.",
        "zh": "你知道吗？湄林著名的社区花田，玛格丽特与鸡冠花交织成绚丽花毯。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Chiang_Mai_Orchids_P1110341.JPG/960px-Chiang_Mai_Orchids_P1110341.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Chiang_Mai_Orchids_P1110348.JPG/960px-Chiang_Mai_Orchids_P1110348.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Chiang_Mai_Orchids_P1110352.JPG/960px-Chiang_Mai_Orchids_P1110352.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Chiang_Mai_Orchids_P1110354.JPG/960px-Chiang_Mai_Orchids_P1110354.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Chiang_Mai_Orchids_P1110379.JPG/960px-Chiang_Mai_Orchids_P1110379.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "fleur-cafe-eatery",
      "zone": "Mae Rim & Samoeng",
      "zoneTh": "แม่ริม & สะเมิง",
      "name": {
        "th": "เฟลอร์ คาเฟ่ แอนด์ อีทเทอรี (Fleur Cafe & Eatery)",
        "en": "Fleur Cafe & Eatery Rose Garden",
        "zh": "Fleur玫瑰花园森系餐厅"
      },
      "duration": 75,
      "driveMins": 36,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? คาเฟ่สไตล์สวนอังกฤษท่ามกลางดงกุหลาบ น้ำตกจำลอง และลำธารในแม่ริม เหมาะสำหรับพักทานอาหารกลางวันและถ่ายรูป",
        "en": "Did you know? An English-style garden cafe surrounded by blooming roses, waterfalls, and streams in Mae Rim.",
        "zh": "你知道吗？湄林英伦玫瑰花园餐厅，小桥流水与繁花相映，非常适合午餐小憩。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Kafae_boran_Chiang_Mai.jpg/960px-Kafae_boran_Chiang_Mai.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/2014_1130_Chiang_Mai_Doqaholic_Cafe.jpg/960px-2014_1130_Chiang_Mai_Doqaholic_Cafe.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Akha_Ama_Coffee_Shop.jpg/960px-Akha_Ama_Coffee_Shop.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Tree_house_cafe_-_panoramio.jpg/960px-Tree_house_cafe_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "bai-orchid-butterfly",
      "zone": "Mae Rim & Samoeng",
      "zoneTh": "แม่ริม & สะเมิง",
      "name": {
        "th": "ฟาร์มกล้วยไม้และผีเสื้อ แม่ริม",
        "en": "Bai Orchid & Butterfly Farm",
        "zh": "湄林兰花与蝴蝶园"
      },
      "duration": 50,
      "driveMins": 35,
      "feeThai": 60,
      "feeForeign": 100,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? รวบรวมกล้วยไม้สายพันธุ์ไทยหายากและโดมผีเสื้อหลากสีสันที่บินอิสระท่ามกลางสวนเฟิร์น",
        "en": "Did you know? Features rare native Thai orchids alongside a netted butterfly conservatory filled with tropical species.",
        "zh": "你知道吗？汇集珍稀泰国兰花与热带蝴蝶生态温室，适合亲子游览。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Chiang_Mai_Orchids_P1110337.JPG/960px-Chiang_Mai_Orchids_P1110337.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Chiang_Mai_Orchids_P1110340.JPG/960px-Chiang_Mai_Orchids_P1110340.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Chiang_Mai_Orchids_P1110344.JPG/960px-Chiang_Mai_Orchids_P1110344.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Chiang_Mai_Orchids_P1110348.JPG/960px-Chiang_Mai_Orchids_P1110348.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Chiang_Mai_Orchids_P1110352.JPG/960px-Chiang_Mai_Orchids_P1110352.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "dara-pirom-palace",
      "zone": "Mae Rim & Samoeng",
      "zoneTh": "แม่ริม & สะเมิง",
      "name": {
        "th": "พิพิธภัณฑ์พระตำหนักดาราภิรมย์",
        "en": "Dara Pirom Palace Museum",
        "zh": "达拉披隆宫博物馆"
      },
      "duration": 60,
      "driveMins": 30,
      "feeThai": 20,
      "feeForeign": 20,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? พระตำหนักของพระราชชายา เจ้าดารารัศมี จัดแสดงเรื่องราวประวัติศาสตร์และศิลปวัฒนธรรมล้านนาอันทรงคุณค่า",
        "en": "Did you know? Former residence of Princess Dara Rasmi, preserving Lanna royal heritage, textiles, and history.",
        "zh": "你知道吗？拉玛五世王妃达拉拉丝米的故居，珍藏丰富的兰纳王室文物与历史。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Dara_Pirom_Palace_%28I%29.jpg/960px-Dara_Pirom_Palace_%28I%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Dara_Pirom_Palace_%28II%29.jpg/960px-Dara_Pirom_Palace_%28II%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Darapirom_Museum.png/960px-Darapirom_Museum.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "buatong-waterfall",
      "zone": "Mae Taeng & Chiang Dao",
      "zoneTh": "แม่แตง & เชียงดาว",
      "name": {
        "th": "น้ำตกบัวตอง (น้ำตกเจ็ดสีไม่ลื่น)",
        "en": "Buatong Sticky Waterfall",
        "zh": "粘粘瀑布（七彩瀑布）"
      },
      "duration": 90,
      "driveMins": 68,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? หินปูนแคลเซียมคาร์บอเนตทำให้น้ำตกไม่ลื่นเลย สามารถเดินไต่ขึ้นกลางสายน้ำตกด้วยเท้าเปล่าได้เหมือนสไปเดอร์แมน!",
        "en": "Did you know? Mineral-rich limestone deposits create natural grip so you can walk straight up the waterfall barefoot!",
        "zh": "你知道吗？富含矿物质的石灰岩使岩壁毫不打滑，可以赤脚逆流攀爬瀑布！"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%9A%E0%B8%B1%E0%B8%A7%E0%B8%95%E0%B8%AD%E0%B8%87_Buatong_Waterfall_Thailand_-_panoramio.jpg/960px-%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%9A%E0%B8%B1%E0%B8%A7%E0%B8%95%E0%B8%AD%E0%B8%87_Buatong_Waterfall_Thailand_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%9A%E0%B8%B1%E0%B8%A7%E0%B8%95%E0%B8%AD%E0%B8%87_Buatong_Waterfall_Thailand_-_panoramio_%281%29.jpg/960px-%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%9A%E0%B8%B1%E0%B8%A7%E0%B8%95%E0%B8%AD%E0%B8%87_Buatong_Waterfall_Thailand_-_panoramio_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%9A%E0%B8%B1%E0%B8%A7%E0%B8%95%E0%B8%AD%E0%B8%87_Buatong_Waterfall_Thailand_-_panoramio_%282%29.jpg/960px-%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%9A%E0%B8%B1%E0%B8%A7%E0%B8%95%E0%B8%AD%E0%B8%87_Buatong_Waterfall_Thailand_-_panoramio_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%9A%E0%B8%B1%E0%B8%A7%E0%B8%95%E0%B8%AD%E0%B8%87_Buatong_Waterfall_Thailand_-_panoramio_%283%29.jpg/960px-%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%9A%E0%B8%B1%E0%B8%A7%E0%B8%95%E0%B8%AD%E0%B8%87_Buatong_Waterfall_Thailand_-_panoramio_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%9A%E0%B8%B1%E0%B8%A7%E0%B8%95%E0%B8%AD%E0%B8%87_Buatong_Waterfall_Thailand_-_panoramio_%284%29.jpg/960px-%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%9A%E0%B8%B1%E0%B8%A7%E0%B8%95%E0%B8%AD%E0%B8%87_Buatong_Waterfall_Thailand_-_panoramio_%284%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "dantevada",
      "zone": "Mae Taeng & Chiang Dao",
      "zoneTh": "แม่แตง & เชียงดาว",
      "name": {
        "th": "แดนเทวดา (Land of Angels)",
        "en": "Dantevada Land of Angels Waterfall Park",
        "zh": "天使之境瀑布花园"
      },
      "duration": 75,
      "driveMins": 55,
      "feeThai": 60,
      "feeForeign": 80,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? สวนป่าหิมพานต์จำลองที่มีน้ำตกสูง 4 ชั้น ลำธารสีฟ้ามรกต หมอกไอน้ำตลอดวัน และคาเฟ่กลางสวนดอกไม้",
        "en": "Did you know? A misty fairy-tale garden featuring a 4-tier waterfall, turquoise streams, flower fields, and scenic cafes.",
        "zh": "你知道吗？仙境般的秘境花园拥有四层瀑布、碧绿溪流和梦幻花海。"
      },
      "photos": [
        "https://upload.wikimedia.org/wikipedia/commons/3/31/MokFaWaterfall_flip666.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%AB%E0%B8%A1%E0%B8%AD%E0%B8%81%E0%B8%9F%E0%B9%89%E0%B8%B2_%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B9%81%E0%B8%AB%E0%B9%88%E0%B8%87%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4%E0%B8%A5%E0%B8%B3%E0%B8%94%E0%B8%B1%E0%B8%9A%E0%B8%97%E0%B8%B5%E0%B9%8842_%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B9%81%E0%B8%AB%E0%B9%88%E0%B8%87%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4%E0%B8%94%E0%B8%AD%E0%B8%A2%E0%B8%AA%E0%B8%B8%E0%B8%97%E0%B8%9E-%E0%B8%9B%E0%B8%B8%E0%B8%A2.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Mok_Fa_Waterfall.jpg/960px-Mok_Fa_Waterfall.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "ethical-elephant",
      "zone": "Mae Taeng & Chiang Dao",
      "zoneTh": "แม่แตง & เชียงดาว",
      "name": {
        "th": "ศูนย์อนุรักษ์ช้างเชิงจริยธรรม แม่แตง (ไม่ขี่ช้าง)",
        "en": "Ethical Elephant Sanctuary (No Riding)",
        "zh": "道德大象保护营（绝不骑象）"
      },
      "duration": 180,
      "driveMins": 72,
      "feeThai": 1500,
      "feeForeign": 2500,
      "ethical": true,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? คัดกรองเฉพาะปางช้างอนุรักษ์แท้ 100% ที่ไม่มีการขี่ช้างหรือใช้ตะขอ เน้นให้อาหารและเดินเคียงข้างช้างในป่า",
        "en": "Did you know? 100% vetted cruelty-free sanctuary — strictly no riding, hooks, or shows. Feed and walk with rescued elephants.",
        "zh": "你知道吗？100%严格筛选的零虐待大象保护营——绝无骑象或表演，可亲自喂食并与大象漫步。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Elephant_nature_park.JPG/960px-Elephant_nature_park.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://upload.wikimedia.org/wikipedia/commons/a/ab/The_elephant_herd_of_Elephant_Nature_Park.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/The_herd_of_Elephant_Nature_Park.JPG/960px-The_herd_of_Elephant_Nature_Park.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Elephant_d%27Asie_%28Elephant_nature_park%2C_Tha%C3%AFlande%29.jpg/960px-Elephant_d%27Asie_%28Elephant_nature_park%2C_Tha%C3%AFlande%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "mae-ngad-dam",
      "zone": "Mae Taeng & Chiang Dao",
      "zoneTh": "แม่แตง & เชียงดาว",
      "name": {
        "th": "เขื่อนแม่งัดสมบูรณ์ชล & เรือนแพกลางน้ำ",
        "en": "Mae Ngad Dam & Floating Mountain Rafts",
        "zh": "湄额水库与水上木屋"
      },
      "duration": 120,
      "driveMins": 65,
      "feeThai": 20,
      "feeForeign": 100,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? นั่งเรือหางยาวชมวิวภูเขากลางอ่างเก็บน้ำ และพักผ่อนทานอาหารบนเรือนแพกลางน้ำบรรยากาศเงียบสงบ",
        "en": "Did you know? Take a longtail boat across emerald waters surrounded by forested peaks to relax on floating bamboo rafts.",
        "zh": "你知道吗？乘长尾船游览群山环抱的翡翠湖面，在水上木屋享用午餐。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Mae_Ngat_Somboon_Chon.jpg/960px-Mae_Ngat_Somboon_Chon.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Mae_Ngat_Somboon_Chon_lake_with_threes.jpg/960px-Mae_Ngat_Somboon_Chon_lake_with_threes.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/%E0%B9%8A%E0%B8%B7Unseen_Giant_Rain_Tree_in_the_lake.jpg/960px-%E0%B9%8A%E0%B8%B7Unseen_Giant_Rain_Tree_in_the_lake.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "wat-ban-den",
      "zone": "Mae Taeng & Chiang Dao",
      "zoneTh": "แม่แตง & เชียงดาว",
      "name": {
        "th": "วัดเด่นสะหลีศรีเมืองแกน (วัดบ้านเด่น)",
        "en": "Wat Ban Den (Blue Roof Lanna Temple)",
        "zh": "班顿寺（蓝顶兰纳宏伟佛寺）"
      },
      "duration": 60,
      "driveMins": 60,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? วัดล้านนาขนาดใหญ่ตระการตา โดดเด่นด้วยวิหารหลังคาสีน้ำเงินครามและพระธาตุประจำปีเกิด 12 ราศี",
        "en": "Did you know? A grand hillside Lanna temple complex known for its striking blue roofs and 12 zodiac stupas.",
        "zh": "你知道吗？宏伟的兰纳山顶寺庙建筑群，以湛蓝屋顶与十二生肖佛塔闻名。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Wat_Ban_Den%2C_pavilion_with_the_reclining_Buddha_P_20180109_133819_1_p.jpg/960px-Wat_Ban_Den%2C_pavilion_with_the_reclining_Buddha_P_20180109_133819_1_p.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Wat_Ban_Den%2C_overview_P_20180109_132121_1_p.jpg/960px-Wat_Ban_Den%2C_overview_P_20180109_132121_1_p.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Wat_Ban_Den%2C_wooden_Wihan_building_P_20180109_133019_p.jpg/960px-Wat_Ban_Den%2C_wooden_Wihan_building_P_20180109_133019_p.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Wat_Ban_Den%2C_the_Ubosot_building_and_surrounding_buildings_P_20180109_134854_1_p.jpg/960px-Wat_Ban_Den%2C_the_Ubosot_building_and_surrounding_buildings_P_20180109_134854_1_p.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Wat_Ban_Den%2C_een_belangrijke_steen_IMG_20230127_124854a.jpg/960px-Wat_Ban_Den%2C_een_belangrijke_steen_IMG_20230127_124854a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "chiang-dao-cave",
      "zone": "Mae Taeng & Chiang Dao",
      "zoneTh": "แม่แตง & เชียงดาว",
      "name": {
        "th": "ถ้ำเชียงดาว & วัดถ้ำเชียงดาว",
        "en": "Chiang Dao Cave & Mountain Shrine",
        "zh": "清道溶洞与山脚古刹"
      },
      "duration": 75,
      "driveMins": 90,
      "feeThai": 20,
      "feeForeign": 40,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ถ้ำหินปูนขนาดใหญ่ใต้ดอยหลวงเชียงดาว มีลำธารน้ำใสไหลออกจากหน้าถ้ำและโถงหินงอกหินย้อยสวยงาม",
        "en": "Did you know? Extending kilometers beneath Doi Luang Chiang Dao, these limestone caverns feature ancient Buddha shrines.",
        "zh": "你知道吗？深入清道山腹地的壮观石灰岩溶洞，洞前清泉流淌，洞内钟乳石奇特。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Chiang_Dao_Cave_-_panoramio_%2816%29.jpg/960px-Chiang_Dao_Cave_-_panoramio_%2816%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Chiang_Dao_Cave_2023-04-02-4.jpg/960px-Chiang_Dao_Cave_2023-04-02-4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Chiang_Dao_Cave_2023-04-02-5.jpg/960px-Chiang_Dao_Cave_2023-04-02-5.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Chiang_Dao_Cave_2023-04-02-6.jpg/960px-Chiang_Dao_Cave_2023-04-02-6.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Chiang_Dao_Cave_2023-04-02-9.jpg/960px-Chiang_Dao_Cave_2023-04-02-9.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "ban-na-lao-mai",
      "zone": "Mae Taeng & Chiang Dao",
      "zoneTh": "แม่แตง & เชียงดาว",
      "name": {
        "th": "บ้านนาเลาใหม่ ระเบียงดาว (วิวดอยหลวงเชียงดาว)",
        "en": "Ban Na Lao Mai (Doi Luang Chiang Dao View)",
        "zh": "那劳迈村（清道山绝美露台）"
      },
      "duration": 75,
      "driveMins": 105,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? จุดชมวิวดอยหลวงเชียงดาวที่สวยและใกล้ชิดที่สุด มองเห็นยอดเขาหินปูนสูงอันดับ 3 ของไทยตั้งตระหง่านตรงหน้า",
        "en": "Did you know? The closest viewpoint facing Doi Luang Chiang Dao, Thailand's 3rd highest limestone peak.",
        "zh": "你知道吗？观赏泰国第三高峰清道山的最佳露台视角，壮丽山峰近在咫尺。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Flowers_and_Doi_Luang_Chiang_Dao.jpg/960px-Flowers_and_Doi_Luang_Chiang_Dao.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Hiker_overlooking_Doi_Luang_Chiang_Dao%2C_Chiang_Mai%2C_Thailand.jpg/960px-Hiker_overlooking_Doi_Luang_Chiang_Dao%2C_Chiang_Mai%2C_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/%22Last_Light_over_Doi_Luang_Chiang_Dao%2C_Chiang_Dao_Wildlife_Sanctuary%22.jpg/960px-%22Last_Light_over_Doi_Luang_Chiang_Dao%2C_Chiang_Dao_Wildlife_Sanctuary%22.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Doi_Luang_Chiang_Dao_the_third_highest_mountain_in_Thailand.jpg/960px-Doi_Luang_Chiang_Dao_the_third_highest_mountain_in_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "hinkong-tea-plantation",
      "zone": "Mae Taeng & Chiang Dao",
      "zoneTh": "แม่แตง & เชียงดาว",
      "name": {
        "th": "ไร่ชาลุงเดช แม่แตง",
        "en": "Lung Det Hillside Tea Plantation",
        "zh": "德叔高山梯田茶园"
      },
      "duration": 60,
      "driveMins": 78,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ไร่ชาขั้นบันไดกลางหุบเขาแม่แตง จิบชาอู่หลงร้อนๆ คู่กับเค้กชาเขียวและยำใบชาทอดกรอบพร้อมวิวหมอก",
        "en": "Did you know? Terraced mountain tea fields in Mae Taeng serving fresh oolong tea and crispy tea-leaf salad.",
        "zh": "你知道吗？湄登山谷梯田茶园，可品尝现泡乌龙茶与特色炸茶叶沙拉。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Choui_Fong_tea_plantation.jpg/960px-Choui_Fong_tea_plantation.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/2014_0601_Mae_Salong_tea_plantations.jpg/960px-2014_0601_Mae_Salong_tea_plantations.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Chiang_Rai%2C_Thailand_%2849717393797%29.jpg/960px-Chiang_Rai%2C_Thailand_%2849717393797%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Chiang_Rai%2C_Thailand_%2849717396767%29.jpg/960px-Chiang_Rai%2C_Thailand_%2849717396767%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "doi-inthanon-summit",
      "zone": "Doi Inthanon & Chom Thong",
      "zoneTh": "ดอยอินทนนท์ & จอมทอง",
      "name": {
        "th": "ยอดดอยอินทนนท์ (จุดสูงสุดแดนสยาม 2,565 ม.)",
        "en": "Doi Inthanon Summit (Roof of Thailand)",
        "zh": "茵他侬山顶（泰国最高峰2565米）"
      },
      "duration": 60,
      "driveMins": 115,
      "feeThai": 60,
      "feeForeign": 300,
      "ethical": false,
      "farZone": true,
      "fact": {
        "th": "รู้หรือไม่? จุดสูงสุดของประเทศไทย (2,565 เมตรจากระดับน้ำทะเล) อากาศหนาวเย็นตลอดปีและมีหมอกปกคลุมแทบทุกวัน",
        "en": "Did you know? At 2,565m above sea level, this is the highest point in Thailand with cool misty weather year-round.",
        "zh": "你知道吗？海拔2565米的泰国最高峰，终年凉爽云雾缭绕。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Twin_Pagodas_of_Doi_Inthanon.JPG/960px-Twin_Pagodas_of_Doi_Inthanon.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Pin_of_the_highest_point_in_Thailand_in_Doi_Inthanon_National_Park.jpg/960px-Pin_of_the_highest_point_in_Thailand_in_Doi_Inthanon_National_Park.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/1006_Doi_Inthanon_2.jpg/960px-1006_Doi_Inthanon_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/1006_Doi_Inthanon_3.jpg/960px-1006_Doi_Inthanon_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/1006_%E0%B8%94%E0%B8%AD%E0%B8%A2%E0%B8%AD%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%99%E0%B8%99%E0%B8%97%E0%B9%8C_%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%A7%E0%B8%8A%E0%B8%B4%E0%B8%A3%E0%B8%98%E0%B8%B2%E0%B8%A33.jpg/960px-1006_%E0%B8%94%E0%B8%AD%E0%B8%A2%E0%B8%AD%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%99%E0%B8%99%E0%B8%97%E0%B9%8C_%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%A7%E0%B8%8A%E0%B8%B4%E0%B8%A3%E0%B8%98%E0%B8%B2%E0%B8%A33.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "twin-royal-pagodas",
      "zone": "Doi Inthanon & Chom Thong",
      "zoneTh": "ดอยอินทนนท์ & จอมทอง",
      "name": {
        "th": "พระมหาธาตุนภเมทนีดล และพระมหาธาตุนภพลภูมิสิริ",
        "en": "Twin Royal Pagodas (King & Queen Stupas)",
        "zh": "国王王后双塔与高山花园"
      },
      "duration": 75,
      "driveMins": 105,
      "feeThai": 50,
      "feeForeign": 100,
      "ethical": false,
      "farZone": true,
      "fact": {
        "th": "รู้หรือไม่? พระมหาธาตุคู่บนยอดดอยอินทนนท์ รายล้อมด้วยสวนดอกไม้เมืองหนาวและจุดชมวิวทะเลหมอกสุดอลังการ",
        "en": "Did you know? Built to honor King Rama IX and Queen Sirikit, surrounded by manicured alpine flower gardens above the clouds.",
        "zh": "你知道吗？为纪念泰国国王与王后而建的云端双塔，四周高山花园四季繁花似锦。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Naphamethinidon%2C_Naphaphonphumisiri_near_summit_of_Doi_Inthanon.jpg/960px-Naphamethinidon%2C_Naphaphonphumisiri_near_summit_of_Doi_Inthanon.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Phra_Maha_Dhatu_Naphamethinidon_and_Naphaphonphumisiri_Pagoda_-_Doi_Inthanon.jpg/960px-Phra_Maha_Dhatu_Naphamethinidon_and_Naphaphonphumisiri_Pagoda_-_Doi_Inthanon.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Doi_Inthanon%2C_Royal_Stupa_2%2C_Thailand.jpg/960px-Doi_Inthanon%2C_Royal_Stupa_2%2C_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Doi_Inthanon%2C_Royal_Stupa%2C_Thailand.jpg/960px-Doi_Inthanon%2C_Royal_Stupa%2C_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Doi_Inthanon%2C_Royal_Chedi%2C_Thailand.jpg/960px-Doi_Inthanon%2C_Royal_Chedi%2C_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "kew-mae-pan",
      "zone": "Doi Inthanon & Chom Thong",
      "zoneTh": "ดอยอินทนนท์ & จอมทอง",
      "name": {
        "th": "เส้นทางศึกษาธรรมชาติกิ่วแม่ปาน",
        "en": "Kew Mae Pan Cloud Ridge Trail",
        "zh": "邱แม่ปาน云海高山步道"
      },
      "duration": 150,
      "driveMins": 108,
      "feeThai": 100,
      "feeForeign": 100,
      "ethical": false,
      "farZone": true,
      "fact": {
        "th": "รู้หรือไม่? เส้นทางเดินป่าศึกษาธรรมชาติระยะทาง 3.2 กม. ผ่านป่าดิบเขาและทุ่งหญ้ากึ่งอัลไพน์ริมหน้าผาชมทะเลหมอก (เปิด พ.ย.–พ.ค.)",
        "en": "Did you know? A 3.2 km guided ridge trail passing cloud forest and sub-alpine meadows overlooking a sea of clouds (Nov–May).",
        "zh": "你知道吗？全长3.2公里的高山云海步道，穿越原始云雾林与高山草甸（11月至次年5月开放）。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Kew_Mae_Pan_Nature_Trail_Panorama_1.jpg/960px-Kew_Mae_Pan_Nature_Trail_Panorama_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Kew_Mae_Pan_Nature_Trail_Waterfall.jpg/960px-Kew_Mae_Pan_Nature_Trail_Waterfall.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Kew_Mae_Pan_Nature_Trail_Hikers.jpg/960px-Kew_Mae_Pan_Nature_Trail_Hikers.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Kew_Mae_Pan_Nature_Trail_Panorama_2.jpg/960px-Kew_Mae_Pan_Nature_Trail_Panorama_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Kew_Mae_Pan_Nature_Trail_Steps.jpg/960px-Kew_Mae_Pan_Nature_Trail_Steps.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "ang-ka-nature-trail",
      "zone": "Doi Inthanon & Chom Thong",
      "zoneTh": "ดอยอินทนนท์ & จอมทอง",
      "name": {
        "th": "เส้นทางศึกษาธรรมชาติอ่างกา (ป่าเมฆดึกดำบรรพ์)",
        "en": "Ang Ka Mossy Cloud Forest Boardwalk",
        "zh": "昂卡原始苔藓云雾林木栈道"
      },
      "duration": 45,
      "driveMins": 114,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": true,
      "fact": {
        "th": "รู้หรือไม่? สะพานไม้เดินง่ายระยะสั้นบนยอดดอยอินทนนท์ ต้นไม้ทุกต้นปกคลุมด้วยมอส เฟิร์น และข้าวตอกฤๅษีเหมือนป่าดึกดำบรรพ์",
        "en": "Did you know? An easy wooden boardwalk at the summit where ancient trees are blanketed in thick moss and ferns.",
        "zh": "你知道吗？山顶轻松好走的木栈道，古树布满厚厚青苔与蕨类，宛如侏罗纪森林。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/ThaiDoiInthanonNW1.jpg/960px-ThaiDoiInthanonNW1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/ThaiDoiInthanonNW2.jpg/960px-ThaiDoiInthanonNW2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/ThaiDoiInthanonNW3.jpg/960px-ThaiDoiInthanonNW3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/ThaiDoiInthanonNW4.jpg/960px-ThaiDoiInthanonNW4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Liquid_Jewels_of_Doi_Inthanon_Micro-climate.jpg/960px-Liquid_Jewels_of_Doi_Inthanon_Micro-climate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "wachirathan",
      "zone": "Doi Inthanon & Chom Thong",
      "zoneTh": "ดอยอินทนนท์ & จอมทอง",
      "name": {
        "th": "น้ำตกวชิรธาร (น้ำตกสายรุ้ง)",
        "en": "Wachirathan Rainbow Waterfall",
        "zh": "瓦吉拉坦彩虹瀑布"
      },
      "duration": 50,
      "driveMins": 85,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": true,
      "fact": {
        "th": "รู้หรือไม่? น้ำตกขนาดใหญ่สูงกว่า 70 เมตร แรงน้ำกระเซ็นสร้างละอองหมอกและมักเกิดรุ้งกินน้ำเมื่อแสงแดดส่องกระทบ",
        "en": "Did you know? Sunlight hitting Wachirathan's 70m cascade mist frequently creates vivid rainbows right before the viewing deck.",
        "zh": "你知道吗？70米高瀑布水雾在阳光折射下常现绚丽彩虹。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Wachirathan_Waterfall.JPG/960px-Wachirathan_Waterfall.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Wachirathan_Falls.jpg/960px-Wachirathan_Falls.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%A7%E0%B8%8A%E0%B8%B4%E0%B8%A3%E0%B8%98%E0%B8%B2%E0%B8%A3_%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B9%81%E0%B8%AB%E0%B9%88%E0%B8%87%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4%E0%B8%AD%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%99%E0%B8%99%E0%B8%97%E0%B9%8C_%2C_Wachirathan_Waterfall_-_panoramio.jpg/960px-%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%A7%E0%B8%8A%E0%B8%B4%E0%B8%A3%E0%B8%98%E0%B8%B2%E0%B8%A3_%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B9%81%E0%B8%AB%E0%B9%88%E0%B8%87%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4%E0%B8%AD%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%99%E0%B8%99%E0%B8%97%E0%B9%8C_%2C_Wachirathan_Waterfall_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/%E0%B8%9A%E0%B8%A3%E0%B8%B4%E0%B9%80%E0%B8%A7%E0%B8%93%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%A7%E0%B8%8A%E0%B8%B4%E0%B8%A3%E0%B8%98%E0%B8%B2%E0%B8%A3_%2C_Around_The_Wachirathan_Waterfall_-_panoramio.jpg/960px-%E0%B8%9A%E0%B8%A3%E0%B8%B4%E0%B9%80%E0%B8%A7%E0%B8%93%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%A7%E0%B8%8A%E0%B8%B4%E0%B8%A3%E0%B8%98%E0%B8%B2%E0%B8%A3_%2C_Around_The_Wachirathan_Waterfall_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/1006_%E0%B8%94%E0%B8%AD%E0%B8%A2%E0%B8%AD%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%99%E0%B8%99%E0%B8%97%E0%B9%8C_%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%A7%E0%B8%8A%E0%B8%B4%E0%B8%A3%E0%B8%98%E0%B8%B2%E0%B8%A32.jpg/960px-1006_%E0%B8%94%E0%B8%AD%E0%B8%A2%E0%B8%AD%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%99%E0%B8%99%E0%B8%97%E0%B9%8C_%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%A7%E0%B8%8A%E0%B8%B4%E0%B8%A3%E0%B8%98%E0%B8%B2%E0%B8%A32.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "mae-klang-luang",
      "zone": "Doi Inthanon & Chom Thong",
      "zoneTh": "ดอยอินทนนท์ & จอมทอง",
      "name": {
        "th": "หมู่บ้านแม่กลางหลวง (นาขั้นบันได & กาแฟคั่วสด)",
        "en": "Mae Klang Luang Rice Terraces & Karen Coffee",
        "zh": "湄康銮梯田村与克伦族现烘咖啡"
      },
      "duration": 60,
      "driveMins": 90,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": true,
      "fact": {
        "th": "รู้หรือไม่? ชุมชนชาวปกาเกอะญอกลางหุบเขาอินทนนท์ ชมทุ่งนาขั้นบันไดและชิมกาแฟอาราบิก้าคั่วสดฟรีที่ร้านกาแฟสมศักดิ์",
        "en": "Did you know? A Karen hill-tribe valley village famous for emerald rice terraces and freshly roasted Arabica coffee.",
        "zh": "你知道吗？茵他侬山谷中的克伦族村落，层层梯田美不胜收，可免费品尝现烘阿拉比卡咖啡。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/The_Mae_Kang_luang_waterfall.jpg/960px-The_Mae_Kang_luang_waterfall.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Pha_Dok_Siao_Waterfall.jpg/960px-Pha_Dok_Siao_Waterfall.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Rice_terrace_at_Ban_Mae_Klang_Luang.jpg/960px-Rice_terrace_at_Ban_Mae_Klang_Luang.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "wat-phra-that-si-chom-thong",
      "zone": "Doi Inthanon & Chom Thong",
      "zoneTh": "ดอยอินทนนท์ & จอมทอง",
      "name": {
        "th": "วัดพระธาตุศรีจอมทองวรวิหาร",
        "en": "Wat Phra That Si Chom Thong",
        "zh": "宗通舍利寺（属鼠年本命佛塔）"
      },
      "duration": 45,
      "driveMins": 70,
      "feeThai": 0,
      "feeForeign": 20,
      "ethical": false,
      "farZone": true,
      "fact": {
        "th": "รู้หรือไม่? พระธาตุประจำปีเกิดของคนเกิดปีชวด ประดิษฐานพระบรมสารีริกธาตุส่วนพระเศียรเบื้องขวาในพระวิหาร",
        "en": "Did you know? The sacred pilgrimage temple for those born in the Year of the Rat, enshrining a revered Buddha relic.",
        "zh": "你知道吗？十二生肖属鼠者的本命佛塔，寺内供奉珍贵佛祖舍利。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Wat_Phra_That_Si_Chom_Thong_-_2017-07-08_%28003%29.jpg/960px-Wat_Phra_That_Si_Chom_Thong_-_2017-07-08_%28003%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Wat_Phra_That_Si_Chom_Thong_-_2017-07-08_%28004%29.jpg/960px-Wat_Phra_That_Si_Chom_Thong_-_2017-07-08_%28004%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Wat_Phra_That_Si_Chom_Thong_-_2017-07-08_%28005%29.jpg/960px-Wat_Phra_That_Si_Chom_Thong_-_2017-07-08_%28005%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Wat_Phra_That_Si_Chom_Thong_-_2017-07-08_%28006%29.jpg/960px-Wat_Phra_That_Si_Chom_Thong_-_2017-07-08_%28006%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Wat_Phra_That_Si_Chom_Thong_-_2017-07-08_%28007%29.jpg/960px-Wat_Phra_That_Si_Chom_Thong_-_2017-07-08_%28007%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "mae-kampong",
      "zone": "Mae On & San Kamphaeng",
      "zoneTh": "แม่ออน & สันกำแพง",
      "name": {
        "th": "หมู่บ้านแม่กำปอง (Slow Life กลางหุบเขา)",
        "en": "Mae Kampong Heritage Mountain Village",
        "zh": "湄康蓬百年森林古村"
      },
      "duration": 120,
      "driveMins": 65,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? หมู่บ้านกลางหุบเขาอายุกว่า 100 ปี มีลำธารใสไหลผ่านกลางหมู่บ้าน ขึ้นชื่อเรื่องกาแฟคั่วมือ ข้าวซอยกลอยใจ และบ้านไม้โบราณ",
        "en": "Did you know? A 100-year-old eco-village tucked inside a forested valley with a mountain stream running past wooden tea houses.",
        "zh": "你知道吗？拥有百年历史的森林生态古村，清澈山溪穿村而过，慢生活气息十足。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Wat_Khantha_Phrueksa_-_2017-07-09_%28001%29.jpg/960px-Wat_Khantha_Phrueksa_-_2017-07-09_%28001%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Wat_Khantha_Phrueksa_-_2017-07-09_%28003%29.jpg/960px-Wat_Khantha_Phrueksa_-_2017-07-09_%28003%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Wat_Khantha_Phrueksa_-_2017-07-09_%28004%29.jpg/960px-Wat_Khantha_Phrueksa_-_2017-07-09_%28004%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Wat_Khantha_Phrueksa_-_2017-07-09_%28008%29.jpg/960px-Wat_Khantha_Phrueksa_-_2017-07-09_%28008%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Wat_Khantha_Phrueksa_-_2017-07-09_%28002%29.jpg/960px-Wat_Khantha_Phrueksa_-_2017-07-09_%28002%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "kew-fin",
      "zone": "Mae On & San Kamphaeng",
      "zoneTh": "แม่ออน & สันกำแพง",
      "name": {
        "th": "จุดชมวิวกิ่วฝิ่น (รอยต่อเชียงใหม่-ลำปาง)",
        "en": "Kew Fin Ridge Viewpoint",
        "zh": "邱芬山脊观景台"
      },
      "duration": 45,
      "driveMins": 82,
      "feeThai": 20,
      "feeForeign": 20,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? จุดชมวิวสูงเหนือหมู่บ้านแม่กำปองที่ยืนจุดเดียวเห็นวิวได้ทั้งฝั่งจังหวัดเชียงใหม่และจังหวัดลำปาง",
        "en": "Did you know? Perched just above Mae Kampong, this ridge viewpoint straddles the border of Chiang Mai and Lampang.",
        "zh": "你知道吗？位于湄康蓬村上方山脊，可同时俯瞰清迈与南邦两府壮丽山景。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Chae_Son_National_Park.jpg/960px-Chae_Son_National_Park.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Chae_Son_National_Park04.jpg/960px-Chae_Son_National_Park04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Chae_Son_National_Park07.jpg/960px-Chae_Son_National_Park07.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Chae_Son_Waterfall%2C_Chae_Son_National_Park%2C_Lampang_Thailand.jpg/960px-Chae_Son_Waterfall%2C_Chae_Son_National_Park%2C_Lampang_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "mae-kampong-waterfall",
      "zone": "Mae On & San Kamphaeng",
      "zoneTh": "แม่ออน & สันกำแพง",
      "name": {
        "th": "น้ำตกแม่กำปอง (น้ำตก 7 ชั้นเหนือหมู่บ้าน)",
        "en": "Mae Kampong 7-Tier Waterfall",
        "zh": "湄康蓬七级森林瀑布"
      },
      "duration": 45,
      "driveMins": 72,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? น้ำตกธรรมชาติ 7 ชั้นที่อยู่เหนือหมู่บ้านแม่กำปอง อากาศเย็นสดชื่นและเดินขึ้นชมได้สะดวก",
        "en": "Did you know? A cool 7-tier forest waterfall located right at the upper end of Mae Kampong village.",
        "zh": "你知道吗？位于湄康蓬村尽头的七级天然瀑布，空气清新凉爽。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Nam_tok_huai_kaeo_01_upper_reaches_dry_season.JPG/960px-Nam_tok_huai_kaeo_01_upper_reaches_dry_season.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Nam_tok_huai_kaeo_02_upper_reaches_dry_season.JPG/960px-Nam_tok_huai_kaeo_02_upper_reaches_dry_season.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Nam_tok_huai_kaeo_03_lower_reaches_rainy_season.JPG/960px-Nam_tok_huai_kaeo_03_lower_reaches_rainy_season.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Nam_tok_huai_kaeo_04_lower_reaches_rainy_season.JPG/960px-Nam_tok_huai_kaeo_04_lower_reaches_rainy_season.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "the-giant-chiangmai",
      "zone": "Mae On & San Kamphaeng",
      "zoneTh": "แม่ออน & สันกำแพง",
      "name": {
        "th": "เดอะ ไจแอนท์ คาเฟ่บนต้นไม้ยักษ์",
        "en": "The Giant Chiang Mai Treetop Cafe",
        "zh": "巨树树屋高空咖啡馆"
      },
      "duration": 75,
      "driveMins": 70,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? คาเฟ่และร้านอาหารที่สร้างโอบล้อมต้นไทรยักษ์อายุหลายร้อยปี เดินข้ามสะพานแขวนชมวิวป่าเขามุมสูง",
        "en": "Did you know? Built around a centuries-old giant banyan tree, accessed via a suspension bridge overlooking the valley.",
        "zh": "你知道吗？建在百年巨榕树冠上的树屋咖啡馆，走过吊桥即可俯瞰整片山谷。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Thai_House_Roof_View_Underneath.JPG/960px-Thai_House_Roof_View_Underneath.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Tree_house_cafe_-_panoramio.jpg/960px-Tree_house_cafe_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Bangkok_Tree_house_-_panoramio.jpg/960px-Bangkok_Tree_house_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "san-kamphaeng-hotspring",
      "zone": "Mae On & San Kamphaeng",
      "zoneTh": "แม่ออน & สันกำแพง",
      "name": {
        "th": "น้ำพุร้อนสันกำแพง (ต้มไข่ & แช่เท้า)",
        "en": "San Kamphaeng Hot Springs",
        "zh": "山甘烹天然温泉"
      },
      "duration": 60,
      "driveMins": 48,
      "feeThai": 40,
      "feeForeign": 100,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? น้ำแร่กำมะถันธรรมชาติอุณหภูมิ 100 องศาเซลเซียส ต้มไข่นกกระทาในตะกร้าไม้ไผ่และแช่เท้าผ่อนคลายกลางสวนสวย",
        "en": "Did you know? Natural 100°C mineral geysers let you boil eggs in bamboo baskets and soak your feet in warm mineral streams.",
        "zh": "你知道吗？100°C天然硫磺温泉可用竹篮煮温泉蛋，并在矿物质暖溪中泡脚放松。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Sankhanpang_Hot_Springs_P1110798.JPG/960px-Sankhanpang_Hot_Springs_P1110798.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Sankhanpang_Hot_Springs_P1110800.JPG/960px-Sankhanpang_Hot_Springs_P1110800.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Sankhanpang_Hot_Springs_P1110803.JPG/960px-Sankhanpang_Hot_Springs_P1110803.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Sankhanpang_Hot_Springs_P1110813.JPG/960px-Sankhanpang_Hot_Springs_P1110813.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Sankhanpang_Hot_Springs_P1110818.JPG/960px-Sankhanpang_Hot_Springs_P1110818.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "muang-on-cave",
      "zone": "Mae On & San Kamphaeng",
      "zoneTh": "แม่ออน & สันกำแพง",
      "name": {
        "th": "ถ้ำเมืองออน & พระธาตุดอยโพธิญาณ",
        "en": "Muang On Limestone Cave",
        "zh": "湄昂钟乳石溶洞"
      },
      "duration": 50,
      "driveMins": 45,
      "feeThai": 20,
      "feeForeign": 30,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ถ้ำหินปูนขนาดใหญ่ใกล้สันกำแพง ภายในมีหินงอกหินย้อยรูปทรงคล้ายพระธาตุและพระพุทธรูปศักดิ์สิทธิ์",
        "en": "Did you know? A vast limestone cavern featuring a natural stalagmite stupa formation revered by locals.",
        "zh": "你知道吗？山甘烹附近的壮观钟乳石洞，洞内天然石笋形似佛塔。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/01-%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%99%E0%B8%B1%E0%B9%88%E0%B8%87%E0%B8%84%E0%B8%B9%E0%B8%AB%E0%B8%B2%E0%B8%84%E0%B8%A4%E0%B8%AB%E0%B8%B2%E0%B8%AA%E0%B8%99%E0%B9%8C.jpg/960px-01-%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%99%E0%B8%B1%E0%B9%88%E0%B8%87%E0%B8%84%E0%B8%B9%E0%B8%AB%E0%B8%B2%E0%B8%84%E0%B8%A4%E0%B8%AB%E0%B8%B2%E0%B8%AA%E0%B8%99%E0%B9%8C.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Phraya_Nakhon_Cave_20260305.jpg/960px-Phraya_Nakhon_Cave_20260305.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Phraya_Nakhon_Cave_Thailand.jpg/960px-Phraya_Nakhon_Cave_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "bo-sang-umbrella",
      "zone": "Mae On & San Kamphaeng",
      "zoneTh": "แม่ออน & สันกำแพง",
      "name": {
        "th": "หมู่บ้านทำร่มบ่อสร้าง & หัตถกรรมสันกำแพง",
        "en": "Bo Sang Umbrella & Handicraft Village",
        "zh": "博桑纸伞手工艺村"
      },
      "duration": 50,
      "driveMins": 22,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ชมช่างฝีมือสาธิตการทำร่มกระดาษสาและการวาดลวดลายด้วยมือแบบดั้งเดิม สามารถให้ช่างวาดลายบนกระเป๋าหรือเสื้อได้",
        "en": "Did you know? Watch local artisans handcraft and hand-paint traditional Saa-paper parasols in real time.",
        "zh": "你知道吗？现场观赏手工艺人制作并手绘传统桑皮纸伞的精湛技艺。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Schirm_rot_mit_Aufschrift_Bo_Sang_Ching_Mai_Thailand.jpg/960px-Schirm_rot_mit_Aufschrift_Bo_Sang_Ching_Mai_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Schirme_gr%C3%BCn_rot_blau_Bo_Sang_Ching_Mai_Thailand.jpg/960px-Schirme_gr%C3%BCn_rot_blau_Bo_Sang_Ching_Mai_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Schirme_gr%C3%BCn_gelb_Bo_Sang_Ching_Mai_Thailand.jpg/960px-Schirme_gr%C3%BCn_gelb_Bo_Sang_Ching_Mai_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9A%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%87_Wat_Bo_Sang_-_panoramio.jpg/960px-%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9A%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%87_Wat_Bo_Sang_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "night-safari",
      "zone": "Hang Dong & South",
      "zoneTh": "หางดง & โซนใต้",
      "name": {
        "th": "เชียงใหม่ไนท์ซาฟารี",
        "en": "Chiang Mai Night Safari",
        "zh": "清迈夜间动物园"
      },
      "duration": 150,
      "driveMins": 28,
      "feeThai": 300,
      "feeForeign": 1200,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ไนท์ซาฟารีแห่งแรกของประเทศไทย นั่งรถรางเปิดโล่งชมยีราฟ ม้าลาย และสัตว์ป่าในบรรยากาศยามค่ำคืน",
        "en": "Did you know? Thailand's first nocturnal zoo — ride open-sided trams to spot giraffes and wildlife after sunset.",
        "zh": "你知道吗？泰国首家夜间野生动物园，乘坐敞篷观光车近距离观赏长颈鹿和斑马。"
      },
      "photos": [
        "https://upload.wikimedia.org/wikipedia/commons/1/10/Nitesafari01-thai.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "https://upload.wikimedia.org/wikipedia/commons/2/27/Nitesafari02-thai.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "https://upload.wikimedia.org/wikipedia/commons/3/38/Nitesafari03-thai.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Chiang_Mai_Night_Safari_Rhinoceros.JPG/960px-Chiang_Mai_Night_Safari_Rhinoceros.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Chiang_Mai_Night_Safari_Rhinoceros_Cropped.JPG/960px-Chiang_Mai_Night_Safari_Rhinoceros_Cropped.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "royal-park-rajapruek",
      "zone": "Hang Dong & South",
      "zoneTh": "หางดง & โซนใต้",
      "name": {
        "th": "อุทยานหลวงราชพฤกษ์ & หอคำหลวง",
        "en": "Royal Park Rajapruek & Ho Kham Luang",
        "zh": "皇家拉查帕花博园与兰纳皇阁"
      },
      "duration": 90,
      "driveMins": 25,
      "feeThai": 100,
      "feeForeign": 200,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? สวนพฤกษศาสตร์และสถาปัตยกรรมล้านนาหอคำหลวงอันสง่างาม มีรถรางไฟฟ้าบริการชมสวนนานาชาติทั่วพื้นที่",
        "en": "Did you know? Vast botanical gardens crowned by the grand Lanna-style Ho Kham Luang pavilion with electric tram tours.",
        "zh": "你知道吗？占地广阔的皇家植物园，宏伟的兰纳式皇阁掩映在各国主题花园之中。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Bhutan_Garden%40Royal_Park_Rajapruek_%28I%29.jpg/960px-Bhutan_Garden%40Royal_Park_Rajapruek_%28I%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Royal_Park_Rajapruek%2C_Chiang_Mai_%281%29_%2812301286033%29.jpg/960px-Royal_Park_Rajapruek%2C_Chiang_Mai_%281%29_%2812301286033%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Royal_Park_Rajapruek%2C_Chiang_Mai_%286%29_%2812301785496%29.jpg/960px-Royal_Park_Rajapruek%2C_Chiang_Mai_%286%29_%2812301785496%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Royal_Park_Rajapruek%2C_Chiang_Mai_%289%29_%2812301409953%29.jpg/960px-Royal_Park_Rajapruek%2C_Chiang_Mai_%289%29_%2812301409953%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Royal_Park_Rajapruek%2C_Chiang_Mai_%2816%29_%2812301521773%29.jpg/960px-Royal_Park_Rajapruek%2C_Chiang_Mai_%2816%29_%2812301521773%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "wat-phra-that-doi-kham",
      "zone": "Hang Dong & South",
      "zoneTh": "หางดง & โซนใต้",
      "name": {
        "th": "วัดพระธาตุดอยคำ (หลวงพ่อทันใจ)",
        "en": "Wat Phra That Doi Kham (Temple of the Golden Mountain)",
        "zh": "素贴山南麓双龙佛塔寺（顺心佛）"
      },
      "duration": 50,
      "driveMins": 25,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? วัดเก่าแก่อายุกว่า 1,300 ปี ประดิษฐานพระเจ้าทันใจอันศักดิ์สิทธิ์ และระเบียงชมวิวตัวเมืองเชียงใหม่มุมสูง",
        "en": "Did you know? Over 1,300 years old, famous for its wish-granting Buddha image and sweeping views over southern Chiang Mai.",
        "zh": "你知道吗？拥有1300多年历史的古刹，以灵验的顺心佛和俯瞰清迈南部的观景台闻名。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Red_Car_Chiang_Mai_at_Wat_Phra_That_Doi_Kham.jpg/960px-Red_Car_Chiang_Mai_at_Wat_Phra_That_Doi_Kham.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Sudeva_Statue.jpg/960px-Sudeva_Statue.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/17-meter-tall_seated_Buddha_image%2C_Wat_Phra_That_Doi_Kham.jpg/960px-17-meter-tall_seated_Buddha_image%2C_Wat_Phra_That_Doi_Kham.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Wat_Phra_That_Doi_Kham.jpg/960px-Wat_Phra_That_Doi_Kham.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "grand-canyon-hang-dong",
      "zone": "Hang Dong & South",
      "zoneTh": "หางดง & โซนใต้",
      "name": {
        "th": "แกรนด์แคนยอน หางดง & สวนน้ำ",
        "en": "Grand Canyon Water Park Hang Dong",
        "zh": "杭东大峡谷水上乐园"
      },
      "duration": 120,
      "driveMins": 35,
      "feeThai": 650,
      "feeForeign": 1000,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? หน้าผาดินแดงสูงชันตัดกับผืนน้ำสีเขียวมรกต กลายเป็นสวนน้ำกลางแจ้งและจุดพายเรือคายัคยอดฮิต",
        "en": "Did you know? Red-earth canyon cliffs framing deep emerald water, now an outdoor water park and kayaking spot.",
        "zh": "你知道吗？红土峡谷悬崖环绕翡翠湖水，是热门户外水上乐园与皮划艇胜地。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Ban_Pong%2C_Hang_Dong_District%2C_Chiang_Mai%2C_Thailand_-_panoramio.jpg/960px-Ban_Pong%2C_Hang_Dong_District%2C_Chiang_Mai%2C_Thailand_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Ban_Pong%2C_Hang_Dong_District%2C_Chiang_Mai%2C_Thailand_-_panoramio_%281%29.jpg/960px-Ban_Pong%2C_Hang_Dong_District%2C_Chiang_Mai%2C_Thailand_-_panoramio_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Ban_Pong%2C_Hang_Dong_District%2C_Chiang_Mai%2C_Thailand_-_panoramio_%283%29.jpg/960px-Ban_Pong%2C_Hang_Dong_District%2C_Chiang_Mai%2C_Thailand_-_panoramio_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Ban_Pong%2C_Hang_Dong_District%2C_Chiang_Mai%2C_Thailand_-_panoramio_%285%29.jpg/960px-Ban_Pong%2C_Hang_Dong_District%2C_Chiang_Mai%2C_Thailand_-_panoramio_%285%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "baan-tawai",
      "zone": "Hang Dong & South",
      "zoneTh": "หางดง & โซนใต้",
      "name": {
        "th": "หมู่บ้านถวาย (แหล่งงานแกะสลักไม้ล้านนา)",
        "en": "Baan Tawai Woodcarving Handicraft Village",
        "zh": "班塔崴兰纳木雕手工艺村"
      },
      "duration": 60,
      "driveMins": 32,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ศูนย์รวมงานแกะสลักไม้และของตกแต่งบ้านสไตล์ล้านนาที่ใหญ่ที่สุดในภาคเหนือ",
        "en": "Did you know? Northern Thailand's largest woodcarving and traditional Lanna home-decor artisan village.",
        "zh": "你知道吗？泰北最大的传统木雕与兰纳家居手工艺村落。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Baan_Tawai.jpg/960px-Baan_Tawai.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Handicrafts_in_Chiang_Mai.JPG/960px-Handicrafts_in_Chiang_Mai.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/DGJ_4019_-_Wood_Carving_%283723724335%29.jpg/960px-DGJ_4019_-_Wood_Carving_%283723724335%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Thai_-_woodcraft_01.jpg/960px-Thai_-_woodcraft_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "ob-khan-national-park",
      "zone": "Hang Dong & South",
      "zoneTh": "หางดง & โซนใต้",
      "name": {
        "th": "อุทยานแห่งชาติออบขาน (ผาหินช่องแคบแม่น้ำขาน)",
        "en": "Ob Khan Canyon National Park",
        "zh": "奥布坎国家公园（峡谷奇石）"
      },
      "duration": 60,
      "driveMins": 45,
      "feeThai": 20,
      "feeForeign": 100,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ช่องแคบหน้าผาหินสูงชันที่สายน้ำแม่ขานไหลผ่านกลางหุบเขา บรรยากาศเงียบสงบเหมาะแก่การเดินชมธรรมชาติ",
        "en": "Did you know? Dramatic steep rock gorges carved by the Mae Khan River just 30 minutes south of the city.",
        "zh": "你知道吗？距离市区仅30分钟的峡谷秘境，清澈河水穿行于陡峭岩壁之间。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Ob_Khan_National_Park.jpg/960px-Ob_Khan_National_Park.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Ob_Khan_National_Park_2.jpg/960px-Ob_Khan_National_Park_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Aobkan_National_Park_Chiangmai_Thailand_2_%28121416115%29.jpeg/960px-Aobkan_National_Park_Chiangmai_Thailand_2_%28121416115%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Aobkan_National_Park_Chiangmai_Thailand_%28121370643%29.jpeg/960px-Aobkan_National_Park_Chiangmai_Thailand_%28121370643%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Aobkan_National_Park_Chiangmai_Thailand_3_%28121416877%29.jpeg/960px-Aobkan_National_Park_Chiangmai_Thailand_3_%28121416877%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "one-nimman",
      "zone": "Nimman & City Lifestyle",
      "zoneTh": "นิมมาน & ไลฟ์สไตล์ในเมือง",
      "name": {
        "th": "วัน นิมมาน & ถนนนิมมานเหมินท์",
        "en": "One Nimman & Nimmanhaemin Road",
        "zh": "宁曼一号与宁曼路文艺街区"
      },
      "duration": 75,
      "driveMins": 15,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? คอมมูนิตี้มอลล์สถาปัตยกรรมอิฐดินเผาสไตล์ล้านนาร่วมสมัย แหล่งรวมคาเฟ่ดัง งานดีไซน์ และร้านอาหารมิชลินไกด์",
        "en": "Did you know? Contemporary terracotta-brick Lanna architecture housing top specialty cafes, boutiques, and Michelin-listed eateries.",
        "zh": "你知道吗？融合兰纳砖砌美学的潮流街区，汇集精品咖啡馆、设计师店与米其林推荐美食。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Lantaarnpaal_op_nieuwe_gedeelte_Nimmanhaemin_Road_20230102_112027.jpg/960px-Lantaarnpaal_op_nieuwe_gedeelte_Nimmanhaemin_Road_20230102_112027.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Lantaarnpaal_op_nieuwe_gedeelte_Nimmanhaemin_Road_20230102_112018.jpg/960px-Lantaarnpaal_op_nieuwe_gedeelte_Nimmanhaemin_Road_20230102_112018.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%99%E0%B8%B4%E0%B8%A1%E0%B8%A1%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%AB%E0%B8%A1%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B9%8C_%E0%B8%AD.%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87_%E0%B8%88.%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88_%282%29.jpg/960px-%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%99%E0%B8%B4%E0%B8%A1%E0%B8%A1%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%AB%E0%B8%A1%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B9%8C_%E0%B8%AD.%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87_%E0%B8%88.%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%99%E0%B8%B4%E0%B8%A1%E0%B8%A1%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%AB%E0%B8%A1%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B9%8C_%E0%B8%AD.%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87_%E0%B8%88.%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88_%283%29.jpg/960px-%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%99%E0%B8%B4%E0%B8%A1%E0%B8%A1%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%AB%E0%B8%A1%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B9%8C_%E0%B8%AD.%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87_%E0%B8%88.%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%99%E0%B8%B4%E0%B8%A1%E0%B8%A1%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%AB%E0%B8%A1%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B9%8C_%E0%B8%AD.%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87_%E0%B8%88.%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88_%281%29.jpg/960px-%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%99%E0%B8%B4%E0%B8%A1%E0%B8%A1%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%AB%E0%B8%A1%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B9%8C_%E0%B8%AD.%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87_%E0%B8%88.%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "jing-jai-market",
      "zone": "Nimman & City Lifestyle",
      "zoneTh": "นิมมาน & ไลฟ์สไตล์ในเมือง",
      "name": {
        "th": "จริงใจมาร์เก็ต (ตลาดเกษตรอินทรีย์ & งานคราฟต์)",
        "en": "Jing Jai Farmers & Artisan Market",
        "zh": "真心市集（有机农夫与手作艺术集市）"
      },
      "duration": 75,
      "driveMins": 15,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ตลาดเช้าสุดร่มรื่นที่รวมสินค้าแฮนด์เมด เสื้อผ้าฝ้ายทอมือ ผักออร์แกนิก และดนตรีสดบรรยากาศอบอุ่น",
        "en": "Did you know? Chiang Mai's most charming tree-shaded weekend market for handmade crafts, organic produce, and live acoustic music.",
        "zh": "你知道吗？绿树成荫的文艺周末集市，汇集手工棉麻服饰、有机农产品与现场民谣音乐。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Chiang_mai_sunday_evening_market_01.jpg/960px-Chiang_mai_sunday_evening_market_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Chiang_Mai_sunday_evening_walking_street.jpg/960px-Chiang_Mai_sunday_evening_walking_street.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://upload.wikimedia.org/wikipedia/commons/b/b4/Sunday_night_market_in_Chiang_Mai.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Chiang_Mai_Sunday_Night_Market_2.jpg/960px-Chiang_Mai_Sunday_Night_Market_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Chiang_Mai_Sunday_Night_Market_3.jpg/960px-Chiang_Mai_Sunday_Night_Market_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "warorot-market",
      "zone": "Nimman & City Lifestyle",
      "zoneTh": "นิมมาน & ไลฟ์สไตล์ในเมือง",
      "name": {
        "th": "กาดหลวง (ตลาดวโรรส & ตรอกเล่าโจ๊ว)",
        "en": "Warorot Market (Kad Luang) & Flower Alley",
        "zh": "瓦洛洛市场（清迈百年老市集与花街）"
      },
      "duration": 60,
      "driveMins": 12,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ตลาดเก่าแก่ที่สุดของเชียงใหม่ แหล่งรวมไส้อั่ว แคบหมู ผลไม้อบแห้ง และตลาดดอกไม้สดริมแม่น้ำปิง",
        "en": "Did you know? Chiang Mai's oldest central market, famous for Northern sausages, dried fruits, and riverside flower stalls.",
        "zh": "你知道吗？清迈历史最悠久的百年市集，泰北香肠、果干与河畔鲜花街极具烟火气。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Kapi_chiang_mai_warorot_market_01.jpg/960px-Kapi_chiang_mai_warorot_market_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Avocados_Warorot_Chiang_Mai.jpg/960px-Avocados_Warorot_Chiang_Mai.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Talat_Warorot%2C_Chiang_Mai%2C_Thailand_%284245889349%29.jpg/960px-Talat_Warorot%2C_Chiang_Mai%2C_Thailand_%284245889349%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Warorot_Market_01.jpg/960px-Warorot_Market_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Warorot_Market_03.jpg/960px-Warorot_Market_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "tha-pae-gate",
      "zone": "Nimman & City Lifestyle",
      "zoneTh": "นิมมาน & ไลฟ์สไตล์ในเมือง",
      "name": {
        "th": "ประตูท่าแพ & ถนนคนเดินวันอาทิตย์",
        "en": "Tha Phae Gate & Old City Wall",
        "zh": "塔佩门与古城墙"
      },
      "duration": 45,
      "driveMins": 10,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? ประตูเมืองฝั่งตะวันออกอันเป็นสัญลักษณ์ของเชียงใหม่ จุดถ่ายรูปกำแพงอิฐโบราณและจุดเริ่มต้นถนนคนเดินวันอาทิตย์",
        "en": "Did you know? The iconic eastern gate of Chiang Mai's 13th-century moat wall and starting point of the Sunday Walking Street.",
        "zh": "你知道吗？13世纪清迈古城东门地标，也是周日夜市步行街的起点。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Eastern_Gate_of_Chiang_Mai.jpg/960px-Eastern_Gate_of_Chiang_Mai.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/20171105_Tha_Phae_Gate_Chiang_Mai_9784_DxO.jpg/960px-20171105_Tha_Phae_Gate_Chiang_Mai_9784_DxO.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Butea_monosperma_bij_Tha_Phae_Gate%2C_Chiang_Mai_P1040493a.jpg/960px-Butea_monosperma_bij_Tha_Phae_Gate%2C_Chiang_Mai_P1040493a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Tha_Phae_Gate_1.jpg/960px-Tha_Phae_Gate_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Tha_Phae_Gate_2.jpg/960px-Tha_Phae_Gate_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "klong-mae-kha",
      "zone": "Nimman & City Lifestyle",
      "zoneTh": "นิมมาน & ไลฟ์สไตล์ในเมือง",
      "name": {
        "th": "คลองแม่ข่า (แลนด์มาร์กสไตล์โอตารุ)",
        "en": "Klong Mae Kha Canal Walking Street",
        "zh": "湄卡运河日式风情步行街"
      },
      "duration": 60,
      "driveMins": 12,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": false,
      "fact": {
        "th": "รู้หรือไม่? คลองโบราณคู่เมืองเชียงใหม่ที่ได้รับการฟื้นฟูจนกลายเป็นถนนคนเดินริมคลองบรรยากาศอบอุ่นสไตล์ญี่ปุ่นช่วงเย็น",
        "en": "Did you know? A restored historic canal lined with wooden houses, lanterns, and local street-food stalls at dusk.",
        "zh": "你知道吗？焕然一新的历史古运河，傍晚灯笼亮起宛如日本小樽河畔步行街。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Khlong_Mae_Kha_bridge_2_IMG_20230225_171541.jpg/960px-Khlong_Mae_Kha_bridge_2_IMG_20230225_171541.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Khlong_Mae_Kha_bridge_Ragang_Rd_IMG_20230225_172728.jpg/960px-Khlong_Mae_Kha_bridge_Ragang_Rd_IMG_20230225_172728.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Khlong_Mae_Kha_bridge_1_IMG_20230225_172228.jpg/960px-Khlong_Mae_Kha_bridge_1_IMG_20230225_172228.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Khlong_Mae_Kha_bloemen_langs_het_water_IMG_20230225_170730a.jpg/960px-Khlong_Mae_Kha_bloemen_langs_het_water_IMG_20230225_170730a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Khlong_Mae_Kha_bloemen_langs_het_water_IMG_20230225_172105a.jpg/960px-Khlong_Mae_Kha_bloemen_langs_het_water_IMG_20230225_172105a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "chiang-rai-white-temple",
      "zone": "Chiang Rai Day Trip",
      "zoneTh": "เชียงราย (ไป-กลับ 1 วัน)",
      "name": {
        "th": "วัดร่องขุ่น เชียงราย (White Temple)",
        "en": "Wat Rong Khun (White Temple, Chiang Rai)",
        "zh": "清莱白庙（灵光寺）"
      },
      "duration": 75,
      "driveMins": 165,
      "feeThai": 0,
      "feeForeign": 200,
      "ethical": false,
      "farZone": true,
      "fact": {
        "th": "รู้หรือไม่? ผลงานศิลปะร่วมสมัยระดับโลกของ อ.เฉลิมชัย โฆษิตพิพัฒน์ ประดับกระจกสีเงินระยิบระยับสะท้อนแสงอาทิตย์ตระการตา",
        "en": "Did you know? Designed by National Artist Chalermchai Kositpipat, the White Temple sparkles with thousands of embedded mirrors.",
        "zh": "你知道吗？由泰国国宝级艺术家设计的白庙镶嵌着数万片镜面玻璃，阳光下璀璨夺目。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Wat_Rong_Khun-001.jpg/960px-Wat_Rong_Khun-001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Wat_Rong_Khun1.jpg/960px-Wat_Rong_Khun1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Wat_Rong_Khun_view.jpg/960px-Wat_Rong_Khun_view.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Wat_Rong_Khun_01.jpg/960px-Wat_Rong_Khun_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Wat_Rong_Khun_02.jpg/960px-Wat_Rong_Khun_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "chiang-rai-blue-temple",
      "zone": "Chiang Rai Day Trip",
      "zoneTh": "เชียงราย (ไป-กลับ 1 วัน)",
      "name": {
        "th": "วัดร่องเสือเต้น เชียงราย (Blue Temple)",
        "en": "Wat Rong Suea Ten (Blue Temple, Chiang Rai)",
        "zh": "清莱蓝庙（舞虎寺）"
      },
      "duration": 50,
      "driveMins": 185,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": true,
      "fact": {
        "th": "รู้หรือไม่? วิหารสีน้ำเงินทองอร่ามผลงานลูกศิษย์ อ.เฉลิมชัย ประดิษฐานพระพุทธรัชมงคลบดีตรีโลกนาถสีขาวมุกงดงาม",
        "en": "Did you know? Crafted in vivid sapphire blue and gold by a protege of the White Temple's artist, housing a pearl-white Buddha.",
        "zh": "你知道吗？由白庙艺术家弟子打造的宝石蓝金殿，内供奉温润如玉的白色大佛。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Wat_Rong_Suea_Ten_%28Blue_Temple%2C_Chiang_Rai%29_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%AA%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%95%E0%B9%89%E0%B8%99_%28October_2021%29_-_img_01.jpg/960px-Wat_Rong_Suea_Ten_%28Blue_Temple%2C_Chiang_Rai%29_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%AA%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%95%E0%B9%89%E0%B8%99_%28October_2021%29_-_img_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Wat_Rong_Suea_Ten_%28Blue_Temple%2C_Chiang_Rai%29_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%AA%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%95%E0%B9%89%E0%B8%99_%28October_2021%29_-_img_06.jpg/960px-Wat_Rong_Suea_Ten_%28Blue_Temple%2C_Chiang_Rai%29_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%AA%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%95%E0%B9%89%E0%B8%99_%28October_2021%29_-_img_06.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Wat_Rong_Suea_Ten_%28Blue_Temple%2C_Chiang_Rai%29_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%AA%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%95%E0%B9%89%E0%B8%99_%28October_2021%29_-_img_08.jpg/960px-Wat_Rong_Suea_Ten_%28Blue_Temple%2C_Chiang_Rai%29_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%AA%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%95%E0%B9%89%E0%B8%99_%28October_2021%29_-_img_08.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Wat_Rong_Suea_Ten_%28Blue_Temple%2C_Chiang_Rai%29_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%AA%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%95%E0%B9%89%E0%B8%99_%28October_2021%29_-_img_09.jpg/960px-Wat_Rong_Suea_Ten_%28Blue_Temple%2C_Chiang_Rai%29_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%AA%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%95%E0%B9%89%E0%B8%99_%28October_2021%29_-_img_09.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Wat_Rong_Suea_Ten_%28Blue_Temple%2C_Chiang_Rai%29_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%AA%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%95%E0%B9%89%E0%B8%99_%28October_2021%29_-_img_10.jpg/960px-Wat_Rong_Suea_Ten_%28Blue_Temple%2C_Chiang_Rai%29_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%AA%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%95%E0%B9%89%E0%B8%99_%28October_2021%29_-_img_10.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "baan-dam-museum",
      "zone": "Chiang Rai Day Trip",
      "zoneTh": "เชียงราย (ไป-กลับ 1 วัน)",
      "name": {
        "th": "พิพิธภัณฑ์บ้านดำ อ.ถวัลย์ ดัชนี",
        "en": "Baan Dam Museum (Black House)",
        "zh": "黑屋博物馆（泰国国家艺术家作品）"
      },
      "duration": 60,
      "driveMins": 195,
      "feeThai": 80,
      "feeForeign": 80,
      "ethical": false,
      "farZone": true,
      "fact": {
        "th": "รู้หรือไม่? กลุ่มเรือนไม้ล้านนาสีดำกว่า 40 หลังของ อ.ถวัลย์ ดัชนี ศิลปินแห่งชาติ จัดแสดงงานศิลปะและสถาปัตยกรรมอันทรงพลัง",
        "en": "Did you know? Over 40 dark-timber Lanna pavilions created by National Artist Thawan Duchanee housing dramatic art installations.",
        "zh": "你知道吗？由国宝级艺术家打造的40余座黑色兰纳木屋建筑群，充满震撼力与神秘艺术气息。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Baan_Dum_%28Black_House%29_-_By_Thawan_Duchanee_-_Chiang_Rai_-_Thailand_-_05_%2835262882356%29.jpg/960px-Baan_Dum_%28Black_House%29_-_By_Thawan_Duchanee_-_Chiang_Rai_-_Thailand_-_05_%2835262882356%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Baan_Dum_%28Black_House%29_-_By_Thawan_Duchanee_-_Chiang_Rai_-_Thailand_-_13_%2834459503044%29.jpg/960px-Baan_Dum_%28Black_House%29_-_By_Thawan_Duchanee_-_Chiang_Rai_-_Thailand_-_13_%2834459503044%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Baan_Dum_%28Black_House%29_-_By_Thawan_Duchanee_-_Chiang_Rai_-_Thailand_-_09_%2835262879896%29.jpg/960px-Baan_Dum_%28Black_House%29_-_By_Thawan_Duchanee_-_Chiang_Rai_-_Thailand_-_09_%2835262879896%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "mae-khachan-hotspring",
      "zone": "Chiang Rai Day Trip",
      "zoneTh": "เชียงราย (ไป-กลับ 1 วัน)",
      "name": {
        "th": "น้ำพุร้อนแม่ขะจาน (จุดแวะพักเส้นทางเชียงราย)",
        "en": "Mae Khachan Hot Spring Rest Stop",
        "zh": "湄卡赞温泉驿站（清莱沿途）"
      },
      "duration": 30,
      "driveMins": 90,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": true,
      "fact": {
        "th": "รู้หรือไม่? จุดแวะพักยอดนิยมครึ่งทางระหว่างเชียงใหม่-เชียงราย แช่เท้าผ่อนคลายและต้มไข่นกกระทาในบ่อน้ำพุร้อนธรรมชาติ",
        "en": "Did you know? A popular halfway rest stop on the Chiang Mai–Chiang Rai highway with natural geysers and foot-soak pools.",
        "zh": "你知道吗？清迈前往清莱途中的天然温泉驿站，可泡脚解乏并体验温泉煮蛋。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Vendedoras_ambulantes_en_Mae_Khachan_Hot_Spring%2C_Chiang_Rai%2C_Tailandia_%2837692100425%29.jpg/960px-Vendedoras_ambulantes_en_Mae_Khachan_Hot_Spring%2C_Chiang_Rai%2C_Tailandia_%2837692100425%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/%E0%B8%88%E0%B8%B1%E0%B8%87%E0%B8%AB%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A3%E0%B8%B2%E0%B8%A2_Hot_Sping_Chiangrai_By_HS3CMI_-_panoramio.jpg/960px-%E0%B8%88%E0%B8%B1%E0%B8%87%E0%B8%AB%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A3%E0%B8%B2%E0%B8%A2_Hot_Sping_Chiangrai_By_HS3CMI_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/%E0%B8%88%E0%B8%B1%E0%B8%87%E0%B8%AB%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A3%E0%B8%B2%E0%B8%A2_Hot_Sping_Chiangrai_By_HS3CMI_-_panoramio_-_CHAMRAT_CHAROENKHET.jpg/960px-%E0%B8%88%E0%B8%B1%E0%B8%87%E0%B8%AB%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A3%E0%B8%B2%E0%B8%A2_Hot_Sping_Chiangrai_By_HS3CMI_-_panoramio_-_CHAMRAT_CHAROENKHET.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Hot_Sping_Chiangrai_By_HS3CMI_-_panoramio_-_CHAMRAT_CHAROENKHET_%281%29.jpg/960px-Hot_Sping_Chiangrai_By_HS3CMI_-_panoramio_-_CHAMRAT_CHAROENKHET_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Hot_Sping_Chiangrai_By_HS3CMI_-_panoramio_-_CHAMRAT_CHAROENKHET_%2825%29.jpg/960px-Hot_Sping_Chiangrai_By_HS3CMI_-_panoramio_-_CHAMRAT_CHAROENKHET_%2825%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    },
    {
      "id": "singha-park-chiang-rai",
      "zone": "Chiang Rai Day Trip",
      "zoneTh": "เชียงราย (ไป-กลับ 1 วัน)",
      "name": {
        "th": "สิงห์ปาร์ค เชียงราย (ไร่ชา & ทุ่งดอกไม้)",
        "en": "Singha Park Chiang Rai Tea & Flower Farm",
        "zh": "清莱辛哈公园（茶园与花海农场）"
      },
      "duration": 75,
      "driveMins": 172,
      "feeThai": 0,
      "feeForeign": 0,
      "ethical": false,
      "farZone": true,
      "fact": {
        "th": "รู้หรือไม่? ไร่เกษตรเชิงท่องเที่ยวขนาดใหญ่ในเชียงราย ชมไร่ชาอู่หลง ทุ่งดอกคอสมอส สวนสัตว์มินิ และแลนด์มาร์กสิงห์สีทอง",
        "en": "Did you know? A vast scenic agro-park in Chiang Rai featuring oolong tea plantations, cosmos flower fields, and zip-lining.",
        "zh": "你知道吗？清莱大型生态观光农场，拥有翠绿乌龙茶园、波斯菊花海与金色狮子地标。"
      },
      "photos": [
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Singha_Park_Chiang_Rai.jpg/960px-Singha_Park_Chiang_Rai.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Singha_Park_International_Balloon_Fiesta_%28179502839%29.jpeg/960px-Singha_Park_International_Balloon_Fiesta_%28179502839%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/2014_0601_Mae_Salong_tea_plantations.jpg/960px-2014_0601_Mae_Salong_tea_plantations.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Choui_Fong_tea_plantation.jpg/960px-Choui_Fong_tea_plantation.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      ]
    }
  ],
  "reviews": [
    {
      "name": "Sarah M. (UK)",
      "rating": 5,
      "text": "Loved picking our own stops! No forced gem shops, real photos matched every place, and our SUV driver was super punctual."
    },
    {
      "name": "คุณธนพล & ครอบครัว (กทม.)",
      "rating": 5,
      "text": "สแกน QR หลังเบาะแล้วกดจัดทริปวันถัดไปได้เลย แยกฟาร์มแกะกับปราสาทดอกไม้บนม่อนแจ่มชัดเจน ราคากลางยุติธรรมมากครับ"
    },
    {
      "name": "Lin Wei (Shanghai)",
      "rating": 5,
      "text": "中文界面很方便，57个清迈景点任选，5-6人选SUV非常宽敞舒适！"
    }
  ]
};

window.OLD_CITY_COORDS = [18.7883, 98.9853];
window.SPOT_COORDS = {
  "wat-chedi-luang": [
    18.787,
    98.9866
  ],
  "wat-phra-singh": [
    18.7885,
    98.9815
  ],
  "wat-chiang-man": [
    18.7938,
    98.9891
  ],
  "wat-suan-dok": [
    18.7882,
    98.9677
  ],
  "wat-umong": [
    18.7834,
    98.9512
  ],
  "wat-pha-lat": [
    18.7995,
    98.9347
  ],
  "doi-suthep": [
    18.8049,
    98.9216
  ],
  "bhuping-palace": [
    18.8056,
    98.8981
  ],
  "doi-pui-hmong": [
    18.8147,
    98.8878
  ],
  "dara-pirom-palace": [
    18.9163,
    98.9439
  ],
  "i-love-flower-farm": [
    18.8965,
    98.9585
  ],
  "bai-orchid-butterfly": [
    18.9195,
    98.9261
  ],
  "fleur-cafe-eatery": [
    18.9125,
    98.9102
  ],
  "mae-sa-waterfall": [
    18.9061,
    98.8967
  ],
  "botanic-garden": [
    18.8982,
    98.8617
  ],
  "pong-yang-jungle": [
    18.9129,
    98.8398
  ],
  "mon-jam-sheep-farm": [
    18.9218,
    98.8315
  ],
  "mon-jam-flower-castle": [
    18.9285,
    98.8268
  ],
  "mon-jam": [
    18.9357,
    98.8226
  ],
  "dantevada": [
    19.1248,
    98.9438
  ],
  "wat-ban-den": [
    19.1528,
    98.9522
  ],
  "mae-ngad-dam": [
    19.1614,
    99.0419
  ],
  "buatong-waterfall": [
    19.0694,
    99.0793
  ],
  "ethical-elephant": [
    19.1981,
    98.8644
  ],
  "hinkong-tea-plantation": [
    19.1856,
    98.8388
  ],
  "chiang-dao-cave": [
    19.3937,
    98.9282
  ],
  "ban-na-lao-mai": [
    19.3736,
    98.8559
  ],
  "wat-phra-that-si-chom-thong": [
    18.4167,
    98.6789
  ],
  "wachirathan": [
    18.5417,
    98.5993
  ],
  "mae-klang-luang": [
    18.5387,
    98.5522
  ],
  "twin-royal-pagodas": [
    18.5536,
    98.4803
  ],
  "kew-mae-pan": [
    18.5567,
    98.4819
  ],
  "ang-ka-nature-trail": [
    18.5871,
    98.4859
  ],
  "doi-inthanon-summit": [
    18.588,
    98.4867
  ],
  "bo-sang-umbrella": [
    18.7689,
    99.0853
  ],
  "muang-on-cave": [
    18.7863,
    99.2378
  ],
  "san-kamphaeng-hotspring": [
    18.8147,
    99.2286
  ],
  "mae-kampong": [
    18.8655,
    99.3511
  ],
  "the-giant-chiangmai": [
    18.8878,
    99.3278
  ],
  "mae-kampong-waterfall": [
    18.8673,
    99.3589
  ],
  "kew-fin": [
    18.8594,
    99.3739
  ],
  "wat-phra-that-doi-kham": [
    18.7592,
    98.9183
  ],
  "royal-park-rajapruek": [
    18.7495,
    98.9261
  ],
  "night-safari": [
    18.7422,
    98.9175
  ],
  "baan-tawai": [
    18.6869,
    98.9472
  ],
  "grand-canyon-hang-dong": [
    18.6967,
    98.8936
  ],
  "ob-khan-national-park": [
    18.7244,
    98.8031
  ],
  "tha-pae-gate": [
    18.7878,
    98.9933
  ],
  "klong-mae-kha": [
    18.7797,
    98.9997
  ],
  "warorot-market": [
    18.7902,
    99.0008
  ],
  "jing-jai-market": [
    18.8058,
    98.9942
  ],
  "one-nimman": [
    18.8003,
    98.9678
  ],
  "mae-khachan-hotspring": [
    19.1157,
    99.4557
  ],
  "chiang-rai-white-temple": [
    19.8241,
    99.7629
  ],
  "singha-park-chiang-rai": [
    19.8519,
    99.744
  ],
  "chiang-rai-blue-temple": [
    19.9234,
    99.8414
  ],
  "baan-dam-museum": [
    19.9919,
    99.8608
  ]
};
