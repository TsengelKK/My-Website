// -----------------------------------------------------------------------
// 1. MONGOLIA TOURS CATALOG DATA
// -----------------------------------------------------------------------
const mongoliaTours = [];

// Real tour photos from Wikimedia Commons (free licences). Each photo is credited on its card.
const tourPhotos = {
  'bg22-01': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/HorseRidingGorkhi-TereljNP_%284%29.jpg/1280px-HorseRidingGorkhi-TereljNP_%284%29.jpg", author: "CeeGee", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:HorseRidingGorkhi-TereljNP_(4).jpg" },
  'bg22-02': { url: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Mount_Khentii.jpg", author: "SaturneGeo", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Mount_Khentii.jpg" },
  'bg22-03': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Khongoryn_Els_05.jpg/1280px-Khongoryn_Els_05.jpg", author: "Bernard Gagnon", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Khongoryn_Els_05.jpg" },
  'bg22-04': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Tsaatans_in_Mongolia_18.jpg/1280px-Tsaatans_in_Mongolia_18.jpg", author: "MN5", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Tsaatans_in_Mongolia_18.jpg" },
  'bg22-05': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Elsen_tasarkhai1.jpg/1280px-Elsen_tasarkhai1.jpg", author: "MN5", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Elsen_tasarkhai1.jpg" },
  'bg22-06': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/PrezHorseHustai.jpg/1280px-PrezHorseHustai.jpg", author: "Kelsey Rideout", license: "CC BY 2.5", page: "https://commons.wikimedia.org/wiki/File:PrezHorseHustai.jpg" },
  'bg22-07': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Turtle_Rock%2C_Terelj_National_Park%2C_Mongolia_%2848810742481%29.jpg/1280px-Turtle_Rock%2C_Terelj_National_Park%2C_Mongolia_%2848810742481%29.jpg", author: "Dan Nevill", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Turtle_Rock,_Terelj_National_Park,_Mongolia_(48810742481).jpg" },
  'bg22-08': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Sainshand_railway_station.jpg/1280px-Sainshand_railway_station.jpg", author: "Dcastor", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Sainshand_railway_station.jpg" },
  'bg22-09': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Erdene_Zuu_Monastery_08.jpg/1280px-Erdene_Zuu_Monastery_08.jpg", author: "Bernard Gagnon", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Erdene_Zuu_Monastery_08.jpg" },
  'bg22-10': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Horse_in_Terelj-Gorkhi_National_park.jpg/1280px-Horse_in_Terelj-Gorkhi_National_park.jpg", author: "P. Lechien", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Horse_in_Terelj-Gorkhi_National_park.jpg" },
  'bg22-11': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Rock_formation_Baga_Gazaryn_Chuluu_in_northern_Gobi_%28Mongolia_2010_273%29.jpg/1280px-Rock_formation_Baga_Gazaryn_Chuluu_in_northern_Gobi_%28Mongolia_2010_273%29.jpg", author: "Einar Fredriksen", license: "CC BY-SA 2.0", page: "https://commons.wikimedia.org/wiki/File:Rock_formation_Baga_Gazaryn_Chuluu_in_northern_Gobi_(Mongolia_2010_273).jpg" },
  'bg22-12': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Ulaan_Tsutgalan_Waterfall.jpg/1280px-Ulaan_Tsutgalan_Waterfall.jpg", author: "Bernard Gagnon", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Ulaan_Tsutgalan_Waterfall.jpg" },
  'bg22-13': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Yolyn_Am_02.jpg/1280px-Yolyn_Am_02.jpg", author: "Bernard Gagnon", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Yolyn_Am_02.jpg" },
  'bg22-14': { url: "https://upload.wikimedia.org/wikipedia/commons/9/99/Tsagaan_Suvarga_Limestone_Cliffs_from_Mongolia.jpg", author: "Ujin Bold", license: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Tsagaan_Suvarga_Limestone_Cliffs_from_Mongolia.jpg" },
  'bg22-15': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Lake_Kh%C3%B6vsg%C3%B6l%2C_Mongolia.jpg/1280px-Lake_Kh%C3%B6vsg%C3%B6l%2C_Mongolia.jpg", author: "Bernard Gagnon", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Lake_Kh%C3%B6vsg%C3%B6l,_Mongolia.jpg" },
  'bg22-16': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Chinggis_Khaan_statue_Complex.jpg/1280px-Chinggis_Khaan_statue_Complex.jpg", author: "Zazaa Mongolia", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Chinggis_Khaan_statue_Complex.jpg" },
  'bg22-17': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Terkhiin_Tsagaan_Lake_01.jpg/1280px-Terkhiin_Tsagaan_Lake_01.jpg", author: "Bernard Gagnon", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Terkhiin_Tsagaan_Lake_01.jpg" },
  'bg22-18': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Bayanzag_10.jpg/1280px-Bayanzag_10.jpg", author: "Bernard Gagnon", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Bayanzag_10.jpg" },
  'bg22-19': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Ongii_Monastery_19.jpg/1280px-Ongii_Monastery_19.jpg", author: "Bernard Gagnon", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Ongii_Monastery_19.jpg" },
  'bg22-20': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Camels_at_Khongoryn_Els_01.jpg/1280px-Camels_at_Khongoryn_Els_01.jpg", author: "Bernard Gagnon", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Camels_at_Khongoryn_Els_01.jpg" },
  'bg22-21': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Trekking_around_Naiman_Nuur_Lakes_%2825102995717%29.jpg/1280px-Trekking_around_Naiman_Nuur_Lakes_%2825102995717%29.jpg", author: "Sergio Tittarini", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Trekking_around_Naiman_Nuur_Lakes_(25102995717).jpg" },
  'bg22-22': { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Tourist_camp_in_central_Mongolia_near_Tsenkher_Hot_Springs.jpg/1280px-Tourist_camp_in_central_Mongolia_near_Tsenkher_Hot_Springs.jpg", author: "Richard Mortel", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Tourist_camp_in_central_Mongolia_near_Tsenkher_Hot_Springs.jpg" }
};

