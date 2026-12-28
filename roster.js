/**
 * BALL VS BALL: 融合竞技场 — Roster, Rarities, Codes & Helpers
 * Want to mod this game on GitHub? Add your own custom ball object to ROSTER below!
 */
(function (global) {
  'use strict';

  const RARITIES = {
    common: {
      id: 'common',
      label: '普通',
      color: '#94a3b8',
      glow: 'rgba(148, 163, 184, 0.45)',
      bg: 'rgba(148, 163, 184, 0.12)',
      weight: 46,
      dupeCoins: 25,
      order: 1,
    },
    rare: {
      id: 'rare',
      label: '稀有',
      color: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.5)',
      bg: 'rgba(56, 189, 248, 0.14)',
      weight: 28,
      dupeCoins: 40,
      order: 2,
    },
    epic: {
      id: 'epic',
      label: '史诗',
      color: '#c084fc',
      glow: 'rgba(192, 132, 252, 0.55)',
      bg: 'rgba(192, 132, 252, 0.15)',
      weight: 15,
      dupeCoins: 65,
      order: 3,
    },
    legendary: {
      id: 'legendary',
      label: '传说',
      color: '#fbbf24',
      glow: 'rgba(251, 191, 36, 0.6)',
      bg: 'rgba(251, 191, 36, 0.16)',
      weight: 8,
      dupeCoins: 110,
      order: 4,
    },
    mythic: {
      id: 'mythic',
      label: '神话',
      color: '#f43f5e',
      glow: 'rgba(244, 63, 94, 0.68)',
      bg: 'rgba(244, 63, 94, 0.18)',
      weight: 3,
      dupeCoins: 175,
      order: 5,
    },
  };

  /**
   * All 19 playable balls across 5 rarities.
   * Starter unlocked: sword, spear, shield, bow.
   */
  const ROSTER = [
    // === COMMON ===
    {
      id: 'sword',
      name: '剑士',
      rarity: 'common',
      starter: true,
      color: '#60a5fa',
      accent: '#dbeafe',
      hp: 118,
      speed: 222,
      radius: 23,
      baseDamage: 10,
      weaponType: 'sword',
      abilityName: '磨刃',
      abilityDesc: '旋转剑刃每次命中伤害+3，越打越亮。',
      tag: '成长近战',
    },
    {
      id: 'spear',
      name: '枪兵',
      rarity: 'common',
      starter: true,
      color: '#34d399',
      accent: '#d1fae5',
      hp: 112,
      speed: 245,
      radius: 22,
      baseDamage: 11,
      weaponType: 'spear',
      abilityName: '冲锋突刺',
      abilityDesc: '长枪每次突刺增加攻击距离与速度。',
      tag: '长距离',
    },
    {
      id: 'dagger',
      name: '匕首',
      rarity: 'common',
      starter: false,
      color: '#f59e0b',
      accent: '#fef3c7',
      hp: 104,
      speed: 264,
      radius: 21,
      baseDamage: 7,
      weaponType: 'dagger',
      abilityName: '双刃狂舞',
      abilityDesc: '双刃快速连击，每次命中旋转速度+14%。',
      tag: '极速',
    },
    {
      id: 'shield',
      name: '盾卫',
      rarity: 'common',
      starter: true,
      color: '#3b82f6',
      accent: '#bfdbfe',
      hp: 142,
      speed: 198,
      radius: 25,
      baseDamage: 9,
      weaponType: 'shield',
      abilityName: '反射壁垒',
      abilityDesc: '格挡并反弹敌方投射物，猛击造成巨大击退。',
      tag: '坦克/格挡',
    },

    // === RARE ===
    {
      id: 'bow',
      name: '弓手',
      rarity: 'rare',
      starter: true,
      color: '#38bdf8',
      accent: '#e0f2fe',
      hp: 108,
      speed: 228,
      radius: 22,
      baseDamage: 8,
      weaponType: 'bow',
      abilityName: '多重齐射',
      abilityDesc: '瞄准射箭；每3轮多1支箭（上限5支）且射速加快。',
      tag: '远程齐射',
    },
    {
      id: 'hammer',
      name: '锤子',
      rarity: 'rare',
      starter: false,
      color: '#fb923c',
      accent: '#ffedd5',
      hp: 132,
      speed: 198,
      radius: 25,
      baseDamage: 15,
      weaponType: 'hammer',
      abilityName: '裂地重锤',
      abilityDesc: '重锤猛击释放击退冲击波，把敌人砸向墙壁。',
      tag: '重击',
    },
    {
      id: 'frost',
      name: '寒冰',
      rarity: 'rare',
      starter: false,
      color: '#22d3ee',
      accent: '#cffafe',
      hp: 116,
      speed: 225,
      radius: 23,
      baseDamage: 9,
      weaponType: 'frost',
      abilityName: '永冻',
      abilityDesc: '减缓敌人移动与武器旋转；叠满4层触发碎冰爆发。',
      tag: '冰冻控制',
    },
    {
      id: 'boomerang',
      name: '回旋镖',
      rarity: 'rare',
      starter: false,
      color: '#2dd4bf',
      accent: '#ccfbf1',
      hp: 112,
      speed: 235,
      radius: 22,
      baseDamage: 10,
      weaponType: 'boomerang',
      abilityName: '弧线回旋',
      abilityDesc: '掷出穿透弧刃，去回各命中一次（接回时伤害+3）。',
      tag: '穿透弧刃',
    },

    // === EPIC ===
    {
      id: 'scythe',
      name: '镰刀',
      rarity: 'epic',
      starter: false,
      color: '#a855f7',
      accent: '#f3e8ff',
      hp: 116,
      speed: 236,
      radius: 23,
      baseDamage: 10,
      weaponType: 'scythe',
      abilityName: '剧毒流血',
      abilityDesc: '镰刀横扫造成无限叠加的流血与中毒。',
      tag: '叠层持续伤害',
    },
    {
      id: 'cannon',
      name: '火炮',
      rarity: 'epic',
      starter: false,
      color: '#ef4444',
      accent: '#fee2e2',
      hp: 126,
      speed: 204,
      radius: 24,
      baseDamage: 16,
      weaponType: 'cannon',
      abilityName: '爆裂炮弹',
      abilityDesc: '发射范围爆炸炮弹，命中或反弹引爆，附带后坐冲刺。',
      tag: '范围爆炸',
    },
    {
      id: 'phantom',
      name: '幻影',
      rarity: 'epic',
      starter: false,
      color: '#818cf8',
      accent: '#e0e7ff',
      hp: 108,
      speed: 258,
      radius: 21,
      baseDamage: 12,
      weaponType: 'phantom',
      abilityName: '相位闪烁',
      abilityDesc: '无敌闪烁穿越危险，留下残影并打出暴击。',
      tag: '闪烁/闪避',
    },
    {
      id: 'vampire',
      name: '吸血鬼',
      rarity: 'epic',
      starter: false,
      color: '#e11d48',
      accent: '#ffe4e6',
      hp: 118,
      speed: 220,
      radius: 23,
      baseDamage: 11,
      weaponType: 'vampire',
      abilityName: '猩红吸附',
      abilityDesc: '撞击或近身吸附咬住敌人，不推动对手，无敌吸血每跳4点共3跳；每完整吸血一次每跳伤害+1。',
      tag: '吸血续航',
    },

    // === LEGENDARY ===
    {
      id: 'conductor',
      name: '导体',
      rarity: 'legendary',
      starter: false,
      color: '#facc15',
      accent: '#fef9c3',
      hp: 122,
      speed: 236,
      radius: 23,
      baseDamage: 11,
      weaponType: 'conductor',
      abilityName: '连锁电压',
      abilityDesc: '连锁闪电电弧攻击敌人，静电脉冲不断增强。',
      tag: '连锁闪电',
    },
    {
      id: 'shackles',
      name: '枷锁',
      rarity: 'legendary',
      starter: false,
      color: '#f97316',
      accent: '#ffedd5',
      hp: 132,
      speed: 216,
      radius: 24,
      baseDamage: 12,
      weaponType: 'shackles',
      abilityName: '灵魂锁链',
      abilityDesc: '发射发光锁链，拴住、拉扯并短暂眩晕敌人。',
      tag: '拴缚/眩晕',
    },
    {
      id: 'zone',
      name: '领域',
      rarity: 'legendary',
      starter: false,
      color: '#eab308',
      accent: '#fef08a',
      hp: 136,
      speed: 208,
      radius: 24,
      baseDamage: 8,
      weaponType: 'zone',
      abilityName: '领域展开',
      abilityDesc: '释放不断扩大的金色能量环，脉冲伤害并减速圈内敌人。',
      tag: '光环控制',
    },

    {
      id: 'fishhook',
      name: '鱼钩',
      rarity: 'legendary',
      starter: false,
      color: '#3b82f6',
      accent: '#bfdbfe',
      hp: 120,
      speed: 210,
      radius: 23,
      baseDamage: 10,
      weaponType: 'fishhook',
      abilityName: '收线拖行',
      abilityDesc: '甩出永不放弃的反弹钩子；勾中后沿鱼线轨迹把敌人拖回，收线全程持续伤害。线越长，伤害越高。',
      tag: '拖拽控制',
    },

    {
      id: 'spider',
      name: '蜘蛛',
      rarity: 'legendary',
      starter: false,
      color: '#6d28d9',
      accent: '#e9d5ff',
      hp: 112,
      speed: 238,
      radius: 22,
      baseDamage: 8,
      weaponType: 'spider',
      abilityName: '织网',
      abilityDesc: '每次撞墙留一个锚点，每根蛛丝从锚点连到蜘蛛本体，敌人压丝逐根结算持续伤害。锚点越多，扇形网越密。',
      tag: '织网控制',
    },

    {
      id: 'thunderspear',
      name: '雷矛',
      rarity: 'legendary',
      starter: false,
      color: '#2563eb',
      accent: '#bfdbfe',
      hp: 108,
      speed: 246,
      radius: 22,
      baseDamage: 9,
      weaponType: 'thunderspear',
      abilityName: '闪电贯穿',
      abilityDesc: '每1.8秒在原地留一支雷矛；敌人站上本体与矛的连线时，闪电贯穿瞬移到矛处，路径上所有敌人受伤。每次贯穿伤害成长。',
      tag: '布阵贯穿',
    },

    {
      id: 'hen',
      name: '母鸡',
      rarity: 'legendary',
      starter: false,
      color: '#facc15',
      accent: '#fef9c3',
      hp: 118,
      speed: 222,
      radius: 23,
      baseDamage: 8,
      weaponType: 'hen',
      abilityName: '繁殖滚雪球',
      abilityDesc: '周期下蛋，蛋孵小鸡、小鸡长大继续下蛋，全家围啄滚雪球。本体死亡不判负，全家消灭才输。',
      tag: '繁殖滚雪球',
    },

    {
      id: 'carpenter',
      name: '木匠',
      rarity: 'legendary',
      starter: false,
      color: '#b45309',
      accent: '#fde68a',
      hp: 140,
      speed: 210,
      radius: 24,
      baseDamage: 10,
      weaponType: 'carpenter',
      abilityName: '钉板掩体',
      abilityDesc: '撞墙时向场内钉一块随机长度的实体木板改地形：挡球挡投射物，敌人撞板受伤且木板开裂破碎。躲在板后保血，但也可能把自己封角。',
      tag: '钉板掩体',
    },

    // === MYTHIC ===
    {
      id: 'laser',
      name: '激光',
      rarity: 'mythic',
      starter: false,
      color: '#ec4899',
      accent: '#fce7f3',
      hp: 126,
      speed: 224,
      radius: 23,
      baseDamage: 14,
      weaponType: 'laser',
      abilityName: '超能横扫',
      abilityDesc: '锁定并横扫高伤霓虹等离子光束，贯穿整个竞技场。',
      tag: '横扫光束',
    },
    {
      id: 'nova',
      name: '新星',
      rarity: 'mythic',
      starter: false,
      color: '#d946ef',
      accent: '#fae8ff',
      hp: 128,
      speed: 234,
      radius: 23,
      baseDamage: 12,
      weaponType: 'nova',
      abilityName: '超新星球',
      abilityDesc: '环绕等离子球接触爆炸，最多成长至6颗高成长球。',
      tag: '等离子爆发',
    },
  ];

  const ROSTER_MAP = Object.create(null);
  ROSTER.forEach(function (b) {
    ROSTER_MAP[b.id] = b;
  });

  const REDEEM_CODES = {
    JARVIS: { coins: 250, msg: '贾维斯补给已解锁！+250金币' },
    FUSION: { coins: 300, msg: '融合核心超载充能！+300金币' },
    ANDY: { coins: 500, msg: 'VIP创作者奖励已领取！+500金币' },
    SPIDER: { coins: 250, msg: '蜘蛛侠宝藏已领取！+250金币' },
  };

  function getBall(id) {
    return ROSTER_MAP[id] || ROSTER[0];
  }

  function getRarity(rarityId) {
    return RARITIES[rarityId] || RARITIES.common;
  }

  function getLevelMultiplier(level) {
    const lv = Math.max(1, Number(level) || 1);
    return 1 + (lv - 1) * 0.05;
  }

  /**
   * Builds a clean fighter spec from 1 ball (normal) or 2 balls (Fusion!).
   */
  function createFighterSpec(ballIds, levelMap, options) {
    const ids = Array.isArray(ballIds) ? ballIds.filter(Boolean) : [ballIds];
    const b1 = getBall(ids[0]);
    const b2 = ids[1] ? getBall(ids[1]) : null;
    const lv1 = (levelMap && levelMap[b1.id]) || 1;
    const lv2 = b2 ? ((levelMap && levelMap[b2.id]) || 1) : lv1;
    const mult1 = getLevelMultiplier(lv1);
    const mult2 = getLevelMultiplier(lv2);
    const bossScale = (options && options.bossScale) || 1;

    if (!b2) {
      return {
        isFusion: false,
        ids: [b1.id],
        balls: [b1],
        name: b1.name,
        rarity: b1.rarity,
        color: b1.color,
        color2: b1.accent,
        accent: b1.accent,
        hp: Math.round(b1.hp * mult1 * bossScale),
        speed: Math.round(b1.speed * (1 + (lv1 - 1) * 0.015)),
        radius: b1.radius,
        damageMult: mult1 * bossScale,
        level: lv1,
        weapons: [b1.weaponType],
      };
    }

    const avgMult = (mult1 + mult2) * 0.5;
    const r1 = getRarity(b1.rarity);
    const r2 = getRarity(b2.rarity);
    const topRarity = r1.order >= r2.order ? b1.rarity : b2.rarity;

    return {
      isFusion: true,
      ids: [b1.id, b2.id],
      balls: [b1, b2],
      name: b1.name + ' + ' + b2.name,
      rarity: topRarity,
      color: b1.color,
      color2: b2.color,
      accent: '#ffffff',
      hp: Math.round((b1.hp + b2.hp) * 0.72 * avgMult * bossScale),
      speed: Math.round(((b1.speed + b2.speed) * 0.52) * (1 + ((lv1 + lv2) * 0.5 - 1) * 0.015)),
      radius: Math.min(28, Math.round((b1.radius + b2.radius) * 0.5 + 3)),
      damageMult: avgMult * bossScale,
      level: Math.round((lv1 + lv2) * 0.5),
      weapons: [b1.weaponType, b2.weaponType],
    };
  }

  /**
   * Crisp inline SVG weapon emblem for cards (no external image files needed).
   */
  function getBallSvg(ballId, size) {
    const b = getBall(ballId);
    const s = size || 46;
    const c = b.color;
    const a = b.accent;
    let glyph = '';

    switch (b.weaponType) {
      case 'sword':
        glyph = '<path d="M27 11l6 6-14 14-6-6z" fill="' + a + '"/><path d="M12 28l4 4m-5 1l3-3" stroke="' + c + '" stroke-width="2.8" stroke-linecap="round"/><path d="M29 9l6 6-2 2-6-6z" fill="' + c + '"/>';
        break;
      case 'spear':
        glyph = '<line x1="10" y1="34" x2="31" y2="13" stroke="' + a + '" stroke-width="2.8" stroke-linecap="round"/><polygon points="35,9 26,12 32,18" fill="' + c + '"/>';
        break;
      case 'dagger':
        glyph = '<path d="M12 31l13-13 3 3-13 13z" fill="' + a + '"/><path d="M20 33l13-13 2 2-13 13z" fill="' + c + '"/>';
        break;
      case 'shield':
        glyph = '<path d="M22 9l11 4v9c0 7-4.8 11.8-11 14-6.2-2.2-11-7-11-14v-9z" fill="' + c + '" fill-opacity="0.35" stroke="' + a + '" stroke-width="2.4"/><path d="M22 13v18" stroke="' + a + '" stroke-width="2" stroke-opacity="0.7"/>';
        break;
      case 'bow':
        glyph = '<path d="M15 11c9 4 9 18 0 22" fill="none" stroke="' + a + '" stroke-width="2.8" stroke-linecap="round"/><line x1="15" y1="11" x2="15" y2="33" stroke="' + c + '" stroke-width="1.6"/><line x1="13" y1="22" x2="34" y2="22" stroke="' + a + '" stroke-width="2.4"/><polygon points="36,22 30,18 30,26" fill="' + c + '"/>';
        break;
      case 'hammer':
        glyph = '<line x1="12" y1="33" x2="25" y2="20" stroke="' + a + '" stroke-width="3.2" stroke-linecap="round"/><rect x="19" y="10" width="15" height="9" rx="2.5" transform="rotate(45 26 14)" fill="' + c + '" stroke="' + a + '" stroke-width="1.6"/>';
        break;
      case 'frost':
        glyph = '<g stroke="' + a + '" stroke-width="2.4" stroke-linecap="round"><line x1="22" y1="9" x2="22" y2="35"/><line x1="10" y1="22" x2="34" y2="22"/><line x1="13.5" y1="13.5" x2="30.5" y2="30.5"/><line x1="30.5" y1="13.5" x2="13.5" y2="30.5"/></g><circle cx="22" cy="22" r="4" fill="' + c + '"/>';
        break;
      case 'boomerang':
        glyph = '<path d="M12 15c7-5 19-3 22 6 1.5 4.5-0.5 10-4 13l-4-3c2-2 3-5.5 2-8.5-2-5.5-9-6.5-13-3z" fill="' + c + '" stroke="' + a + '" stroke-width="1.8"/>';
        break;
      case 'scythe':
        glyph = '<line x1="14" y1="34" x2="27" y2="12" stroke="' + a + '" stroke-width="2.8" stroke-linecap="round"/><path d="M26 11c-9-2-15 3-17 10 5-3 11-3 17-1z" fill="' + c + '" stroke="' + a + '" stroke-width="1.6"/>';
        break;
      case 'cannon':
        glyph = '<rect x="11" y="16" width="19" height="10" rx="4" transform="rotate(-20 20 21)" fill="' + c + '" stroke="' + a + '" stroke-width="2"/><circle cx="33" cy="14" r="3.5" fill="#fbbf24"/>';
        break;
      case 'phantom':
        glyph = '<path d="M22 10c-6.5 0-10 4.5-10 11v12l3.5-2.8 3.2 2.8 3.3-2.8 3.3 2.8 3.2-2.8 3.5 2.8V21c0-6.5-3.5-11-10-11z" fill="' + c + '" fill-opacity="0.45" stroke="' + a + '" stroke-width="2"/><circle cx="18.5" cy="20" r="2" fill="' + a + '"/><circle cx="25.5" cy="20" r="2" fill="' + a + '"/>';
        break;
      case 'vampire':
        glyph = '<path d="M13 10l4.5 15L22 14l4.5 11L31 10l-3.5 4h-11z" fill="' + a + '" stroke="' + c + '" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 30c2.5 3 5.5 4.5 8 4.5S27.5 33 30 30" fill="none" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round"/>';
        break;
      case 'conductor':
        glyph = '<polygon points="24,8 13,23 21,23 19,36 31,20 23,20" fill="' + c + '" stroke="' + a + '" stroke-width="1.8" stroke-linejoin="round"/>';
        break;
      case 'shackles':
        glyph = '<rect x="10" y="16" width="11" height="7" rx="3.5" transform="rotate(-35 15 19)" fill="none" stroke="' + a + '" stroke-width="2.6"/><rect x="23" y="21" width="11" height="7" rx="3.5" transform="rotate(-35 28 24)" fill="none" stroke="' + c + '" stroke-width="2.6"/><line x1="18" y1="22" x2="26" y2="22" stroke="' + a + '" stroke-width="2.6"/>';
        break;
      case 'zone':
        glyph = '<circle cx="22" cy="22" r="12.5" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-dasharray="5 3"/><circle cx="22" cy="22" r="7.5" fill="' + c + '" fill-opacity="0.28" stroke="' + a + '" stroke-width="2"/><circle cx="22" cy="22" r="2.5" fill="' + a + '"/>';
        break;
      case 'fishhook':
        glyph = '<path d="M30 8v14a8 8 0 1 1-8-8" fill="none" stroke="' + a + '" stroke-width="3" stroke-linecap="round"/><polygon points="22,8 17,15 27,15" fill="' + c + '"/><line x1="30" y1="8" x2="36" y2="8" stroke="' + c + '" stroke-width="2.2" stroke-linecap="round"/>';
        break;
      case 'spider':
        glyph = '<g stroke="' + c + '" stroke-width="2.4" stroke-linecap="round"><path d="M16 16L8 10M15 22H6M16 28l-8 6M28 16l8-6M29 22h9M28 28l8 6"/></g><circle cx="22" cy="22" r="8.5" fill="' + c + '"/><circle cx="19" cy="20" r="2" fill="' + a + '"/><circle cx="25" cy="20" r="2" fill="' + a + '"/>';
        break;
      case 'thunderspear':
        glyph = '<line x1="9" y1="35" x2="28" y2="16" stroke="' + a + '" stroke-width="2.8" stroke-linecap="round"/><polygon points="37,7 26,12 32,18" fill="' + c + '"/><line x1="24" y1="14" x2="30" y2="20" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/><polygon points="15,20 11,27 15,27 13,33 20,24 16,24" fill="#facc15"/>';
        break;
      case 'hen':
        glyph = '<circle cx="20" cy="24" r="11" fill="' + c + '"/><circle cx="15" cy="13" r="3.2" fill="#ef4444"/><circle cx="20" cy="11" r="3.6" fill="#ef4444"/><circle cx="25" cy="13" r="3.2" fill="#ef4444"/><polygon points="29,22 37,25 29,28" fill="#f97316"/><circle cx="24" cy="21" r="2" fill="#1f2937"/><ellipse cx="12" cy="33" rx="5" ry="6" fill="#ffffff" stroke="' + a + '" stroke-width="1.6"/>';
        break;
      case 'carpenter':
        glyph = '<rect x="7" y="27" width="30" height="8" rx="1.5" fill="' + c + '" stroke="' + a + '" stroke-width="1.8"/><line x1="10" y1="31" x2="34" y2="31" stroke="' + a + '" stroke-width="1.4" stroke-opacity="0.7"/><circle cx="11" cy="30" r="1.4" fill="' + a + '"/><circle cx="33" cy="32" r="1.4" fill="' + a + '"/><line x1="16" y1="26" x2="27" y2="13" stroke="' + a + '" stroke-width="3" stroke-linecap="round"/><rect x="22" y="7" width="13" height="8" rx="2" transform="rotate(45 28 11)" fill="' + c + '" stroke="' + a + '" stroke-width="1.6"/>';
        break;
      case 'laser':
        glyph = '<line x1="9" y1="33" x2="35" y2="11" stroke="' + c + '" stroke-width="6" stroke-linecap="round" stroke-opacity="0.45"/><line x1="9" y1="33" x2="35" y2="11" stroke="' + a + '" stroke-width="2.6" stroke-linecap="round"/><circle cx="33" cy="13" r="4" fill="' + c + '"/>';
        break;
      case 'nova':
        glyph = '<circle cx="22" cy="22" r="5" fill="' + a + '"/><circle cx="22" cy="10" r="3.4" fill="' + c + '"/><circle cx="33" cy="28" r="3.4" fill="#38bdf8"/><circle cx="11" cy="28" r="3.4" fill="' + c + '"/><circle cx="22" cy="22" r="12" fill="none" stroke="' + a + '" stroke-width="1.2" stroke-opacity="0.5"/>';
        break;
      default:
        glyph = '<circle cx="22" cy="22" r="9" fill="' + c + '"/>';
    }

    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 44 44" aria-hidden="true">' +
      '<circle cx="22" cy="22" r="20" fill="' + c + '" fill-opacity="0.16" stroke="' + c + '" stroke-width="1.8" stroke-opacity="0.7"/>' +
      glyph +
      '</svg>'
    );
  }

  /**
   * Roll one random ball with optional minimum rarity tier for pity.
   */
  function rollRandomBall(minRarityOrder) {
    const minOrder = minRarityOrder || 1;
    const poolRarities = Object.values(RARITIES).filter(function (r) {
      return r.order >= minOrder;
    });
    const totalWeight = poolRarities.reduce(function (sum, r) {
      return sum + r.weight;
    }, 0);
    let pick = Math.random() * totalWeight;
    let chosenRarity = poolRarities[0].id;
    for (let i = 0; i < poolRarities.length; i++) {
      pick -= poolRarities[i].weight;
      if (pick <= 0) {
        chosenRarity = poolRarities[i].id;
        break;
      }
    }
    const candidates = ROSTER.filter(function (b) {
      return b.rarity === chosenRarity;
    });
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  /**
   * Pick N distinct random balls from the whole roster for Draft modes.
   */
  function pickDistinctBalls(count, excludeIds) {
    const exclude = new Set(excludeIds || []);
    const pool = ROSTER.filter(function (b) {
      return !exclude.has(b.id);
    });
    const copy = pool.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy.slice(0, count);
  }

  global.BVBData = {
    RARITIES: RARITIES,
    ROSTER: ROSTER,
    ROSTER_MAP: ROSTER_MAP,
    REDEEM_CODES: REDEEM_CODES,
    getBall: getBall,
    getRarity: getRarity,
    getLevelMultiplier: getLevelMultiplier,
    createFighterSpec: createFighterSpec,
    getBallSvg: getBallSvg,
    rollRandomBall: rollRandomBall,
    pickDistinctBalls: pickDistinctBalls,
  };
})(window);
