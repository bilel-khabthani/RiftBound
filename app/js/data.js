(function () {
  'use strict';

  var ROLE_IDS = ['Vanguard', 'Duelist', 'Blaster', 'Support', 'Disruptor'];

  var ROLE_INFO = {
    Vanguard: {
      name: 'Vanguard',
      short: 'VAN',
      color: '#38bdf8',
      blurb: 'Holds the line. High DEF, low OFF.',
      icon: 'M12 3 L20 6 V12 C20 17 16.5 20 12 22 C7.5 20 4 17 4 12 V6 Z'
    },
    Duelist: {
      name: 'Duelist',
      short: 'DUE',
      color: '#ff5a3c',
      blurb: 'Wins the one-on-one. High OFF, average DEF.',
      icon: 'M4 20 L16 8 M13 3 L21 11 M18 2 L22 6 M2 16 L6 20'
    },
    Blaster: {
      name: 'Blaster',
      short: 'BLA',
      color: '#ffd24a',
      blurb: 'Ranged pressure. Big OFF, fragile DEF.',
      icon: 'M13 2 L5 13 H11 L10 22 L19 10 H13 Z'
    },
    Support: {
      name: 'Support',
      short: 'SUP',
      color: '#2ee06a',
      blurb: 'Keeps the squad standing. High UTL and team buffs.',
      icon: 'M12 21 C6 17 3 13 3 9 C3 6 5 4 8 4 C10 4 11.5 5 12 6.5 C12.5 5 14 4 16 4 C19 4 21 6 21 9 C21 13 18 17 12 21 Z'
    },
    Disruptor: {
      name: 'Disruptor',
      short: 'DIS',
      color: '#a78bfa',
      blurb: 'Breaks formations. High SPD and UTL.',
      icon: 'M2 12 C5 6 8.5 4 12 4 C15.5 4 19 6 22 12 C19 18 15.5 20 12 20 C8.5 20 5 18 2 12 Z M12 9 A3 3 0 1 0 12 15 A3 3 0 1 0 12 9 Z'
    }
  };

  var ARCHETYPES = {
    Vanguard: 'Bulwark',
    Duelist: 'Skirmisher',
    Blaster: 'Artillery',
    Support: 'Enabler',
    Disruptor: 'Saboteur'
  };

  var RARITIES = [
    { id: 'common', label: 'Common', weight: 46, color: '#9aa3b2' },
    { id: 'rare', label: 'Rare', weight: 33, color: '#38bdf8' },
    { id: 'epic', label: 'Epic', weight: 16, color: '#a78bfa' },
    { id: 'legendary', label: 'Legendary', weight: 5, color: '#ffd24a' }
  ];

  var RARITY_BY_ID = {};
  RARITIES.forEach(function (r) {
    RARITY_BY_ID[r.id] = r;
  });

  var TIERS = [
    {
      id: 'skirmish',
      label: 'Skirmish',
      tag: 'Weak',
      mult: 0.98,
      weight: 45,
      color: '#2ee06a',
      blurb: 'A ragged warband. A good place to learn the rift.'
    },
    {
      id: 'elite',
      label: 'Elite',
      tag: 'Medium',
      mult: 1.03,
      weight: 38,
      color: '#38bdf8',
      blurb: 'A trained kill squad. Fair odds, sharp edges.'
    },
    {
      id: 'warlord',
      label: 'Warlord',
      tag: 'Strong',
      mult: 1.08,
      weight: 17,
      color: '#ff5470',
      blurb: 'Five killers at full power. A perfect run is a legend.'
    }
  ];

  var TIER_BY_ID = {};
  TIERS.forEach(function (t) {
    TIER_BY_ID[t.id] = t;
  });

  var FLEX = {
    Vanguard: ['Duelist'],
    Duelist: ['Vanguard'],
    Blaster: ['Disruptor'],
    Support: ['Disruptor'],
    Disruptor: ['Blaster']
  };

  var OVR_WEIGHTS = { off: 0.45, def: 0.35, spd: 0.08, utl: 0.12 };

  function calcOvr(stats) {
    var value =
      (Number(stats.off) || 0) * OVR_WEIGHTS.off +
      (Number(stats.def) || 0) * OVR_WEIGHTS.def +
      (Number(stats.spd) || 0) * OVR_WEIGHTS.spd +
      (Number(stats.utl) || 0) * OVR_WEIGHTS.utl;
    return Math.max(1, Math.min(99, Math.round(value)));
  }

  function slug(str) {
    return String(str)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function monogram(name) {
    var words = String(name)
      .replace(/[^A-Za-z0-9 ]+/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
    if (!words.length) return '??';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function W(name, title, role, rarity, off, def, spd, utl, passive, bonus, meta) {
    meta = meta || {};
    return {
      name: name,
      title: title,
      role: role,
      rarity: rarity,
      off: off,
      def: def,
      spd: spd,
      utl: utl,
      passive: passive || '',
      bonus: bonus || {},
      origin: meta.origin || '',
      hook: meta.hook || title,
      signature: meta.signature || '',
      featured: !!meta.featured,
      archetype: meta.archetype || ARCHETYPES[role] || role,
      bio: meta.bio || '',
      image: meta.image || '',
      imageAlt: meta.imageAlt || '',
      imageCredit: meta.imageCredit || '',
      imageSource: meta.imageSource || '',
      imageLicense: meta.imageLicense || '',
      focal: meta.focal || '50% 28%'
    };
  }

  function V(name, title, role, rarity, off, def, spd, utl, meta) {
    meta = meta || {};
    return {
      name: name,
      title: title,
      role: role,
      rarity: rarity,
      off: off,
      def: def,
      spd: spd,
      utl: utl,
      passive: '',
      bonus: {},
      origin: meta.origin || '',
      hook: meta.hook || title,
      signature: meta.signature || title,
      featured: false,
      archetype: ARCHETYPES[role] || role,
      bio: meta.bio || '',
      image: meta.image || '',
      imageAlt: meta.imageAlt || '',
      imageCredit: meta.imageCredit || '',
      imageSource: meta.imageSource || '',
      imageLicense: meta.imageLicense || '',
      focal: meta.focal || '50% 28%'
    };
  }

  function makeRealm(def) {
    function finish(c, isVillain) {
      return {
        id: def.id + '-' + slug(c.name),
        realmId: def.id,
        realmName: def.name,
        name: c.name,
        title: c.title,
        role: c.role,
        rarity: c.rarity,
        off: c.off,
        def: c.def,
        spd: c.spd,
        utl: c.utl,
        passive: c.passive,
        bonus: c.bonus || {},
        origin: c.origin || '',
        hook: c.hook || c.title,
        signature: c.signature || '',
        archetype: c.archetype || ARCHETYPES[c.role] || c.role,
        featured: !!c.featured,
        bio: c.bio || '',
        image: c.image || '',
        imageAlt: c.imageAlt || '',
        imageCredit: c.imageCredit || '',
        imageSource: c.imageSource || '',
        imageLicense: c.imageLicense || '',
        focal: c.focal || '50% 28%',
        ovr: calcOvr(c),
        monogram: monogram(c.name),
        isVillain: !!isVillain
      };
    }

    def.warriors = def.warriors.map(function (c) {
      return finish(c, false);
    });
    def.villains = def.villains.map(function (c) {
      return finish(c, true);
    });
    return def;
  }

  var REALMS = [
    makeRealm({
      id: 'neon-verge',
      name: 'Neon Verge',
      enemyScale: 0.99,
      tagline: 'Gaslight, chrome, and a city that never sleeps.',
      blurb:
        'A rain-slick metropolis where impossible inventions, masked rogues and broken experiments fight over the last clean signal. The rift dragged the machine age here. Power is loud. Subtlety is optional.',
      accent: '#ff5a3c',
      accent2: '#38bdf8',
      glyph: 'M12 2 L21 7 V17 L12 22 L3 17 V7 Z M13 6 L8 13 H12 L11 18 L16 11 H12 Z',
      warriors: [
        W('Mr. Hyde', 'The Divided Self', 'Duelist', 'legendary', 92, 78, 88, 64, '+8 SPD in duels.', { spd: 8 }, { origin: 'Stevenson, 1886', hook: 'The good doctor is no longer driving.', signature: 'Hyde Rush', featured: true }),
        W('Leonardo da Vinci', 'The Universal Hand', 'Vanguard', 'epic', 70, 91, 52, 70, '+8 DEF.', { def: 8 }, { origin: 'History, 1452-1519', hook: 'Every battle is a design problem.', signature: 'War Machine', featured: true }),
        W('Annie Oakley', 'Little Sure Shot', 'Blaster', 'rare', 82, 62, 76, 60, '+6 OFF.', { off: 6 }, { origin: 'History, 1860-1926', hook: 'One bullet, one impossible trick.', signature: 'Dead Eye' }),
        W('John Henry', 'The Steel Driver', 'Vanguard', 'rare', 66, 82, 58, 66, '+5 DEF.', { def: 5 }, { origin: 'American folktale', hook: 'The mountain blinked first.', signature: 'Hammer Fall' }),
        W('The Invisible Man', 'The Unseen Terror', 'Disruptor', 'epic', 74, 70, 90, 72, '+7 SPD.', { spd: 7 }, { origin: 'Wells, 1897', hook: 'You cannot fight what you cannot see.', signature: 'Vanishing Act' }),
        W('The Artful Dodger', 'Prince of Pickpockets', 'Duelist', 'common', 68, 58, 52, 44, '+4 OFF.', { off: 4 }, { origin: 'Dickens, 1838', hook: 'Every pocket is an open door.', signature: 'Cutpurse' }),
        W('Dr. Moreau', 'The Vivisector', 'Support', 'rare', 60, 68, 70, 86, '+6 UTL.', { utl: 6 }, { origin: 'Wells, 1896', hook: 'He has improved the human form.', signature: 'Beast Craft' }),
        W('The Scarlet Pimpernel', 'The Fox in the Masquerade', 'Duelist', 'rare', 78, 60, 82, 52, '+5 OFF.', { off: 5 }, { origin: 'Orczy, 1905', hook: 'He rescues the doomed before dawn.', signature: 'Pimpernel Dash' }),
        W('The Artilleryman', 'The Last Battery', 'Blaster', 'common', 70, 50, 64, 48, '+4 OFF.', { off: 4 }, { origin: 'Wells, 1898', hook: 'He fires until the earth answers.', signature: 'Barrage' }),
        W('Paul Bunyan', 'The Big Blue Ox Driver', 'Vanguard', 'common', 58, 78, 40, 56, '+5 DEF.', { def: 5 }, { origin: 'American folktale', hook: 'The forest falls in one swing.', signature: 'Timber Wall' }),
        W('Nikola Tesla', 'The Lightning Weaver', 'Blaster', 'epic', 86, 64, 84, 68, '+8 OFF.', { off: 8 }, { origin: 'History, 1856-1943', hook: 'The air is full of weapons.', signature: 'Coil Storm', featured: true }),
        W('Dr. John Watson', 'The Steady Hand', 'Support', 'common', 54, 62, 66, 78, '+4 team UTL.', { teamUtil: 4 }, { origin: 'Doyle, 1887', hook: 'Someone has to keep the detective alive.', signature: 'Field Notes' }),
        W('Spring-Heeled Jack', 'The Leaping Terror', 'Disruptor', 'rare', 70, 64, 84, 70, '+5 SPD.', { spd: 5 }, { origin: 'Victorian folklore', hook: 'He clears the rooftops in one bound.', signature: 'Devil Jump' }),
        W('The Golem of Prague', 'The Clay Defender', 'Vanguard', 'legendary', 84, 94, 60, 76, '+10 DEF.', { def: 10 }, { origin: 'Jewish folklore', hook: 'A word keeps the giant standing.', signature: 'Emeth Ward' }),
        W('Ada Lovelace', 'The First Algorithm', 'Support', 'epic', 62, 74, 72, 90, '+8 UTL.', { utl: 8 }, { origin: 'History, 1815-1852', hook: 'She writes the battle before it begins.', signature: 'Analytical Command', featured: true })
      ],
      villains: [
        V('Professor Moriarty', 'The Napoleon of Crime', 'Disruptor', 'epic', 78, 72, 86, 80, { origin: 'Doyle, 1893', hook: 'Every move is already on his board.' }),
        V('The Martian Fighting-Machine', 'The Iron Terror', 'Vanguard', 'legendary', 86, 92, 58, 70, { origin: 'Wells, 1898', hook: 'The heat-ray does not miss.' }),
        V('The Red Death', 'The Masked Plague', 'Blaster', 'rare', 80, 58, 74, 52, { origin: 'Poe, 1842', hook: 'The ball ends at midnight.' }),
        V('Bill Sikes', 'The Brutal Hand', 'Duelist', 'rare', 82, 60, 64, 48, { origin: 'Dickens, 1838', hook: 'He solves every problem with violence.' }),
        V('The Leopard Man', 'The Beast in the Fog', 'Duelist', 'epic', 88, 66, 90, 60, { origin: 'Victorian penny dreadful', hook: 'A knife in a gentleman\'s coat.' }),
        V('The Red Weed', 'The Crawling Blight', 'Blaster', 'common', 72, 54, 60, 50, { origin: 'Wells, 1898', hook: 'It grows over the city.' }),
        V('The Pied Piper', 'The Debt Collector', 'Support', 'rare', 60, 66, 68, 84, { origin: 'German legend, 1284', hook: 'He takes what he is owed.' }),
        V('The Rat King', 'The Sewer Crown', 'Vanguard', 'common', 64, 80, 42, 50, { origin: 'European folklore', hook: 'A thousand teeth in one body.' })
      ]
    }),

    makeRealm({
      id: 'ashen-blade',
      name: 'Ashen Blade',
      enemyScale: 1,
      tagline: 'Oaths are steel. Power is a promise.',
      blurb:
        'A realm of rival schools, cursed swords and storm-bound oaths. Samurai, yokai and mythic blades decide the fate of provinces. Every fighter carries a vow. Most of them break.',
      accent: '#ff2d78',
      accent2: '#ffd24a',
      glyph: 'M5 19 C9 9 15 5 21 4 C17 10 13 15 7 18 Z M3 21 L6 18 M14 4 L20 10',
      warriors: [
        W('Miyamoto Musashi', 'The Two-Sword Saint', 'Duelist', 'legendary', 94, 74, 88, 62, '+9 OFF.', { off: 9 }, { origin: 'History, 1584-1645', hook: 'Two blades, no wasted motion.', signature: 'Niten Ichi', featured: true }),
        W('Tomoe Gozen', 'The Onna-Bugeisha', 'Disruptor', 'epic', 78, 70, 92, 74, '+8 SPD.', { spd: 8 }, { origin: 'Heike Monogatari', hook: 'She breaks the line before it forms.', signature: 'Tomoe Charge', featured: true }),
        W('Nasu no Yoichi', 'The Fan Archer', 'Blaster', 'rare', 84, 60, 80, 56, '+6 OFF.', { off: 6 }, { origin: 'Heike Monogatari', hook: 'One arrow for one impossible target.', signature: 'Fan Shot' }),
        W('Kaguya-hime', 'The Moon Princess', 'Support', 'rare', 58, 72, 68, 88, '+6 UTL.', { utl: 6 }, { origin: 'Taketori Monogatari', hook: 'Her mercy is a moonbeam.', signature: 'Moonlight Gift' }),
        W('Benkei', 'The Warrior Monk', 'Vanguard', 'epic', 72, 90, 48, 64, '+8 DEF.', { def: 8 }, { origin: 'Japanese legend', hook: 'He holds the bridge alone.', signature: 'Bridge Stand' }),
        W('Issun-boshi', 'The Inch-High Samurai', 'Duelist', 'common', 70, 54, 80, 46, '+4 SPD.', { spd: 4 }, { origin: 'Japanese folktale', hook: 'Small blade, impossible reach.', signature: 'Needle Thrust' }),
        W('Tawara Toda', 'The Centipede Slayer', 'Vanguard', 'rare', 68, 82, 64, 58, '+5 DEF.', { def: 5 }, { origin: 'Japanese legend', hook: 'He shoots what others will not name.', signature: 'Centipede Arrow' }),
        W('Hattori Hanzo', 'The Shadow Captain', 'Disruptor', 'common', 64, 58, 76, 60, '+4 SPD.', { spd: 4 }, { origin: 'History, 1542-1596', hook: 'The mission ends before you see him.', signature: 'Shadow Step' }),
        W('Susanoo', 'The Storm Exile', 'Blaster', 'epic', 88, 62, 82, 66, '+8 OFF.', { off: 8 }, { origin: 'Kojiki', hook: 'The sea answers to his temper.', signature: 'Storm Blade', featured: true }),
        W('Yagyu Jubei', 'The One-Eyed Blade', 'Duelist', 'rare', 80, 64, 82, 56, '+5 OFF.', { off: 5 }, { origin: 'Japanese legend', hook: 'He sees the cut before it lands.', signature: 'Life-Giving Sword' }),
        W('Momotaro', 'The Peach Boy', 'Vanguard', 'common', 60, 80, 38, 54, '+5 DEF.', { def: 5 }, { origin: 'Japanese folktale', hook: 'His allies are loyal and hungry.', signature: 'Peach Banner' }),
        W('Otohime', 'The Tide Princess', 'Support', 'common', 56, 60, 72, 76, '+4 team OFF.', { teamOff: 4 }, { origin: 'Japanese folklore', hook: 'The tide fights on her side.', signature: 'Tide Blessing' }),
        W('Enma', 'The Judge of the Dead', 'Disruptor', 'legendary', 86, 76, 88, 86, '+9 UTL.', { utl: 9 }, { origin: 'Buddhist folklore', hook: 'The ledger decides who leaves.', signature: 'Verdict' }),
        W('Oda Nobunaga', 'The Demon King', 'Duelist', 'epic', 86, 68, 86, 64, '+7 OFF.', { off: 7 }, { origin: 'History, 1534-1582', hook: 'The realm is his to burn.', signature: 'Demon King\'s Edge', featured: true }),
        W('Murasaki Shikibu', 'The Tale Weaver', 'Support', 'rare', 62, 68, 74, 84, '+6 UTL.', { utl: 6 }, { origin: 'History, c. 973-1014', hook: 'The story reshapes the battlefield.', signature: 'Genji Chapter' })
      ],
      villains: [
        V('Yamauba', 'The Mountain Crone', 'Support', 'epic', 66, 72, 70, 88, { origin: 'Japanese folklore', hook: 'The mountain feeds on travellers.' }),
        V('Shuten-doji', 'The Oni Warlord', 'Vanguard', 'rare', 72, 84, 50, 58, { origin: 'Japanese legend', hook: 'The sake never runs dry.' }),
        V('Yamata no Orochi', 'The Eight-Headed Storm', 'Blaster', 'legendary', 90, 64, 84, 60, { origin: 'Kojiki', hook: 'Eight heads, one hunger.' }),
        V('Kitsune', 'The Nine-Tailed Liar', 'Disruptor', 'epic', 80, 68, 90, 76, { origin: 'Japanese folklore', hook: 'The illusion arrives before the blade.' }),
        V('Sasaki Kojiro', 'The Turning Swallow', 'Duelist', 'rare', 84, 62, 78, 52, { origin: 'Japanese legend', hook: 'The long blade finds the gap.' }),
        V('Namazu', 'The Earthquake Fish', 'Vanguard', 'common', 64, 78, 44, 48, { origin: 'Japanese folklore', hook: 'The ground moves when it turns.' }),
        V('Nue', 'The Chimera of Smoke', 'Duelist', 'common', 76, 54, 74, 46, { origin: 'Heike Monogatari', hook: 'The shape changes with the smoke.' }),
        V('Yuki-onna', 'The Snow Spirit', 'Support', 'rare', 58, 64, 72, 82, { origin: 'Japanese folklore', hook: 'The cold arrives before the warning.' })
      ]
    }),

    makeRealm({
      id: 'godfall',
      name: 'Godfall',
      enemyScale: 1,
      tagline: 'When gods bleed, mortals draft the aftermath.',
      blurb:
        'The old pantheons have fallen out of heaven and into a war of succession. Thunder, death and trickery are all legal weapons. Myth is public domain; mercy is not.',
      accent: '#ffd24a',
      accent2: '#7c3aed',
      glyph: 'M13 2 L4 14 H11 L10 22 L20 9 H13 Z',
      warriors: [
        W('Athena', 'The Grey-Eyed Strategist', 'Support', 'legendary', 78, 82, 76, 94, '+10 UTL.', { utl: 10 }, { origin: 'Greek myth', hook: 'Victory begins before the first blow.', signature: 'Aegis Wisdom', featured: true }),
        W('Thor', 'The Thunder Oath', 'Duelist', 'legendary', 96, 80, 76, 64, '+10 OFF.', { off: 10 }, { origin: 'Norse myth', hook: 'The hammer answers every insult.', signature: 'Mjolnir Echo', featured: true }),
        W('Anubis', 'Keeper of Scales', 'Disruptor', 'epic', 80, 74, 88, 84, '+8 UTL.', { utl: 8 }, { origin: 'Egyptian myth', hook: 'The heart is weighed before the fight.', signature: 'Weigh the Heart' }),
        W('Odin', 'The Allfather', 'Vanguard', 'epic', 78, 92, 56, 78, '+8 DEF.', { def: 8 }, { origin: 'Norse myth', hook: 'He traded an eye for every answer.', signature: 'Allfather Ward', featured: true }),
        W('Artemis', 'The Moonlit Hunt', 'Blaster', 'rare', 86, 62, 82, 60, '+6 OFF.', { off: 6 }, { origin: 'Greek myth', hook: 'The hunt ends where she aims.', signature: 'Silver Volley' }),
        W('Ares', 'The Blood Standard', 'Duelist', 'rare', 88, 62, 70, 50, '+6 OFF.', { off: 6 }, { origin: 'Greek myth', hook: 'The war is the point.', signature: 'War Cry' }),
        W('Bastet', 'The Cat of Ra', 'Disruptor', 'rare', 74, 66, 90, 72, '+6 SPD.', { spd: 6 }, { origin: 'Egyptian myth', hook: 'Nine lives, one perfect strike.', signature: 'Nine Lives' }),
        W('Hermes', 'The Winged Messenger', 'Support', 'common', 60, 56, 92, 80, '+4 team SPD.', { teamSpd: 4 }, { origin: 'Greek myth', hook: 'The squad moves at his pace.', signature: 'Quickstep' }),
        W('Hephaestus', 'The Forgefather', 'Vanguard', 'common', 66, 82, 40, 64, '+5 DEF.', { def: 5 }, { origin: 'Greek myth', hook: 'Every weakness is a seam.', signature: 'Forge Plate' }),
        W('Zeus', 'The Sky Tyrant', 'Blaster', 'epic', 88, 66, 80, 70, '+8 OFF.', { off: 8 }, { origin: 'Greek myth', hook: 'The storm is a verdict.', signature: 'Thunderbolt', featured: true }),
        W('Freya', 'The Falcon Cloak', 'Duelist', 'epic', 84, 70, 82, 68, '+7 OFF.', { off: 7 }, { origin: 'Norse myth', hook: 'She chooses the slain.', signature: 'Falcon Dive' }),
        W('Sobek', 'The River Maw', 'Vanguard', 'common', 62, 80, 46, 52, '+5 DEF.', { def: 5 }, { origin: 'Egyptian myth', hook: 'The current drags the line.', signature: 'Crocodile Hide' }),
        W('Aset', 'The Thousand Names', 'Support', 'rare', 62, 70, 70, 88, '+6 UTL.', { utl: 6 }, { origin: 'Egyptian myth', hook: 'Every name is a weapon.', signature: 'Name of Power' }),
        W('Sun Wukong', 'The Monkey King', 'Disruptor', 'legendary', 84, 70, 86, 92, '+9 UTL.', { utl: 9 }, { origin: 'Journey to the West', hook: 'The rules arrive after he has broken them.', signature: 'Cloud Somersault', featured: true }),
        W('Nika', 'The Victor Wing', 'Duelist', 'common', 72, 58, 78, 52, '+4 SPD.', { spd: 4 }, { origin: 'Greek myth', hook: 'She arrives at the winning moment.', signature: 'Victory Rush' })
      ],
      villains: [
        V('Typhon', 'The Storm Below', 'Blaster', 'legendary', 92, 68, 78, 62, { origin: 'Greek myth', hook: 'The sky is his wounded body.' }),
        V('Fenrir', 'The Bound Wolf', 'Duelist', 'epic', 90, 64, 88, 54, { origin: 'Norse myth', hook: 'The chain is the only thing holding him.' }),
        V('Hel', 'The Half-Queen', 'Support', 'epic', 68, 76, 66, 90, { origin: 'Norse myth', hook: 'Half the world is already hers.' }),
        V('Surtr', 'The Black Flame', 'Vanguard', 'legendary', 88, 94, 52, 66, { origin: 'Norse myth', hook: 'The flame ends the world politely.' }),
        V('Medusa', 'The Stone Gaze', 'Disruptor', 'rare', 78, 66, 78, 82, { origin: 'Greek myth', hook: 'Look away, or become the monument.' }),
        V('Set', 'The Red Storm', 'Blaster', 'rare', 82, 60, 76, 54, { origin: 'Egyptian myth', hook: 'The desert answers his temper.' }),
        V('Minotaur', 'The Labyrinth', 'Vanguard', 'common', 70, 82, 44, 48, { origin: 'Greek myth', hook: 'The maze is the weapon.' }),
        V('Lamia', 'The Hollow Hunger', 'Support', 'common', 58, 62, 70, 78, { origin: 'Greek myth', hook: 'The plea is the trap.' })
      ]
    }),

    makeRealm({
      id: 'umbral-court',
      name: 'Umbral Court',
      enemyScale: 0.99,
      tagline: 'The candles are lit. The court is hungry.',
      blurb:
        'A gothic kingdom of vampires, hunters and things that wear human faces. Every ball is a battlefield. Every favour has teeth. Bring a squad that can survive the waltz.',
      accent: '#b45cff',
      accent2: '#ff5470',
      glyph: 'M20 14.5 A8 8 0 1 1 9.5 4 A6.5 6.5 0 0 0 20 14.5 Z M18 3 L19 5 L21 6 L19 7 L18 9 L17 7 L15 6 L17 5 Z',
      warriors: [
        W('Dracula', 'The Crimson Count', 'Duelist', 'legendary', 92, 76, 88, 70, '+9 OFF.', { off: 9 }, { origin: 'Stoker, 1897', hook: 'The castle door is already open.', signature: 'Blood Waltz', featured: true }),
        W('Van Helsing', 'The Last Hunter', 'Blaster', 'epic', 88, 66, 78, 64, '+8 OFF.', { off: 8 }, { origin: 'Stoker, 1897', hook: 'He has hunted worse before breakfast.', signature: 'Silver Stake', featured: true }),
        W('Frankenstein\'s Creature', 'The Made Man', 'Vanguard', 'epic', 74, 94, 42, 70, '+9 DEF.', { def: 9 }, { origin: 'Shelley, 1818', hook: 'He was built to survive your judgement.', signature: 'Maker Plating', featured: true }),
        W('Mina Harker', 'The Scarlet Witness', 'Support', 'rare', 64, 70, 66, 88, '+6 UTL.', { utl: 6 }, { origin: 'Stoker, 1897', hook: 'She knows what the night is thinking.', signature: 'Blood Ledger' }),
        W('Dorian Gray', 'The Unmarked Portrait', 'Disruptor', 'rare', 76, 68, 80, 84, '+6 UTL.', { utl: 6 }, { origin: 'Wilde, 1890', hook: 'The wound lands somewhere else.', signature: 'Portrait Debt' }),
        W('The Gargoyle', 'The Stone Watcher', 'Vanguard', 'common', 60, 82, 38, 56, '+5 DEF.', { def: 5 }, { origin: 'Gothic folklore', hook: 'It was waiting on the roof.', signature: 'Stone Skin' }),
        W('Carmilla', 'The Velvet Fang', 'Duelist', 'rare', 82, 62, 84, 58, '+5 SPD.', { spd: 5 }, { origin: 'Le Fanu, 1872', hook: 'The invitation was the trap.', signature: 'Fang Rush' }),
        W('The Black Cat', 'The Bad Omen', 'Disruptor', 'common', 68, 58, 82, 66, '+4 SPD.', { spd: 4 }, { origin: 'Poe, 1843', hook: 'It follows the guilt home.', signature: 'Ninefold Omen' }),
        W('The Alchemist', 'The Lead Hand', 'Blaster', 'common', 72, 54, 62, 52, '+4 OFF.', { off: 4 }, { origin: 'Medieval alchemy lore', hook: 'Every cure is a small explosion.', signature: 'Transmutation' }),
        W('Dr. Seward', 'The Asylum Keeper', 'Support', 'epic', 66, 74, 70, 92, '+8 UTL.', { utl: 8 }, { origin: 'Stoker, 1897', hook: 'He keeps the worst cases alive.', signature: 'Case Notes' }),
        W('The Headless Horseman', 'The Hollow Rider', 'Vanguard', 'rare', 70, 84, 58, 62, '+6 DEF.', { def: 6 }, { origin: 'Irving, 1820', hook: 'He rides until the bridge.', signature: 'Grave Guard' }),
        W('The White Lady', 'The Mourning Veil', 'Support', 'common', 56, 64, 72, 80, '+4 team UTL.', { teamUtil: 4 }, { origin: 'European folklore', hook: 'She helps those who remember her.', signature: 'Last Rites' }),
        W('The Phantom', 'The Opera Ghost', 'Duelist', 'epic', 86, 68, 90, 72, '+7 SPD.', { spd: 7 }, { origin: 'Leroux, 1910', hook: 'The theatre is his hunting ground.', signature: 'Night Terror', featured: true }),
        W('The Flying Dutchman', 'The Deathless Keel', 'Vanguard', 'legendary', 82, 94, 54, 74, '+10 DEF.', { def: 10 }, { origin: 'Maritime legend', hook: 'The storm cannot sink him.', signature: 'Deathless Keel' }),
        W('Will-o\'-the-Wisp', 'The Lantern Liar', 'Blaster', 'rare', 78, 60, 78, 64, '+6 OFF.', { off: 6 }, { origin: 'European folklore', hook: 'The light leads exactly where you should not go.', signature: 'Soul Spark' })
      ],
      villains: [
        V('The Erlking', 'Lord of the Last Breath', 'Vanguard', 'legendary', 88, 96, 50, 74, { origin: 'Goethe, 1782', hook: 'The ride arrives before the answer.' }),
        V('The Weird Sisters', 'The Threefold Doom', 'Support', 'epic', 70, 74, 68, 92, { origin: 'Shakespeare, 1606', hook: 'The prophecy is the ambush.' }),
        V('Rumpelstiltskin', 'The Name Thief', 'Disruptor', 'rare', 80, 64, 88, 80, { origin: 'German folklore', hook: 'The bargain was always the trap.' }),
        V('The Beast of Gévaudan', 'The Red Maw', 'Duelist', 'epic', 88, 66, 84, 58, { origin: 'French folklore', hook: 'The forest has teeth again.' }),
        V('The Siren', 'The False Relic', 'Support', 'rare', 62, 68, 70, 86, { origin: 'Greek myth', hook: 'The song is the first wound.' }),
        V('Black Shuck', 'The Churchyard Beast', 'Duelist', 'common', 76, 58, 72, 46, { origin: 'English folklore', hook: 'The omen runs faster than you.' }),
        V('The Banshee', 'Many Mouths', 'Blaster', 'rare', 82, 60, 68, 60, { origin: 'Irish folklore', hook: 'The wail names the next to fall.' }),
        V('The Bogeyman', 'The Doorway Fear', 'Vanguard', 'common', 66, 80, 44, 52, { origin: 'European folklore', hook: 'The dark is his front line.' })
      ]
    }),

    makeRealm({
      id: 'starfall-frontier',
      name: 'Starfall Frontier',
      enemyScale: 0.98,
      tagline: 'The void does not negotiate.',
      blurb:
        'A frontier of impossible voyages, broken fleets and explorers who sailed past the edge of the map. The rift has thrown Nemo, Sinbad and the first moonfarers into the same orbit. Draft a crew before the next orbit burns.',
      accent: '#38bdf8',
      accent2: '#7c3aed',
      glyph: 'M12 2 L14.5 8.5 L21 9.3 L16 13.8 L17.6 20.5 L12 17 L6.4 20.5 L8 13.8 L3 9.3 L9.5 8.5 Z',
      warriors: [
        W('Captain Nemo', 'The Nautilus Edge', 'Duelist', 'legendary', 92, 76, 90, 68, '+9 OFF.', { off: 9 }, { origin: 'Verne, 1870', hook: 'The sea is his to close.', signature: 'Nautilus Ram', featured: true }),
        W('Professor Challenger', 'The Lost World Bulwark', 'Vanguard', 'epic', 72, 92, 50, 66, '+8 DEF.', { def: 8 }, { origin: 'Doyle, 1912', hook: 'He argues with extinction and wins.', signature: 'Expedition Plate' }),
        W('Dr. Pierre Aronnax', 'The Deep Naturalist', 'Support', 'epic', 64, 72, 70, 94, '+8 UTL.', { utl: 8 }, { origin: 'Verne, 1870', hook: 'He studies the thing trying to kill him.', signature: 'Naturalist Notes' }),
        W('Cyrano de Bergerac', 'The Blade Poet', 'Duelist', 'rare', 82, 60, 80, 54, '+6 OFF.', { off: 6 }, { origin: 'Rostand, 1897', hook: 'The duel has a rhyme scheme.', signature: 'Ballad Thrust' }),
        W('Baron Munchausen', 'The Impossible Shot', 'Blaster', 'rare', 86, 58, 82, 60, '+6 OFF.', { off: 6 }, { origin: 'Raspe, 1785', hook: 'The story is more accurate than the battle.', signature: 'Tall Tale Volley' }),
        W('Ned Land', 'The Harpoon Wall', 'Vanguard', 'common', 64, 82, 36, 50, '+5 DEF.', { def: 5 }, { origin: 'Verne, 1870', hook: 'He holds the line with a harpoon.', signature: 'Harpoon Brace' }),
        W('The Time Traveller', 'The Fourth Dimension', 'Disruptor', 'epic', 78, 68, 92, 80, '+8 SPD.', { spd: 8 }, { origin: 'Wells, 1895', hook: 'He arrives before you decide.', signature: 'Time Slip', featured: true }),
        W('Hans Pfaall', 'The Balloon Gunner', 'Blaster', 'common', 74, 54, 76, 56, '+4 SPD.', { spd: 4 }, { origin: 'Poe, 1835', hook: 'He fires from above the weather.', signature: 'Orbit Shot' }),
        W('Lemuel Gulliver', 'The Giant Guest', 'Vanguard', 'rare', 68, 84, 52, 58, '+6 DEF.', { def: 6 }, { origin: 'Swift, 1726', hook: 'He has survived bigger enemies.', signature: 'Breach Charge' }),
        W('Phileas Fogg', 'The Clockwork Wager', 'Support', 'common', 56, 60, 70, 82, '+4 UTL.', { utl: 4 }, { origin: 'Verne, 1872', hook: 'The schedule is the strategy.', signature: 'Precise Itinerary', featured: true }),
        W('Dr. Cavor', 'The Selenite Envoy', 'Disruptor', 'rare', 74, 64, 86, 72, '+6 SPD.', { spd: 6 }, { origin: 'Wells, 1901', hook: 'He negotiates with the dark.', signature: 'Cavorite Lift' }),
        W('Robur the Conqueror', 'The Sky Tyrant', 'Blaster', 'epic', 88, 68, 76, 70, '+8 OFF.', { off: 8 }, { origin: 'Verne, 1886', hook: 'The air belongs to whoever holds it.', signature: 'Fleet Barrage' }),
        W('Sinbad', 'The Seven Voyages', 'Duelist', 'legendary', 94, 72, 92, 66, '+10 OFF.', { off: 10 }, { origin: 'Arabian Nights', hook: 'He has already survived this story.', signature: 'Voyage Blade', featured: true }),
        W('Weena', 'The Future Witness', 'Support', 'epic', 62, 70, 74, 92, '+8 UTL.', { utl: 8 }, { origin: 'Wells, 1895', hook: 'She remembers the world after yours.', signature: 'Future Bloom' }),
        W('The Selenite', 'The Moon Diver', 'Disruptor', 'common', 68, 56, 84, 62, '+4 SPD.', { spd: 4 }, { origin: 'Wells, 1901', hook: 'It moves in a direction you do not have.', signature: 'Lunar Drift' })
      ],
      villains: [
        V('The Grand Lunar', 'Devourer of Orbits', 'Blaster', 'legendary', 94, 66, 80, 64, { origin: 'Wells, 1901', hook: 'The moon has a king and he is hungry.' }),
        V('The Cyclops', 'The One-Eyed Wall', 'Vanguard', 'epic', 78, 94, 54, 70, { origin: 'Homer', hook: 'The cave is the arena.' }),
        V('The Old Man of the Sea', 'The Unshakable Burden', 'Support', 'epic', 66, 72, 72, 92, { origin: 'Arabian Nights', hook: 'He climbs on your back and stays.' }),
        V('The Roc', 'The Killing Vector', 'Duelist', 'rare', 86, 60, 88, 56, { origin: 'Arabian Nights', hook: 'The shadow arrives first.' }),
        V('The Selenite Queen', 'The Broadcast Plague', 'Disruptor', 'rare', 78, 64, 82, 84, { origin: 'Wells, 1901', hook: 'Her court hears every thought.' }),
        V('The Lilliputian Emperor', 'The Thousand Threads', 'Duelist', 'common', 78, 58, 76, 48, { origin: 'Swift, 1726', hook: 'A thousand tiny cuts, one order.' }),
        V('The Morlock', 'The Underworld Herd', 'Vanguard', 'common', 68, 82, 40, 50, { origin: 'Wells, 1895', hook: 'The dark is a numbers game.' }),
        V('The Vril-ya', 'The Hidden Choir', 'Blaster', 'rare', 84, 58, 74, 52, { origin: 'Bulwer-Lytton, 1871', hook: 'The earth hums before it fires.' })
      ]
    }),

    makeRealm({
      id: 'wildroot',
      name: 'Wildroot',
      enemyScale: 1,
      tagline: 'The forest remembers every oath.',
      blurb:
        'Old folklore wakes under a green sky. Knights of bark, trickster spirits and hungry things in the moss decide who gets to leave the grove. The forest is polite. It is also patient.',
      accent: '#2ee06a',
      accent2: '#ffd24a',
      glyph: 'M20 4 C10 4 4 10 4 20 C14 20 20 14 20 4 Z M8 16 C11 12 14 9 18 6',
      warriors: [
        W('King Arthur', 'The Once and Future Line', 'Vanguard', 'legendary', 84, 96, 54, 76, '+10 DEF.', { def: 10 }, { origin: 'Arthurian legend', hook: 'The oath holds even when the king does not.', signature: 'Round Table Guard', featured: true }),
        W('Merlin', 'The Backward Prophet', 'Support', 'epic', 66, 74, 68, 94, '+8 UTL.', { utl: 8 }, { origin: 'Arthurian legend', hook: 'He remembers the end of your plan.', signature: 'Prophetic Ward', featured: true }),
        W('Beowulf', 'The Monster\'s End', 'Duelist', 'epic', 90, 70, 76, 60, '+8 OFF.', { off: 8 }, { origin: 'Old English epic', hook: 'He grips what others flee.', signature: 'Grip of Grendel' }),
        W('Robin Hood', 'The Greenwood Volley', 'Blaster', 'rare', 84, 60, 84, 62, '+6 OFF.', { off: 6 }, { origin: 'English folklore', hook: 'The forest is his firing line.', signature: 'Longshot', featured: true }),
        W('The Green Knight', 'The Unbroken Oath', 'Vanguard', 'rare', 62, 86, 32, 70, '+6 DEF.', { def: 6 }, { origin: 'Arthurian legend', hook: 'He can lose his head and keep walking.', signature: 'Beheading Guard' }),
        W('Anansi', 'The Story Weaver', 'Disruptor', 'rare', 76, 62, 90, 82, '+6 SPD.', { spd: 6 }, { origin: 'Akan folklore', hook: 'The trap is the story he tells.', signature: 'Sly Step' }),
        W('Jack the Giant Killer', 'The Small Slayer', 'Duelist', 'common', 74, 60, 72, 50, '+4 OFF.', { off: 4 }, { origin: 'English folklore', hook: 'The bigger they are, the better the drop.', signature: 'Pitfall Cut' }),
        W('The Brownie', 'The Hearth Helper', 'Support', 'common', 54, 62, 64, 80, '+4 UTL.', { utl: 4 }, { origin: 'Scottish folklore', hook: 'The house fights better when fed.', signature: 'Hearth Charm' }),
        W('Baba Yaga', 'The Hut on Bones', 'Disruptor', 'epic', 80, 66, 88, 84, '+8 SPD.', { spd: 8 }, { origin: 'Slavic folklore', hook: 'The fence of skulls is the warning.', signature: 'Murder Call', featured: true }),
        W('John Barleycorn', 'The Harvest King', 'Vanguard', 'common', 60, 82, 36, 58, '+5 DEF.', { def: 5 }, { origin: 'English folklore', hook: 'Cut him down and he returns.', signature: 'Stoneblood' }),
        W('The Lady of the Lake', 'The Water\'s Gift', 'Support', 'rare', 60, 68, 76, 86, '+6 UTL.', { utl: 6 }, { origin: 'Arthurian legend', hook: 'The blade is a loan, not a gift.', signature: 'Willow Grace' }),
        W('Cú Chulainn', 'The Warp-Spasm', 'Duelist', 'legendary', 94, 72, 86, 64, '+10 OFF.', { off: 10 }, { origin: 'Irish epic', hook: 'The battle ends when the rage does.', signature: 'Feral Oath' }),
        W('William Tell', 'The Apple Shot', 'Blaster', 'common', 70, 52, 68, 54, '+4 OFF.', { off: 4 }, { origin: 'Swiss legend', hook: 'He only needs one bolt.', signature: 'Barb Volley' }),
        W('Hua Mulan', 'The Hidden General', 'Blaster', 'epic', 86, 64, 88, 70, '+8 SPD.', { spd: 8 }, { origin: 'Ballad of Mulan', hook: 'The name on the banner is not hers.', signature: 'Horsebow Volley' }),
        W('The Green Man', 'The Living Grove', 'Support', 'legendary', 72, 84, 58, 96, '+10 UTL.', { utl: 10 }, { origin: 'European folklore', hook: 'The forest fights as one body.', signature: 'Groveheart' })
      ],
      villains: [
        V('Morgan le Fay', 'The Crown of Thorns', 'Support', 'legendary', 70, 78, 60, 96, { origin: 'Arthurian legend', hook: 'The spell is already in the wine.' }),
        V('The Black Knight', 'The Broken Oath', 'Duelist', 'epic', 90, 68, 82, 58, { origin: 'Arthurian legend', hook: 'He wins by refusing to yield.' }),
        V('Titania', 'The Fairy Queen', 'Disruptor', 'epic', 78, 70, 80, 90, { origin: 'Shakespeare, 1595', hook: 'The court is a labyrinth.' }),
        V('The Giant', 'The Hill Walker', 'Vanguard', 'rare', 72, 86, 46, 60, { origin: 'English folklore', hook: 'The ground complains when he steps.' }),
        V('The Big Bad Wolf', 'The Hungry Oath', 'Duelist', 'common', 76, 56, 70, 48, { origin: 'European folklore', hook: 'The disguise is the first bite.' }),
        V('The Firebird', 'The Burning Feather', 'Blaster', 'rare', 84, 58, 72, 56, { origin: 'Slavic folklore', hook: 'One feather sets the sky on fire.' }),
        V('The Sea Witch', 'The Tide Bargain', 'Support', 'common', 60, 64, 66, 80, { origin: 'Folklore', hook: 'Every favour takes something.' }),
        V('The Ogre', 'The Bridge Toll', 'Vanguard', 'common', 68, 80, 42, 50, { origin: 'European folklore', hook: 'The bridge is his dinner table.' })
      ]
    })
  ];

  var PORTRAIT_META_BY_ID = {
    'neon-verge-mr-hyde': { bio: 'A brilliant, respectable doctor whose experimental potion frees a violent second self. In Neon Verge, Jekyll\'s control and Hyde\'s appetite arrive in the same body — and Hyde usually reaches the duel first.', imageAlt: 'Dossier portrait of Mr. Hyde, The Divided Self', imageCredit: "Charles Raymond Macauley (1871 - 1934) — Jekyll.and.Hyde.Ch3.Drawing1.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "63% 38%" },
    'neon-verge-leonardo-da-vinci': { bio: 'Painter, inventor and siege engineer who treats every battlefield like a mechanism waiting to be sketched. His defenses are designs that learned to bleed efficiently.', imageAlt: 'Dossier portrait of Leonardo da Vinci, The Universal Hand', imageCredit: "Leonardo da Vinci — Leonardo da Vinci - presumed self-portrait - lossless.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 36%" },
    'neon-verge-annie-oakley': { bio: 'Exhibition sharpshooter who turned impossible trick shots into a public legend. Oakley does not waste noise; she finds the one angle nobody else can see.', imageAlt: 'Dossier portrait of Annie Oakley, Little Sure Shot', imageCredit: "unattributed — Annie Oakley with shotgun.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "52% 30%" },
    'neon-verge-john-henry': { bio: 'Steel-driver of American folklore, famous for racing a steam hammer and winning at a mortal cost. He brings railroad muscle and a refusal to be replaced.', imageAlt: 'Dossier portrait of John Henry, The Steel Driver', imageCredit: "Eben Given — Eben Given illustration of \"John Henry—Steel Driving Man\" (1930).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 30%" },
    'neon-verge-the-invisible-man': { bio: 'A gifted scientist who solved invisibility and lost his place among people in the process. Unseen, unheard and increasingly unstable, he is terror without a target.', imageAlt: 'Dossier portrait of The Invisible Man, The Unseen Terror', imageCredit: "Ludvík Strimpl — Wells Strimpl - L'homme invisible.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'neon-verge-the-artful-dodger': { bio: 'A child raised by Fagin\'s criminal school, fluent in pockets, watches and quick exits. Small, sharp and always three streets ahead of the law.', imageAlt: 'Dossier portrait of The Artful Dodger, Prince of Pickpockets', imageCredit: "George Cruikshank — Dodger introduces Oliver to Fagin by Cruikshank (detail).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "47% 44%" },
    'neon-verge-dr-moreau': { bio: 'A vivisecting scientist exiled to a remote island, devoted to remaking human form through surgery and conditioning. His creations call him master; the rift calls him dangerous.', imageAlt: 'Dossier portrait of Dr. Moreau, The Vivisector', imageCredit: "H.G. Wells. — The Island of Dr. Moreau (opening illustration) by H.G. Wells.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "66% 46%" },
    'neon-verge-the-scarlet-pimpernel': { bio: 'A daring English rescuer who smuggles condemned aristocrats out of revolutionary France. Behind the foppish masquerade is a fox who is gone before the blade lands.', imageAlt: 'Dossier portrait of The Scarlet Pimpernel, The Fox in the Masquerade', imageCredit: "Baroness Emma Orczy — Thescarletpimpernel1908.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'neon-verge-the-artilleryman': { bio: 'A survivor of the Martian invasion who turned bombardment into a creed. He fires at the sky because the last time he stopped, the world nearly ended.', imageAlt: 'Dossier portrait of The Artilleryman, The Last Battery', imageCredit: "Warwick Goble — The War of the Worlds by Warwick Goble 09.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "30% 42%" },
    'neon-verge-paul-bunyan': { bio: 'A giant of the logging camps whose strength rearranged forests and rivers. Bunyan proves a hill, leaves a lake and treats the toughest timber like kindling.', imageAlt: 'Dossier portrait of Paul Bunyan, The Big Blue Ox Driver', imageCredit: "Allen Lewis — Paulbunyan0000stev i7 pg193.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "56% 34%" },
    'neon-verge-nikola-tesla': { bio: 'Inventor of alternating current who imagined electricity as a weapon and a language. In the rift, his coils turn the air itself into artillery.', imageAlt: 'Dossier portrait of Nikola Tesla, The Lightning Weaver', imageCredit: "Napoleon Sarony — Nikola Tesla by Sarony c1898.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "60% 36%" },
    'neon-verge-dr-john-watson': { bio: 'Army doctor, witness and chronicler who keeps extraordinary people alive long enough to be interesting. Watson\'s value is steadiness under impossible circumstances.', imageAlt: 'Dossier portrait of Dr. John Watson, The Steady Hand', imageCredit: "Sidney Paget — Sherlock Holmes & Watson - The Greek Interpreter - Sidney Paget.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "24% 30%" },
    'neon-verge-spring-heeled-jack': { bio: 'A Victorian street legend blamed for leaps, scratches and attacks no ordinary burglar could survive. Jack arrives from the rooftops and vanishes before the panic settles.', imageAlt: 'Dossier portrait of Spring-Heeled Jack, The Leaping Terror', imageCredit: "Spring Heeled Jack-penny dreadful.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "56% 34%" },
    'neon-verge-the-golem-of-prague': { bio: 'A clay defender shaped in Prague and animated by a sacred word. Silent, immense and bound to protect, the Golem is a wall with a commander\'s patience.', imageAlt: 'Dossier portrait of The Golem of Prague, The Clay Defender', imageCredit: "Mikoláš Aleš — Mikoláš Aleš - The Maharal of Prague and the Golem (1899).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "45% 35%" },
    'neon-verge-ada-lovelace': { bio: 'Mathematician who saw beyond arithmetic in Charles Babbage\'s Analytical Engine and wrote what is often called the first computer program. Ada drafts the battle before the first blow.', imageAlt: 'Dossier portrait of Ada Lovelace, The First Algorithm', imageCredit: "Alfred Edward Chalon — Ada Lovelace portrait.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "40% 30%" },
    'neon-verge-professor-moriarty': { bio: 'A criminal Napoleon whose genius runs London\'s unseen markets of crime. Moriarty does not chase chaos; he budgets for it years in advance.', imageAlt: 'Dossier portrait of Professor Moriarty, The Napoleon of Crime', imageCredit: "Sidney Paget (artist) — The Final Problem 03, The Strand Magazine, Vol 6.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 32%" },
    'neon-verge-the-martian-fighting-machine': { bio: 'A tripod war-machine from Wells\'s invasion, armored beyond contemporary weapons and armed with a heat-ray. It advances slowly, reads the field, and removes resistance.', imageAlt: 'Dossier portrait of The Martian Fighting-Machine, The Iron Terror', imageCredit: "Warwick Goble — The War of the Worlds by Warwick Goble 13.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "62% 35%" },
    'neon-verge-the-red-death': { bio: 'Poe\'s plague made flesh: masked, sumptuous and impossible to bar out. When the Red Death enters the ballroom, midnight is already written on the invitation.', imageAlt: 'Dossier portrait of The Red Death, The Masked Plague', imageCredit: "Edgar Allan Poe — MU KPB 036 Tales of Mystery and Imagination by Edgar Allan Poe (page 273 crop).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "74% 34%" },
    'neon-verge-bill-sikes': { bio: 'A brutal thief from Dickens\'s London who answers every problem with force. Sikes is not subtle, loyal or merciful — he is immediate.', imageAlt: 'Dossier portrait of Bill Sikes, The Brutal Hand', imageCredit: "George Cruikshank, published by Houghton, Mifflin and Company — The Writings of Charles Dickens v4 p306 (engraving).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "62% 42%" },
    'neon-verge-the-leopard-man': { bio: 'A Victorian penny-dreadful predator who moves between gentleman and beast. The Leopard Man hunts in fog, coat and knife, never quite one thing for long.', imageAlt: 'Dossier portrait of The Leopard Man, The Beast in the Fog', imageCredit: "Dixon-leopard-illustration.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'neon-verge-the-red-weed': { bio: 'An alien plant from the Martian invasion that spreads over rivers, rooftops and ruins. Silent and patient, the Red Weed wins by covering the world.', imageAlt: 'Dossier portrait of The Red Weed, The Crawling Blight', imageCredit: "Warwick Goble — The War of the Worlds by Warwick Goble 12.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "30% 65%" },
    'neon-verge-the-pied-piper': { bio: 'A rat-catcher from German legend who pipes vermin away — and, unpaid, pipes children after him. His music is a debt notice nobody can refuse for long.', imageAlt: 'Dossier portrait of The Pied Piper, The Debt Collector', imageCredit: "Ehrhart, S. D. (Samuel D.), approximately 1862-1937, artist — The fool pied piper - Ehrhart. LCCN2011647475.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'neon-verge-the-rat-king': { bio: 'A sewer sovereign whose subjects are bound tail-to-tail into one many-eyed body. The Rat King does not lead alone; he is the crowd given a crown.', imageAlt: 'Dossier portrait of The Rat King, The Sewer Crown', imageCredit: "Stefan Kühn — 20151111 Altenburg Mauritianum 03.jpg", imageSource: "Wikimedia Commons", imageLicense: "CC0", focal: "50% 48%" },
    'ashen-blade-miyamoto-musashi': { bio: "Japan's most famous swordsman, undefeated in sixty duels and author of The Book of Five Rings. Musashi fought with two blades and a philosophy of empty mind.", imageAlt: "Dossier portrait of Miyamoto Musashi, The Two-Sword Saint", imageCredit: "Miyamoto Musashi — Portrait of Miyamoto Musashi.webp", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'ashen-blade-tomoe-gozen': { bio: "Onna-bugeisha of the Genpei War who charged into battle in armor with naginata and bow. Legend makes her the standard by which warrior women are measured.", imageAlt: "Dossier portrait of Tomoe Gozen, The Onna-Bugeisha", imageCredit: "Kangetsu Shitomi — Tomoe-Gozen.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 30%" },
    'ashen-blade-nasu-no-yoichi': { bio: "Minamoto archer famed for shooting a fan off a horseback target at sea under impossible conditions. One arrow, one miracle, immortal in the Tale of the Heike.", imageAlt: "Dossier portrait of Nasu no Yoichi, The Fan Archer", imageCredit: "Adachi, Ginkō, active 1870-1900, artist — Nasu no yoichi naozane to atsumori LCCN2002700028.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 25%" },
    'ashen-blade-kaguya-hime': { bio: "Moon princess found as a tiny glowing infant inside a bamboo stalk, who refused every suitor and emperor. She returns to the moon, leaving only longing behind.", imageAlt: "Dossier portrait of Kaguya-hime, The Moon Princess", imageCredit: "Mitsutani Kunishiro 満谷国四郎 (1874-1936) — Kaguya-hime by Mitsutani Kunishiro (Kasama Nichido Museum of Art).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'ashen-blade-benkei': { bio: "Warrior monk of immense strength who guarded Yoshitsune and tested every traveler at Gojo Bridge. Benkei's loyalty outlived disgrace and death alike.", imageAlt: "Dossier portrait of Benkei, The Warrior Monk", imageCredit: "Toyohara Kunichika (Japan, 1835-1900) — Portrait of Danjuro IX as Benkei in the Play Kanjincho LACMA M.2006.136.270.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "55% 30%" },
    'ashen-blade-issun-boshi': { bio: "One-inch samurai who voyaged in a bowl, defeated demons and won a princess. Small stature, complete courage.", imageAlt: "Dossier portrait of Issun-boshi, The Inch-High Samurai", imageCredit: "Tale of Issun Bōshi from Otogi-zōshi.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "40% 45%" },
    'ashen-blade-tawara-toda': { bio: "Hidesato Fujiwara, the centipede-slayer who ferried a dragon god across a river and was rewarded with a magic rice bale. His arrows never missed their mark.", imageAlt: "Dossier portrait of Tawara Toda, The Centipede Slayer", imageCredit: "Tsukioka Yoshitoshi — Yoshitoshi Fujiwara no Hidesato.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'ashen-blade-hattori-hanzo': { bio: "Iga ninja captain who served Tokugawa Ieyasu and vanished into legend like smoke. The shadow that protected a shogunate.", imageAlt: "Dossier portrait of Hattori Hanzo, The Shadow Captain", imageCredit: "Hattori Hanzo.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'ashen-blade-susanoo': { bio: "Storm god exiled from heaven, who slew the eight-headed Yamata no Orochi and won the sword Kusanagi from its tail. Thunder with a temper.", imageAlt: "Dossier portrait of Susanoo, The Storm Exile", imageCredit: "Toyohara Chikanobu — Susanoo encounters weeping family.webp", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'ashen-blade-yagyu-jubei': { bio: "One-eyed master swordsman of the Tokugawa shoguns, founder of a school that taught feints within feints. Jubei sees the cut before it lands.", imageAlt: "Dossier portrait of Yagyu Jubei, The One-Eyed Blade", imageCredit: "徳齋原義正道 — Yagyu Mitsuyoshi.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'ashen-blade-momotaro': { bio: "Peach boy born from a giant peach, who gathered dog, monkey and pheasant allies to defeat the ogres of Onigashima. Japan's first fairy-tale hero.", imageAlt: "Dossier portrait of Momotaro, The Peach Boy", imageCredit: "国立国会図書館 — Momotarō ehon.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'ashen-blade-otohime': { bio: "Dragon Palace princess who wed Urashima Taro and gave him the tamatebako box. Her mercy is a tide that carries men under.", imageAlt: "Dossier portrait of Otohime, The Tide Princess", imageCredit: "Edmund Dulac — Edmund Dulac-Urashima Taro-1916.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "62% 40%" },
    'ashen-blade-enma': { bio: "King Yama, judge of the dead who weighs souls and assigns their punishments. His ledger never forgives an error.", imageAlt: "Dossier portrait of Enma, The Judge of the Dead", imageCredit: "Kawanabe Kyōsai — Kawanabe Kyosai EnmaToJigokudayu-zu.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'ashen-blade-oda-nobunaga': { bio: "Warlord who burned Enryaku-ji, broke the great armies and nearly unified Japan before his death at Honno-ji. The Demon King of the Sengoku age.", imageAlt: "Dossier portrait of Oda Nobunaga, The Demon King", imageCredit: "Portrait of Oda Nobunaga (Hideyoshi Kiyomasa Memorial Hall) Cropped.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'ashen-blade-murasaki-shikibu': { bio: "Author of The Tale of Genji, the world's first novel, written at the Heian court. She invented psychological fiction a thousand years early.", imageAlt: "Dossier portrait of Murasaki Shikibu, The Tale Weaver", imageCredit: "Tosa Mitsuoki — Tosa Mitsuoki—Portrait of Murasaki Shikibu.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 62%" },
    'ashen-blade-yamauba': { bio: "Mountain crone who feasts on travelers in the hills, alternately witch, ogre-mother and warning. Lullaby and nightmare in one old woman.", imageAlt: "Dossier portrait of Yamauba, The Mountain Crone", imageCredit: "Print artist: Utagawa Kuniyoshi (歌川国芳) — Print (BM 2008,3037.21306).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "60% 30%" },
    'ashen-blade-shuten-doji': { bio: "Oni warlord who terrorized the capital from Mount Oyeyama until Raiko's heroes tricked and slew him. Drunken carnage with horns.", imageAlt: "Dossier portrait of Shuten-doji, The Oni Warlord", imageCredit: "Scroll 3 from Tale of Ōeyama (Ōeyama emaki) (CBL J 1145.3).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'ashen-blade-yamata-no-orochi': { bio: "Eight-headed serpent that demanded a maiden of Kushinada yearly until Susanoo slew it. Each head a storm, each tail a sword.", imageAlt: "Dossier portrait of Yamata no Orochi, The Eight-Headed Storm", imageCredit: "Utagawa Kuniyoshi (歌川 国芳) — Dragon Susanoo no mikoto and the water dragon.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'ashen-blade-kitsune': { bio: "Fox spirits who shapeshift, possess and deceive — or guard shrines and reward loyalty. Nine tails mark the oldest tricksters.", imageAlt: "Dossier portrait of Kitsune, The Nine-Tailed Liar", imageCredit: "Ogata Gekkō — Blacksmith Munechika, helped by a fox spirit, forging the blade Ko-Gitsune Maru, by Ogata Gekkō.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "60% 35%" },
    'ashen-blade-sasaki-kojiro': { bio: "Sword saint of the swallowing cut, killed by Musashi at Ganryu Island. His fame rests on a single perfect, fatal technique.", imageAlt: "Dossier portrait of Sasaki Kojiro, The Turning Swallow", imageCredit: "Utagawa Kuniyoshi (Japanese, 1797–1861) — Sasaki-Ganryu-(Kojiro)-by-Utagawa-Kuniyoshi-1845.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'ashen-blade-namazu': { bio: "Giant catfish beneath Japan whose thrashing causes earthquakes, pinned by the god Takemikazuchi with a keystone. Every tremor is him, testing the pin.", imageAlt: "Dossier portrait of Namazu, The Earthquake Fish", imageCredit: "Takemikazuchi-pins-Namazu-with-Kaname-ishi-spirit-stone-1855.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'ashen-blade-nue': { bio: "Chimera of the Heike tale — monkey head, tiger body, snake tail — that plagued the retired emperor until Minamoto no Yorimasa slew it.", imageAlt: "Dossier portrait of Nue, The Chimera of Smoke", imageCredit: "Toriyama Sekien ( 鳥山石燕 , Japanese, *1712, †1788) — SekienNue.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'ashen-blade-yuki-onna': { bio: "Snow woman who appears in blizzards, beautiful and lethal, sparing only those who promise silence. The cold that learned a woman's shape.", imageAlt: "Dossier portrait of Yuki-onna, The Snow Spirit", imageCredit: "Sawaki Suushi (佐脇嵩之) — Suushi Yuki-onna.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'godfall-athena': { bio: "Grey-eyed goddess of wisdom and war, born armored from Zeus's head. Strategy over fury; the aegis over the battlefield.", imageAlt: "Dossier portrait of Athena, The Grey-Eyed Strategist", imageCredit: "Marie-Lan Nguyen — Athena type Velletri.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 30%" },
    'godfall-thor': { bio: "Thunderer who defends gods and men with Mjolnir, goats and appetite. Every storm is his argument settling.", imageAlt: "Dossier portrait of Thor, The Thunder Oath", imageCredit: "Mårten Eskil Winge — Mårten Eskil Winge - Tor's Fight with the Giants - Google Art Project.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "45% 35%" },
    'godfall-anubis': { bio: "Jackal-headed funerary god who weighs hearts against a feather and guards the passage of the dead. Psychopomp without pity or cruelty.", imageAlt: "Dossier portrait of Anubis, Keeper of Scales", imageCredit: "The Sacred Books and Early Literature of the East, vol. 2, pg. 208-209, Anubis.jpg", imageSource: "Wikimedia Commons", imageLicense: "CC0", focal: "50% 40%" },
    'godfall-odin': { bio: "Allfather who traded an eye for wisdom, hanged on Yggdrasil for knowledge, and gathers the einherjar for Ragnarok. War god as scholar.", imageAlt: "Dossier portrait of Odin, The Allfather", imageCredit: "Original uploader was Haukurth at en.wikipedia — Odin and his brothers create the world.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'godfall-artemis': { bio: "Moon goddess of the hunt, wild animals and childbirth, swift as her arrows. She asks virginity of her hunters and gives none of her mercy freely.", imageAlt: "Dossier portrait of Artemis, The Moonlit Hunt", imageCredit: "Copy of Leochares (?) — Detail Diana Versailles Louvre Ma589.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "45% 30%" },
    'godfall-ares': { bio: "God of war's bloodlust, beloved of battle chaos and hated by Athena. Where Ares stands, order dies first.", imageAlt: "Dossier portrait of Ares, The Blood Standard", imageCredit: "Shonagon — Arès Borghèse - Musée du Louvre AGER Ma 866 ; MR 65 ; N 819.jpg", imageSource: "Wikimedia Commons", imageLicense: "CC0", focal: "50% 35%" },
    'godfall-bastet': { bio: "Cat goddess of home, music and protection, later war-fire of Lower Egypt. Gentle hearth guardian with claws.", imageAlt: "Dossier portrait of Bastet, The Cat of Ra", imageCredit: "Gary Todd from Xinzheng, China — Ancient Egypt Silver Bastet Cat (28141919650).jpg", imageSource: "Wikimedia Commons", imageLicense: "CC0", focal: "50% 45%" },
    'godfall-hermes': { bio: "Messenger of Olympus, thief god and psychopomp who invented the lyre and boundary stones. Nothing moves faster than his errands.", imageAlt: "Dossier portrait of Hermes, The Winged Messenger", imageCredit: "Gary Todd from Xinzheng, China — Ancient Greece Marble Statue Head (28209785700).jpg", imageSource: "Wikimedia Commons", imageLicense: "CC0", focal: "50% 35%" },
    'godfall-hephaestus': { bio: "Lame smith god who forged divine weapons — Achilles' armor, Pandora, the automatons of Olympus. The workshop is his temple.", imageAlt: "Dossier portrait of Hephaestus, The Forgefather", imageCredit: "Pompeo Batoni — Pompeo Batoni,- Vulcan in his Forge,1750.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "45% 35%" },
    'godfall-zeus': { bio: "Sky king and storm tyrant whose thunderbolt enforces divine law and personal appetite alike. Last to obey any rule but his own.", imageAlt: "Dossier portrait of Zeus, The Sky Tyrant", imageCredit: "Zeus Otricoli Pio-Clementino Inv257 (cropped).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 30%" },
    'godfall-freya': { bio: "Vanir goddess of love, gold, seidr magic and the choosing of the slain. Her cloak of falcon feathers crosses every sky.", imageAlt: "Dossier portrait of Freya, The Falcon Cloak", imageCredit: "Nils Andersson — Heimdal överlämnar Brisingasmycket till Freja (Nils Andersson) - Nationalmuseum - 154196.tif", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'godfall-sobek': { bio: "Crocodile god of the Nile's military might and fertility, lord of waters and borders. The river itself takes his shape.", imageAlt: "Dossier portrait of Sobek, The River Maw", imageCredit: "Anonymous ( Egypt ) Unknown author — Egyptian - Statue of a Crocodile with the Head of a Falcon - Walters 22347 - Right.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'godfall-aset': { bio: "Isis of a thousand names, magician-queen who resurrected Osiris and reared Horus. Every name she earned is a weapon.", imageAlt: "Dossier portrait of Aset, The Thousand Names", imageCredit: "Statuette of nursing Isis, bronze - Museo Egizio, Turin C 156 p12.jpg", imageSource: "Wikimedia Commons", imageLicense: "CC0", focal: "50% 30%" },
    'godfall-sun-wukong': { bio: "Stone-born Monkey King who rebelled against Heaven, stole peaches of immortality and learned enlightenment on the journey west. Rules arrive after he breaks them.", imageAlt: "Dossier portrait of Sun Wukong, The Monkey King", imageCredit: "Anonymous Unknown author — Xiyou.PNG", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "55% 40%" },
    'godfall-nika': { bio: "Winged Victory, the moment of triumph given form — Samothrace's headless runner landing on a prow. She crowns winners and abandons losers.", imageAlt: "Dossier portrait of Nika, The Victor Wing", imageCredit: "Wilfredo Rodríguez (Wilfredor) — Nike of Samothrace, Paris, Louvre.jpg", imageSource: "Wikimedia Commons", imageLicense: "CC0", focal: "50% 40%" },
    'godfall-typhon': { bio: "Storm-serpent father of monsters, hundred-headed child of Gaia cast into Tartarus by Zeus. The earth trying to kill heaven.", imageAlt: "Dossier portrait of Typhon, The Storm Below", imageCredit: "User:Bibi Saint-Pol — Typhon Staatliche Antikensammlungen 596.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'godfall-fenrir': { bio: "World wolf fated to break his chain and devour Odin at Ragnarok. Gleipnir holds him — only until it doesn't.", imageAlt: "Dossier portrait of Fenrir, The Bound Wolf", imageCredit: "Johannes Gehrts (1855–1921) — Der letzte Kampf.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'godfall-hel': { bio: "Half-living queen of the dead who rules her namesake realm without kindness or hunger. The dead are her subjects; hunger is her father's trade.", imageAlt: "Dossier portrait of Hel, The Half-Queen", imageCredit: "Johannes Gehrts (1855–1921) — Hel (the personification of Hel).png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'godfall-surtr': { bio: "Black-flamed giant who will burn the world at Ragnarok with his shining sword. First fire and last fire in one guardian.", imageAlt: "Dossier portrait of Surtr, The Black Flame", imageCredit: "Friedrich Wilhelm Heine (1845-1921). — Kampf der untergehenden Götter by F. W. Heine.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "45% 45%" },
    'godfall-medusa': { bio: "Gorgon whose snakes turn gazers to stone, beheaded by Perseus with a mirrored shield. Athena set her face on the aegis.", imageAlt: "Dossier portrait of Medusa, The Stone Gaze", imageCredit: "Caravaggio — Caravaggio - Medusa - Google Art Project.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'godfall-set': { bio: "Red desert god of storms, violence and brother-murder, who cut Osiris into pieces and fought Horus for Egypt's throne. Chaos with a crown's ambitions.", imageAlt: "Dossier portrait of Set, The Red Storm", imageCredit: "Statue depicting the god Seth, softwood - Museo Egizio, Turin S 1249 p01.jpg", imageSource: "Wikimedia Commons", imageLicense: "CC0", focal: "50% 40%" },
    'godfall-minotaur': { bio: "Bull-headed prince of the Labyrinth, fed Athenian youths until Theseus killed him in the dark. The maze is the monster's body.", imageAlt: "Dossier portrait of Minotaur, The Labyrinth", imageCredit: "George Frederic Watts — George Frederic Watts - The Minotaur - Google Art Project.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "45% 40%" },
    'godfall-lamia': { bio: "Beautiful devourer beloved of Zeus and cursed by Hera to hunger for children. The plea is the trap.", imageAlt: "Dossier portrait of Lamia, The Hollow Hunger", imageCredit: "John William Waterhouse — John Waterhouse - Lamia - Google Art Project.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'umbral-court-dracula': { bio: "Stoker's Count, Transylvanian nobleman and vampire who buys an English estate and brings plague in his wake. The castle door is already open.", imageAlt: "Dossier portrait of Dracula, The Crimson Count", imageCredit: "Edgar Alfred Holloway — Dracula - Front Cover 1919 Edition.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'umbral-court-van-helsing': { bio: "Dutch doctor, philosopher and vampire hunter who leads the fight against Dracula with garlic, science and faith. The last hunter is also the first detective.", imageAlt: "Dossier portrait of Van Helsing (1931 film portrayal, public-domain frame)", imageCredit: "Universal Studios — Dracula1931EdwardVanSloan.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "42% 42%" },
    'umbral-court-frankenstein-s-creature': { bio: "Shelley's Creature, assembled from dead matter by Victor Frankenstein and abandoned by his maker. He learns language, cruelty and revenge in that order.", imageAlt: "Dossier portrait of Frankenstein's Creature, The Made Man", imageCredit: "Theodor von Holst — Frontispiece to Frankenstein 1831.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'umbral-court-mina-harker': { bio: "Stoker's Mina Harker, schoolteacher turned vampire-hunting archivist whose shorthand journal becomes the heroes' weapon. The witness the Count should have silenced.", imageAlt: "Dossier portrait of Mina Harker (1931 film portrayal, public-domain trailer frame)", imageCredit: "Screenshot from \"Internet Archive\" of the trailer for Dracula (1931) — Dracula (1931) trailer - Mina Seward.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 38%" },
    'umbral-court-dorian-gray': { bio: "Wilde's beautiful youth who sells his aging soul to a portrait. The canvas ages; the man stays unmarked and rots inside.", imageAlt: "Dossier portrait of Dorian Gray, The Unmarked Portrait", imageCredit: "Oscar Wilde — Wilde - Le portrait de Dorian Gray (trad. Jaloux), 1928 - image-361.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'umbral-court-the-gargoyle': { bio: "Stone watcher of gothic churches, demon carved to frighten demons away. It has watched marriages, plagues and sieges without moving.", imageAlt: "Dossier portrait of The Gargoyle, The Stone Watcher", imageCredit: "Gargouille4.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "75% 45%" },
    'umbral-court-carmilla': { bio: "Le Fanu's vampire lady who seduces, befriends and feeds upon her victims under the mask of intimacy. The velvet fang.", imageAlt: "Dossier portrait of Carmilla, The Velvet Fang", imageCredit: "David Henry Friston — Friston, Carmilla (Laura in bed).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'umbral-court-the-black-cat': { bio: "Poe's narrator hangs his beloved cat Pluto, then a second, twin-marked cat takes its place. Guilt with yellow eyes watches from the wall.", imageAlt: "Dossier portrait of The Black Cat, The Bad Omen", imageCredit: "Aubrey Beardsley (1872 - 1898) — Aubrey Beardsley - Edgar Poe 2.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'umbral-court-the-alchemist': { bio: "Medieval adept grinding lead into gold and into poison, same laboratory, same furnace. Every transmutation is a wager with matter.", imageAlt: "Dossier portrait of The Alchemist, The Lead Hand", imageCredit: "Cornelis Pietersz Bega — Cornelis Bega - The Alchemist - 84.PB.56 - J. Paul Getty Museum.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'umbral-court-dr-seward': { bio: "Dr John Seward, asylum director who keeps Renfield's diary and loves Mina from a careful distance. He records madness like weather.", imageAlt: "Dossier image for Dr Seward: a Victorian physician keeping vigil (Luke Fildes, The Doctor, 1891)", imageCredit: "Luke Fildes — Luke Fildes (1891) The Doctor.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "55% 45%" },
    'umbral-court-the-headless-horseman': { bio: "Irving's Hessian ghost of Sleepy Hollow who rides for a lost head and a living skull to throw. Ichabod Crane never stood a chance.", imageAlt: "Dossier portrait of The Headless Horseman, The Hollow Rider", imageCredit: "F.O.C. Darley — Ichabods chase.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'umbral-court-the-white-lady': { bio: "Mourning apparition of European castles and crossroads, bride or widow in white who warns, lures or grieves. Every manor keeps one.", imageAlt: "Dossier portrait of The White Lady, The Mourning Veil", imageCredit: "Ludwig Pietsch — Das festliche Jahr img021 Frau Holle (Perchta).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'umbral-court-the-phantom': { bio: "Leroux's Opera Ghost, deformed musical genius living beneath Paris in a house of mirrors and music. He composes for Christine and kills for her.", imageAlt: "Dossier portrait of The Phantom, The Opera Ghost", imageCredit: "André Castaigne — André Castaigne - The Phantom of the Opera - A head of fire came toward them.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'umbral-court-the-flying-dutchman': { bio: "Cursed captain condemned to sail until Judgment Day, whose ship appears in storms as an omen. The deathless keel that never docks.", imageAlt: "Dossier portrait of The Flying Dutchman, The Deathless Keel", imageCredit: "Albert Pinkham Ryder — Flying Dutchman, the.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'umbral-court-will-o-the-wisp': { bio: "Marsh light that lures travelers off safe paths with a lantern's promise. It dances precisely where the bog is deepest.", imageAlt: "Dossier portrait of Will-o'-the-Wisp, The Lantern Liar", imageCredit: "George Catlin — Ignis fatuus - zurumati.PNG", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'umbral-court-the-erlking': { bio: "Goethe's elf-king who rides through the night calling a feverish child with promises of games. His daughters will laugh your son away.", imageAlt: "Dossier portrait of The Erlking, Lord of the Last Breath", imageCredit: "Moritz von Schwind — Moritz von Schwind - Der Erlkönig - 615 - Österreichische Galerie Belvedere.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'umbral-court-the-weird-sisters': { bio: "Macbeth's three witches on the heath, fair and foul, dealing in prophecy that hollows the men who believe it. Doom in triplets.", imageAlt: "Dossier portrait of The Weird Sisters, The Threefold Doom", imageCredit: "Henry Fuseli — Henry Fuseli (1741-1825) - 'Macbeth', Act I, Scene 3, the Weird Sisters - STRPG-A, 1993.49 - Royal Shakespeare Theatre.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'umbral-court-rumpelstiltskin': { bio: "Grimm's little man who spins straw into gold for a miller's daughter, at prices only mothers fear to pay. Names are locks; he holds the key.", imageAlt: "Dossier portrait of Rumpelstiltskin, The Name Thief", imageCredit: "Otto Ubbelohde — Otto Ubbelohde - Rumpelstilzchen.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'umbral-court-the-beast-of-g-vaudan': { bio: "Terror of 1764-67 that mauled hundreds in Gevaudan before being shot amid tales of armor and sorcery. The red maw France never solved.", imageAlt: "Dossier portrait of The Beast of Gévaudan, The Red Maw", imageCredit: "François Fabre — Fabre, La bête du Gévaudan, Floury, 1930, p166.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'umbral-court-the-siren': { bio: "Greek bird-women whose song wrecked ships on the rocks, answered finally by Orpheus' lyre and Odysseus' wax. The false relic is their music.", imageAlt: "Dossier portrait of The Siren, The False Relic", imageCredit: "Johann Heinrich Wilhelm Tischbein — Odysseus und die Sirenen (Tischbein).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'umbral-court-black-shuck': { bio: "English hellhound of churchyards and storm beaches, a black dog with burning eyes seen before deaths and disasters. Bungay's bells rang for him.", imageAlt: "Dossier portrait of Black Shuck, The Churchyard Beast", imageCredit: "Abraham Fleming — A Staunge and terrible Wunder.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 55%" },
    'umbral-court-the-banshee': { bio: "Irish spirit whose wail announces a death in the family before the news arrives. Many mouths, one warning.", imageAlt: "Dossier portrait of The Banshee, Many Mouths", imageCredit: "W.H. Brooke — Banshee.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'umbral-court-the-bogeyman': { bio: "Nursery terror used to frighten children into obedience, centuries older than the warnings he enforces. He is whatever the dark keeps.", imageAlt: "Dossier portrait of The Bogeyman, The Doorway Fear", imageCredit: "Francisco Goya — Brooklyn Museum - Here Comes the Bogey-Man (Que viene el Coco) - Francisco de Goya y Lucientes crop.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-captain-nemo': { bio: "Verne's Captain Nemo, exiled prince-engineer commanding the Nautilus and a private war on empire. The ocean's sovereign without a flag.", imageAlt: "Dossier portrait of Captain Nemo, The Nautilus Edge", imageCredit: "Alphonse de Neuville / Henri Théophile Hildibrand — 20000 Nemo Aronnax plans.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "45% 40%" },
    'starfall-frontier-professor-challenger': { bio: "Doyle's Professor Challenger, booming naturalist who led the expedition to Maple White Land and returned with pterodactyls. Science at full volume.", imageAlt: "Dossier portrait of Professor Challenger, The Lost World Bulwark", imageCredit: "Joseph Clement Coll — Joseph Clement Coll - Challenger.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-dr-pierre-aronnax': { bio: "Verne's Professor Aronnax, marine biologist dragged aboard the Nautilus as prisoner-guest. He catalogs wonders while plotting escape.", imageAlt: "Dossier portrait of Dr. Pierre Aronnax, The Deep Naturalist", imageCredit: "Alphonse de Neuville / Édouard Riou — 20000 squid Nautilus viewbay.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-cyrano-de-bergerac': { bio: "Rostand's Gascon cadet with the impossible nose, poet and duelist who writes love letters for another man. The blade is a pen; the pen cuts deeper.", imageAlt: "Dossier portrait of Cyrano de Bergerac, The Blade Poet", imageCredit: "Cyrano de Bergerac.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'starfall-frontier-baron-munchausen': { bio: "Raspe's Baron, teller of cannonball rides and lunar voyages in perfect deadpan. Every impossible shot is reported as routine.", imageAlt: "Dossier portrait of Baron Munchausen, The Impossible Shot", imageCredit: "Gustave Doré — Dore-munchausen-illustration.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-ned-land': { bio: "Verne's Canadian harpooner aboard the Nautilus, longing for land and plotting against Nemo's underwater empire. The harpoon wall.", imageAlt: "Dossier portrait of Ned Land, The Harpoon Wall", imageCredit: "Henri Théophile Hildibrand — 'Twenty Thousand Leagues Under the Sea' by Neuville and Riou 035.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "45% 40%" },
    'starfall-frontier-the-time-traveller': { bio: "Wells' unnamed inventor who rides his machine to 802,701 AD and finds humanity split into Eloi prey and Morlock predators. The fourth dimension is a warning.", imageAlt: "Dossier portrait of The Time Traveller, The Fourth Dimension", imageCredit: "Norman Saunders (1907-1989) — The Time Machine by Norman Saunders.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "35% 45%" },
    'starfall-frontier-hans-pfaall': { bio: "Poe's Rotterdam balloonist who flies to the Moon to escape his creditors and reports its inhabitants with a straight face. Fraud as frontier.", imageAlt: "Dossier portrait of Hans Pfaall, The Balloon Gunner", imageCredit: "Balloon-Hoax.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-lemuel-gulliver': { bio: "Swift's surgeon-traveler shipwrecked among giants, tiny men, floating islands and rational horses. Every voyage unmakes the traveler.", imageAlt: "Dossier portrait of Lemuel Gulliver, The Giant Guest", imageCredit: "Richard Redgrave — Szene aus Gulliver's Reisen - Gulliver in Brobdingnag.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-phileas-fogg': { bio: "Verne's imperturbable Englishman who wagers he can circle the world in eighty days and nearly loses to the date line. The clockwork wager.", imageAlt: "Dossier portrait of Phileas Fogg, The Clockwork Wager", imageCredit: "Meyer, Henri (1841-1899). Dessinateur du modèle — Le tour du monde en 80 jours, deuxième série comprenant tous les tableaux de la pièce - 1.", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-dr-cavor': { bio: "Wells' Dr Cavor, physicist dragged to the Moon in a gravity-shielded sphere and stranded among the Selenites. The envoy who cannot come home.", imageAlt: "Dossier portrait of Dr. Cavor, The Selenite Envoy", imageCredit: "Claude Allin Shepperson — The First Men In The Moon by Claude Shepperson 07.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-robur-the-conqueror': { bio: "Verne's aerial pirate king who steals the world's greatest engineers to prove his Albatross airship superior to every navy. The sky tyrant.", imageAlt: "Dossier portrait of Robur the Conqueror, The Sky Tyrant", imageCredit: "Léon Benett — 'Robur the Conqueror' by Léon Benett 48.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-sinbad': { bio: "Sailor of the Arabian Nights whose seven voyages defied roc, cyclops and the valley of diamonds. Luck is his true cargo.", imageAlt: "Dossier portrait of Sinbad, The Seven Voyages", imageCredit: "René Bull — Sinbad 1.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-weena': { bio: "Wells' frail Eloi child of the far future, rescued by the Time Traveller and carried toward a doomsday he cannot prevent. The future witness.", imageAlt: "Dossier portrait of Weena, The Future Witness", imageCredit: "Norman Saunders (1907-1989) — The Time Machine by Norman Saunders.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "68% 45%" },
    'starfall-frontier-the-selenite': { bio: "Wells' insectoid moon-dwellers who farm, think and tunnel in a vast lunar interior, ruled by the Grand Lunar's brain. The Moon Diver civilization.", imageAlt: "Dossier portrait of The Selenite, The Moon Diver", imageCredit: "Claude Allin Shepperson — First Men in the Moon (1901) fp322.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-the-grand-lunar': { bio: "The moon's central brain in a glass dome, keeper of Selenite knowledge who interrogates Cavor and Bedfort as specimens. Devourer of orbits, fed on minds.", imageAlt: "Dossier portrait of The Grand Lunar, Devourer of Orbits", imageCredit: "Claude Allin Shepperson — The First Men In The Moon by Claude Shepperson 12.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-the-cyclops': { bio: "Homer's Polyphemus, shepherd-giant blinded by Odysseus' burning stake under the name Nobody. The one-eyed wall of the Odyssey.", imageAlt: "Dossier portrait of The Cyclops, The One-Eyed Wall", imageCredit: "Arnold Böcklin — Arnold Böcklin - Odysseus und Polyphemus (1896).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "55% 40%" },
    'starfall-frontier-the-old-man-of-the-sea': { bio: "Sinbad's rider who clamps his legs around the sailor's neck and will not dismount until wine loosens him. The unshakeable burden.", imageAlt: "Dossier portrait of The Old Man of the Sea, The Unshakable Burden", imageCredit: "Virginia Frances Sterrett — Sterret-Sindbad-5thVoyage.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-the-roc': { bio: "Arabian Nights' mountain-sized bird whose egg is a house and whose chicks carry off elephants. The killing vector from the sky.", imageAlt: "Dossier portrait of The Roc, The Killing Vector", imageCredit: "John D. Batten — Fairy tales from the Arabian nights - Batten illustration facing page 222.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-the-selenite-queen': { bio: "Wells' lunar sovereign broadcast through the moon's depths as a signal of obedience. The queen is less a person than a transmission.", imageAlt: "Dossier portrait of The Selenite Queen, The Broadcast Plague", imageCredit: "Claude Allin Shepperson — First Men in the Moon (1901) fp130.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'starfall-frontier-the-lilliputian-emperor': { bio: "Swift's potentate of Lilliput, six inches tall and convinced his empire spans the world. Gulliver becomes his warship, entertainment and threat.", imageAlt: "Dossier portrait of The Lilliputian Emperor, The Thousand Threads", imageCredit: "The Punishment inflicted on Lemuel Gulliver (BM 1861,0413.502 1).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'starfall-frontier-the-morlock': { bio: "Wells' blind underground herd who farm the gentle Eloi as livestock in the year 802,701. Humanity's other half, teeth in the dark.", imageAlt: "Dossier portrait of The Morlock, The Underworld Herd", imageCredit: "Virgil Finlay — The Time Machine by Virgil Finlay 1.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'starfall-frontier-the-vril-ya': { bio: "Bulwer-Lytton's Vril-ya, subterranean master race wielding vril energy who guard their hidden choir-world from surface corruption. Utopia with a death ray.", imageAlt: "Dossier portrait of The Vril-ya, The Hidden Choir", imageCredit: "Vril-ya bazaar illustration.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'wildroot-king-arthur': { bio: "Once and future king of Britain, sword-drawn founder of Camelot whose return is prophesied. The line that never quite breaks.", imageAlt: "Dossier portrait of King Arthur, The Once and Future Line", imageCredit: "Portrait équestre du roi Arthur - MS Clairambault 1312.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'wildroot-merlin': { bio: "Backward prophet who lives time in reverse, engineers Arthur's birth and vanishes into Viviane's keeping. He knows every ending first.", imageAlt: "Dossier portrait of Merlin, The Backward Prophet", imageCredit: "Edward Burne-Jones — The Beguiling of Merlin by Edward Burne-Jones.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "40% 40%" },
    'wildroot-beowulf': { bio: "Geatish hero who kills Grendel, Grendel's mother and finally the dragon, dying of the dragon's wound. The monster's end, bought dearly.", imageAlt: "Dossier portrait of Beowulf, The Monster's End", imageCredit: "J. R. Skelton — Beowulf and the dragon.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'wildroot-robin-hood': { bio: "Greenwood outlaw who robs the rich, aims true and answers to no sheriff. The volley that never misses.", imageAlt: "Dossier portrait of Robin Hood, The Greenwood Volley", imageCredit: "Howard Pyle — Robin Hood (Howard Pyle) p70.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'wildroot-the-green-knight': { bio: "Gawain's tester in the Christmas game, who offers his neck to the axe and survives his own beheading. The unbroken oath walks.", imageAlt: "Dossier portrait of The Green Knight, The Unbroken Oath", imageCredit: "Anonymous artist. The surviving manuscript is a copy. — Sir Gawain and the Green Knight, from Pearl Manuscript.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'wildroot-anansi': { bio: "Akan trickster spider who bought the Sky God's stories with hornets, a python and a leopard. Storytelling itself is his theft.", imageAlt: "Dossier portrait of Anansi, The Story Weaver", imageCredit: "Pamela Colman Smith — Anansi-19.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'wildroot-jack-the-giant-killer': { bio: "Cornish boy-hero who slew giants with wit, a magic sword and stolen treasures. Small slayer, giant reputation.", imageAlt: "Dossier portrait of Jack the Giant Killer, The Small Slayer", imageCredit: "Harold Robert Millar — The diamond fairy book - illustration p165.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "45% 40%" },
    'wildroot-the-brownie': { bio: "Scottish hearth helper who does chores by night for bowls of cream, and leaves forever if thanked or paid. Gratitude is poison to him.", imageAlt: "Dossier portrait of The Brownie, The Hearth Helper", imageCredit: "Alice B Woodward — Illustration of a brownie by Alice B Woodward.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'wildroot-baba-yaga': { bio: "Slavic witch of the hut on chicken legs, who grinds bones and tests heroes at her fence. Vasilisa's fairy godmother with a mortar for a vehicle.", imageAlt: "Dossier portrait of Baba Yaga, The Hut on Bones", imageCredit: "Ivan Bilibin — Ivan Bilibin - baba-yaga-illustration-for-the-fairy-tale-vasilisa-the-beautiful-19002.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'wildroot-john-barleycorn': { bio: "Personified barley, murdered yearly into beer and resurrected in every harvest song. The harvest king dies so the village can drink.", imageAlt: "Dossier portrait of John Barleycorn, The Harvest King", imageCredit: "Ralph Barton — Masked criminal at the grave of John Barleycorn cph.3b52743.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "45% 40%" },
    'wildroot-the-lady-of-the-lake': { bio: "Arthurian lake lady who gives Excalibur to Arthur and raises Lancelot beneath her waters. The water's gift is never free.", imageAlt: "Dossier portrait of The Lady of the Lake, The Water's Gift", imageCredit: "Walter Crane — CRANE King Arthur asks the lady of the lake for the sword Excalibur.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'wildroot-c-chulainn': { bio: "Irish warp-spasm hero who ties himself to a standing stone to die upright, ravens landing as he falls. Ireland's Achilles, more terrible.", imageAlt: "Dossier portrait of Cú Chulainn, The Warp-Spasm", imageCredit: "Stephen Reid — Cuchulainn's death, illustration by Stephen Reid 1904.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'wildroot-william-tell': { bio: "Swiss crossbowman forced to shoot an apple off his son's head, who then takes up arms against the bailiff. The shot that founded a confederation.", imageAlt: "Dossier portrait of William Tell, The Apple Shot", imageCredit: "Henry Inman — William Charles Macready as William Tell MET ap06.195.jpg", imageSource: "Wikimedia Commons", imageLicense: "CC0", focal: "50% 35%" },
    'wildroot-hua-mulan': { bio: "Ballad heroine who takes her father's place in the army disguised as a son, serving twelve years undetected. The hidden general.", imageAlt: "Dossier portrait of Hua Mulan, The Hidden General", imageCredit: "Mulan, 18th century, ink and colors on silk.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'wildroot-the-green-man': { bio: "Leaf-covered spirit of woods and spring, carved in churches and staring from every forest. Vegetation wearing a man's face.", imageAlt: "Dossier portrait of The Green Man, The Living Grove", imageCredit: "No machine-readable author provided. SiGarb assumed (based on copyright claims). — Green Man carving.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'wildroot-morgan-le-fay': { bio: "Arthur's half-sister, enchantress of Avalon who plots against Camelot with potions, queens and patience. Crown of thorns, mind of a sovereign.", imageAlt: "Dossier portrait of Morgan le Fay, The Crown of Thorns", imageCredit: "Frederick Sandys — Sandys, Frederick - Morgan le Fay.JPG", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'wildroot-the-black-knight': { bio: "Arthurian challenger in black armor who fights without yielding and will not name himself. The broken oath made flesh.", imageAlt: "Dossier portrait of The Black Knight, The Broken Oath", imageCredit: "Giovanni Battista Moroni — Giovanni Battista Moroni - The Black Knight (detail) - WGA16248.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 35%" },
    'wildroot-titania': { bio: "Shakespeare's fairy queen wronged by Oberon with a love potion, crowned in roses and quarrels. The moonlit court is her battlefield.", imageAlt: "Dossier portrait of Titania, The Fairy Queen", imageCredit: "Joseph Noel Paton — Sir Joseph Noel Paton - The Quarrel of Oberon and Titania - Google Art Project 2.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'wildroot-the-giant': { bio: "The hill giant of Jack's tale, whose castle in the clouds hoards stolen gold and travelers' bones. Fee-fi-fo-fum is a dinner bell.", imageAlt: "Dossier portrait of The Giant, The Hill Walker", imageCredit: "Arthur Rackham — Jack and the Beanstalk Giant - Project Gutenberg eText 17034.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "45% 40%" },
    'wildroot-the-big-bad-wolf': { bio: "Fairy tale predator of pigs, goats and grandmothers, outwitted finally by a hunter's scissors or a brick house. The hungry oath.", imageAlt: "Dossier portrait of The Big Bad Wolf, The Hungry Oath", imageCredit: "Clara Doty Bates — Queerie Queers - Three Little Pigs 003.png", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'wildroot-the-firebird': { bio: "Slavic wonder-bird whose single feather lights a kingdom, hunted by Tsarevich Ivan through Baba Yaga's trials. Every capture costs a quest.", imageAlt: "Dossier portrait of The Firebird, The Burning Feather", imageCredit: "Ivan Bilibin — Ivan Bilibin - prince-ivan-and-the-firebird-illustration-for-the-russian-fairy-story-the-firebird-1901.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" },
    'wildroot-the-sea-witch': { bio: "Andersen's witch in the deep who trades a mermaid's voice for legs and knife-pain. Every favour takes something.", imageAlt: "Dossier portrait of The Sea Witch, The Tide Bargain", imageCredit: "Harry Clarke — 'I know what you want' said the sea witch.jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 45%" },
    'wildroot-the-ogre': { bio: "Fairy tale man-eater of Puss in Boots and a hundred chapbooks, rich, stupid and always outwitted by small clever things. The bridge toll.", imageAlt: "Dossier portrait of The Ogre, The Bridge Toll", imageCredit: "Gustave Doré — Puss in Boots (136548447).jpg", imageSource: "Wikimedia Commons", imageLicense: "Public domain", focal: "50% 40%" }
  };

  REALMS.forEach(function (realm) {
    realm.warriors.concat(realm.villains).forEach(function (char) {
      var meta = PORTRAIT_META_BY_ID[char.id];
      if (!meta) return;
      char.bio = meta.bio || '';
      char.image = meta.imageCredit ? 'assets/portraits/' + char.id + '.webp' : '';
      char.imageAlt = meta.imageAlt || 'Dossier portrait of ' + char.name;
      char.imageCredit = meta.imageCredit || 'RIFTBOUND pilot dossier plate';
      char.imageSource = meta.imageSource || 'Local pilot asset — replaceable with generated portrait batch';
      char.imageLicense = meta.imageLicense || 'Original project asset';
      char.focal = meta.focal || '50% 28%';
    });
  });


  var RIVALRIES = [
    { a: 'neon-verge-dr-john-watson', b: 'neon-verge-professor-moriarty', type: 'lane', label: 'The Steady Hand vs the Napoleon of Crime', taunt: 'Watson has read the case before. Moriarty wrote it.' },
    { a: 'neon-verge-mr-hyde', b: 'neon-verge-bill-sikes', type: 'lane', label: 'Two Terrors of London', taunt: 'Fogg streets, no gentlemen here.' },
    { a: 'ashen-blade-miyamoto-musashi', b: 'ashen-blade-sasaki-kojiro', type: 'lane', label: 'The Duel at Ganryu', taunt: 'The Turning Swallow meets the Two-Sword Saint.' },
    { a: 'ashen-blade-susanoo', b: 'ashen-blade-yamata-no-orochi', type: 'lane', label: 'The Storm and the Eight Heads', taunt: 'Susanoo won this fight a thousand years ago.' },
    { a: 'godfall-athena', b: 'godfall-medusa', type: 'lane', label: 'The Curse Comes Home', taunt: 'Athena set that gaze on her own shield.' },
    { a: 'godfall-odin', b: 'godfall-fenrir', type: 'lane', label: 'The Doomed Binding', taunt: 'Fenrir breaks every chain. Even this one.' },
    { a: 'umbral-court-dr-seward', b: 'umbral-court-the-banshee', type: 'lane', label: 'The Keeper and the Wail', taunt: 'Seward journals the sound before it fades.' },
    { a: 'starfall-frontier-the-time-traveller', b: 'starfall-frontier-the-morlock', type: 'lane', label: 'Prey and Predator', taunt: 'The year 802,701 is watching.' },
    { a: 'starfall-frontier-lemuel-gulliver', b: 'starfall-frontier-the-lilliputian-emperor', type: 'lane', label: 'The Giant Guest', taunt: 'Six inches tall, and entirely convinced.' },
    { a: 'wildroot-king-arthur', b: 'wildroot-morgan-le-fay', type: 'lane', label: 'The Crown and the Thorn', taunt: 'Morgan le Fay has waited long enough.' },
    { a: 'wildroot-jack-the-giant-killer', b: 'wildroot-the-giant', type: 'lane', label: 'The Small Slayer', taunt: 'Fee-fi-fo-fum. Jack remembers.' },
    { a: 'umbral-court-van-helsing', b: 'umbral-court-dracula', type: 'squad', label: 'Unholy Alliance', taunt: 'The hunter guards the hunted. Neither blinks.' },
    { a: 'neon-verge-ada-lovelace', b: 'neon-verge-nikola-tesla', type: 'squad', label: 'Engines of Tomorrow', taunt: 'Algorithms and alternating currents, side by side.' },
    { a: 'godfall-athena', b: 'godfall-ares', type: 'squad', label: 'Strategy and Bloodlust', taunt: 'Athena aims. Ares does not argue.' },
    { a: 'starfall-frontier-captain-nemo', b: 'starfall-frontier-dr-pierre-aronnax', type: 'squad', label: 'The Nautilus Pair', taunt: 'Captain and naturalist. Prisoner and guest.' },
    { a: 'wildroot-robin-hood', b: 'wildroot-william-tell', type: 'squad', label: 'Master Archers', taunt: 'Two legends, one apple between them.' }
  ];

  window.GAME_DATA = {
    ROLE_IDS: ROLE_IDS,
    ROLE_INFO: ROLE_INFO,
    ARCHETYPES: ARCHETYPES,
    RARITIES: RARITIES,
    RARITY_BY_ID: RARITY_BY_ID,
    TIERS: TIERS,
    TIER_BY_ID: TIER_BY_ID,
    FLEX: FLEX,
    RIVALRIES: RIVALRIES,
    OVR_WEIGHTS: OVR_WEIGHTS,
    REALMS: REALMS,
    calcOvr: calcOvr,
    slug: slug,
    monogram: monogram
  };
})();