// 22 tours (placeholder artwork is used only if a photo is missing)
function bgPlaceholder(label, region) {
  const hues = { 'Gobi Desert': [38, 25], 'Central Mongolia': [145, 195], 'Khuvsgul & North': [200, 225], 'Terelj National Park': [95, 160] };
  const h = hues[region] || [200, 220];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h[0]},55%,42%)"/><stop offset="1" stop-color="hsl(${h[1]},60%,22%)"/></linearGradient></defs><rect width="1200" height="900" fill="url(#g)"/><circle cx="930" cy="230" r="90" fill="rgba(255,255,255,.22)"/><path d="M0 700 Q300 560 600 680 T1200 640 V900 H0Z" fill="rgba(0,0,0,.22)"/><text x="70" y="800" font-family="Georgia,serif" font-size="54" fill="rgba(255,255,255,.85)">NUUDEL TRAILS</text><text x="70" y="740" font-family="Arial,sans-serif" font-size="38" fill="rgba(255,255,255,.7)">${region}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}
// [id, title, region, activity, days, label, price, rating, season, highlights, desc, itinerary "Day|Title|Desc;;..."]
const bgNewTours = [
  ['bg22-01','1 Day Terelj National Park & Horse Ride','Terelj National Park','Horse Riding',1,'1 Day (Full Day)',75,'5.00','Year-Round','Terelj National Park • Turtle Rock • Horse Ride','A full day out of Ulaanbaatar with a guided horse ride through Terelj.','09:00|Hotel Pickup|Drive to Terelj National Park.;;12:00|Horse Ride & Ger Lunch|Ride the valley and share a nomadic family lunch.;;17:00|Return|Drop-off in Ulaanbaatar.'],
  ['bg22-02','10 Day Horse Trekking in Khentii Mountain Area','Central Mongolia','Horse Riding',10,'10 Days / 9 Nights',1100,'4.00','June – September','Khentii Mountains • Multi-Day Horse Trek • Nomad Camps','Ride through the birthplace region of Chinggis Khaan with local horsemen and camp crew.','Days 1–2|Drive to Khentii|Meet your horses and wranglers.;;Days 3–8|Mountain Trek|Ride rivers, taiga and passes, camping nightly.;;Days 9–10|Return|Ride out and drive back to Ulaanbaatar.'],
  ['bg22-03','12 Day Great Gobi & Central Mongolia','Gobi Desert','Jeep Expedition',12,'12 Days / 11 Nights',1000,'5.00','May – September','Khongor Dunes • Yolyn Am • Orkhon Valley • Kharkhorin','Combine the southern Gobi and the green heart of Central Mongolia in one grand circuit.','Days 1–6|Great Gobi|Baga Gazriin, White Stupa, Yolyn Am, Khongor Dunes, Flaming Cliffs.;;Days 7–9|Ongi & Kharkhorin|Ongi Monastery, Elsen Tasarkhai and Erdene Zuu.;;Days 10–12|Orkhon Valley|Waterfall, horse riding and return to Ulaanbaatar.'],
  ['bg22-04','13 Day Central Mongolia & North Tsaatan People Tour','Khuvsgul & North','Nomadic Culture',13,'13 Days / 12 Nights',1100,'5.00','June – September','Tsaatan Reindeer Herders • Lake Khuvsgul • Kharkhorin','Travel from Central Mongolia to Lake Khuvsgul and the reindeer people of the northern taiga.','Days 1–4|Central Mongolia|Kharkhorin, Orkhon Valley and Tsenkher hot springs.;;Days 5–10|North Taiga|Horse trek to the Tsaatan reindeer herders.;;Days 11–13|Lake Khuvsgul|Shoreline time, then return.'],
  ['bg22-05','2 Day Central Mongolia Tour','Central Mongolia','Jeep Expedition',2,'2 Days / 1 Night',140,'5.00','April – November','Elsen Tasarkhai Dunes • Kharkhorin • Camel Ride','A quick two-day taste of the Mongolian heartland.','Day 1|Elsen Tasarkhai|Camel ride on the mini-Gobi dunes.;;Day 2|Kharkhorin|Erdene Zuu Monastery, then back to the city.'],
  ['bg22-06','2 Day Elsen Tasarkhai & Hustai National Park','Central Mongolia','Jeep Expedition',2,'2 Days / 1 Night',140,'5.00','April – November','Hustai National Park • Wild Takhi Horses • Sand Dunes','See Przewalski wild horses and ride camels across the mini-Gobi.','Day 1|Hustai National Park|Spot takhi wild horses on a guided drive.;;Day 2|Elsen Tasarkhai|Camel ride and dunes, then return.'],
  ['bg22-07','2 Day Terelj National Park Tour','Terelj National Park','Hiking',2,'2 Days / 1 Night',150,'5.00','Year-Round','Chinggis Khaan Statue • Turtle Rock • Ger Stay','Overnight in a ger camp in the granite valleys of Terelj.','Day 1|Statue & Terelj|Chinggis Khaan Statue, Turtle Rock and hiking.;;Day 2|Nomad Visit|Meet a herder family, then return to Ulaanbaatar.'],
  ['bg22-08','2 Night Terelj & Train to Gobi Sainshand Tour','Gobi Desert','Nomadic Culture',3,'3 Days / 2 Nights',160,'5.00','May – October','Terelj • Train to Sainshand • Gobi Sights','Start in Terelj and ride the train south into the Gobi.','Day 1|Terelj|Park sights and ger camp night.;;Day 2|Train to Sainshand|Travel by rail to the Gobi town of Sainshand.;;Day 3|Gobi Sights|Local sights, then return.'],
  ['bg22-09','3 Day Express Terelj & Kharkhorin','Central Mongolia','Jeep Expedition',3,'3 Days / 2 Nights',270,'5.00','April – November','Terelj • Elsen Tasarkhai • Kharkhorin','Terelj, the dunes and the old capital in three days.','Day 1|Terelj|Chinggis Statue and Turtle Rock.;;Day 2|Elsen Tasarkhai|Camel ride and drive to Kharkhorin.;;Day 3|Erdene Zuu|Monastery visit and return.'],
  ['bg22-10','3 Day Horse Ride in Terelj National Park','Terelj National Park','Horse Riding',3,'3 Days / 2 Nights',100,'5.00','May – September','Multi-Day Horse Ride • Terelj Valleys • Ger Camp','Three relaxed days in the saddle around Terelj.','Day 1|Pickup & First Ride|Meet your horse and ride the valley.;;Day 2|Mountain Ride|Longer ride through forest and meadows.;;Day 3|Final Ride|Ride out and return to Ulaanbaatar.'],
  ['bg22-11','3 Day Terelj National Park & Baga Gazriin Chuluu','Terelj National Park','Jeep Expedition',3,'3 Days / 2 Nights',210,'5.00','May – October','Terelj • Baga Gazriin Chuluu • Granite Rocks','Pair Terelj with the granite outcrops of Baga Gazriin Chuluu.','Day 1|Terelj|Statue, Turtle Rock and a ger camp.;;Day 2|Baga Gazriin Chuluu|Granite formations and monastery ruins.;;Day 3|Return|Drive back to Ulaanbaatar.'],
  ['bg22-12','4 Day Central Mongolia Tour','Central Mongolia','Jeep Expedition',4,'4 Days / 3 Nights',280,'5.00','April – November','Kharkhorin • Orkhon Waterfall • Hustai National Park','Monasteries, dunes, waterfalls and wild horses in four days.','Day 1|Kharkhorin|Elsen Tasarkhai camel ride and Erdene Zuu.;;Days 2–3|Orkhon Valley|Waterfall hike and local ger stay.;;Day 4|Hustai|Takhi wild horses, then return.'],
  ['bg22-13','4 Day Express Gobi Tour','Gobi Desert','Jeep Expedition',4,'4 Days / 3 Nights',280,'5.00','May – October','Yolyn Am • Khongor Dunes • Flaming Cliffs','Fast, flight-friendly Gobi highlights.','Day 1|Fly to Dalanzadgad|Transfer into Gurvansaikhan National Park.;;Day 2|Yolyn Am|Hike the vulture gorge.;;Days 3–4|Dunes & Cliffs|Khongor dunes, Flaming Cliffs and return.'],
  ['bg22-14','4 Day Terelj National Park & Gobi','Gobi Desert','Jeep Expedition',4,'4 Days / 3 Nights',320,'4.00','May – October','Terelj • Baga Gazriin Chuluu • Tsagaan Suvarga','Green valleys of Terelj, then the first landscapes of the Gobi.','Day 1|Terelj|Chinggis Statue, Turtle Rock.;;Day 2|Baga Gazriin Chuluu|Granite rocks and nomad family.;;Days 3–4|Tsagaan Suvarga|White Stupa cliffs, then return.'],
  ['bg22-15','5 Day Express Khuvsgul Lake Tour','Khuvsgul & North','Nomadic Culture',5,'5 Days / 4 Nights',400,'5.00','June – September','Lake Khuvsgul • Taiga Forest • Nomad Visit','Fly north to Mongolias Blue Pearl and stay by the lake.','Day 1|Fly to Murun|Transfer to Lake Khuvsgul.;;Days 2–4|Lake Khuvsgul|Hiking, boat trips and horse riding.;;Day 5|Return|Fly back to Ulaanbaatar.'],
  ['bg22-16','5 Day Terelj & Central Mongolia','Central Mongolia','Jeep Expedition',5,'5 Days / 4 Nights',400,'5.00','April – November','Terelj • Elsen Tasarkhai • Kharkhorin • Orkhon','Terelj plus the best of Central Mongolia.','Day 1|Terelj|Statue and Turtle Rock.;;Days 2–3|Dunes & Kharkhorin|Camel ride and Erdene Zuu.;;Days 4–5|Orkhon Valley|Waterfall, ger stay and return.'],
  ['bg22-17','6 Day Central Mongolia Tour','Central Mongolia','Nomadic Culture',6,'6 Days / 5 Nights',480,'5.00','May – September','Orkhon Waterfall • Tsenkher Hot Springs • Terkhiin Tsagaan Lake','A slow loop through Central Mongolias lakes, springs and valleys.','Days 1–2|Kharkhorin|Elsen Tasarkhai and Erdene Zuu.;;Days 3–4|Orkhon Valley|Waterfall and horse riding.;;Days 5–6|Tsenkher & White Lake|Hot springs, Terkhiin Tsagaan Lake, return.'],
  ['bg22-18','6 Day Great Gobi Tour in Mongolia','Gobi Desert','Jeep Expedition',6,'6 Days / 5 Nights',480,'5.00','May – October','Yolyn Am • Khongor Dunes • Flaming Cliffs • White Stupa','The classic Gobi loop with dunes, canyons and cliffs.','Day 1|Chinggis Statue & Terelj|Start east of Ulaanbaatar.;;Days 2–4|Gobi Core|Yolyn Am, Khongor Dunes and Bayanzag.;;Days 5–6|White Stupa & Return|Tsagaan Suvarga and drive back.'],
  ['bg22-19','7 Day Central Mongolia & Gobi','Gobi Desert','Jeep Expedition',7,'7 Days / 6 Nights',560,'5.00','May – September','Ikh Gazriin Chuluu • Ongi Monastery • Kharkhorin','Cross from the Gobi edge up to the Orkhon Valley.','Days 1–2|Ikh Gazriin Chuluu|Nature reserve and nomad visit.;;Days 3–4|Ongi & Dunes|Ongi Monastery ruins and Elsen Tasarkhai.;;Days 5–7|Kharkhorin & Orkhon|Erdene Zuu, waterfall and return.'],
  ['bg22-20','8 Day Central Mongolia & Great Gobi','Gobi Desert','Jeep Expedition',8,'8 Days / 7 Nights',880,'5.00','May – September','Great Gobi • Orkhon Waterfall • Kharkhorin','Two contrasting landscapes in one eight-day journey.','Days 1–4|Great Gobi|Yolyn Am, dunes and Flaming Cliffs.;;Days 5–6|Ongi & Kharkhorin|Monastery ruins and Erdene Zuu.;;Days 7–8|Orkhon Valley|Waterfall, horse riding and return.'],
  ['bg22-21','8 Day Central Mongolia & Horse Ride in 8 Lake Area','Central Mongolia','Horse Riding',8,'8 Days / 7 Nights',650,'5.00','June – September','Naiman Nuur Eight Lakes • Orkhon Valley • Horse Trek','Ride to the Eight Lakes after exploring Orkhon Valley.','Days 1–2|Kharkhorin & Orkhon|Erdene Zuu and horse fitting.;;Days 3–6|Eight Lakes Ride|Mountain passes and lakeside camps.;;Days 7–8|Return|Ride out and drive to Ulaanbaatar.'],
  ['bg22-22','9 Day Central Mongolia Tour & Terelj National Park','Central Mongolia','Nomadic Culture',9,'9 Days / 8 Nights',675,'5.00','May – September','Orkhon Valley • Tsenkher Hot Springs • Terkhiin Tsagaan Lake • Terelj','Jeep, horse and camel in a nine-day cultural circuit.','Days 1–3|Kharkhorin & Orkhon|Dunes, monastery and local ger stay.;;Days 4–6|Hot Springs & White Lake|Tsenkher, Khorgo area and lake.;;Days 7–9|Terelj|Horse ride, Chinggis Statue and return.']
];
bgNewTours.forEach(t => mongoliaTours.push({
  id: t[0], title: t[1], region: t[2], activity: t[3], daysCount: t[4],
  durationCategory: t[4] <= 3 ? 'short' : (t[4] <= 8 ? 'medium' : 'long'),
  durationLabel: t[5], price: t[6], rating: t[7], season: t[8], highlights: t[9],
  image: tourPhotos[t[0]] ? tourPhotos[t[0]].url : bgPlaceholder(t[1], t[2]), photo: tourPhotos[t[0]] || null, desc: t[10],
  itinerary: t[11].split(';;').map(r => { const a = r.split('|'); return { day: a[0], title: a[1], desc: a[2] }; })
}));

// -----------------------------------------------------------------------
// 2. REGIONAL DETAILS DATA FOR DESTINATIONS VIEW
// -----------------------------------------------------------------------
const regionalGuidesData = [
  {
    regionKey: 'Gobi Desert',
    name: 'Great Gobi Desert (Southern Mongolia)',
    distance: '550 – 750 km South of Ulaanbaatar',
    bestSeason: 'May – October',
    image: 'photos/Great Gobi Desert.jpg',
    summary: 'Far from an empty wasteland, Mongolia’s Gobi is a dramatic tapestry of gravel plains, towering singing sand dunes, ice-filled mountain gorges, and fossil-rich red sandstone cliffs.',
    highlights: ['Khongoryn Els (Singing Dunes)', 'Bayanzag Flaming Cliffs', 'Yolyn Am Ice Gorge', 'Tsagaan Suvarga White Stupa']
  }, 
  {
    regionKey: 'Central Mongolia',
    name: 'Central Mongolia & UNESCO Orkhon Valley',
    distance: '360 – 480 km West of Ulaanbaatar',
    bestSeason: 'May – September',
    image: 'photos/Ulaan_tsutgalan_b07f14ab85.webp',
    summary: 'The cultural cradle of the nomadic empires. Rolling emerald hills dotted with white gers, free-roaming horse herds, volcanic waterfalls, and the 13th-century capital of Kharkhorin.',
    highlights: ['Kharkhorin & Erdene Zuu Monastery', 'Orkhon Waterfall', 'Tsenkher Natural Hot Springs', 'Naiman Nuur (Eight Lakes)']
  },
  {
    regionKey: 'Khuvsgul & North',
    name: 'Lake Khuvsgul & Northern Taiga (Tsaatan)',
    distance: '780 – 950 km Northwest of Ulaanbaatar',
    bestSeason: 'June – September',
    image: 'photos/khuvsgul-lake-also-known.jpg',
    summary: 'Known as the "Blue Pearl of Mongolia," Lake Khuvsgul holds nearly 70% of Mongolia’s fresh water. Further north in the Darkhad Depression live the Dukha (Tsaatan) reindeer herders.',
    highlights: ['Lake Khuvsgul Shoreline', 'Dukha (Tsaatan) Reindeer Camps', 'Darkhad Valley', 'Khoridol Saridag Mountains']
  },
  {
    regionKey: 'Terelj National Park',
    name: 'Gorkhi-Terelj National Park & Tsonjin Boldog',
    distance: '55 – 70 km East of Ulaanbaatar',
    bestSeason: 'Year-Round',
    image: 'photos/gorkhi terelj national park.jpeg',
    summary: 'Located just over an hour from downtown Ulaanbaatar, Terelj features dramatic granite rock formations, alpine larch forests, clear rivers, and easy access to nomadic horse riding.',
    highlights: ['40m Chinggis Khaan Statue', 'Melkhii Khad (Turtle Rock)', 'Aryabal Meditation Temple', 'Tuul River Valley']
  },
  {
    regionKey: 'Western Altai',
    name: 'Western Altai Mountains & Bayan-Ölgii',
    distance: '1,650 km West of Ulaanbaatar (2.5 hr Flight)',
    bestSeason: 'June – October',
    image: 'photos/Tavan_Bogd_Mountain.jpg',
    summary: 'Home to Mongolia’s highest glaciated peaks (Khüiten Peak at 4,374m) and the proud Kazakh eagle-hunting culture.',
    highlights: ['Altai Tavan Bogd National Park', 'Kazakh Golden Eagle Hunters', 'Potanin Glacier', 'Khoton & Khurgan Lakes']
  }
];

// -----------------------------------------------------------------------
// 3. INSTANT SPA "TELEPORT" ENGINE (DANISTA-STYLE PAGE SWITCHING)
// -----------------------------------------------------------------------
let currentActiveView = 'home';

function teleportTo(viewName, filterPreset = null) {
  // 1. Hide all views and activate target view
  document.querySelectorAll('.teleport-view').forEach(section => {
    section.classList.remove('active-view');
  });

  const targetSection = document.getElementById(`view-${viewName}`);
  if (targetSection) {
    targetSection.classList.add('active-view');
  }

  currentActiveView = viewName;

  // 2. Update Desktop Nav Active Pill
  document.querySelectorAll('.nav-link').forEach(btn => {
    if (btn.dataset.nav === viewName) {
      btn.classList.add('bg-cerulean-400', 'text-navy-950', 'font-bold');
      btn.classList.remove('text-mist', 'hover:text-snow', 'hover:bg-navy-800');
    } else {
      btn.classList.remove('bg-cerulean-400', 'text-navy-950', 'font-bold');
      btn.classList.add('text-mist', 'hover:text-snow', 'hover:bg-navy-800');
    }
  });

  // 3. Update Mobile Nav Active Pill
  document.querySelectorAll('.mnav-link').forEach(btn => {
    if (btn.dataset.mnav === viewName) {
      btn.classList.add('bg-cerulean-400', 'text-navy-950', 'font-bold');
      btn.classList.remove('text-mist', 'hover:bg-navy-800');
    } else {
      btn.classList.remove('bg-cerulean-400', 'text-navy-950', 'font-bold');
      btn.classList.add('text-mist', 'hover:bg-navy-800');
    }
  });

  // 4. Update Contextual Breadcrumb Bar
  const breadcrumbBar = document.getElementById('breadcrumb-bar');
  const breadcrumbLabel = document.getElementById('breadcrumb-current');
  const viewTitles = {
    home: 'Home',
    tours: 'Mongolia Tours & Expeditions',
    destinations: 'Destinations Regional Guide',
    about: 'About Nuudel Trails',
    guide: 'Mongolia Travel Guide',
    contact: 'Contact & Custom Trip'
  };

  if (viewName === 'home') {
    breadcrumbBar.classList.add('hidden');
  } else {
    breadcrumbBar.classList.remove('hidden');
    breadcrumbLabel.textContent = viewTitles[viewName] || viewName;
  }

  // 5. If teleporting to 'tours' with preset filters, apply them automatically
  if (viewName === 'tours') {
    if (filterPreset) {
      document.getElementById('tours-filter-region').value = filterPreset.region || 'All';
      document.getElementById('tours-filter-activity').value = filterPreset.activity || 'All';
      document.getElementById('tours-filter-duration').value = filterPreset.duration || 'All';
    }
    applyToursPageFilters();
  }

  // 6. Instant Scroll to Top (Teleport sensation)
  window.scrollTo({ top: 0, behavior: 'instant' });
  lucide.createIcons();
}

// Handle Home Hero Tour Search -> Teleports directly to Tours View with selected filters
function handleHomeTourSearch(e) {
  e.preventDefault();
  const region = document.getElementById('home-region').value;
  const activity = document.getElementById('home-activity').value;
  const duration = document.getElementById('home-duration').value;

  teleportTo('tours', { region, activity, duration });
}

// -----------------------------------------------------------------------
// 4. RENDER TOUR CARDS (USED ON BOTH HOME & TOURS VIEWS)
// -----------------------------------------------------------------------
function buildTourCardHTML(tour) {
  return `
    <div class="group bg-white rounded-3xl overflow-hidden shadow-md border border-slate-200 flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:border-cerulean-500 hover:shadow-xl">
      <div>
        <!-- Image -->
        <div class="relative aspect-[4/3] overflow-hidden img-fallback-bg">
          <img 
            src="${tour.image}" 
            onerror="this.style.display='none'"
            alt="${tour.title}" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent"></div>

          <!-- Top Badges -->
          <div class="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span class="px-3 py-1 rounded-full bg-navy-900/90 backdrop-blur-md text-snow text-[11px] font-bold uppercase tracking-wider">
              ${tour.region}
            </span>
          </div>

          <!-- Bottom Overlay -->
          <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between text-snow text-xs">
            <span class="font-medium flex items-center gap-1.5">
              <i data-lucide="compass" class="w-3.5 h-3.5 text-cerulean-400"></i>
              ${tour.activity}
            </span>
            <span class="px-2.5 py-1 rounded-full bg-navy-950/75 border border-cerulean-300/20 backdrop-blur-md font-semibold">
              ${tour.durationLabel}
            </span>
          </div>
        </div>

        <!-- Photo credit -->
        ${photoCreditHTML(tour.photo, 'px-6 pt-2')}

        <!-- Body -->
        <div class="p-6 pt-3">
          <div class="text-[11px] font-bold uppercase tracking-wider text-cerulean-600 mb-1.5">
            Season: ${tour.season}
          </div>
          <h3 class="font-serif text-xl sm:text-2xl text-slate-900 font-medium mb-2.5 group-hover:text-cerulean-600 transition-colors">
            ${tour.title}
          </h3>
          <p class="text-xs text-navy-900 font-semibold mb-3 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
            ${tour.highlights}
          </p>
          <p class="text-slate-600 text-sm leading-relaxed line-clamp-3">
            ${tour.desc}
          </p>
        </div>
      </div>

      <!-- Footer -->
      <div class="px-6 pb-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4 bg-white">
        <div>
          <span class="text-[10px] uppercase tracking-wider text-slate-400 block">From</span>
          <span class="font-serif text-2xl font-bold text-slate-900">$${tour.price.toLocaleString()}</span>
          <span class="text-xs text-slate-500">/ person</span>
        </div>

        <button 
          onclick="openTourModal('${tour.id}')" 
          class="px-5 py-2.5 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 shadow-sm"
        >
          <span>View Itinerary</span>
          <i data-lucide="arrow-up-right" class="w-4 h-4 text-cerulean-400"></i>
        </button>
      </div>
    </div>
  `;
}

function photoCreditHTML(photo, extraClass) {
  if (!photo) return '';
  return `<p class="${extraClass} text-[10px] text-slate-400 truncate">Photo: <a href="${photo.page}" target="_blank" rel="noopener" class="hover:text-cerulean-600 underline">${photo.author}</a> / Wikimedia Commons, ${photo.license}</p>`;
}

function renderHomeFeaturedTours() {
  const container = document.getElementById('home-featured-grid');
  if (!container) return;
  container.innerHTML = ['bg22-03','bg22-16','bg22-17'].map(id => mongoliaTours.find(t => t.id === id)).map(buildTourCardHTML).join('');
}

function applyToursPageFilters() {
  const regionVal = document.getElementById('tours-filter-region').value;
  const activityVal = document.getElementById('tours-filter-activity').value;
  const durationVal = document.getElementById('tours-filter-duration').value;
  const sortVal = document.getElementById('tours-sort').value;

  let results = mongoliaTours.filter(t => {
    const matchReg = regionVal === 'All' || t.region === regionVal;
    const matchAct = activityVal === 'All' || t.activity === activityVal;
    const matchDur = durationVal === 'All' || t.durationCategory === durationVal;
    return matchReg && matchAct && matchDur;
  });

  if (sortVal === 'price-asc') {
    results.sort((a, b) => a.price - b.price);
  } else if (sortVal === 'price-desc') {
    results.sort((a, b) => b.price - a.price);
  } else if (sortVal === 'days-asc') {
    results.sort((a, b) => a.daysCount - b.daysCount);
  }

  const grid = document.getElementById('all-tours-grid');
  const empty = document.getElementById('tours-empty-state');
  const countLabel = document.getElementById('tours-count-label');

  countLabel.textContent = `Showing ${results.length} Mongolia ${results.length === 1 ? 'Expedition' : 'Expeditions'}`;

  if (results.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
    grid.innerHTML = results.map(buildTourCardHTML).join('');
  }
  lucide.createIcons();
}

function resetToursFilters() {
  document.getElementById('tours-filter-region').value = 'All';
  document.getElementById('tours-filter-activity').value = 'All';
  document.getElementById('tours-filter-duration').value = 'All';
  document.getElementById('tours-sort').value = 'featured';
  applyToursPageFilters();
}

// -----------------------------------------------------------------------
// 5. RENDER DESTINATIONS VIEW LIST
// -----------------------------------------------------------------------
function renderDestinationsView() {
  const container = document.getElementById('destinations-detail-list');
  if (!container) return;

  container.innerHTML = regionalGuidesData.map((reg, idx) => `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-3xl bg-white shadow-md border border-slate-200">
      <div class="lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}">
        <div class="rounded-2xl overflow-hidden aspect-[16/11] img-fallback-bg border border-slate-200">
          <img src="${reg.image}" onerror="this.style.display='none'" alt="${reg.name}" class="w-full h-full object-cover" />
        </div>
      </div>
      <div class="lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}">
        <div class="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-cerulean-600 mb-2">
          <span>${reg.distance}</span>
          <span>•</span>
          <span>Best: ${reg.bestSeason}</span>
        </div>
        <h2 class="font-serif text-2xl sm:text-3xl text-slate-900 mb-3">${reg.name}</h2>
        <p class="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">${reg.summary}</p>
        <div class="flex flex-wrap gap-2 mb-6">
          ${reg.highlights.map(h => `<span class="px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-navy-900 text-xs font-semibold">${h}</span>`).join('')}
        </div>
        <button onclick="teleportTo('tours', { region: '${reg.regionKey}' })" class="px-6 py-3 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2 shadow-sm">
          <span>Explore ${reg.regionKey} Tours</span>
          <i data-lucide="arrow-right" class="w-4 h-4 text-cerulean-400"></i>
        </button>
      </div>
    </div>
  `).join('');
}

// -----------------------------------------------------------------------
// 6. TOUR ITINERARY & RESERVATION MODAL
// -----------------------------------------------------------------------
let activeModalTour = null;

function openTourModal(tourId) {
  const tour = mongoliaTours.find(t => t.id === tourId);
  if (!tour) return;
  activeModalTour = tour;

  document.getElementById('modal-tour-img').src = tour.image;
  document.getElementById('modal-tour-img').style.display = 'block';
  document.getElementById('modal-tour-region').textContent = tour.region;
  document.getElementById('modal-tour-duration').textContent = tour.durationLabel;
  document.getElementById('modal-tour-activity').textContent = tour.activity;
  document.getElementById('modal-tour-title').textContent = tour.title;
  document.getElementById('modal-tour-desc').textContent = tour.desc;
  document.getElementById('modal-tour-credit').innerHTML = photoCreditHTML(tour.photo, '');
  document.getElementById('modal-tour-base-price').textContent = `$${tour.price.toLocaleString()}`;

  document.getElementById('modal-tour-type').value = '1';
  document.getElementById('modal-tour-guests').value = 2;
  recalcTourModalPrice();

  const daysContainer = document.getElementById('modal-tour-days');
  daysContainer.innerHTML = tour.itinerary.map(item => `
    <div class="relative">
      <span class="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-cerulean-600 ring-4 ring-white"></span>
      <span class="text-xs font-bold uppercase tracking-wider text-cerulean-600 block">${item.day}</span>
      <h5 class="font-serif text-lg text-slate-900 font-semibold mt-0.5 mb-1">${item.title}</h5>
      <p class="text-sm text-slate-600 leading-relaxed">${item.desc}</p>
    </div>
  `).join('');

  const modal = document.getElementById('tour-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
  lucide.createIcons();
}

function closeTourModal() {
  const modal = document.getElementById('tour-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

function recalcTourModalPrice() {
  if (!activeModalTour) return;
  const mult = parseFloat(document.getElementById('modal-tour-type').value || '1');
  const guests = Math.max(1, parseInt(document.getElementById('modal-tour-guests').value || '1', 10));
  const perPerson = Math.round(activeModalTour.price * mult);
  const total = perPerson * guests;

  document.getElementById('modal-tour-base-price').textContent = `$${perPerson.toLocaleString()}`;
  document.getElementById('modal-tour-total').textContent = `$${total.toLocaleString()}`;
}

function confirmModalBooking() {
  const email = document.getElementById('modal-tour-email').value.trim();
  const date = document.getElementById('modal-tour-date').value;
  const guests = document.getElementById('modal-tour-guests').value;

  if (!email) {
    showToast('Please enter your email address to reserve this departure.');
    document.getElementById('modal-tour-email').focus();
    return;
  }

  closeTourModal();
  showToast(`Reservation request sent for ${activeModalTour.title} (${guests} guests, ${date}). Our Ulaanbaatar desk will email ${email} shortly.`);
  document.getElementById('modal-tour-email').value = '';
}

// -----------------------------------------------------------------------
// 7. CONTACT CUSTOM TRIP FORM HANDLERS
// -----------------------------------------------------------------------
function submitCustomContactForm(e) {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim() || 'Traveler';
  document.getElementById('contact-confirm-name').textContent = name.split(' ')[0];
  document.getElementById('custom-trip-form-wrapper').classList.add('hidden');
  document.getElementById('custom-trip-confirmation').classList.remove('hidden');
  lucide.createIcons();
}

function resetCustomContactForm() {
  document.getElementById('custom-trip-form-wrapper').classList.remove('hidden');
  document.getElementById('custom-trip-confirmation').classList.add('hidden');
}

// -----------------------------------------------------------------------
// 8. UTILITIES & INITIALIZATION
// -----------------------------------------------------------------------
function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('hidden');
}

function showToast(msg) {
  const banner = document.getElementById('toast-banner');
  document.getElementById('toast-message').textContent = msg;
  banner.classList.remove('hidden');
  setTimeout(() => {
    banner.classList.add('hidden');
  }, 5000);
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeTourModal();
});

document.getElementById('tour-modal').addEventListener('click', (e) => {
  if (e.target.id === 'tour-modal') closeTourModal();
});

window.addEventListener('DOMContentLoaded', () => {
  renderHomeFeaturedTours();
  applyToursPageFilters();
  renderDestinationsView();
  lucide.createIcons();
});
