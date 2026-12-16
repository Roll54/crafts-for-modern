ServerEvents.recipes(event => {

event.recipes.modern_industrialization.lv_ore_washer(32, 16)
.itemIn("1x roll_mod:crushed_magnetite_ore")
.fluidIn("250x modern_industrialization:mercury")
.itemOut("1x roll_mod:purified_magnetite_ore")
.itemOut("1x roll_mod:gold_amalgam_dust");

event.recipes.modern_industrialization.lv_ore_washer(32, 16)
.itemIn("1x roll_mod:crushed_bornite_ore")
.fluidIn("250x modern_industrialization:mercury")
.itemOut("1x roll_mod:purified_bornite_ore")
.itemOut("1x roll_mod:gold_amalgam_dust");

event.recipes.modern_industrialization.lv_ore_washer(32, 16)
.itemIn("1x roll_mod:crushed_chalcopyrite_ore")
.fluidIn("250x modern_industrialization:mercury")
.itemOut("1x roll_mod:purified_chalcopyrite_ore")
.itemOut("1x roll_mod:gold_amalgam_dust");

event.recipes.modern_industrialization.lv_ore_washer(32, 16)
.itemIn("1x roll_mod:crushed_galena_ore")
.fluidIn("250x modern_industrialization:mercury")
.itemOut("1x roll_mod:purified_galena_ore")
.itemOut("1x roll_mod:silver_amalgam_dust");

event.recipes.modern_industrialization.lv_ore_washer(32, 16)
.itemIn("1x roll_mod:crushed_quartz_ore")
.fluidIn("500x modern_industrialization:mercury")
.itemOut("1x roll_mod:purified_quartz_ore")
.itemOut("1x roll_mod:silver_amalgam_dust")
.itemOut("1x roll_mod:gold_amalgam_dust");

event.recipes.modern_industrialization.lv_ore_washer(32, 16)
.itemIn("1x roll_mod:crushed_quartz_ore")
.fluidIn("500x modern_industrialization:mercury")
.itemOut("1x roll_mod:purified_quartz_ore")
.itemOut("1x roll_mod:silver_amalgam_dust")
.itemOut("1x roll_mod:gold_amalgam_dust");

event.recipes.modern_industrialization.lv_ore_washer(32, 20)
.itemIn("1x roll_mod:crushed_quartz_ore")
.itemIn("1x roll_mod:crushed_quartz_ore")
.fluidIn("500x modern_industrialization:mercury")//todo ЛОРП НАДА ПАМІНЯТЬ ЦИФРИ МІСЦЯМИ БО ЦЕ ЛЕГАСІ КОД!
.itemOut("1x roll_mod:purified_quartz_ore");

function plantToOre(
  oreName,
  plantItem,
  numberOfPlants,
  outputOreNumber,
  optionalOutput,
  optionalOutputNumber
) {
  let recipe = event.recipes.modern_industrialization.lv_ore_washer(32, 60)
    .itemIn(`1x roll_mod:crushed_${oreName}_ore`)
    .itemIn(`${numberOfPlants}x ${plantItem}`)
    .fluidIn(`1500x modern_industrialization:sodium_persulfate`)
    .itemOut(`${outputOreNumber}x roll_mod:purified_${oreName}_ore`)

  if (optionalOutput !== null) {
    recipe.itemOut(`${optionalOutputNumber}x ${optionalOutput}`)
  }

  return recipe
}

plantToOre(
  "nickel",
  "roll_mod:nikelia_flowers",
  20,
  4,
  "modern_industrialization:platinum_dust",
  1
)

plantToOre(
  "blue_topaz",
  "roll_mod:fluorite_pineapple",
  3,
  5,
  null,
  1
)

plantToOre(
  "topaz",
  "roll_mod:fluorite_pineapple",
  3,
  5,
  null,
  1
)

plantToOre(
  "fluorite",
  "roll_mod:fluorite_pineapple",
  4,
  6,
  null,
  1
)

plantToOre(
  "rutile",
  "roll_mod:rutile_bell_pepper",
  4,
  6,
  null,
  1
)

// Паровий рудопромивач: промивка пилу порід (сталевий, до 4 EU/t)
const rockDustWashing = [
  ['diorite_dust',   ['salt_dust', 'nickel_dust', 'saltpeter_dust']],
  ['andesite_dust',  ['cassiterite_dust', 'yellow_limonite_dust', 'rock_salt_dust']],
  ['granite_dust',   ['bauxite_dust', 'hematite_dust', 'lignite_coal_dust']],
  ['basalt_dust',    ['chalcopyrite_dust', 'sphalerite_dust', 'trona_dust']],
  ['end_stone_dust', ['olivine_dust', 'pyrolusite_dust', 'chromite_dust']]
]

rockDustWashing.forEach(([input, outputs]) => {
  const r = event.recipes.modern_industrialization.steam_ore_washer(4, 200)
    .itemIn(`1x roll_mod:${input}`)
    .fluidIn("200x minecraft:water")
  outputs.forEach(o => r.itemOut(`1x roll_mod:${o}`, 0.35))
})

})
