const cityData = {
  tokyo: {
    name: "东京",
    vibe: "轻松城市探索",
    spots: [
      ["代官山街区漫步", "culture", "书店、设计小店与安静咖啡馆串联，适合抵达后的低强度探索。"],
      ["筑地外市场早午餐", "food", "用海鲜饭、玉子烧和季节小吃开启一天，路线紧凑不绕路。"],
      ["明治神宫与表参道", "culture", "从森林参道切换到城市橱窗，节奏平衡。"],
      ["隅田川夜景散步", "nature", "傍晚沿河看桥梁和晴空塔，适合安排在晚餐后。"],
      ["吉祥寺与井之头公园", "nature", "公园、杂货店和居酒屋组成半日慢游路线。"]
    ],
    plan: [
      ["09:30", "抵达与酒店周边熟悉", "办理入住前先寄存行李，确认交通卡与常用线路。"],
      ["12:00", "筑地外市场早午餐", "集中完成第一餐与小吃采样，避免下午排队。"],
      ["15:00", "银座至丸之内步行", "把购物、建筑和咖啡休息放在同一片区。"],
      ["19:00", "隅田川夜景", "晚餐后沿河散步，收尾不赶路。"]
    ]
  },
  seoul: {
    name: "首尔",
    vibe: "潮流街区与古宫",
    spots: [
      ["景福宫与北村", "culture", "古宫、韩屋街和茶馆组成经典半日线。"],
      ["乙支路小店巡游", "food", "老店餐馆、咖啡和独立酒吧密度高。"],
      ["汉江日落骑行", "nature", "轻松骑行或野餐，适合天气好的下午。"],
      ["圣水洞设计路线", "culture", "买手店、展览和仓库改造空间集中。"],
      ["广藏市场", "food", "绿豆煎饼、紫菜包饭和生拌牛肉一次完成。"]
    ],
    plan: [
      ["10:00", "景福宫与北村", "用上午光线完成古宫与韩屋街。"],
      ["13:00", "广藏市场午餐", "选择摊位小吃，控制时间和预算。"],
      ["16:00", "圣水洞设计路线", "安排咖啡、展览和店铺浏览。"],
      ["20:00", "乙支路晚餐", "以餐馆和酒吧作为夜间主线。"]
    ]
  },
  bangkok: {
    name: "曼谷",
    vibe: "寺庙、美食与河岸",
    spots: [
      ["大皇宫与卧佛寺", "culture", "经典地标集中，建议清晨避开高温。"],
      ["老城街边小吃", "food", "把米粉、烤串和甜品组合成步行路线。"],
      ["湄南河船行", "nature", "用公共船串联河岸景点，视野开阔。"],
      ["暹罗商圈", "culture", "商场、设计店和空调休息点充足。"],
      ["夜市晚餐", "food", "适合把购物和晚餐放在同一区域。"]
    ],
    plan: [
      ["08:30", "大皇宫与卧佛寺", "早出发减少排队和暴晒。"],
      ["12:30", "老城午餐", "选择靠近码头的小吃路线。"],
      ["15:00", "湄南河船行", "用水上交通降低跨区疲劳。"],
      ["19:30", "夜市晚餐", "晚间集中吃饭、采购和回程。"]
    ]
  },
  lisbon: {
    name: "里斯本",
    vibe: "坡城电车与海风",
    spots: [
      ["阿尔法玛街区", "culture", "坡道、观景台和老城巷道适合慢走。"],
      ["贝伦蛋挞路线", "food", "把修道院、塔和蛋挞店串成半日线。"],
      ["辛特拉一日往返", "nature", "宫殿、山路和海岸视野适合完整一天。"],
      ["LX Factory", "culture", "书店、餐厅和创意空间集中。"],
      ["海鲜晚餐", "food", "用烤鱼、蛤蜊和绿酒收尾。"]
    ],
    plan: [
      ["09:30", "阿尔法玛街区", "从高处观景台向下走，减少爬坡。"],
      ["12:30", "海鲜午餐", "安排在老城边缘，方便继续移动。"],
      ["15:00", "贝伦半日线", "修道院、河岸和蛋挞店顺路完成。"],
      ["19:30", "LX Factory 晚餐", "用创意园区完成餐饮和小店浏览。"]
    ]
  },
  kkkl: {
    name: "亚庇 + 吉隆坡",
    vibe: "海岛、雨林、市集与城市街区",
    spots: [
      ["加雅街周日市集", "culture", "亚庇老城本地人周末会逛的市集，适合买小吃、手作和咖啡。", "https://commons.wikimedia.org/wiki/Special:FilePath/KotaKinabalu%20Sabah%20Gaya-Street-Sunday-Market-12.jpg?width=900"],
      ["丹绒亚路海滩日落", "nature", "亚庇最经典的傍晚活动，本地家庭和游客都会去看日落。", "https://commons.wikimedia.org/wiki/Special:FilePath/Tanjung_Aru_beach_sunset_view.jpg?width=900"],
      ["沙巴州立清真寺与水上清真寺", "culture", "把城市地标和拍照点安排在同一日上午，移动成本低。", "https://commons.wikimedia.org/wiki/Special:FilePath/Kota%20Kinabalu%20city%20Mosque.jpg?width=900"],
      ["东姑阿都拉曼海洋公园跳岛", "nature", "从市区码头出发，选马奴干、沙比或马穆迪岛做轻量海岛日。", "https://commons.wikimedia.org/wiki/Special:FilePath/KKseaisland.jpg?width=900"],
      ["亚庇海鲜夜市", "food", "晚间本地烟火气集中，适合吃烤鱼、老虎虾和椰子饮品。", "https://commons.wikimedia.org/wiki/Special:FilePath/KK%20Night%20Market,%20Malaysia,%20May%202024.jpg?width=900"],
      ["Kampung Baru 夜间美食", "food", "吉隆坡本地马来食街，适合吃椰浆饭、沙爹和烤鸡。", "https://commons.wikimedia.org/wiki/Special:FilePath/Kampung_Baru,_Kuala_Lumpur.jpg?width=900"],
      ["Taman Tugu 森林步道", "nature", "市中心附近的绿地步道，适合上午避开商场路线。", "https://commons.wikimedia.org/wiki/Special:FilePath/KL%20Forest%20Eco%20Park.jpg?width=900"],
      ["REXKL 与茨厂街", "culture", "本地年轻人常去的书店、展览、咖啡和创意餐饮集合区。", "https://commons.wikimedia.org/wiki/Special:FilePath/Petaling_Street,_Kuala_Lumpur.jpg?width=900"]
    ],
    restaurants: [
      ["Volcano Waterfront Kota Kinabalu", "亚庇 · 公开榜单显示 5.0 候选；适合晚间饮品和海滨氛围，Google Maps 需现场确认。", "https://www.google.com/maps/search/?api=1&query=Volcano%20Waterfront%20Kota%20Kinabalu"],
      ["Kk Garden Seafood Sedco", "亚庇 · 公开榜单显示 5.0 候选；海鲜方向，靠近夜市动线，Google Maps 需现场确认。", "https://www.google.com/maps/search/?api=1&query=Kk%20Garden%20Seafood%20Sedco%20Kota%20Kinabalu"],
      ["Nadodi", "吉隆坡 · 公开榜单显示 5.0 候选；精致南亚风味，适合预算高的一晚，Google Maps 需现场确认。", "https://www.google.com/maps/search/?api=1&query=Nadodi%20Kuala%20Lumpur"],
      ["DC Restaurant", "吉隆坡 · 公开榜单显示 5.0 候选；现代西餐/主厨菜单，Google Maps 需现场确认。", "https://www.google.com/maps/search/?api=1&query=DC%20Restaurant%20Kuala%20Lumpur"],
      ["DEWAKAN", "吉隆坡 · 公开榜单显示 5.0 候选；马来西亚现代餐饮，Google Maps 需现场确认。", "https://www.google.com/maps/search/?api=1&query=DEWAKAN%20Kuala%20Lumpur"]
    ],
    options: [
      {
        name: "方案 A · 轻松打卡版",
        bestFor: "第一次去、想少折腾、每天保留休息时间",
        route: "亚庇 3 晚 + 吉隆坡 3 晚",
        highlights: ["加雅街", "跳岛半日", "丹绒亚路日落", "茨厂街/REXKL", "双子塔夜景"],
        note: "把神山改成亚庇市区和按摩，适合不想长时间坐车的人。"
      },
      {
        name: "方案 B · 海岛自然版",
        bestFor: "喜欢海、浮潜、山景和自然体验",
        route: "亚庇 4 晚 + 吉隆坡 2 晚",
        highlights: ["东姑阿都拉曼海洋公园", "神山公园", "昆达山", "Taman Tugu", "黑风洞"],
        note: "亚庇多留一天，吉隆坡压缩成城市精华线。"
      },
      {
        name: "方案 C · 吃喝本地版",
        bestFor: "想按小红书式打卡和本地吃饭节奏走",
        route: "亚庇 3 晚 + 吉隆坡 3 晚",
        highlights: ["亚庇海鲜夜市", "怡丰茶室/本地茶餐室", "Kampung Baru", "茨厂街", "Bukit Bintang 夜生活"],
        note: "景点少一点，把晚餐和夜间街区作为每天主线。"
      }
    ],
    guides: [
      {
        name: "第一次去 · 稳妥攻略",
        focus: "少换酒店、少早起、每天一个主目标",
        tips: ["亚庇住 Gaya Street/Waterfront", "跳岛只选 1-2 个岛", "吉隆坡住 Bukit Bintang/KLCC", "把黑风洞安排在上午"]
      },
      {
        name: "小红书打卡 · 拍照攻略",
        focus: "日落、夜景、街区和咖啡店优先",
        tips: ["丹绒亚路提前 45 分钟到", "水上清真寺避开正午", "REXKL + 鬼仔巷同半天", "KLCC 夜景安排晚餐后"]
      },
      {
        name: "亲子/长辈 · 省体力攻略",
        focus: "少爬坡、少暴晒、车程可控",
        tips: ["神山一日线可改 Mari Mari 文化村", "跳岛选半日不贪多", "KL 多用 Grab", "中午安排商场或酒店休息"]
      },
      {
        name: "吃货 · 本地餐攻略",
        focus: "早餐茶餐室、夜市、街区小吃",
        tips: ["亚庇早餐排怡丰/富源", "海鲜先问克价和加工费", "KL 晚上去 Kampung Baru", "茨厂街留给咖啡和小吃"]
      },
      {
        name: "雨天备选 · 不扫兴攻略",
        focus: "东南亚阵雨多，准备室内替代",
        tips: ["亚庇改 Imago/Suria Sabah", "KL 改 REXKL/Pavilion/Suria KLCC", "跳岛前一天看海况", "随身带轻便雨衣"]
      }
    ],
    stays: [
      {
        city: "亚庇",
        area: "Gaya Street / Waterfront",
        hotels: ["Hyatt Regency Kinabalu", "Le Méridien Kota Kinabalu", "The LUMA Hotel"],
        why: "适合第一次去亚庇，走路能到市集、码头、海滨和很多餐厅。"
      },
      {
        city: "亚庇",
        area: "Imago / Sutera Harbour",
        hotels: ["Kota Kinabalu Marriott Hotel", "Sutera Harbour Resort", "Hilton Kota Kinabalu"],
        why: "更适合家庭或想住舒服一点的人，商场、泳池和打车动线更方便。"
      },
      {
        city: "吉隆坡",
        area: "Bukit Bintang / KLCC",
        hotels: ["Pavilion Hotel Kuala Lumpur", "The RuMa Hotel and Residences", "EQ Kuala Lumpur"],
        why: "适合购物、夜景和第一次去 KL，去双子塔、阿罗街、商场都省时间。"
      },
      {
        city: "吉隆坡",
        area: "Chinatown / Pasar Seni",
        hotels: ["Four Points by Sheraton Chinatown", "Else Kuala Lumpur", "Mingle Highstreet"],
        why: "适合喜欢咖啡、老街、REXKL 和步行探索的人，预算也更弹性。"
      }
    ],
    foodPlan: [
      ["亚庇早餐", "怡丰茶室、富源、加雅街咖啡店；点叻沙、牛杂粉、咖椰吐司。"],
      ["亚庇晚餐", "海鲜夜市或 Sedco 一带；重点看当天海鲜价格和明码标价。"],
      ["吉隆坡本地餐", "Kampung Baru 吃椰浆饭、沙爹、烤鸡；晚上更有氛围。"],
      ["吉隆坡街区餐", "茨厂街/鬼仔巷/REXKL 适合咖啡、小吃和创意餐饮。"],
      ["高预算一餐", "Nadodi、DC Restaurant 或 DEWAKAN；建议提前订位并确认菜单。"]
    ],
    flights: [
      {
        name: "推荐 1 · 深圳开口程最顺",
        route: "深圳 SZX → 亚庇 BKI；亚庇 BKI → 吉隆坡 KUL；吉隆坡 KUL → 深圳 SZX",
        airlines: "SZX-BKI 优先查 AirAsia 直飞；BKI-KUL 查 AirAsia、Malaysia Airlines、Batik Air；KUL-SZX 查 AirAsia、深圳航空等。",
        why: "不走回头路，最贴合你的一周路线。订票平台选择“多城市/多程”，比三张单程更容易看清总价。"
      },
      {
        name: "推荐 2 · 预算优先",
        route: "深圳 SZX → 吉隆坡 KUL；吉隆坡 KUL → 亚庇 BKI；亚庇 BKI → 吉隆坡 KUL → 深圳 SZX",
        airlines: "先锁深圳-吉隆坡往返，再单独买 KUL-BKI 往返；廉航重点比较含行李后的总价。",
        why: "深圳到吉隆坡航班选择通常更多，价格可能更低；缺点是路线多一次折返。"
      },
      {
        name: "推荐 3 · 省心舒适",
        route: "深圳 SZX → 吉隆坡 KUL → 亚庇 BKI；亚庇 BKI → 吉隆坡 KUL；吉隆坡 KUL → 深圳 SZX",
        airlines: "国际段和马来西亚国内段尽量选同一平台/同一航司组合，托运行李和改签规则更清楚。",
        why: "适合带行李、亲子或长辈同行。若不是联程票，KUL 转机建议至少留 4 小时。"
      },
      {
        name: "订票检查清单",
        route: "SZX 是深圳宝安，BKI 是亚庇，KUL 是吉隆坡国际机场，注意不要把吉隆坡选成 SZB。",
        airlines: "廉航重点看托运行李、随身行李重量、到达航站楼、改签费和红眼航班时间。",
        why: "亚庇跳岛日前一晚尽量住市区；KLIA 到市区建议预留 60-90 分钟。深圳出发建议先搜开口程，再比价深圳-吉隆坡往返。"
      }
    ],
    plan: [
      ["10:30", "Day 1 亚庇抵达与加雅街", "住市中心或海滨一带，下午逛加雅街、澳洲坊和海滨，晚上吃海鲜夜市。"],
      ["08:30", "Day 2 跳岛与海边日落", "从 Jesselton Point 出发去东姑阿都拉曼海洋公园，傍晚回丹绒亚路看日落。"],
      ["09:00", "Day 3 神山公园或 Mari Mari 文化村", "想自然就去神山公园一日线；想轻松就选 Mari Mari 文化村和水上清真寺。"],
      ["09:30", "Day 4 本地市集与飞吉隆坡", "上午补逛本地咖啡、手信和清真寺，下午飞吉隆坡，晚上 Kampung Baru。"],
      ["09:30", "Day 5 Taman Tugu 与茨厂街", "上午走森林步道，下午到茨厂街、鬼仔巷和 REXKL，晚上找本地小炒或马来餐。"],
      ["10:00", "Day 6 黑风洞、Brickfields 与城中夜景", "上午黑风洞，下午 Brickfields 或 Mid Valley，晚上 KLCC 公园和双子塔夜景。"],
      ["10:30", "Day 7 咖啡馆与伴手礼", "安排半日轻松路线：咖啡、商场补货、按摩或机场前餐。"]
    ],
    itinerary: [
      [
        ["14:30", "抵达亚庇，住市中心/海滨", "建议住 Gaya Street、Waterfront 或 Imago 附近，打车和找吃的都方便。"],
        ["16:30", "加雅街与澳洲坊散步", "先用低强度路线熟悉市区，顺便买水、电话卡和防晒。"],
        ["19:00", "亚庇海鲜夜市", "吃烤鱼、老虎虾、沙巴蔬菜和椰子饮品，别把第一晚排太满。"]
      ],
      [
        ["08:30", "Jesselton Point 出发跳岛", "选马奴干 + 沙比两岛即可，时间更稳，不建议一天塞太多岛。"],
        ["13:30", "岛上午餐/浮潜", "注意防晒和回程船班，贵重物品尽量少带。"],
        ["17:30", "丹绒亚路日落", "提前到海滩找位置，本地人也会在傍晚来散步和吃小食。"]
      ],
      [
        ["07:30", "神山公园一日线", "想看自然就选神山公园、Desa 奶牛农场或 Poring 温泉组合。"],
        ["13:00", "昆达山午餐", "山路时间长，中午不要排太精确。"],
        ["19:30", "回亚庇轻松晚餐", "晚上只安排市区餐厅或按摩，留出恢复时间。"]
      ],
      [
        ["09:30", "水上清真寺/沙巴州立清真寺", "上午拍城市地标，避开中午强光。"],
        ["14:00", "飞吉隆坡", "亚庇到 KL 航班多，建议留足机场和行李时间。"],
        ["19:30", "Kampung Baru 夜间美食", "落地后直接吃本地马来餐，椰浆饭、沙爹、烤鸡都集中。"]
      ],
      [
        ["08:30", "Taman Tugu 森林步道", "上午走绿地步道，避开下午闷热。"],
        ["13:00", "茨厂街与鬼仔巷", "午餐、壁画、小店和咖啡可以串成步行线。"],
        ["16:00", "REXKL", "逛书店、展览和创意空间，适合下雨或太热时切换。"]
      ],
      [
        ["09:00", "黑风洞", "早去更好拍照，也能避开人潮和高温。"],
        ["13:30", "Brickfields 或 Mid Valley", "一个偏街区文化，一个偏商场补给，按体力选择。"],
        ["19:30", "KLCC 公园与双子塔夜景", "晚餐后散步看夜景，作为吉隆坡经典收尾。"]
      ],
      [
        ["10:30", "咖啡馆与伴手礼", "选择住处附近咖啡馆，避免最后一天跨城奔波。"],
        ["13:00", "按摩/商场补货", "保留弹性时间处理退税、行李和机场交通。"],
        ["16:00", "前往机场", "KLIA 距市区较远，高峰期建议更早出发。"]
      ]
    ]
  }
};

