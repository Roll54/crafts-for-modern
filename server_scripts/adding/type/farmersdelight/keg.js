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
})
