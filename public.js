/* Public handbook translations. No internal balance coefficients. */
const PUBLIC_RACES = {
 "human": {
  "combat": {
   "en": "Determination",
   "ko": "불굴의 의지"
  },
  "combatDesc": {
   "en": "Gain skill charge once per battle when gravely wounded.",
   "ko": "전투 중 체력이 크게 낮아지면 한 번 스킬 게이지를 얻는다."
  },
  "expedition": {
   "en": "Diplomacy",
   "ko": "외교술"
  },
  "expeditionDesc": {
   "en": "Open extra recruitment and negotiation choices.",
   "ko": "모집과 협상에서 추가 선택지를 발견한다."
  }
 },
 "dwarf": {
  "combat": {
   "en": "Stoneblood",
   "ko": "암석의 혈통"
  },
  "combatDesc": {
   "en": "Resist physical damage, stuns and knockback.",
   "ko": "물리 피해와 기절, 밀쳐내기에 저항한다."
  },
  "expedition": {
   "en": "Master Artisan",
   "ko": "장인의 손길"
  },
  "expeditionDesc": {
   "en": "Reduce repair and construction costs when assigned at the guild.",
   "ko": "거점에 배치되면 수리와 건설 비용을 줄인다."
  }
 },
 "elf": {
  "combat": {
   "en": "Keen Senses",
   "ko": "예리한 감각"
  },
  "combatDesc": {
   "en": "Land critical strikes more often and recover from blindness sooner.",
   "ko": "치명타 확률이 높고 실명에서 더 빨리 회복한다."
  },
  "expedition": {
   "en": "Ancient Memory",
   "ko": "고대의 기억"
  },
  "expeditionDesc": {
   "en": "Discover hidden options in arcane ruins.",
   "ko": "마법 유적의 숨겨진 선택지를 발견한다."
  }
 },
 "orc": {
  "combat": {
   "en": "Unbroken Spirit",
   "ko": "꺾이지 않는 정신"
  },
  "combatDesc": {
   "en": "Deal more damage and healing while wounded.",
   "ko": "체력이 낮을 때 공격과 치유 효과가 강화된다."
  },
  "expedition": {
   "en": "Clan Endurance",
   "ko": "부족의 인내"
  },
  "expeditionDesc": {
   "en": "Lose less condition after battles.",
   "ko": "전투 이후 컨디션 감소량이 적다."
  }
 },
 "halfling": {
  "combat": {
   "en": "Lightfoot",
   "ko": "가벼운 발걸음"
  },
  "combatDesc": {
   "en": "Move swiftly and evade attacks more often.",
   "ko": "이동이 빠르고 공격을 더 잘 회피한다."
  },
  "expedition": {
   "en": "Campcraft",
   "ko": "야영술"
  },
  "expeditionDesc": {
   "en": "Improve the company’s recovery at rest stops.",
   "ko": "휴식 지점에서 원정대의 컨디션 회복을 돕는다."
  }
 },
 "gnome": {
  "combat": {
   "en": "Ingenuity",
   "ko": "기발함"
  },
  "combatDesc": {
   "en": "Begin battles with extra skill charge.",
   "ko": "전투 시작 시 추가 스킬 게이지를 얻는다."
  },
  "expedition": {
   "en": "Inventiveness",
   "ko": "창의성"
  },
  "expeditionDesc": {
   "en": "Assist research at the guild and technological encounters.",
   "ko": "길드 연구와 기술 관련 이벤트에 도움을 준다."
  }
 },
 "goblin": {
  "combat": {
   "en": "Survival Instinct",
   "ko": "생존 본능"
  },
  "combatDesc": {
   "en": "Reduce damage from the first critical hit suffered in each battle.",
   "ko": "전투마다 처음 받는 치명타 피해를 줄인다."
  },
  "expedition": {
   "en": "Scavenger",
   "ko": "수집가"
  },
  "expeditionDesc": {
   "en": "Find extra scrap during expeditions.",
   "ko": "원정에서 추가 고철을 발견할 수 있다."
  }
 },
 "troll": {
  "combat": {
   "en": "Ancient Regeneration",
   "ko": "고대의 재생력"
  },
  "combatDesc": {
   "en": "Recover health periodically; burning weakens regeneration.",
   "ko": "주기적으로 체력을 회복하지만 연소 상태에서는 재생력이 약해진다."
  },
  "expedition": {
   "en": "Herbal Lore",
   "ko": "약초 지식"
  },
  "expeditionDesc": {
   "en": "Find medicinal herbs in the wilderness.",
   "ko": "야생에서 약초를 추가로 발견할 수 있다."
  }
 },
 "lizardfolk": {
  "combat": {
   "en": "Scaled Hide",
   "ko": "비늘 갑피"
  },
  "combatDesc": {
   "en": "Resist poison and physical damage.",
   "ko": "독 피해와 물리 피해에 저항한다."
  },
  "expedition": {
   "en": "Ancient Oath",
   "ko": "고대의 맹세"
  },
  "expeditionDesc": {
   "en": "Unlock choices in marshes and ancient temples.",
   "ko": "습지와 고대 사원에서 추가 선택지를 발견한다."
  }
 },
 "unbound": {
  "combat": {
   "en": "Deathless Will",
   "ko": "죽지 않는 의지"
  },
  "combatDesc": {
   "en": "Immune to ordinary poison and disease, resistant to fear, but vulnerable to holy damage.",
   "ko": "일반적인 독과 질병에 면역이고 공포에 강하지만 신성 피해에 취약하다."
  },
  "expedition": {
   "en": "Tireless",
   "ko": "불면의 육체"
  },
  "expeditionDesc": {
   "en": "Tire more slowly, but recover less condition at rest.",
   "ko": "피로가 천천히 쌓이지만 휴식 시 컨디션 회복도 적다."
  }
 }
};
const PUBLIC_CLASSES = {
 "warrior": {
  "passive": {
   "en": "Battle Hardened",
   "ko": "전투 단련"
  },
  "desc": {
   "en": "Gain extra skill charge when attacking or taking hits.",
   "ko": "공격하거나 피격될 때 추가 게이지를 얻는다."
  },
  "specs": [
   {
    "name": {
     "en": "Bastion",
     "ko": "철벽"
    },
    "role": "tank",
    "skill": {
     "en": "Shield Wall",
     "ko": "방패의 벽"
    },
    "desc": {
     "en": "Reduce incoming damage and taunt nearby foes.",
     "ko": "받는 피해를 줄이고 주변 적을 도발한다."
    }
   },
   {
    "name": {
     "en": "Weaponmaster",
     "ko": "무기 달인"
    },
    "role": "damage",
    "skill": {
     "en": "Sundering Strike",
     "ko": "분쇄의 일격"
    },
    "desc": {
     "en": "Strike a foe, weaken armor and expose it to follow-up attacks.",
     "ko": "적을 타격하고 방어력을 낮추며 후속 공격의 기회를 만든다."
    }
   },
   {
    "name": {
     "en": "Berserker",
     "ko": "광전사"
    },
    "role": "damage",
    "skill": {
     "en": "Blood Frenzy",
     "ko": "피의 광란"
    },
    "desc": {
     "en": "Attack faster and grow stronger as health falls.",
     "ko": "공격 속도가 빨라지고 체력이 낮을수록 피해량이 증가한다."
    }
   }
  ]
 },
 "hunter": {
  "passive": {
   "en": "Hunter's Mark",
   "ko": "사냥감 표식"
  },
  "desc": {
   "en": "Repeated attacks against the same target increase damage.",
   "ko": "같은 대상을 연속 공격하면 피해량이 증가한다."
  },
  "specs": [
   {
    "name": {
     "en": "Beastwarden",
     "ko": "야수 수호자"
    },
    "role": "tank",
    "skill": {
     "en": "Guardian's Roar",
     "ko": "수호자의 포효"
    },
    "desc": {
     "en": "Order a beast to taunt foes and endure incoming damage.",
     "ko": "야수에게 적을 도발하고 피해를 견디도록 명령한다."
    }
   },
   {
    "name": {
     "en": "Marksman",
     "ko": "명사수"
    },
    "role": "damage",
    "skill": {
     "en": "Aimed Shot",
     "ko": "조준 사격"
    },
    "desc": {
     "en": "Fire a precise armor-piercing shot and mark the target.",
     "ko": "방어력을 관통하는 정밀 사격으로 대상에게 표식을 남긴다."
    }
   },
   {
    "name": {
     "en": "Trapper",
     "ko": "함정술사"
    },
    "role": "damage",
    "skill": {
     "en": "Snaring Trap",
     "ko": "속박의 덫"
    },
    "desc": {
     "en": "Damage and root clustered enemies.",
     "ko": "밀집한 적에게 피해를 주고 이동을 제한한다."
    }
   }
  ]
 },
 "rogue": {
  "passive": {
   "en": "Opportunist",
   "ko": "기회 포착"
  },
  "desc": {
   "en": "Gain critical chance against enemies occupied by allies.",
   "ko": "아군과 교전 중인 적에게 치명타 확률이 증가한다."
  },
  "specs": [
   {
    "name": {
     "en": "Assassin",
     "ko": "암살자"
    },
    "role": "damage",
    "skill": {
     "en": "Backstab",
     "ko": "기습"
    },
    "desc": {
     "en": "Strike harder against a foe occupied by another ally.",
     "ko": "다른 아군과 교전 중인 적에게 강력한 기습을 가한다."
    }
   },
   {
    "name": {
     "en": "Duelist",
     "ko": "결투가"
    },
    "role": "damage",
    "skill": {
     "en": "Riposte",
     "ko": "반격"
    },
    "desc": {
     "en": "Evade attacks and counter when an opportunity arises.",
     "ko": "공격을 회피하고 기회가 생기면 반격한다."
    }
   },
   {
    "name": {
     "en": "Saboteur",
     "ko": "교란자"
    },
    "role": "damage",
    "skill": {
     "en": "Crippling Strike",
     "ko": "무력화"
    },
    "desc": {
     "en": "Interrupt a foe, slow its attacks and expose its defenses.",
     "ko": "적의 기술을 차단하고 공격 속도를 낮추며 방어를 노출시킨다."
    }
   }
  ]
 },
 "priest": {
  "passive": {
   "en": "Blessing",
   "ko": "축복"
  },
  "desc": {
   "en": "Bless allies with improved healing received; offensive priests gain holy damage.",
   "ko": "아군의 받는 치유량을 높이며 공격 전문화는 신성 피해가 강화된다."
  },
  "specs": [
   {
    "name": {
     "en": "Divine",
     "ko": "신성"
    },
    "role": "healer",
    "skill": {
     "en": "Mend",
     "ko": "치유"
    },
    "desc": {
     "en": "Heal wounded allies and cleanse poison or disease.",
     "ko": "부상당한 아군을 치유하고 독 또는 질병을 해제한다."
    }
   },
   {
    "name": {
     "en": "Sanctuary",
     "ko": "성역"
    },
    "role": "healer",
    "skill": {
     "en": "Sacred Sanctuary",
     "ko": "신성한 성역"
    },
    "desc": {
     "en": "Shield vulnerable allies and cleanse harmful effects.",
     "ko": "위험한 상태의 아군에게 보호막을 씌우고 해로운 효과를 해제한다."
    }
   },
   {
    "name": {
     "en": "Oracle",
     "ko": "신탁자"
    },
    "role": "damage",
    "skill": {
     "en": "Revelation",
     "ko": "계시"
    },
    "desc": {
     "en": "Deal holy damage and weaken an enemy’s attacks.",
     "ko": "신성 피해를 주고 적의 공격력을 낮춘다."
    }
   }
  ]
 },
 "paladin": {
  "passive": {
   "en": "Sacred Oath",
   "ko": "성스러운 맹세"
  },
  "desc": {
   "en": "Shield nearby allies when they become critically wounded.",
   "ko": "주변 아군이 위급해지면 보호막을 부여한다."
  },
  "specs": [
   {
    "name": {
     "en": "Warden",
     "ko": "수호기사"
    },
    "role": "tank",
    "skill": {
     "en": "Oath of Protection",
     "ko": "수호의 맹세"
    },
    "desc": {
     "en": "Protect yourself and nearby allies while taunting enemies.",
     "ko": "자신과 주변 아군을 보호하며 적을 도발한다."
    }
   },
   {
    "name": {
     "en": "Inquisitor",
     "ko": "심판관"
    },
    "role": "damage",
    "skill": {
     "en": "Divine Judgment",
     "ko": "신성한 심판"
    },
    "desc": {
     "en": "Strike with holy power and dispel an enemy boon.",
     "ko": "신성한 힘으로 공격하고 적의 강화 효과를 제거한다."
    }
   },
   {
    "name": {
     "en": "Lightkeeper",
     "ko": "빛의 수호자"
    },
    "role": "healer",
    "skill": {
     "en": "Hand of Mercy",
     "ko": "자비의 손길"
    },
    "desc": {
     "en": "Heal the most wounded ally and grant a protective shield.",
     "ko": "가장 위급한 아군을 집중 치유하고 보호막을 부여한다."
    }
   }
  ]
 },
 "mage": {
  "passive": {
   "en": "Arcane Study",
   "ko": "비전 연구"
  },
  "desc": {
   "en": "Build magical power with each signature spell during battle.",
   "ko": "전투 중 핵심 주문을 사용할수록 마법 피해가 강화된다."
  },
  "specs": [
   {
    "name": {
     "en": "Pyromancer",
     "ko": "화염술사"
    },
    "role": "damage",
    "skill": {
     "en": "Firestorm",
     "ko": "화염 폭풍"
    },
    "desc": {
     "en": "Scorch clustered enemies and leave them burning.",
     "ko": "밀집한 적을 불태우고 연소 효과를 남긴다."
    }
   },
   {
    "name": {
     "en": "Frostweaver",
     "ko": "냉기술사"
    },
    "role": "damage",
    "skill": {
     "en": "Frozen Prison",
     "ko": "서리 감옥"
    },
    "desc": {
     "en": "Freeze and chill clustered foes, creating openings for follow-up attacks.",
     "ko": "밀집한 적을 빙결·냉각시켜 후속 공격의 기회를 만든다."
    }
   },
   {
    "name": {
     "en": "Arcanist",
     "ko": "비전술사"
    },
    "role": "damage",
    "skill": {
     "en": "Arcane Rupture",
     "ko": "비전 파열"
    },
    "desc": {
     "en": "Unleash arcane damage especially effective against shields.",
     "ko": "보호막에 특히 강력한 비전 피해를 가한다."
    }
   }
  ]
 },
 "shaman": {
  "passive": {
   "en": "Ancestral Favor",
   "ko": "조상의 은총"
  },
  "desc": {
   "en": "Signature skills charge nearby companions’ abilities.",
   "ko": "핵심 스킬 발동 시 가까운 동료의 게이지를 충전한다."
  },
  "specs": [
   {
    "name": {
     "en": "Earthbound",
     "ko": "대지술사"
    },
    "role": "tank",
    "skill": {
     "en": "Earthen Bulwark",
     "ko": "대지의 방벽"
    },
    "desc": {
     "en": "Raise a personal barrier, resist knockback and taunt foes.",
     "ko": "자신에게 방벽을 만들고 밀쳐내기에 저항하며 적을 도발한다."
    }
   },
   {
    "name": {
     "en": "Stormcaller",
     "ko": "폭풍술사"
    },
    "role": "damage",
    "skill": {
     "en": "Chain Lightning",
     "ko": "연쇄 번개"
    },
    "desc": {
     "en": "Send lightning leaping between enemies, leaving them shocked.",
     "ko": "적 사이를 이동하는 번개로 피해와 감전 효과를 가한다."
    }
   },
   {
    "name": {
     "en": "Spiritmender",
     "ko": "영혼 치유사"
    },
    "role": "healer",
    "skill": {
     "en": "Ancestral Tide",
     "ko": "조상의 물결"
    },
    "desc": {
     "en": "Send healing energy leaping between nearby wounded allies.",
     "ko": "가까운 부상 아군 사이에 치유의 힘을 전달한다."
    }
   }
  ]
 },
 "druid": {
  "passive": {
   "en": "Nature's Renewal",
   "ko": "자연의 재생"
  },
  "desc": {
   "en": "Signature skills grant regeneration to the druid and healed allies.",
   "ko": "핵심 스킬 발동 시 자신과 치유 대상에게 재생 효과를 부여한다."
  },
  "specs": [
   {
    "name": {
     "en": "Wildguard",
     "ko": "야생 수호자"
    },
    "role": "tank",
    "skill": {
     "en": "Ancient Form",
     "ko": "태고의 형상"
    },
    "desc": {
     "en": "Assume a hardy beast form and draw enemy attention.",
     "ko": "강인한 야수 형상으로 변신해 적의 공격을 유도한다."
    }
   },
   {
    "name": {
     "en": "Thorncaller",
     "ko": "가시술사"
    },
    "role": "damage",
    "skill": {
     "en": "Grasping Roots",
     "ko": "휘감는 뿌리"
    },
    "desc": {
     "en": "Entangle enemies with roots and deal lingering nature damage.",
     "ko": "뿌리로 적을 묶고 지속적인 자연 피해를 준다."
    }
   },
   {
    "name": {
     "en": "Lifebinder",
     "ko": "생명술사"
    },
    "role": "healer",
    "skill": {
     "en": "Seeds of Life",
     "ko": "생명의 씨앗"
    },
    "desc": {
     "en": "Plant restorative magic on wounded allies for healing over time.",
     "ko": "부상 아군에게 지속 치유를 부여한다."
    }
   }
  ]
 },
 "warlock": {
  "passive": {
   "en": "Forbidden Knowledge",
   "ko": "금지된 지식"
  },
  "desc": {
   "en": "Sacrifice a little health to empower signature skills.",
   "ko": "체력 일부를 대가로 핵심 스킬을 강화한다."
  },
  "specs": [
   {
    "name": {
     "en": "Pactkeeper",
     "ko": "계약술사"
    },
    "role": "tank",
    "skill": {
     "en": "Bound Guardian",
     "ko": "속박된 수호자"
    },
    "desc": {
     "en": "Have a bound entity taunt foes, shield itself and share your damage.",
     "ko": "계약한 존재가 적을 도발하고 보호막으로 자신을 지키며 피해를 분담한다."
    }
   },
   {
    "name": {
     "en": "Hexweaver",
     "ko": "저주술사"
    },
    "role": "damage",
    "skill": {
     "en": "Curse of Withering",
     "ko": "쇠퇴의 저주"
    },
    "desc": {
     "en": "Curse a foe with lingering shadow damage and reduced healing.",
     "ko": "적에게 지속 암흑 피해와 치유량 감소 저주를 건다."
    }
   },
   {
    "name": {
     "en": "Nethercaller",
     "ko": "심연술사"
    },
    "role": "damage",
    "skill": {
     "en": "Abyssal Gate",
     "ko": "심연의 문"
    },
    "desc": {
     "en": "Summon a temporary servant that attacks with shadow power.",
     "ko": "일시적으로 심연의 존재를 소환해 암흑 공격을 가한다."
    }
   }
  ]
 },
 "bard": {
  "passive": {
   "en": "Inspiring Presence",
   "ko": "고무적인 존재"
  },
  "desc": {
   "en": "Nearby allies recover from fear more quickly.",
   "ko": "주변 아군이 공포에서 더 빨리 회복한다."
  },
  "specs": [
   {
    "name": {
     "en": "Warsinger",
     "ko": "전쟁가"
    },
    "role": "damage",
    "skill": {
     "en": "March of Heroes",
     "ko": "영웅들의 행진"
    },
    "desc": {
     "en": "Boost nearby allies’ attack power and attack speed.",
     "ko": "주변 아군의 공격력과 공격 속도를 높인다."
    }
   },
   {
    "name": {
     "en": "Hymnist",
     "ko": "찬가술사"
    },
    "role": "healer",
    "skill": {
     "en": "Song of Hope",
     "ko": "희망의 노래"
    },
    "desc": {
     "en": "Share healing among wounded companions and remove fear.",
     "ko": "부상당한 동료에게 치유를 나누고 공포를 해제한다."
    }
   },
   {
    "name": {
     "en": "Spellblade",
     "ko": "주문검사"
    },
    "role": "damage",
    "skill": {
     "en": "Discordant Blade",
     "ko": "불협화음의 검"
    },
    "desc": {
     "en": "Strike a foe with steel and send arcane damage into nearby enemies.",
     "ko": "검으로 적을 타격하고 주변 적에게 비전 피해를 가한다."
    }
   }
  ]
 },
 "monk": {
  "passive": {
   "en": "Inner Balance",
   "ko": "내면의 균형"
  },
  "desc": {
   "en": "Recover health after a series of basic attacks.",
   "ko": "기본 공격을 연속으로 수행하면 체력을 회복한다."
  },
  "specs": [
   {
    "name": {
     "en": "Ironbody",
     "ko": "철신"
    },
    "role": "tank",
    "skill": {
     "en": "Mountain Stance",
     "ko": "산의 자세"
    },
    "desc": {
     "en": "Taunt foes and spread a portion of incoming damage over time.",
     "ko": "적을 도발하고 받는 피해 일부를 시간에 걸쳐 분산한다."
    }
   },
   {
    "name": {
     "en": "Fistmaster",
     "ko": "권법가"
    },
    "role": "damage",
    "skill": {
     "en": "Hundred Strikes",
     "ko": "백연격"
    },
    "desc": {
     "en": "Deliver a rapid series of martial strikes.",
     "ko": "빠른 연속 무술 공격을 가한다."
    }
   },
   {
    "name": {
     "en": "Soulhand",
     "ko": "영혼의 손"
    },
    "role": "healer",
    "skill": {
     "en": "Harmonious Breath",
     "ko": "조화의 호흡"
    },
    "desc": {
     "en": "Heal nearby wounded allies and reduce their incoming damage.",
     "ko": "주변 부상 아군을 치유하고 받는 피해를 줄인다."
    }
   }
  ]
 },
 "artificer": {
  "passive": {
   "en": "Field Repairs",
   "ko": "야전 수리"
  },
  "desc": {
   "en": "Periodically shield a nearby companion.",
   "ko": "주기적으로 주변 동료에게 보호막을 부여한다."
  },
  "specs": [
   {
    "name": {
     "en": "Ironwright",
     "ko": "철갑기술자"
    },
    "role": "tank",
    "skill": {
     "en": "Iron Fortress",
     "ko": "강철 요새"
    },
    "desc": {
     "en": "Taunt foes and deploy barriers for yourself and nearby allies.",
     "ko": "적을 도발하고 자신과 주변 아군에게 방벽을 제공한다."
    }
   },
   {
    "name": {
     "en": "Bombardier",
     "ko": "폭파술사"
    },
    "role": "damage",
    "skill": {
     "en": "Alchemical Bomb",
     "ko": "연금술 폭탄"
    },
    "desc": {
     "en": "Damage clustered foes, weaken their armor and coat them in oil.",
     "ko": "밀집한 적에게 피해를 주고 방어력을 낮추며 기름을 묻힌다."
    }
   },
   {
    "name": {
     "en": "Apothecary",
     "ko": "약제사"
    },
    "role": "healer",
    "skill": {
     "en": "Field Medicine",
     "ko": "야전 의술"
    },
    "desc": {
     "en": "Treat wounded allies and cleanse poison or disease without magic.",
     "ko": "마법을 사용하지 않고 부상 아군을 치유하며 독 또는 질병을 해제한다."
    }
   }
  ]
 }
};
const PUBLIC_BUFFS = {
 "warrior": [
  {
   "name": {
    "en": "Battle Cry",
    "ko": "전투 함성"
   },
   "scope": "raid",
   "desc": {
    "en": "Increases physical damage.",
    "ko": "물리 피해 증가."
   },
   "id": "warrior_battle_cry"
  },
  {
   "name": {
    "en": "Commanding Presence",
    "ko": "지휘의 위엄"
   },
   "scope": "party",
   "desc": {
    "en": "Increases maximum health.",
    "ko": "최대 체력 증가."
   },
   "id": "warrior_commanding_presence"
  },
  {
   "name": {
    "en": "Rally the Line",
    "ko": "전열 집결"
   },
   "scope": "combat",
   "desc": {
    "en": "Reduces fear duration.",
    "ko": "공포 지속 시간 감소."
   },
   "id": "warrior_rally_the_line"
  }
 ],
 "hunter": [
  {
   "name": {
    "en": "Aspect of the Hawk",
    "ko": "매의 태세"
   },
   "scope": "party",
   "desc": {
    "en": "Increases critical chance.",
    "ko": "치명타 확률 증가."
   },
   "id": "hunter_aspect_of_the_hawk"
  },
  {
   "name": {
    "en": "Aspect of the Wolf",
    "ko": "늑대의 태세"
   },
   "scope": "party",
   "desc": {
    "en": "Increases movement speed.",
    "ko": "이동 속도 증가."
   },
   "id": "hunter_aspect_of_the_wolf"
  },
  {
   "name": {
    "en": "Exposed Quarry",
    "ko": "노출된 사냥감"
   },
   "scope": "enemy",
   "desc": {
    "en": "Increases physical damage taken.",
    "ko": "받는 물리 피해 증가."
   },
   "id": "hunter_exposed_quarry"
  }
 ],
 "rogue": [
  {
   "name": {
    "en": "Expose Armor",
    "ko": "방어구 노출"
   },
   "scope": "enemy",
   "desc": {
    "en": "Reduces defense.",
    "ko": "방어력 감소."
   },
   "id": "rogue_expose_armor"
  },
  {
   "name": {
    "en": "Venomous Wound",
    "ko": "독성 상처"
   },
   "scope": "enemy",
   "desc": {
    "en": "Reduces healing received.",
    "ko": "받는 치유량 감소."
   },
   "id": "rogue_venomous_wound"
  },
  {
   "name": {
    "en": "Covert Advance",
    "ko": "은밀한 진격"
   },
   "scope": "party",
   "desc": {
    "en": "Increases movement speed.",
    "ko": "이동 속도 증가."
   },
   "id": "rogue_covert_advance"
  }
 ],
 "priest": [
  {
   "name": {
    "en": "Blessing of Fortitude",
    "ko": "인내의 축복"
   },
   "scope": "raid",
   "desc": {
    "en": "Increases maximum health.",
    "ko": "최대 체력 증가."
   },
   "id": "priest_blessing_of_fortitude"
  },
  {
   "name": {
    "en": "Grace of the Faithful",
    "ko": "신앙의 은총"
   },
   "scope": "party",
   "desc": {
    "en": "Increases healing received.",
    "ko": "받는 치유량 증가."
   },
   "id": "priest_grace_of_the_faithful"
  },
  {
   "name": {
    "en": "Light of Resolve",
    "ko": "결의의 빛"
   },
   "scope": "party",
   "desc": {
    "en": "Reduces fear duration; reduces curse duration.",
    "ko": "공포 지속 시간 감소, 저주 지속 시간 감소."
   },
   "id": "priest_light_of_resolve"
  }
 ],
 "paladin": [
  {
   "name": {
    "en": "Aura of Devotion",
    "ko": "헌신의 오라"
   },
   "scope": "party",
   "desc": {
    "en": "Reduces damage taken.",
    "ko": "받는 피해 감소."
   },
   "id": "paladin_aura_of_devotion"
  },
  {
   "name": {
    "en": "Aura of Focus",
    "ko": "집중의 오라"
   },
   "scope": "party",
   "desc": {
    "en": "Increases skill charge speed.",
    "ko": "스킬 충전 속도 증가."
   },
   "id": "paladin_aura_of_focus"
  },
  {
   "name": {
    "en": "Aura of Retribution",
    "ko": "응징의 오라"
   },
   "scope": "party",
   "desc": {
    "en": "Reflects a portion of incoming melee damage.",
    "ko": "근접 공격 피해 일부 반사."
   },
   "id": "paladin_aura_of_retribution"
  },
  {
   "name": {
    "en": "Sacred Blessing",
    "ko": "신성한 축복"
   },
   "scope": "raid",
   "desc": {
    "en": "Increases healing received.",
    "ko": "받는 치유량 증가."
   },
   "id": "paladin_sacred_blessing"
  }
 ],
 "mage": [
  {
   "name": {
    "en": "Arcane Wisdom",
    "ko": "비전 지혜"
   },
   "scope": "raid",
   "desc": {
    "en": "Increases magic damage.",
    "ko": "마법 피해 증가."
   },
   "id": "mage_arcane_wisdom"
  },
  {
   "name": {
    "en": "Arcane Resonance",
    "ko": "비전 공명"
   },
   "scope": "party",
   "desc": {
    "en": "Grants extra starting skill charge.",
    "ko": "전투 시작 게이지 추가."
   },
   "id": "mage_arcane_resonance"
  },
  {
   "name": {
    "en": "Elemental Exposure",
    "ko": "원소 노출"
   },
   "scope": "enemy",
   "desc": {
    "en": "Increases magic damage taken.",
    "ko": "받는 마법 피해 증가."
   },
   "id": "mage_elemental_exposure"
  }
 ],
 "shaman": [
  {
   "name": {
    "en": "Storm Totem",
    "ko": "폭풍의 토템"
   },
   "scope": "party",
   "desc": {
    "en": "Increases attack speed.",
    "ko": "공격 속도 증가."
   },
   "id": "shaman_storm_totem"
  },
  {
   "name": {
    "en": "Earth Totem",
    "ko": "대지의 토템"
   },
   "scope": "party",
   "desc": {
    "en": "Increases defense.",
    "ko": "방어력 증가."
   },
   "id": "shaman_earth_totem"
  },
  {
   "name": {
    "en": "Spirit Totem",
    "ko": "정령의 토템"
   },
   "scope": "party",
   "desc": {
    "en": "Increases healing done.",
    "ko": "치유 효과 증가."
   },
   "id": "shaman_spirit_totem"
  },
  {
   "name": {
    "en": "Ancestral Fury",
    "ko": "조상의 격노"
   },
   "scope": "raid_active",
   "desc": {
    "en": "Increases attack speed; increases skill charge speed.",
    "ko": "공격 속도 증가, 스킬 충전 속도 증가."
   },
   "id": "shaman_ancestral_fury"
  }
 ],
 "druid": [
  {
   "name": {
    "en": "Gift of the Wild",
    "ko": "야생의 선물"
   },
   "scope": "raid",
   "desc": {
    "en": "Increases defense.",
    "ko": "방어력 증가."
   },
   "id": "druid_gift_of_the_wild"
  },
  {
   "name": {
    "en": "Renewal",
    "ko": "재생"
   },
   "scope": "party",
   "desc": {
    "en": "Increases healing over time received.",
    "ko": "받는 지속 치유 효과 증가."
   },
   "id": "druid_renewal"
  },
  {
   "name": {
    "en": "Thornhide",
    "ko": "가시 갑피"
   },
   "scope": "party",
   "desc": {
    "en": "Reflects a portion of incoming melee damage.",
    "ko": "근접 공격 피해 일부 반사."
   },
   "id": "druid_thornhide"
  }
 ],
 "warlock": [
  {
   "name": {
    "en": "Pact of Power",
    "ko": "힘의 계약"
   },
   "scope": "party",
   "desc": {
    "en": "Increases skill damage; increases damage taken.",
    "ko": "스킬 피해 증가, 받는 피해 증가."
   },
   "id": "warlock_pact_of_power"
  },
  {
   "name": {
    "en": "Pact of Preservation",
    "ko": "보존의 계약"
   },
   "scope": "party",
   "desc": {
    "en": "Increases maximum health; reduces movement speed.",
    "ko": "최대 체력 증가, 이동 속도 감소."
   },
   "id": "warlock_pact_of_preservation"
  },
  {
   "name": {
    "en": "Curse of Frailty",
    "ko": "쇠약의 저주"
   },
   "scope": "enemy",
   "desc": {
    "en": "Reduces attack power.",
    "ko": "공격력 감소."
   },
   "id": "warlock_curse_of_frailty"
  },
  {
   "name": {
    "en": "Curse of Vulnerability",
    "ko": "취약의 저주"
   },
   "scope": "enemy",
   "desc": {
    "en": "Increases magic damage taken.",
    "ko": "받는 마법 피해 증가."
   },
   "id": "warlock_curse_of_vulnerability"
  }
 ],
 "bard": [
  {
   "name": {
    "en": "Song of Valor",
    "ko": "용맹의 노래"
   },
   "scope": "party",
   "desc": {
    "en": "Increases damage dealt.",
    "ko": "가하는 피해 증가."
   },
   "id": "bard_song_of_valor"
  },
  {
   "name": {
    "en": "Song of Clarity",
    "ko": "명료함의 노래"
   },
   "scope": "party",
   "desc": {
    "en": "Increases skill charge speed.",
    "ko": "스킬 충전 속도 증가."
   },
   "id": "bard_song_of_clarity"
  },
  {
   "name": {
    "en": "Song of Courage",
    "ko": "용기의 노래"
   },
   "scope": "party",
   "desc": {
    "en": "Reduces control effect duration.",
    "ko": "군중 제어 지속 시간 감소."
   },
   "id": "bard_song_of_courage"
  },
  {
   "name": {
    "en": "Ballad of Fellowship",
    "ko": "화합의 발라드"
   },
   "scope": "expedition",
   "desc": {
    "en": "Increases bond growth.",
    "ko": "유대 성장량 증가."
   },
   "id": "bard_ballad_of_fellowship"
  }
 ],
 "monk": [
  {
   "name": {
    "en": "Flowing Steps",
    "ko": "흐르는 발걸음"
   },
   "scope": "party",
   "desc": {
    "en": "Increases dodge chance.",
    "ko": "회피 확률 증가."
   },
   "id": "monk_flowing_steps"
  },
  {
   "name": {
    "en": "Disciplined Mind",
    "ko": "절제된 정신"
   },
   "scope": "raid",
   "desc": {
    "en": "Reduces control effect duration.",
    "ko": "군중 제어 지속 시간 감소."
   },
   "id": "monk_disciplined_mind"
  },
  {
   "name": {
    "en": "Harmonious Breath",
    "ko": "조화의 호흡"
   },
   "scope": "party",
   "desc": {
    "en": "Increases healing received.",
    "ko": "받는 치유량 증가."
   },
   "id": "monk_harmonious_breath"
  }
 ],
 "artificer": [
  {
   "name": {
    "en": "Reinforced Equipment",
    "ko": "장비 보강"
   },
   "scope": "raid",
   "desc": {
    "en": "Increases defense.",
    "ko": "방어력 증가."
   },
   "id": "artificer_reinforced_equipment"
  },
  {
   "name": {
    "en": "Sharpened Weapons",
    "ko": "날카로운 무기"
   },
   "scope": "party",
   "desc": {
    "en": "Increases physical damage.",
    "ko": "물리 피해 증가."
   },
   "id": "artificer_sharpened_weapons"
  },
  {
   "name": {
    "en": "Alchemical Stimulant",
    "ko": "연금술 촉진제"
   },
   "scope": "party",
   "desc": {
    "en": "Increases attack speed.",
    "ko": "공격 속도 증가."
   },
   "id": "artificer_alchemical_stimulant"
  },
  {
   "name": {
    "en": "Protective Coating",
    "ko": "보호 코팅"
   },
   "scope": "party",
   "desc": {
    "en": "Reduces poison damage taken.",
    "ko": "받는 독 피해 감소."
   },
   "id": "artificer_protective_coating"
  }
 ]
};
const PUBLIC_SYNERGIES = [
 {
  "name": {
   "en": "Shatter",
   "ko": "분쇄"
  },
  "desc": {
   "en": "A physical skill striking a chilled enemy deals extra damage.",
   "ko": "냉각된 적에게 물리 스킬이 적중하면 추가 피해를 준다."
  },
  "id": "shatter"
 },
 {
  "name": {
   "en": "Blood Hunt",
   "ko": "피의 사냥"
  },
  "desc": {
   "en": "Berserkers gain charge from basic attacks on bleeding enemies.",
   "ko": "광전사가 출혈 중인 적을 기본 공격하면 게이지를 얻는다."
  },
  "id": "blood_hunt"
 },
 {
  "name": {
   "en": "Wildfire",
   "ko": "들불"
  },
  "desc": {
   "en": "With the appropriate talent, fire spells hitting entangled foes spread burning.",
   "ko": "관련 특성을 선택하면 속박된 적에게 화염 주문이 적중할 때 연소가 확산된다."
  },
  "id": "wildfire"
 },
 {
  "name": {
   "en": "Sanctification",
   "ko": "성화"
  },
  "desc": {
   "en": "Overhealing protected allies adds a protective shield.",
   "ko": "보호 상태인 아군에 대한 초과 치유가 보호막으로 전환된다."
  },
  "id": "sanctification"
 },
 {
  "name": {
   "en": "Soulshock",
   "ko": "정령 충격"
  },
  "desc": {
   "en": "Lightning skills deal extra damage to cursed enemies.",
   "ko": "저주받은 적에게 번개 스킬이 추가 피해를 가한다."
  },
  "id": "soulshock"
 },
 {
  "name": {
   "en": "Marked Strike",
   "ko": "약점 타격"
  },
  "desc": {
   "en": "Physical skills deal extra damage to marked targets.",
   "ko": "표식이 있는 적에게 물리 스킬이 추가 피해를 가한다."
  },
  "id": "marked_strike"
 },
 {
  "name": {
   "en": "Armor Pierce",
   "ko": "관통 연계"
  },
  "desc": {
   "en": "Armor-piercing attacks gain extra damage against exposed targets.",
   "ko": "방어 관통 공격이 방어 노출 상태인 적에게 추가 피해를 준다."
  },
  "id": "armor_pierce"
 },
 {
  "name": {
   "en": "Flashfire",
   "ko": "연소 폭발"
  },
  "desc": {
   "en": "Fire skills deal extra damage to oiled enemies.",
   "ko": "기름이 묻은 적에게 화염 스킬이 추가 피해를 준다."
  },
  "id": "flashfire"
 },
 {
  "name": {
   "en": "Toxic Growth",
   "ko": "독성 성장"
  },
  "desc": {
   "en": "Nature skills extend poison on afflicted enemies.",
   "ko": "자연 스킬이 중독된 적의 독 지속 시간을 연장한다."
  },
  "id": "toxic_growth"
 },
 {
  "name": {
   "en": "Battle Rhythm",
   "ko": "전투의 운율"
  },
  "desc": {
   "en": "Fistmasters gain extra charge with Song of Valor active.",
   "ko": "권법가는 용맹의 노래가 활성화되면 연계로 추가 게이지를 얻는다."
  },
  "id": "battle_rhythm"
 },
 {
  "name": {
   "en": "Renewal Chain",
   "ko": "재생의 물결"
  },
  "desc": {
   "en": "Chain healing gains extra healing on renewing targets.",
   "ko": "재생 중인 대상에 연쇄 치유가 적중하면 추가로 회복한다."
  },
  "id": "renewal_chain"
 },
 {
  "name": {
   "en": "Bound Shelter",
   "ko": "계약의 방벽"
  },
  "desc": {
   "en": "Shielding a tank summon can extend its shield.",
   "ko": "탱킹 소환수의 보호막을 연장할 수 있다."
  },
  "id": "bound_shelter"
 },
 {
  "name": {
   "en": "Steady Guard",
   "ko": "고요한 수호"
  },
  "desc": {
   "en": "Protection reduces part of the damage a monk defers.",
   "ko": "보호 상태는 수도사가 분산한 피해 일부를 줄인다."
  },
  "id": "steady_guard"
 }
];