const state = {
  filter: "all",
  activeDay: 1,
  saved: new Set(["加雅街周日市集", "丹绒亚路海滩日落", "东姑阿都拉曼海洋公园跳岛"])
};

const formatter = new Intl.NumberFormat("zh-CN");
const $ = (selector) => document.querySelector(selector);

const destination = $("#destination");
const days = $("#days");
const travelers = $("#travelers");
const pace = $("#pace");
const budgetRange = $("#budgetRange");

function currentCity() {
  return cityData[destination.value];
}

function tripDayCount(city = currentCity()) {
  const requestedDays = Number(days.value);
  return city.itinerary ? Math.min(requestedDays, city.itinerary.length) : requestedDays;
}

function currency(value) {
  return `¥${formatter.format(Math.round(value))}`;
}

function renderSummary() {
  const city = currentCity();
  const dayCount = tripDayCount(city);
  const people = Number(travelers.value);
  const dailyBudget = Number(budgetRange.value);
  const total = dayCount * people * dailyBudget;

  $("#tripTitle").textContent = `${city.name} ${dayCount} 日`;
  $("#tripSummary").textContent = `${city.vibe} · ${people} 人`;
  $("#budgetValue").textContent = currency(dailyBudget);
  $("#totalBudget").textContent = currency(total);
  $("#savedCount").textContent = `${state.saved.size} 项`;
  $("#dayCount").textContent = `${dayCount} 天`;

  $("#hotelBudget").textContent = currency(total * 0.42);
  $("#foodBudget").textContent = currency(total * 0.28);
  $("#transportBudget").textContent = currency(total * 0.18);
  $("#activityBudget").textContent = currency(total * 0.12);
}

