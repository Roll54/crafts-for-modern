// Brewin' and Chewin' keg recipes, through roll_mod's KubeJS schemas (event.recipes.brewinandchewin.*),
// built like Modern Industrialization's: inputs and outputs are chained (itemIn, fluidIn, itemOut, fluidOut).
// See roll_mod docs/kubejs-brewinandchewin.md for every method.
ServerEvents.recipes(event => {
  const keg = event.recipes.brewinandchewin

  keg.fermenting()
    .itemIn('2x roll_mod:hops_leaf')
    .itemIn('minecraft:brown_mushroom')
    .fluidIn('#c:water') // 1000 mB
    .fluidOut(Fluid.of('brewinandchewin:beer', 1000))
    .experience(1)
    .id('kubejs:fermenting/beer')

  const alcohols = ['vodka', 'beer', 'rice_wine', 'egg_grog']

  alcohols.forEach(name => {
    keg.fermenting()
      .itemIn('#c:dusts/salt')
      .itemIn('2x modern_industrialization:yeast_tiny_dust')
      .fluidIn(`brewinandchewin:${name}`, 1000)
      .fluidOut(Fluid.of('modern_industrialization:acetic_acid', 1000))
      .temperature(5)
      .experience(1)
      .id(`kubejs:fermenting/acetic_acid_from_${name}`)
  })

  // Оцтова кислота з кега в скляну пляшку -> гербіцид 1-го рівня
  keg.keg_pouring()
    .fluidIn(Fluid.of('modern_industrialization:acetic_acid', 20))
    .itemIn('minecraft:glass_bottle')
    .itemOut('roll_mod:herbicide_tier_1')
    .id('kubejs:keg_pouring/herbicide_tier_1_from_acetic_acid')
})
