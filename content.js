// Public Field Manual data.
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
  "en": "A companion to the Age of Broken Crowns",
  "ko": "부서진 왕관의 시대를 위한 안내서"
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
  "en": "The Catastrophe has only recently begun. Roads are cut, orders go unanswered, and refugees gather beneath improvised banners. You lead a guild formed not to save the world, but to survive it. This manual records the peoples, traditions and dangers awaiting your company.",
  "ko": "대재앙은 발생한 지 얼마 되지 않았다. 길이 끊기고 명령은 응답을 잃었으며 피난민들이 급조된 깃발 아래 모인다. 당신은 세계를 구하기 위해서가 아니라 살아남기 위해 결성된 길드의 장이다. 이 안내서는 원정대가 마주할 종족과 전통, 위협을 기록한다."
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
   "en": "Nations traded, fought and made alliances. Race and citizenship were never the same thing; many cultures shared roads, markets and knowledge.",
   "ko": "국가들은 교역하고 전쟁을 벌이며 동맹을 맺었다. 종족과 국적은 같지 않았으며 여러 문화가 길과 시장, 지식을 공유했다."
  }
 ],
 [
  {
   "en": "Before the Catastrophe",
   "ko": "대재앙 이전"
  },
  {
   "en": "An old war",
   "ko": "오래된 전쟁"
  },
  {
   "en": "Human, elven and dwarven forces joined against orc and goblin forces. Different peoples remember the war differently; its causes and outcome are not recorded here.",
   "ko": "인간·엘프·드워프 세력은 연합하여 오크·고블린 세력과 싸운 적이 있다. 종족마다 그 전쟁에 대한 기억은 다르며 원인과 결과는 이곳에 기록하지 않는다."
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
   "en": "A terrible upheaval spread across the known lands. Armies resisted, roads failed and communications broke down. No survivor knows its full extent or true cause.",
   "ko": "끔찍한 재앙이 알려진 땅으로 확산되었다. 군대가 맞섰지만 도로와 연락망은 무너졌다. 재앙의 전체 범위와 진짜 원인은 누구도 알지 못한다."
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
   "en": "The disaster is still unfolding. Survivors gather beneath improvised banners in search of shelter, supplies and comrades. No one knows which kingdoms still stand.",
   "ko": "재앙은 아직 진행 중이다. 생존자들은 거처와 물자, 동료를 찾아 급조한 깃발 아래 모인다. 어떤 왕국이 아직 건재한지는 알 수 없다."
  }
 ]
];
const CLASSES=[
 [
  "Warrior",
  "전사",
  null,
  {
   "en": "Steel, discipline and battlefield experience.",
   "ko": "강철과 규율, 전장의 경험."
  },
  []
 ],
 [
  "Paladin",
  "성기사",
  null,
  {
   "en": "Sacred vows survive the fall of their temples.",
   "ko": "신전이 무너져도 성스러운 맹세는 남는다."
  },
  []
 ],
 [
  "Hunter",
  "사냥꾼",
  null,
  {
   "en": "Trackers and survivalists of the wilderness.",
   "ko": "야생의 추적자이자 생존 전문가."
  },
  []
 ],
 [
  "Rogue",
  "도적",
  null,
  {
   "en": "Unseen hands wield unconventional methods.",
   "ko": "보이지 않는 손은 비정규 전술을 활용한다."
  },
  []
 ],
 [
  "Mage",
  "마법사",
  null,
  {
   "en": "Scholars of the laws underlying magic.",
   "ko": "마법을 이루는 법칙을 연구하는 학자."
  },
  []
 ],
 [
  "Priest",
  "사제",
  null,
  {
   "en": "Faith, spiritual care and sanctuary.",
   "ko": "신앙과 영혼의 돌봄, 성역."
  },
  []
 ],
 [
  "Shaman",
  "주술사",
  null,
  {
   "en": "Mediators between spirits and the living.",
   "ko": "정령과 산 자 사이를 중재한다."
  },
  []
 ],
 [
  "Druid",
  "드루이드",
  null,
  {
   "en": "Guardians of growth, decay and renewal.",
   "ko": "성장과 쇠퇴, 순환의 수호자."
  },
  []
 ],
 [
  "Warlock",
  "흑마법사",
  null,
  {
   "en": "Researchers of forbidden powers and binding pacts.",
   "ko": "금지된 힘과 계약을 연구하는 자."
  },
  []
 ],
 [
  "Bard",
  "음유시인",
  null,
  {
   "en": "Traveling keepers of histories and song.",
   "ko": "역사와 노래를 전하는 방랑자."
  },
  []
 ],
 [
  "Monk",
  "수도사",
  null,
  {
   "en": "Disciplined body and mind become weapons.",
   "ko": "단련한 육체와 정신을 무기로 삼는다."
  },
  []
 ],
 [
  "Artificer",
  "기술자",
  null,
  {
   "en": "Craft, alchemy and devices rebuild civilization.",
   "ko": "제작과 연금술, 장치로 문명을 재건한다."
  },
  []
 ]
];
const GUILD={
 "intro": {
  "en": "As old institutions lose their ability to protect people, survivors form independent guilds. The guildmaster’s first task is to keep companions alive and build a place to return to.",
  "ko": "기존 조직이 사람들을 지키지 못하자 생존자들이 독립 길드를 결성한다. 길드장의 첫 임무는 동료를 살리고 돌아올 거점을 마련하는 것이다."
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
  "en": "Old allegiances influence dialogue and party composition. An Arden veteran may distrust a Grey March warrior, but a Free Cities upbringing or shared battles can change that relationship. Race is not destiny; individual experience matters.",
  "ko": "옛 소속은 대화와 파티 구성에 영향을 준다. 아르덴의 참전 용사는 회색황야 전사를 불신할 수 있지만, 자유도시에서의 성장 경험이나 공동 전투를 통해 관계가 달라질 수 있다. 종족이 운명을 결정하지 않으며 개인의 경험이 중요하다."
 }
};
const EXP={
 "intro": {
  "en": "A guild sends a party of up to ten into branching expeditions. Along the way, encounters and resources shape the journey. At critical points, consecutive raid bosses test the party. A cleared raid opens the next session; a party wipe returns the player to the guild base, where recovered resources can support construction and operations.",
  "ko": "길드는 최대 10명의 파티를 분기형 원정에 파견한다. 전투와 자원이 여정을 변화시키며 일정 지점에서는 연속 레이드 보스들이 파티를 시험한다. 레이드 클리어 후 다음 세션으로 진입하고 전멸하면 길드 거점으로 돌아와 수집한 자원으로 건설과 운영을 진행한다."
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
   "en": "A beacon still burns at a fortress in the north. Survivors hope that soldiers, food, weapons or shelter remain there, but communications are unreliable and the roads are unsafe.",
   "ko": "북쪽 국경 요새의 봉화가 여전히 타오른다. 생존자들은 군대와 식량, 무기, 쉼터가 남아 있기를 바라지만 연락은 제대로 닿지 않고 길의 안전도 보장되지 않는다."
  },
  {
   "en": "A newly formed guild sets out in search of somewhere safe. It is not a quest to save the world, but a struggle to survive.",
   "ko": "새롭게 결성된 길드는 안전한 장소를 찾아 떠난다. 세계를 구하기 위한 여정이 아니라 살아남기 위한 첫 원정이다."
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
    "en": "Hungry beasts, raiders and displaced survivors line the roads. Look for traces of those who travelled before you.",
    "ko": "굶주린 야수와 약탈자, 피난민이 길 위에 있다. 먼저 떠난 이들의 흔적을 찾아보라."
   }
  ],
  [
   {
    "en": "Act II · The Silent Garrison",
    "ko": "제2막 · 침묵하는 수비대"
   },
   {
    "en": "Explore the fortress defenses and barracks, and seek survivors and supplies among the abandoned military facilities.",
    "ko": "요새의 방어시설과 병영을 지나 버려진 군사 시설에서 생존자와 물자를 찾아라."
   }
  ],
  [
   {
    "en": "Act III · The Undying Flame",
    "ko": "제3막 · 꺼지지 않는 불꽃"
   },
   {
    "en": "The journey climbs toward the beacon. Strange reports of the dead make careful preparation essential.",
    "ko": "여정은 봉화탑을 향해 이어진다. 망자에 관한 기이한 증언에 대비해 충분히 준비하라."
   }
  ]
 ],
 "dangersTitle": {
  "en": "Threats along the road",
  "ko": "길 위의 위협"
 },
 "dangers": {
  "en": "Beasts, raiders, deserters and ghouls threaten travellers. Some newly risen Unbound may be confused or hostile, while others may be willing to help. Undeath itself is not new; its recent unusual manifestations are the mystery.",
  "ko": "야수와 약탈자, 탈영병, 구울이 여행자를 위협한다. 최근 되살아난 언바운드 가운데 혼란으로 적대적인 이도, 협력할 수 있는 이도 있다. 언데드 자체가 새로운 것이 아니라 최근의 기이한 변화가 수수께끼다."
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
