"use strict";
const $=id=>document.getElementById(id);
const map=q=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q);
const oldRoute=(origin,destination,stops=[])=>"https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(origin+", Cebu, Philippines")+"&destination="+encodeURIComponent(destination+", Cebu, Philippines")+(stops.length?"&waypoints="+encodeURIComponent(stops.map(s=>s+", Cebu, Philippines").join("|")):"")+"&travelmode=driving";
const ext=(url,label,cls="")=>`<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const loc=(name,q=name)=>[map(q),name+" 地圖"];
const web=(url,label)=>[url,label];
const boholLoc=(name,q=name)=>loc(name,q+", Bohol");
const smallLinks=links=>links?.length?`<div class="links-inline">${links.map(x=>ext(x[0],x[1])).join("")}</div>`:"";
const photoSources={
 city:["city","Ayala Center Cebu","https://www.trip.com/moments/detail/cebu-534-15446157/"],
 market:["market","Sugbo Mercado 夜市（舊址照片）","https://proudbisayabai.ph/story/2026/05/30/inquiries-emerge-regarding-the-reported-relocation-of-sugbo-mercado-and-pipeline-in-cebu-it-park.html"],
 heritage:["heritage","麥哲倫十字架","https://www.discoverasr.com/en/destinations/philippines/cebu/brushes-and-artifacts-cebu"],
 garden:["garden","Sirao 花園","https://www.kkday.com/ko/product/128549-cebu-mountain-tour-sirao-flower-garden-tops-lookout-temple-of-leah-philippines"],
 hills:["chocolate-hills","巧克力山","https://unsplash.com/s/photos/bohol"],
 tarsier:["tarsier","Corella 眼鏡猴保護區","https://commons.wikimedia.org/wiki/File:Tarsier_Sanctuary,_Corella,_Bohol_(2052878890).jpg"],
 loboc:["loboc","羅伯克河遊船午餐","https://www.getyourguide.com/panglao-l217868/bohol-chocolate-hills-tarsiers-and-loboc-river-adventure-t891844/"],
 shrine:["mactan-shrine","拉普拉普紀念碑","https://www.blakeerik.com/blog/2018/7/5/travel-guide-exploring-cebu-city-what-to-see-do-and-essential-information"],
 resort:["resort","Costabella 度假村","https://4travel.jp/os_hotel-10121576"]
};
const places={
 tpe:["桃園國際機場 T2","Taiwan Taoyuan International Airport Terminal 2, Taiwan"],
 airport:["麥克坦宿霧國際機場 T2","Mactan-Cebu International Airport Terminal 2, Lapu-Lapu, Cebu, Philippines"],
 quest:["Quest Hotel","Quest Hotel and Conference Center, Archbishop Reyes Ave, Cebu City, Philippines"],
 seda:["Seda Ayala Center Cebu","Seda Ayala Center Cebu, Cardinal Rosales Ave, Cebu City, Philippines"],
 ayala:["Ayala Center Cebu","Ayala Center Cebu, Cebu City, Philippines"],
 ayers:["Ayer's Lechon","Ayer's Lechon Cbloc Food Court, Ayala Central Bloc, Cebu IT Park, Cebu City, Philippines"],
 night:["Sugbo Mercado","Sugbo Mercado Cebu IT Park, Cebu City, Philippines"],
 cross:["麥哲倫十字架","Magellan's Cross, Cebu City, Philippines"],
 basilica:["聖嬰大教堂","Basilica Minore del Santo Niño de Cebu, Cebu City, Philippines"],
 fort:["聖佩德羅堡","Fort San Pedro, Cebu City, Philippines"],
 kkd:["KKD STK + BBQ","KKD STK + BBQ, M.J. Cuenco Ave, Cebu City, Philippines"],
 sirao:["Sirao 花園","Sirao Garden Little Amsterdam, Cebu City, Philippines"],
 leah:["莉亞神殿","Temple of Leah, Cebu City, Philippines"],
 house:["House of Lechon","House of Lechon, Acacia Street, Cebu City, Philippines"],
 sm:["SM Seaside City Cebu","SM Seaside City Cebu, Cebu City, Philippines"],
 oceanpark:["宿霧海洋公園","Cebu Ocean Park, SM Seaside Complex, F. Vestil St, Cebu City, Philippines"],
 pier:["宿霧 Pier 1","Cebu Pier 1 Passenger Terminal, Cebu City, Philippines"],
 port:["Tagbilaran 港","Tagbilaran City Tourist Port, Bohol, Philippines"],
 tarsier:["眼鏡猴保護區","Philippine Tarsier Sanctuary Corella, Bohol, Philippines"],
 loboc:["羅伯克河遊船","Loboc River Cruise, Loboc, Bohol, Philippines"],
 bilar:["Bilar 人造森林","Bilar Man-Made Forest, Loay Interior Road, Bilar, Bohol, Philippines"],
 hills:["巧克力山","Chocolate Hills Complex, Carmen, Bohol, Philippines"],
 savoy:["Savoy Hotel","Savoy Hotel Mactan Newtown, Newtown Boulevard, Lapu-Lapu, Cebu, Philippines"],
 mercure:["Mercure Mactan Cebu","Mercure Mactan Cebu, Newtown Boulevard, Lapu-Lapu, Cebu, Philippines"],
 costabella:["Costabella","Costabella Tropical Beach Hotel, Buyong, Maribago, Lapu-Lapu, Cebu, Philippines"],
 guitar:["Alegre Guitar Factory","Alegre Guitar Factory, Lapu-Lapu, Cebu, Philippines"],
 alfresco:["Mactan Alfresco","Mactan Alfresco, Mactan Newtown, Lapu-Lapu, Cebu, Philippines"],
 shrine:["麥克坦紀念公園","Mactan Shrine, Lapu-Lapu, Cebu, Philippines"],
 beach:["Mactan Newtown Beach","Mactan Newtown Beach, Lapu-Lapu, Cebu, Philippines"],
 cia:["CIA","Cebu International Academy, Mactan, Lapu-Lapu, Cebu, Philippines"],
 grocery:["The Mactan Newtown","The Mactan Newtown, Lapu-Lapu, Cebu, Philippines"]
};
const linkMap=k=>map(places[k][1]);
const directions=(a,b,mode)=>"https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(places[a][1])+"&destination="+encodeURIComponent(places[b][1])+"&travelmode="+mode;
const book=(url,arrive,depart)=>url+"?checkin="+arrive+"&checkout="+depart+"&group_adults=4&no_rooms=2&group_children=0";
const hotels={
 quest:{name:"Quest Hotel & Conference Center Cebu",tag:"路線參考",when:"7/14–7/17 · 3 晚",desc:"Ayala 商圈旁，步行可到商場，適合市區及碼頭來回。",book:book("https://www.booking.com/hotel/ph/quest.html","2027-07-14","2027-07-17"),official:"https://questhotelcebu.com/",photo:"quest",source:"https://www.momondo.in/hotels/cebu-city/Quest-Hotel-Conference-Center---Cebu.mhd653556.ksp"},
 seda:{name:"Seda Ayala Center Cebu",tag:"同區備選",when:"7/14–7/17 · 3 晚",desc:"鄰近 Ayala Center，適合重視購物及住宿舒適度。",book:book("https://www.booking.com/hotel/ph/seda-ayala-center-cebu-cebu-city.html","2027-07-14","2027-07-17"),photo:"seda",source:"https://www.expedia.com/Cebu-Hotels-Seda-Ayala-Center-Cebu.h28957361.Hotel-Information"},
 savoy:{name:"Savoy Hotel Mactan Newtown",tag:"路線參考",when:"7/17–7/18 · 1 晚",desc:"Newtown 商圈內，前往機場與 CIA 方便。",book:book("https://www.booking.com/hotel/ph/savoy-mactan.html","2027-07-17","2027-07-18"),official:"https://www.savoyhotelmactan.com.ph/en",photo:"savoy",source:"https://www.facecebu.net/2019/11/megaworld-corp-opens-savoy-hotel-mactan.html"},
 mercure:{name:"Mercure Mactan Cebu",tag:"同區備選",when:"7/17–7/18 · 1 晚",desc:"Newtown 的另一家現代飯店，步行可到餐廳與商店。",book:"https://all.accor.com/hotel/C586/index.en.shtml#section-rooms",photo:"mercure",source:"https://all.accor.com/hotel/C586/index.en.shtml"},
 costabella:{name:"Costabella Tropical Beach Hotel",tag:"度假備選",when:"7/17–7/18 · 1 晚",desc:"Maribago 海濱度假村，海景、餐廳及 SPA；若選這間需重估隔天交通。",book:book("https://www.booking.com/hotel/ph/costabella-tropical-beach.html","2027-07-17","2027-07-18"),official:"https://costabellaresort.com/2024/",photo:"costabella",source:"https://www.booking.com/hotel/ph/costabella-tropical-beach.html"}
};
const hotelCard=k=>{const h=hotels[k];return `<article class="hotel-choice"><figure><img src="assets/${h.photo}.png" loading="lazy" alt="${h.name} 實景參考"><figcaption>${ext(h.source,"照片來源")}</figcaption></figure><div><span class="hotel-tag">${h.tag} · ${h.when}</span><h4>${h.name}</h4><p>${h.desc}</p><div class="links-inline">${ext(h.book,"查看房價・訂房","booking-link")}${ext(linkMap(k),"地圖")}${h.official?ext(h.official,"官網"):""}</div></div></article>`};
const L=(to,mode,time)=>({to,mode,time});
const row=(time,title,desc,place,leg=null,links=[],stay=[])=>({time,title,desc,place,leg,links,stay});
const ocean="https://www.oceanjet.net/";
const kkday="https://www.kkday.com/zh-tw/product/156551-bohol-tour-cebu-philippines";
const cebutours="https://www.cebutours.ph/package/bohol-countryside-tour/";
const grab="https://www.grab.com/ph/transport/";
const grabAirport="https://www.grab.com/global/airport-rides/mactan-cebu-international-airport/";
const boholKlook="https://www.klook.com/activity/3645-sightsee-bohol-tour-cebu/";
const ciaInfo="https://www.cebucia.com/en/about_us/about_us.php";
const days=[
 {date:"7/14（三）",title:"抵達宿霧・市區",short:"市區",desc:"上午抵達，寄放行李、逛商場，晚上吃烤乳豬。",photos:["city","market"],stay:"市區 · 第 1 晚",rows:[
 row("05:00","桃園機場 T2 報到","08:00 長榮航空 BR281 直飛，先完成報到、掛行李和出境。","tpe",L("airport","直飛","2 小時 50 分"),[web("https://www.evaair.com/zh-tw/","長榮官網")]),
 row("10:50","抵達宿霧機場 T2","入境、領行李、換少量披索（預留 60–90 分）。\n四人叫 6 座 Grab，確認行李空間；裝不下就分兩台。另留 15–30 分候車。","airport",L("quest","GrabCar","30–60 分"),[web(grabAirport,"機場 Grab 叫車資訊")]),
 row("12:30–13:30","飯店寄放行李／午餐前休息","先確認可寄放行李，不必等到入住時間。\n7/14–17 住 3 晚、兩間雙人房。飯店尚未預訂。","quest",L("ayala","步行或 Grab","5–15 分"),[],["quest","seda"]),
 row("14:00","Ayala Center Cebu","吃午餐、購物、買 SIM 卡與補給。室內商場適合抵達第一天。","ayala",L("quest","步行或 Grab","5–15 分"),[web("https://www.ayalamalls.com/","Ayala Malls 官網")]),
 row("15:30","回飯店入住","辦入住、確認房型與行李，休息後再出門。","quest",L("ayers","GrabCar","10–25 分")),
 row("17:00","Ayer’s Lechon · IT Park","Ayala Central Bloc 美食區分店，品嘗菲律賓烤乳豬。","ayers",L("night","步行","5–15 分（以新址為準）"),[web("https://www.cebuayerslechon.com/","店家官網")]),
 row("19:00","Sugbo Mercado 夜市（待確認）","吃小吃、喝飲料。2026 年有搬遷消息；新址不順路或未營業，就在 Central Bloc 用餐。","night",L("quest","GrabCar","10–25 分（視實際位置）"),[web("https://suroy.ph/sugbo-mercado-relocation-cebu-it-park/","夜市搬遷資訊")]),
 row("21:00","回飯店休息","首日不排需準時報到的活動。","quest")],tip:"市區用 Grab 叫車，不是 Uber。四人確認車型、行李空間；日期與交通以現場為準。"},
 {date:"7/15（四）",title:"古城・Sirao 花園",short:"古城山區",desc:"上午逛古蹟；下午包車到花園，神殿視體力選擇。",photos:["heritage","garden"],stay:"市區 · 第 2 晚",rows:[
 row("08:30","飯店早餐、出發","帶水、雨具、現金，穿適合教堂的服裝。\n車程約 15–30 分；尖峰或下雨更久，另留 15–30 分候車。","quest",L("cross","GrabCar","15–30 分"),[web(grab,"Grab 官方叫車資訊")]),
 row("09:15","麥哲倫十字架","歷史地標，緊鄰聖嬰大教堂。","cross",L("basilica","步行","1–3 分"),[web("https://etourism.e.gov.ph/places/magellan-s-cross","官方景點介紹")]),
 row("09:45","聖嬰大教堂","參觀教堂，注意服裝與禮儀；開放時間以現場為準。","basilica",L("fort","步行","8–15 分"),[web("https://etourism.e.gov.ph/places/basilica-del-santo-nino","官方景點介紹")]),
 row("11:00","聖佩德羅堡 Fort San Pedro","石造古堡、庭院與歷史展示。","fort",L("kkd","步行","約 5–10 分")),
 row("12:00","KKD STK + BBQ（午餐推薦）","古堡附近吃菲式料理和海鮮。飯後與預約司機會合。","kkd",L("sirao","司機包車","55–85 分"),[web("https://cebu-sakura.com/en/shop/article/index/66/","餐廳介紹")]),
 row("14:00","Sirao 花園","拍花海和山景。遇大雨就不上山。","sirao",L("leah","同一位司機包車","30–50 分"),[web("https://cebu-hoppy.com/en/blogs/spot/sirao-garden","景點攻略")]),
 row("16:00","Temple of Leah 莉亞神殿（選擇性）","有體力再參觀神殿與市景；累了就直接返回市區。請同一位司機等候。","leah",L("house","同一位司機包車","45–75 分")),
 row("18:30","House of Lechon（晚餐推薦）","Acacia Street 分店，可選烤乳豬和其他在地料理。","house",L("quest","步行／Grab","5–15 分"),[web("https://www.google.com/maps/search/?api=1&query=House+of+Lechon+Acacia+Cebu","餐廳評論")]),
 row("20:00","回飯店休息","若山區取消，可改逛 SM Seaside City Cebu。","quest",null,[web(linkMap("sm"),"雨天備案・SM Seaside 地圖")])],tip:"上午 Grab＋步行；市區也可能等車。\n花園與神殿在同一山區，下午包同一輛有司機的車，不必自己開，也別依賴山區回程 Grab。先確認等候、燃油、停車及回市區費用。"},
 {date:"7/16（五）",title:"薄荷島一日遊",short:"薄荷島",desc:"快船來回，四人包車看眼鏡猴、羅伯克河和巧克力山，不需下水。",photos:["hills","tarsier","loboc"],stay:"市區 · 第 3 晚",rows:[
 row("04:45","飯店早餐盒／接送","先訂「宿霧出發」四人私人陸遊，確認含來回船票、兩地接送、島上司機與午餐。\n含船票就不用再買。2027/7/16 名額未確認，5–6 月開始查，開放即訂。","quest",L("pier","接送車／Grab","15–30 分"),[web(kkday,"KKday 中文一日遊"),web(boholKlook,"Klook 薄荷島私人一日遊"),web(cebutours,"Cebu Tours 私人一日遊")]),
 row("05:15","宿霧 Pier 1 報到","帶有效證件／護照。OceanJet 建議提前 1 小時到港，開船前 30 分截止報到。\n暫排 06:30，2027 船班尚未確認。","pier",L("port","OceanJet 快船","約 2 小時"),[web(ocean,"OceanJet 船票、班次")]),
 row("08:30–09:00","抵達 Tagbilaran 港","與島上司機會合，確認回程船班及景點取捨。","port",L("tarsier","私人接送車","25–35 分")),
 row("09:30","Corella 眼鏡猴保護區","保持安靜，不碰眼鏡猴、不開閃光燈。\n預訂時確認安排 Corella 或 Bilar 保護區，路線可能不同。","tarsier",L("loboc","私人接送車","30–45 分")),
 row("11:15–12:30","Loboc River 羅伯克河遊船午餐","船上吃自助餐、看河景，不用下水。確認套裝是否含餐。","loboc",L("bilar","私人接送車","20–30 分")),
 row("13:00","Bilar 人造森林","沿途短暫拍照，請司機停在安全處。","bilar",L("hills","私人接送車","20–30 分"),[web("https://philippines.travel/activities/bilar-man-made-forest/index","官方森林攻略")]),
 row("13:45–14:45","巧克力山觀景台","七月山丘可能是綠色；依體力決定是否爬階梯。","hills",L("port","私人接送車","約 90–120 分"),[web("https://guidetothephilippines.ph/articles/ultimate-guides/chocolate-hills-bohol-travel-guide","巧克力山攻略"),web("https://etourism.e.gov.ph/places/chocolate-hills","官方景點與交通")]),
 row("16:15–17:00","Tagbilaran 港報到","先訂回程船票，提前至少 1 小時到港。船班較早就縮短景點停留，必要時取消森林。","port",L("pier","OceanJet 快船","約 2 小時"),[web(ocean,"回程船班／停航公告")]),
 row("傍晚～夜間","回到宿霧 Pier 1","以實際船班決定抵達時間，不再排固定活動。","pier",L("quest","接送車／Grab","15–30 分")),
 row("晚間","回原飯店休息","可在飯店或商圈簡單用餐。行李一直留在市區飯店。","quest")],tip:"Cebu Tours 先前四人報價：₱6,100／人，共 ₱24,400；以 2027 報價為準。\n確認船票、兩端接送、午餐、門票及退改。若不買套裝，分別訂 OceanJet 來回船票與島上私人車；不要重複買票。\n風浪或停航時改市區活動。"},
 {date:"7/17（六）",title:"海洋公園・換飯店",short:"海洋公園",desc:"晚一點出發，逛海洋公園、吃午餐。下午取行李，搬到麥克坦島。",photos:[],stay:"麥克坦 · 1 晚",rows:[
 row("09:30","早餐、退房、寄放行李","先確認原飯店可在退房後寄放行李。睡晚一點，吃完早餐再出門。","quest",L("oceanpark","GrabCar","約 17 分；另留候車、塞車時間")),
 row("10:30–13:00","宿霧海洋公園 Cebu Ocean Park","看海底隧道與海洋生物，不需下水。\n官網目前每日 10:00–18:00，週末網路優惠 ₱900／人（4 人 ₱3,600）。2027 年票價及營業時間未確認。","oceanpark",L("sm","步行","約 15 分；依入口指示"),[web("https://www.cebuoceanpark.com/tickets-and-hours","營業時間・票價"),web("https://www.cebuoceanpark.com/","海洋公園官網")]),
 row("13:15–14:30","SM Seaside 午餐、逛街","在海洋公園對面的商場吃午餐、買伴手禮。累了可以少逛一點。","sm",L("quest","GrabCar","約 22 分；另留候車時間"),[web("https://www.smsupermalls.com/mall-directory/sm-seaside-city-cebu","商場資訊")]),
 row("15:00–15:45","回原飯店取行李","取回四人的行李。叫 6 座 Grab，確認行李空間；裝不下就分兩台車。","quest",L("savoy","GrabCar","約 35 分；規劃預留 40–70 分")),
 row("16:45–18:00","麥克坦飯店入住","7/17–18 住一晚、兩間雙人房。飯店尚未預訂，Newtown 一帶方便隔天出發。","savoy",L("grocery","步行","5–15 分"),[],["savoy","mercure","costabella"]),
 row("18:30","The Mactan Newtown 晚餐","在飯店附近一起吃飯、採買。想休息就直接在飯店用餐。","grocery",L("savoy","步行","5–15 分")),
 row("20:00","回飯店整理行李","確認隔天早餐、退房和機場接送車；四人一起到機場，預約能放下全部行李的車或兩台車。","savoy")],tip:"Day 4 不再安排山區景點。花園與神殿留在 Day 2，一次包車走完。\n市區飯店退房後寄放行李須先確認；車程是路線估算，週六、下雨或塞車時多留時間。若選 Costabella 等其他飯店，隔天車程須重新確認。"},
 {date:"7/18（日）",title:"機場・返台與接機",short:"機場",desc:"四人一起到機場。兩人搭 12:15 班機返台；兩人等 CIA 接機（待校方確認）。",photos:[],stay:"15:00 CIA 入住 · 接機待確認",rows:[
 row("07:00–08:00","四人早餐、整理行李、退房","08:00–08:15 四人一起出發。Newtown 到機場預留 20–40 分。\n前一晚預約飯店接送或兩台 Grab；清晨、下雨、行李多時多留時間。","savoy",L("airport","GrabCar／預約車","20–40 分"),[web(grabAirport,"機場 Grab 叫車資訊")]),
 row("08:45–09:15","四人抵達機場 T2・兩人報到","最晚 09:15 到機場。返台兩人辦報到、託運、出境；另外兩人到約定的公共集合點等接機。","airport",L("tpe","12:15 直飛","2 小時 55 分"),[web("https://www.evaair.com/zh-tw/","航空公司報到資訊")]),
 row("12:15 → 15:10","7/18 返台航班（2 人）","BR282：CEB T2 12:15 起飛，TPE T2 15:10 抵達。","tpe"),
 row("08:45–09:15","四人抵達機場 T2・兩人等待接機","留在機場公共區域等接機，不進出境管制區。帶好護照、入學文件、行李、校方聯絡資訊。","airport"),
 row("時間待確認","在機場與 CIA 接機人員會合","告知校方：7/14 已入境，7/18 約 09:00 到機場。\n確認能否接機（當天無入境航班）、集合點、時間與費用。若無法接機，改叫車。","airport",L("cia","CIA 接機車","約 15–30 分（估算）"),[web(ciaInfo,"CIA 校方資訊")]),
 row("15:00","CIA 辦理入住","依入學許可書 15:00 入住。若提前抵達，照校方指示等候或辦入住、整理行李。","cia")],tip:"接機尚未確認；09:00 抵達機場不代表接機時間。\n返台兩人 12:15 搭機，不能等到 15:00 入住。7/17 若想先看校園需校方同意。8/14 同搭 BR282，建議 09:15 前到機場。"}
];
function legAction(r){if(!r.leg)return "";const {to,mode}=r.leg;let url,label;if(mode.includes("快船")){url=ocean;label="查船班"}else if(mode.includes("直飛")){url="https://www.evaair.com/zh-tw/";label="航班資訊"}else{url=directions(r.place,to,mode.startsWith("步行")?"walking":"driving");label="查看路線"}return ext(url,label,"rp-route-link");}
function renderDays(){
 $("days").innerHTML=days.map((d,i)=>`<article class="day-section" id="day${i+1}" ${i?"hidden":""}><div class="day-header compact-day"><div class="day-header-copy"><div class="day-date">DAY ${i+1} · ${d.date}</div><h3>${d.title}</h3><p>${d.desc}</p></div><p class="day-stay">${d.stay}${i<3?' · <a href="#city-hotels">查看住宿</a>':i===3?' · <a href="#mactan-hotels">查看住宿</a>':""}</p></div><details class="day-tip compact-tip"><summary>當日注意事項</summary><p>${d.tip}</p></details></article>`).join("");
}
renderDays();
const navLinks=[...document.querySelectorAll(".anchor-nav a")];
function activeSection(){let current="";const header=document.querySelector(".topbar").getBoundingClientRect().height;for(const a of navLinks){const el=$(a.dataset.section);if(el&&!el.hidden&&el.getBoundingClientRect().top<=Math.min(header+250,window.innerHeight*.45))current=a.dataset.section;}for(const a of navLinks){if(a.dataset.section===current){a.classList.add("active");a.setAttribute("aria-current","location")}else{a.classList.remove("active");a.removeAttribute("aria-current")}}}
let pending=false;window.addEventListener("scroll",()=>{if(!pending){pending=true;requestAnimationFrame(()=>{activeSection();pending=false})}},{passive:true});window.addEventListener("resize",activeSection);window.addEventListener("load",activeSection);activeSection();
const budget=[["住宿（市區 3 晚＋麥克坦 1 晚）",3000,5000],["薄荷島一日遊",3000,4500],["山區包車與 Grab",1000,1600],["餐飲",1500,2500],["門票與按摩",800,1500],["購物與其他",1000,2000]];
function renderBudget(n){$("budgetLabel").textContent=n===1?"每人預估 · NT$":"四人合計預估 · NT$";$("budgetAmount").textContent=(budget.reduce((s,b)=>s+b[1],0)*n).toLocaleString()+"–"+(budget.reduce((s,b)=>s+b[2],0)*n).toLocaleString();$("budgetRows").innerHTML=budget.map(([name,low,high])=>`<div class="budget-row"><div><span>${name}</span><span>NT$ ${(low*n).toLocaleString()}–${(high*n).toLocaleString()}</span></div><div class="bar"><i style="width:${high/5000*100}%"></i></div></div>`).join("");$("oneBudget").classList.toggle("selected",n===1);$("fourBudget").classList.toggle("selected",n===4);$("oneBudget").setAttribute("aria-pressed",n===1);$("fourBudget").setAttribute("aria-pressed",n===4)}
$("oneBudget").addEventListener("click",()=>renderBudget(1));$("fourBudget").addEventListener("click",()=>renderBudget(4));renderBudget(1);
const resources=[
 ["肉比頭 · 中文遊記","宿霧市與麥克坦島自由行攻略","景點、住宿、交通攻略。","https://zoebitalk.com/philippines/cebu/cebu-city-mactan/"],
 ["Nick.Day921 · 中文文章","宿霧自由行怎麼玩？","比較不同區域怎麼玩。","https://www.nick0921.com/post/cebu-travel-guide/"],
 ["Grab · 官方資訊","菲律賓叫車","使用 GrabCar，四人有行李時查看 6-Seater。","https://www.grab.com/ph/transport/"],
 ["PAGASA · 官方資訊","颱風與氣候資訊","雨季出發前查天氣與海況。","https://pagasa.dost.gov.ph/climate/tropical-cyclone-information"],
 ["Cebu Ocean Park · 官網","海洋公園票價與開放時間","Day 4 出發前確認門票及營業時間。","https://www.cebuoceanpark.com/tickets-and-hours"]
];
$("resourceGrid").innerHTML=resources.map(r=>`<a class="resource-card" href="${r[3]}" target="_blank" rel="noopener noreferrer"><small>${r[0]}</small><h4>${r[1]}</h4><p>${r[2]}</p></a>`).join("");
const checks=[["確認四人機票","7/14 BR281 08:00 出發；7/18、8/14 BR282 均 12:15 回程。核對開票與護照姓名。"],["簽證與 SSP","提前 4 天入境；確認 32 個日曆日的合法停留期限。"],["短期入境資格、護照與保險","依 2027 政策確認入境資格、保險及全員護照效期。"],["訂兩間雙人房 × 4 晚","7/14–17 市區住三晚；7/17–18 麥克坦住一晚。優先可取消房價。"],["預訂薄荷島一日遊與山區車輛","確認來回船票、接送、午餐、門票、停航退改；山區司機是否等候。勿重複買船票。"],["CIA 參觀（選擇性）","若家人想參觀，先向校方確認是否開放。"],["確認 CIA 7/18 機場接機","7/14 已入境，7/18 約 09:00 到機場；確認是否能接機、集合點、時間與費用。"],["7/18 四人機場交通","預約能載四人及全部行李的車，或分兩台；09:15 前抵達機場，兩人返台、兩人等接機。"],["確認免費行李額度","去程每人託運 1 件 23 kg；回程每人 2 件各 23 kg；手提每人 1 件 7 kg。核對各自電子機票。"],["出發前秤重並確認行李尺寸","託運每件三邊合計 ≤ 158 cm；登機箱 56 × 36 × 23 cm 或總和 ≤ 115 cm。出發前及回程前都要確認。"],["確認海洋公園門票","7/17（週六），先看 2027 年票價、開放時間與預訂方式。"]];
let status={};try{status=JSON.parse(localStorage.getItem("cebu-2027-checks")||"{}")||{};if(localStorage.getItem("cebu-2027-plan")!=="bohol-v2"){delete status[3];delete status[4];localStorage.setItem("cebu-2027-plan","bohol-v2")}if(localStorage.getItem("cebu-2027-airport-pickup")!=="v1"){delete status[6];delete status[7];localStorage.setItem("cebu-2027-airport-pickup","v1")}}catch{}
function updateChecks(){let total=checks.filter((_,i)=>status[i]).length;$("progress-count").textContent=`${total} / ${checks.length} 已確認`;$("progress-bar").style.width=`${total/checks.length*100}%`;try{localStorage.setItem("cebu-2027-checks",JSON.stringify(status))}catch{}}
function renderChecks(){$("checkItems").innerHTML=checks.map(([title,desc],i)=>`<label class="check-row"><input type="checkbox" data-check="${i}" ${status[i]?"checked":""}><span><strong>${title}</strong><small>${desc}</small></span></label>`).join("");$("checkItems").querySelectorAll("input").forEach(x=>x.addEventListener("change",()=>{status[x.dataset.check]=x.checked;updateChecks()}));updateChecks()}
$("resetChecks").addEventListener("click",()=>{status={};renderChecks()});renderChecks();
