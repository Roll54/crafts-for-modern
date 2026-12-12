ServerEvents.recipes(event => { 
//REMOVE FOR SMALL MODS LIKE 2-3 ITEMS or vanilla
    event.remove({ output: "minecraft:netherite_scrap" })
    event.remove({ output: "minecraft:ender_eye" })
    event.remove({ output: "blahaj:blue_shark" })
    event.remove({ output: "tide:fishing_line" })
    event.remove({ output: "constructionstick:template_destruction" })
    event.remove({ output: "minecraft:glowstone" })
    event.remove({ output: 'minecraft:raw_gold' });
    event.remove({ output: 'ultramarine:bronze_parts' });
    event.remove({ output: 'ultramarine:gold_parts' });
    event.remove({ output: 'ultramarine:bronze_dust' });
    event.remove({ output: 'framedblocks:powered_framing_saw' });
    event.remove({ output: 'roll_mod:netherite_steam_mining_drill' });
    event.remove({ output: 'easy_villagers:iron_farm' });
    event.remove({ output: 'easy_villagers:converter' });
    event.remove({ output: 'easy_villagers:auto_trader' });
    event.remove({ output: 'easy_villagers:farmer' });
   
    event.remove({ id: "modern_industrialization:vanilla_recipes/packer/glowstone_block" })

    event.remove({ id: "styleoversubstance:garment_table" })
    
    event.remove({ id: "brewinandchewin:fermenting/mead_from_honey" })
    event.remove({ id: "brewinandchewin:fermenting/beer_from_water" })
    
    event.remove({ mod: 'buildinggadgets2' })
    event.remove({ mod: 'scannable_unofficial' })
})
