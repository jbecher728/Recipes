/* Every recipe lives in this one list. index.html (the cards) and recipe.html (one page per recipe) both read it.

   To add a recipe: copy an entry, give it a new id, and drop a picture in img/ (any .svg, .jpg or .png).
   Its page is recipe.html?id=<id>.

   Fields:
     id, name, img, category, blurb (one line for the card), about (a sentence or two for the page),
     prep / cook (minutes), servings (number), yields (optional text, e.g. "about 12 pancakes"),
     ingredients: [{ group, items: [{ q, unit, item, note }] }]
        q    = amount for the listed servings (number, or leave out for "to taste" items)
        unit = "cup", "tbsp", "tsp", "lb", "oz", "can", "" ... (leave "" for counts like eggs)
     steps: ["...", "..."]   (write {temp} or times plainly; keep one action per step)
     tips:  ["...", "..."]   (optional) */
const RECIPES = [
  {
    id: "venison-chili", name: "Venison Chili", img: "img/venison-chili.svg", category: "Dinner",
    blurb: "Thick, smoky chili that makes the most of ground venison.",
    about: "A big pot of hearty chili built for lean ground venison. A little extra oil and tomato paste keep it rich, and it tastes even better the next day.",
    prep: 20, cook: 105, servings: 6, yields: "about 3 quarts",
    ingredients: [
      { group: "Chili", items: [
        { q: 2, unit: "lb", item: "ground venison" },
        { q: 2, unit: "tbsp", item: "vegetable oil", note: "venison is lean, so don't skip it" },
        { q: 1, unit: "", item: "large yellow onion", note: "diced" },
        { q: 1, unit: "", item: "green bell pepper", note: "diced" },
        { q: 4, unit: "", item: "garlic cloves", note: "minced" },
        { q: 2, unit: "tbsp", item: "tomato paste" },
        { q: 1, unit: "", item: "can crushed tomatoes (28 oz)" },
        { q: 1, unit: "", item: "can diced tomatoes (15 oz)", note: "with juice" },
        { q: 2, unit: "", item: "cans kidney beans (15 oz)", note: "drained and rinsed" },
        { q: 1, unit: "", item: "can black beans (15 oz)", note: "drained and rinsed" },
        { q: 1, unit: "cup", item: "beef broth" },
        { q: 1, unit: "tbsp", item: "brown sugar" },
      ]},
      { group: "Spices", items: [
        { q: 3, unit: "tbsp", item: "chili powder" },
        { q: 1, unit: "tbsp", item: "ground cumin" },
        { q: 1, unit: "tsp", item: "smoked paprika" },
        { q: 1, unit: "tsp", item: "dried oregano" },
        { q: 2, unit: "tsp", item: "salt", note: "plus more to taste" },
        { q: 0.5, unit: "tsp", item: "black pepper" },
        { q: 0.25, unit: "tsp", item: "cayenne", note: "optional, for heat" },
      ]},
      { group: "To serve (optional)", items: [
        { unit: "", item: "Shredded cheddar, sour cream, sliced green onions" },
      ]},
    ],
    steps: [
      "Heat the oil in a large heavy pot or Dutch oven over medium-high heat. Add the venison and cook, breaking it up, until browned and no pink remains, about 8 minutes.",
      "Add the onion and bell pepper. Cook, stirring now and then, until soft, about 6 minutes.",
      "Stir in the garlic, tomato paste and all the spices. Cook 1 to 2 minutes, stirring, until the spices smell toasty.",
      "Pour in the crushed tomatoes, diced tomatoes, beef broth and brown sugar. Scrape up anything stuck to the bottom of the pot.",
      "Bring to a boil, then turn the heat to low. Partly cover and simmer for 1 hour, stirring every 15 minutes so it doesn't catch on the bottom.",
      "Stir in the kidney and black beans. Simmer uncovered for another 20 to 30 minutes, until thick.",
      "Taste and add more salt or cayenne if needed. Serve hot with your toppings.",
    ],
    tips: [
      "Ground venison should reach 160°F. If your grind was mixed with pork or beef fat, cut the oil to 1 tbsp.",
      "Keeps 4 days in the fridge or 3 months in the freezer.",
      "No venison? Ground beef (85/15) works the same way; skip the oil.",
    ],
  },

  {
    id: "buffalo-wings", name: "Crispy Baked Buffalo Wings", img: "img/buffalo-wings.svg", category: "Game day",
    blurb: "Oven wings that come out crispy, tossed in classic butter and hot sauce.",
    about: "Real Buffalo-style wings without a deep fryer. A little baking powder and a two-temperature bake give you crackly skin, then they're tossed in the classic hot sauce and butter.",
    prep: 15, cook: 80, servings: 4,
    ingredients: [
      { group: "Wings", items: [
        { q: 3, unit: "lb", item: "chicken wings", note: "split into flats and drums, tips removed" },
        { q: 1, unit: "tbsp", item: "baking powder", note: "aluminum-free; NOT baking soda" },
        { q: 1, unit: "tsp", item: "salt" },
      ]},
      { group: "Buffalo sauce", items: [
        { q: 0.5, unit: "cup", item: "cayenne pepper hot sauce", note: "Frank's RedHot is the classic" },
        { q: 4, unit: "tbsp", item: "unsalted butter" },
        { q: 0.5, unit: "tsp", item: "garlic powder" },
        { q: 1, unit: "tsp", item: "white vinegar", note: "optional, for tang" },
      ]},
      { group: "To serve", items: [
        { unit: "", item: "Celery sticks and blue cheese dressing" },
      ]},
    ],
    steps: [
      "Put a rack in the upper-middle of the oven and heat it to 250°F. Line a sheet pan with foil and set a wire rack on top; spray the rack.",
      "Pat the wings very dry with paper towels. Dry skin is the secret to crispy skin.",
      "In a large bowl, toss the wings with the baking powder and salt until every piece is lightly coated.",
      "Lay the wings on the rack in one layer, skin side up, not touching.",
      "Bake at 250°F for 30 minutes. This slowly renders the fat.",
      "Without taking the wings out, raise the oven to 425°F. Bake another 40 to 50 minutes, until deep golden and crisp. They should read at least 165°F inside (wings are best around 175°F to 185°F).",
      "While they bake, melt the butter in a small pot over low heat. Whisk in the hot sauce, garlic powder and vinegar. Keep warm.",
      "Put the hot wings in a big bowl, pour the sauce over and toss until coated. Serve right away with celery and blue cheese.",
    ],
    tips: [
      "Want them hotter? Add a pinch of cayenne or a splash of a hotter sauce to the butter mix.",
      "For extra-dry skin, salt the wings and leave them uncovered on the rack in the fridge overnight before step 3.",
      "Air fryer: 380°F for about 20 minutes, shake, then 400°F for 5 minutes more.",
    ],
  },

  {
    id: "buttermilk-pancakes", name: "Fluffy Buttermilk Pancakes", img: "img/buttermilk-pancakes.svg", category: "Breakfast",
    blurb: "Tall, tender diner-style pancakes in about 25 minutes.",
    about: "Thick, fluffy pancakes the diner way. The trick is to stop mixing while the batter is still lumpy.",
    prep: 10, cook: 15, servings: 4, yields: "about 12 pancakes",
    ingredients: [
      { group: "Dry", items: [
        { q: 2, unit: "cup", item: "all-purpose flour" },
        { q: 2, unit: "tbsp", item: "sugar" },
        { q: 2, unit: "tsp", item: "baking powder" },
        { q: 1, unit: "tsp", item: "baking soda" },
        { q: 0.5, unit: "tsp", item: "salt" },
      ]},
      { group: "Wet", items: [
        { q: 2, unit: "cup", item: "buttermilk" },
        { q: 2, unit: "", item: "large eggs" },
        { q: 3, unit: "tbsp", item: "unsalted butter", note: "melted, plus more for the pan" },
        { q: 1, unit: "tsp", item: "vanilla extract" },
      ]},
      { group: "To serve", items: [
        { unit: "", item: "Butter, maple syrup, berries" },
      ]},
    ],
    steps: [
      "Whisk the flour, sugar, baking powder, baking soda and salt in a large bowl.",
      "In another bowl, whisk the buttermilk, eggs, melted butter and vanilla.",
      "Pour the wet into the dry and stir gently with a spatula just until there's no dry flour. Lumps are good; don't overmix.",
      "Let the batter rest 5 minutes while the pan heats. It will puff up a little.",
      "Heat a griddle or large nonstick pan over medium heat and brush it with a little butter. It's ready when a drop of water sizzles.",
      "Pour 1/4 cup of batter per pancake. Cook until bubbles cover the top and the edges look dry, about 2 minutes.",
      "Flip once and cook another 1 to 2 minutes until golden. Keep finished pancakes warm in a 200°F oven while you cook the rest.",
    ],
    tips: [
      "No buttermilk? Stir 2 tbsp lemon juice or white vinegar into 2 cups of milk and let it sit 5 minutes.",
      "Add blueberries or chocolate chips by dropping them onto each pancake right after you pour it.",
      "Freeze leftovers in a bag with paper between them; toast straight from frozen.",
    ],
  },

  {
    id: "lemon-garlic-chicken", name: "One-Pan Lemon Garlic Chicken", img: "img/lemon-garlic-chicken.svg", category: "Dinner",
    blurb: "Crispy chicken thighs and potatoes roasted together on one pan.",
    about: "Bone-in chicken thighs roast right on top of the potatoes, so the potatoes soak up the lemony, garlicky juices. One pan, almost no cleanup.",
    prep: 15, cook: 45, servings: 4,
    ingredients: [
      { group: "Main", items: [
        { q: 8, unit: "", item: "bone-in, skin-on chicken thighs", note: "about 3 lb" },
        { q: 1.5, unit: "lb", item: "baby potatoes", note: "halved" },
        { q: 3, unit: "tbsp", item: "olive oil", note: "divided" },
        { q: 6, unit: "", item: "garlic cloves", note: "smashed" },
        { q: 2, unit: "", item: "lemons", note: "1 sliced thin, 1 juiced" },
      ]},
      { group: "Seasoning", items: [
        { q: 1.5, unit: "tsp", item: "salt", note: "divided" },
        { q: 0.5, unit: "tsp", item: "black pepper" },
        { q: 1, unit: "tsp", item: "dried oregano" },
        { q: 1, unit: "tsp", item: "dried thyme" },
        { q: 0.5, unit: "tsp", item: "garlic powder" },
        { unit: "", item: "Chopped fresh parsley, to finish" },
      ]},
    ],
    steps: [
      "Heat the oven to 425°F with a rack in the middle.",
      "On a large rimmed sheet pan, toss the potatoes with 1 tbsp olive oil and 1/2 tsp salt. Spread them out cut side down.",
      "Pat the chicken thighs dry. Mix the remaining salt, pepper, oregano, thyme and garlic powder, then rub it all over the chicken.",
      "Set the thighs skin side up on top of and between the potatoes. Tuck the smashed garlic and lemon slices around them.",
      "Mix the lemon juice with the remaining 2 tbsp olive oil and drizzle it over the potatoes (not the skin, so it stays crisp).",
      "Roast 40 to 45 minutes, until the skin is golden and crisp and the thickest thigh reads 175°F (165°F is the safe minimum; thighs are juicier higher).",
      "Let rest 5 minutes. Spoon the pan juices over the potatoes, sprinkle with parsley and serve.",
    ],
    tips: [
      "Want crispier skin? Switch the oven to broil for the last 2 to 3 minutes and watch closely.",
      "Add green beans or broccoli to the pan for the last 15 minutes for a full meal.",
    ],
  },
];
