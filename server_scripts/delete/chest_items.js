// Предмети, у яких і з яких не має бути жодного крафту
ServerEvents.recipes(event => {
    const colors = ['white','magenta','orange','yellow','lime','pink','gray','light_gray','cyan','purple','blue','brown','green','red','black','light_blue']
    const tank = []
    colors.forEach(c => ['iron','steel'].forEach(m => ['wall','valve','gauge'].forEach(t => tank.push(`railcraft:${c}_${m}_tank_${t}`))))

    const items = [
        // ванільні руди та сира руда (redstone навмисно не чіпаємо)
        'minecraft:raw_iron','minecraft:raw_copper','minecraft:raw_gold',
        'minecraft:raw_iron_block','minecraft:raw_copper_block','minecraft:raw_gold_block',
        'minecraft:redstone_ore','minecraft:deepslate_redstone_ore','minecraft:gold_ore','minecraft:deepslate_gold_ore',
        'minecraft:copper_ore','minecraft:deepslate_copper_ore','minecraft:iron_ore','minecraft:deepslate_iron_ore',
        'minecraft:coal_ore','minecraft:deepslate_coal_ore','minecraft:emerald_ore','minecraft:deepslate_emerald_ore',
        'minecraft:lapis_ore','minecraft:deepslate_lapis_ore','minecraft:diamond_ore','minecraft:deepslate_diamond_ore',
        'minecraft:nether_gold_ore','minecraft:nether_quartz_ore',
        // Modern Industrialization
        'modern_industrialization:raw_iridium','modern_industrialization:iridium_tiny_dust','modern_industrialization:iridium_dust',
        'modern_industrialization:salt_crushed_dust','modern_industrialization:manganese_crushed_dust',
        'modern_industrialization:monazite_crushed_dust','modern_industrialization:quartz_crushed_dust',
        'modern_industrialization:emerald_crushed_dust','modern_industrialization:lapis_crushed_dust',
        'modern_industrialization:raw_silver','modern_industrialization:raw_lead','modern_industrialization:raw_tungsten','modern_industrialization:raw_tin',
        'modern_industrialization:deepslate_lignite_coal_ore','modern_industrialization:deepslate_antimony_ore',
        // Extended Industrialization
        'extended_industrialization:lv_solar_panel','extended_industrialization:mv_solar_panel','extended_industrialization:hv_solar_panel',
        'extended_industrialization:lv_photovoltaic_cell','extended_industrialization:mv_photovoltaic_cell','extended_industrialization:hv_photovoltaic_cell',
        // Ad Astra
        'ad_astra:raw_calorite_block','ad_astra:raw_ostrum_block','ad_astra:raw_desh_block',
        'ad_astra:raw_calorite','ad_astra:raw_ostrum','ad_astra:raw_desh',
        'ad_astra:glacio_coal_ore','ad_astra:glacio_copper_ore','ad_astra:glacio_ice_shard_ore','ad_astra:glacio_iron_ore','ad_astra:glacio_lapis_ore',
        'ad_astra:mercury_iron_ore','ad_astra:deepslate_calorite_ore','ad_astra:venus_calorite_ore','ad_astra:venus_diamond_ore',
        'ad_astra:venus_coal_ore','ad_astra:venus_gold_ore','ad_astra:mars_ice_shard_ore','ad_astra:mars_ostrum_ore',
        'ad_astra:mars_diamond_ore','ad_astra:mars_iron_ore','ad_astra:deepslate_ostrum_ore','ad_astra:deepslate_desh_ore',
        'ad_astra:deepslate_ice_shard_ore','ad_astra:moon_ice_shard_ore','ad_astra:moon_iron_ore','ad_astra:moon_desh_ore','ad_astra:moon_cheese_ore',
        // Ultramarine
        'ultramarine:deepslate_jade_ore','ultramarine:magnesite_ore','ultramarine:small_jade_guardian_lion','ultramarine:jade_block',
        'ultramarine:jade_parts','ultramarine:jade_pendant','ultramarine:imperial_jade_seal','ultramarine:jade',
        // Industrialization Overdrive: ME-люки
        'industrialization_overdrive:me_fluid_input_hatch','industrialization_overdrive:me_fluid_output_hatch','industrialization_overdrive:me_mixed_output_hatch',
        'industrialization_overdrive:me_mixed_input_hatch','industrialization_overdrive:me_item_output_hatch','industrialization_overdrive:me_item_input_hatch',
        // Railcraft
        'railcraft:creative_locomotive',
        'railcraft:steel_boots','railcraft:steel_axe','railcraft:steel_pickaxe','railcraft:steel_shovel','railcraft:steel_hoe',
        'railcraft:steel_sword','railcraft:steel_helmet','railcraft:steel_chestplate','railcraft:steel_leggings',
        ...tank
    ]

    items.forEach(id => {
        event.remove({ output: id })
        event.remove({ input: id })
    })
})