function renderDestinations() {
  const city = currentCity();
  const list = $("#destinationList");
  list.innerHTML = "";

  city.spots
    .filter((spot) => state.filter === "all" || spot[1] === state.filter)
    .forEach(([name, type, intro, image]) => {
      const item = document.createElement("article");
      item.className = "destination-card";
      item.innerHTML = `
        ${image ? `<img class="spot-image" src="${image}" alt="${name} 实景图片" loading="lazy" referrerpolicy="no-referrer">` : ""}
        <div>
          <h3>${name}</h3>
          <p>${intro}</p>
        </div>
        <div>
          <span class="tag">${typeLabel(type)}</span>
          <button class="save-btn ${state.saved.has(name) ? "saved" : ""}" type="button" aria-label="收藏 ${name}" data-name="${name}">${state.saved.has(name) ? "✓" : "+"}</button>
        </div>
      `;
      list.appendChild(item);
    });
  renderOptions(city);
  renderGuides(city);
  renderRestaurants(city);
  renderStayFood(city);
  renderFlights(city);
}

function renderOptions(city) {
  const list = $("#optionList");
  const options = city.options || [];
  list.innerHTML = "";

  if (options.length === 0) {
    list.innerHTML = "<p class=\"empty-note\">选择“亚庇 + 吉隆坡”后显示多方案路线。</p>";
    return;
  }

  options.forEach((option) => {
    const item = document.createElement("article");
    item.className = "option-card";
    item.innerHTML = `
      <div>
        <h3>${option.name}</h3>
        <p>${option.bestFor}</p>
      </div>
      <strong>${option.route}</strong>
      <ul>${option.highlights.map((highlight) => `<li>${highlight}</li>`).join("")}</ul>
      <p>${option.note}</p>
    `;
    list.appendChild(item);
  });
}

