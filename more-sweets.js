/* Desserts and sweet treats (added Dec 2026 from Jay's saved screenshots and family recipe cards). */
(function () {
  const I = (q, unit, item, note) => ({ q, unit, item, note });
  const T = (item, note) => ({ unit: "", item, note });
  const ZOU = "chef_zouheir (Instagram)";

  /* ---------- Cheesecakes six ways (chef_zouheir) ---------- */
  const ccNote = "From an ingredient-only graphic. The graphic left out the butter for the crust, the baking method and some amounts, so those are filled in with a standard baked cheesecake method.";
  const crust = { group: "Graham crust", items: [I(1.5, "cup", "graham cracker crumbs"), I(5, "tbsp", "butter", "melted"), I(2, "tbsp", "sugar")] };
  const ccSteps = (mix, top) => [
    "## Crust", "Heat the oven to 325°F. Wrap the outside of a 9-inch springform pan in foil.", "Mix the crumbs, melted butter and sugar; press into the bottom of the pan. Bake 10 minutes and cool.",
    "## Filling", "Have the cream cheese, eggs and dairy at room temperature so the batter stays smooth.", ...mix,
    "Pour over the crust and smooth the top.",
    "## Bake", "Set the pan in a roasting pan and add 1 inch of hot water (a water bath stops cracks).", "Bake 55 to 65 minutes, until the edges are set and the center still jiggles slightly.", "Turn off the oven, crack the door and leave it inside 1 hour. Then refrigerate at least 6 hours, ideally overnight.",
    ...(top ? ["## Finish", ...top] : [])];
  const beat = "Beat the cream cheese and sugar on medium-low until completely smooth, scraping the bowl.";
  const eggs = "Beat in the eggs one at a time on low, just until combined. Overmixing adds air and causes cracks.";
  const cc = (o) => Object.assign({ category: "Dessert", family: "cheesecakes", source: ZOU, note: ccNote, prep: 25, cook: 75, chill: 420, servings: 12, yields: "one 9-inch cheesecake", scale: false }, o);

  /* ---------- Upside-down cakes six ways (chef_zouheir) ---------- */
  const udNote = "From an ingredient-only graphic with garbled amounts (it listed salt where sugar and milk belonged, and no baking powder). This uses one tested-style butter cake under every fruit.";
  const udCake = { group: "Cake", items: [I(0.5, "cup", "butter", "softened"), I(0.75, "cup", "sugar"), I(2, "", "eggs"), I(1, "tsp", "vanilla"), I(1.5, "cup", "all-purpose flour"), I(1.5, "tsp", "baking powder"), I(0.5, "tsp", "salt"), I(0.5, "cup", "milk")] };
  const udTop = (fruit, extra) => ({ group: "Topping", items: [I(0.25, "cup", "butter", "melted"), I(0.5, "cup", "brown sugar", "packed"), ...fruit, ...(extra || [])] });
  const udSteps = (arrange) => ["Heat the oven to 350°F. Pour the melted butter into a 9-inch round cake pan (or cast iron skillet) and sprinkle the brown sugar evenly over it.", arrange, "Beat the softened butter and sugar until fluffy. Beat in the eggs and vanilla.", "Whisk the flour, baking powder and salt. Add to the butter mix alternately with the milk, starting and ending with flour.", "Spread the batter gently over the fruit.", "Bake 35 to 45 minutes, until a toothpick in the center comes out clean.", "Cool 10 minutes, run a knife around the edge and flip onto a plate. Serve warm."];
  const ud = (o) => Object.assign({ category: "Dessert", family: "upside-down", source: ZOU, note: udNote, prep: 20, cook: 40, servings: 8, yields: "one 9-inch cake", scale: false }, o);

  RECIPES.push(
    cc({ id: "classic-ny-cheesecake", name: "Classic New York Cheesecake", img: "img/classic-ny-cheesecake.jpg", blurb: "Dense, creamy, tangy and simple.", about: "The classic: cream cheese, sugar, sour cream and vanilla on a graham crust.",
      ingredients: [crust, { group: "Filling", items: [I(16, "oz", "cream cheese", "2 blocks, softened"), I(1, "cup", "sugar"), I(1, "cup", "sour cream"), I(3, "", "eggs"), I(1, "tsp", "vanilla extract"), I(2, "tbsp", "flour", "helps it set")] }],
      steps: ccSteps([beat, "Mix in the flour, then the sour cream and vanilla.", eggs]) }),
    cc({ id: "chocolate-cheesecake", name: "Chocolate Cheesecake", img: "img/chocolate-cheesecake.jpg", blurb: "Rich dark chocolate cheesecake.", about: "Melted dark chocolate and cream make a fudgy, rich cheesecake. Use a chocolate cookie crust if you like.",
      ingredients: [{ group: "Chocolate crust", items: [I(1.5, "cup", "chocolate cookie or graham crumbs"), I(5, "tbsp", "butter", "melted")] }, { group: "Filling", items: [I(16, "oz", "cream cheese", "softened"), I(1, "cup", "sugar"), I(8, "oz", "dark chocolate", "melted and slightly cooled"), I(0.5, "cup", "heavy cream"), I(3, "", "eggs"), I(1, "tsp", "vanilla extract")] }],
      steps: ccSteps([beat, "Mix in the melted chocolate, cream and vanilla.", eggs], ["Top with chocolate ganache and shaved chocolate if you like."]) }),
    cc({ id: "strawberry-cheesecake", name: "Strawberry Cheesecake", img: "img/strawberry-cheesecake.jpg", blurb: "Strawberry-swirled cheesecake with fresh berries on top.", about: "Strawberry purée in the filling and fresh strawberries and glaze on top.",
      ingredients: [crust, { group: "Filling", items: [I(16, "oz", "cream cheese", "softened"), I(0.75, "cup", "sugar"), I(1, "cup", "strawberry purée", "blended fresh or thawed berries, strained"), I(2, "", "eggs"), I(1, "tsp", "lemon juice"), I(2, "tbsp", "cornstarch")] }, { group: "Topping", items: [I(1, "lb", "fresh strawberries"), I(0.33, "cup", "strawberry jam", "warmed")] }],
      steps: ccSteps([beat, "Mix in the cornstarch, then the purée and lemon juice.", eggs], ["Pile halved strawberries on top and brush with warmed jam."]) }),
    cc({ id: "blueberry-cheesecake", name: "Blueberry Cheesecake", img: "img/blueberry-cheesecake.jpg", blurb: "Creamy cheesecake under a glossy blueberry topping.", about: "Lemony cheesecake topped with a quick blueberry sauce.",
      ingredients: [crust, { group: "Filling", items: [I(16, "oz", "cream cheese", "softened"), I(0.75, "cup", "sugar"), I(2, "", "eggs"), I(2, "tsp", "lemon juice"), I(0.5, "cup", "sour cream"), I(1, "tsp", "vanilla")] }, { group: "Blueberry topping", items: [I(1, "cup", "blueberries"), I(3, "tbsp", "sugar"), I(1, "tsp", "cornstarch"), I(1, "tbsp", "water")] }],
      steps: ccSteps([beat, "Mix in the sour cream, lemon juice and vanilla.", eggs], ["Simmer the blueberries, sugar, cornstarch and water 3 to 4 minutes until thick. Cool, then spread over the cheesecake."]) }),
    cc({ id: "salted-caramel-cheesecake", name: "Salted Caramel Cheesecake", img: "img/salted-caramel-cheesecake.jpg", blurb: "Caramel in the batter and dripping off the top, with flaky salt.", about: "Caramel swirled through the filling and poured over the top with a sprinkle of sea salt.",
      ingredients: [crust, { group: "Filling", items: [I(16, "oz", "cream cheese", "softened"), I(1, "cup", "sugar"), I(3, "", "eggs"), I(0.25, "cup", "caramel sauce", "plus more for the top"), I(0.5, "cup", "sour cream")] }, { group: "Topping", items: [I(0.5, "cup", "caramel sauce", "try Rich Buttery Caramel Sauce"), I(1.5, "tsp", "flaky sea salt"), T("Toasted pecans or hazelnuts, optional")] }],
      steps: ccSteps([beat, "Mix in the sour cream and 1/4 cup caramel.", eggs], ["Pour the caramel over the chilled cheesecake, let it drip down the sides, and sprinkle with sea salt and nuts."]) }),
    cc({ id: "oreo-cheesecake", name: "Oreo Cheesecake", img: "img/oreo-cheesecake.jpg", blurb: "Cookies-and-cream cheesecake on an Oreo crust.", about: "Crushed Oreos in the crust, in the filling and on top.",
      ingredients: [{ group: "Oreo crust", items: [I(24, "", "Oreos", "crushed fine, filling and all"), I(4, "tbsp", "butter", "melted")] }, { group: "Filling", items: [I(24, "oz", "cream cheese", "3 blocks, softened"), I(0.75, "cup", "sugar"), I(0.5, "cup", "sour cream"), I(3, "", "eggs"), I(1, "tsp", "vanilla extract"), I(1, "cup", "Oreos", "roughly crushed")] }, { group: "Topping", items: [T("Whipped cream and more crushed Oreos")] }],
      steps: ccSteps([beat, "Mix in the sour cream and vanilla.", eggs, "Fold in the crushed Oreos by hand."], ["Top with whipped cream and crushed Oreos."]) }),

    ud({ id: "pineapple-upside-down-cake", name: "Pineapple Upside-Down Cake", img: "img/pineapple-upside-down-cake.jpg", blurb: "Caramelized pineapple rings and cherries on buttery cake.", about: "The retro classic: brown sugar caramel, pineapple rings and maraschino cherries.",
      ingredients: [udTop([I(8, "", "pineapple rings (7 to 8)", "canned, patted dry"), T("Maraschino cherries")]), udCake], steps: udSteps("Arrange the pineapple rings over the sugar and put a cherry in the center of each ring."), tips: ["Swap 1/4 cup of the milk for pineapple juice from the can."] }),
    ud({ id: "apple-upside-down-cake", name: "Apple Upside-Down Cake", img: "img/apple-upside-down-cake.jpg", blurb: "Cinnamon apples caramelized under butter cake.", about: "Fanned apple slices in a cinnamon brown sugar caramel.",
      ingredients: [udTop([I(2, "", "apples (2 to 3)", "peeled and thinly sliced"), I(0.5, "tsp", "cinnamon")]), udCake], steps: udSteps("Stir the cinnamon into the brown sugar, then fan the apple slices over it in overlapping circles.") }),
    ud({ id: "peach-upside-down-cake", name: "Peach Upside-Down Cake", img: "img/peach-upside-down-cake.jpg", blurb: "Juicy peach slices in a golden caramel.", about: "Fresh or canned peaches fanned into a sunburst.",
      ingredients: [udTop([I(2, "cup", "peaches", "sliced, fresh or canned and drained")]), udCake], steps: udSteps("Arrange the peach slices over the sugar in overlapping circles.") }),
    ud({ id: "cherry-upside-down-cake", name: "Cherry Upside-Down Cake", img: "img/cherry-upside-down-cake.jpg", blurb: "Glossy, jammy cherries baked into the top.", about: "Pitted cherries turn jammy in the brown sugar caramel.",
      ingredients: [udTop([I(2, "cup", "pitted cherries", "fresh or frozen, thawed and drained")]), udCake], steps: udSteps("Spread the cherries evenly over the sugar.") }),
    ud({ id: "blueberry-upside-down-cake", name: "Blueberry Upside-Down Cake", img: "img/blueberry-upside-down-cake.jpg", blurb: "A thick layer of jammy blueberries on top.", about: "Blueberries burst into a deep purple glaze.",
      ingredients: [udTop([I(2, "cup", "blueberries"), I(1, "tsp", "lemon zest", "optional")]), udCake], steps: udSteps("Scatter the blueberries (and zest) evenly over the sugar.") }),
    ud({ id: "strawberry-upside-down-cake", name: "Strawberry Upside-Down Cake", img: "img/strawberry-upside-down-cake.jpg", blurb: "Sliced strawberries caramelized into a ruby top.", about: "Halved strawberries in a brown sugar caramel. Best eaten the day it's baked.",
      ingredients: [udTop([I(2, "cup", "strawberries", "sliced or halved")]), udCake], steps: udSteps("Arrange the strawberries cut side down over the sugar.") }),

    /* ---------- Family recipe card ---------- */
    { id: "cream-puffs", name: "Cream Puffs with Rich Custard and Thin Chocolate Icing", img: "img/cream-puffs.jpg", category: "Dessert",
      source: "Family recipe cards (handwritten)", blurb: "Grandma's handwritten cream puff, custard and icing cards.",
      about: "Transcribed from three handwritten recipe cards: the puffs, the Rich Custard Filling and the Thin Chocolate Icing \"on back.\" Fill with sweetened whipped cream and powdered sugar, or with custard and a thin chocolate glaze.",
      prep: 40, cook: 50, chill: 120, servings: 8, yields: "8 large puffs", scale: false,
      ingredients: [
        { group: "Cream puffs", items: [I(1, "cup", "water"), I(0.5, "cup", "butter or margarine"), I(1, "cup", "flour"), I(4, "", "eggs")] },
        { group: "Rich custard filling", items: [I(1, "cup", "sugar"), I(12, "tbsp", "flour", "the card says 12 tbsp (3/4 cup)"), I(4, "cup", "milk"), I(4, "", "eggs", "beaten"), I(4, "tsp", "vanilla", "or other flavoring")] },
        { group: "Thin chocolate icing", items: [I(1, "oz", "unsweetened chocolate", "1 square"), I(1, "tsp", "butter or margarine"), I(2, "tbsp", "boiling water"), I(1, "cup", "confectioners' sugar", "sifted")] },
        { group: "Or instead", items: [T("Sweetened whipped cream and confectioners' sugar")] },
      ],
      steps: [
        "## Cream puffs",
        "Heat the oven to 400°F. Bring the water and butter to a rolling boil in a saucepan.",
        "Stir in the flour all at once. Stir vigorously over low heat until the mixture leaves the pan and forms a ball.",
        "Remove from the heat and beat in the eggs one at a time. Beat until the mixture is smooth and velvety.",
        "Drop from a spoon onto ungreased baking sheets.",
        "Bake until puffed, golden brown and dry: 45 to 50 minutes for 8 large puffs, less for smaller ones. Watch closely.",
        "Allow to cool slowly, away from drafts.",
        "Once cool, cut off the tops with a sharp knife and scoop out and discard any filaments of soft dough.",
        "## Rich custard filling",
        "Mix the sugar and flour together in a saucepan. Stir in the milk.",
        "Cook over low heat, stirring, until it boils. Boil 1 minute and remove from the heat.",
        "Stir a little of the hot mixture into the 4 beaten eggs, then blend that back into the hot mixture in the saucepan.",
        "Bring just to the boiling point and remove from the heat.",
        "Cool, then blend in the vanilla. Chill until cold before filling.",
        "## Thin chocolate icing",
        "Melt the chocolate and butter together over hot water.",
        "Remove from the hot water and blend in the boiling water and confectioners' sugar.",
        "Beat only until smooth, but not stiff.",
        "## Fill",
        "Fill the puffs with custard and frost with the thin chocolate icing, or fill with sweetened whipped cream and sprinkle with confectioners' sugar. Replace the tops.",
      ],
      tips: ["The icing card has a note for a big batch: 4 squares chocolate, 4 tsp butter and 1 box (1 lb) 10x powdered sugar.", "The custard makes about 4 cups, plenty for 8 large puffs with extra for snacking.", "Fill just before serving so the puffs stay crisp."] },

    /* ---------- More desserts ---------- */
    { id: "apple-pie-cheesecake", name: "Apple Pie Cheesecake", img: "img/apple-pie-cheesecake.jpg", category: "Dessert",
      source: "Chefclub (Facebook)", blurb: "Cheesecake baked inside a lattice-topped apple pie.",
      about: "\"Apple pie just got a cheesier upgrade.\" A pie crust in a springform pan, layered with cinnamon apples and cheesecake filling, finished with a lattice top and caramel.",
      prep: 45, cook: 75, chill: 360, servings: 12, yields: "one 9-inch deep pie", scale: false,
      note: "The video showed it being made without a recipe; this is built to match it.",
      ingredients: [{ group: "Crust", items: [I(2, "", "refrigerated pie crusts", "1 box"), I(1, "", "egg", "beaten, for brushing")] }, { group: "Apples", items: [I(4, "", "apples", "peeled and thinly sliced"), I(0.33, "cup", "brown sugar"), I(1, "tsp", "cinnamon"), I(2, "tbsp", "butter"), I(1, "tbsp", "flour")] }, { group: "Cheesecake", items: [I(16, "oz", "cream cheese", "softened"), I(0.5, "cup", "sugar"), I(2, "", "eggs"), I(0.5, "cup", "sour cream"), I(1, "tsp", "vanilla")] }, { group: "Finish", items: [T("Caramel sauce and chopped pecans")] }],
      steps: ["Cook the apples with the butter, brown sugar and cinnamon 5 minutes until just tender. Stir in the flour and cool.", "Heat the oven to 350°F. Press one crust into a 9-inch springform pan and up the sides.", "Beat the cream cheese and sugar until smooth; beat in the sour cream and vanilla, then the eggs on low.", "Spread half the apples in the crust, pour over the cheesecake filling, then top with the rest of the apples.", "Cut the second crust into strips and weave a lattice on top. Brush with egg.", "Bake 65 to 75 minutes until golden and the center barely jiggles (tent with foil if browning fast).", "Cool, then refrigerate at least 6 hours. Drizzle with caramel and pecans to serve."] },
    { id: "cinnamon-roll-cheesecake", name: "Cinnamon Roll Cheesecake", img: "img/cinnamon-roll-cheesecake.jpg", category: "Dessert",
      source: "Chefclub Network (Facebook)", blurb: "Cinnamon roll swirls standing in cheesecake, with cream cheese icing.",
      about: "Cinnamon roll spirals set into a crumb crust and baked in cheesecake. Indulgent comfort in every slice.",
      prep: 30, cook: 60, chill: 360, servings: 12, yields: "one 9-inch cheesecake", scale: false,
      note: "Built from the video; no written recipe was given.",
      ingredients: [{ group: "Crust", items: [I(1.5, "cup", "graham crumbs or crushed Biscoff"), I(5, "tbsp", "butter", "melted"), I(1, "tsp", "cinnamon")] }, { group: "Rolls", items: [I(1, "", "can cinnamon rolls (12 oz)", "icing set aside")] }, { group: "Cheesecake", items: [I(16, "oz", "cream cheese", "softened"), I(0.67, "cup", "sugar"), I(2, "", "eggs"), I(0.5, "cup", "sour cream"), I(1, "tsp", "vanilla"), I(1, "tsp", "cinnamon")] }],
      steps: ["Heat the oven to 325°F. Press the crumb mix into a 9-inch springform pan.", "Stand the cinnamon rolls on the crust, spaced apart.", "Beat the cream cheese and sugar smooth; add the sour cream, vanilla and cinnamon, then the eggs on low.", "Pour the filling around and over the rolls.", "Bake 55 to 65 minutes until the rolls are golden and the center barely jiggles.", "Cool, then refrigerate 6 hours. Warm the reserved icing and drizzle on top."] },
    { id: "blueberry-cheesecake-cookies", name: "Blueberry Cheesecake Cookies", img: "img/blueberry-cheesecake-cookies.svg", category: "Dessert",
      source: "NikaKitchen (Facebook)", blurb: "Blueberry cookies with a frozen cream cheese center, rolled in sugar.",
      about: "Blueberry-tinted cookie dough wrapped around a frozen sweet cream cheese center and rolled in sugar for a sparkly crinkle finish.",
      prep: 45, cook: 8, chill: 30, servings: 8, yields: "about 8 large cookies",
      ingredients: [{ group: "Blueberry reduction", items: [I(100, "g", "blueberries", "fresh or frozen")] }, { group: "Cream cheese filling", items: [I(120, "g", "cream cheese", "chilled"), I(40, "g", "powdered sugar")] }, { group: "Cookie dough", items: [I(100, "g", "unsalted butter", "softened"), I(70, "g", "brown sugar"), I(30, "g", "white sugar"), I(1, "", "egg", "room temperature"), I(200, "g", "all-purpose flour"), I(0.5, "tsp", "baking powder")] }, { group: "Coating", items: [T("Extra granulated sugar for rolling")] }],
      steps: ["Filling: mix the cream cheese and powdered sugar until smooth. Spoon into small balls on a parchment-lined plate and freeze at least 30 minutes until firm.", "Blueberries: cook in a skillet over medium heat until they release their juice and break down. Strain through a fine sieve, keeping the thick pulp. Cool slightly.", "Cream the butter, brown sugar and white sugar until pale and fluffy. Beat in the egg.", "Whisk the flour and baking powder. Add the cooled blueberry pulp to the butter mix, then fold in the flour just until a dough forms.", "Heat the oven to 350°F (180°C) and line a sheet with parchment.", "Flatten a portion of dough in your palm, set a frozen filling ball in the center, wrap the dough around it and seal completely.", "Roll each ball in sugar and space them out on the sheet.", "Bake about 8 minutes, until the edges are set and the centers still soft. Cool on the sheet."],
      tips: ["A commenter asked about vanilla: 1/2 tsp in the dough is a nice addition."] },
    { id: "air-fryer-apple-wedges", name: "Air Fryer Apple Wedges with Caramel Whipped Cream", img: "img/air-fryer-apple-wedges.jpg", category: "Dessert",
      source: "ClaRa Burt, Home Kitchen Recipes (Facebook)", blurb: "Cinnamon-sugar apple wedges with a caramel whipped cream dip.",
      about: "Crispy, sweet air-fried apple wedges dusted with cinnamon sugar, served with a caramel whipped cream dipping sauce.",
      prep: 10, cook: 10, servings: 4,
      ingredients: [{ group: "Apple wedges", items: [I(3, "", "large apples", "Honeycrisp or Granny Smith, cut into wedges"), I(1, "tbsp", "butter", "melted"), I(2, "tbsp", "sugar"), I(1, "tsp", "cinnamon")] }, { group: "Caramel whipped cream", items: [I(0.5, "cup", "heavy whipping cream"), I(2, "tbsp", "caramel sauce"), I(1, "tsp", "vanilla"), T("Extra caramel for drizzling, optional")] }],
      steps: ["Heat the air fryer to 375°F (190°C).", "Toss the apple wedges with the melted butter. Mix the sugar and cinnamon and sprinkle over to coat.", "Air fry in a single layer 8 to 10 minutes, shaking halfway, until tender and slightly crisp.", "Whip the cream, caramel and vanilla to soft peaks.", "Serve the warm wedges with the caramel cream and an extra drizzle of caramel."] },
    { id: "pumpkin-pineapple-whip", name: "Pumpkin Spice Pineapple Whip", img: "img/pumpkin-pineapple-whip.jpg", category: "Dessert",
      source: "Dole ad, \"a fall twist on DIY Dole Whip\"", blurb: "Soft-serve-style frozen pineapple whip with pumpkin and warm spice.",
      about: "A fall twist on the frozen pineapple soft serve: frozen pineapple and banana blended with pumpkin and pumpkin pie spice. The ad only linked to the recipe, so this is filled in.",
      prep: 10, cook: 0, servings: 2,
      ingredients: [{ group: "Whip", items: [I(2, "cup", "frozen pineapple chunks"), I(1, "", "frozen banana", "sliced"), I(0.5, "cup", "pumpkin purée"), I(1, "tsp", "pumpkin pie spice", "plus more to dust"), I(2, "tbsp", "maple syrup"), I(0.25, "cup", "coconut or almond milk", "as needed")] }],
      steps: ["Blend everything in a food processor or high-power blender, scraping down often, until thick and smooth like soft serve. Add milk a tablespoon at a time only if needed.", "Pipe or scoop into glasses and dust with spice. Serve right away, or freeze 20 minutes for a firmer swirl."] },
    { id: "chrusciki", name: "Chruściki (Polish Angel Wings)", img: "img/chrusciki.jpg", category: "Dessert",
      source: "Shuffle off to Buffalo (Facebook)", blurb: "Thin, crisp fried pastry ribbons dusted with powdered sugar.",
      about: "Polish angel wings, fried and sugared. A Buffalo bakery favorite that got its start at the Broadway Market. The dough is rolled paper-thin, cut, twisted and fried pale golden.",
      prep: 60, cook: 20, chill: 30, servings: 10, yields: "about 50 pieces",
      note: "The card listed ingredients without amounts; these are traditional proportions.",
      ingredients: [{ group: "Dough", items: [I(2, "cup", "flour"), I(1, "tbsp", "sugar"), I(0.25, "tsp", "salt"), I(5, "", "egg yolks"), I(1, "", "whole egg"), I(0.5, "cup", "sour cream"), I(1, "tbsp", "vinegar", "or vodka or rum"), I(1, "tsp", "vanilla", "optional")] }, { group: "Finish", items: [T("Oil or lard for frying"), T("Powdered sugar for dusting")] }],
      steps: ["Whisk the flour, sugar and salt.", "Beat the yolks and whole egg until thick and pale, then beat in the sour cream, vinegar and vanilla.", "Combine into a soft dough and knead 5 minutes until smooth. Wrap and chill 30 minutes.", "Roll a quarter of the dough at a time as thin as you possibly can (you should almost see through it).", "Cut into 1 1/2 x 4-inch strips. Cut a 1-inch slit down the middle of each and pull one end through the slit to twist.", "Fry a few at a time in 350°F oil for about 30 seconds per side, until pale golden.", "Drain on paper towels and dust heavily with powdered sugar."] },
    { id: "kahlua-caviar-pearls", name: "Kahlúa Caviar Pearls", img: "img/kahlua-caviar-pearls.jpg", category: "Dessert",
      source: "Kahlúa (Instagram), via @luxebaker", blurb: "Coffee liqueur pearls for ice cream, tiramisu and cocktails.",
      about: "Kahlúa set with gelatin and dripped into ice-cold oil to form little caviar pearls. Spoon them over desserts or drop them into drinks.",
      prep: 30, cook: 5, chill: 720, servings: 6, yields: "about 1/2 cup pearls",
      ingredients: [{ group: "Pearls", items: [I(12, "g", "powdered gelatin"), I(35, "g", "cold water"), I(100, "ml", "Kahlúa", "divided"), T("Vegetable oil, chilled overnight (a tall glass full)")] }],
      steps: ["Chill a tall glass of vegetable oil in the fridge overnight.", "Sprinkle the gelatin over the cold water, stir and let it hydrate 10 minutes.", "Gently melt the gelatin over a warm water bath or in the microwave until liquid.", "Warm 50 ml Kahlúa to 104 to 113°F (40 to 45°C). Whisk in the gelatin, then the remaining 50 ml Kahlúa.", "Keep the mixture fluid, about 95°F (35°C); rewarm gently if it thickens.", "Drip it with a pipette or syringe into the chilled oil. Drop from different heights for bigger or smaller pearls.", "Let them firm up, then strain carefully and rinse off the oil with cold water."],
      tips: ["Best the same day. To store, refrigerate in a jar submerged in more Kahlúa (they'll be firmer the next day).", "A commenter asked about adding them to thin chocolate sauce: spoon them on at the last second; warm sauce will melt them."] },
    { id: "liquor-cotton-candy", name: "Liquor-Flavored Cotton Candy", img: "img/liquor-cotton-candy.svg", category: "Dessert",
      source: "Vse.mogushi (Instagram reel, Jägermeister cotton candy)", blurb: "Spin herbal liqueur-flavored sugar in a cotton candy machine.",
      about: "Liquor won't spin in a cotton candy machine, but flavored sugar will. Mix the liqueur into sugar, dry it back into crystals, then spin. The reel used Jägermeister.",
      prep: 10, cook: 90, servings: 6,
      note: "Most of the alcohol cooks off while drying and spinning, so this is about flavor, not a buzz. Never pour liquid alcohol into a hot machine; it's a fire risk.",
      ingredients: [{ group: "Flavored sugar", items: [I(1, "cup", "granulated sugar"), I(2, "tbsp", "Jägermeister", "or bourbon, Fireball or any liqueur")] }],
      steps: ["Heat the oven to 200°F.", "Rub the liqueur into the sugar until it looks like damp sand.", "Spread thin on a parchment-lined sheet and dry in the oven 60 to 90 minutes, stirring every 20 minutes, until completely dry.", "Cool, then break up any clumps (pulse briefly in a blender if needed).", "Spin in a cotton candy machine following its directions, one scoop at a time."] },
  );
})();
