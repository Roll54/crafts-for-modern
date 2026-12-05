ServerEvents.recipes(event => {
  event.custom({
    type: "brewinandchewin:fermenting",
    base_fluid: { amount: 1000, ingredient: { tag: "c:water" }, unit: "millibuckets" },
    experience: 1.0,
    ingredients: [
      { item: "roll_mod:hops_leaf" },
      { item: "roll_mod:hops_leaf" },
      { item: "minecraft:brown_mushroom" }
    ],
    result: { amount: 1000, id: "brewinandchewin:beer" },
    unit: "millibuckets"
  }).id("kubejs:fermenting/beer")

  const alcohols = ["vodka", "beer", "rice_wine", "egg_grog"]

  alcohols.forEach(name => {
    event.custom({
      type: "brewinandchewin:fermenting",
      base_fluid: { amount: 1000, ingredient: { fluid: `brewinandchewin:${name}` }, unit: "millibuckets" },
      experience: 1.0,
      ingredients: [
        { tag: "c:dusts/salt" },
        { item: "modern_industrialization:yeast_tiny_dust" },
        { item: "modern_industrialization:yeast_tiny_dust" }
      ],
      result: { amount: 1000, id: "modern_industrialization:acetic_acid" },
      temperature: 5,
      unit: "millibuckets"
    }).id(`kubejs:fermenting/acetic_acid_from_${name}`)
  })
})