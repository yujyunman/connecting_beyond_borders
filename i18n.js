// Interface language switch: 中文 / English / ไทย.
// The page is written in Chinese. This file translates its text in place (text nodes and a few
// attributes) from a dictionary plus a few patterns, and keeps doing so as the page changes.
// Chinese originals are remembered, so switching back to 中文 restores them exactly.
(() => {
  const LANGS = ["zh", "en", "th"];
  // zh: [en, th]
  const D = {
    // ---- tap a train / car
    "熱氣球": ["Hot-air balloon", "บอลลูนอากาศร้อน"],
    "粉紅小火車": ["Pink train", "รถไฟสีชมพู"], "綠色小火車": ["Green train", "รถไฟสีเขียว"], "逆時針環島": ["Counter-clockwise loop", "วนทวนเข็มนาฬิกา"], "順時針環島": ["Clockwise loop", "วนตามเข็มนาฬิกา"], "小汽車": ["Little car", "รถเล็ก"],
    "正經過": ["Passing", "กำลังผ่าน"], "剛離開": ["Just left", "เพิ่งออกจาก"], "前往": ["Heading to", "ไปยัง"], "正開往": ["Driving to", "กำลังขับไป"], "搭上去": ["Hop on", "ขึ้นรถ"], "跟著它": ["Follow it", "ตามไป"], "下車": ["Get off", "ลงรถ"],
    "基隆": ["Keelung", "จีหลง"], "臺北": ["Taipei", "ไทเป"], "桃園": ["Taoyuan", "เถาหยวน"], "新竹": ["Hsinchu", "ซินจู๋"], "苗栗": ["Miaoli", "เหมียวลี่"], "臺中": ["Taichung", "ไถจง"], "彰化": ["Changhua", "จางฮั่ว"], "嘉義": ["Chiayi", "เจียอี้"], "臺南": ["Tainan", "ไถหนาน"], "高雄": ["Kaohsiung", "เกาสง"], "屏東": ["Pingtung", "ผิงตง"], "臺東": ["Taitung", "ไถตง"], "花蓮": ["Hualien", "ฮัวเหลียน"], "宜蘭": ["Yilan", "อี๋หลาน"],
    // ---- titles, header
    "新南向數位共學跨境合作計畫": ["New Southbound Cross-Border Digital Co-Learning Project", "โครงการความร่วมมือการเรียนรู้ดิจิทัลข้ามพรมแดนนโยบายมุ่งใต้ใหม่"],
    "新南向數位共學跨境合作計畫：11 所夥伴學校在台灣的位置": ["New Southbound Cross-Border Digital Co-Learning Project: where the 11 partner schools are in Taiwan", "โครงการความร่วมมือการเรียนรู้ดิจิทัลข้ามพรมแดนฯ: ที่ตั้งของมหาวิทยาลัยพันธมิตร 11 แห่งในไต้หวัน"],
    "點選校名進入該區域與學校展示": ["Tap a school name to visit its region and showcase", "แตะชื่อมหาวิทยาลัยเพื่อดูภูมิภาคและนิทรรศการ"],
    "← 回到全島": ["← Whole island", "← กลับสู่ภาพรวม"],
    "回到全島": ["Whole island", "กลับสู่ภาพรวม"],
    "依區域檢視": ["View by region", "ดูตามภูมิภาค"],
    "語言": ["Language", "ภาษา"],
    // ---- regions & places
    "北部": ["North", "ภาคเหนือ"], "竹苗": ["Hsinchu–Miaoli", "ซินจู๋–เหมียวลี่"], "中部": ["Central", "ภาคกลาง"], "南部": ["South", "ภาคใต้"], "東部": ["East", "ภาคตะวันออก"],
    "泰國": ["Thailand", "ประเทศไทย"], "越南": ["Vietnam", "เวียดนาม"], "澳洲": ["Australia", "ออสเตรเลีย"],
    "曼谷": ["Bangkok", "กรุงเทพฯ"], "河內": ["Hanoi", "ฮานอย"], "雪梨": ["Sydney", "ซิดนีย์"],
    "泰國（曼谷）": ["Thailand (Bangkok)", "ประเทศไทย (กรุงเทพฯ)"], "越南（河內）": ["Vietnam (Hanoi)", "เวียดนาม (ฮานอย)"], "澳洲（雪梨）": ["Australia (Sydney)", "ออสเตรเลีย (ซิดนีย์)"],
    "暹羅區": ["Siam", "สยาม"], "帕那空區": ["Phra Nakhon", "พระนคร"], "挽卿區": ["Bang Khen", "บางเขน"],
    "台灣": ["Taiwan", "ไต้หวัน"], "臺灣": ["Taiwan", "ไต้หวัน"],
    "新北市淡水區": ["Tamsui, New Taipei", "ตั้นสุ่ย นิวไทเป"], "基隆市中正區": ["Zhongzheng, Keelung", "จงเจิ้ง จีหลง"], "臺北市信義區": ["Xinyi, Taipei", "ซินอี้ ไทเป"],
    "新北市板橋區": ["Banqiao, New Taipei", "ปั่นเฉียว นิวไทเป"], "桃園市中壢區": ["Zhongli, Taoyuan", "จงลี่ เถาหยวน"], "新竹市東區": ["East District, Hsinchu", "เขตตะวันออก ซินจู๋"],
    "新竹市東區（光復校區）": ["East District, Hsinchu (Guangfu Campus)", "เขตตะวันออก ซินจู๋ (วิทยาเขตกวงฟู่)"], "宜蘭縣宜蘭市": ["Yilan City, Yilan", "เมืองอี๋หลาน อี๋หลาน"],
    "臺中市北區": ["North District, Taichung", "เขตเหนือ ไถจง"], "花蓮縣花蓮市": ["Hualien City, Hualien", "เมืองฮัวเหลียน ฮัวเหลียน"], "高雄市三民區": ["Sanmin, Kaohsiung", "ซานหมิน เกาสง"],
    // ---- schools
    "淡江大學": ["Tamkang University", "Tamkang University"], "國立臺灣海洋大學": ["National Taiwan Ocean University", "National Taiwan Ocean University"],
    "臺北醫學大學": ["Taipei Medical University", "Taipei Medical University"], "致理科技大學": ["Chihlee University of Technology", "Chihlee University of Technology"],
    "中原大學": ["Chung Yuan Christian University", "Chung Yuan Christian University"], "國立清華大學": ["National Tsing Hua University", "National Tsing Hua University"],
    "國立陽明交通大學": ["National Yang Ming Chiao Tung University", "National Yang Ming Chiao Tung University"], "國立宜蘭大學": ["National Ilan University", "National Ilan University"],
    "中國醫藥大學": ["China Medical University", "China Medical University"], "慈濟大學": ["Tzu Chi University", "Tzu Chi University"],
    "高雄醫學大學": ["Kaohsiung Medical University", "Kaohsiung Medical University"], "臺北市立大學": ["University of Taipei", "University of Taipei"],
    "朱拉隆功大學": ["Chulalongkorn University", "จุฬาลงกรณ์มหาวิทยาลัย"], "法政大學": ["Thammasat University", "มหาวิทยาลัยธรรมศาสตร์"], "農業大學": ["Kasetsart University", "มหาวิทยาลัยเกษตรศาสตร์"],
    "淡江": ["Tamkang", "Tamkang"], "海大": ["NTOU", "NTOU"], "北醫": ["TMU", "TMU"], "致理": ["Chihlee", "Chihlee"], "中原": ["CYCU", "CYCU"], "清大": ["NTHU", "NTHU"],
    "陽明交大": ["NYCU", "NYCU"], "宜大": ["NIU", "NIU"], "中國醫": ["CMU", "CMU"], "慈濟": ["TCU", "TCU"], "高醫": ["KMU", "KMU"],
    "朱拉隆功": ["Chula", "จุฬาฯ"],
    "淡江大學位於新北市淡水區，1950 年創校，為臺灣歷史悠久的私立綜合大學之一。": ["Tamkang University is in Tamsui, New Taipei. Founded in 1950, it is one of Taiwan's longest-established private comprehensive universities.", "Tamkang University ตั้งอยู่ที่ตั้นสุ่ย นิวไทเป ก่อตั้งในปี 1950 เป็นหนึ่งในมหาวิทยาลัยเอกชนที่เก่าแก่ที่สุดของไต้หวัน"],
    "致理科技大學位於新北市板橋區，1965 年創校，以商管、外語與應用設計教育為主。": ["Chihlee University of Technology is in Banqiao, New Taipei. Founded in 1965, it focuses on business, foreign languages and applied design.", "Chihlee University of Technology ตั้งอยู่ที่ปั่นเฉียว นิวไทเป ก่อตั้งในปี 1965 เน้นด้านบริหารธุรกิจ ภาษาต่างประเทศ และการออกแบบประยุกต์"],
    "臺北醫學大學位於臺北市信義區，1960 年創校，為醫學與健康科學領域的私立大學。": ["Taipei Medical University is in Xinyi, Taipei. Founded in 1960, it is a private university of medicine and health sciences.", "Taipei Medical University ตั้งอยู่ที่ซินอี้ ไทเป ก่อตั้งในปี 1960 เป็นมหาวิทยาลัยเอกชนด้านการแพทย์และวิทยาศาสตร์สุขภาพ"],
    "中原大學位於桃園市中壢區，1955 年創校，為私立綜合大學。": ["Chung Yuan Christian University is in Zhongli, Taoyuan. Founded in 1955, it is a private comprehensive university.", "Chung Yuan Christian University ตั้งอยู่ที่จงลี่ เถาหยวน ก่อตั้งในปี 1955 เป็นมหาวิทยาลัยเอกชน"],
    "國立陽明交通大學由國立陽明大學與國立交通大學於 2021 年合併成立，主要校區在新竹與臺北。": ["National Yang Ming Chiao Tung University was formed in 2021 by the merger of National Yang-Ming University and National Chiao Tung University. Its main campuses are in Hsinchu and Taipei.", "National Yang Ming Chiao Tung University ก่อตั้งในปี 2021 จากการรวม National Yang-Ming University กับ National Chiao Tung University วิทยาเขตหลักอยู่ที่ซินจู๋และไทเป"],
    "中國醫藥大學位於臺中市北區，1958 年創校，以中西醫學與醫藥相關教育著稱。": ["China Medical University is in North District, Taichung. Founded in 1958, it is known for Chinese and Western medicine and pharmacy education.", "China Medical University ตั้งอยู่ที่เขตเหนือ ไถจง ก่อตั้งในปี 1958 มีชื่อเสียงด้านการแพทย์แผนจีนและแผนปัจจุบัน"],
    "朱拉隆功大學位於泰國曼谷暹羅區，1917 年創校，是泰國最古老的大學。": ["Chulalongkorn University is in Siam, Bangkok. Founded in 1917, it is Thailand's oldest university.", "จุฬาลงกรณ์มหาวิทยาลัยตั้งอยู่ย่านสยาม กรุงเทพฯ ก่อตั้งในปี 1917 เป็นมหาวิทยาลัยที่เก่าแก่ที่สุดของประเทศไทย"],
    "法政大學（Thammasat University）1934 年創校，是泰國第二古老的大學。原始校區位於曼谷帕那空區的塔帕禪（Tha Phra Chan），另有巴吞他尼府的蘭實（Rangsit）等校區。": ["Thammasat University was founded in 1934 and is Thailand's second-oldest university. Its original campus is at Tha Phra Chan in Phra Nakhon, Bangkok, with other campuses including Rangsit in Pathum Thani.", "มหาวิทยาลัยธรรมศาสตร์ก่อตั้งในปี 1934 เป็นมหาวิทยาลัยที่เก่าแก่เป็นอันดับสองของประเทศไทย วิทยาเขตดั้งเดิมอยู่ที่ท่าพระจันทร์ เขตพระนคร กรุงเทพฯ และมีวิทยาเขตอื่น เช่น รังสิต จังหวัดปทุมธานี"],
    "農業大學（Kasetsart University）1943 年創校，是泰國第一所農業大學。主校區位於曼谷北部的挽卿（Bang Khen），全國另有多個分校區。": ["Kasetsart University was founded in 1943 as Thailand's first agricultural university. Its main campus is at Bang Khen in northern Bangkok, with several other campuses around the country.", "มหาวิทยาลัยเกษตรศาสตร์ก่อตั้งในปี 1943 เป็นมหาวิทยาลัยด้านการเกษตรแห่งแรกของประเทศไทย วิทยาเขตหลักอยู่ที่บางเขน กรุงเทพฯ และมีวิทยาเขตอื่นอีกหลายแห่งทั่วประเทศ"],
    "泰國是本計畫的跨境合作國家，合作夥伴有朱拉隆功大學、法政大學與農業大學。從桃園國際機場搭機飛往曼谷，航程約 4 小時。": ["Thailand is a cross-border partner country of this project, with partners Chulalongkorn University, Thammasat University and Kasetsart University. Flights from Taoyuan International Airport to Bangkok take about 4 hours.", "ประเทศไทยเป็นประเทศพันธมิตรของโครงการ โดยมีจุฬาลงกรณ์มหาวิทยาลัย มหาวิทยาลัยธรรมศาสตร์ และมหาวิทยาลัยเกษตรศาสตร์ เป็นพันธมิตร เที่ยวบินจากท่าอากาศยานนานาชาติเถาหยวนไปกรุงเทพฯ ใช้เวลาประมาณ 4 ชั่วโมง"],
    "。跨境合作內容由計畫辦公室補充。": [". Cross-border collaboration details will be added by the project office.", " รายละเอียดความร่วมมือจะเพิ่มเติมโดยสำนักงานโครงการ"],
    "（在臺建校）": ["(re-established in Taiwan)", "(ก่อตั้งใหม่ในไต้หวัน)"], "在臺建校": ["re-established in Taiwan", "ก่อตั้งใหม่ในไต้หวัน"], "前身": ["predecessor", "สถาบันเดิม"], "合校": ["merger", "การควบรวม"],
    // ---- airports & map
    "桃園國際機場": ["Taoyuan International Airport", "ท่าอากาศยานนานาชาติเถาหยวน"], "桃園機場": ["Taoyuan Airport", "สนามบินเถาหยวน"],
    "點我搭飛機出國": ["Tap to fly abroad", "แตะเพื่อบินไปต่างประเทศ"], "從桃園飛抵這裡": ["Flights from Taoyuan", "บินจากเถาหยวน"],
    "泰國・曼谷機場": ["Bangkok Airport, Thailand", "สนามบินกรุงเทพฯ"], "越南・河內機場": ["Hanoi Airport, Vietnam", "สนามบินฮานอย เวียดนาม"], "澳洲・雪梨機場": ["Sydney Airport, Australia", "สนามบินซิดนีย์ ออสเตรเลีย"],
    "機場": ["Airport", "สนามบิน"], "曼谷機場": ["Bangkok Airport", "สนามบินกรุงเทพฯ"], "河內機場": ["Hanoi Airport", "สนามบินฮานอย"], "雪梨機場": ["Sydney Airport", "สนามบินซิดนีย์"],
    "泰國機場": ["Thailand Airport", "สนามบินไทย"], "越南機場": ["Vietnam Airport", "สนามบินเวียดนาม"], "澳洲機場": ["Australia Airport", "สนามบินออสเตรเลีย"],
    "國道1號": ["Fwy 1", "ทางด่วน 1"], "國道2號": ["Fwy 2", "ทางด่วน 2"], "國道3號": ["Fwy 3", "ทางด่วน 3"], "國道5號": ["Fwy 5", "ทางด่วน 5"], "國道10號": ["Fwy 10", "ทางด่วน 10"],
    "國道 1 號": ["Freeway 1", "ทางด่วนหมายเลข 1"], "台2乙線": ["Hwy 2B", "ทางหลวง 2B"], "台9線（蘇花改）": ["Hwy 9 (Suhua)", "ทางหลวง 9 (ซูฮัว)"], "台2乙": ["2B", "2B"],
    "國1": ["F1", "F1"], "國2": ["F2", "F2"], "國3": ["F3", "F3"], "國5": ["F5", "F5"], "國10": ["F10", "F10"], "台9": ["9", "9"],
    "鯨魚": ["Whale", "วาฬ"], "鯊魚": ["Shark", "ฉลาม"], "海豚": ["Dolphin", "โลมา"],
    "🐋 噗～鯨魚向你打招呼！": ["🐋 Pfff~ the whale says hello!", "🐋 ฟู่~ วาฬทักทายคุณ!"], "🦈 鯊魚潛進海裡了！": ["🦈 The shark dived under!", "🦈 ฉลามดำน้ำลงไปแล้ว!"], "🐬 海豚跳起來跟你揮手！": ["🐬 The dolphin jumps up to wave at you!", "🐬 โลมากระโดดขึ้นมาโบกมือให้คุณ!"],
    // ---- bottom buttons
    "示意車流": ["Show traffic", "แสดงการจราจร"], "🏆 最佳策展票選": ["🏆 Best Showcase Vote", "🏆 โหวตนิทรรศการยอดเยี่ยม"], "最佳策展票選": ["Best Showcase Vote", "โหวตนิทรรศการยอดเยี่ยม"],
    "瀏覽統計": ["Visitor stats", "สถิติผู้เข้าชม"], "360° 環景": ["360° view", "มุมมอง 360°"],
    // ---- day / night chip
    "白天": ["Day", "กลางวัน"], "黃昏": ["Dusk", "เย็น"], "夜晚": ["Night", "กลางคืน"], "清晨": ["Dawn", "รุ่งเช้า"], "自動": ["Auto", "อัตโนมัติ"],
    "點一下切換": ["Tap to change", "แตะเพื่อเปลี่ยน"], "春天": ["Spring", "ฤดูใบไม้ผลิ"], "夏天": ["Summer", "ฤดูร้อน"], "秋天": ["Autumn", "ฤดูใบไม้ร่วง"], "冬天": ["Winter", "ฤดูหนาว"], "下雨": ["Rain", "ฝนตก"], "雷雨": ["Thunderstorm", "พายุฝนฟ้าคะนอง"],
    "依台灣日期與台北即時天氣變化，點一下可預覽": ["Follows the date in Taiwan and live Taipei weather. Tap to preview", "เปลี่ยนตามวันที่ในไต้หวันและสภาพอากาศไทเป แตะเพื่อดูตัวอย่าง"], "點一下可預覽不同時段": ["Tap to preview other times of day", "แตะเพื่อดูช่วงเวลาอื่น"],
    // ---- gate
    "攜手打造跨境數位共學": ["Building cross-border digital co-learning together", "ร่วมกันสร้างการเรียนรู้ดิจิทัลข้ามพรมแดน"], "所夥伴學校": ["partner schools", "มหาวิทยาลัยพันธมิตร"], "開場動畫": ["Opening animation", "แอนิเมชันเปิด"],
    "歡迎來到策展島": ["Welcome to Showcase Island", "ยินดีต้อนรับสู่เกาะนิทรรศการ"], "請輸入你的名字": ["Enter your name", "กรอกชื่อของคุณ"],
    "名字會顯示在你的車子上，正在瀏覽的人都看得到。": ["Your name appears on your car, and everyone browsing can see it.", "ชื่อของคุณจะแสดงบนรถ และทุกคนที่กำลังเข้าชมจะเห็น"],
    "名字會顯示在你的車子上。": ["Your name appears on your car.", "ชื่อของคุณจะแสดงบนรถ"],
    "例如：小明": ["e.g. Alex", "เช่น สมชาย"], "選擇車子顏色": ["Choose your car colour", "เลือกสีรถ"], "車子顏色": ["Car colour", "สีรถ"],
    "進入地圖": ["Enter the map", "เข้าสู่แผนที่"], "請先輸入名字喔！": ["Please enter a name first!", "กรุณากรอกชื่อก่อน!"],
    // ---- online panel
    "在線": ["Online", "ออนไลน์"], "目前在線": ["Online now", "ออนไลน์ตอนนี้"], "（你）": ["(you)", "(คุณ)"], "你": ["You", "คุณ"], "我": ["Me", "ฉัน"],
    "參觀中": ["Visiting", "กำลังเยี่ยมชม"], "前往": ["Heading to", "กำลังไป"], "位置": ["Location", "ตำแหน่ง"], "訪客": ["Visitor", "ผู้เยี่ยมชม"],
    // ---- school dialog
    "計畫簡介": ["About the Project", "เกี่ยวกับโครงการ"], "校園簡介": ["About", "เกี่ยวกับมหาวิทยาลัย"], "簡介": ["About", "ข้อมูล"],
    "展示計畫海報": ["Posters", "โปสเตอร์"], "影片展示": ["Videos", "วิดีโอ"], "活動照片": ["Photos", "ภาพกิจกรรม"], "新聞報導": ["News", "ข่าว"], "校園地圖": ["Campus map", "แผนที่วิทยาเขต"],
    "校徽": ["Emblem", "ตราสัญลักษณ์"], "更多": ["More", "เพิ่มเติม"], "可拖曳旋轉": ["Drag to spin", "ลากเพื่อหมุน"], "創校": ["Founded", "ก่อตั้ง"], "所在地": ["Location", "ที่ตั้ง"], "區域": ["Region", "ภูมิภาค"],
    "國家": ["Country", "ประเทศ"], "主要城市": ["Main city", "เมืองหลัก"], "航線": ["Route", "เส้นทางบิน"],
    "學校官網": ["School website", "เว็บไซต์มหาวิทยาลัย"], "學校官網 ↗": ["School website ↗", "เว็บไซต์มหาวิทยาลัย ↗"], "編輯簡介": ["Edit intro", "แก้ไขข้อมูล"], "儲存簡介": ["Save intro", "บันทึกข้อมูล"],
    "基本資料，詳細介紹請見學校官網。": ["Basic information only. See the school website for more.", "ข้อมูลพื้นฐาน ดูรายละเอียดเพิ่มเติมได้ที่เว็บไซต์มหาวิทยาลัย"],
    "聖誕節": ["Christmas", "คริสต์มาส"], "⏰ 票選已於 2027/1/10 截止，感謝大家的參與！": ["⏰ Voting closed on 10 Jan 2027. Thank you for taking part!", "⏰ การโหวตปิดแล้วเมื่อ 10 ม.ค. 2027 ขอบคุณที่ร่วมโหวต!"], "✅ 新南向數位共學跨境合作計畫・核定課程": ["✅ Approved courses · New Southbound Cross-Border Digital Co-Learning Project", "✅ รายวิชาที่ได้รับอนุมัติ · โครงการความร่วมมือการเรียนรู้ดิจิทัลข้ามพรมแดน"], "核定補助新製課程": ["Approved: newly developed courses", "รายวิชาใหม่ที่ได้รับการสนับสนุน"], "核定補助精進課程": ["Approved: course enhancement", "รายวิชาปรับปรุงที่ได้รับการสนับสนุน"], "聖誕音樂": ["Xmas music", "เพลงคริสต์มาส"], "播放或關閉聖誕背景音樂": ["Turn Christmas background music on or off", "เปิดหรือปิดเพลงคริสต์มาส"], "開": ["On", "เปิด"], "關": ["Off", "ปิด"], "背景音樂": ["Background music", "เพลงประกอบ"], "播放或關閉背景音樂": ["Turn background music on or off", "เปิดหรือปิดเพลงประกอบ"], "上一張": ["Previous", "ก่อนหน้า"], "下一張": ["Next", "ถัดไป"], "播放": ["Play", "เล่น"], "暫停": ["Pause", "หยุดชั่วคราว"], "開啟原圖": ["Open full image", "เปิดภาพเต็ม"], "IEC 2026｜第 17 屆 TCU 國際數位學習研討會（點我看介紹）": ["IEC 2026 | 17th TCU International e-Learning Conference (tap for details)", "IEC 2026 | การประชุม TCU International e-Learning ครั้งที่ 17 (แตะเพื่อดูรายละเอียด)"], "四面神（曼谷愛侶灣四面佛）": ["Four-faced Brahma (Erawan Shrine, Bangkok)", "พระพรหม (ศาลท้าวมหาพรหม เอราวัณ กรุงเทพฯ)"], "縮放平移": ["Pan & zoom", "ซูมและแพน"], "地區選單": ["Regions", "ภูมิภาค"], "選單": ["Menu", "เมนู"], "地區與功能": ["Regions & features", "ภูมิภาคและฟีเจอร์"], "功能": ["Features", "ฟีเจอร์"], "時間・季節天氣": ["Time, season & weather", "เวลา ฤดูกาล และอากาศ"], "在線訪客": ["Visitors online", "ผู้เข้าชมออนไลน์"], "在線人數": ["Visitors online", "ผู้เข้าชมออนไลน์"], "全部地圖": ["Whole map", "แผนที่ทั้งหมด"], "臺灣夥伴學校": ["Taiwan partner schools", "มหาวิทยาลัยพันธมิตรในไต้หวัน"], "海外合作大學": ["Partner universities abroad", "มหาวิทยาลัยพันธมิตรต่างประเทศ"], "使用說明": ["Guide", "วิธีใช้"], "翻頁": ["Page flip", "พลิกหน้า"], "切換換頁效果": ["Switch transition effect", "เปลี่ยนเอฟเฟกต์การเปลี่ยนภาพ"],
    "相關影片": ["Related video", "วิดีโอที่เกี่ยวข้อง"], "相關影片 ▶": ["Related video ▶", "วิดีโอที่เกี่ยวข้อง ▶"], "計畫海報": ["Project poster", "โปสเตอร์โครงการ"],
    "尚未上傳計畫海報": ["No posters yet", "ยังไม่มีโปสเตอร์"], "海報由計畫編輯者上傳後顯示於此。": ["Posters appear here once the project editors upload them.", "โปสเตอร์จะแสดงที่นี่เมื่อผู้แก้ไขโครงการอัปโหลด"],
    "上傳海報": ["Upload poster", "อัปโหลดโปสเตอร์"], "更換海報": ["Replace poster", "เปลี่ยนโปสเตอร์"],
    "影片清單": ["Video list", "รายการวิดีโอ"], "課程影片": ["Course video", "วิดีโอรายวิชา"], "外部影片": ["External video", "วิดีโอภายนอก"],
    "在 YouTube 觀看": ["Watch on YouTube", "ดูบน YouTube"], "在 YouTube 觀看 ↗": ["Watch on YouTube ↗", "ดูบน YouTube ↗"], "開啟影片": ["Open video", "เปิดวิดีโอ"], "開啟影片 ↗": ["Open video ↗", "เปิดวิดีโอ ↗"],
    "尚未加入課程影片": ["No videos yet", "ยังไม่มีวิดีโอ"], "課程影片由計畫編輯者上傳後可在此播放。": ["Videos can be played here once the project editors upload them.", "วิดีโอจะเล่นได้ที่นี่เมื่อผู้แก้ไขโครงการอัปโหลด"],
    "此影片放在外部平台，請在新分頁播放。": ["This video is hosted elsewhere. Please play it in a new tab.", "วิดีโอนี้อยู่บนแพลตฟอร์มภายนอก กรุณาเปิดในแท็บใหม่"],
    "尚無活動照片": ["No photos yet", "ยังไม่มีภาพกิจกรรม"], "閱讀完整報導": ["Read the full story", "อ่านข่าวฉบับเต็ม"], "閱讀完整報導 ↗": ["Read the full story ↗", "อ่านข่าวฉบับเต็ม ↗"],
    "在 Google 地圖開啟": ["Open in Google Maps", "เปิดใน Google Maps"], "在 Google 地圖開啟 ↗": ["Open in Google Maps ↗", "เปิดใน Google Maps ↗"],
    "校園平面圖由計畫編輯者上傳後顯示於此。": ["The campus map appears here once the project editors upload it.", "แผนที่วิทยาเขตจะแสดงที่นี่เมื่อผู้แก้ไขโครงการอัปโหลด"],
    "關閉": ["Close", "ปิด"], "語言 Language": ["Language", "ภาษา"],
    // ---- trip cut-scene
    "抵達！": ["Arrived!", "ถึงแล้ว!"], "跳過 ›": ["Skip ›", "ข้าม ›"], "跳過": ["Skip", "ข้าม"], "✈ 桃園國際機場": ["✈ Taoyuan International Airport", "✈ ท่าอากาศยานนานาชาติเถาหยวน"],
    "你已經在": ["You're already at", "คุณอยู่ที่"], "囉！": ["!", "แล้ว!"],
    "出發！開往桃園國際機場": ["Off we go! Driving to Taoyuan International Airport", "ออกเดินทาง! มุ่งหน้าสู่ท่าอากาศยานนานาชาติเถาหยวน"],
    "出發！經桃園國際機場前往": ["Off we go! Via Taoyuan International Airport to", "ออกเดินทาง! ผ่านท่าอากาศยานนานาชาติเถาหยวนไปยัง"], "出發！前往": ["Off we go! Heading to", "ออกเดินทาง! มุ่งหน้าสู่"],
    "從桃園國際機場出發": ["Departing from Taoyuan International Airport", "ออกจากท่าอากาศยานนานาชาติเถาหยวน"], "從桃園國際機場飛抵": ["Flying from Taoyuan International Airport to", "บินจากท่าอากาศยานนานาชาติเถาหยวนไปยัง"],
    // ---- flight dialog
    "選擇要飛往的國家": ["Choose a country to fly to", "เลือกประเทศปลายทาง"], "飛往": ["Fly to", "บินไป"], "飛": ["Fly", "บิน"],
    "。從桃園國際機場搭機前往，航程": [". Fly from Taoyuan International Airport; flight time", " บินจากท่าอากาศยานนานาชาติเถาหยวน ใช้เวลา"],
    // ---- airship / office
    "計畫辦公室": ["Project Office", "สำนักงานโครงการ"], "計畫辦公室 點我": ["Project Office · tap me", "สำนักงานโครงการ · แตะ"], "點我": ["tap me", "แตะ"],
    "計畫辦公室飛行船": ["Project Office airship", "เรือเหาะสำนักงานโครงการ"], "新南向數位共學跨境合作計畫辦公室": ["New Southbound Cross-Border Digital Co-Learning Project Office", "สำนักงานโครงการความร่วมมือการเรียนรู้ดิจิทัลข้ามพรมแดนฯ"],
    "送出表情": ["Send a reaction", "ส่งอีโมจิ"], "送出愛心": ["Send a heart", "ส่งหัวใจ"], "送出拍手": ["Send applause", "ส่งเสียงปรบมือ"], "送出慶祝": ["Send a celebration", "ส่งการฉลอง"],
    "🔥 地圖上學校周圍的光環就是人氣熱度：瀏覽次數加上得票數越多，光環越大、越亮、顏色越暖，閃爍也越快。": ["🔥 The glow around each school on the map shows its popularity: the more visits and votes, the bigger, brighter, warmer and faster-pulsing the glow.", "🔥 แสงรอบมหาวิทยาลัยบนแผนที่แสดงความนิยม ยิ่งมีผู้เข้าชมและคะแนนโหวตมาก แสงยิ่งใหญ่ สว่าง อบอุ่น และกะพริบเร็วขึ้น"],
    "教育部": ["Ministry of Education", "กระทรวงศึกษาธิการ"],
    "教育部標誌": ["Ministry of Education emblem", "ตราสัญลักษณ์กระทรวงศึกษาธิการ"], "中華民國教育部": ["Ministry of Education, Republic of China (Taiwan)", "กระทรวงศึกษาธิการ สาธารณรัฐจีน (ไต้หวัน)"],
    "中華民國教育部標誌": ["Emblem of the Ministry of Education, Republic of China (Taiwan)", "ตราสัญลักษณ์กระทรวงศึกษาธิการ สาธารณรัฐจีน (ไต้หวัน)"],
    "計畫資訊・搭飛行船參觀臺灣 11 校與泰國 3 校": ["Project info · Take the airship to 11 schools in Taiwan and 3 in Thailand", "ข้อมูลโครงการ · นั่งเรือเหาะชม 11 มหาวิทยาลัยในไต้หวันและ 3 แห่งในไทย"],
    "計畫資訊・搭飛行船參觀臺灣 11 校、泰國 3 校與海外三國": ["Project info · Take the airship to 11 schools in Taiwan, 3 in Thailand and three countries", "ข้อมูลโครงการ · นั่งเรือเหาะชม 11 มหาวิทยาลัยในไต้หวัน 3 แห่งในไทย และอีกสามประเทศ"],
    "計畫說明": ["About the project", "คำอธิบายโครงการ"], "計畫目標": ["Goals", "เป้าหมาย"], "計畫期程": ["Project period", "ระยะเวลาโครงการ"], "計畫主持人": ["Principal investigators", "หัวหน้าโครงการ"],
    "總主持人": ["Principal Investigator", "หัวหน้าโครงการหลัก"], "子一計畫主持人": ["Subproject 1 PI", "หัวหน้าโครงการย่อยที่ 1"], "子二計畫主持人": ["Subproject 2 PI", "หัวหน้าโครงการย่อยที่ 2"],
    "黃育綸": ["Huang Yu-Lun", "Huang Yu-Lun"], "黃朝曦": ["Huang Chao-Hsi", "Huang Chao-Hsi"], "胡詠翔": ["Hu Yung-Hsiang", "Hu Yung-Hsiang"],
    "聯絡方式": ["Contact", "ช่องทางติดต่อ"], "計畫網站": ["Project website", "เว็บไซต์โครงการ"], "計畫網站 ↗": ["Project website ↗", "เว็บไซต์โครงการ ↗"], "編輯計畫資訊": ["Edit project info", "แก้ไขข้อมูลโครงการ"],
    "自 115 年 3 月 1 日至 117 年 2 月 28 日止": ["1 March 2026 – 28 February 2028", "1 มีนาคม 2026 – 28 กุมภาพันธ์ 2028"],
    "搭飛行船參觀": ["Airship tour", "นั่งเรือเหาะชม"], "全部導覽開始！": ["The full tour begins!", "เริ่มทัวร์ทั้งหมด!"], "導覽中": ["Touring", "กำลังทัวร์"], "導覽中・點我停止": ["Touring · tap to stop", "กำลังทัวร์ · แตะเพื่อหยุด"],
    "點我停止": ["tap to stop", "แตะเพื่อหยุด"], "已停止導覽": ["Tour stopped", "หยุดทัวร์แล้ว"], "導覽結束，謝謝搭乘！": ["Tour finished. Thanks for flying with us!", "จบทัวร์แล้ว ขอบคุณที่ร่วมเดินทาง!"],
    "飛行船出發！前往": ["The airship is off! Heading to", "เรือเหาะออกเดินทาง! มุ่งหน้าสู่"],
    // ---- stats
    "線上人數與各校點擊次數": ["People online and clicks per school", "จำนวนผู้ออนไลน์และจำนวนคลิกแต่ละมหาวิทยาลัย"], "累計到訪人數": ["Total visitors", "ผู้เข้าชมทั้งหมด"], "今日到訪": ["Visitors today", "ผู้เข้าชมวันนี้"],
    "最高同時在線": ["Peak online at once", "ออนไลน์พร้อมกันสูงสุด"],
    "統計會即時更新。每位瀏覽者各自記錄，只存次數，不存名字。": ["Stats update live. Each visitor is counted separately; only counts are stored, never names.", "สถิติอัปเดตแบบเรียลไทม์ บันทึกเฉพาะจำนวน ไม่บันทึกชื่อ"],
    "所有訪客都會被記錄（每個瀏覽器算一位訪客）。": ["Every visitor is counted (each browser counts as one visitor).", "ผู้เข้าชมทุกคนจะถูกนับ (หนึ่งเบราว์เซอร์นับเป็นหนึ่งคน)"],
    "目前只顯示你這次的點擊。": ["Showing only your clicks from this visit.", "แสดงเฉพาะการคลิกของคุณในครั้งนี้"],
    "目前無法連上統計資料，只顯示你這次的點擊。": ["Can't reach the stats right now; showing only your clicks from this visit.", "ไม่สามารถเชื่อมต่อสถิติได้ แสดงเฉพาะการคลิกของคุณในครั้งนี้"],
    "這個版本是靜態網站，不會跨瀏覽者記錄統計。": ["This is a static version and doesn't record stats across visitors.", "เวอร์ชันนี้เป็นเว็บไซต์แบบคงที่ ไม่บันทึกสถิติข้ามผู้เข้าชม"],
    "只有登入 Claude、且有參與權限的瀏覽者會被記錄；未登入或僅能檢視的訪客不會列入。": ["Only visitors signed in to Claude with access are counted.", "นับเฉพาะผู้ที่ลงชื่อเข้าใช้ Claude และมีสิทธิ์เข้าร่วม"],
    // ---- vote
    "11 所夥伴學校・一人一票": ["11 partner schools · one vote each", "มหาวิทยาลัยพันธมิตร 11 แห่ง · คนละหนึ่งเสียง"],
    "看完各校的策展海報與影片後，選出你心中最佳策展內容的學校。": ["After viewing each school's posters and videos, choose the school with the best showcase.", "หลังจากชมโปสเตอร์และวิดีโอของแต่ละมหาวิทยาลัยแล้ว เลือกมหาวิทยาลัยที่มีนิทรรศการดีที่สุด"],
    "每人限投一票，投出後無法更改。": ["One vote per person; it can't be changed once cast.", "คนละหนึ่งเสียง และเปลี่ยนไม่ได้หลังโหวต"],
    "🏆 你已投票給": ["🏆 You voted for", "🏆 คุณโหวตให้"], "，謝謝你的參與！": [". Thanks for taking part!", " ขอบคุณที่ร่วมโหวต!"],
    "正在連線票選資料，請稍候再試。": ["Connecting to the vote data. Please try again shortly.", "กำลังเชื่อมต่อข้อมูลการโหวต กรุณาลองใหม่อีกครั้ง"], "這個版本無法投票。": ["Voting isn't available in this version.", "เวอร์ชันนี้ไม่สามารถโหวตได้"],
    "投他一票": ["Vote", "โหวต"], "確定投票": ["Confirm vote", "ยืนยันการโหวต"], "取消": ["Cancel", "ยกเลิก"], "✓ 我的一票": ["✓ My vote", "✓ เสียงของฉัน"], "你的一票": ["Your vote", "เสียงของคุณ"],
    "看策展內容 ›": ["View showcase ›", "ดูนิทรรศการ ›"], "投票成功！感謝你的一票 🏆": ["Vote recorded! Thank you 🏆", "โหวตสำเร็จ! ขอบคุณ 🏆"], "投票沒有成功，請稍後再試": ["The vote didn't go through. Please try again later.", "โหวตไม่สำเร็จ กรุณาลองใหม่ภายหลัง"],
    "每個瀏覽器可投一票，票數只記錄學校，不記錄名字。": ["Each browser can vote once. Only the school is recorded, not your name.", "หนึ่งเบราว์เซอร์โหวตได้หนึ่งครั้ง บันทึกเฉพาะมหาวิทยาลัย ไม่บันทึกชื่อ"],
    // ---- 360 view
    "← 回到地圖": ["← Back to map", "← กลับสู่แผนที่"], "拖曳旋轉・滾輪或雙指縮放・點校名看展示": ["Drag to rotate · scroll or pinch to zoom · tap a school to view", "ลากเพื่อหมุน · เลื่อนหรือจีบนิ้วเพื่อซูม · แตะชื่อมหาวิทยาลัยเพื่อดู"],
    "自動旋轉": ["Auto-rotate", "หมุนอัตโนมัติ"], "俯視": ["Top view", "มุมบน"], "重設視角": ["Reset view", "รีเซ็ตมุมมอง"], "此瀏覽器無法開啟 360° 環景": ["This browser can't open the 360° view", "เบราว์เซอร์นี้เปิดมุมมอง 360° ไม่ได้"],
    "360° 環景": ["360° view", "มุมมอง 360°"],
    // ---- editing (editors only)
    "上傳中": ["Uploading", "กำลังอัปโหลด"], "儲存中": ["Saving", "กำลังบันทึก"], "儲存": ["Save", "บันทึก"], "移除": ["Remove", "ลบ"],
    "已上傳。": ["Uploaded.", "อัปโหลดแล้ว"], "已儲存。": ["Saved.", "บันทึกแล้ว"], "已加入。": ["Added.", "เพิ่มแล้ว"], "已更新。": ["Updated.", "อัปเดตแล้ว"], "已移除。": ["Removed.", "ลบแล้ว"],
    "上傳失敗，請稍後再試。": ["Upload failed. Please try again later.", "อัปโหลดไม่สำเร็จ กรุณาลองใหม่"], "儲存失敗，請稍後再試。": ["Saving failed. Please try again later.", "บันทึกไม่สำเร็จ กรุณาลองใหม่"],
    "移除失敗，請稍後再試。": ["Removing failed. Please try again later.", "ลบไม่สำเร็จ กรุณาลองใหม่"], "儲存失敗，請確認你是編輯者。": ["Saving failed. Please check that you are an editor.", "บันทึกไม่สำเร็จ กรุณาตรวจสอบว่าคุณเป็นผู้แก้ไข"],
  };
  const LANG_NAMES = { zh: "中文", en: "English", th: "ไทย" };
  let lang = "zh";
  try { lang = LANGS.includes(localStorage.getItem("nsb-ui-lang")) ? localStorage.getItem("nsb-ui-lang") : "zh"; } catch {}
  const idx = () => (lang === "en" ? 0 : 1);
  const CN = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
  const word = (s) => { const k = s.trim(); return D[k] ? D[k][idx()] : null; };
  const both = (en, th) => (lang === "en" ? en : th);
  // patterned strings; sub() translates a piece or returns it unchanged
  const sub = (s) => tr(s) ?? s;
  const RULES = [
    [/^(\d+) 校$/, (m) => both(`${m[1]} ${m[1] === "1" ? "school" : "schools"}`, `${m[1]} แห่ง`)],
    [/^在線 (\d+) 人$/, (m) => both(`${m[1]} online`, `ออนไลน์ ${m[1]} คน`)],
    [/^(\d+) 所夥伴學校$/, (m) => both(`${m[1]} partner schools`, `มหาวิทยาลัยพันธมิตร ${m[1]} แห่ง`)],
    [/^(\d+) 所夥伴大學$/, (m) => both(`${m[1]} partner universities`, `มหาวิทยาลัยพันธมิตร ${m[1]} แห่ง`)],
    [/^(晴朗|多雲|有霧|下雨|雷雨|下雪)( -?\d+°C)?$/, (m) => { const W = { 晴朗: ["Clear", "แจ่มใส"], 多雲: ["Cloudy", "มีเมฆ"], 有霧: ["Foggy", "มีหมอก"], 下雨: ["Rain", "ฝนตก"], 雷雨: ["Thunderstorm", "พายุฝนฟ้าคะนอง"], 下雪: ["Snow", "หิมะตก"] }[m[1]]; return both(W[0] + (m[2] || ""), W[1] + (m[2] || "")); }],
    [/^台灣 (\d\d:\d\d)$/, (m) => both(`Taiwan ${m[1]}`, `ไต้หวัน ${m[1]}`)],
    [/^約 (\d+) 小時$/, (m) => both(`about ${m[1]} hours`, `ประมาณ ${m[1]} ชั่วโมง`)],
    [/^(\d{4})（(.+)）$/, (m) => `${m[1]} (${sub(m[2])})`],
    [/^前往 (.+)$/, (m) => both(`To ${sub(m[1])}`, `ไปยัง ${sub(m[1])}`)],
    [/^▶ (.+)$/, (m) => `▶ ${sub(m[1])}`],
    [/^(.+)機場$/, (m) => (word(m[1]) ? both(`${word(m[1])} Airport`, `สนามบิน${word(m[1])}`) : null)],
    [/^桃園—(.+)$/, (m) => both(`Taoyuan – ${sub(m[1])}`, `เถาหยวน – ${sub(m[1])}`)],
    [/^(\d[\d,]*) 票$/, (m) => both(`${m[1]} ${m[1] === "1" ? "vote" : "votes"}`, `${m[1]} เสียง`)],
    [/^目前共 (\d[\d,]*) 票$/, (m) => both(`${m[1]} votes so far`, `รวม ${m[1]} เสียง`)],
    [/^即時更新$/, () => both("live", "อัปเดตสด")],
    [/^海報([一二三四五六七八九十]+)｜(.*)$/, (m) => both(`Poster ${CN[m[1]] || m[1]} | `, `โปสเตอร์ ${CN[m[1]] || m[1]} | `) + m[2]],
    [/^(.+) 的卡通大頭貼$/, (m) => both(`Cartoon portrait of ${sub(m[1])}`, `ภาพการ์ตูนของ ${sub(m[1])}`)],
    [/^(.+)校徽$/, (m) => (word(m[1]) ? both(`${word(m[1])} emblem`, `ตราสัญลักษณ์ ${word(m[1])}`) : null)],
    [/^各校點擊次數・共 ([\d,]+) 次$/, (m) => both(`Clicks per school · ${m[1]} total`, `จำนวนคลิกแต่ละมหาวิทยาลัย · รวม ${m[1]} ครั้ง`)],
    [/^([\d,]+) 次$/, (m) => both(`${m[1]} clicks`, `${m[1]} ครั้ง`)],
    [/^飛往(.+)$/, (m) => both(`Fly to ${sub(m[1])}`, `บินไป${sub(m[1])}`)],
    [/^從桃園國際機場飛抵(.+)$/, (m) => both(`Fly here from Taoyuan to ${sub(m[1])}`, `บินจากเถาหยวนถึง${sub(m[1])}`)],
    [/^(.+)（預覽）$/, (m) => (word(m[1]) ? both(`${word(m[1])} (preview)`, `${word(m[1])} (ตัวอย่าง)`) : null)],
    [/^全部導覽（(\d+) 站）$/, (m) => both(`Full tour (${m[1]} stops)`, `ทัวร์ทั้งหมด (${m[1]} จุด)`)],
    [/^(.+?) (\d+)$/, (m) => (word(m[1]) ? `${word(m[1])} ${m[2]}` : null)],
  ];
  function tr(s) {
    if (lang === "zh") return null;
    const lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0], k = s.trim();
    if (!k || !/[\u3000-\u9fff\uff00-\uffef]/.test(k)) return null;
    let out = word(k);
    if (out == null) for (const [re, fn] of RULES) { const m = k.match(re); if (m) { out = fn(m); if (out != null) break; } }
    if (out == null) { // symbols around a known phrase: "← 上一張", "開啟原圖 ↗", "❚❚ 暫停"
      const m = k.match(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}）」]*)$/u);
      if (m && (m[1] || m[3]) && m[2]) { const c = word(m[2]); if (c != null) out = m[1] + c + m[3]; }
    }
    if (out == null && /。./.test(k)) { // several sentences
      const ss = k.match(/[^。]+。?/g), parts = ss.map((x) => tr(x));
      if (parts.every((x) => x != null)) out = parts.map((x) => x.trim()).join(" ");
    }
    if (out == null && k.includes("，") && !k.endsWith("，")) { // "School，City" labels
      const parts = k.split("，").map((p) => tr(p));
      if (parts.every((p) => p != null)) out = parts.map((p) => p.trim()).join(", ");
    }
    if (out == null && k.includes("・")) { // "北部・基隆市中正區" → translate each part
      const parts = k.split("・").map((p) => tr(p) ?? (/[\u3400-\u9fff]/.test(p) ? null : p));
      if (parts.every((p) => p != null)) out = parts.map((p) => p.trim()).join(" · ");
    }
    return out == null ? null : lead + out + tail;
  }
  // ---- applying to the page
  const ORIG = new WeakMap(), LAST = new WeakMap(), AORIG = new WeakMap(), ATTRS = ["aria-label", "title", "placeholder", "alt"];
  const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "NOSCRIPT"]);
  function doText(n) {
    if (LAST.get(n) !== n.data) ORIG.set(n, n.data); // the page changed it: that's the new original
    const o = ORIG.get(n), out = lang === "zh" ? o : tr(o) ?? o;
    if (out !== n.data) n.data = out;
    LAST.set(n, out);
  }
  function doAttrs(el) {
    let a = AORIG.get(el);
    for (const at of ATTRS) {
      if (!el.hasAttribute || !el.hasAttribute(at)) continue;
      const v = el.getAttribute(at);
      if (!a) AORIG.set(el, (a = {}));
      if (!a[at] || (a[at].last !== v)) a[at] = { o: v, last: v };
      const out = lang === "zh" ? a[at].o : tr(a[at].o) ?? a[at].o;
      if (out !== v) el.setAttribute(at, out);
      a[at].last = out;
    }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (!SKIP.has(root.parentNode && root.parentNode.nodeName)) doText(root); return; }
    if (root.nodeType !== 1 || SKIP.has(root.nodeName)) return;
    doAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, { acceptNode: (n) => (SKIP.has(n.nodeName) || (n.nodeType === 3 && n.parentNode && SKIP.has(n.parentNode.nodeName)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    let n; while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
  }
  let titleO = null;
  function all() {
    walk(document.body);
    if (titleO == null) titleO = document.title;
    document.title = lang === "zh" ? titleO : tr(titleO) ?? titleO;
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang;
  }
  let busy = false;
  const mo = new MutationObserver((list) => {
    if (busy) return; busy = true;
    try {
      for (const m of list) {
        if (m.type === "characterData") doText(m.target);
        else if (m.type === "attributes") doAttrs(m.target);
        else m.addedNodes.forEach(walk);
      }
    } finally { busy = false; }
  });
  // ---- switcher
  function ui() {
    const box = document.createElement("div");
    box.id = "langSw"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Language / 語言 / ภาษา");
    box.innerHTML = LANGS.map((l) => `<button type="button" data-l="${l}" lang="${l === "zh" ? "zh-Hant" : l}">${l === "zh" ? "中" : l === "en" ? "EN" : "ไทย"}</button>`).join("");
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-l]"); if (b) set(b.dataset.l); });
    document.body.appendChild(box);
    const css = document.createElement("style");
    css.textContent = `#langSw{position:fixed;right:calc(max(2vw,12px) + min(260px,44vw) + 10px);top:max(2.4vh,12px);z-index:25;display:flex;gap:2px;padding:3px;background:var(--card,#fff);border:2px solid #fff;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,.14)}
#langSw button{border:0;background:none;color:var(--ink,#4a3b5c);border-radius:999px;min-width:40px;min-height:32px;padding:0 10px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
#langSw button[aria-pressed=true]{background:var(--accent,#ff7aa2);color:#fff}
@media(max-width:700px){#langSw{top:max(1.6vh,8px);right:max(2vw,8px)}#langSw button{min-width:34px;padding:0 7px;font-size:12px}header h1{margin-right:124px}}`;
    document.head.appendChild(css);
    mark();
  }
  const mark = () => document.querySelectorAll("#langSw [data-l]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === lang));
  function set(l) {
    if (!LANGS.includes(l) || l === lang) return;
    lang = l; try { localStorage.setItem("nsb-ui-lang", l); } catch {}
    mark(); busy = true; try { all(); } finally { busy = false; }
    window.dispatchEvent(new CustomEvent("nsb-lang", { detail: l }));
  }
  window.I18N = { get lang() { return lang; }, set, t: (s) => tr(s) ?? s, names: LANG_NAMES };
  function start() {
    ui(); busy = true; try { all(); } finally { busy = false; }
    mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
