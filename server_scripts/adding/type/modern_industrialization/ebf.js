ServerEvents.recipes(event => {

  event.recipes.modern_industrialization.blast_furnace(2, 120)
    .itemIn("1x roll_mod:diamond_alloy_dust")
    .itemOut("1x roll_mod:diamond_alloy_ingot")

  event.recipes.modern_industrialization.blast_furnace(64, 400)
  .itemIn("1x roll_mod:zinc_sulfur_mixture")
  .itemOut("1x roll_mod:unactivated_zinc_sulfide_powder")

  event.recipes.modern_industrialization.blast_furnace(64, 400)
  .itemIn("1x roll_mod:luminescent_mixture")
  .itemOut("1x roll_mod:synthetic_glowstone_dust")

// Пил у злитки
  event.recipes.modern_industrialization.blast_furnace(8, 100)
  .itemIn("1x modern_industrialization:electrum_dust")
  .itemOut("1x modern_industrialization:electrum_ingot")

  event.recipes.modern_industrialization.blast_furnace(64, 200)
  .itemIn("1x modern_industrialization:stainless_steel_dust")
  .itemOut("1x modern_industrialization:stainless_steel_ingot")

  event.recipes.modern_industrialization.blast_furnace(64, 400)
  .itemIn("1x modern_industrialization:palladium_dust")
  .itemOut("1x modern_industrialization:palladium_ingot")

  event.recipes.modern_industrialization.blast_furnace(64, 200)
  .itemIn("1x modern_industrialization:ruthenium_dust")
  .itemOut("1x modern_industrialization:ruthenium_hot_ingot")

  event.recipes.modern_industrialization.blast_furnace(256, 100)
  .itemIn("1x modern_industrialization:rhodium_dust")
  .itemOut("1x modern_industrialization:rhodium_hot_ingot")
    
  event.recipes.modern_industrialization.blast_furnace(64, 200)
  .itemIn("1x modern_industrialization:sunnarium_dust")
  .fluidIn("500x modern_industrialization:helium")
  .itemOut("1x modern_industrialization:sunnarium_ingot")    
  

// Пил у рідини

  // Рідкий літій (температура плавлення ~180 °C)
  event.recipes.modern_industrialization.blast_furnace(8, 100)
  .itemIn("1x roll_mod:lithium_dust")
  .fluidOut("100x modern_industrialization:molten_lithium")
  
  event.recipes.modern_industrialization.blast_furnace(4, 1200)
  .itemIn("1x modern_industrialization:soldering_alloy_block")
  .fluidOut("1000x modern_industrialization:soldering_alloy")

  event.recipes.modern_industrialization.blast_furnace(96, 100)
  .itemIn("1x minecraft:glowstone_dust")
  .itemIn("1x roll_mod:1_circuit", 0.0)
  .fluidOut("250x modern_industrialization:molten_glowstone")

  event.recipes.modern_industrialization.blast_furnace(96, 300)
  .itemIn("1x minecraft:glowstone")
  .itemIn("1x roll_mod:1_circuit", 0.0)
  .fluidOut("1000x modern_industrialization:molten_glowstone")

  event.recipes.modern_industrialization.blast_furnace(4, 1200)
  .itemIn("1x minecraft:redstone_block")
  .fluidOut("1000x modern_industrialization:molten_redstone")

  event.recipes.modern_industrialization.blast_furnace(256, 800)
  .itemIn("1x modern_industrialization:rhodium_plated_palladium_dust")
  .itemIn("1x roll_mod:2_circuit", 0.0)
  .itemOut("1x modern_industrialization:rhodium_plated_palladium_hot_ingot")

  event.recipes.modern_industrialization.blast_furnace(128, 200)
  .itemIn("1x modern_industrialization:chrome_vanadium_steel_dust")
  .itemOut("1x modern_industrialization:chrome_vanadium_steel_hot_ingot")

  event.recipes.modern_industrialization.blast_furnace(512, 200)
  .itemIn("1x modern_industrialization:tunstensteel_dust")
  .itemOut("1x modern_industrialization:tunstensteel_hot_ingot")
  
  event.recipes.modern_industrialization.blast_furnace(512, 200)
  .itemIn("1x modern_industrialization:osmiridium_dust")
  .itemOut("1x modern_industrialization:osmiridium_hot_ingot")

  // 1024 EU/t: лише обертова подова піч.
  event.recipes.modern_industrialization.blast_furnace(1024, 200)
  .itemIn("1x modern_industrialization:niobium_titanium_alloy_dust")
  .itemOut("1x modern_industrialization:niobium_titanium_alloy_hot_ingot")

  event.recipes.modern_industrialization.blast_furnace(512, 200)
  .itemIn("1x modern_industrialization:titanium_64_dust")
  .itemOut("1x modern_industrialization:titanium_64_hot_ingot")

  event.recipes.modern_industrialization.blast_furnace(128, 1200)
  .itemIn("4x modern_industrialization:tungsten_wire")
  .itemIn("4x modern_industrialization:titanium_tiny_dust")
  .itemOut("4x modern_industrialization:tungsten_cable")

  event.recipes.modern_industrialization.blast_furnace(256, 200)
  .itemIn("1x modern_industrialization:incoloy_dust")
  .itemOut("1x modern_industrialization:incoloy_hot_ingot")

  //інша ххрінь

event.recipes.modern_industrialization.blast_furnace(2, 120)
    .itemIn("5x roll_mod:sulfur_saltpeter_mixture")
    .fluidIn("1000x minecraft:water")
    .fluidOut("1000x modern_industrialization:sulfuric_acid")
  
event.recipes.modern_industrialization.blast_furnace(64, 400)
  .itemIn("10x roll_mod:ilmenite_dust")
  .itemIn("4x modern_industrialization:carbon_dust")
  .itemOut("6x roll_mod:rutile_iron")
  
  // 512 EU/t вимагає вольфрамових котушок для обох способів виплавки титану.
  event.recipes.modern_industrialization.blast_furnace(512, 400)
    .biome("ad_astra:orbit")
    .itemIn("2x modern_industrialization:magnesium_dust")
    .fluidIn("1000x modern_industrialization:titanium_tetrachloride")
    .itemOut("1x modern_industrialization:titanium_hot_ingot")
    .fluidOut("1500x modern_industrialization:magnesium_chloride")

  event.recipes.modern_industrialization.blast_furnace(512, 400)
    .biome("ad_astra:orbit")
    .itemIn("1x #c:dusts/titanium")
    .itemOut("1x modern_industrialization:titanium_hot_ingot")

  event.recipes.modern_industrialization.blast_furnace(512, 500)
  .itemIn("20x roll_mod:raw_molybdenum")
  .itemIn("10x modern_industrialization:carbon_dust")
  .fluidIn("15000x modern_industrialization:sulfuric_acid")
  .itemOut("20x roll_mod:molybdenum_dust")
  .fluidOut("50x modern_industrialization:molten_rhenium")

  event.recipes.modern_industrialization.blast_furnace(512, 500)
  .itemIn("15x roll_mod:raw_tantalite")
  .itemIn("10x modern_industrialization:carbon_dust")
  .fluidIn("1000x modern_industrialization:sulfuric_acid")
  .itemOut("15x modern_industrialization:tantalum_dust")
  .fluidOut("75x modern_industrialization:molten_rhenium") 

    event.recipes.modern_industrialization.blast_furnace(96, 100)
  .itemIn("1x minecraft:ancient_debris")
  .itemOut("6x minecraft:netherite_scrap")
  .itemOut("6x minecraft:netherite_scrap", 0.5)

  event.recipes.modern_industrialization.blast_furnace(128, 100)
  .itemIn("1x modern_industrialization:magnalium_dust")
  .itemOut("1x modern_industrialization:magnalium_ingot")

  event.recipes.modern_industrialization.blast_furnace(128, 20)
  .itemIn("2x roll_mod:vanadium_magnetite_dust")
  .itemOut("3x roll_mod:vanadium_slag_dust")

  event.recipes.modern_industrialization.blast_furnace(32, 200)
    .itemIn("7x roll_mod:tungstic_acid_dust")
    .itemOut("4x roll_mod:tungsten_trioxide")

event.recipes.modern_industrialization.blast_furnace(128, 800)
    .itemIn("4x roll_mod:tungsten_trioxide")
    .fluidIn("6000x modern_industrialization:hydrogen")
    .itemOut("1x modern_industrialization:tungsten_ingot")

    event.recipes.modern_industrialization.blast_furnace(32, 100)
  .itemIn("4x #c:dusts/quartz")
  .itemIn("3x roll_mod:sodium_carbonate")
  .itemOut("3x ae2:quartz_glass")

      event.recipes.modern_industrialization.blast_furnace(64, 100)
  .itemIn("4x ae2:quartz_glass")
  .itemIn("12x ae2:fluix_dust")
  .itemOut("4x ae2:quartz_vibrant_glass")

event.recipes.modern_industrialization.blast_furnace(8, 100)
.itemIn("1x #c:sands")
.itemIn("1x roll_mod:sodium_carbonate")
.itemOut("5x minecraft:glass")

event.recipes.modern_industrialization.blast_furnace(32, 100)
.itemIn("8x #c:glass_blocks")
.itemIn("4x #c:dusts/certus_quartz")
.itemOut("5x ae2:quartz_fiber")

event.recipes.modern_industrialization.blast_furnace(48, 100)
.itemIn("1x roll_mod:energium_dust")
.fluidOut("50x modern_industrialization:molten_energium")

event.recipes.modern_industrialization.blast_furnace(48, 100)
.itemIn("1x modern_industrialization:enderium_dust")
.fluidIn("60x extended_industrialization:blazing_essence")
.itemOut("1x modern_industrialization:enderium_ingot")

event.recipes.modern_industrialization.blast_furnace(48, 16000)
.itemIn("64x #c:dusts/ruby")
.fluidIn("6000x modern_industrialization:nitrogen")
.itemOut("1x roll_mod:red_lens")

event.recipes.modern_industrialization.blast_furnace(48, 16000)
.itemIn("64x #c:dusts/emerald")
.fluidIn("6000x modern_industrialization:nitrogen")
.itemOut("1x roll_mod:green_lens")

event.recipes.modern_industrialization.blast_furnace(48, 16000)
.itemIn("64x #c:dusts/topaz")
.fluidIn("6000x modern_industrialization:nitrogen")
.itemOut("1x roll_mod:yellow_lens")

event.recipes.modern_industrialization.blast_furnace(48, 16000)
.itemIn("64x #c:dusts/salt")
.fluidIn("6000x modern_industrialization:nitrogen")
.itemOut("1x roll_mod:white_lens")

event.recipes.modern_industrialization.blast_furnace(48, 16000)
.itemIn("64x #c:dusts/lazurite")
.fluidIn("6000x modern_industrialization:nitrogen")
.itemOut("1x roll_mod:light_blue_lens")


event.recipes.modern_industrialization.blast_furnace(128, 200)
.itemIn("64x modern_industrialization:silicon_ingot")
.itemIn("1x minecraft:quartz")
.itemOut("1x modern_industrialization:monocrystalline_silicon")
.fluidIn("1250x modern_industrialization:helium")

event.recipes.modern_industrialization.blast_furnace(64, 200)
.itemIn("32x modern_industrialization:silicon_block")
.itemIn("16x roll_mod:lapotron_large_crystal")
.itemOut("1x roll_mod:blue_boule")
.fluidIn("500x modern_industrialization:helium")

event.recipes.modern_industrialization.blast_furnace(512, 200)
.itemIn("1x roll_mod:blue_boule")
.itemIn("64x ae2:fluix_pearl")
.itemOut("1x roll_mod:purple_boule")
.fluidIn("1500x modern_industrialization:helium")

event.recipes.modern_industrialization.blast_furnace(128, 100)
.itemIn("64x minecraft:sugar")
.itemIn("16x modern_industrialization:plutonium_ingot")
.itemOut("1x roll_mod:very_nutritious_candy")

event.recipes.modern_industrialization.blast_furnace(128, 200)
.itemIn("4x roll_mod:alumina_dust")
.itemOut("1x roll_mod:alumina_ceramic_plate")

// Літієва склокераміка (Li2O-Al2O3-SiO2): літій знижує температуру спікання
event.recipes.modern_industrialization.blast_furnace(128, 200)
.itemIn("3x roll_mod:alumina_dust")
.itemIn("2x modern_industrialization:silicon_dust")
.itemIn("1x roll_mod:lithium_dust")
.itemOut("2x roll_mod:alumina_ceramic_plate")

event.recipes.modern_industrialization.blast_furnace(128, 100)
.itemIn("64x roll_mod:nether_star_dust")
.fluidIn("8000x extended_industrialization:blazing_essence")
.itemOut("1x roll_mod:pale_lens")

event.recipes.modern_industrialization.blast_furnace(128, 60)
.itemIn("2x modern_industrialization:carbon_dust")
.itemIn("3x roll_mod:flint_dust")
.itemOut("1x modern_industrialization:silicon_dust")
.fluidOut("4000x modern_industrialization:carbon_dioxide")

event.recipes.modern_industrialization.blast_furnace(128, 400)
.itemIn("8x modern_industrialization:uranium_235_dust")
.itemIn("4x modern_industrialization:sunnarium_dust")
.fluidIn("1000x modern_industrialization:argon")
.itemOut("4x roll_mod:enriched_sunnarium")

event.recipes.modern_industrialization.blast_furnace(24, 400)
.itemIn("24x roll_mod:flint_dust")
.itemIn("4x roll_mod:calcium_carbonate")
.itemIn("4x roll_mod:sodium_carbonate")
.itemOut("32x ae2:quartz_glass")

event.recipes.modern_industrialization.blast_furnace(24, 600)
.itemIn("18x roll_mod:flint_dust")
.itemIn("8x roll_mod:marble_dust")
.itemIn("6x roll_mod:sodium_carbonate")
.itemOut("32x ae2:quartz_glass")

event.recipes.modern_industrialization.blast_furnace(24, 600)
.itemIn("18x roll_mod:flint_dust")
.itemIn("8x roll_mod:calcite_dust")
.itemIn("6x roll_mod:sodium_carbonate")
.itemOut("32x ae2:quartz_glass")


event.recipes.modern_industrialization.blast_furnace(512, 200)
.itemIn("1x modern_industrialization:tantalum_rhenium_dust")
.itemIn("2x roll_mod:nether_star_dust")
.itemIn("2x modern_industrialization:tungsten_dust")
.itemIn("2x modern_industrialization:rhodium_plated_palladium_dust")
.itemOut("1x modern_industrialization:tantalum_rhenium_hot_ingot")


event.recipes.modern_industrialization.blast_furnace(1024, 200)
.itemIn("1x roll_mod:1_circuit", 0.0)
.itemIn("1x modern_industrialization:sunnarium_dust")
.fluidOut("1000x modern_industrialization:molten_sunnarium")

event.recipes.modern_industrialization.blast_furnace(1024, 200)
.itemIn("1x roll_mod:2_circuit", 0.0)
.itemIn("1x modern_industrialization:tungsten_dust")
.fluidOut("1000x modern_industrialization:molten_tungsten")


event.recipes.modern_industrialization.blast_furnace(1024, 100)
.itemIn("1x roll_mod:2_circuit", 0.0)
.itemIn("4x modern_industrialization:sunnarium_dust")
.fluidIn("8000x roll_mod:block_blencium")
.itemOut("4x roll_mod:enriched_sunnarium_mk2")

event.recipes.modern_industrialization.blast_furnace(1024, 100)
.itemIn("16x #roll_mod:good_for_block_blencium")
.fluidIn("1000x roll_mod:block_blencium")
.itemOut("1x modern_industrialization:block_blencium_ingot")


event.recipes.modern_industrialization.blast_furnace(512, 200)
.itemIn("1x roll_mod:sunnarium_glass_mk4")
.itemIn("4x roll_mod:nether_star_dust")
.fluidIn("1000x roll_mod:block_blencium")
.itemOut("1x roll_mod:sunnarium_glass_mk5")

// Бор: 2H3BO3 -> B2O3 + 3H2O
event.recipes.modern_industrialization.blast_furnace(64, 200)
.itemIn("14x roll_mod:boric_acid")
.itemOut("5x roll_mod:boron_oxide")
.fluidOut("9000x minecraft:water")

// Борні волокна: осадження бору на розпечений вольфрамовий дріт
// 2BCl3 + 3H2 -> 2B + 6HCl
event.recipes.modern_industrialization.blast_furnace(128, 400)
.itemIn("1x modern_industrialization:tungsten_wire")
.fluidIn("1000x roll_mod:boron_trichloride")
.fluidIn("1500x modern_industrialization:hydrogen")
.itemOut("4x roll_mod:boron_fiber")
.fluidOut("3000x modern_industrialization:hydrochloric_acid")

event.recipes.modern_industrialization.blast_furnace(128, 200)
.itemIn("4x ae2:quartz_glass")
.itemIn("4x roll_mod:boron_oxide")
.itemOut("4x roll_mod:borosilicate_glass")

event.recipes.modern_industrialization.blast_furnace(32, 1200)
.fluidIn("1500x modern_industrialization:argon")
.itemIn("64x #c:ingots/silicon")
.itemIn("1x modern_industrialization:silicon_nugget")
.itemOut("1x modern_industrialization:monocrystalline_silicon")

event.recipes.modern_industrialization.blast_furnace(1024, 160)
.itemIn("1x modern_industrialization:superconductor_dust")
.fluidIn("500x modern_industrialization:xenon")
.itemOut("1x modern_industrialization:superconductor_hot_ingot")

})
