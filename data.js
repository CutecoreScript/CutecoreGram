/* ============ CutecoreGram · база NFT, юзернеймов и номеров ============ */
window.CUTECORE_ITEMS = {
  /* ---------- 40 NFT-подарков ---------- */
  nft_gifts: [
    // Common / Uncommon
    { id: "hanging_star",   name: "Hanging Star",   emoji: "⭐️", rarity: "common",   price: { stars: 5000,  grams: 0 } },
    { id: "plush_pepe",     name: "Plush Pepe",     emoji: "🐸", rarity: "uncommon", price: { stars: 25000, grams: 0 } },
    { id: "durovs_cap",     name: "Durov's Cap",    emoji: "🧢", rarity: "rare",     price: { stars: 50000, grams: 0 } },
    { id: "astral_shard",   name: "Astral Shard",   emoji: "💠", rarity: "rare",     price: { stars: 10000, grams: 0 } },
    { id: "precious_peach", name: "Precious Peach", emoji: "🍑", rarity: "uncommon", price: { stars: 15000, grams: 0 } },
    { id: "vintage_cigar",  name: "Vintage Cigar",  emoji: "🚬", rarity: "rare",     price: { stars: 20000, grams: 0 } },
    { id: "perfume_bottle", name: "Perfume Bottle", emoji: "🧴", rarity: "uncommon", price: { stars: 12000, grams: 0 } },
    { id: "eternal_rose",   name: "Eternal Rose",   emoji: "🌹", rarity: "rare",     price: { stars: 18000, grams: 0 } },
    { id: "toy_bear",       name: "Toy Bear",       emoji: "🧸", rarity: "common",   price: { stars: 8000,  grams: 0 } },
    { id: "diamond_ring",   name: "Diamond Ring",   emoji: "💎", rarity: "epic",     price: { stars: 0,     grams: 30000 } },
    { id: "crystal_ball",   name: "Crystal Ball",   emoji: "🔮", rarity: "rare",     price: { stars: 22000, grams: 0 } },
    { id: "magic_potion",   name: "Magic Potion",   emoji: "🧪", rarity: "uncommon", price: { stars: 14000, grams: 0 } },
    { id: "kissed_frog",    name: "Kissed Frog",    emoji: "🐸", rarity: "rare",     price: { stars: 16000, grams: 0 } },
    { id: "genie_lamp",     name: "Genie Lamp",     emoji: "🪔", rarity: "epic",     price: { stars: 40000, grams: 0 } },
    { id: "heart_locket",   name: "Heart Locket",   emoji: "💝", rarity: "uncommon", price: { stars: 10000, grams: 0 } },
    { id: "teddy_bear",     name: "Teddy Bear",     emoji: "🧸", rarity: "common",   price: { stars: 9000,  grams: 0 } },
    { id: "golden_bell",    name: "Golden Bell",    emoji: "🔔", rarity: "rare",     price: { stars: 35000, grams: 0 } },
    { id: "snow_globe",     name: "Snow Globe",     emoji: "🌨️", rarity: "rare",    price: { stars: 28000, grams: 0 } },
    { id: "love_letter",    name: "Love Letter",    emoji: "💌", rarity: "uncommon", price: { stars: 11000, grams: 0 } },
    { id: "sakura_branch",  name: "Sakura Branch",  emoji: "🌸", rarity: "rare",     price: { stars: 13000, grams: 0 } },
    { id: "fireworks",      name: "Fireworks",      emoji: "🎆", rarity: "rare",     price: { stars: 25000, grams: 0 } },
    { id: "cupcake",        name: "Cupcake",        emoji: "🧁", rarity: "common",   price: { stars: 6000,  grams: 0 } },
    { id: "chocolate_box",  name: "Chocolate Box",  emoji: "🍫", rarity: "uncommon", price: { stars: 15000, grams: 0 } },
    { id: "moon_stone",     name: "Moon Stone",     emoji: "🌙", rarity: "epic",     price: { stars: 45000, grams: 0 } },
    { id: "sunflower",      name: "Sunflower",      emoji: "🌻", rarity: "common",   price: { stars: 7000,  grams: 0 } },
    { id: "rainbow_unicorn",name: "Rainbow Unicorn",emoji: "🦄", rarity: "epic",     price: { stars: 60000, grams: 0 } },
    { id: "lucky_clover",   name: "Lucky Clover",   emoji: "🍀", rarity: "uncommon", price: { stars: 9500,  grams: 0 } },
    { id: "shooting_star",  name: "Shooting Star",  emoji: "🌠", rarity: "epic",     price: { stars: 50000, grams: 0 } },
    { id: "golden_crown",   name: "Golden Crown",   emoji: "👑", rarity: "legendary",price: { stars: 0,     grams: 80000 } },
    { id: "angel_wings",    name: "Angel Wings",    emoji: "🪽", rarity: "legendary",price: { stars: 70000, grams: 0 } },
    { id: "phoenix_feather",name: "Phoenix Feather",emoji: "🔥", rarity: "legendary",price: { stars: 65000, grams: 0 } },
    { id: "pirate_ship",    name: "Pirate Ship",    emoji: "🏴‍☠️", rarity: "epic",   price: { stars: 55000, grams: 0 } },
    { id: "royal_ring",     name: "Royal Ring",     emoji: "💍", rarity: "legendary",price: { stars: 0,     grams: 90000 } },
    { id: "star_crystal",   name: "Star Crystal",   emoji: "🔷", rarity: "epic",     price: { stars: 40000, grams: 0 } },
    { id: "beauty_case",    name: "Beauty Case",    emoji: "💄", rarity: "rare",     price: { stars: 30000, grams: 0 } },
    { id: "space_rocket",   name: "Space Rocket",   emoji: "🚀", rarity: "epic",     price: { stars: 35000, grams: 0 } },
    { id: "galaxy_orb",     name: "Galaxy Orb",     emoji: "🌌", rarity: "legendary",price: { stars: 120000,grams: 0 } },
    { id: "time_machine",   name: "Time Machine",   emoji: "⏳", rarity: "legendary",price: { stars: 200000,grams: 0 } },
    { id: "celestial_crown",name: "Celestial Crown",emoji: "👑", rarity: "mythic",   price: { stars: 1000000000, grams: 0 } },
    { id: "infinity_diamond",name:"Infinity Diamond",emoji:"💎",rarity: "mythic",    price: { stars: 0,     grams: 999999999 } }
  ],

  /* ---------- 30 NFT-юзернеймов ---------- */
  usernames: [
    { id: "u:angel",    name: "@angel",    rarity: "rare",      price: { stars: 50000,  grams: 0 } },
    { id: "u:cute",     name: "@cute",     rarity: "rare",      price: { stars: 40000,  grams: 0 } },
    { id: "u:god",      name: "@god",      rarity: "legendary", price: { stars: 500000, grams: 0 } },
    { id: "u:king",     name: "@king",     rarity: "legendary", price: { stars: 400000, grams: 0 } },
    { id: "u:queen",    name: "@queen",    rarity: "legendary", price: { stars: 400000, grams: 0 } },
    { id: "u:love",     name: "@love",     rarity: "epic",      price: { stars: 150000, grams: 0 } },
    { id: "u:baby",     name: "@baby",     rarity: "epic",      price: { stars: 120000, grams: 0 } },
    { id: "u:rich",     name: "@rich",     rarity: "legendary", price: { stars: 300000, grams: 0 } },
    { id: "u:boss",     name: "@boss",     rarity: "epic",      price: { stars: 180000, grams: 0 } },
    { id: "u:star",     name: "@star",     rarity: "rare",      price: { stars: 60000,  grams: 0 } },
    { id: "u:moon",     name: "@moon",     rarity: "rare",      price: { stars: 55000,  grams: 0 } },
    { id: "u:sun",      name: "@sun",      rarity: "rare",      price: { stars: 55000,  grams: 0 } },
    { id: "u:devil",    name: "@devil",    rarity: "epic",      price: { stars: 200000, grams: 0 } },
    { id: "u:hero",     name: "@hero",     rarity: "epic",      price: { stars: 140000, grams: 0 } },
    { id: "u:legend",   name: "@legend",   rarity: "legendary", price: { stars: 600000, grams: 0 } },
    { id: "u:magic",    name: "@magic",    rarity: "epic",      price: { stars: 130000, grams: 0 } },
    { id: "u:dream",    name: "@dream",    rarity: "rare",      price: { stars: 70000,  grams: 0 } },
    { id: "u:vip",      name: "@vip",      rarity: "epic",      price: { stars: 250000, grams: 0 } },
    { id: "u:top",      name: "@top",      rarity: "epic",      price: { stars: 160000, grams: 0 } },
    { id: "u:best",     name: "@best",     rarity: "epic",      price: { stars: 170000, grams: 0 } },
    { id: "u:wolf",     name: "@wolf",     rarity: "rare",      price: { stars: 80000,  grams: 0 } },
    { id: "u:tiger",    name: "@tiger",    rarity: "rare",      price: { stars: 85000,  grams: 0 } },
    { id: "u:dragon",   name: "@dragon",   rarity: "epic",      price: { stars: 220000, grams: 0 } },
    { id: "u:phoenix",  name: "@phoenix",  rarity: "legendary", price: { stars: 500000, grams: 0 } },
    { id: "u:ghost",    name: "@ghost",    rarity: "rare",      price: { stars: 65000,  grams: 0 } },
    { id: "u:ninja",    name: "@ninja",    rarity: "epic",      price: { stars: 120000, grams: 0 } },
    { id: "u:samurai",  name: "@samurai",  rarity: "epic",      price: { stars: 145000, grams: 0 } },
    { id: "u:prince",   name: "@prince",   rarity: "legendary", price: { stars: 350000, grams: 0 } },
    { id: "u:princess", name: "@princess", rarity: "legendary", price: { stars: 350000, grams: 0 } },
    { id: "u:royal",    name: "@royal",    rarity: "legendary", price: { stars: 750000, grams: 0 } }
  ],

  /* ---------- 20 элитных анонимных NFT-номеров ---------- */
  phones: [
    { id: "p:0001", number: "+888 0000 0001", rarity: "elite", price: { stars: 0, grams: 1000 } },
    { id: "p:0007", number: "+888 0000 0007", rarity: "elite", price: { stars: 0, grams: 1500 } },
    { id: "p:0013", number: "+888 0000 0013", rarity: "elite", price: { stars: 0, grams: 1800 } },
    { id: "p:0088", number: "+888 0000 0088", rarity: "elite", price: { stars: 0, grams: 2500 } },
    { id: "p:0099", number: "+888 0000 0099", rarity: "elite", price: { stars: 0, grams: 2500 } },
    { id: "p:0888", number: "+888 0000 0888", rarity: "elite", price: { stars: 0, grams: 3500 } },
    { id: "p:1234", number: "+888 1234 5678", rarity: "elite", price: { stars: 0, grams: 3000 } },
    { id: "p:4321", number: "+888 4321 8765", rarity: "elite", price: { stars: 0, grams: 3000 } },
    { id: "p:1111", number: "+888 1111 1111", rarity: "elite", price: { stars: 0, grams: 4000 } },
    { id: "p:2222", number: "+888 2222 2222", rarity: "elite", price: { stars: 0, grams: 4000 } },
    { id: "p:3333", number: "+888 3333 3333", rarity: "elite", price: { stars: 0, grams: 4500 } },
    { id: "p:4444", number: "+888 4444 4444", rarity: "elite", price: { stars: 0, grams: 5000 } },
    { id: "p:5555", number: "+888 5555 5555", rarity: "elite", price: { stars: 0, grams: 5000 } },
    { id: "p:6666", number: "+888 6666 6666", rarity: "elite", price: { stars: 0, grams: 6000 } },
    { id: "p:7777", number: "+888 7777 7777", rarity: "elite", price: { stars: 0, grams: 8000 } },
    { id: "p:8888", number: "+888 8888 8888", rarity: "elite", price: { stars: 0, grams: 10000 } },
    { id: "p:9999", number: "+888 9999 9999", rarity: "elite", price: { stars: 0, grams: 10000 } },
    { id: "p:b1",   number: "+800 555 55 55", rarity: "elite", price: { stars: 0, grams: 7000 } },
    { id: "p:b2",   number: "+800 777 77 77", rarity: "elite", price: { stars: 0, grams: 7500 } },
    { id: "p:b3",   number: "+800 888 88 88", rarity: "elite", price: { stars: 0, grams: 9000 } }
  ]
};

/* Хелпер поиска предмета по id */
window.CG_findItem = function (id) {
  const D = window.CUTECORE_ITEMS;
  return (
    D.nft_gifts.find(x => x.id === id) ||
    D.usernames.find(x => x.id === id) ||
    D.phones.find(x => x.id === id) ||
    null
  );
};
