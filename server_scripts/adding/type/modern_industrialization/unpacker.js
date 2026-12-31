ServerEvents.recipes(event => {
  event.recipes.modern_industrialization.unpacker(2, 800)
    .itemIn("1x modern_industrialization:tungsten_coil")
    .itemOut("8x modern_industrialization:tungsten_wire")
    .itemOut("2x modern_industrialization:platinum_plate")

  event.recipes.modern_industrialization.unpacker(2, 100)
    .itemIn("1x extended_industrialization:nano_gravichestplate")
    .itemOut("1x extended_industrialization:nano_chestplate")
    .itemOut("1x roll_mod:multi_protecting_gravi_chestplate")

  event.recipes.modern_industrialization.unpacker(2, 100)
    .itemIn("1x extended_industrialization:nano_gravichestplate")
    .itemOut("1x extended_industrialization:nano_chestplate")
    .itemOut("1x roll_mod:multi_protecting_gravi_chestplate")

  event.recipes.modern_industrialization.packer(2, 100)
    .itemIn("9x #c:dusts/sulfur")
    .itemIn("1x modern_industrialization:packer_block_template", 0.0)
    .itemOut("1x modern_industrialization:sulfur_block")
  
  event.recipes.modern_industrialization.packer(2, 100)
    .itemIn("9x #c:tiny_dusts/sulfur")
    .itemOut("1x roll_mod:sulfur_dust")

  // Змішані IV люки — як у YAI
  ;['input', 'output'].forEach(side => {
    event.recipes.modern_industrialization.unpacker(2, 100)
      .itemIn(`1x roll_mod:iv_mixed_${side}_hatch`)
      .itemOut(`1x roll_mod:iv_item_${side}_hatch`)
      .itemOut(`1x roll_mod:iv_fluid_${side}_hatch`)
  })
})
