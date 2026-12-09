/* Editable content for the Kitchen and Gallery sections.
   To add a recipe: copy one block, put the photo in assets/img/recipes/, and set "img".
   tags: any of "bake", "chocolate", "millet". */

window.SITE = {
  contact: {
    email: "aditiashok896@gmail.com",
    linkedin: "https://www.linkedin.com/in/aditi-nagdive-981a91222"
  },

  recipes: [
    { title: "Patisserie Platter", kicker: "Bakery & patisserie course, Pune", img: "assets/img/recipes/patisserie-platter.jpg", tags: ["bake"],
      blurb: "Pastry fingers, fruit tarts and piped cream cakes from my bakery and patisserie training.",
      points: ["Short-crust and choux-style bases", "Piped creams and fresh fruit finishes", "Plating and presentation"] },
    { title: "Fruit Cream Tarts", kicker: "Patisserie", img: "assets/img/recipes/bakes-fruit-tarts-platter.jpg", tags: ["bake"],
      blurb: "Crisp tart shells piped with cream and topped with fresh fruit and berries.",
      points: ["Blind-baked short-crust shells", "Piped cream fillings"] },
    { title: "Tart Prep", kicker: "Behind the bench", img: "assets/img/recipes/tart-prep-strawberries.jpg", tags: ["bake"],
      blurb: "Docked tart shells and pastry bars ready for filling, with fresh strawberries for the finish.",
      points: ["Docking for an even bake", "Mise en place before assembly"] },
    { title: "Muffins & Cupcakes", kicker: "Bakes", img: "assets/img/recipes/muffins-cupcakes.jpg", tags: ["bake"],
      blurb: "A platter of chocolate-chip muffins and frosted cupcakes.",
      points: ["Batter-based bakes", "Buttercream piping"] },
    { title: "Shaped Bread Rolls", kicker: "Breads", img: "assets/img/recipes/bread-rolls-flower.jpg", tags: ["bake"],
      blurb: "Enriched dough shaped into flowers, knots and twists, served warm with butter and jam.",
      points: ["Enriched yeast dough", "Hand-shaping techniques"] },
    { title: "Cheese Breads", kicker: "Breads", img: "assets/img/recipes/bakes-cheese-breads-labelled-aditi.jpg", tags: ["bake"],
      blurb: "Golden loaves baked with a cheesy crust.",
      points: ["Long proof for a soft crumb"] },
    { title: "Hand-painted Chocolate Bar", kicker: "Confectionery", img: "assets/img/recipes/chocolate-gold-olive.jpg", tags: ["chocolate"],
      blurb: "A moulded dark chocolate bar with an olive-branch relief, finished in edible gold.",
      points: ["Tempering and moulding", "Edible lustre finish"] },
    { title: "Festive Chocolate Bar", kicker: "Confectionery", img: "assets/img/recipes/chocolate-happy-diwali-bar.jpg", tags: ["chocolate"],
      blurb: "A hand-lettered Diwali chocolate bar with gold shimmer.",
      points: ["Moulded and hand-decorated"] },
    { title: "Moulded Chocolates", kicker: "Process", img: "assets/img/recipes/chocolate-moulding-process.jpg", tags: ["chocolate"],
      blurb: "Filling silicone moulds for patterned bars. I later trained in bean-to-bar chocolate making at Naviluna, Mysuru.",
      points: ["Tempering and moulding", "Bean-to-bar training, 2024"] },
    { title: "Pearl Millet Milk Ice Cream", kicker: "My master's research", emoji: "🍨", img: "", tags: ["millet"],
      blurb: "Low-sugar and dairy-free, made with pearl millet milk. Sensory-tested with consumers and backed by a 200+ person acceptance survey.",
      points: ["Dairy-free pearl millet milk base", "Reduced sugar", "75% acceptance in sensory trials"] }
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
