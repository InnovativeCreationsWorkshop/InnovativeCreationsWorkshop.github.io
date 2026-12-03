// ─────────────────────────────────────────────
// recipes.js  ← SINGLE SOURCE OF TRUTH
// To add a recipe: drop one object in this array.
// Everything else (nav, search, categories, masterlist) updates automatically.
// NOTE: image/video paths below are placeholders — update to real filenames.
// ─────────────────────────────────────────────

const RECIPES = [

  // ── SOUPS ────────────────────────────────────

  {
    key: 'BakedPotatoSoup',
    label: 'Baked Potato Soup',
    image: '../Image/BakedPotatoSoup.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['potato', 'soup', 'american', 'bacon', 'creamy'],
    categories: { cuisine: 'american', ingredient: ['pork'], type: ['soups', 'carbs'] } // verify bacon
  },

{
    key: 'PumpkinSoup',
    label: 'Pumpkin Soup',
    image: '../Image/pumpkinsoup.png',
    video: 'pumpkinsoup.mp4',
    tags: ['pumpkin', 'soup', 'american', 'tomato', 'creamy', 'roasted', 'vegetarian', 'garlic'],
    categories: {
        cuisine: 'american',
        ingredient: ['veg-protein'],
        type: ['soups']
    }
},

  {
    key: 'CajunSausagePotatoSoup',
    label: 'Cajun Sausage Potato Soup',
    image: '../Image/cajunsoup.png',
     video: "../vid/bigmacsalad.mp4",
    tags: ['sausage', 'potato', 'soup', 'american', 'spicy'],
    categories: { cuisine: 'american', ingredient: ['pork'], type: ['soups', 'carbs'] }
  },
  {
    key: 'PotatoSausageSoup',
    label: 'Potato Sausage Soup',
    image: '../Image/PotatoSausageSoup.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['sausage', 'potato', 'soup', 'american'],
    categories: { cuisine: 'american', ingredient: ['pork'], type: ['soups', 'carbs'] }
  },
  {
    key: 'NordicLeekSoup',
    label: 'Nordic Potato Leek Soup',
    image: '../Image/leeksoup.jpg',
     video: "https://drive.google.com/file/d/1MMftROoZsvhU30rnLFKpUpcbsZ3rOS4J/view?usp=drive_link",
    tags: ['potato', 'leek', 'soup', 'european', 'vegetarian'],
    categories: { cuisine: 'european', ingredient: ['veg-protein'], type: ['soups', 'carbs'] } // verify: no true protein
  },
  {
    key: 'RusticBroccoliPotatoSoup',
    label: 'Rustic Broccoli Potato Soup',
    image: '../Image/broccolipotatosoup.png',
     video: "../vid/bigmacsalad.mp4",
    tags: ['broccoli', 'potato', 'soup', 'american', 'vegetarian'],
    categories: { cuisine: 'american', ingredient: ['veg-protein'], type: ['soups', 'carbs'] } // verify: no true protein
  },
  {
    key: 'BeefStew',
    label: 'Beef Stew',
    image: '../Image/beefstew.png',
     video: "https://drive.google.com/file/d/1utLsPXzWEx7kST6xhHgVu8w0vtD8-siD/view?usp=drive_link",
    tags: ['beef', 'stew', 'american', 'hearty'],
    categories: { cuisine: 'american', ingredient: ['beef'], type: ['soups', 'no-carbs'] }
  },
  {
    key: 'CreamyMushroomSoup',
    label: 'Creamy Mushroom Soup',
    image: '../Image/CreamyMushroomSoup.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['mushroom', 'soup', 'vegetarian', 'creamy'],
    categories: { cuisine: 'european', ingredient: ['veg-protein'], type: ['soups', 'no-carbs'] } // verify: no true protein
  },
  {
    key: 'DumplingMisoSoup',
    label: 'Dumpling Miso Soup',
    image: '../Image/dumpsoup.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['dumpling', 'miso', 'soup', 'japanese', 'asian'],
    categories: { cuisine: 'asian', ingredient: ['pork', 'pasta-bread'], type: ['soups', 'carbs'] } // verify dumpling filling
  },
  {
    key: 'GoldenChickenSoup',
    label: 'Golden Chicken Soup',
    image: '../Image/goldenchickensoup.png',
     video: "https://drive.google.com/file/d/1E_aM8FR7iXEjLMS3Nr5viDLd96KEmogw/view?usp=drive_link",
    tags: ['chicken', 'soup', 'american', 'comfort'],
    categories: { cuisine: 'american', ingredient: ['chicken'], type: ['soups', 'no-carbs'] }
  },
  {
    key: 'ItalianWeddingSoup',
    label: 'Italian Wedding Soup',
    image: '../Image/weddingsoup.png',
     video: "https://drive.google.com/file/d/1U7FY87NZ-OjAMHk1-rtoTLUwS1zOmgrY/view?usp=drive_link",
    tags: ['meatball', 'soup', 'italian', 'european'],
    categories: { cuisine: 'european', ingredient: ['beef', 'pasta-bread'], type: ['soups', 'carbs'] }
  },
  {
    key: 'NabeSoup',
    label: 'Nabe Cabbage Soup',
    image: '../Image/NabeSoup.jpg',
     video: "https://drive.google.com/file/d/1lSsRIjcF-2rb6nJwrLGjsKJu8aHDPn5n/view?usp=drive_link",
    tags: ['nabe', 'hot pot', 'soup', 'japanese', 'asian'],
    categories: { cuisine: 'asian', ingredient: ['chicken', 'veg-protein'], type: ['soups', 'no-carbs'] } // verify protein mix
  },
  {
    key: 'RoastedTomatoSoup',
    label: 'Roasted Tomato Soup',
    image: '../Image/tomatosoup.png',
     video: "https://drive.google.com/file/d/1ws6iJq_ERSX-rVnxcoYd-a61_FNmgCny/view?usp=drive_link",
    tags: ['tomato', 'soup', 'vegetarian', 'roasted'],
    categories: { cuisine: 'american', ingredient: ['veg-protein'], type: ['soups', 'no-carbs'] } // verify: no true protein
  },
  {
    key: 'Soondubujigae',
    label: 'Soondubujigae Soup',
    image: '../Image/Soondubu.jpg',
     video: "https://drive.google.com/file/d/1ZlMFZBMPMGQc_pWfzOplq8NbsxZdr2AY/view?usp=drive_link",
    tags: ['tofu', 'soup', 'korean', 'asian', 'spicy'],
    categories: { cuisine: 'asian', ingredient: ['veg-protein', 'seafood'], type: ['soups', 'no-carbs'] } // verify seafood addition
  },
  {
    key: 'SopadeLentejas',
    label: 'Sopa de Lentejas Soup',
    image: '../Image/lentilsoup.jpg',
     video: "https://drive.google.com/file/d/1O8K9Re0casPX4TypNH3xPvY_uSzSJZO4/view?usp=drive_link",
    tags: ['lentil', 'soup', 'latin', 'vegetarian'],
    categories: { cuisine: 'latin', ingredient: ['veg-protein'], type: ['soups', 'no-carbs'] }
  },
  {
    key: 'TuscanSoup',
    label: 'Tuscan Soup',
    image: '../Image/tuscansoup.png',
     video: "https://drive.google.com/file/d/1YRXicPbv3r9zPWGAaLy98cAPBIDoymYk/view?usp=drive_link",
    tags: ['sausage', 'potato', 'soup', 'italian', 'european'],
    categories: { cuisine: 'european', ingredient: ['pork'], type: ['soups', 'carbs'] } // verify sausage/potato
  },
  {
    key: 'TofuPot',
    label: 'Tofu Pot',
    image: '../Image/TofuPot.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['tofu', 'soup', 'asian', 'vegetarian'],
    categories: { cuisine: 'asian', ingredient: ['veg-protein'], type: ['soups', 'no-carbs'] }
  },

  
{
  key: 'BeefBrothySoup',
  label: 'Beef Brothy Soup',
  image: '../Image/beefnoodlesoup.png',
  video: "https://drive.google.com/file/d/1yAICe2fgTo1QXiCvz-_rE_4GvORmIGl4/view?usp=drive_link",
  tags: ['beef', 'soup', 'thai', 'asian', 'red-curry', 'coconut-milk', 'rice', 'noodles', 'broth', 'spicy', 'savory'],
  categories: {
    cuisine: 'asian',
    ingredient: ['beef'],
    type: ['soups']
  }
},


  // ── SALADS ───────────────────────────────────

  {
    key: 'BigMacSalad',
    label: 'Big Mac Salad',
    image: '../Image/tempimage_2.jpg',
    video: 'https://drive.google.com/file/d/16pBJVXgDKZZCAxiukAA2y2dGZ6KYMvnl/view?usp=drive_link',
    tags: ['beef', 'salad', 'american', 'easy', 'quick'],
    categories: { cuisine: 'american', ingredient: ['beef', 'quick'], type: ['salads', 'no-carbs'] }
  },

  {
    key: 'CapreseSalad',
    label: 'Caprese Salad',
    image: '../Image/caprese.png',
     video: "../vid/bigmacsalad.mp4",
    tags: ['tomato', 'mozzarella', 'salad', 'italian', 'mediterranean', 'quick'],
    categories: { cuisine: 'mediterranean', ingredient: ['veg-protein', 'quick'], type: ['salads', 'no-carbs'] } // verify: no true protein
  },
  {
    key: 'CreamyCucumberSalad',
    label: 'Creamy Cucumber Salad',
    image: '../Image/CreamyCucumberSalad.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['cucumber', 'salad', 'american', 'quick'],
    categories: { cuisine: 'american', ingredient: ['veg-protein', 'quick'], type: ['salads', 'no-carbs'] } // verify: no true protein
  },
  {
    key: 'GreekChickpeaSalad',
    label: 'Greek Chickpea Salad',
    image: '../Image/chickpeasalad.png',
     video: "https://drive.google.com/file/d/1Zw0hSlSrEU-sr6_kci9JRZbZvun-oQqj/view?usp=drive_link",
    tags: ['chickpea', 'salad', 'greek', 'mediterranean', 'vegetarian'],
    categories: { cuisine: 'mediterranean', ingredient: ['veg-protein'], type: ['salads', 'no-carbs'] }
  },
  {
    key: 'KoreanSalad',
    label: 'Korean Salad',
    image: '../Image/KoreanSalad.jpg',
     video: "https://drive.google.com/file/d/1xF_a42i1ks0rh6KIHeM35c18Rzk1-26Q/view?usp=drive_link",
    tags: ['salad', 'korean', 'asian'],
    categories: { cuisine: 'asian', ingredient: ['veg-protein'], type: ['salads', 'no-carbs'] } // verify main ingredient
  },
  {
    key: 'KoreanSpinachSalad',
    label: 'Korean Spinach Salad',
    image: '../Image/kspinach.png',
     video: "https://drive.google.com/file/d/1X6joEhgGwNItWzJShZUZMn2ddS2UOq3i/view?usp=drive_link",
    tags: ['spinach', 'salad', 'korean', 'asian', 'vegetarian', 'quick'],
    categories: { cuisine: 'asian', ingredient: ['veg-protein', 'quick'], type: ['salads', 'no-carbs'] } // verify: no true protein
  },
  {
    key: 'ThaiBeefLarb',
    label: 'Thai Beef Larb Salad',
    image: '../Image/beeflarb.jpg',
     video: "https://drive.google.com/file/d/19YPI_eIzHUJn-XSlKnfGSFLgR1y4klOx/view?usp=drive_link",
    tags: ['beef', 'larb', 'salad', 'thai', 'asian', 'spicy'],
    categories: { cuisine: 'asian', ingredient: ['beef'], type: ['salads', 'no-carbs'] }
  },
  {
    key: 'YamitsukiShioKyabetsu',
    label: 'Yamitsuki Shio Kyabetsu',
    image: '../Image/kyabetsu.png',
     video: "../vid/bigmacsalad.mp4",
    tags: ['cabbage', 'salad', 'japanese', 'asian', 'quick', 'vegetarian'],
    categories: { cuisine: 'asian', ingredient: ['veg-protein', 'quick'], type: ['salads', 'no-carbs'] } 
  },
    {
    key: 'ThaiStyleSalad',
    label: 'Thai Style Salad',
    image: '../Image/thaisalad.png',
     video: "https://drive.google.com/file/d/1t69B95LYa7dZ_fIpo55UmvKDGl_q25-i/view?usp=drive_link",
    tags: ['cabbage', 'salad', 'thai', 'asian', 'quick', 'vegetarian'],
    categories: { cuisine: 'asian', ingredient: ['veg-protein', 'quick'], type: ['salads', 'no-carbs'] } 
  },
  {
    key: 'CarrotSalad',
    label: 'Carrot Salad',
    image: '../Image/carrotsalad.png',
     video: "../vid/bigmacsalad.mp4",
    tags: ['carrot', 'salad', 'quick', 'vegetarian', 'asian', 'korean'],
    categories: { cuisine: 'asian', ingredient: ['veg-protein', 'quick'], type: ['salads', 'no-carbs'] } 
  },

  // ── CURRY ────────────────────────────────────

  {
  key: 'ButterChickenCurry',
  label: 'Butter Chicken Curry',
  image: '../Image/ButterChickenCurry.jpg',
  video: "../vid/ButterChickenCurry.mp4",
  tags: ['chicken', 'indian', 'south-asian', 'curry', 'creamy', 'tomato', 'spicy'],
  categories: {
    cuisine: 'south-asian',
    ingredient: ['chicken'],
    type: ['curry']
  }
},
  
  {
    key: 'BeefVindaloo',
    label: 'Beef Vindaloo',
    image: '../Image/beefvindaloo.png',
     video: "https://drive.google.com/file/d/1EZ5h69Wr7d0XZranz1_VrMBzMzkQbcwq/view?usp=drive_link",
    tags: ['beef', 'curry', 'indian', 'south-asian', 'spicy'],
    categories: { cuisine: 'south-asian', ingredient: ['beef'], type: ['curry'] }
  },

  {
    key: 'DoroWat',
    label: 'Doro Wat',
    image: '../Image/DoroWat.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['chicken', 'ethiopian', 'african', 'curry', 'spicy', 'stew'],
    categories: { cuisine: 'african', ingredient: ['chicken'], type: ['curry'] }
  },
  {
    key: 'EggCurry',
    label: 'Egg Curry',
    image: '../Image/EggCurry.jpg',
     video: "https://drive.google.com/file/d/1MuM4D8y2ylrMzcdsu5SnZAK8FPpW4pve/view?usp=drive_link",
    tags: ['egg', 'curry', 'indian', 'south-asian'],
    categories: { cuisine: 'south-asian', ingredient: ['veg-protein'], type: ['curry'] }
  },
  {
    key: 'JapaneseCurry',
    label: 'Japanese Curry',
    image: '../Image/japcurry.png',
     video: "../vid/bigmacsala.mp4",
    tags: ['curry', 'japanese', 'asian'],
    categories: { cuisine: 'asian', ingredient: ['chicken'], type: ['curry'] } // verify protein — beef/pork/chicken?
  },
  {
    key: 'PolloChileColorado',
    label: 'Pollo Con Chile Colorado',
    image: '../Image/Polloconchile.jpg',
     video: "https://drive.google.com/file/d/1wp1nggeoYxGhfQrVuDrfMBIyq7L8rV-7/view?usp=drive_link",
    tags: ['chicken', 'curry', 'mexican', 'latin', 'spicy'],
    categories: { cuisine: 'latin', ingredient: ['chicken'], type: ['curry'] }
  },
  {
    key: 'SriLankanDahl',
    label: 'Sri Lankan Dahl',
    image: '../Image/SriLankaDahl.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['lentil', 'dahl', 'curry', 'sri lankan', 'south-asian', 'vegetarian'],
    categories: { cuisine: 'south-asian', ingredient: ['veg-protein'], type: ['curry'] }
  },



  // ── CARBS ────────────────────────────────────

 
{
    key: 'StirFryNoodles',
    label: 'Stir Fry Noodles',
    image: '../Image/stirfrynoodles.png',
    video: '../vid/temp.mp4',
    tags: ['noodles', 'stir-fry', 'chinese', 'asian', 'chow-mein', 'soy-sauce', 'sesame', 'cabbage', 'celery', 'vegetables', 'chicken', 'beef', 'pork', 'shrimp', 'easy', 'quick'],
    categories: { cuisine: 'asian', ingredient: ['pasta-bread'], type: ['carbs'] }
},

  
  {
    key: 'WildRice',
    label: 'Wild Rice',
    image: '../Image/steak_wildrice.png',
    video: '../vid/temp.mp4',
    tags: ['wildrice', 'rice', 'bonebroth', 'butter', 'ricecooker', 'easy', 'side'],
    categories: { cuisine: 'american', ingredient: ['rice'], type: ['carbs'] }
},
  {
    key: 'BakedLoadedPotato',
    label: 'Baked Loaded Potato',
    image: '../Image/BakedLoadedPotato.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['potato', 'bacon', 'cheese', 'american'],
    categories: { cuisine: 'american', ingredient: ['pork'], type: ['carbs'] } // verify bacon
  },
  {
    key: 'Burrito',
    label: 'Burrito',
    image: '../Image/burrito.png',
     video: "../vid/bigmacsalad.mp4",
    tags: ['burrito', 'mexican', 'latin'],
    categories: { cuisine: 'latin', ingredient: ['beef', 'pasta-bread'], type: ['carbs'] } // verify protein
  },
  
{
    key: 'ColdSobaNoodles',
    label: 'Cold Soba Noodles',
    image: '../Image/coldsobanoodles.png',
    video: 'https://drive.google.com/file/d/1dRzCxeF0Ea_oZ4xKj2ZzmbvBVxhfST7d/view?usp=drive_link',
    tags: ['soba', 'noodles', 'japanese', 'asian', 'buckwheat', 'cold', 'mentsuyu', 'dipping-sauce', 'vegetarian'],
    categories: {
        cuisine: 'asian',
        ingredient: ['pasta-bread'],
        type: ['carbs']
    }
},
  {
    key: 'FriedRice',
    label: 'Fried Rice',
    image: '../Image/FriedRice.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['rice', 'fried rice', 'asian', 'quick'],
    categories: { cuisine: 'asian', ingredient: ['rice', 'quick'], type: ['carbs'] }
  },
  /*{
    key: 'Gyudon',
    label: 'Gyudon',
    image: '../Image/Gyudon.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['beef', 'rice', 'gyudon', 'japanese', 'asian'],
    categories: { cuisine: 'asian', ingredient: ['beef', 'rice'], type: ['carbs'] }
  },*/
  /*{
    key: 'HomemadePasta',
    label: 'Homemade Pasta',
    image: '../Image/HomemadePasta.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['pasta', 'homemade', 'italian', 'european'],
    categories: { cuisine: 'european', ingredient: ['pasta-bread'], type: ['carbs'] }
  },*/
  /*{
    key: 'Kabsa',
    label: 'Kabsa',
    image: '../Image/Kabsa.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['chicken', 'rice', 'kabsa', 'arab'],
    categories: { cuisine: 'arab', ingredient: ['chicken', 'rice'], type: ['carbs'] }
  },*/
  {
    key: 'LazyChickenBiryani',
    label: 'Lazy Chicken Biryani',
    image: '../Image/LazyChickenBiryani.jpg',
     video: "https://drive.google.com/file/d/1ccgI5NbTDhDMkRYEx3e9S_381mK2DHpM/view?usp=drive_link",
    tags: ['chicken', 'rice', 'biryani', 'indian', 'south-asian', 'quick', 'easy'],
    categories: { cuisine: 'south-asian', ingredient: ['chicken', 'rice', 'quick'], type: ['carbs'] }
  },
  {
    key: 'MiniMeatballPasta',
    label: 'Mini Meatball Pasta',
    image: '../Image/MiniMeatballPasta.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['meatball', 'pasta', 'italian', 'european'],
    categories: { cuisine: 'european', ingredient: ['beef', 'pasta-bread'], type: ['carbs'] }
  },
  {
    key: 'Okonomiyaki',
    label: 'Okonomiyaki',
    image: '../Image/okonomi.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['okonomiyaki', 'japanese', 'asian', 'savory pancake'],
    categories: { cuisine: 'asian', ingredient: ['pork', 'pasta-bread'], type: ['carbs'] } // verify protein
  },
  {
    key: 'PastaAlPomodoro',
    label: 'Pasta al Pomodoro',
    image: '../Image/pasatapomodoro.png',
     video: "https://drive.google.com/file/d/1nlgoe_tML-7erwGBDJZIE1Sbk7pqbrTV/view?usp=drive_link",
    tags: ['pasta', 'tomato', 'italian', 'european', 'quick', 'vegetarian'],
    categories: { cuisine: 'european', ingredient: ['pasta-bread', 'quick'], type: ['carbs'] }
  },
  {
    key: 'RedBeansRice',
    label: 'Red Beans & Rice',
    image: '../Image/RedBeansAndRice.jpg',
     video: "https://drive.google.com/file/d/1l7vfcgkazselljuAOTi3FiVfroA_9aGe/view?usp=drive_link",
    tags: ['beans', 'rice', 'american', 'cajun'],
    categories: { cuisine: 'american', ingredient: ['rice', 'veg-protein'], type: ['carbs'] }
  },
  {
    key: 'RiceBowl',
    label: 'Rice Bowl',
    image: '../Image/ricebowl.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['rice', 'bowl', 'quick', 'asian'],
    categories: { cuisine: 'asian', ingredient: ['rice', 'quick'], type: ['carbs'] } // verify protein
  },
  {
    key: 'RiceCookerBowl',
    label: 'Rice Cooker Bowl',
    image: '../Image/RiceCookerBowl.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['rice', 'bowl', 'quick', 'easy', 'asian'],
    categories: { cuisine: 'asian', ingredient: ['rice', 'quick'], type: ['carbs'] } // verify protein
  },
  /*{
    key: 'Roti',
    label: 'Roti',
    image: '../Image/Roti.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['roti', 'flatbread', 'indian', 'south-asian'],
    categories: { cuisine: 'south-asian', ingredient: ['pasta-bread'], type: ['carbs'] }
  },*/
  {
    key: 'SriLankanVegetableNoodles',
    label: 'Sri Lankan Noodles',
    image: '../Image/SriLankanNoodles.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['noodles', 'sri lankan', 'south-asian'],
    categories: { cuisine: 'south-asian', ingredient: ['pasta-bread'], type: ['carbs'] } // verify protein
  },
  {
    key: 'SpaghettiWithMeatSauce',
    label: 'Spaghetti with Meat Sauce',
    image: '../Image/SpaghettiWithMeatSauce.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['spaghetti', 'beef', 'pasta', 'italian', 'european'],
    categories: { cuisine: 'european', ingredient: ['beef', 'pasta-bread'], type: ['carbs'] }
  },
  {
    key: 'StreetTacos',
    label: 'Street Tacos',
    image: '../Image/Tacos.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['tacos', 'mexican', 'latin'],
    categories: { cuisine: 'latin', ingredient: ['beef', 'pasta-bread'], type: ['carbs'] } // verify protein
  },
  {
    key: 'SweetChiliChickenRiceBowl',
    label: 'Sweet Chili Chicken Rice Bowl',
    image: '../Image/chilichicken.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['chicken', 'rice', 'sweet chili', 'asian'],
    categories: { cuisine: 'asian', ingredient: ['chicken', 'rice'], type: ['carbs'] }
  },
  {
    key: 'UmamiSeaweedRiceRolls',
    label: 'Umami Seaweed Rice Rolls',
    image: '../Image/UmamiSeaweedRiceRolls.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['rice', 'seaweed', 'rolls', 'asian'],
    categories: { cuisine: 'asian', ingredient: ['rice', 'seafood'], type: ['carbs'] } // verify: veg or seafood?
  },
  {
    key: 'tortadeasada',
    label: 'Torta de Asada',
    image: '../Image/torta.png',
     video: "https://drive.google.com/file/d/1Lo-RljJ3NbPmxmJG1n3My6tLJ4kreBqq/view?usp=drive_link",
    tags: ['torta', 'carne asada', 'beef', 'sandwich', 'mexican', 'latin'],
    categories: { cuisine: 'latin', ingredient: ['beef', 'pasta-bread'], type: ['carbs'] }
  },

  {
  key: 'MapoTofu',
  label: 'Mapo Tofu',
  image: '../Image/mapotofu.png',
  video: "https://drive.google.com/file/d/1FG4pUgvwtbbb-sralWf5Ky8rioIr792e/view?usp=sharing",
  tags: ['tofu', 'chinese', 'asian', 'sichuan', 'spicy', 'mushroom', 'rice'],
  categories: { cuisine: 'asian', ingredient: ['veg-protein', 'rice'], type: ['carbs'] }
},
  {
  key: 'EggplantMushroomTopping',
  label: 'Eggplant and Mushroom Topping',
  image: '../Image/eggplantmushroom.png',
    video: "https://drive.google.com/file/d/1HqDLA-VbPVt4Afix3XvgT0OdtZXbZmSa/view?usp=drive_link",
  tags: ['eggplant', 'mushroom', 'japanese', 'asian', 'vegetarian', 'rice', 'quick', 'sweet-savory'],
  categories: { cuisine: 'asian', ingredient: ['rice', 'quick'], type: ['carbs'] }
},


  // ── NO CARB ──────────────────────────────────

  
{
    key: 'PaneerButterMasala',
    label: 'Paneer Butter Masala',
    image: '../Image/paneer.png',
    video: '../vid/temp.mp4',
    tags: ['paneer', 'indian', 'south-asian', 'vegetarian', 'curry', 'butter', 'tomato', 'creamy', 'kashmiri-chili', 'cashew', 'fenugreek', 'garam-masala', 'cheese'],
    categories: { cuisine: 'south-asian', ingredient: ['veg-protein'], type: ['curry'] }
},


  {
    key: 'CarneGuisada',
    label: 'Carne Guisada',
    image: '../Image/carneguisada.png',
    video: '../vid/temp.mp4',
    tags: ['beef', 'carne', 'guisada', 'mexican', 'latin', 'stew', 'tomato', 'jalapeno', 'poblano', 'enchilada', 'cotija', 'spanish-rice', 'beans', 'comfort-food'],
    categories: { cuisine: 'latin', ingredient: ['beef'], type: ['no-carbs'] }
},

  
  {
    key: 'SkilletSteak',
    label: 'Skillet Steak',
    image: '../Image/steak_wildrice.png',
    video: '../vid/temp.mp4',
    tags: ['steak', 'beef', 'american', 'castiron', 'butter', 'garlic', 'rosemary', 'thyme', 'whiskey', 'easy'],
    categories: { cuisine: 'american', ingredient: ['beef'], type: ['no-carbs'] }
},
  
{
    key: 'SriLankanFishCutlets',
    label: 'Sri Lankan Fish Cutlets',
    image: '../Image/fishcutlets.png',
    video: '../vid/temp.mp4',
    tags: ['fish', 'seafood', 'srilankan', 'sri-lankan', 'south-asian', 'potato', 'spicy', 'curry-leaves', 'fried', 'cutlets', 'mackerel', 'tuna'],
    categories: { cuisine: 'south-asian', ingredient: ['seafood'], type: [] }
},


{
    key: 'HarissaCarrots',
    label: 'Harissa Roasted Carrots',
    image: '../Image/steak_wildrice.png',
    video: '../vid/temp.mp4',
    tags: ['carrots', 'harissa', 'roasted', 'vegetarian', 'spicy', 'mediterranean', 'side'],
    categories: { cuisine: 'mediterranean', ingredient: ['quick'], type: ['no-carbs'] }
},
  {
    key: 'AsianMarinade',
    label: 'Asian Marinade',
    image: '../Image/kbbq.png',
     video: "../vid/bigmacsalad.mp4",
    tags: ['marinade', 'asian', 'quick'],
    categories: { cuisine: 'asian', ingredient: ['quick'], type: ['no-carbs'] } // verify protein pairing
  },

  
  {
    key: 'BokChoy',
    label: 'Blanched Bokchoy With Garlic Sauce',
    image: '../Image/bokchoy.png',
     video: "../vid/bigmacsalad.mp4",
    tags: ['bok choy', 'asian', 'vegetarian', 'quick'],
    categories: { cuisine: 'asian', ingredient: ['veg-protein', 'quick'], type: ['no-carbs'] } 
  },
  {
    key: 'BuffaloWings',
    label: 'Buffalo Wings',
    image: '../Image/BuffaloWings.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['chicken', 'wings', 'buffalo', 'american', 'spicy'],
    categories: { cuisine: 'american', ingredient: ['chicken'], type: ['no-carbs'] }
  },

  {
  key: 'BuffaloChickenWrap',
  label: 'Buffalo Chicken Wrap',
     image: '../Image/Buffalonwrap.JPEG',
     video: "../vid/bigmacsalad.mp4",
  tags: ['chicken', 'buffalo', 'american', 'spicy', 'wrap', 'ranch'],
  categories: {
    cuisine: 'american',
    ingredient: ['chicken'],
    type: ['carbs']
  }
},

    {
  key: 'LoadedBuffaloChickenBakedPotato',
  label: 'Loaded Buffalo Chicken Baked Potato',
     image: '../Image/Buffaloloadedbakedpotato.JPEG',
     video: "../vid/bigmacsalad.mp4",
  tags: ['chicken', 'buffalo', 'american', 'spicy', 'potato', 'ranch'],
  categories: {
    cuisine: 'american',
    ingredient: ['chicken'],
    type: ['carbs']
  }
},
  {
    key: 'ChickenTinga',
    label: 'Chicken Tinga',
    image: '../Image/chickentinga.png',
     video: "https://drive.google.com/file/d/1t6y7O2fFq_Kwk5GZn_XNrl57wTCkPj90/view?usp=drive_link",
    tags: ['chicken', 'mexican', 'latin', 'spicy', 'easy', 'tomato'],
    categories: { cuisine: 'latin', ingredient: ['chicken'], type: ['no-carbs'] } 
  },
  {
    key: 'ChineseSteamedEgg',
    label: 'Chinese Steamed Egg',
    image: '../Image/ChineseSteamedEgg.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['egg', 'steamed', 'chinese', 'asian'],
    categories: { cuisine: 'asian', ingredient: ['veg-protein'], type: ['no-carbs'] }
  },
 /* {
    key: 'EthiopianBeefTibs',
    label: 'Ethiopian Beef Tibs',
    image: '../Image/EthiopianBeefTibs.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['beef', 'tibs', 'ethiopian', 'african', 'spicy'],
    categories: { cuisine: 'african', ingredient: ['beef'], type: ['no-carbs'] }
  },*/
  {
    key: 'Sofritas',
    label: 'Sofritas',
    image: '../Image/Sofrita.JPEG',
     video: "../vid/bigmacsalad.mp4",
    tags: ['sofrita', 'latin'],
    categories: { cuisine: 'latin', ingredient: ['veg-protein'], type: ['no-carbs'] } // verify: tofu-based?
  },
  {
    key: 'ThaiChickenSatay',
    label: 'Thai Chicken Satay',
    image: '../Image/satay.png',
     video: "https://drive.google.com/file/d/1ffGWaj58k6sRTyA9x-HlAAvEMKemyBQb/view?usp=drive_link",
    tags: ['chicken', 'satay', 'thai', 'asian'],
    categories: { cuisine: 'asian', ingredient: ['chicken'], type: ['no-carbs'] }
  },
  {
    key: 'RoastedRedCabbage',
    label: 'Roasted Red Cabbage',
    image: '../Image/RoastedRedCabbage.jpg',
     video: "../vid/bigmacsalad.mp4",
    tags: ['cabbage', 'roasted', 'vegetarian'],
    categories: { cuisine: 'american', ingredient: ['veg-protein'], type: ['no-carbs'] } 
  },

  // ── DESSERT ──────────────────────────────────

  {
    key: 'ChocoChipCookie',
    label: 'Chocolate Chip Cookie',
    image: '../Image/ChocoChipCookie.jpg',
     video: "https://drive.google.com/file/d/1WUuG0uYTEMXKcP04_kgZEUxcV_a4esOa/view?usp=drive_link",
    tags: ['cookie', 'chocolate chip', 'american', 'dessert'],
    categories: { cuisine: 'american', ingredient: ['pasta-bread'], type: ['dessert'] } 
  },
  {
    key: 'Kompot',
    label: 'Kompot',
    image: '../Image/Kompot.jpg',
    video: "../vid/bigmacsalad.mp4",
    tags: ['kompot', 'fruit', 'drink', 'european', 'dessert'],
    categories: { cuisine: 'european', ingredient: ['quick'], type: ['dessert'] } 
  },
  {
  key: 'VanillaButtercream',
  label: 'Vanilla Buttercream',
  image: '../Image/buttercream.png',
  video: "https://drive.google.com/file/d/118iY9o4cO12JWMRQD-66neHeyG2eDQib/view?usp=drive_link",
  tags: ['vanilla', 'buttercream', 'frosting', 'dessert', 'baking', 'sweet', 'creamy', 'easy'],
  categories: {
    cuisine: 'american',
    ingredient: ['butter'],
    type: ['dessert']
  }
},

];
