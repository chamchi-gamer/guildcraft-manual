// Guildcraft Field Manual
const L=(en,ko)=>({en,ko});
const LANGUAGES={
 "en": "English",
 "ko": "한국어"
};
const EXTRA_TRANSLATIONS={};
const UI={
 "contents": {
  "en": "CONTENTS",
  "ko": "목차"
 },
 "side": {
  "en": "A guide for those who would raise a banner in a broken world.",
  "ko": "부서진 세계에서 새로운 깃발을 세울 이들을 위한 안내서."
 },
 "footer": {
  "en": "The Field Manual",
  "ko": "모험가 안내서"
 },
 "skip": {
  "en": "Skip to content",
  "ko": "본문으로 건너뛰기"
 },
 "prev": {
  "en": "Previous chapter",
  "ko": "이전 장"
 },
 "next": {
  "en": "Next chapter",
  "ko": "다음 장"
 },
 "all": {
  "en": "All classes",
  "ko": "모든 클래스"
 },
 "tank": {
  "en": "Tank",
  "ko": "탱커"
 },
 "damage": {
  "en": "Damage",
  "ko": "딜러"
 },
 "healer": {
  "en": "Healer",
  "ko": "힐러"
 },
 "resource": {
  "en": "Class resource",
  "ko": "고유 자원"
 },
 "culture": {
  "en": "Culture & homeland",
  "ko": "문화와 고향"
 },
 "talent": {
  "en": "Aptitudes",
  "ko": "종족 적성"
 },
 "tension": {
  "en": "Historical tensions",
  "ko": "역사적 갈등"
 },
 "close": {
  "en": "Close image",
  "ko": "이미지 닫기"
 },
 "open": {
  "en": "Enlarge artwork",
  "ko": "작품 확대"
 },
 "language": {
  "en": "Language",
  "ko": "언어"
 },
 "menu": {
  "en": "Contents",
  "ko": "목차"
 },
 "artnote": {
  "en": "Concept art, not final in-game footage.",
  "ko": "컨셉아트이며 최종 인게임 화면이 아닙니다."
 }
};
const CHAPTERS=[
 {
  "id": "cover",
  "n": "00",
  "title": {
   "en": "The Field Manual",
   "ko": "모험가 안내서"
  },
  "desc": {
   "en": "A record of a world in ruins and the guilds that rise from it.",
   "ko": "몰락한 세계와 그 잔해에서 일어서는 길드의 기록."
  }
 },
 {
  "id": "history",
  "n": "I",
  "title": {
   "en": "The Broken World",
   "ko": "부서진 세계"
  },
  "desc": {
   "en": "The old world, its conflicts and the unfolding disaster.",
   "ko": "옛 세계의 질서와 갈등, 그리고 진행 중인 대재앙."
  }
 },
 {
  "id": "races",
  "n": "III",
  "title": {
   "en": "The Peoples",
   "ko": "세계의 종족"
  },
  "desc": {
   "en": "Ten peoples, their cultures, talents and ancient rivalries.",
   "ko": "열 종족의 문화와 재능, 오래된 갈등."
  }
 },
 {
  "id": "classes",
  "n": "IV",
  "title": {
   "en": "The Calling of Heroes",
   "ko": "영웅들의 소명"
  },
  "desc": {
   "en": "Twelve classes and the paths of tank, damage and healing.",
   "ko": "열두 클래스와 방어·공격·치유의 전문화."
  }
 },
 {
  "id": "guild",
  "n": "V",
  "title": {
   "en": "The Age of Guilds",
   "ko": "길드의 시대"
  },
  "desc": {
   "en": "Charters, companions, strongholds and the work of rebuilding.",
   "ko": "길드 헌장, 동료, 거점과 재건의 여정."
  }
 },
 {
  "id": "expeditions",
  "n": "VI",
  "title": {
   "en": "Expeditions & Raids",
   "ko": "원정과 레이드"
  },
  "desc": {
   "en": "Journey into the ruins, face their guardians, and return to the banner.",
   "ko": "폐허를 탐험하고 수호자와 맞서며 깃발 아래로 돌아오는 여정."
  }
 },
 {
  "id": "art",
  "n": "VII",
  "title": {
   "en": "The Art Gallery",
   "ko": "컨셉아트 화랑"
  },
  "desc": {
   "en": "Illustrations of the world and its adventurers.",
   "ko": "세계와 모험가들을 담은 삽화."
  }
 },
 {
  "id": "figures",
  "n": "V",
  "title": {
   "en": "People of Renown",
   "ko": "주요 인물"
  },
  "desc": {
   "en": "Names preserved in history, legend and literature.",
   "ko": "역사와 전승, 문학에 이름을 남긴 인물들."
  }
 }
];
const COVER={
 "subtitle": {
  "en": "Being a record of the old peoples, their banners, and the calamity now upon us",
  "ko": "옛 종족과 그들의 깃발, 그리고 오늘의 재앙에 관한 기록"
 },
 "tag": {
  "en": "HEROES FALL. GUILDS ENDURE.",
  "ko": "영웅은 쓰러져도, 길드는 살아남는다."
 },
 "caption": {
  "en": "PLATE I · UNDER THE CRIMSON SKY",
  "ko": "도판 I · 붉은 하늘 아래"
 },
 "intro": {
  "en": "Not long ago, a traveller could cross the border of one kingdom and find a different coin, a different tongue and a different law on the other side. Now the roads are broken, the messengers do not return, and the names of cities are spoken with a question rather than a certainty. No map can tell us which gates still stand open.\nThose who remain gather beneath whatever banners they can raise. A knight without a lord, a craftsman without a forge and a wanderer without a road must learn to share one fire. These pages preserve what we know of the world that was, and what little we have learned of the dangers that lie ahead.",
  "ko": "얼마 전까지만 해도 여행자는 왕국의 국경을 넘으며 다른 화폐와 언어, 법률을 마주하곤 했다. 이제 길은 끊기고 전령은 돌아오지 않는다. 사람들은 도시의 이름을 입에 올릴 때마다 그곳이 아직 건재한지 묻는다. 어느 성문이 여전히 열려 있는지 알려 줄 지도는 없다.\n살아남은 자들은 손에 닿는 천 조각으로 깃발을 세운다. 주군을 잃은 기사와 대장간을 잃은 장인, 길을 잃은 방랑자가 이제 하나의 모닥불을 나누어야 한다. 이 책에는 우리가 알던 옛 세계와 앞으로 마주할 위험에 관해 전해지는 얼마 안 되는 기록을 모았다."
 },
 "browse": {
  "en": "Within this volume",
  "ko": "이 책에 담긴 이야기"
 }
};
const HISTORY=[
 [
  {
   "en": "Before the Catastrophe",
   "ko": "대재앙 이전"
  },
  {
   "en": "The Age of Crowns",
   "ko": "왕관의 시대"
  },
  {
   "en": "In the days of the old crowns, the world was never one kingdom, nor was peace its natural condition. Trade caravans carried dwarven metalwork and distant books through human towns, while elven scholars and wandering Furkin followed roads that crossed many frontiers. Kings swore alliances and broke them; a border that brought prosperity in one generation might become a battlefield in the next. Peoples mingled long before the present calamity, and their histories cannot be separated cleanly by blood.",
   "ko": "옛 왕관의 시대에도 세상은 하나의 왕국이 아니었으며 평화 또한 당연한 것이 아니었다. 상단은 드워프의 금속 제품과 먼 지방의 서적을 인간의 도시로 실어 날랐고, 엘프 학자와 퍼킨 여행자들은 여러 국경을 넘나들었다. 군주들은 동맹을 맺고 파기했다. 한 세대에 번영을 가져온 국경이 다음 세대에는 전장이 되기도 했다. 종족들은 재앙이 닥치기 훨씬 전부터 함께 살아왔기에, 그 역사를 혈통에 따라 나누어 기록할 수는 없다."
  }
 ],
 [
  {
   "en": "Before the Catastrophe",
   "ko": "대재앙 이전"
  },
  {
   "en": "The war of the three banners",
   "ko": "세 깃발의 전쟁"
  },
  {
   "en": "Among the old wars, many accounts recall a campaign in which human, elven and dwarven hosts stood together against orc and goblin forces. Some chroniclers call it the War of Three Banners. Dwarven songs remember the warrior who held a bridge alone while his companions withdrew. Other peoples tell the story from the opposite bank. Neither the first cause nor the judgment of that war is agreed upon in all surviving accounts. Its scars remain in the old fortifications and in the grudges carried by those who now share a guild banner.",
   "ko": "옛 전쟁의 기록 가운데 인간과 엘프, 드워프의 군세가 오크와 고블린의 세력에 맞서 함께 싸웠다는 이야기가 남아 있다. 일부 기록자는 이를 세 깃발의 전쟁이라 부른다. 드워프의 노래는 동료가 철수할 때 홀로 교량을 지켰던 전사를 기억한다. 강 건너편에는 또 다른 이야기가 전해진다. 전쟁의 발단과 그 옳고 그름에 대해서는 남은 기록들조차 일치하지 않는다. 오래된 요새와 오늘날 같은 길드 깃발 아래 모인 이들의 원한에는 여전히 그 전쟁의 흔적이 남아 있다."
  }
 ],
 [
  {
   "en": "The recent past",
   "ko": "얼마 전"
  },
  {
   "en": "The Catastrophe",
   "ko": "대재앙"
  },
  {
   "en": "The first warnings did not reach every town at once. Some still believed their armies could contain the danger when the roads began to fail. Orders ceased to arrive; isolated garrisons were left to their own judgment. Fragments of testimony speak of strange creatures and events that old learning could not explain. Yet neither the cause of the Catastrophe nor the extent of its reach is known. A report of silence is not proof that a kingdom has fallen.",
   "ko": "첫 경고가 모든 마을에 동시에 닿은 것은 아니었다. 길이 끊기기 시작할 때에도 군대가 위협을 막아낼 수 있으리라 믿는 이들이 있었다. 명령은 도착하지 않았고 고립된 수비대는 스스로 판단해야 했다. 남은 증언에는 기이한 괴물과 옛 지식으로 설명할 수 없는 현상이 등장한다. 그러나 대재앙의 원인도 그 범위도 알려지지 않았다. 소식이 끊겼다는 사실만으로 왕국이 멸망했다고 말할 수는 없다."
  }
 ],
 [
  {
   "en": "The present",
   "ko": "현재"
  },
  {
   "en": "The Age of Guilds",
   "ko": "길드의 시대"
  },
  {
   "en": "The calamity has not passed. At makeshift camps, people who once served different lords now mend the same palisades and count the same dwindling provisions. Their banners are newly sewn, their halls little more than shelter from the weather. They call themselves guilds, bound less by a vision of glory than by the need to live through another day. Old loyalties have not vanished; whether these new bonds can endure is a question for those who carry them into battle.",
   "ko": "재앙은 아직 끝나지 않았다. 급히 마련된 야영지에서는 서로 다른 군주를 섬기던 이들이 같은 목책을 고치고 줄어드는 식량을 헤아린다. 그들의 깃발은 이제 막 기워졌고 회관이라 부르는 곳도 겨우 비바람을 피할 정도다. 그들은 스스로를 길드라 부른다. 영광의 약속보다 하루를 더 살아남아야 한다는 절박함이 그들을 묶고 있다. 옛 충성심은 사라지지 않았다. 새로운 유대가 얼마나 오래 이어질지는 그 깃발을 들고 싸우는 이들에게 달려 있다."
  }
 ]
];
const CLASSES=[
 [
  "Warrior",
  "전사",
  null,
  {
   "en": "Long before the Catastrophe, warriors stood in the ranks of royal armies, clan hosts and companies of mercenaries. Their training is the art of holding a line when others falter, or breaking an enemy’s line when the moment comes.",
   "ko": "대재앙 이전부터 전사는 왕국의 군대와 부족의 군세, 용병단의 대열에 섰다. 동료가 흔들릴 때 전열을 지키거나 때가 왔을 때 적의 전열을 무너뜨리는 것이 그들의 기예다."
  },
  []
 ],
 [
  "Paladin",
  "성기사",
  null,
  {
   "en": "A paladin’s shield is borne in service of a sacred oath. In the old kingdoms, knightly orders and temples taught the arts of protection and judgment. A fallen temple need not mean a broken vow.",
   "ko": "성기사의 방패는 성스러운 맹세를 위해 들어 올리는 것이다. 옛 왕국의 기사단과 신전에서는 보호와 심판의 기예를 가르쳤다. 신전이 무너졌다고 맹세마저 깨지는 것은 아니다."
  },
  []
 ],
 [
  "Hunter",
  "사냥꾼",
  null,
  {
   "en": "Hunters know the signs left in mud, the habits of beasts and the value of a well-placed arrow. Their eyes and knowledge once guided travellers through wild places; the guilds have greater need of them now.",
   "ko": "사냥꾼은 진흙에 남은 흔적과 야수의 습성, 정확히 날아간 화살의 가치를 안다. 그들의 눈과 지식은 여행자를 야생에서 인도해 왔으며 오늘의 길드에는 그 재능이 더욱 필요하다."
  },
  []
 ],
 [
  "Rogue",
  "도적",
  null,
  {
   "en": "Not every rogue learned the trade in a thieves’ den. Scouts, locksmiths and guides have long relied on quiet feet and quick hands. On the battlefield they wait for the opening another warrior creates.",
   "ko": "모든 도적이 도둑의 소굴에서 기예를 배운 것은 아니다. 척후병과 자물쇠 기술자, 길잡이들은 오래전부터 조용한 발걸음과 민첩한 손에 의지했다. 전장에서는 동료가 만들어 낸 빈틈을 기다린다."
  },
  []
 ],
 [
  "Mage",
  "마법사",
  null,
  {
   "en": "Mages have studied the laws of spellcraft in schools, libraries and private chambers since the old age. To shape flame, frost or arcane force is to wield learning as a weapon, but knowledge alone does not guarantee safety.",
   "ko": "마법사는 옛 시대부터 학파와 도서관, 개인 연구실에서 주문의 법칙을 연구해 왔다. 화염과 냉기, 비전의 힘을 빚는 것은 지식을 무기로 삼는 일이지만 지식만으로 안전이 보장되지는 않는다."
  },
  []
 ],
 [
  "Priest",
  "사제",
  null,
  {
   "en": "Priests tended the wounded, buried the dead and offered sanctuary long before the old temples fell silent. In a company they keep faith with the living through healing, purification and protection.",
   "ko": "사제는 옛 신전이 침묵하기 오래전부터 부상자를 돌보고 죽은 자를 묻으며 안식을 제공했다. 원정대에서는 치유와 정화, 보호를 통해 산 자와의 약속을 지킨다."
  },
  []
 ],
 [
  "Shaman",
  "주술사",
  null,
  {
   "en": "Shamans keep traditions that bind the living to spirits and ancestral knowledge. Orc and troll rites have their own histories; neither can be understood merely as a lesser form of scholarly magic.",
   "ko": "주술사는 산 자와 정령, 조상의 지식을 잇는 전통을 간직한다. 오크와 트롤의 의례에는 저마다의 역사가 있으며 학술 마법의 미숙한 형태로 이해할 수는 없다."
  },
  []
 ],
 [
  "Druid",
  "드루이드",
  null,
  {
   "en": "Druids follow the cycles of growth and decay, learning to draw upon the resilience of the living world. Their arts may shelter a companion, restrain a foe or turn nature’s power against a threat.",
   "ko": "드루이드는 성장과 쇠퇴의 순환을 따르며 살아 있는 세계의 회복력을 활용하는 법을 익힌다. 그 기예는 동료를 보호하고 적을 속박하며 자연의 힘으로 위협에 맞서기도 한다."
  },
  []
 ],
 [
  "Warlock",
  "흑마법사",
  null,
  {
   "en": "The arts of curses, bindings and forbidden pacts have always inspired both fascination and fear. Warlocks pursue such powers by many paths; the purpose for which a spell is used matters as much as its source.",
   "ko": "저주와 구속, 금지된 계약의 기예는 오래전부터 호기심과 두려움을 함께 불러일으켰다. 흑마법사는 여러 길을 통해 그 힘을 추구하며 주문의 근원만큼이나 그것을 사용하는 목적이 중요하다."
  },
  []
 ],
 [
  "Bard",
  "음유시인",
  null,
  {
   "en": "Bards carried news, stories and songs between the cities of the old world. Their voices kept histories alive even where books were scarce. In battle a familiar refrain may lend courage and rhythm to a weary company.",
   "ko": "음유시인은 옛 도시들 사이를 오가며 소식과 이야기, 노래를 전했다. 책이 귀한 곳에서도 그 목소리는 역사를 이어 주었다. 전장에서는 익숙한 노랫가락이 지친 동료에게 용기와 호흡을 되찾게 할 수 있다."
  },
  []
 ],
 [
  "Monk",
  "수도사",
  null,
  {
   "en": "Monastic disciplines teach that a weapon is not the only means of mastering a fight. Through the training of body and mind, monks learn to turn aside danger, strike with purpose and aid those who stand beside them.",
   "ko": "수도사의 전통은 무기만이 싸움을 다스리는 수단은 아니라고 가르친다. 육체와 정신의 수련을 통해 위험을 흘려보내고 정확히 타격하며 곁에 선 이들을 돕는 법을 배운다."
  },
  []
 ],
 [
  "Artificer",
  "기술자",
  null,
  {
   "en": "Artificers earned their place in workshops and laboratories, turning metals, reagents and clever devices to practical ends. In the field a remedy, a repaired mechanism or an explosive can be as decisive as a spell.",
   "ko": "기술자는 공방과 연구실에서 금속과 시약, 기발한 장치를 실용적인 목적으로 활용하며 자리를 얻었다. 원정에서는 약제 하나와 수리한 장치, 폭발물이 주문만큼 결정적일 때도 있다."
  },
  []
 ]
];
const GUILD={
 "intro": {
  "en": "A guild is born wherever the old protection fails and people agree to stand together. Its first hall may be no more than a roof patched against rain. Its first stores may consist of what a handful of companions carried from the road. Before the guildmaster dreams of renown, there must be food, a place to rest and enough hands to defend the camp.",
  "ko": "옛 질서의 보호가 닿지 않는 곳에서 사람들이 함께 서기로 뜻을 모으면 길드가 태어난다. 첫 회관은 비를 막으려고 기운 지붕에 불과할지도 모른다. 첫 보급품은 몇몇 동료가 길 위에서 가져온 물건이 전부일 수도 있다. 길드장이 명성을 꿈꾸기 전에 식량과 쉴 곳, 야영지를 지킬 손이 있어야 한다."
 },
 "charter": {
  "en": "Beneath the banner, lay down the crown. Betray neither companion nor contract. Remember those who fall, and guard the tomorrow of those who remain.",
  "ko": "깃발 아래에서는 왕관을 내려놓는다. 동료와 계약을 저버리지 않는다. 쓰러진 자를 기억하고 살아남은 자의 내일을 지킨다."
 },
 "buildings": [
  [
   "Guild Hall",
   "길드 회관",
   "Recruitment, administration and expansion.",
   "모집과 운영, 거점 확장."
  ],
  [
   "Tavern",
   "선술집",
   "New companions, rumors and morale.",
   "새로운 동료와 소문, 사기 관리."
  ],
  [
   "Forge",
   "대장간",
   "Equipment crafting and upgrades.",
   "장비 제작 및 강화."
  ],
  [
   "Training Grounds",
   "훈련소",
   "Practice and character development.",
   "훈련과 캐릭터 성장."
  ],
  [
   "Infirmary",
   "치유소",
   "Treatment and recovery.",
   "치료와 회복."
  ],
  [
   "Archive & Workshop",
   "기록관과 공방",
   "Knowledge, research and construction.",
   "지식과 연구, 건설."
  ]
 ],
 "relationships": {
  "en": "Old banners are not so easily forgotten. An Arden veteran may still remember the battles against the Grey March; a warrior of the March may remember a different injury. Sharing a watch or surviving the same battle can change the way two companions regard one another, though a new charter alone cannot erase their histories.",
  "ko": "옛 깃발은 그리 쉽게 잊히지 않는다. 아르덴의 참전 용사는 회색황야와 벌인 전투를 기억할 것이며 회색황야의 전사는 또 다른 상처를 기억할 수 있다. 함께 불침번을 서고 같은 전투에서 살아남는 경험은 서로를 바라보는 시선을 바꿀 수 있지만, 새로운 헌장 한 장으로 그들의 역사가 지워지지는 않는다."
 }
};
const EXP={
 "intro": {
  "en": "Beyond the camp lie roads no longer watched, abandoned stores and places where survivors may still wait for help. Send a company of up to ten adventurers, choose their route and weigh the danger against what may be recovered. When the guild has cleared the required expeditions, it can attempt a raid, a succession of formidable boss battles. Victory opens the next chapter of the campaign. A defeated company returns to the guild base; recovered resources can help rebuild and prepare another expedition.",
  "ko": "야영지 너머에는 더 이상 경비가 없는 도로와 방치된 보급소, 아직 구조를 기다리는 이들이 있을지도 모르는 장소가 있다. 최대 열 명의 모험가를 파견하여 경로를 고르고 위험과 회수할 수 있는 물자의 가치를 저울질하라. 필요한 던전을 클리어하면 강적들과 연달아 맞서는 레이드에 도전할 수 있다. 승리는 다음 여정을 열어 주며, 패배한 원정대는 길드 거점으로 돌아온다. 회수한 자원은 거점을 재건하고 다음 원정을 준비하는 데 쓰인다."
 },
 "steps": [
  [
   "Prepare",
   "준비",
   "Recruit and specialize your company.",
   "길드원을 모집하고 전문화를 선택한다."
  ],
  [
   "Explore",
   "탐험",
   "Choose paths, encounter enemies and discover resources.",
   "경로를 선택하고 적과 자원을 발견한다."
  ],
  [
   "Raid",
   "레이드",
   "Face a sequence of bosses.",
   "연속적인 보스전에 도전한다."
  ],
  [
   "Rebuild",
   "재건",
   "Return after defeat and invest recovered resources.",
   "패배 후 귀환하여 회수한 자원에 투자한다."
  ]
 ],
 "regions": []
};
const ART=[
 [
  "raid.webp",
  {
   "en": "Under the Crimson Sky",
   "ko": "붉은 하늘 아래"
  },
  {
   "en": "Early key art · a company faces an otherworldly adversary.",
   "ko": "초기 키아트 · 이계의 적과 맞서는 모험가들."
  },
  true
 ],
 [
  "header-logo.webp",
  {
   "en": "Blood & Banners",
   "ko": "블러드 앤 배너스"
  },
  {
   "en": "Official title emblem.",
   "ko": "공식 타이틀 로고."
  },
  true
 ],
 [
  "concept-1.webp",
  {
   "en": "Steel and Light",
   "ko": "강철과 빛"
  },
  {
   "en": "Warrior and priest · character concept.",
   "ko": "전사와 사제 · 캐릭터 컨셉."
  },
  false
 ],
 [
  "concept-2.webp",
  {
   "en": "The Last Archer",
   "ko": "최후의 궁수"
  },
  {
   "en": "Ranged adventurer · character concept.",
   "ko": "원거리 모험가 · 캐릭터 컨셉."
  },
  false
 ],
 [
  "concept-3.webp",
  {
   "en": "Strength of the Clans",
   "ko": "부족의 힘"
  },
  {
   "en": "Dwarf and orc fighters · character concept.",
   "ko": "드워프와 오크 전사 · 캐릭터 컨셉."
  },
  false
 ],
 [
  "concept-4.webp",
  {
   "en": "Forbidden Arts",
   "ko": "금지된 기술"
  },
  {
   "en": "Magic and shadow · character concept.",
   "ko": "마법과 그림자 · 캐릭터 컨셉."
  },
  false
 ],
 [
  "races/human.webp",
  {
   "en": "Human",
   "ko": "인간"
  },
  {
   "en": "Race illustration · representative adventurer, not a named historical figure.",
   "ko": "종족 삽화 · 특정 역사적 인물이 아닌 종족 대표 이미지."
  },
  false
 ],
 [
  "races/troll.webp",
  {
   "en": "Troll",
   "ko": "트롤"
  },
  {
   "en": "Race illustration · representative adventurer, not a named historical figure.",
   "ko": "종족 삽화 · 특정 역사적 인물이 아닌 종족 대표 이미지."
  },
  false
 ],
 [
  "races/elf.webp",
  {
   "en": "Elf",
   "ko": "엘프"
  },
  {
   "en": "Race illustration · representative adventurer, not a named historical figure.",
   "ko": "종족 삽화 · 특정 역사적 인물이 아닌 종족 대표 이미지."
  },
  false
 ],
 [
  "races/dwarf.webp",
  {
   "en": "Dwarf",
   "ko": "드워프"
  },
  {
   "en": "Race illustration · representative adventurer, not a named historical figure.",
   "ko": "종족 삽화 · 특정 역사적 인물이 아닌 종족 대표 이미지."
  },
  false
 ],
 [
  "races/furkin.webp",
  {
   "en": "Furkin",
   "ko": "퍼킨"
  },
  {
   "en": "Race illustration · representative adventurer, not a named historical figure.",
   "ko": "종족 삽화 · 특정 역사적 인물이 아닌 종족 대표 이미지."
  },
  false
 ],
 [
  "races/unbound.webp",
  {
   "en": "The Unbound",
   "ko": "언바운드"
  },
  {
   "en": "Race illustration · representative adventurer, not a named historical figure.",
   "ko": "종족 삽화 · 특정 역사적 인물이 아닌 종족 대표 이미지."
  },
  false
 ]
];
const HEADINGS={
 "realms": {
  "en": "The old allegiances",
  "ko": "옛 동맹 관계"
 },
 "history": {
  "en": "A chronicle of the Catastrophe",
  "ko": "대재앙의 연대기"
 },
 "races": {
  "en": "Peoples beneath the banner",
  "ko": "깃발 아래의 종족"
 },
 "classes": {
  "en": "Disciplines of war and wonder",
  "ko": "전투와 기적의 기술"
 },
 "guild": {
  "en": "Raise a new banner",
  "ko": "새로운 깃발을 세우다"
 },
 "expeditions": {
  "en": "Beyond the safety of the walls",
  "ko": "성벽 너머의 여정"
 },
 "art": {
  "en": "Plates from the artist’s folio",
  "ko": "화가의 기록에 담긴 도판"
 }
};
const LAST_BEACON={
 "kicker": {
  "en": "DUNGEON I · TIER I",
  "ko": "첫 번째 던전 · 티어 1"
 },
 "title": {
  "en": "The Last Beacon",
  "ko": "꺼지지 않는 봉화"
 },
 "region": {
  "en": "Abandoned Borderlands · Northern Fortress",
  "ko": "버려진 국경지대 · 북쪽 국경 요새"
 },
 "story": [
  {
   "en": "A beacon still burns above the northern border fortress. Its light once guided travellers and warned the frontier of danger. Now those who see it from afar dare to hope that a garrison still holds the walls, and that there might be food, weapons and somewhere to sleep without fear. No trustworthy message has reached the camp to confirm it.",
   "ko": "북쪽 국경 요새 위에 아직 봉화가 타오른다. 한때 그 불빛은 여행자의 길을 밝히고 변경에 위험을 알렸다. 이제 멀리서 봉화를 바라보는 사람들은 수비대가 아직 성벽을 지키고 있으리라, 식량과 무기, 두려움 없이 잠들 곳이 남아 있으리라 기대한다. 그러나 이를 확인해 줄 믿을 만한 소식은 야영지에 닿지 않았다."
  },
  {
   "en": "The roads grow more dangerous and the supplies at camp will not last. The newly raised guild must decide whether to follow that distant fire. There is no king to commission this journey and no promise of glory. For now, finding somewhere safe is enough.",
   "ko": "길은 갈수록 위험해지고 야영지의 물자도 오래 버티지 못할 것이다. 이제 막 깃발을 세운 길드는 저 먼 불빛을 따라갈지 결정해야 한다. 원정을 명할 왕도 영광의 약속도 없다. 지금은 안전한 곳을 찾는 것만으로 충분하다."
  }
 ],
 "contractTitle": {
  "en": "Before departure",
  "ko": "출정에 앞서"
 },
 "contract": {
  "en": "A light still burns in the north. No one knows who remains there, or whether the road is safe. But if we stay here much longer, there may be nothing left for us. Gather your weapons. Whatever still holds an edge will do.",
  "ko": "북쪽에 아직 불빛이 보인다. 그곳에 누가 남아 있는지, 길이 안전한지는 아무도 모른다. 하지만 여기서 더 기다린다면 우리에게 남는 것도 없을 것이다. 무기를 챙겨라. 아직 날이 서 있는 것이라면 무엇이든 좋다."
 },
 "objectiveTitle": {
  "en": "Your mission",
  "ko": "원정 목표"
 },
 "objective": {
  "en": "Find shelter, aid survivors, recover useful equipment and investigate the northern fortress.",
  "ko": "안전한 거처를 찾고 생존자를 도우며 쓸 만한 장비를 회수하고 북쪽 요새를 조사하라."
 },
 "partyTitle": {
  "en": "Recommended company",
  "ko": "권장 원정대"
 },
 "party": {
  "en": "A balanced company of five is a good starting point; up to ten adventurers can embark. A tank, three damage dealers and a healer are one possible formation.",
  "ko": "균형 잡힌 5인 원정대가 출발점으로 적합하며 최대 10명까지 출정할 수 있다. 탱커 1명, 딜러 3명, 힐러 1명은 편성 예시이다."
 },
 "fieldTitle": {
  "en": "Three acts of the journey",
  "ko": "세 막의 여정"
 },
 "fieldIntro": {
  "en": "The road leads from the borderlands through the garrison and toward the flame. Choose risks, rest and exploration with care.",
  "ko": "국경지대에서 수비대를 지나 봉화로 향하는 여정. 위험과 휴식, 탐색 사이에서 신중하게 선택하라."
 },
 "locations": [
  [
   {
    "en": "Act I · The Forsaken Borderlands",
    "ko": "제1막 · 버려진 국경지대"
   },
   {
    "en": "Beyond the camp, hungry beasts haunt the roads and raiders take advantage of the broken watch. Refugees gather wherever a fire can be kept alive. A plundered village and the abandoned remains of a caravan bear witness to those who took the same road before you.",
    "ko": "야영지를 나서면 굶주린 야수가 길을 배회하고 약탈자가 무너진 경비를 틈탄다. 피난민들은 불을 피울 수 있는 곳이면 어디든 모인다. 약탈당한 마을과 버려진 마차의 잔해에는 앞서 같은 길을 떠난 이들의 흔적이 남아 있다."
   }
  ],
  [
   {
    "en": "Act II · The Silent Garrison",
    "ko": "제2막 · 침묵하는 수비대"
   },
   {
    "en": "The road reaches the outer defences of the fortress, its barracks and the improvised shelters left behind by the garrison. Search for those who still need aid, and for equipment that can be put to use. The signs of recent disorder should not be mistaken for the ruins of some long-forgotten age.",
    "ko": "길은 요새의 외곽 방어시설과 병영, 수비대가 급히 마련했던 쉼터로 이어진다. 여전히 도움을 기다리는 이와 다시 사용할 수 있는 장비를 찾아라. 최근의 혼란이 남긴 흔적을 오래전에 잊힌 시대의 폐허로 오해해서는 안 된다."
   }
  ],
  [
   {
    "en": "Act III · The Undying Flame",
    "ko": "제3막 · 꺼지지 않는 불꽃"
   },
   {
    "en": "The light above the fortress is closer now. Yet those who have seen the dead upon these roads speak of things they cannot explain. Take stock of your companions and provisions before climbing farther toward the tower.",
    "ko": "요새 위의 불빛은 이제 가까이 있다. 그러나 이 길에서 망자를 목격한 이들은 설명할 수 없는 일들을 이야기한다. 더 높은 곳의 봉화탑으로 향하기 전에 동료와 남은 물자를 살펴라."
   }
  ]
 ],
 "dangersTitle": {
  "en": "Threats along the road",
  "ko": "길 위의 위협"
 },
 "dangers": {
  "en": "The roads are haunted by starving beasts, raiders, deserters and ghouls. Death has long been known to release such dangers upon the world, yet travellers speak of unfamiliar behaviour among the risen. Remember that the Unbound are not ghouls: a frightened newly risen soul may be hostile, while another may offer aid.",
  "ko": "굶주린 야수와 약탈자, 탈영병, 구울이 길을 위협한다. 죽은 자가 다시 일어나는 일은 오래전부터 알려져 있었으나 여행자들은 망자의 낯선 행동을 이야기한다. 언바운드는 구울과 다르다는 사실을 기억하라. 최근 되살아나 두려움에 빠진 이가 적대적으로 행동할 수도 있지만 다른 이는 도움을 줄 수 있다."
 },
 "adviceTitle": {
  "en": "A guildmaster’s counsel",
  "ko": "길드장을 위한 조언"
 },
 "advice": {
  "en": "Read scouting reports, protect the rear line and consider condition before choosing a dangerous route. You may encounter survivors who could become new companions.",
  "ko": "정찰 보고서를 읽고 후열을 보호하며 위험한 경로를 선택하기 전 컨디션을 살펴라. 새로운 동료가 될 수 있는 생존자를 만날 수도 있다."
 },
 "rewardsTitle": {
  "en": "Spoils of the expedition",
  "ko": "원정의 전리품"
 },
 "rewards": {
  "en": "Recover weapons, armor and trinkets of Common and Uncommon quality to help the guild survive the next expedition.",
  "ko": "일반(흰색) 및 고급(녹색) 등급의 무기와 방어구, 장신구를 회수해 다음 원정에 대비하라."
 },
 "closing": {
  "en": "The light still burns in the north.",
  "ko": "북쪽에 아직 불빛이 보인다."
 }
};