function renderRestaurants(city) {
  const list = $("#restaurantList");
  const restaurants = city.restaurants || [];
  list.innerHTML = "";

  if (restaurants.length === 0) {
    list.innerHTML = "<p class=\"empty-note\">选择“亚庇 + 吉隆坡”后显示 Google Maps 5.0 餐厅候选。</p>";
    return;
  }

  restaurants.forEach(([name, note, url]) => {
    const item = document.createElement("article");
    item.className = "restaurant-card";
    item.innerHTML = `
      <div>
        <h3>${name}</h3>
        <p>${note}</p>
      </div>
      <a class="map-link" href="${url}" target="_blank" rel="noreferrer">打开地图</a>
    `;
    list.appendChild(item);
  });
}

function renderGuides(city) {
  const list = $("#guideList");
  const guides = city.guides || [];
  list.innerHTML = "";

  if (guides.length === 0) {
    list.innerHTML = "<p class=\"empty-note\">选择“亚庇 + 吉隆坡”后显示攻略偏好。</p>";
    return;
  }

  guides.forEach((guide) => {
    const item = document.createElement("article");
    item.className = "guide-card";
    item.innerHTML = `
      <h3>${guide.name}</h3>
      <p>${guide.focus}</p>
      <ul>${guide.tips.map((tip) => `<li>${tip}</li>`).join("")}</ul>
    `;
    list.appendChild(item);
  });
}

