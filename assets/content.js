/* Editable content for the site.
   Recipes: each one gets its own page (open a card, or link to #recipe/<slug>).
   tags: any of "bake", "chocolate", "millet".
   nutrition: per serving, approximate values (kcal, protein g, carbs g, fat g).
   Ingredients, steps and nutrition are standard working versions: edit them to match Aditi's exact recipes. */

window.SITE = {
  contact: {
    email: "aditiashok896@gmail.com",
    linkedin: "https://www.linkedin.com/in/aditi-nagdive-981a91222",
    // Free form delivery through FormSubmit (no account). The first message sends Aditi a one-time activation email.
    formEndpoint: "https://formsubmit.co/ajax/aditiashok896@gmail.com"
  },

  recipes: [
    { slug: "patisserie-platter", title: "Patisserie Platter", kicker: "Bakery & patisserie course, Pune",
      img: "assets/img/recipes/patisserie-platter.jpg", tags: ["bake"],
      blurb: "Pastry fingers, fruit tarts and piped cream cakes from my bakery and patisserie training.",
      time: "3 hrs", yield: "24 pieces", level: "Advanced",
      ingredients: ["250 g refined flour", "125 g cold butter", "80 g icing sugar", "1 egg + 1 yolk", "300 ml whipping cream", "Fresh strawberries, kiwi and berries", "Apricot glaze for shine"],
      steps: ["Rub cold butter into flour and icing sugar, bind with egg and chill the dough for 45 minutes.", "Roll to 3 mm, line tart and finger moulds, dock and blind-bake at 170 °C until golden.", "Whip cream to stiff peaks and fill piping bags with star and round nozzles.", "Pipe fillings, top with cut fruit and brush with warm apricot glaze.", "Plate in rows by colour and height for a balanced platter."],
      nutrition: { kcal: 233, protein: 3, carbs: 26, fat: 13, serving: "1 pastry (60 g)" },
      tip: "Keep every component cold until assembly; warm butter is the enemy of a crisp, short crust." },

    { slug: "fruit-cream-tarts", title: "Fruit Cream Tarts", kicker: "Patisserie",
      img: "assets/img/recipes/bakes-fruit-tarts-platter.jpg", tags: ["bake"],
      blurb: "Crisp tart shells piped with cream and topped with fresh fruit and berries.",
      time: "2 hrs", yield: "12 tarts", level: "Intermediate",
      ingredients: ["12 blind-baked short-crust shells", "250 ml whipping cream", "2 tbsp icing sugar", "½ tsp vanilla", "Seasonal fruit: strawberry, kiwi, grape, pomegranate", "Mint leaves to finish"],
      steps: ["Bake the shells and cool them fully on a rack so the base stays crisp.", "Whip cream with icing sugar and vanilla to firm peaks.", "Pipe a swirl into each shell.", "Arrange cut fruit on top, largest pieces first.", "Finish with mint and serve within a few hours."],
      nutrition: { kcal: 207, protein: 3, carbs: 24, fat: 11, serving: "1 tart (70 g)" },
      tip: "A thin layer of melted white chocolate inside the shell keeps it from going soggy." },

    { slug: "tart-shells", title: "Pâte Sucrée Shells", kicker: "Behind the bench",
      img: "assets/img/recipes/tart-prep-strawberries.jpg", tags: ["bake"],
      blurb: "Docked tart shells and pastry bars ready for filling, with fresh strawberries for the finish.",
      time: "1 hr 30 min", yield: "16 shells", level: "Intermediate",
      ingredients: ["200 g refined flour", "100 g butter, cubed and cold", "70 g icing sugar", "25 g almond flour", "1 egg", "Pinch of salt"],
      steps: ["Cream butter and icing sugar just until smooth.", "Add egg, then fold in flour, almond flour and salt without overworking.", "Chill, roll between parchment and line the moulds.", "Dock with a fork so the base bakes flat.", "Bake at 170 °C for 12 to 15 minutes until evenly golden."],
      nutrition: { kcal: 144, protein: 2, carbs: 16, fat: 8, serving: "1 shell (30 g)" },
      tip: "Docking and a well-chilled dough are what give clean, straight sides." },

    { slug: "muffins-cupcakes", title: "Muffins & Cupcakes", kicker: "Bakes",
      img: "assets/img/recipes/muffins-cupcakes.jpg", tags: ["bake"],
      blurb: "A platter of chocolate-chip muffins and frosted cupcakes.",
      time: "1 hr", yield: "12 muffins", level: "Easy",
      ingredients: ["250 g refined flour", "150 g sugar", "2 tsp baking powder", "2 eggs", "120 ml oil", "200 ml milk", "100 g chocolate chips", "Buttercream for the cupcakes"],
      steps: ["Whisk the dry ingredients in one bowl and the wet in another.", "Fold together in a few strokes: a lumpy batter gives a tender crumb.", "Stir in chocolate chips and fill the cases two-thirds full.", "Bake at 180 °C for 20 to 22 minutes, until a skewer comes out clean.", "Cool completely before piping buttercream on the cupcakes."],
      nutrition: { kcal: 340, protein: 5, carbs: 44, fat: 16, serving: "1 muffin (90 g)" },
      tip: "Start at 200 °C for the first five minutes for a taller, domed top." },

    { slug: "shaped-bread-rolls", title: "Shaped Bread Rolls", kicker: "Breads",
      img: "assets/img/recipes/bread-rolls-flower.jpg", tags: ["bake"],
      blurb: "Enriched dough shaped into flowers, knots and twists, served warm with butter and jam.",
      time: "3 hrs (with proofing)", yield: "16 rolls", level: "Intermediate",
      ingredients: ["500 g bread flour", "7 g instant yeast", "40 g sugar", "8 g salt", "1 egg", "260 ml warm milk", "50 g soft butter", "Egg wash and sesame seeds"],
      steps: ["Knead flour, yeast, sugar, salt, egg and milk for 8 minutes, then work in the butter.", "Proof until doubled, about 1 hour.", "Divide into 50 g pieces and shape flowers, knots and twists.", "Proof again for 40 minutes, then brush with egg wash and add seeds.", "Bake at 190 °C for 15 to 18 minutes until deep golden."],
      nutrition: { kcal: 150, protein: 4.5, carbs: 25, fat: 3.5, serving: "1 roll (50 g)" },
      tip: "Weigh each piece: equal sizes mean an even bake and a professional-looking tray." },

    { slug: "cheese-breads", title: "Cheese Breads", kicker: "Breads",
      img: "assets/img/recipes/bakes-cheese-breads-labelled-aditi.jpg", tags: ["bake"],
      blurb: "Golden loaves baked with a cheesy crust.",
      time: "3 hrs 30 min", yield: "2 loaves", level: "Intermediate",
      ingredients: ["500 g bread flour", "7 g instant yeast", "10 g salt", "15 g sugar", "320 ml water", "30 g butter", "150 g grated processed and mozzarella cheese", "Dried herbs and chilli flakes"],
      steps: ["Mix and knead to a smooth, elastic dough.", "Bulk proof for 75 minutes for a soft crumb.", "Shape into loaves, laminating half the cheese inside.", "Final proof, then top with the remaining cheese and herbs.", "Bake at 200 °C for 25 to 30 minutes and cool on a rack before slicing."],
      nutrition: { kcal: 187, protein: 7, carbs: 24, fat: 7, serving: "1 slice (60 g)" },
      tip: "Add the topping cheese only after the final proof so it browns instead of sliding off." },

    { slug: "hand-painted-chocolate", title: "Hand-painted Chocolate Bar", kicker: "Confectionery",
      img: "assets/img/recipes/chocolate-gold-olive.jpg", tags: ["chocolate"],
      blurb: "A moulded dark chocolate bar with an olive-branch relief, finished in edible gold.",
      time: "2 hrs", yield: "4 bars", level: "Advanced",
      ingredients: ["400 g dark couverture (55 to 70%)", "Edible gold lustre dust", "Food-grade alcohol to make the paint", "Relief bar moulds"],
      steps: ["Temper the couverture: melt to 45 °C, cool to 27 °C, rewarm to 31 °C.", "Fill clean, polished moulds and tap out the air bubbles.", "Set at 15 to 18 °C, then demould for a high-gloss surface.", "Mix lustre with a few drops of alcohol and paint the raised relief.", "Let the alcohol evaporate, then wrap."],
      nutrition: { kcal: 146, protein: 2, carbs: 12, fat: 10, serving: "25 g" },
      tip: "Polish moulds with cotton wool before filling; that's where the shine comes from." },

    { slug: "festive-chocolate-bar", title: "Festive Chocolate Bar", kicker: "Confectionery",
      img: "assets/img/recipes/chocolate-happy-diwali-bar.jpg", tags: ["chocolate"],
      blurb: "A hand-lettered Diwali chocolate bar with gold shimmer.",
      time: "1 hr 30 min", yield: "4 bars", level: "Intermediate",
      ingredients: ["400 g milk couverture", "50 g white chocolate for lettering", "Gold shimmer dust", "Parchment piping cones"],
      steps: ["Temper the milk chocolate and mould the bars.", "Temper the white chocolate and fill a small parchment cone.", "Pipe the greeting freehand onto the set bar.", "Dust lightly with gold shimmer.", "Pack in foil and a festive sleeve."],
      nutrition: { kcal: 136, protein: 2, carbs: 14, fat: 8, serving: "25 g" },
      tip: "Practise the lettering on parchment first; tempered chocolate gives you about five minutes." },

    { slug: "moulded-chocolates", title: "Moulded Chocolates", kicker: "Process",
      img: "assets/img/recipes/chocolate-moulding-process.jpg", tags: ["chocolate"],
      blurb: "Filling silicone moulds for patterned bars. I later trained in bean-to-bar chocolate making at Naviluna, Mysuru.",
      time: "2 hrs", yield: "30 pieces", level: "Intermediate",
      ingredients: ["500 g tempered couverture", "Fillings: ganache, praline or dry fruit", "Silicone and polycarbonate moulds", "Scraper and piping bags"],
      steps: ["Shell the moulds with tempered chocolate and tip out the excess.", "Let the shells set, then pipe in the filling and leave a 2 mm gap.", "Cap with more tempered chocolate and scrape clean.", "Set completely before demoulding.", "Store at 16 to 18 °C, away from humidity."],
      nutrition: { kcal: 104, protein: 1.5, carbs: 11, fat: 6, serving: "2 pieces (20 g)" },
      tip: "Bean-to-bar training taught me that roast and conch time shape flavour long before moulding does." },

    { slug: "pearl-millet-ice-cream", title: "Pearl Millet Milk Ice Cream", kicker: "My master's research",
      emoji: "🍨", img: "", tags: ["millet"],
      blurb: "Low-sugar and dairy-free, made with pearl millet milk. Sensory-tested with consumers and backed by a 200+ person acceptance survey.",
      time: "Research project", yield: "Pilot batches", level: "R&D",
      ingredients: ["Pearl millet (bajra), cleaned and soaked", "Water for millet milk extraction", "Reduced-level natural sweetener", "Plant-based fat source", "Stabiliser for a smooth body", "Natural flavouring"],
      steps: ["Soak, grind and filter pearl millet to extract millet milk.", "Formulate the mix with reduced sugar and a stabiliser, then pasteurise.", "Age the mix, freeze and churn to build overrun.", "Analyse nutrition and run sensory evaluation with consumer panels.", "Survey 200+ people on awareness and acceptance of millet products."],
      nutrition: { kcal: 142, protein: 3.5, carbs: 22, fat: 4.5, serving: "100 g scoop" },
      tip: "Millet milk needs careful filtration and stabilising; that's what turns a grainy mix into a creamy scoop." }
  ],

  gallery: [
    { img: "assets/img/lab/lab-fat-extraction-unit-millet-samples.jpg", caption: "Fat extraction on millet samples" },
    { img: "assets/img/lab/lab-laminar-flow-micro.jpg", caption: "Microbiology under laminar flow" },
    { img: "assets/img/recipes/patisserie-platter.jpg", caption: "Patisserie platter" },
    { img: "assets/img/lab/lab-kjeldahl-protein-digestion.jpg", caption: "Kjeldahl protein digestion" },
    { img: "assets/img/lab/lab-incubator-petri.jpg", caption: "Plates in the incubator" },
    { img: "assets/img/lab/lab-atomic-absorption-spectrometer.jpg", caption: "Atomic absorption spectrometry" },
    { img: "assets/img/recipes/chocolate-gold-olive.jpg", caption: "Hand-finished chocolate" },
    { img: "assets/img/lab/lab-hplc-instrument.jpg", caption: "HPLC analysis" },
    { img: "assets/img/lab/lab-feed-trials-2024.jpg", caption: "Feed sample trials, 2024" },
    { img: "assets/img/lab/lab-desiccator-samples.jpg", caption: "Samples in the desiccator" },
    { img: "assets/img/lab/lab-food-processing-plant.jpg", caption: "Pilot food processing plant" }
  ]
};
