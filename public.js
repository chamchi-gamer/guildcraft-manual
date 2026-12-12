// Guildcraft Field Manual
const PUBLIC_RACES={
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
 }
};
const PUBLIC_CLASSES={
  "warrior": {
    "lore": {
      "en": "Before the calamity, soldiers, mercenaries, guards and masters of arms kept the roads and borders. The tale of Varden Haldrun, who stayed at a bridge while others escaped, is still told among shield-bearers. Warriors trust steel, practiced hands and the companions beside them rather than miracles.",
      "ko": "재앙 이전에는 왕국의 병사와 용병, 경비병과 무술 교관이 길과 국경을 지켰다. 피난민이 다리를 건너도록 홀로 남았다는 바르덴 할드룬의 이야기는 지금도 방패를 든 이들 사이에서 전해진다. 전사는 기적보다 강철과 오랜 수련, 곁의 전우를 믿는다."
    },
    "passive": {
      "en": "Battle Hardened",
      "ko": "전투로 단련된 자"
    },
    "desc": {
      "en": "Shortens stagger and disarm effects; exact reduction not specified.",
      "ko": "경직과 무장해제 지속시간 감소. 정확한 감소율은 미공개."
    },
    "buffs": [
      {
        "name": {
          "en": "Battle Cry",
          "ko": "전투의 함성"
        },
        "desc": {
          "en": "Briefly strengthens the party’s direct physical attacks; magnitude and duration not specified.",
          "ko": "소속 파티의 직접 물리 공격을 잠시 강화한다. 수치 및 지속시간 미공개."
        }
      }
    ],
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
          "en": "Greatly reduces physical damage for a short time and strengthens retaliation after successful defense. Exact values not specified.",
          "ko": "짧은 시간 물리 피해를 크게 줄이고 방어 성공에 따른 반격을 강화한다. 정확한 수치는 미공개."
        },
        "talents": []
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
          "en": "Heavy single-target strike; extra destruction against breakable defensive stances or physical barriers. Coefficients not specified.",
          "ko": "강력한 단일 타격. 파괴 가능한 방어 태세와 물리 보호막에 추가 파괴 효과. 계수 미공개."
        },
        "talents": []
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
          "en": "Increases attack speed, adds cleaving strikes and rewards bleeding targets, at the cost of increased incoming damage. Values not specified.",
          "ko": "공격 속도와 주변 추가 타격, 출혈 연계를 강화하는 대신 받는 피해가 증가한다. 수치 미공개."
        },
        "talents": []
      }
    ],
    "traditions": [
      {
        "name": {
          "en": "Arms and allegiance",
          "ko": "무기와 충성"
        },
        "desc": {
          "en": "A royal soldier, a clan warrior and a hired sword may share the same training without sharing a banner. A shield holds a line, a hammer breaks a guard, and the axe is prized by those who fight through blood and exhaustion. Haldrun’s Shield is remembered in tales of the crossing; its whereabouts are not known.",
          "ko": "왕국 병사와 부족 전사, 용병은 같은 무술을 익혀도 같은 깃발을 따르지 않는다. 방패는 전열을 지키고 둔기는 방어를 무너뜨리며 도끼는 피와 피로를 견디며 싸우는 이들의 무기가 된다. 할드룬의 방패는 교량의 무용담에 남아 있으나 그 행방은 알려지지 않았다."
        }
      }
    ]
  },
  "hunter": {
    "lore": {
      "en": "A hunter reads a broken twig as a scholar reads a page. Royal scouts, forest wardens, bounty hunters, beast tamers and wilderness guides have long practiced these arts. Now they guide companies along roads where the old watchposts have fallen silent.",
      "ko": "사냥꾼은 학자가 책장을 읽듯 부러진 나뭇가지와 진흙의 흔적을 읽는다. 왕국 정찰병과 숲의 수호자, 현상금 사냥꾼, 야수 조련사와 황야의 길잡이가 이 기예를 전해 왔다. 이제 그들은 옛 초소가 침묵한 길에서 원정대를 이끈다."
    },
    "passive": {
      "en": "Hunter’s Mark",
      "ko": "사냥꾼의 표식"
    },
    "desc": {
      "en": "Basic attacks mark one target per ranger. Own signature attack skills deal 10% more damage to that mark; not a bonus for all allies.",
      "ko": "기본 공격으로 사냥꾼당 한 대상에 표식. 자신의 대표 공격 스킬 피해 +10%. 다른 아군에게 적용되지 않는다."
    },
    "buffs": [
      {
        "name": {
          "en": "Aspect of the Hunt",
          "ko": "사냥의 태세"
        },
        "desc": {
          "en": "Party direct-attack critical chance +5 percentage points; does not stack.",
          "ko": "소속 파티 직접 공격 치명타 확률 +5%p. 동일 효과 비중첩."
        }
      }
    ],
    "specs": [
      {
        "name": {
          "en": "Beastwarden",
          "ko": "야수 수호자"
        },
        "role": "tank",
        "skill": {
          "en": "Guardian’s Roar",
          "ko": "수호자의 포효"
        },
        "desc": {
          "en": "60% ATK physical damage each to up to 3 nearby enemies; increases threat and reduces physical damage taken by 20% for 5s. Beast and ranger act as one unit.",
          "ko": "주변 적 최대 3명에게 각각 ATK 60% 물리 피해, 위협 증가. 5초간 받는 물리 피해 20% 감소. 야수와 사냥꾼은 한 유닛이다."
        },
        "talents": [
          {
            "name": {
              "en": "Thick Hide",
              "ko": "두꺼운 가죽"
            },
            "desc": {
              "en": "Physical reduction 20% → 35%.",
              "ko": "물리 피해 감소 20% → 35%."
            }
          },
          {
            "name": {
              "en": "Pack Guardian",
              "ko": "무리의 수호자"
            },
            "desc": {
              "en": "Prioritizes drawing enemies attacking adjacent allies; cap remains 3.",
              "ko": "인접 아군을 공격하는 적을 우선 유도. 최대 3명 유지."
            }
          }
        ]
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
          "en": "230% ATK physical damage to one enemy; own mark applies its 10% bonus.",
          "ko": "단일 적 ATK 230% 물리 피해. 자신의 표식 보너스 10% 적용 가능."
        },
        "talents": [
          {
            "name": {
              "en": "Deadeye",
              "ko": "명사수의 눈"
            },
            "desc": {
              "en": "Each basic hit on same target adds 30% ATK to next shot, max 3 stacks (320% ATK before mark). Resets on shot or target change.",
              "ko": "같은 적 기본 공격 적중당 다음 사격 ATK +30%, 최대 3중첩(표식 전 320%). 사격·대상 변경 시 초기화."
            }
          },
          {
            "name": {
              "en": "Head Hunter",
              "ko": "현상금 사냥꾼"
            },
            "desc": {
              "en": "Shot prioritizes targetable healers, then ranged damage dealers; unmarked targets gain no mark bonus.",
              "ko": "조준 사격만 지정 가능한 힐러, 다음 원거리 딜러 우선. 표식 없는 적에게 표식 보너스 없음."
            }
          }
        ]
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
          "en": "85% ATK physical damage each to up to 3 enemies; attack speed −15% for 4s. Not a full root.",
          "ko": "최대 3명 각각 ATK 85% 물리 피해, 4초간 공격 속도 15% 감소. 완전 속박 아님."
        },
        "talents": [
          {
            "name": {
              "en": "Barbed Trap",
              "ko": "가시 덫"
            },
            "desc": {
              "en": "Adds bleed: 20% ATK per second for 5s (100% per target).",
              "ko": "출혈 추가: 5초간 초당 ATK 20%(대상당 100%)."
            }
          },
          {
            "name": {
              "en": "Steel Jaw",
              "ko": "강철 아가리"
            },
            "desc": {
              "en": "Main target slow becomes 30% for 6s; others unchanged.",
              "ko": "주 대상 공격 속도 감소 30%, 6초. 나머지는 기본 유지."
            }
          }
        ]
      }
    ],
    "traditions": [
      {
        "name": {
          "en": "Life beyond the gates",
          "ko": "성문 너머의 삶"
        },
        "desc": {
          "en": "The marksman learns to recognize a dangerous foe; the trapper studies its habits; the beastwarden survives beside a trained companion. These are learned arts of survival, not the druid’s transformation of life.",
          "ko": "명사수는 위험한 표적을 알아보는 법을, 함정술사는 적의 습성을 파악하는 법을, 야수 수호자는 훈련된 동물과 함께 살아남는 법을 익힌다. 이는 드루이드의 변신이 아니라 수련을 통해 익히는 생존의 기예다."
        }
      }
    ]
  },
  "rogue": {
    "lore": {
      "en": "In the alleys beyond a king’s law and in the shadows of battle, some hid blades for coin, others for revenge or survival. Spies, duelists, smugglers and scouts share the art of finding a weakness. Not every rogue is a criminal.",
      "ko": "왕의 법이 닿지 않는 골목과 전장의 그림자에서 어떤 이는 금화를 위해, 어떤 이는 복수나 생존을 위해 칼을 숨겼다. 첩자와 결투가, 밀수업자와 정찰병은 빈틈을 찾는 기예를 공유한다. 모든 도적이 범죄자인 것은 아니다."
    },
    "passive": {
      "en": "Opportunist",
      "ko": "기회주의자"
    },
    "desc": {
      "en": "Own direct signature damage +10% against an enemy already affected by eligible debuffs, such as bleed, poison, armor reduction, chill or root. Once per hit, not for derived hits or DoT.",
      "ko": "출혈·중독·방어구 약화·냉각·속박 등 지정 약화가 이미 있는 적에게 자신의 대표 스킬 직접 피해 +10%. 중복 및 파생 타격·지속 피해 제외."
    },
    "buffs": [],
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
          "en": "200% ATK direct physical damage to one enemy.",
          "ko": "단일 적 ATK 200% 직접 물리 피해."
        },
        "talents": [
          {
            "name": {
              "en": "First Blood",
              "ko": "첫 번째 피"
            },
            "desc": {
              "en": "First valid Backstab each battle +70% ATK (270% before passive).",
              "ko": "전투 첫 유효 기습 ATK +70%(패시브 전 270%)."
            }
          },
          {
            "name": {
              "en": "Venomous Blade",
              "ko": "맹독의 칼날"
            },
            "desc": {
              "en": "Poison for 4s, 25% ATK per second (100% total).",
              "ko": "4초간 중독, 초당 ATK 25%(총 100%)."
            }
          }
        ]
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
          "en": "100% ATK physical hit; for 4s gain +20 percentage points dodge and counter eligible direct melee physical attacks survived or dodged for 85% ATK, max 2 counters (270% total before modifiers).",
          "ko": "ATK 100% 물리 타격 후 4초간 회피 +20%p. 유효 직접 근접 물리 공격을 회피하거나 생존하면 ATK 85% 반격, 최대 2회(보정 전 총 270%)."
        },
        "talents": [
          {
            "name": {
              "en": "Quickstep",
              "ko": "경쾌한 발걸음"
            },
            "desc": {
              "en": "Bonus dodge +20 → +35 percentage points.",
              "ko": "추가 회피 +20%p → +35%p."
            }
          },
          {
            "name": {
              "en": "Keen Counter",
              "ko": "예리한 반격"
            },
            "desc": {
              "en": "Counter damage 85% → 120% ATK; max total 340%.",
              "ko": "반격 ATK 85% → 120%, 최대 합계 340%."
            }
          }
        ]
      },
      {
        "name": {
          "en": "Saboteur",
          "ko": "교란자"
        },
        "role": "damage",
        "skill": {
          "en": "Crippling Strike",
          "ko": "무력화의 일격"
        },
        "desc": {
          "en": "115% ATK physical damage; reduces target gauge by 15 points, shared target restriction 6s.",
          "ko": "ATK 115% 물리 피해, 적 게이지 15포인트 감소. 대상별 공유 재적용 제한 6초."
        },
        "talents": [
          {
            "name": {
              "en": "Deep Sabotage",
              "ko": "치명적인 교란"
            },
            "desc": {
              "en": "Gauge reduction 15 → 25 points.",
              "ko": "게이지 감소 15 → 25포인트."
            }
          },
          {
            "name": {
              "en": "Expose Armor",
              "ko": "방어구 약화"
            },
            "desc": {
              "en": "Also reduces DEF by 10% for 5s; same effects do not stack.",
              "ko": "추가로 5초간 DEF 10% 감소. 동일 계열 비중첩."
            }
          }
        ]
      }
    ],
    "traditions": [
      {
        "name": {
          "en": "The quiet professions",
          "ko": "그늘 속의 직업"
        },
        "desc": {
          "en": "A court spy may never steal a purse; a duelist may live by formal challenges. Others learn their trade in backstreets and on dangerous roads. In the new guilds, poison, feints and a well-timed strike may save lives that a heavier sword cannot.",
          "ko": "궁정 첩자는 돈주머니를 훔친 적이 없을 수도 있고 결투가는 정식 결투로 살아갈 수도 있다. 또 다른 이들은 뒷골목과 위험한 교역로에서 기예를 익힌다. 새 길드에서 독과 기만, 정확한 순간의 일격은 무거운 검으로도 구하지 못할 목숨을 구할 수 있다."
        }
      }
    ]
  },
  "paladin": {
    "lore": {
      "en": "The earliest paladins were assembled at the Battle of the Four Gates under the cathedral’s leadership, to unite knights and lead the vanguard. Their order endured to guard its kingdom. Tradition names the Order of the Four Gates and the Sacred Light among its inheritances; the exact founding realm is uncertain. A paladin must belong to a kingdom: one who leaves that allegiance is no longer called a paladin.",
      "ko": "네 개의 관문 전투에서 성당은 기사들의 단합과 선봉을 위해 최초의 성기사단을 조직했다. 기사단은 전쟁 후에도 왕국을 수호했다. 전승에는 네 관문의 기사단과 성광 신앙이 등장하지만 창설 왕국의 정확한 기록은 확정되지 않았다. 성기사는 왕국에 소속되어야 하며 그 소속을 이탈하면 더 이상 성기사라 불리지 않는다."
    },
    "passive": {
      "en": "Sacred Oath",
      "ko": "신성한 맹세"
    },
    "desc": {
      "en": "With an adjacent living ally, own Fear duration −30%; no stacking.",
      "ko": "인접 생존 아군이 있을 때 자신의 공포 지속시간 30% 감소. 비중첩."
    },
    "buffs": [
      {
        "name": {
          "en": "Sacred Aura",
          "ko": "신성한 오라"
        },
        "desc": {
          "en": "Nearby allies take 5% less direct magic damage. No DoT; identical aura does not stack.",
          "ko": "주변 아군 직접 마법 피해 5% 감소. 지속 피해 제외, 동일 오라 비중첩."
        }
      }
    ],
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
          "en": "Protects lowest-HP-ratio adjacent ally (excluding self) for 5s; transfers 30% of effective direct physical/magic damage to paladin, total cap 100% ATK. Not damage prevention.",
          "ko": "자신 제외 인접 최저 HP 비율 아군 1명에게 5초간 맹세. 유효 직접 물리·마법 피해 30%를 대신 받으며 총 상한 ATK 100%. 피해 예방과 다르다."
        },
        "talents": [
          {
            "name": {
              "en": "Royal Guardian",
              "ko": "왕국의 수호자"
            },
            "desc": {
              "en": "Protects up to 2 adjacent allies sharing the cap.",
              "ko": "인접 아군 최대 2명, 상한 공유."
            }
          },
          {
            "name": {
              "en": "Unshaken Faith",
              "ko": "흔들리지 않는 신앙"
            },
            "desc": {
              "en": "Magic transfer 45%; shared cap 150% ATK. Physical remains 30%.",
              "ko": "마법 피해 이전 45%, 총 상한 ATK 150%. 물리 30% 유지."
            }
          }
        ]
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
          "en": "175% ATK single-target damage; +65% ATK if target used a signature skill in last 5s (240% max).",
          "ko": "단일 ATK 175% 피해. 적이 최근 5초 내 대표 스킬을 사용했다면 ATK 65% 추가(최대 240%)."
        },
        "talents": [
          {
            "name": {
              "en": "Righteous Sentence",
              "ko": "정의의 선고"
            },
            "desc": {
              "en": "Conditional extra damage 110% ATK; total 285%.",
              "ko": "조건부 추가 ATK 110%, 총 285%."
            }
          },
          {
            "name": {
              "en": "Guardian’s Verdict",
              "ko": "수호자의 심판"
            },
            "desc": {
              "en": "Keeps +65% and shields lowest-HP-ratio surviving ally harmed by that enemy skill for 35% ATK, 4s.",
              "ko": "추가 65% 유지. 해당 적 스킬에 피해받은 생존 아군 중 최저 HP 비율 1명에 ATK 35% 보호막, 4초."
            }
          }
        ]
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
          "en": "Lowest-HP-ratio living ally: 70% ATK heal and 45% ATK shield for 4s.",
          "ko": "최저 HP 비율 생존 아군 1명: ATK 70% 치유, 4초간 ATK 45% 보호막."
        },
        "talents": [
          {
            "name": {
              "en": "Merciful Hand",
              "ko": "자비로운 손길"
            },
            "desc": {
              "en": "Heal 70% → 110% ATK, shield unchanged.",
              "ko": "치유 ATK 70% → 110%, 보호막 유지."
            }
          },
          {
            "name": {
              "en": "Sacred Aegis",
              "ko": "신성한 방패"
            },
            "desc": {
              "en": "Shield 45% → 85% ATK, duration 6s; heal unchanged.",
              "ko": "보호막 ATK 45% → 85%, 6초. 치유 유지."
            }
          }
        ]
      }
    ],
    "traditions": [
      {
        "name": {
          "en": "The cathedral and the crown",
          "ko": "성당과 왕관"
        },
        "desc": {
          "en": "The records speak of chaplains blessing arms and of kings entrusting their defense to sworn knights. The cathedral teaches sacred arts; military service belongs to the crown. The Stone Flame and Silver Vigil are names found in accounts of other knightly traditions. The Order of the First Dawn is a relief alliance, not a replacement for royal allegiance.",
          "ko": "기록에는 사제가 무구를 축성하고 왕이 맹세한 기사들에게 방위를 맡겼다고 전한다. 성당은 신성한 수련을 전하며 군사적 의무는 왕국에 속한다. 석화의 기사단과 은빛 파수단은 다른 기사 전통의 기록에 등장한다. 새벽의 성단은 구호를 위한 협력체이지 왕국 소속을 대신하는 기사단이 아니다."
        }
      },
      {
        "name": {
          "en": "Tales of the vanguard",
          "ko": "선봉의 전승"
        },
        "desc": {
          "en": "Sir Alaric Voss is named in tales of the first vanguard. Other accounts speak of Haldren Varnholt, a dwarf who guarded the people of a mountain stronghold. Their precise lives are imperfectly recorded.",
          "ko": "최초 선봉의 전승에는 알라릭 보스 경의 이름이 등장한다. 산악 성채의 주민을 지켰다는 드워프 할드렌 바른홀트의 이야기도 남아 있다. 두 인물의 정확한 생애는 기록이 온전하지 않다."
        }
      }
    ]
  },
  "priest": {
    "lore": {
      "en": "An old tale tells of a fire kept alight through every night, guiding strangers to shelter. Its keepers cared for the sick and hungry. The Sacred Light and the Cathedral of the Eternal Flame are remembered for mercy, duty and vigilance, but other peoples have their own faiths. A priest need not serve a king.",
      "ko": "옛 이야기에는 밤마다 꺼뜨리지 않았던 불이 나온다. 길 잃은 자는 그 빛을 따라 피난처를 찾았고 불을 지키는 이들은 병자와 굶주린 자를 돌보았다. 성광과 영원한 불꽃의 대성당은 자비와 의무, 경계의 가르침으로 전해지지만 다른 종족의 독자적 신앙도 존재한다. 사제는 반드시 왕을 섬길 필요가 없다."
    },
    "passive": {
      "en": "Blessing",
      "ko": "축복"
    },
    "desc": {
      "en": "After first valid signature skill each battle, lowest-HP-ratio living ally receives a blessing for 6s: next eligible direct heal +10%, once; no retroactive effect or stacking.",
      "ko": "전투 첫 유효 대표 스킬 직후 최저 HP 비율 생존 아군에 6초 축복. 다음 유효 직접 치유 +10%, 1회. 소급·중첩 없음."
    },
    "buffs": [
      {
        "name": {
          "en": "Blessing of Fortitude",
          "ko": "인내의 축복"
        },
        "desc": {
          "en": "Nearby allies take 5% less eligible poison, bleed, burn and curse DoT; not direct, transferred or stagger damage.",
          "ko": "주변 아군의 중독·출혈·화상·지속 저주 피해 5% 감소. 직접·이전·분산 피해 제외."
        }
      }
    ],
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
          "en": "125% ATK direct healing to lowest-HP-ratio living ally.",
          "ko": "최저 HP 비율 생존 아군 1명 ATK 125% 직접 치유."
        },
        "talents": [
          {
            "name": {
              "en": "Greater Mend",
              "ko": "상급 치유"
            },
            "desc": {
              "en": "125% → 175% ATK.",
              "ko": "치유 ATK 125% → 175%."
            }
          },
          {
            "name": {
              "en": "Absolution",
              "ko": "정화"
            },
            "desc": {
              "en": "Keeps 125%; removes one eligible harmful effect (e.g. dispellable poison, burn, chill or curse; not normally bleed, fear or stun).",
              "ko": "125% 유지, 해제 가능한 해로운 상태 1개 제거(중독·화상·냉각·저주 등; 일반적으로 출혈·공포·기절 제외)."
            }
          }
        ]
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
          "en": "Lowest-HP-ratio ally and up to 2 adjacent allies heal 25% ATK at 0, 2 and 4s; 75% each, 225% maximum total. Cooldown reference 18s; actual cooldown may be longer.",
          "ko": "최저 HP 비율 아군과 인접 최대 2명에게 0·2·4초 ATK 25%씩 치유. 대상당 75%, 전체 최대 225%. 쿨다운 기준 후보 18초(실제 더 길 수 있음)."
        },
        "talents": [
          {
            "name": {
              "en": "Last Refuge",
              "ko": "마지막 피난처"
            },
            "desc": {
              "en": "First heal 50% instead of 25%; others unchanged. 100% each, 300% max total.",
              "ko": "첫 치유 25% → 50%, 이후 유지. 대상당 100%, 전체 최대 300%."
            }
          },
          {
            "name": {
              "en": "Lingering Grace",
              "ko": "남겨진 은총"
            },
            "desc": {
              "en": "Adds fourth 25% tick at 6s; 100% each, 300% max total.",
              "ko": "6초에 25% 치유 1회 추가. 대상당 100%, 전체 최대 300%."
            }
          }
        ]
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
          "en": "135% ATK initial single-target damage, 85% after 3s (220% total if target remains valid).",
          "ko": "단일 ATK 135% 최초 피해, 3초 후 85%(유효 대상 유지 시 총 220%)."
        },
        "talents": [
          {
            "name": {
              "en": "Fulfilled Prophecy",
              "ko": "실현된 예언"
            },
            "desc": {
              "en": "If 2 different allies other than caster land direct attacks during 3s, delayed hit becomes 135% ATK (270% total).",
              "ko": "3초간 시전자 제외 서로 다른 아군 2명이 직접 공격 적중 시 지연 피해 135%, 총 270%."
            }
          },
          {
            "name": {
              "en": "Word of Warning",
              "ko": "경고의 말씀"
            },
            "desc": {
              "en": "Within 3s reduces marked enemy’s next eligible direct attack on ally by 20%, capped at 40% ATK, once.",
              "ko": "3초 내 해당 적의 다음 유효 직접 공격으로 아군이 받는 피해 20% 감소, 상한 ATK 40%, 1회."
            }
          }
        ]
      }
    ],
    "traditions": [
      {
        "name": {
          "en": "Houses of mercy",
          "ko": "자비의 전당"
        },
        "desc": {
          "en": "The cathedral’s traditions encompass shelters, infirmaries, archives and places of instruction. Chaplains ministered to soldiers, while local priests tended births, marriages and burials. No record proves that every priest draws upon the same source of sacred power.",
          "ko": "대성당의 전통은 피난처와 치료소, 기록관과 교육 시설에 걸쳐 있다. 군종사제는 병사를 돌보고 지역 사제는 탄생과 혼인, 장례에 함께했다. 모든 사제가 같은 근원의 신성한 힘을 사용한다는 증거는 남아 있지 않다."
        }
      },
      {
        "name": {
          "en": "Names remembered in candlelight",
          "ko": "촛불 아래 기억되는 이름"
        },
        "desc": {
          "en": "Traditions recall Elian Ashford, who sheltered refugees of many peoples; Brenna Keldrak, whose purification rites were widely studied; and Mella Waywhistle, the lantern-bearing traveller.",
          "ko": "여러 종족의 피난민을 돌봤다는 엘리안 애시포드, 정화 의례로 알려진 브렌나 켈드락, 낡은 등불을 들고 길 위의 사람을 돌봤다는 멜라 웨이휘슬의 전승이 있다."
        }
      }
    ]
  },
  "mage": {
    "lore": {
      "en": "What makes flame possible? The mages who ask such questions study the elements, matter, space and manifestation itself. Scholars of the Seven Towers exchange records and experiments; others serve patrons or work alone. A celebrated scholar may have never stood in a battle.",
      "ko": "불꽃은 어째서 존재할 수 있는가. 그런 질문을 던지는 마법사들은 원소와 물질, 공간과 현상의 구현 원리를 탐구한다. 일곱 탑의 학회에 관한 기록에는 관찰과 실험을 나눈 학자들이 등장하며 왕실의 후원을 받거나 독립적으로 연구하는 이들도 있다. 이름 높은 학자가 전장에 서 본 적 없을 수도 있다."
    },
    "passive": {
      "en": "Arcane Study",
      "ko": "비전 연구"
    },
    "desc": {
      "en": "Each successful signature cast adds +5% direct magic damage to later signature casts, max 2 stacks (+10%); resets per battle.",
      "ko": "대표 스킬 정상 발동마다 이후 대표 스킬 직접 마법 피해 +5%, 최대 2중첩(+10%). 전투 종료 초기화."
    },
    "buffs": [
      {
        "name": {
          "en": "Arcane Wisdom",
          "ko": "비전의 지혜"
        },
        "desc": {
          "en": "Nearby allies’ direct signature magic damage +5%; excludes basic attacks and DoT, identical aura does not stack.",
          "ko": "주변 아군 대표 스킬 직접 마법 피해 +5%. 기본 공격·지속 피해 제외, 동일 오라 비중첩."
        }
      }
    ],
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
          "en": "Main target 100% ATK, up to 2 adjacent enemies 60% each; main target burns 20% ATK/s for 4s. Max 300% total.",
          "ko": "주 대상 ATK 100%, 인접 최대 2명 각각 60%. 주 대상 4초간 초당 20% 화상. 전체 최대 300%."
        },
        "talents": [
          {
            "name": {
              "en": "Cinder Spread",
              "ko": "불씨의 확산"
            },
            "desc": {
              "en": "Each secondary target burns 10% ATK/s for 4s; max 380% total.",
              "ko": "추가 대상 각각 4초간 초당 ATK 10% 화상. 전체 최대 380%."
            }
          },
          {
            "name": {
              "en": "Living Flame",
              "ko": "살아있는 불꽃"
            },
            "desc": {
              "en": "Main burn 20% → 35% ATK/s for 4s; no secondary burn. Max 360% total (240% single).",
              "ko": "주 대상 화상 초당 20% → 35%, 4초. 추가 대상 화상 없음. 전체 최대 360%(단일 240%)."
            }
          }
        ]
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
          "en": "165% ATK direct damage and 1.5s freeze on one enemy. Shared target freeze restriction 8s.",
          "ko": "단일 적 ATK 165% 직접 피해, 1.5초 빙결. 대상별 공유 재적용 제한 8초."
        },
        "talents": [
          {
            "name": {
              "en": "Deep Freeze",
              "ko": "깊은 빙결"
            },
            "desc": {
              "en": "Freeze 1.5 → 2.5s. Restriction unchanged.",
              "ko": "빙결 1.5 → 2.5초. 재적용 제한 유지."
            }
          },
          {
            "name": {
              "en": "Brittle Ice",
              "ko": "부서지기 쉬운 얼음"
            },
            "desc": {
              "en": "4s mark: next eligible direct physical hit from another ally +20%, bonus capped at caster 60% ATK, once. Can mark freeze-immune foes if susceptible to mark.",
              "ko": "4초 취약 표식: 다른 아군의 첫 유효 직접 물리 공격 +20%, 추가 상한 시전자 ATK 60%, 1회. 표식 허용 시 빙결 면역 적에도 가능."
            }
          }
        ]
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
          "en": "Single target: removes up to 50% ATK of eligible shield before 225% ATK direct damage. Unused removal does not damage HP.",
          "ko": "단일 적 보호막을 최대 ATK 50%만큼 먼저 소모 후 ATK 225% 직접 피해. 남는 소모량은 HP 피해 아님."
        },
        "talents": [
          {
            "name": {
              "en": "Disjunction",
              "ko": "마법 해체"
            },
            "desc": {
              "en": "Shield-only removal cap 50% → 100% ATK.",
              "ko": "보호막 전용 소모 상한 ATK 50% → 100%."
            }
          },
          {
            "name": {
              "en": "Perfect Formula",
              "ko": "완전한 공식"
            },
            "desc": {
              "en": "If target has no eligible shield before cast, direct damage +55% ATK (280%).",
              "ko": "시전 직전 유효 보호막이 없으면 직접 피해 ATK +55%(280%)."
            }
          }
        ]
      }
    ],
    "traditions": [
      {
        "name": {
          "en": "The Seven Towers",
          "ko": "일곱 탑의 학회"
        },
        "desc": {
          "en": "The collegium is remembered as a fellowship of schools, not a church or a ruler of every mage. Its studies include elements, arcane theory, matter, space, life, magical history and application. Patronage by courts, merchants or cities does not erase the scholar’s own questions.",
          "ko": "학회는 종교기관이나 모든 마법사의 통치자가 아니라 여러 학파의 교류 집단으로 전해진다. 원소학, 비전 이론, 물질학, 공간학, 생명학, 마법사학, 응용 마법학을 연구한다. 왕실과 상단, 도시의 후원도 학자 자신의 질문을 없애지는 못한다."
        }
      },
      {
        "name": {
          "en": "Names in the margins",
          "ko": "여백에 남은 이름"
        },
        "desc": {
          "en": "The battlefield scholar Cedric Vale, the patient elven observer Ilyrien and the skeptical gnome Oswin Copperlens appear in learned accounts. Ed, the mage without a past, is a reminder that skill and memory are not the same.",
          "ko": "전장의 학자 세드릭 베일, 인내하는 엘프 관찰자 일리리엔, 회의론자 노움 오스윈 코퍼렌즈가 학술 기록에 등장한다. 과거 없는 마법사 에드는 기술과 기억이 같지 않음을 일깨운다."
        }
      }
    ]
  },
  "shaman": {
    "lore": {
      "en": "The ancestors are silent, yet the old rites endure. Orc elders gather around hearth and stone; troll teachers keep the lore of deep waters and knotted cords; lizardfolk traditions speak of silent currents. These are different inheritances, not a single church. A charm may be superstition, but some rites bring effects even learned mages cannot explain.",
      "ko": "선조는 침묵하지만 옛 의례는 이어진다. 오크 원로들은 불씨와 돌 곁에서 모이고, 트롤의 스승들은 깊은 물과 매듭의 지식을 전하며, 리자드폭의 전승은 고요한 물결을 이야기한다. 이들은 하나의 종교기관에 속하지 않는다. 부적이 미신에 그칠 수도 있으나 어떤 의례는 학식 높은 마법사도 설명하지 못하는 현상을 일으킨다."
    },
    "passive": {
      "en": "Ancestral Favor",
      "ko": "선조의 은총"
    },
    "desc": {
      "en": "After a valid signature cast, next valid basic hit within 6s adds 20% ATK magic damage, once; no stacking.",
      "ko": "대표 스킬 정상 발동 후 6초 내 다음 유효 기본 공격에 ATK 20% 추가 마법 피해, 1회. 비중첩."
    },
    "buffs": [
      {
        "name": {
          "en": "Spirit Totems",
          "ko": "정령의 토템"
        },
        "desc": {
          "en": "Nearby allies gain 5% more gauge from basic attacks (e.g. 10 → 10.5); not +5 points. Does not stack.",
          "ko": "주변 아군 기본 공격 게이지 획득량 5% 증가(10 → 10.5). 5포인트 가산 아님. 비중첩."
        }
      }
    ],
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
          "en": "3 wards for 6s. Each eligible direct physical or magic hit consumes one, preventing 40% of effective damage up to 35% ATK per ward (105% ATK max total).",
          "ko": "6초간 수호 인장 3개. 유효 직접 물리·마법 피격마다 하나 소비해 피해 40% 예방, 인장당 ATK 35% 상한(전체 최대 105%)."
        },
        "talents": [
          {
            "name": {
              "en": "Gravebound Ward",
              "ko": "고분의 수호"
            },
            "desc": {
              "en": "3 → 5 wards; max prevention 175% ATK.",
              "ko": "인장 3 → 5개, 최대 예방 ATK 175%."
            }
          },
          {
            "name": {
              "en": "Ancient Stone",
              "ko": "태고의 돌"
            },
            "desc": {
              "en": "Per-ward cap 35% → 65% ATK; 3 wards, max 195%.",
              "ko": "인장당 상한 ATK 35% → 65%, 3개 유지. 최대 195%."
            }
          }
        ]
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
          "en": "Chains through up to 3 distinct adjacent enemies in sequence: 145%, 85%, 55% ATK (285% total).",
          "ko": "서로 다른 인접 적 최대 3명 연쇄: ATK 145%, 85%, 55%(합계 285%)."
        },
        "talents": [
          {
            "name": {
              "en": "Wandering Storm",
              "ko": "떠도는 폭풍"
            },
            "desc": {
              "en": "Fourth distinct enemy takes 45% ATK; max 330%.",
              "ko": "서로 다른 네 번째 적 ATK 45% 추가, 최대 330%."
            }
          },
          {
            "name": {
              "en": "Returning Thunder",
              "ko": "되돌아오는 천둥"
            },
            "desc": {
              "en": "After all 3 hits succeed, returns to first target if still valid for 65% ATK; max 350%.",
              "ko": "3명 모두 정상 적중 후 최초 대상이 유효하면 ATK 65% 추가, 최대 350%."
            }
          }
        ]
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
          "en": "Lowest-HP-ratio living ally heals 60% ATK immediately; for 6s each valid basic hit heals 20% caster ATK, max 3 triggers (120% total).",
          "ko": "최저 HP 비율 생존 아군 1명 즉시 ATK 60% 치유, 6초간 대상 유효 기본 공격 적중당 시전자 ATK 20% 치유 최대 3회(총 120%)."
        },
        "talents": [
          {
            "name": {
              "en": "Call of the Living",
              "ko": "산 자의 부름"
            },
            "desc": {
              "en": "Immediate heal 60% → 80%; max 140%.",
              "ko": "즉시 치유 60% → 80%, 최대 140%."
            }
          },
          {
            "name": {
              "en": "Long Vigil",
              "ko": "긴 밤의 의례"
            },
            "desc": {
              "en": "6 → 8s, 3 → 4 triggers; max 140%.",
              "ko": "6 → 8초, 3 → 4회, 최대 140%."
            }
          }
        ]
      }
    ],
    "traditions": [
      {
        "name": {
          "en": "Three inheritances",
          "ko": "세 가지 전승"
        },
        "desc": {
          "en": "The Covenant of Hearth and Stone is associated with orc elders and the mediation of clan disputes. The Keepers of the Deep Waters preserve troll rites of healing and waterways. Lizardfolk accounts speak of the Silent Current, of stone signs and ancient waters. None establishes what the unseen voices truly are.",
          "ko": "불씨와 돌의 맹약회는 오크 원로와 부족 분쟁 중재의 전승에 연결된다. 깊은 물의 수호자들은 트롤의 치유와 물길에 관한 의례를 간직한다. 리자드폭의 기록에는 고요한 물결과 석조 문양, 오래된 물의 전승이 등장한다. 보이지 않는 목소리의 정체를 확정할 기록은 없다."
        }
      },
      {
        "name": {
          "en": "Names carried by the living",
          "ko": "산 자가 전하는 이름"
        },
        "desc": {
          "en": "Orvek made the trolls widely known beyond their hidden lands. The stories of Dargun Ashkeeper, Veshra and Essarak remember forgotten clans, healing knots and voices beneath the water. These are accounts of different traditions, not a single origin.",
          "ko": "오르베크는 숨겨진 땅 너머에 트롤을 널리 알렸다. 다르군 애시키퍼와 베슈라, 에사라크의 이야기는 잊힌 부족과 치유의 매듭, 물 아래의 목소리를 기억한다. 이는 한 기원이 아니라 서로 다른 전승이다."
        }
      }
    ]
  },
  "druid": {
    "lore": {
      "en": "The forest grew before kings claimed the land. Druids follow neither crown nor religion: they study life, death, growth and renewal. Tales of the Keepers of the Old Grove speak of seed collections and restored waters. Their purpose is to preserve Aurelion and its living creatures, not to win wars of succession or doctrine.",
      "ko": "왕이 땅을 차지하기 전에도 숲은 자랐다. 드루이드는 국가나 종교가 아닌 생명과 죽음, 성장과 재생에 집중한다. 옛 숲의 수호자들에 관한 이야기에는 희귀 종자와 되살린 물길이 등장한다. 그들의 사명은 아우렐리온과 모든 동식물을 지키는 것이지 왕위나 교리를 위해 싸우는 것이 아니다."
    },
    "passive": {
      "en": "Nature’s Renewal",
      "ko": "자연의 재생"
    },
    "desc": {
      "en": "First time HP falls below 50% while alive each battle, heal 3% max HP every 2s, 3 times (9% total).",
      "ko": "전투당 최초 HP 50% 미만 하향 통과 후 생존 시 2초마다 최대 HP 3% 회복, 3회(총 9%)."
    },
    "buffs": [
      {
        "name": {
          "en": "Gift of the Wild",
          "ko": "야생의 선물"
        },
        "desc": {
          "en": "Nearby allies receive 5% more eligible healing over time; excludes instant healing, shields and post-battle recovery.",
          "ko": "주변 아군이 받는 유효 지속 치유 5% 증가. 즉시 치유·보호막·전투 후 회복 제외."
        }
      }
    ],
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
          "en": "For 7s, remembers the last direct damage type (physical or magic). First hit of a new type is normal; further hits of same type reduced by 25%. Switching type resets adaptation.",
          "ko": "7초간 마지막 직접 피해 유형(물리/마법)에 적응. 새 유형 첫 타격 정상 피해, 같은 유형 후속 타격 25% 감소. 유형 변경 시 적응 변경."
        },
        "talents": [
          {
            "name": {
              "en": "Ancient Hide",
              "ko": "태고의 가죽"
            },
            "desc": {
              "en": "Same-type reduction 25% → 40%.",
              "ko": "동일 유형 피해 감소 25% → 40%."
            }
          },
          {
            "name": {
              "en": "Adaptive Form",
              "ko": "적응하는 형상"
            },
            "desc": {
              "en": "Remembers both types separately. First of each normal, later hits of either reduced 25%.",
              "ko": "물리·마법 각각 기억. 각 유형 첫 공격 정상, 이후 각각 25% 감소."
            }
          }
        ]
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
          "en": "Single target 100% ATK initial magic damage; at 1/2/3/4s deal 10/20/30/40% ATK (200% total). No automatic root or stun.",
          "ko": "단일 ATK 100% 최초 마법 피해, 1/2/3/4초에 10/20/30/40%(총 200%). 자동 속박·기절 없음."
        },
        "talents": [
          {
            "name": {
              "en": "Strangling Roots",
              "ko": "조여드는 뿌리"
            },
            "desc": {
              "en": "Last two ticks 45/65% instead of 30/40%; total 240%.",
              "ko": "마지막 두 틱 30/40% → 45/65%, 총 240%."
            }
          },
          {
            "name": {
              "en": "Creeping Growth",
              "ko": "번져가는 생장"
            },
            "desc": {
              "en": "If target dies, remaining ticks transfer once to one valid adjacent enemy on original timing; no repeat initial hit.",
              "ko": "대상 사망 시 남은 틱만 유효 인접 적 1명에게 1회 이전. 기존 시간 유지, 최초 피해 재발동 없음."
            }
          }
        ]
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
          "en": "Lowest-HP-ratio living ally heals 40% ATK now and 20% every 2s for 8s (4 ticks, 120% total).",
          "ko": "최저 HP 비율 생존 아군 1명 즉시 ATK 40%, 8초 동안 2초마다 20%(4회, 총 120%) 치유."
        },
        "talents": [
          {
            "name": {
              "en": "Spring Bloom",
              "ko": "봄의 개화"
            },
            "desc": {
              "en": "Instant heal 40% → 60%; max 140%.",
              "ko": "즉시 치유 40% → 60%, 최대 140%."
            }
          },
          {
            "name": {
              "en": "Deep Roots",
              "ko": "깊은 뿌리"
            },
            "desc": {
              "en": "HoT extends to 10s, 5 ticks; max 140%.",
              "ko": "지속 치유 10초, 5회로 연장. 최대 140%."
            }
          }
        ]
      }
    ],
    "traditions": [
      {
        "name": {
          "en": "The Eternal Cycle",
          "ko": "영원한 순환"
        },
        "desc": {
          "en": "Birth, death, renewal and balance are matters of observation and responsibility, not worship. A druid may tolerate hunting for survival yet oppose the destruction of an entire habitat. The Verdant Circle arose in the calamity; it is not necessarily the same as the old druidic fellowship.",
          "ko": "탄생과 죽음, 재생과 균형은 숭배가 아니라 관찰과 책임의 대상이다. 드루이드는 생존을 위한 사냥을 인정하되 서식지 전체의 파괴에는 맞설 수 있다. 녹림의 결사는 재앙 이후 등장한 세력으로 오래된 드루이드 결사와 반드시 동일하지 않다."
        }
      },
      {
        "name": {
          "en": "Stories of living places",
          "ko": "살아 있는 땅의 이야기"
        },
        "desc": {
          "en": "Elarwen is remembered for the woodland she tended, Durnak for creatures others ignored, and Vessarik for restored waters. The details are handed down by those who knew the lands, not by royal decrees.",
          "ko": "엘라르웬은 돌본 숲으로, 두르나크는 외면받던 생명을 지킨 일로, 베사리크는 물길을 되살린 일로 기억된다. 그 세부는 왕의 칙령이 아니라 그 땅을 아는 이들의 전승으로 남았다."
        }
      }
    ]
  },
  "warlock": {
    "lore": {
      "en": "A forbidden question is still a question. Warlocks explore arts that other traditions forbid: curses, pacts, death and the boundaries of existence. Some seek power, others knowledge. Trolls have long kept their own arts, and the Unbound question the meaning of death without necessarily seeking their former lives. The Black Quill is one tradition among many.",
      "ko": "금지된 질문도 여전히 질문이다. 흑마법사는 저주와 계약, 죽음과 존재의 경계처럼 여러 마법 전통에서 금기시하는 것을 연구한다. 힘을 원하는 이도 지식을 원하는 이도 있다. 트롤은 오래전부터 독자적인 기예를 간직했고 언바운드는 생전의 삶을 되찾으려 하지 않더라도 죽음의 의미를 탐구할 수 있다. 검은 깃펜의 결사는 여러 전통 중 하나다."
    },
    "passive": {
      "en": "Forbidden Knowledge",
      "ko": "금단의 지식"
    },
    "desc": {
      "en": "First enemy-caused drop below 50% HP while alive grants 10 gauge points per battle. Self-paid HP costs do not trigger it.",
      "ko": "적 피해로 최초 HP 50% 미만 하향 통과 후 생존 시 게이지 +10포인트, 전투당 1회. 자체 HP 비용 제외."
    },
    "buffs": [
      {
        "name": {
          "en": "Pacts & Curses",
          "ko": "계약과 저주"
        },
        "desc": {
          "en": "Nearby allies deal 5% more direct damage to actually cursed enemies. Excludes DoT and derived effects; no stacking.",
          "ko": "주변 아군이 실제 저주 상태 적에게 주는 직접 피해 5% 증가. 지속·파생 피해 제외, 비중첩."
        }
      }
    ],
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
          "en": "6s pact with one current enemy: reduces its direct damage against caster by 30%, returns 50% of prevented damage, returned damage cap 100% ATK per cast. Guardian is not an independent unit.",
          "ko": "현재 적 1명과 6초 계약. 그 적이 자신에게 주는 직접 피해 30% 감소, 예방량의 50% 반환(반환 총 상한 ATK 100%). 수호자는 독립 유닛 아님."
        },
        "talents": [
          {
            "name": {
              "en": "Iron Covenant",
              "ko": "강철의 계약"
            },
            "desc": {
              "en": "Damage reduction 30% → 45%; return cap unchanged.",
              "ko": "피해 감소 30% → 45%, 반환 상한 유지."
            }
          },
          {
            "name": {
              "en": "Shared Damnation",
              "ko": "공유된 저주"
            },
            "desc": {
              "en": "Adds one adjacent enemy, up to 2 total; share return cap.",
              "ko": "인접 적 1명 추가, 최대 2명. 반환 상한 공유."
            }
          }
        ]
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
          "en": "Single target 110% ATK direct + 25% ATK/s for 4s (210% total); healing received −25%, total actual healing prevented cap 60% ATK.",
          "ko": "단일 ATK 110% 직접 피해 + 4초간 초당 25%(총 210%). 받는 치유 25% 감소, 실제 방해 총 상한 ATK 60%."
        },
        "talents": [
          {
            "name": {
              "en": "Lingering Malice",
              "ko": "남겨진 악의"
            },
            "desc": {
              "en": "Duration 4 → 6s, 6 ticks; max 260%, healing cap unchanged.",
              "ko": "4 → 6초, 6틱. 최대 260%, 치유 방해 상한 유지."
            }
          },
          {
            "name": {
              "en": "Painful Choice",
              "ko": "고통스러운 선택"
            },
            "desc": {
              "en": "Cursed enemy’s valid basic hit adds 30% ATK curse damage to it, max 2 triggers; max 270%.",
              "ko": "저주 대상 유효 기본 공격 적중당 대상에게 ATK 30% 추가 저주 피해, 최대 2회. 최대 270%."
            }
          }
        ]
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
          "en": "170% ATK direct; if HP >40% and valid target, pay 5% max HP for 60% ATK extra damage (230% total). Otherwise no cost or extra damage.",
          "ko": "ATK 170% 직접 피해. HP 40% 초과 및 유효 대상 시 최대 HP 5% 비용으로 ATK 60% 추가(총 230%). 조건 불충족 시 비용·추가 피해 없음."
        },
        "talents": [
          {
            "name": {
              "en": "Wider Breach",
              "ko": "벌어진 균열"
            },
            "desc": {
              "en": "Replaces extra hit with 45% ATK each to up to 2 adjacent enemies (260% max); no adjacent target means no cost.",
              "ko": "추가 타격을 인접 적 최대 2명 각각 ATK 45%로 교체(최대 260%). 인접 적 없으면 비용 없음."
            }
          },
          {
            "name": {
              "en": "Black Bargain",
              "ko": "검은 거래"
            },
            "desc": {
              "en": "Extra damage 60% → 120% ATK, cost 5% → 10% max HP; max 290%.",
              "ko": "추가 피해 ATK 60% → 120%, 비용 최대 HP 5% → 10%, 최대 290%."
            }
          }
        ]
      }
    ],
    "traditions": [
      {
        "name": {
          "en": "The Black Quill",
          "ko": "검은 깃펜의 결사"
        },
        "desc": {
          "en": "Accounts of the Black Quill speak of disputes over whether dangerous knowledge should be preserved, restricted or freely pursued. Taboos differ by culture. The Veiled Archive arose during the calamity; its relationship to older scholars is not the same as a universal lineage of warlocks.",
          "ko": "검은 깃펜의 기록에는 위험한 지식을 보존할지, 접근을 제한할지, 자유롭게 탐구할지를 둘러싼 논쟁이 남아 있다. 금기는 문화마다 다르다. 장막의 기록회는 재앙 이후 등장한 조직이며 오래된 학자들과의 관계를 흑마법사 전체의 계보로 볼 수 없다."
        }
      },
      {
        "name": {
          "en": "Accounts of forbidden learning",
          "ko": "금단의 학문에 관한 기록"
        },
        "desc": {
          "en": "Vrashk’s shadowless curse tale preserves a troll tradition. Other accounts name Mara, who questioned death and identity, Severin Voss, collector of forbidden texts, and Nib Coppermark, reader of the fine print in strange contracts.",
          "ko": "브라쉬크의 그림자 없는 저주 일화는 트롤의 전승을 간직한다. 다른 기록에는 죽음과 자아를 탐구한 마라, 금서를 수집한 세베린 보스, 기이한 계약의 작은 글씨를 읽었다는 닙 코퍼마크가 등장한다."
        }
      }
    ]
  },
  "bard": {
    "lore": {
      "en": "Kings commission songs of victory; travellers sing of roads and love; other singers remember the nameless dead. The Fellowship of Roads and Songs appears in accounts of travelling storytellers. Some musicians describe a strange resonance between rhythm, emotion and the body. Lucian Bellrose’s tales are still told, though no two listeners agree on all the details.",
      "ko": "왕은 승전가를 의뢰하고 여행자는 길과 사랑을 노래하며 어떤 악사는 이름 없는 전사자를 기억한다. 떠도는 이야기꾼들의 기록에는 길과 노래의 동우회가 등장한다. 일부 음악가는 음률과 감정, 육체 사이의 기이한 공명을 이야기한다. 루시안 벨로즈의 일화는 여전히 전해지지만 듣는 이마다 세부가 다르다."
    },
    "passive": {
      "en": "Inspiring Presence",
      "ko": "고무적인 존재"
    },
    "desc": {
      "en": "First valid signature cast by another adjacent living ally grants bard 8 gauge points, once per battle.",
      "ko": "다른 인접 생존 아군의 최초 유효 대표 스킬 발동 시 음유시인 게이지 +8포인트, 전투당 1회."
    },
    "buffs": [
      {
        "name": {
          "en": "Battle Songs",
          "ko": "전투의 노래"
        },
        "desc": {
          "en": "Nearby allies’ Fear duration −20%; no stacking.",
          "ko": "주변 아군 공포 지속시간 20% 감소, 비중첩."
        }
      }
    ],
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
          "en": "100% ATK magic damage to one enemy; for 6s up to 3 adjacent allies (excluding self) each gain 45% bard ATK bonus magic damage on next valid basic hit. Max 235%.",
          "ko": "단일 ATK 100% 마법 피해. 6초간 자신 제외 인접 최대 3명 각각 다음 유효 기본 공격에 음유시인 ATK 45% 추가 마법 피해. 최대 235%."
        },
        "talents": [
          {
            "name": {
              "en": "March in Unison",
              "ko": "하나된 행진"
            },
            "desc": {
              "en": "Support cap 3 → 4 allies; max 280%.",
              "ko": "지원 상한 3 → 4명, 최대 280%."
            }
          },
          {
            "name": {
              "en": "Heroes’ Chorus",
              "ko": "영웅들의 합창"
            },
            "desc": {
              "en": "Bonus per ally 45% → 65% ATK, cap 3; max 295%.",
              "ko": "아군당 ATK 45% → 65%, 3명 유지, 최대 295%."
            }
          }
        ]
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
          "en": "Lowest-HP-ratio living ally heals 90% ATK; within 6s, after enemy direct damage, if alive and below 35% HP, heals 50% ATK once. Max 140%.",
          "ko": "최저 HP 비율 생존 아군 즉시 ATK 90% 치유. 6초 내 적 직접 피해 직후 생존하며 HP 35% 미만이면 ATK 50% 1회 추가 치유. 최대 140%."
        },
        "talents": [
          {
            "name": {
              "en": "Voice of Courage",
              "ko": "용기의 목소리"
            },
            "desc": {
              "en": "Immediate heal 90% → 120%; max 170%.",
              "ko": "즉시 치유 90% → 120%, 최대 170%."
            }
          },
          {
            "name": {
              "en": "Unbroken Spirit",
              "ko": "꺾이지 않는 의지"
            },
            "desc": {
              "en": "Conditional heal 50% → 80%; max 170%.",
              "ko": "조건부 치유 50% → 80%, 최대 170%."
            }
          }
        ]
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
          "en": "125% ATK physical strike then 85% ATK magic hit after 0.5s (210% total).",
          "ko": "ATK 125% 물리 타격 후 0.5초 뒤 85% 마법 피해(총 210%)."
        },
        "talents": [
          {
            "name": {
              "en": "Counterpoint",
              "ko": "대위법"
            },
            "desc": {
              "en": "If other allies dealt both direct physical and magic damage to target within prior 4s, follow-up 155% ATK (280% total).",
              "ko": "직전 4초 내 다른 아군이 대상에게 직접 물리·마법 피해를 모두 줬다면 후속 ATK 155%(총 280%)."
            }
          },
          {
            "name": {
              "en": "Broken Measure",
              "ko": "깨진 박자"
            },
            "desc": {
              "en": "Follow-up 130% ATK (255% total); if original target dies, transfer follow-up once to valid adjacent enemy.",
              "ko": "후속 ATK 130%(총 255%). 최초 대상 사망 시 후속만 유효 인접 적에게 1회 이전."
            }
          }
        ]
      }
    ],
    "traditions": [
      {
        "name": {
          "en": "Songs and testimony",
          "ko": "노래와 증언"
        },
        "desc": {
          "en": "A court song can flatter its patron; a ballad can exaggerate a victory. A traveller’s account and a song of the dead may preserve what a royal chronicle omits. The fellowship shares works and travelling knowledge rather than commanding all artists.",
          "ko": "궁정의 노래에는 후원자의 입장이 담길 수 있고 서사시는 승리를 과장할 수 있다. 여행기와 전사자의 노래는 왕실 연대기가 빠뜨린 이야기를 간직할 수 있다. 동우회는 모든 예술가를 지휘하기보다 작품과 여행 지식을 나눈다."
        }
      },
      {
        "name": {
          "en": "Voices of forgotten roads",
          "ko": "잊힌 길의 목소리"
        },
        "desc": {
          "en": "Maelis is said to have preserved songs in lost languages; Tilda Roadwhistle collected different versions of the same tale; Garrick Fenlow sang the names of soldiers who never returned.",
          "ko": "마엘리스는 사라진 언어의 노래를 보존했다고 하며 틸다 로드휘슬은 같은 설화의 여러 판본을 모았다. 개릭 펜로우는 돌아오지 못한 병사들의 이름을 노래했다고 전한다."
        }
      }
    ]
  },
  "monk": {
    "lore": {
      "en": "The traditions of discipline began among humans and travelled beyond their lands with teachers and students. In a remote mountain range stands a great seat of learning, remembered as the Monastery of the Still Peak. Those who train there need not profess the same faith. The tales of Alden Veyr, Tobin Swiftpaw and Sareth speak of different paths to mastery.",
      "ko": "수양의 전통은 인간에게서 시작되었고 스승과 제자의 발걸음을 따라 다른 종족에게 전해졌다. 깊은 산맥에는 고요한 봉우리의 수도원이라 전해지는 총본산이 있다. 수련자들이 모두 같은 신앙을 따르는 것은 아니다. 알든 베이르, 토빈 스위프트포, 사레스의 전승은 달인의 경지에 이르는 서로 다른 길을 이야기한다."
    },
    "passive": {
      "en": "Inner Balance",
      "ko": "내면의 균형"
    },
    "desc": {
      "en": "At gauge ≥75%, next eligible direct attack damage taken −10%, once per charge cycle; excludes DoT, reflected and delayed damage.",
      "ko": "게이지 75% 이상일 때 다음 유효 직접 공격 피해 10% 감소. 충전 주기당 1회. 지속·반사·지연 피해 제외."
    },
    "buffs": [
      {
        "name": {
          "en": "Discipline of Body",
          "ko": "육체의 수양"
        },
        "desc": {
          "en": "Party attack-speed reduction effects last 20% less time; no stacking.",
          "ko": "소속 파티 공격 속도 감소 효과 지속시간 20% 감소. 비중첩."
        }
      }
    ],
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
          "en": "For 5s, delays 30% of eligible direct physical damage, dealt over 4s (4 equal ticks). Basic stance delays rather than removes damage.",
          "ko": "5초간 유효 직접 물리 피해 30%를 4초 동안 나누어 받는다(4회 균등). 기본 자세는 피해 제거가 아니라 지연."
        },
        "talents": [
          {
            "name": {
              "en": "Rooted Mountain",
              "ko": "뿌리내린 산"
            },
            "desc": {
              "en": "Delayed fraction 30% → 45%.",
              "ko": "분산 비율 30% → 45%."
            }
          },
          {
            "name": {
              "en": "Still Water",
              "ko": "고요한 물결"
            },
            "desc": {
              "en": "Removes 25% of delayed portion (7.5% of eligible damage); 30% split unchanged.",
              "ko": "지연분의 25% 제거(유효 피해의 7.5%). 분산 비율 30% 유지."
            }
          }
        ]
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
          "en": "6 direct physical strikes of 35% ATK on one target (210% total), individual crit checks.",
          "ko": "단일 대상 ATK 35% 직접 물리 6연타(총 210%), 타격별 치명타."
        },
        "talents": [
          {
            "name": {
              "en": "Pressure Point",
              "ko": "급소 타격"
            },
            "desc": {
              "en": "If first 4 hits land on same target, last 2 become 60% each; max 260%.",
              "ko": "첫 4타 같은 적에 모두 유효 적중 시 마지막 2타 각각 60%, 최대 260%."
            }
          },
          {
            "name": {
              "en": "Flowing Fists",
              "ko": "흐르는 주먹"
            },
            "desc": {
              "en": "If target dies, remaining strikes continue on next valid enemy; still at most 6 hits total.",
              "ko": "대상 사망 시 남은 타격을 다음 유효 적에게 연결. 총 6타 유지."
            }
          }
        ]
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
          "en": "One endangered living ally: heal 75% ATK + 30% of direct damage taken in last 3s, bonus capped at 65% ATK (140% max).",
          "ko": "위험한 생존 아군 1명: ATK 75% + 최근 3초 직접 피해의 30% 치유, 추가 상한 ATK 65%(최대 140%)."
        },
        "talents": [
          {
            "name": {
              "en": "Breath of Life",
              "ko": "생명의 호흡"
            },
            "desc": {
              "en": "If target HP <30% before heal, add 50% ATK; max 190%.",
              "ko": "치유 직전 대상 HP 30% 미만이면 ATK 50% 추가, 최대 190%."
            }
          },
          {
            "name": {
              "en": "Steady Pulse",
              "ko": "안정된 맥박"
            },
            "desc": {
              "en": "For 5s, after surviving direct HP damage, heal 20% ATK, max 2 times (40% extra).",
              "ko": "5초간 직접 HP 피해 후 생존 시 ATK 20% 추가 치유, 최대 2회(추가 40%)."
            }
          }
        ]
      }
    ],
    "traditions": [
      {
        "name": {
          "en": "The Inner Path",
          "ko": "내면의 길"
        },
        "desc": {
          "en": "Discipline, forms and breath are three strands of training. The monastery preserves teaching and offers a place for travellers and pupils to learn from one another. Some monks are religious ascetics, others independent martial artists; the exact nature of their extraordinary healing remains disputed.",
          "ko": "인내와 형, 호흡은 수련의 세 갈래다. 수도원은 가르침을 보존하고 여행자와 제자들이 서로 배우는 장소가 된다. 종교적 수도승도 독립 무술가도 존재하며 그들의 초자연적인 치유가 무엇에서 비롯되는지는 아직 논쟁의 대상이다."
        }
      }
    ]
  },
  "artificer": {
    "lore": {
      "en": "Where mages ask why a phenomenon exists, artificers ask what can be made of it. Dwarven metalwork, gnomish precision and goblin ingenuity have furnished workshops with arms, armour and medical tools. The Forge Compact preserves craft and lost knowledge. Rare advanced weapons and field equipment coexist with swords and bows; not every invention is a relic of an ancient age.",
      "ko": "마법사가 현상이 왜 존재하는지 묻는다면 기술자는 그것으로 무엇을 만들 수 있는지 묻는다. 드워프의 금속 가공과 노움의 정밀함, 고블린의 실용적인 기술은 무기와 방호 장비, 의술 도구를 발전시켰다. 대장장이 협약회는 기술과 잃어버린 지식을 보존한다. 희귀한 고급 화기와 야전 장비는 검과 활과 공존하며 모든 발명품이 고대의 유물인 것은 아니다."
    },
    "passive": {
      "en": "Field Repairs",
      "ko": "야전 정비"
    },
    "desc": {
      "en": "First valid signature cast each battle grants self a 30% ATK shield for 4s, once.",
      "ko": "전투 첫 유효 대표 스킬 발동 후 자신에게 ATK 30% 보호막, 4초, 전투당 1회."
    },
    "buffs": [
      {
        "name": {
          "en": "Field Augmentations",
          "ko": "야전 장비 개량"
        },
        "desc": {
          "en": "Nearby allies’ physical basic attack damage +5%. No signature skills, magic basic attacks or derived effects; no stacking.",
          "ko": "주변 아군 기본 물리 공격 피해 +5%. 대표 스킬·기본 마법 공격·파생 피해 제외, 비중첩."
        }
      }
    ],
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
          "en": "For 6s, prevents 50% of the portion of direct physical/magic damage exceeding 80% ATK, total prevention budget 120% ATK. Damage below threshold is not reduced.",
          "ko": "6초간 직접 물리·마법 피해 중 ATK 80% 기준을 넘는 부분의 50% 예방. 총 예방 예산 ATK 120%. 기준 이하 피해 감소 없음."
        },
        "talents": [
          {
            "name": {
              "en": "Reactive Plating",
              "ko": "반응형 방호판"
            },
            "desc": {
              "en": "Threshold 80% → 50% ATK; budget unchanged.",
              "ko": "충격 기준 ATK 80% → 50%, 예산 유지."
            }
          },
          {
            "name": {
              "en": "Reinforced Chassis",
              "ko": "강화 골격"
            },
            "desc": {
              "en": "Total prevention budget 120% → 180% ATK; threshold unchanged.",
              "ko": "총 예방 예산 ATK 120% → 180%, 충격 기준 유지."
            }
          }
        ]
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
          "en": "Main target 115% ATK physical + 70% magic explosion; up to 2 adjacent enemies 55% each. Max 295% total; no automatic burn, bleed or stun.",
          "ko": "주 대상 ATK 115% 물리 + 70% 마법 폭발, 인접 적 최대 2명 각각 55%. 전체 최대 295%. 자동 화상·출혈·기절 없음."
        },
        "talents": [
          {
            "name": {
              "en": "Fragmentation Pattern",
              "ko": "확산 탄막"
            },
            "desc": {
              "en": "Adjacent damage 55% → 80% each; max 345%.",
              "ko": "인접 피해 각각 55% → 80%, 최대 345%."
            }
          },
          {
            "name": {
              "en": "Concentrated Charge",
              "ko": "집중 화력"
            },
            "desc": {
              "en": "Removes adjacent damage; main explosion 70% → 130%; single target 245%.",
              "ko": "인접 피해 제거, 주 대상 폭발 70% → 130%, 단일 245%."
            }
          }
        ]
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
          "en": "Lowest-HP-ratio living ally: immediate 95% ATK heal and remove one eligible Bleed.",
          "ko": "최저 HP 비율 생존 아군 1명 즉시 ATK 95% 치유 및 제거 가능한 출혈 1개 해제."
        },
        "talents": [
          {
            "name": {
              "en": "Trauma Kit",
              "ko": "외상 치료 키트"
            },
            "desc": {
              "en": "If Bleed actually removed, heal additional 70% ATK; max 165%.",
              "ko": "실제 출혈 제거 성공 시 ATK 70% 추가 치유, 최대 165%."
            }
          },
          {
            "name": {
              "en": "Emergency Injector",
              "ko": "응급 주입기"
            },
            "desc": {
              "en": "Immediate heal 95% → 140%; keeps Bleed removal.",
              "ko": "즉시 치유 95% → 140%, 출혈 제거 유지."
            }
          }
        ]
      }
    ],
    "traditions": [
      {
        "name": {
          "en": "The Forge Compact",
          "ko": "대장장이 협약회"
        },
        "desc": {
          "en": "Workshops range from metalworking and precision devices to alchemy, medical tools and field repair. Scarce materials, high costs and the difficulty of maintenance keep advanced equipment from replacing every blade or bow. No one compact commands every artisan.",
          "ko": "공방은 금속 가공과 정밀 장치에서 연금술, 의료 도구와 현장 정비까지 다양한 일을 한다. 희귀한 재료와 높은 비용, 정비의 어려움 때문에 고급 장비가 모든 검과 활을 대체하지는 못했다. 하나의 협약회가 모든 장인을 통제하지 않는다."
        }
      },
      {
        "name": {
          "en": "Masters of craft",
          "ko": "장인들의 기록"
        },
        "desc": {
          "en": "Kermun Varnholt taught builders of many peoples. Other accounts recall Haldor Keldrak’s armour, Oren Glasswick’s precision tools, Vix Scrapwell’s recovery craft and Nessa Gearwell’s portable medical equipment.",
          "ko": "케르문 바른홀트는 여러 종족의 건축가를 가르쳤다. 다른 기록에는 할도르 켈드락의 방호 장비, 오렌 글래스윅의 정밀 도구, 빅스 스크랩웰의 회수 기술, 네사 기어웰의 휴대용 의료 장비가 등장한다."
        }
      }
    ]
  }
};
const PUBLIC_SYNERGIES=[
  {
    "id": "guide_0",
    "name": {
      "en": "Marked attacks and exposed weaknesses",
      "ko": "표식과 약점"
    },
    "desc": {
      "en": "Ranger’s mark benefits the ranger’s own signature skill; trap bleed or armor reduction can satisfy a rogue’s Opportunist condition.",
      "ko": "사냥꾼의 표식은 자신의 대표 스킬을 강화한다. 함정의 출혈이나 방어구 약화는 도적의 기회주의자 조건을 충족할 수 있다."
    }
  },
  {
    "id": "guide_1",
    "name": {
      "en": "Brittle Ice",
      "ko": "부서지기 쉬운 얼음"
    },
    "desc": {
      "en": "Frostweaver’s talent strengthens the next eligible direct physical hit by another ally by 20%, capped at 60% of mage ATK.",
      "ko": "냉기술사 특성은 다른 아군의 다음 유효 직접 물리 타격을 20% 강화한다. 상한 마법사 ATK 60%."
    }
  },
  {
    "id": "guide_2",
    "name": {
      "en": "Protection and recovery",
      "ko": "보호와 회복"
    },
    "desc": {
      "en": "A Warden transfers damage; Lightkeeper shields, while Divine heals directly and Soulhand responds to recent damage. Transferred or delayed damage is not automatically eligible for every heal trigger.",
      "ko": "수호기사는 피해를 이전하고 빛의 수호자는 보호막을 제공한다. 신성은 직접 치유, 영혼의 손은 최근 피해에 대응한다. 이전·지연 피해가 모든 치유 조건을 자동 충족하지는 않는다."
    }
  },
  {
    "id": "guide_3",
    "name": {
      "en": "Sustained healing",
      "ko": "지속 치유"
    },
    "desc": {
      "en": "Gift of the Wild increases eligible nearby HoT received by 5%; complements Lifebinder and Sanctuary’s later ticks.",
      "ko": "야생의 선물은 주변의 유효 지속 치유량을 5% 늘린다. 생명술사와 성역 후속 치유 틱을 보완한다."
    }
  },
  {
    "id": "guide_4",
    "name": {
      "en": "Curse and direct attacks",
      "ko": "저주와 직접 공격"
    },
    "desc": {
      "en": "Pacts & Curses grants nearby allies +5% direct damage against actual cursed targets. A pact marker alone is not a curse.",
      "ko": "계약과 저주는 실제 저주 상태 적을 공격하는 주변 아군 직접 피해를 5% 강화한다. 계약 표식만으로는 저주가 아니다."
    }
  },
  {
    "id": "guide_5",
    "name": {
      "en": "Mixed damage",
      "ko": "혼합 피해"
    },
    "desc": {
      "en": "Spellblade’s Counterpoint rewards recent physical and magic direct damage from other allies; Artificer’s bomb combines both.",
      "ko": "주문검사의 대위법은 다른 아군이 최근 가한 직접 물리·마법 피해를 모두 요구한다. 기술자의 폭탄은 두 피해 유형을 결합한다."
    }
  },
  {
    "id": "guide_6",
    "name": {
      "en": "Focus fire",
      "ko": "집중 공격"
    },
    "desc": {
      "en": "Oracle’s Fulfilled Prophecy needs two distinct allies to hit the target, not simply two hits.",
      "ko": "신탁자의 실현된 예언은 단순 2타가 아니라 서로 다른 아군 2명의 적중을 요구한다."
    }
  },
  {
    "id": "guide_7",
    "name": {
      "en": "Timing conflicts",
      "ko": "타이밍의 상충"
    },
    "desc": {
      "en": "Saboteur delays enemy gauge; Inquisitor benefits after an enemy actually uses a signature skill. Consider the trade-off.",
      "ko": "교란자는 적 게이지를 지연하고 심판관은 적이 실제 대표 스킬을 사용한 후 강화된다. 상충할 수 있으니 고려하라."
    }
  },
  {
    "id": "guide_8",
    "name": {
      "en": "Different forms of cleansing",
      "ko": "서로 다른 정화"
    },
    "desc": {
      "en": "Absolution handles eligible harmful effects such as poison or burn; Field Medicine specifically removes an eligible bleed.",
      "ko": "정화는 중독·화상 등 해제 가능한 해로운 효과에 대응하고 야전 의술은 해제 가능한 출혈을 제거한다."
    }
  }
];