function renderStayFood(city) {
  const stayList = $("#stayList");
  const foodList = $("#foodList");
  const stays = city.stays || [];
  const foodPlan = city.foodPlan || [];
  stayList.innerHTML = "";
  foodList.innerHTML = "";

  if (stays.length === 0) {
    stayList.innerHTML = "<p class=\"empty-note\">选择“亚庇 + 吉隆坡”后显示酒店区域建议。</p>";
    return;
  }

  stays.forEach((stay) => {
    const item = document.createElement("article");
    item.className = "stay-card";
    item.innerHTML = `
      <span>${stay.city}</span>
      <h3>${stay.area}</h3>
      <p>${stay.why}</p>
      <div>${stay.hotels.map((hotel) => `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${hotel} ${stay.city}`)}" target="_blank" rel="noreferrer">${hotel}</a>`).join("")}</div>
    `;
    stayList.appendChild(item);
  });

  foodPlan.forEach(([title, detail]) => {
    const item = document.createElement("article");
    item.className = "food-card";
    item.innerHTML = `<h3>${title}</h3><p>${detail}</p>`;
    foodList.appendChild(item);
  });
}

function renderFlights(city) {
  const list = $("#flightList");
  const flights = city.flights || [];
  list.innerHTML = "";

  if (flights.length === 0) {
    list.innerHTML = "<p class=\"empty-note\">选择“亚庇 + 吉隆坡”后显示机票组合建议。</p>";
    return;
  }

  flights.forEach((flight) => {
    const item = document.createElement("article");
    item.className = "flight-card";
    item.innerHTML = `
      <h3>${flight.name}</h3>
      <strong>${flight.route}</strong>
      <p>${flight.airlines}</p>
      <p>${flight.why}</p>
    `;
    list.appendChild(item);
  });
}

function typeLabel(type) {
  return {
    culture: "文化",
    food: "美食",
    nature: "自然"
  }[type];
}

function renderDays() {
  const tabs = $("#dayTabs");
  tabs.innerHTML = "";
  const dayCount = tripDayCount();
  state.activeDay = Math.min(state.activeDay, dayCount);

  for (let index = 1; index <= dayCount; index += 1) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `Day ${index}`;
    button.className = index === state.activeDay ? "active" : "";
    button.dataset.day = index;
    tabs.appendChild(button);
  }
}

function renderTimeline() {
  const city = currentCity();
  const timeline = $("#timeline");
  const plan = city.itinerary ? city.itinerary[state.activeDay - 1] || [] : getRotatingPlan(city);
  const density = {
    relaxed: 3,
    balanced: 4,
    packed: 5
  }[pace.value];

  timeline.innerHTML = "";
  plan.slice(0, density).forEach(([time, title, body]) => {
    const item = document.createElement("article");
    item.className = "timeline-item";
    item.innerHTML = `
      <time>${time}</time>
      <div>
        <h3>${title}</h3>
        <p>${body}</p>
        <small>Day ${state.activeDay} · ${currentCity().name}</small>
      </div>
    `;
    timeline.appendChild(item);
  });
}

function getRotatingPlan(city) {
  const shift = (state.activeDay - 1) % city.plan.length;
  return [...city.plan.slice(shift), ...city.plan.slice(0, shift)];
}

function renderAll() {
  renderSummary();
  renderDestinations();
  renderDays();
  renderTimeline();
}

document.addEventListener("click", (event) => {
  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    state.filter = filterButton.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((button) => button.classList.toggle("active", button === filterButton));
    renderDestinations();
  }

  const saveButton = event.target.closest(".save-btn");
  if (saveButton) {
    const name = saveButton.dataset.name;
    state.saved.has(name) ? state.saved.delete(name) : state.saved.add(name);
    renderAll();
  }

  const dayButton = event.target.closest("[data-day]");
  if (dayButton) {
    state.activeDay = Number(dayButton.dataset.day);
    renderDays();
    renderTimeline();
  }
});

[destination, days, travelers, pace, budgetRange].forEach((control) => {
  control.addEventListener("input", renderAll);
});

destination.addEventListener("change", () => {
  if (destination.value === "kkkl") {
    days.value = 7;
    pace.value = "balanced";
  }
  renderAll();
});

$("#generateBtn").addEventListener("click", () => {
  state.activeDay = 1;
  const city = currentCity();
  state.saved = new Set(city.spots.slice(0, 3).map((spot) => spot[0]));
  renderAll();
  document.querySelector("#schedule").scrollIntoView({ behavior: "smooth", block: "start" });
});

$("#resetBtn").addEventListener("click", () => {
  destination.value = "tokyo";
  days.value = 5;
  travelers.value = 2;
  pace.value = "relaxed";
  budgetRange.value = 900;
  state.filter = "all";
  state.activeDay = 1;
  state.saved = new Set(["代官山街区漫步", "筑地外市场早午餐", "隅田川夜景散步"]);
  document.querySelectorAll("[data-filter]").forEach((button) => button.classList.toggle("active", button.dataset.filter === "all"));
  renderAll();
});

$("#optimizeBtn").addEventListener("click", () => {
  state.activeDay = state.activeDay === tripDayCount() ? 1 : state.activeDay + 1;
  renderDays();
  renderTimeline();
});

renderAll();
