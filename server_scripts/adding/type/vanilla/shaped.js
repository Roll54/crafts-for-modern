ServerEvents.recipes(event => {

;[['item', 'minecraft:hopper'], ['fluid', 'modern_industrialization:osmiridium_tank']].forEach(([kind, part]) => {
    event.shaped(`roll_mod:iv_${kind}_input_hatch`, ['U', 'V'], { U: part, V: 'modern_industrialization:quantum_machine_hull' })
    event.shaped(`roll_mod:iv_${kind}_output_hatch`, ['U', 'V'], { U: 'modern_industrialization:quantum_machine_hull', V: part })
})

event.shaped("ae2:entropy_manipulator", ["  A", " BC", "DC "], {
    A: "ae2:fluix_block",
    B: "ae2:energy_cell",
    C: "modern_industrialization:aluminum_wire",
    D: "modern_industrialization:aluminum_rod"
});

event.shaped(
    Item.of('railcraft:tunnel_bore'),
    [
        'ABC',
        'DCB',
        'DDA'
    ],
    {
        C: 'modern_industrialization:steel_bolt',
        D: 'modern_industrialization:aluminum_bolt',
        B: 'modern_industrialization:steel_large_plate',
        A: 'modern_industrialization:aluminum_large_plate'
    }
)

event.shaped(
    Item.of('hostile_neural_industrialization:mono_loot_fabricator'),
     [
        'ABA',
        'CDC',
        'EBE'
     ],
     {
         A: 'extended_industrialization:netherite_rotary_blade',
         B: 'modern_industrialization:netherite_large_plate',
         C: 'modern_industrialization:large_motor',
         D: 'modern_industrialization:advanced_machine_hull',
         E: 'modern_industrialization:electronic_circuit'
     } )

event.shaped(
    Item.of('hostile_neural_industrialization:electric_simulation_chamber'),
    [
        'AAA',
        'BCB',
        'DED'
    ],
    {
        A: 'modern_industrialization:netherite_large_plate',
        B: 'modern_industrialization:large_motor',
        C: 'minecraft:spawner',
        E: 'modern_industrialization:advanced_machine_hull',
        D: 'modern_industrialization:electronic_circuit'
    }
)

event.shaped(
    Item.of('roll_mod:advanced_pyrolyse_oven'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'modern_industrialization:advanced_pump',
        A: 'modern_industrialization:digital_circuit',
        C: 'modern_industrialization:cupronickel_wire_magnetic',
        D: 'roll_mod:pyrolyse_oven'
    }
)

event.shaped("ultramarine:wooden_frame", ["AAA", "A A", "AAA"], {
    A: "minecraft:stick"
});

event.shaped(
    Item.of('hostile_neural_industrialization:prediction_machine_casing'),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        A: 'modern_industrialization:simulation_composite_plate',
        B: 'modern_industrialization:simulation_composite_gear'
    }
)



event.shaped(
    Item.of('roll_mod:highly_advanced_distillery'),
    [
        'AAA',
        'BCB',
        'ADA'
    ],
    {
        A: 'modern_industrialization:tunstensteel_machine_casing_pipe',
        B: 'modern_industrialization:processing_unit',
        D: 'modern_industrialization:highly_advanced_machine_hull',
        C: 'modern_industrialization:distillation_tower'
    }
)

event.shaped(
    Item.of('roll_mod:steam_ore_washer'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'modern_industrialization:analog_circuit',
        C: 'modern_industrialization:steel_machine_casing_pipe',
        D: 'minecraft:cauldron',
        A: 'modern_industrialization:steel_machine_casing'
    }
)
    /*
event.shaped(
    Item.of('ae2_inventory_connector:me_inventory_connector'),
    [
        'AAA',
        'BCB',
        'AAA'
    ],
    {
        A: 'modern_industrialization:analog_circuit',
        C: 'modern_industrialization:basic_machine_hull',
        B: 'ae2:storage_bus'
    }
)
   */ 
event.shaped(
    Item.of('roll_mod:fluorite_pineapple_pizza'),
    [
        'AA ',
        'AA ',
        '   '
    ],
    {
        A: 'roll_mod:fluorite_pineapple_pizza_slice'
    }
)
    
event.shaped(
    Item.of('roll_mod:fluorite_pineapple_pizza'),
    [
        'QAQ',
        'BCB',
        'DDD'
    ],
    {
        A: '#brewinandchewin:foods/cheese_wedge',
        D: 'minecraft:wheat',
        B: 'roll_mod:fluorite_pineapple_slice',
        C: 'farmersdelight:tomato_sauce',
        Q: '#brewinandchewin:foods/cheese_wedge'
    }
)
    
event.shaped(
    Item.of('roll_mod:large_alloy_smelter'),
    [
        'AAA',
        'BCB',
        'ADA'
    ],
    {
        D: 'extended_industrialization:electric_alloy_smelter',
        A: 'modern_industrialization:tunstensteel_machine_casing_pipe',
        B: 'modern_industrialization:processing_unit',
        C: 'modern_industrialization:highly_advanced_machine_hull'
    }
)
    
event.shaped(
    Item.of('roll_mod:highly_advanced_large_furnace'),
    [
        'AAA',
        'BCB',
        'ADA'
    ],
    {
        A: 'modern_industrialization:tunstensteel_machine_casing_pipe',
        B: 'modern_industrialization:processing_unit',
        C: 'modern_industrialization:highly_advanced_machine_hull',
        D: 'extended_industrialization:large_electric_furnace'
    }
)
    
event.shaped(
    Item.of('roll_mod:highly_advanced_heat_exchanger'),
    [
        'AAA',
        'BCB',
        'ADA'
    ],
    {
        A: 'modern_industrialization:tunstensteel_machine_casing_pipe',
        B: 'modern_industrialization:processing_unit',
        C: 'modern_industrialization:highly_advanced_machine_hull',
        D: 'modern_industrialization:heat_exchanger'
    }
)
    
event.shaped(
    Item.of('roll_mod:parallel_pyrolyse_oven'),
    [
        'AAA',
        'BCB',
        'ADA'
    ],
    {
        A: 'modern_industrialization:tunstensteel_machine_casing_pipe',
        B: 'modern_industrialization:processing_unit',
        C: 'modern_industrialization:highly_advanced_machine_hull',
        D: 'roll_mod:pyrolyse_oven'
    }
)
    
event.shaped(
    Item.of('roll_mod:rotary_hearth_furnace'),
    [
        'AAA',
        'BCB',
        'ADA'
    ],
    {
        A: 'modern_industrialization:tunstensteel_machine_casing_pipe',
        B: 'modern_industrialization:processing_unit',
        C: 'modern_industrialization:highly_advanced_machine_hull',
        D: 'modern_industrialization:electric_blast_furnace'
    }
)
    
event.shaped(
    Item.of('roll_mod:highly_advanced_piston'),
    [
        'AAA',
        'BCC',
        'BDE'
    ],
    {
        A: 'modern_industrialization:tunstensteel_plate',
        C: 'modern_industrialization:tunstensteel_rod',
        D: 'roll_mod:highly_advanced_motor',
        B: 'modern_industrialization:superconductor_cable',
        E: 'modern_industrialization:tunstensteel_gear'
    }
)
    
event.shaped(
    Item.of('roll_mod:brainupgrade_radio'),
    [
        'AAA',
        'BCA',
        'DEF'
    ],
    {
        C: '#roll_mod:battaries_tier_one',
        B: 'modern_industrialization:capacitor',
        D: 'modern_industrialization:copper_wire',
        F: 'modern_industrialization:inductor',
        A: 'modern_industrialization:aluminum_plate',
        E: 'modern_industrialization:diode'
    }
)
    
event.shaped(
    Item.of('modern_industrialization:tungsten_steel_heat_proof_casing'),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        A: 'modern_industrialization:tunstensteel_plate',
        B: 'modern_industrialization:fire_clay_bricks'
    }
)

event.shaped(
    Item.of('modern_industrialization:tunstensteel_machine_casing'),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        A: 'modern_industrialization:tunstensteel_plate',
        B: 'modern_industrialization:tunstensteel_gear'
    }
)

event.shaped(
    Item.of('modern_industrialization:tunstensteel_machine_casing_pipe'),
    [
        'A A',
        'ABA',
        'A A'
    ],
    {
        A: 'modern_industrialization:tunstensteel_curved_plate',
        B: 'modern_industrialization:tunstensteel_machine_casing'
    }
)

event.shaped(
    Item.of('modern_industrialization:osmirium_casing'),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        B: 'modern_industrialization:osmiridium_gear',
        A: 'modern_industrialization:osmiridium_plate'
    }
)

event.shaped(
    Item.of('modern_industrialization:osmiridium_machine_casing_pipe'),
    [
        'A A',
        'ABA',
        'A A'
    ],
    {
        A: 'modern_industrialization:osmiridium_curved_plate',
        B: 'modern_industrialization:osmirium_casing'
    }
)

event.shaped(
    Item.of('roll_mod:sulfur_berry_pie'),
    [
        'ABA',
        'ACA',
        ' D '
    ],
    {
        C: 'minecraft:sugar',
        B: '#c:eggs',
        A: 'roll_mod:sulfur_berry',
        D: 'farmersdelight:pie_crust'
    }
)
    
event.shaped(
    Item.of('roll_mod:highly_advanced_motor'),
    [
        'ABC',
        'BDB',
        'CBA'
    ],
    {
        D: 'modern_industrialization:stainless_steel_rod_magnetic',
        C: 'modern_industrialization:tunstensteel_rod',
        B: 'modern_industrialization:niobium_titanium_alloy_wire',
        A: 'modern_industrialization:superconductor_cable'
    }
)

event.shaped(
    Item.of('roll_mod:highly_advanced_robot_arm'),
    [
        'AAA',
        'BCB',
        'DEC'
    ],
    {
        C: 'modern_industrialization:tunstensteel_rod',
        D: 'roll_mod:highly_advanced_piston',
        E: 'modern_industrialization:quantum_circuit',
        B: 'roll_mod:highly_advanced_motor',
        A: 'modern_industrialization:superconductor_cable'
    }
)

event.shaped(
    Item.of('roll_mod:highly_advanced_pump'),
    [
        'AAA',
        'BCB',
        'DBD'
    ],
    {
        D: 'modern_industrialization:tunstensteel_bolt',
        B: 'modern_industrialization:tunstensteel_rotor',
        C: 'roll_mod:highly_advanced_motor',
        A: '#modern_industrialization:fluid_pipes'
    }
)

event.shaped(
    Item.of('roll_mod:highly_advanced_large_motor'),
    [
        'AAA',
        'BCC',
        'AAA'
    ],
    {
        C: 'modern_industrialization:tunstensteel_rod',
        B: 'modern_industrialization:quantum_circuit',
        A: 'roll_mod:highly_advanced_motor'
    }
)

event.shaped(
    Item.of('roll_mod:highly_advanced_large_pump'),
    [
        'AAA',
        'BCB',
        'DBD'
    ],
    {
        C: 'roll_mod:highly_advanced_large_motor',
        B: 'modern_industrialization:tunstensteel_rotor',
        D: 'modern_industrialization:quantum_circuit',
        A: 'roll_mod:highly_advanced_pump'
    }
)
    
event.shaped(
    Item.of('railcraft:tunnel_bore'),
    [
        'AAA',
        'BCD',
        'AAA'
    ],
    {
        C: 'modern_industrialization:large_motor',
        D: 'modern_industrialization:aluminum_drill',
        A: 'modern_industrialization:aluminum_plate',
        B: 'modern_industrialization:advanced_machine_hull'
    }
)
    
event.shaped(
    Item.of('roll_mod:bismuth_lithium_battery'),
    [
        'ABA',
        'CDC',
        'CDC'
    ],
    {
        C: 'roll_mod:bismuth_curved_plate',
        D: 'roll_mod:lithium_sulfate_dust',
        B: 'roll_mod:bismuth_plate',
        A: 'modern_industrialization:aluminum_cable'
    }
)
    
event.shaped(
    Item.of('roll_mod:diamond_alloy_large_plate'),
    [
        'AA ',
        'AA ',
        '   '
    ],
    {
        A: 'roll_mod:diamond_alloy_plate'
    }
)
    
event.shaped(
    Item.of('roll_mod:netherite_steam_mining_drill'),
    [
        'ABB',
        'ACB',
        'DAA'
    ],
    {
        C: 'minecraft:netherite_upgrade_smithing_template',
        B: 'minecraft:netherite_ingot',
        D: 'modern_industrialization:steam_mining_drill',
        A: 'modern_industrialization:black_steel_ingot'
    }
)
    
event.shaped(
    Item.of('framedblocks:powered_framing_saw'),
    [
        'AAA',
        'BCB',
        'DDD'
    ],
    {
        A: '#c:glass_blocks',
        B: 'modern_industrialization:redstone_battery',
        C: 'framedblocks:framing_saw',
        D: 'modern_industrialization:tin_cable'
    }
)
    
event.shaped(
    Item.of('sophisticatedcore:ender_linker'),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        B: 'minecraft:ender_chest',
        A: 'roll_mod:diamond_alloy_plate'
    }
)
    
event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_1_conversion'),
    [
        'A A',
        'CDC',
        'A A'
    ],
    {
        A: 'modern_industrialization:steel_block',
        C: 'modern_industrialization:analog_circuit',
        D: 'roll_mod:treated_plate'
    }
)

event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_2_conversion'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        A: 'modern_industrialization:aluminum_block',
        C: 'sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_1_conversion',
        D: 'roll_mod:treated_plate',
        B: 'modern_industrialization:electronic_circuit'
    }
)

event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_3_conversion'),
    [
        'AAA',
        'BCB',
        'AAA'
    ],
    {
        B: 'sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_2_conversion',
        C: 'roll_mod:treated_plate',
        A: 'modern_industrialization:stainless_steel_block'
    }
)

event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_4_conversion'),
    [
        'AAA',
        'BCB',
        'AAA'
    ],
    {
        A: 'modern_industrialization:titanium_block',
        B: 'sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_3_conversion',
        C: 'roll_mod:treated_plate'
    }
)

event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_2_conversion'),
    [
        'A A',
        'CDC',
        'A A'
    ],
    {
        A: 'modern_industrialization:aluminum_block',
        C: 'sophisticatedbackpacks:stack_upgrade_tier_1',
        D: 'roll_mod:treated_plate'
    }
)

event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_3_conversion'),
    [
        'AAA',
        'BCB',
        'AAA'
    ],
    {
        B: 'sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_2_conversion',
        C: 'roll_mod:treated_plate',
        A: 'modern_industrialization:stainless_steel_block'
    }
)

event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_4_conversion'),
    [
        'AAA',
        'BCB',
        'AAA'
    ],
    {
        A: 'modern_industrialization:titanium_block',
        B: 'sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_3_conversion',
        C: 'roll_mod:treated_plate'
    }
)

event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_tier_2_to_tier_3_conversion'),
    [
        'AAA',
        'BCB',
        'AAA'
    ],
    {
        B: 'sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_2_conversion',
        C: 'roll_mod:treated_plate',
        A: 'modern_industrialization:stainless_steel_block'
    }
)

event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_tier_2_to_tier_4_conversion'),
    [
        'AAA',
        'BCB',
        'AAA'
    ],
    {
        A: 'modern_industrialization:titanium_block',
        B: 'sophisticatedbackpacks:stack_upgrade_tier_2_to_tier_3_conversion',
        C: 'roll_mod:treated_plate'
    }
)

event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_tier_3_to_tier_4_conversion'),
    [
        'AAA',
        'BCB',
        'AAA'
    ],
    {
        A: 'modern_industrialization:titanium_block',
        B: 'sophisticatedbackpacks:stack_upgrade_tier_2_to_tier_3_conversion',
        C: 'roll_mod:treated_plate'
    }
)
    
event.shaped(
    Item.of('roll_mod:steel_helmet'),
    [
        'AAA',
        'A A'
    ],
    {
        A: 'modern_industrialization:steel_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:steel_chestplate'),
    [
        'A A',
        'AAA',
        'AAA'
    ],
    {
        A: 'modern_industrialization:steel_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:steel_leggings'),
    [
        'AAA',
        'A A',
        'A A'
    ],
    {
        A: 'modern_industrialization:steel_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:steel_boots'),
    [
        'A A',
        'A A'
    ],
    {
        A: 'modern_industrialization:steel_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:black_steel_helmet'),
    [
        'AAA',
        'A A'
    ],
    {
        A: 'modern_industrialization:black_steel_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:black_steel_chestplate'),
    [
        'A A',
        'AAA',
        'AAA'
    ],
    {
        A: 'modern_industrialization:black_steel_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:black_steel_leggings'),
    [
        'AAA',
        'A A',
        'A A'
    ],
    {
        A: 'modern_industrialization:black_steel_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:black_steel_boots'),
    [
        'A A',
        'A A'
    ],
    {
        A: 'modern_industrialization:black_steel_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:bismuth_bronze_helmet'),
    [
        'AAA',
        'A A'
    ],
    {
        A: 'modern_industrialization:bismuth_bronze_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:bismuth_bronze_chestplate'),
    [
        'A A',
        'AAA',
        'AAA'
    ],
    {
        A: 'modern_industrialization:bismuth_bronze_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:bismuth_bronze_leggings'),
    [
        'AAA',
        'A A',
        'A A'
    ],
    {
        A: 'modern_industrialization:bismuth_bronze_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:bismuth_bronze_boots'),
    [
        'A A',
        'A A'
    ],
    {
        A: 'modern_industrialization:bismuth_bronze_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:black_bronze_helmet'),
    [
        'AAA',
        'A A'
    ],
    {
        A: 'modern_industrialization:black_bronze_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:black_bronze_chestplate'),
    [
        'A A',
        'AAA',
        'AAA'
    ],
    {
        A: 'modern_industrialization:black_bronze_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:black_bronze_leggings'),
    [
        'AAA',
        'A A',
        'A A'
    ],
    {
        A: 'modern_industrialization:black_bronze_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:black_bronze_boots'),
    [
        'A A',
        'A A'
    ],
    {
        A: 'modern_industrialization:black_bronze_ingot'
    }
)

event.shaped(
    Item.of('ultramarine:gold_parts'),
    [
        '  A',
        ' A ',
        'A  '
    ],
    {
        A: '#c:ingots/gold'
    }
)
    
event.shaped(
    Item.of('ultramarine:bronze_parts'),
    [
        '  A',
        ' A ',
        'A  '
    ],
    {
        A: '#c:ingots/bronze'
    }
)

event.shaped(
    Item.of('ad_astra:calorite_plateblock', 64),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        A: 'ad_astra:calorite_plate',
        B: 'modern_industrialization:steel_rod'
    }
)

event.shaped(
    Item.of('ad_astra:ostrum_plateblock', 64),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        A: 'ad_astra:ostrum_plate',
        B: 'modern_industrialization:steel_rod'
    }
)

event.shaped(
    Item.of('ad_astra:desh_plateblock', 64),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        A: 'ad_astra:desh_plate',
        B: 'modern_industrialization:steel_rod'
    }
)
    
event.shaped(
    Item.of('roll_mod:steel_shovel'),
    [
        'A',
        'B',
        'B'
    ],
    {
        A: 'modern_industrialization:steel_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:steel_hoe'),
    [
        'AA',
        ' B',
        ' B'
    ],
    {
        A: 'modern_industrialization:steel_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:steel_sword'),
    [
        'A',
        'A',
        'B'
    ],
    {
        A: 'modern_industrialization:steel_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:steel_pickaxe'),
    [
        'AAA',
        ' B ',
        ' B '
    ],
    {
        A: 'modern_industrialization:steel_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:steel_axe'),
    [
        'AA',
        'AB',
        ' B'
    ],
    {
        A: 'modern_industrialization:steel_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:steel_blockogriz'),
    [
        'ABC',
        ' D ',
        ' D '
    ],
    {
        C: 'roll_mod:steel_shovel',
        A: 'roll_mod:steel_axe',
        D: 'minecraft:stick',
        B: 'roll_mod:steel_pickaxe'
    }
)
    
event.shaped(
    Item.of('railcraft:electric_rail', 3),
    [
        'AB ',
        'AB ',
        'AB '
    ],
    {
        A: 'railcraft:standard_rail',
        B: 'modern_industrialization:copper_plate'
    }
)
    
event.shaped(
    Item.of('railcraft:high_speed_rail', 3),
    [
        'AB ',
        'AC ',
        'AB '
    ],
    {
        B: 'minecraft:gold_ingot',
        C: 'minecraft:blaze_powder',
        A: 'railcraft:standard_rail'
    }
)
    
event.shaped(
    Item.of('railcraft:track_parts'),
    [
        'AA ',
        '   ',
        '   '
    ],
    {
        A: 'modern_industrialization:steel_rod'
    }
)
    
event.shaped(
    Item.of('railcraft:track_parts'),
    [
        'A A',
        'A A',
        'A A'
    ],
    {
        A: 'modern_industrialization:iron_rod'
    }
)

event.shaped(
    Item.of('roll_mod:diamond_blockogriz'),
    [
        'ABC',
        ' D ',
        ' D '
    ],
    {
        C: 'minecraft:diamond_shovel',
        A: 'minecraft:diamond_axe',
        D: 'minecraft:stick',
        B: 'minecraft:diamond_pickaxe'
    }
)

event.shaped(
    Item.of('roll_mod:meteorite_metal_blockogriz'),
    [
        'ABC',
        ' D ',
        ' D '
    ],
    {
        C: 'roll_mod:meteorite_shovel',
        A: 'roll_mod:meteorite_axe',
        D: 'minecraft:stick',
        B: 'roll_mod:meteorite_pickaxe'
    }
)

event.shaped(
    Item.of('roll_mod:iron_blockogriz'),
    [
        'ABC',
        ' D ',
        ' D '
    ],
    {
        C: 'minecraft:iron_shovel',
        A: 'minecraft:iron_axe',
        D: 'minecraft:stick',
        B: 'minecraft:iron_pickaxe'
    }
)

event.shaped(
    Item.of('roll_mod:black_steel_blockogriz'),
    [
        'ABC',
        ' D ',
        ' D '
    ],
    {
        C: 'roll_mod:black_steel_shovel',
        A: 'roll_mod:black_steel_axe',
        D: 'minecraft:stick',
        B: 'roll_mod:black_steel_pickaxe'
    }
)

event.shaped(
    Item.of('roll_mod:netherite_blockogriz'),
    [
        'ABC',
        ' D ',
        ' D '
    ],
    {
        C: 'minecraft:netherite_shovel',
        A: 'minecraft:netherite_axe',
        D: 'minecraft:stick',
        B: 'minecraft:netherite_pickaxe'
    }
)

event.shaped(
    Item.of('roll_mod:bismuth_bronze_blockogriz'),
    [
        'ABC',
        ' D ',
        ' D '
    ],
    {
        C: 'roll_mod:bismuth_bronze_shovel',
        A: 'roll_mod:bismuth_bronze_axe',
        D: 'minecraft:stick',
        B: 'roll_mod:bismuth_bronze_pickaxe'
    }
)

event.shaped(
    Item.of('roll_mod:black_bronze_blockogriz'),
    [
        'ABC',
        ' D ',
        ' D '
    ],
    {
        C: 'roll_mod:black_bronze_shovel',
        A: 'roll_mod:black_bronze_axe',
        D: 'minecraft:stick',
        B: 'roll_mod:black_bronze_pickaxe'
    }
)

event.shaped(
    Item.of('roll_mod:meteorite_metal_prospector_pickaxe'),
    [
        'AB',
        'C ',
        'C '
    ],
    {
        B: 'minecraft:iron_nugget',
        A: 'roll_mod:meteorite_metal_ingot',
        C: 'minecraft:stick'
    }
  )

event.shaped(
    Item.of('roll_mod:meteorite_pickaxe'),
    [
        'AAA',
        ' B ',
        ' B '
    ],
    {
        A: 'roll_mod:meteorite_metal_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:meteorite_axe'),
    [
        'AA',
        'AB',
        ' B'
    ],
    {
        A: 'roll_mod:meteorite_metal_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:meteorite_shovel'),
    [
        'A',
        'B',
        'B'
    ],
    {
        A: 'roll_mod:meteorite_metal_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:meteorite_sword'),
    [
        'A',
        'A',
        'B'
    ],
    {
        A: 'roll_mod:meteorite_metal_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:meteorite_hoe'),
    [
        'AA',
        ' B',
        ' B'
    ],
    {
        A: 'roll_mod:meteorite_metal_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:meteorite_helmet'),
    [
        'AAA',
        'A A'
    ],
    {
        A: 'roll_mod:meteorite_metal_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:meteorite_chestplate'),
    [
        'A A',
        'AAA',
        'AAA'
    ],
    {
        A: 'roll_mod:meteorite_metal_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:meteorite_leggings'),
    [
        'AAA',
        'A A',
        'A A'
    ],
    {
        A: 'roll_mod:meteorite_metal_ingot'
    }
)

event.shaped(
    Item.of('roll_mod:meteorite_boots'),
    [
        'A A',
        'A A'
    ],
    {
        A: 'roll_mod:meteorite_metal_ingot'
    }
)
    
event.shaped(
    Item.of('roll_mod:bismuth_bronze_shovel'),
    [
        'A',
        'B',
        'B'
    ],
    {
        A: 'modern_industrialization:bismuth_bronze_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:bismuth_bronze_hoe'),
    [
        'AA',
        ' B',
        ' B'
    ],
    {
        A: 'modern_industrialization:bismuth_bronze_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:black_bronze_shovel'),
    [
        'A',
        'B',
        'B'
    ],
    {
        A: 'modern_industrialization:black_bronze_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:black_bronze_hoe'),
    [
        'AA',
        ' B',
        ' B'
    ],
    {
        A: 'modern_industrialization:black_bronze_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:black_steel_shovel'),
    [
        'A',
        'B',
        'B'
    ],
    {
        A: 'modern_industrialization:black_steel_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:black_steel_hoe'),
    [
        'AA',
        ' B',
        ' B'
    ],
    {
        A: 'modern_industrialization:black_steel_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:bismuth_bronze_sword'),
    [
        'A',
        'A',
        'B'
    ],
    {
        A: 'modern_industrialization:bismuth_bronze_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:black_bronze_sword'),
    [
        'A',
        'A',
        'B'
    ],
    {
        A: 'modern_industrialization:black_bronze_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:black_steel_sword'),
    [
        'A',
        'A',
        'B'
    ],
    {
        A: 'modern_industrialization:black_steel_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:bismuth_bronze_pickaxe'),
    [
        'AAA',
        ' B ',
        ' B '
    ],
    {
        A: 'modern_industrialization:bismuth_bronze_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:black_bronze_pickaxe'),
    [
        'AAA',
        ' B ',
        ' B '
    ],
    {
        A: 'modern_industrialization:black_bronze_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:black_steel_pickaxe'),
    [
        'AAA',
        ' B ',
        ' B '
    ],
    {
        A: 'modern_industrialization:black_steel_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:bismuth_bronze_axe'),
    [
        'AA',
        'AB',
        ' B'
    ],
    {
        A: 'modern_industrialization:bismuth_bronze_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:black_bronze_axe'),
    [
        'AA',
        'AB',
        ' B'
    ],
    {
        A: 'modern_industrialization:black_bronze_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('roll_mod:black_steel_axe'),
    [
        'AA',
        'AB',
        ' B'
    ],
    {
        A: 'modern_industrialization:black_steel_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('createcybernetics:empty_autoinjector'),
    [
        'A  ',
        'B  ',
        'C  '
    ],
    {
        A: 'modern_industrialization:digital_circuit',
        C: 'roll_mod:syringe',
        B: 'modern_industrialization:piston'
    }
)

event.shaped(
    Item.of('advanced_ae:adv_pattern_provider_upgrade'),
    [
        'ABA',
        'C C',
        'ABA'
    ],
    {
        C: 'extendedae:concurrent_processor',
        A: 'modern_industrialization:polytetrafluoroethylene_plate',
        B: 'modern_industrialization:enderium_gear'
    }
)
    
event.shaped(
    Item.of('advanced_ae:small_adv_pattern_provider'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        D: 'ae2:pattern_provider',
        C: 'extendedae:concurrent_processor',
        A: 'modern_industrialization:polytetrafluoroethylene_plate',
        B: 'modern_industrialization:enderium_gear'
    }
)
    
event.shaped(
    Item.of('advanced_ae:adv_pattern_provider'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        D: 'extendedae:ex_pattern_provider',
        C: 'extendedae:concurrent_processor',
        A: 'modern_industrialization:polytetrafluoroethylene_plate',
        B: 'modern_industrialization:enderium_gear'
    }
)
    
event.shaped(
    Item.of('extendedae:infinity_water_cell'),
    [
        'ABA',
        'BCB',
        'DED'
    ],
    {
        A: 'ae2:quartz_glass',
        D: 'modern_industrialization:stainless_steel_ingot',
        B: 'minecraft:water_bucket',
        E: 'ae2:fluid_cell_housing',
        C: 'ae2:cell_component_16k'
    }
)
    
event.shaped(
    Item.of('extendedae:infinity_cobblestone_cell'),
    [
        'ABA',
        'CDC',
        'EFE'
    ],
    {
        A: 'ae2:quartz_glass',
        E: 'modern_industrialization:stainless_steel_ingot',
        C: 'minecraft:water_bucket',
        B: 'minecraft:lava_bucket',
        F: 'ae2:fluid_cell_housing',
        D: 'ae2:cell_component_16k'
    }
)
    
event.shaped(
    Item.of('ae2:charger'),
    [
        'ABA',
        'ACA',
        'ABA'
    ],
    {
        B: 'modern_industrialization:analog_circuit',
        A: 'modern_industrialization:iron_plate',
        C: 'ae2:fluix_block'
    }
)
    
event.shaped(
    Item.of('minecraft:glowstone'),
    [
        'AA ',
        'AA ',
        '   '
    ],
    {
        A: 'minecraft:glowstone_dust'
    }
)

event.shaped(
    Item.of('roll_mod:solar_panel_3'),
    [
        'AAA',
        'BCB',
        'DED'
    ],
    {
        E: 'modern_industrialization:netherite_large_plate',
        B: 'modern_industrialization:analog_circuit',
        C: 'modern_industrialization:basic_machine_hull',
        A: 'roll_mod:sunnarium_glass_mk1',
        D: 'modern_industrialization:tin_cable'
    }
)

    
event.shaped(
    Item.of('railcraft:locomotive_detector'),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        B: 'minecraft:stone_pressure_plate',
        A: 'minecraft:deepslate_bricks'
    }
)

event.shaped(
    Item.of('utilitarian:trowel'),
    [
        ' AA',
        ' BA',
        'B  '
    ],
    {
        A: 'minecraft:iron_ingot',
        B: 'minecraft:stick'
    }
)

event.shaped(
    Item.of('modern_industrialization:enderium_casing'),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        A: 'modern_industrialization:enderium_plate',
        B: 'modern_industrialization:enderium_gear'
    }
)
    
event.shaped(
    Item.of('minecraft:clay_ball'),
    [
        'AA ',
        'AA ',
        '   '
    ],
    {
        A: 'roll_mod:clay_dust'
    }
)

event.shaped(
    Item.of('modern_industrialization:fire_clay_dust', 3),
    [
        'ABC',
        'ABC'
    ],
    {
        A: 'roll_mod:clay_dust',
        C: 'modern_industrialization:brick_dust',
        B: '#c:dusts/bauxite'
    }
)
    
event.shaped(
    Item.of('chipped:carpenters_table'),
    [
        'A B',
        'CDC',
        'CCC'
    ],
    {
        D: 'minecraft:crafting_table',
        B: 'minecraft:iron_ingot',
        C: '##minecraft:planks',
        A: '##minecraft:axes'
    }
)
    
event.shaped(
    Item.of('sophisticatedbackpacks:advanced_deposit_upgrade'),
    [
        'ABA',
        'CDC',
        'EEE'
    ],
    {
        C: 'modern_industrialization:analog_circuit',
        E: 'modern_industrialization:item_pipe',
        D: 'sophisticatedbackpacks:deposit_upgrade',
        A: 'modern_industrialization:robot_arm',
        B: 'modern_industrialization:configurable_chest'
    }
)

  event.shaped(
    Item.of('roll_mod:syringe'),
    [
        ' AB',
        ' CA',
        'N  '
    ],
    {
        A: 'minecraft:glass',
        N: 'modern_industrialization:iron_bolt',
        B: 'minecraft:glass_pane',
        C: 'minecraft:glass_bottle'
    }
  )	


  event.shaped(
    Item.of('roll_mod:pyrolyse_oven', 1),[
      'CAC',
      'DBD',
      'CAC',
    ],{
      A: 'modern_industrialization:large_pump',
      C: 'modern_industrialization:invar_large_plate',
      D: 'modern_industrialization:cupronickel_wire_magnetic',
      B: 'modern_industrialization:coke_oven',
  })
    
  event.shaped(
    Item.of('modern_industrialization:chemically_inert_ptfe_casing', 1),[
      'ABA',
      'BCB',
      'ABA',
    ],{
      A: 'modern_industrialization:polytetrafluoroethylene_rod',
      B: 'modern_industrialization:polytetrafluoroethylene_large_plate',
      C: 'modern_industrialization:polytetrafluoroethylene_gear',
  })
    
  event.shaped(
    Item.of('modern_industrialization:polytetrafluoroethylene_machine_casing_pipe', 1),[
      'ABA',
      'ACA',
      'AAA',
    ],{
      A: 'modern_industrialization:platinum_plate',
      B: 'modern_industrialization:polytetrafluoroethylene_gear',
      C: 'modern_industrialization:chemically_inert_ptfe_casing',
  })

  event.shaped(
    Item.of('roll_mod:advanced_conveyor', 1),[
      'SSS',
      'WAW',
      'SSS',
    ],{
      W: 'modern_industrialization:advanced_motor',
      S: 'modern_industrialization:rubber_sheet',
      A: 'modern_industrialization:annealed_copper_cable',
  })

  event.shaped(
    Item.of('roll_mod:advanced_robot_arm', 1),[
      'WWW',
      'ARA',
      'PCR',
    ],{
      A: 'modern_industrialization:advanced_motor',
      C: 'modern_industrialization:digital_circuit',
      P: 'roll_mod:advanced_piston',
      R: 'modern_industrialization:stainless_steel_rod',
      W: 'modern_industrialization:annealed_copper_cable',
  })

  event.shaped(
    Item.of('roll_mod:advanced_piston', 1),[
      'PPP',
      'WBB',
      'WAG',
    ],{
      A: 'modern_industrialization:advanced_motor',
      B: 'modern_industrialization:stainless_steel_rod',
      G: 'modern_industrialization:stainless_steel_gear',
      P: 'modern_industrialization:stainless_steel_plate',
      W: 'modern_industrialization:annealed_copper_cable',
  })

  event.shaped(
    Item.of('immersive_aircraft:gyrodyne', 1),[
      'ABA',
      'CDC',
      'FFF',
    ],{
      A: 'immersive_aircraft:sail',
      B: 'modern_industrialization:bronze_rotor',
      C: 'modern_industrialization:bronze_gear',
      D: 'modern_industrialization:bronze_rod',
      F: 'roll_mod:treated_planks',
  })

  event.shaped(
    Item.of('ad_astra:nasa_workbench', 1),[
      'AAA',
      'BCD',
      'EFG', 
    ],{
      A: 'roll_mod:advanced_robot_arm',
      B: '#ae2:illuminated_panel',
      C: 'modern_industrialization:configurable_chest',
      D: 'modern_industrialization:advanced_motor',
      E: 'modern_industrialization:turbo_machine_hull',
      F: 'modern_industrialization:assembler',
      G: 'modern_industrialization:annealed_copper_block',
  })

  event.shaped(
    Item.of('ae2:controller', 1),[
      'ABA',
      'BCB',
      'ABA',
    ],{
      A: 'ae2:fluix_crystal',
      B: 'modern_industrialization:analog_circuit',
      C: 'modern_industrialization:basic_machine_hull',
  })

  event.shaped(
    Item.of('travelanchors:travel_anchor', 1),[
      'AAA',
      'ABA',
      'AAA',
    ],{
      A: 'modern_industrialization:black_steel_ingot',
      B: 'minecraft:ender_pearl',
  })

  event.shaped(
    Item.of('travelanchors:travel_staff', 1),[
      ' AC',
      ' AA',
      'A  ',
    ],{
      A: 'modern_industrialization:black_steel_ingot',
      C: 'minecraft:ender_pearl',
  })

  event.shaped(
    Item.of('modern_industrialization:circuit_assembler', 1),[
      'EAE',
      'BCB',
      'DAD',
    ],{
      A: 'modern_industrialization:digital_circuit',
      B: 'roll_mod:advanced_robot_arm',
      C: 'modern_industrialization:assembler',
      D: 'modern_industrialization:advanced_motor',
      E: 'modern_industrialization:rhodium_fine_wire'
  })

  event.shaped(
    Item.of('toms_storage:storage_terminal'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'modern_industrialization:bronze_gear',
        D: 'minecraft:chiseled_bookshelf',
        C: 'modern_industrialization:item_pipe',
        A: 'roll_mod:treated_plate'
    }
  )

  event.shaped(
    Item.of('toms_storage:crafting_terminal'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'minecraft:crafter',
        A: 'roll_mod:treated_plate',
        D: 'toms_storage:storage_terminal',
        C: 'modern_industrialization:steel_gear'
    }
  )
  event.shaped(
    Item.of('toms_storage:inventory_connector'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'modern_industrialization:bronze_gear',
        C: 'minecraft:hopper',
        D: 'minecraft:chest',
        A: 'roll_mod:treated_plate'
    }
  )

  event.shaped(
    Item.of('toms_storage:open_crate'),
    [
        'ABA',
        'CBC',
        'DBD'
    ],
    {
        D: 'modern_industrialization:bronze_gear',
        B: 'minecraft:hopper',
        A: 'roll_mod:treated_plate',
        C: 'roll_mod:treated_log'
    }
  )

  event.shaped(
    Item.of('toms_storage:trim', 4),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        C: 'modern_industrialization:bronze_gear',
        D: 'minecraft:chest',
        A: 'roll_mod:treated_log',
        B: 'roll_mod:treated_plate'
    }
  )

  event.shaped(
    Item.of('toms_storage:inventory_cable', 3),
    [
        'ABA',
        'CCC',
        'ABA'
    ],
    {
        B: 'modern_industrialization:bronze_gear',
        C: 'modern_industrialization:item_pipe',
        A: 'roll_mod:treated_plate'
    }
  )

  event.shaped(
    Item.of('toms_storage:inventory_interface'),
    [
        'ABA',
        'CCC',
        'ADA'
    ],
    {
        A: 'roll_mod:treated_planks',
        C: 'minecraft:comparator',
        D: 'minecraft:hopper',
        B: 'minecraft:chest'
    }
  )

  event.shaped(
    Item.of('toms_storage:inventory_cable_connector'),
    [
        ' A',
        'BC',
        ' A'
    ],
    {
        A: 'modern_industrialization:bronze_gear',
        C: 'toms_storage:inventory_connector',
        B: 'toms_storage:inventory_cable'
    }
  )

  event.shaped(
    Item.of('toms_storage:inventory_proxy'),
    [
        'AAA',
        'BCB',
        'AAA'
    ],
    {
        A: 'roll_mod:treated_planks',
        B: 'minecraft:dropper',
        C: 'minecraft:repeater'
    }
  )

  event.shaped(
    Item.of('modern_industrialization:thermal_centrefuge'),
    [
        'ABA',
        'CDC',
        'EFE'
    ],
    {
        E: 'modern_industrialization:large_motor',
        A: 'modern_industrialization:steel_rod_magnetic',
        B: 'modern_industrialization:aluminum_tank',
        C: 'modern_industrialization:cupronickel_coil',
        D: 'modern_industrialization:centrifuge',
        F: 'modern_industrialization:large_pump'
    }
  )

  event.shaped(
    Item.of('modern_industrialization:lv_ore_washer'),
    [
        'ABA',
        'CDC',
        'EEE'
    ],
    {
        E: 'modern_industrialization:large_motor',
        B: 'modern_industrialization:aluminum_tank',
        A: 'modern_industrialization:aluminum_rotor',
        D: 'modern_industrialization:chemical_reactor',
        C: 'modern_industrialization:large_pump'
    }
  )

  event.shaped(
    Item.of('ae2:io_port'),
    [
        'ABA',
        'CDC',
        'EFE'
    ],
    {
        C: 'ae2:drive',
        F: 'ae2:logic_processor',
        E: 'modern_industrialization:aluminum_plate',
        A: 'ae2:export_bus',
        B: 'ae2:cell_component_4k',
        D: 'ae2:fluix_smart_cable'
    }
  )

  event.shaped(
    Item.of('ae2:drive'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        D: 'minecraft:chiseled_bookshelf',
        B: 'ae2:engineering_processor',
        A: 'modern_industrialization:aluminum_plate',
        C: 'ae2:fluix_smart_cable'
    }
  )
  event.shaped(
    Item.of('ae2:pattern_provider'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        D: 'minecraft:crafting_table',
        B: 'ae2:logic_processor',
        C: 'modern_industrialization:electrum_plate',
        A: 'modern_industrialization:aluminum_plate'
    }
  )

  event.shaped(
    Item.of('ae2:crafting_unit'),
    [
        'ABA',
        'C C',
        'ABA'
    ],
    {
        B: 'ae2:calculation_processor',
        C: 'modern_industrialization:electronic_circuit',
        A: 'modern_industrialization:aluminum_large_plate'
    }
  )

  event.shaped(
    Item.of('ae2:terminal'),
    [
        ' B ',
        'CDC',
        'AEA'
    ],
    {
        B: '#ae2:illuminated_panel',
        C: 'modern_industrialization:electronic_circuit',
        D: 'ae2:logic_processor',
        E: 'ae2:fluix_glass_cable',
        A: 'modern_industrialization:aluminum_plate'
    }
  )

  event.shaped(
    Item.of('ae2:interface'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: '#c:glass_blocks',
        C: 'modern_industrialization:conveyor',
        D: 'ae2:logic_processor',
        A: 'modern_industrialization:steel_plate'
    }
  )

  event.shaped(
    Item.of('ae2:import_bus'),
    [
        ' B ',
        'ACA'
    ],
    {
        B: 'modern_industrialization:robot_arm',
        C: 'ae2:logic_processor',
        A: 'modern_industrialization:steel_plate'
    }
  )

  event.shaped(
    Item.of('ae2:export_bus'),
    [
        ' B ',
        'ACA'
    ],
    {
        B: 'modern_industrialization:conveyor',
        C: 'ae2:logic_processor',
        A: 'modern_industrialization:steel_plate'
    }
  )

  event.shaped(
    Item.of('ae2:chest'),
    [
        'ABA',
        'C C',
        'DDD'
    ],
    {
        B: 'ae2:terminal',
        D: 'modern_industrialization:aluminum_plate',
        A: 'ae2:quartz_glass',
        C: 'ae2:fluix_smart_cable'
    }
  )

  event.shaped(
    Item.of('ae2:memory_card'),
    [
        'ABC',
        'DDD'
    ],
    {
        B: 'ae2:calculation_processor',
        C: 'modern_industrialization:aluminum_plate',
        D: 'modern_industrialization:gold_wire',
        A: 'ae2:cell_component_1k'
    }
  )

  event.shaped(
    Item.of('ae2netanalyser:network_analyser'),
    [
        'A A',
        'BCB',
        '   '
    ],
    {
        B: 'modern_industrialization:lead_plate',
        A: 'modern_industrialization:gold_rod',
        C: 'minecraft:redstone_lamp'
    }
  )

  event.shaped(
    Item.of('ae2:energy_cell'),
    [
        'ABA',
        'BCB',
        'ABA'
    ],
    {
        C: 'ae2:calculation_processor',
        B: 'ae2:fluix_block',
        A: 'modern_industrialization:aluminum_plate'
    }
  )

  event.shaped(
    Item.of('railcraft:steam_locomotive'),
    [
        ' AA',
        'BBC',
        'D D'
    ],
    {
        C: 'modern_industrialization:steel_boiler',
        B: 'modern_industrialization:steel_machine_casing',
        D: 'minecraft:minecart',
        A: 'modern_industrialization:steel_tank'
    }
  )

  event.shaped(
    Item.of('railcraft:electric_locomotive'),
    [
        'AB ',
        'CDE',
        'FGF'
    ],
    {
        B: 'modern_industrialization:analog_circuit',
        D: 'roll_mod:redstone_battery',
        F: 'modern_industrialization:motor',
        E: 'modern_industrialization:mv_lv_transformer',
        C: 'modern_industrialization:basic_machine_hull',
        G: 'minecraft:minecart',
        A: 'minecraft:redstone_lamp'
    }
  )

  event.shaped(
    Item.of('ae2:meteorite_compass'),
    [
        ' A ',
        'BCB',
        ' B '
    ],
    {
        C: 'roll_mod:raw_magnetite',
        B: 'modern_industrialization:iron_plate',
        A: 'ae2:charged_certus_quartz_crystal'
    }
  )

  event.shaped(
    Item.of('ad_astra:launch_pad'),
    [
        'AAA',
        'BBB'
    ],
    {
        A: 'modern_industrialization:netherite_plate',
        B: 'extended_industrialization:steel_plated_bricks'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:feeding_upgrade'),
    [
        ' A ',
        'BCB',
        'DED'
    ],
    {
        B: 'roll_mod:advanced_robot_arm',
        A: 'roll_mod:golden_baton',
        C: 'sophisticatedbackpacks:upgrade_base',
        D: 'minecraft:enchanted_golden_apple',
        E: 'minecraft:cake'
    }
  )

  event.shaped(
    Item.of('ae2:wireless_receiver'),
    [
        'A B',
        'AC ',
        'DAA'
    ],
    {
        D: 'modern_industrialization:digital_circuit',
        A: 'modern_industrialization:stainless_steel_plate',
        C: 'modern_industrialization:stainless_steel_rod',
        B: 'roll_mod:quantum_star'
    }
  )

  event.shaped(
    Item.of('ae2:wireless_access_point'),
    [
        'ABA',
        'ACA'
    ],
    {
        A: 'modern_industrialization:stainless_steel_ring',
        C: 'ae2:fluix_smart_dense_cable',
        B: 'ae2:wireless_receiver'
    }
  )
  event.shaped(
    Item.of('modern_industrialization:titanium_64_machine_casing'),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        A: 'modern_industrialization:titanium_64_plate',
        B: 'modern_industrialization:titanium_gear'
    }
  )

  event.shaped(
    Item.of('extendedae:caner'),
    [
        'ABC',
        'D D',
        'CEA'
    ],
    {
        A: 'ae2:annihilation_core',
        C: 'ae2:formation_core',
        E: 'extendedae:machine_frame',
        B: 'extended_industrialization:electric_canning_machine',
        D: 'modern_industrialization:stainless_steel_rod'
    }
  )

  event.shaped(
    Item.of('extendedae:ex_import_bus_part'),
    [
        ' AB',
        'C  ',
        ' AB'
    ],
    {
        A: 'ae2:speed_card',
        B: 'roll_mod:advanced_robot_arm',
        C: 'ae2:import_bus'
    }
  )

  event.shaped(
    Item.of('extendedae:ex_export_bus_part'),
    [
        ' AB',
        'C  ',
        ' AB'
    ],
    {
        A: 'ae2:speed_card',
        B: 'roll_mod:advanced_robot_arm',
        C: 'ae2:export_bus'
    }
  )

  event.shaped(
    Item.of('extendedae:wireless_tool'),
    [
        'ABA',
        ' C ',
    ],
    {
        C: 'ae2:network_tool',
        B: 'ae2:cell_component_1k',
        A: 'ae2:wireless_receiver'
    }
  )

  event.shaped(
    Item.of('tide:fishing_line'),
    [
        ' AA',
        ' A ',
        'AA '
    ],
    {
        A: 'minecraft:string'
    }
  )

  event.shaped(
    Item.of('ae2:cell_workbench'),
    [
        'ABA',
        'CDC',
        'CEC'
    ],
    {
        E: 'minecraft:crafting_table',
        D: 'extendedae:ex_interface',
        B: 'ae2:item_cell_housing',
        A: 'modern_industrialization:robot_arm',
        C: 'modern_industrialization:aluminum_plate'
    }
  )

  event.shaped(
    Item.of('roll_mod:prospector_pickaxe'),
    [
        'AB',
        'C ',
        'C '
    ],
    {
        B: 'minecraft:iron_nugget',
        A: 'minecraft:iron_ingot',
        C: 'minecraft:stick'
    }
  )

  event.shaped(
    Item.of('railcraft:powered_rolling_machine'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'modern_industrialization:motor',
        C: 'modern_industrialization:piston',
        D: 'modern_industrialization:electric_compressor',
        A: 'modern_industrialization:steel_gear'
    }
  )

  event.shaped(
    Item.of('roll_mod:redstone_tube'),
    [
        'AAA',
        'BCD',
        'EFE'
    ],
    {
        F: 'roll_mod:treated_planks',
        A: 'minecraft:glass',
        C: 'modern_industrialization:electrum_plate',
        D: 'modern_industrialization:steel_rod',
        B: 'modern_industrialization:redstone_alloy_rod',
        E: 'modern_industrialization:redstone_alloy_bolt'
    }
  )

  event.shaped(
    Item.of('modern_industrialization:analog_circuit'),
    [
        'AAA',
        'BCB',
    ],
    {
        A: 'roll_mod:redstone_tube',
        B: 'modern_industrialization:resistor',
        C: 'modern_industrialization:analog_circuit_board'
    }
  )

  event.shaped(
    Item.of('roll_mod:amethyst_oscillator'),
    [
        'ABA',
        'BCB',
        'ADA'
    ],
    {
        C: 'minecraft:amethyst_cluster',
        D: 'modern_industrialization:analog_circuit',
        B: 'modern_industrialization:electrum_wire',
        A: 'modern_industrialization:steel_plate'
    }
  )

  event.shaped(
    Item.of('modern_industrialization:laser_engraver'),
    [
        'ABA',
        'CDC',
        'EFE'
    ],
    {
        F: 'modern_industrialization:large_motor',
        A: 'roll_mod:energium_laser',
        E: 'modern_industrialization:digital_circuit',
        C: 'modern_industrialization:robot_arm',
        D: 'modern_industrialization:advanced_machine_hull',
        B: 'roll_mod:mirror'
    }
  )

  event.shaped(
    Item.of('ae2:spatial_io_port'),
    [
        'ABA',
        'CDE',
        'FFF'
    ],
    {
        F: 'ae2:spatial_pylon',
        E: 'ae2:annihilation_core',
        D: 'ae2:io_port',
        C: 'ae2:formation_core',
        B: 'megacells:accumulation_processor',
        A: 'modern_industrialization:osmiridium_plate'
    }
  )

  event.shaped(
    Item.of('roll_mod:golden_potato'),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        A: 'minecraft:gold_nugget',
        B: 'minecraft:potato'
    }
  )

  event.shaped(
    Item.of('immersive_aircraft:propeller'),
    [
        'AA ',
        ' B ',
        ' AA'
    ],
    {
        B: 'modern_industrialization:steel_rod',
        A: 'modern_industrialization:steel_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:backpack'),
    [
        'ABA',
        'ACA',
        'BBB'
    ],
    {
        B: 'minecraft:leather',
        C: '#c:chests',
        A: 'minecraft:string'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:magnet_upgrade'),
    [
        'ABA',
        'ACA',
        'DDD'
    ],
    {
        B: 'modern_industrialization:steel_rod_magnetic',
        A: 'roll_mod:raw_magnetite',
        C: 'sophisticatedbackpacks:upgrade_base',
        D: 'modern_industrialization:steel_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:advanced_magnet_upgrade'),
    [
        'AAA',
        'ABA',
        'CCC'
    ],
    {
        A: 'modern_industrialization:stainless_steel_rod_magnetic',
        B: 'sophisticatedbackpacks:magnet_upgrade',
        C: 'modern_industrialization:stainless_steel_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_starter_tier'),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        A: 'modern_industrialization:bronze_block',
        B: 'sophisticatedbackpacks:upgrade_base'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:upgrade_base'),
    [
        'ABA',
        'BCB',
        'ABA'
    ],
    {
        C: 'minecraft:leather',
        A: 'modern_industrialization:bronze_plate',
        B: 'roll_mod:treated_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_tier_2'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        A: 'modern_industrialization:aluminum_block',
        C: 'sophisticatedbackpacks:stack_upgrade_tier_1',
        D: 'roll_mod:treated_plate',
        B: 'modern_industrialization:electronic_circuit'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_tier_1'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        A: 'modern_industrialization:steel_block',
        C: 'modern_industrialization:analog_circuit',
        D: 'roll_mod:treated_plate',
        B: 'sophisticatedbackpacks:stack_upgrade_starter_tier'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_tier_4'),
    [
        'AAA',
        'BCB',
        'AAA'
    ],
    {
        A: 'modern_industrialization:titanium_block',
        B: 'sophisticatedbackpacks:stack_upgrade_tier_3',
        C: 'roll_mod:treated_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_tier_3'),
    [
        'AAA',
        'BCB',
        'AAA'
    ],
    {
        B: 'sophisticatedbackpacks:stack_upgrade_tier_2',
        C: 'roll_mod:treated_plate',
        A: 'modern_industrialization:stainless_steel_block'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:stack_upgrade_omega_tier'),
    [
        'ABA',
        'BCB',
        'ABA'
    ],
    {
        B: 'sophisticatedbackpacks:stack_upgrade_tier_4',
        A: 'modern_industrialization:processing_unit',
        C: 'roll_mod:treated_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:pump_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        C: 'minecraft:bucket',
        B: 'modern_industrialization:bronze_water_pump',
        D: 'sophisticatedbackpacks:upgrade_base',
        A: 'modern_industrialization:rubber_sheet'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:everlasting_upgrade'),
    [
        'ABA',
        'BCB',
        'ABA'
    ],
    {
        B: 'roll_mod:nether_star_plate',
        C: 'sophisticatedbackpacks:upgrade_base',
        A: 'roll_mod:quantum_star'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:feeding_upgrade'),
    [
        'ABA',
        'CDE',
        'FGF'
    ],
    {
        F: 'roll_mod:advanced_robot_arm',
        G: 'modern_industrialization:digital_circuit',
        C: 'sophisticatedbackpacks:advanced_alchemy_upgrade',
        D: 'sophisticatedbackpacks:upgrade_base',
        A: 'minecraft:enchanted_golden_apple',
        E: 'sophisticatedbackpacks:advanced_refill_upgrade',
        B: 'extended_industrialization:robot_auto_feeder'
    }
  )
    
  event.shaped(
    Item.of('sophisticatedbackpacks:filter_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        A: 'modern_industrialization:item_pipe',
        B: 'minecraft:hopper',
        D: 'sophisticatedbackpacks:upgrade_base',
        C: 'toms_storage:item_filter'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:compacting_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        C: 'minecraft:crafting_table',
        A: 'modern_industrialization:item_pipe',
        B: 'minecraft:hopper',
        D: 'sophisticatedbackpacks:upgrade_base'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:advanced_filter_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        A: 'modern_industrialization:item_pipe',
        C: 'modern_industrialization:configurable_chest',
        D: 'sophisticatedbackpacks:filter_upgrade',
        B: 'toms_storage:item_filter'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:advanced_compacting_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        C: 'minecraft:crafter',
        A: 'modern_industrialization:item_pipe',
        B: 'modern_industrialization:configurable_chest',
        D: 'sophisticatedbackpacks:compacting_upgrade'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:deposit_upgrade'),
    [
        'AAA',
        'BCB',
        'DDD'
    ],
    {
        A: 'modern_industrialization:item_pipe',
        D: 'minecraft:hopper',
        B: 'roll_mod:treated_plate',
        C: 'sophisticatedbackpacks:upgrade_base'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:restock_upgrade'),
    [
        'AAA',
        'BCB',
        'DDD'
    ],
    {
        D: 'modern_industrialization:item_pipe',
        A: 'minecraft:hopper',
        B: 'roll_mod:treated_plate',
        C: 'sophisticatedbackpacks:upgrade_base'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:advanced_restock_upgrade'),
    [
        'AAA',
        'BCB',
        'DDD'
    ],
    {
        C: 'sophisticatedbackpacks:restock_upgrade',
        D: 'modern_industrialization:item_pipe',
        A: 'modern_industrialization:configurable_chest',
        B: 'roll_mod:treated_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:pickup_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        A: 'modern_industrialization:item_pipe',
        B: 'minecraft:hopper',
        C: 'modern_industrialization:robot_arm',
        D: 'sophisticatedbackpacks:upgrade_base'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:advanced_pickup_upgrade'),
    [
        'ABA',
        'BCB',
        'ABA'
    ],
    {
        A: 'modern_industrialization:item_pipe',
        C: 'sophisticatedbackpacks:pickup_upgrade',
        B: 'modern_industrialization:configurable_chest'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:advanced_pump_upgrade'),
    [
        'ABA',
        'BCB',
        'ADA'
    ],
    {
        B: 'modern_industrialization:fluid_pipe',
        C: 'sophisticatedbackpacks:pump_upgrade',
        D: 'modern_industrialization:steel_water_pump',
        A: 'modern_industrialization:rubber_sheet'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:xp_pump_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        C: 'minecraft:ender_eye',
        D: 'sophisticatedbackpacks:advanced_pump_upgrade',
        A: 'modern_industrialization:pump',
        B: 'minecraft:experience_bottle'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:smelting_upgrade'),
    [
        'ABA',
        'BCB',
        'ADA'
    ],
    {
        A: 'modern_industrialization:bronze_plate',
        B: 'roll_mod:treated_plate',
        C: 'sophisticatedbackpacks:upgrade_base',
        D: 'minecraft:furnace'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:void_upgrade'),
    [
        'ABA',
        'ACA',
        'ADA'
    ],
    {
        A: 'modern_industrialization:item_pipe',
        B: 'minecraft:hopper',
        C: 'sophisticatedbackpacks:upgrade_base',
        D: 'modern_industrialization:trash_can'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:auto_smelting_upgrade'),
    [
        'ABA',
        'CDC',
        'AEA'
    ],
    {
        C: 'modern_industrialization:item_pipe',
        B: 'modern_industrialization:configurable_chest',
        E: 'roll_mod:treated_plate',
        D: 'sophisticatedbackpacks:smelting_upgrade',
        A: 'modern_industrialization:steel_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:advanced_void_upgrade'),
    [
        'ABA',
        'ACA',
        'ADA'
    ],
    {
        A: 'modern_industrialization:item_pipe',
        C: 'sophisticatedbackpacks:void_upgrade',
        B: 'modern_industrialization:configurable_chest',
        D: 'modern_industrialization:trash_can'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:blasting_upgrade'),
    [
        'ABA',
        'BCB',
        'ADA'
    ],
    {
        A: 'modern_industrialization:bronze_plate',
        B: 'roll_mod:treated_plate',
        C: 'sophisticatedbackpacks:upgrade_base',
        D: 'minecraft:blast_furnace'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:smoking_upgrade'),
    [
        'ABA',
        'BCB',
        'ADA'
    ],
    {
        A: 'modern_industrialization:bronze_plate',
        B: 'roll_mod:treated_plate',
        C: 'sophisticatedbackpacks:upgrade_base',
        D: 'minecraft:smoker'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:auto_blasting_upgrade'),
    [
        'ABA',
        'CDC',
        'AEA'
    ],
    {
        D: 'sophisticatedbackpacks:blasting_upgrade',
        C: 'modern_industrialization:item_pipe',
        B: 'modern_industrialization:configurable_chest',
        E: 'roll_mod:treated_plate',
        A: 'modern_industrialization:steel_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:alchemy_upgrade'),
    [
        'ABA',
        'CDC',
        'AEA'
    ],
    {
        E: 'extended_industrialization:steel_brewery',
        A: 'modern_industrialization:bronze_plate',
        C: 'roll_mod:treated_plate',
        D: 'sophisticatedbackpacks:upgrade_base',
        B: 'minecraft:glass_bottle'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:jukebox_upgrade'),
    [
        'ABA',
        'CDC',
        'AEA'
    ],
    {
        B: 'minecraft:chest',
        A: 'modern_industrialization:bronze_plate',
        C: 'roll_mod:treated_plate',
        D: 'sophisticatedbackpacks:upgrade_base',
        E: 'minecraft:jukebox'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:advanced_alchemy_upgrade'),
    [
        'ABA',
        'CDC',
        'AEA'
    ],
    {
        E: 'modern_industrialization:analog_circuit',
        B: 'modern_industrialization:robot_arm',
        D: 'sophisticatedbackpacks:alchemy_upgrade',
        C: 'roll_mod:treated_plate',
        A: 'modern_industrialization:steel_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:advanced_jukebox_upgrade'),
    [
        'ABA',
        'CDC',
        'AEA'
    ],
    {
        E: 'modern_industrialization:analog_circuit',
        B: 'minecraft:chest',
        D: 'sophisticatedbackpacks:jukebox_upgrade',
        C: 'roll_mod:treated_plate',
        A: 'modern_industrialization:steel_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:stonecutter_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        A: 'modern_industrialization:bronze_plate',
        C: 'roll_mod:treated_plate',
        D: 'sophisticatedbackpacks:upgrade_base',
        B: 'minecraft:stonecutter'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:crafting_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'minecraft:crafter',
        A: 'modern_industrialization:bronze_plate',
        C: 'roll_mod:treated_plate',
        D: 'sophisticatedbackpacks:upgrade_base'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:anvil_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'minecraft:anvil',
        A: 'modern_industrialization:bronze_plate',
        C: 'roll_mod:treated_plate',
        D: 'sophisticatedbackpacks:upgrade_base'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:tank_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        A: 'modern_industrialization:bronze_plate',
        D: 'sophisticatedbackpacks:upgrade_base',
        C: 'modern_industrialization:rubber_sheet',
        B: 'modern_industrialization:steel_tank'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:smithing_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'minecraft:smithing_table',
        A: 'modern_industrialization:bronze_plate',
        C: 'roll_mod:treated_plate',
        D: 'sophisticatedbackpacks:upgrade_base'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:stack_downgrade_tier_2'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        A: 'modern_industrialization:bronze_plate',
        D: 'sophisticatedbackpacks:stack_downgrade_tier_1',
        B: 'modern_industrialization:creosote_bucket',
        C: 'roll_mod:treated_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:stack_downgrade_tier_1'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        A: 'modern_industrialization:bronze_plate',
        B: 'modern_industrialization:creosote_bucket',
        C: 'roll_mod:treated_plate',
        D: 'sophisticatedbackpacks:upgrade_base'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:stack_downgrade_tier_3'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        D: 'sophisticatedbackpacks:stack_downgrade_tier_2',
        A: 'modern_industrialization:bronze_plate',
        B: 'modern_industrialization:creosote_bucket',
        C: 'roll_mod:treated_plate'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:refill_upgrade'),
    [
        'ABA',
        'CDC',
        'AEA'
    ],
    {
        B: 'minecraft:hopper',
        A: 'modern_industrialization:bronze_plate',
        E: 'modern_industrialization:robot_arm',
        C: 'roll_mod:treated_plate',
        D: 'sophisticatedbackpacks:upgrade_base'
    }
  )

  event.shaped(
    Item.of('sophisticatedbackpacks:advanced_refill_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'modern_industrialization:analog_circuit',
        D: 'sophisticatedbackpacks:refill_upgrade',
        C: 'roll_mod:treated_plate',
        A: 'modern_industrialization:steel_plate'
    }
  )

  event.shaped(
    Item.of('toms_storage:basic_inventory_hopper', 2),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        C: 'modern_industrialization:bronze_gear',
        B: 'modern_industrialization:item_pipe',
        D: 'minecraft:hopper',
        A: 'roll_mod:treated_plate'
    }
  )

  event.shaped(
    Item.of('toms_storage:level_emitter', 2),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'modern_industrialization:analog_circuit',
        D: 'minecraft:redstone_torch',
        C: 'modern_industrialization:bronze_plate',
        A: 'roll_mod:treated_plate'
    }
  )

  event.shaped(
    Item.of('modern_industrialization:incoloy_casing'),
    [
        'ABA',
        'BCB',
        'ABA'
    ],
    {
        A: 'modern_industrialization:chrome_vanadium_steel_large_plate',
        B: 'modern_industrialization:incoloy_large_plate',
        C: 'modern_industrialization:titanium_gear'
    }
  )

  event.shaped(
    Item.of('modern_industrialization:incoloy_machine_casing_pipe'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        A: 'modern_industrialization:incoloy_gear',
        D: 'modern_industrialization:incoloy_casing',
        B: 'modern_industrialization:incoloy_rotor',
        C: 'modern_industrialization:large_advanced_motor'
    }
  )

  event.shaped(
    Item.of('roll_mod:empty_primitive_battery'),
    [
        'A A',
        'B D',
        ' C '
    ],
    {
        A: 'modern_industrialization:copper_wire',
        B: 'modern_industrialization:copper_plate',
        C: 'minecraft:glass_bottle',
        D: 'modern_industrialization:lead_plate'
    }
  )

  event.shaped(
    Item.of('toms_storage:polymorphic_item_filter'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        C: 'modern_industrialization:item_pipe',
        A: '#c:dusts/diamond',
        B: 'modern_industrialization:configurable_chest',
        D: 'toms_storage:item_filter'
    }
  )

  event.shaped(
    Item.of('toms_storage:item_filter'),
    [
        'ABA',
        'BCB',
        'ABA'
    ],
    {
        B: 'modern_industrialization:item_pipe',
        C: 'minecraft:hopper',
        A: '#c:dusts/iron'
    }
  )

  event.shaped(
    Item.of('toms_storage:tag_item_filter'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'modern_industrialization:item_pipe',
        A: '#c:dusts/gold',
        C: 'modern_industrialization:configurable_chest',
        D: 'toms_storage:item_filter'
    }
  )

event.shaped(
    Item.of('roll_mod:sunnarium_glass_mk1'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        C: 'modern_industrialization:analog_circuit',
        A: 'modern_industrialization:aluminum_plate',
        B: 'modern_industrialization:silicon_plate',
        D: 'minecraft:blue_stained_glass_pane'
    }
)

event.shaped(
    Item.of('roll_mod:sunnarium_glass_mk1'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        C: 'modern_industrialization:analog_circuit',
        A: 'modern_industrialization:aluminum_plate',
        B: 'modern_industrialization:silicon_wafer',
        D: 'minecraft:blue_stained_glass_pane'
    }
)

const colors = [
    'white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 
    'pink', 'gray', 'light_gray', 'cyan', 'purple', 'blue', 
    'brown', 'green', 'red', 'black'
];

colors.forEach(color => {
    event.shaped(
        Item.of(`ad_astra:${color}_flag`),
        [
            'ABB',
            'ABB',
            'A  '
        ],
        {
            A: 'modern_industrialization:steel_rod',
            B: `minecraft:${color}_wool`
        }
    );
});


event.shaped(
    Item.of('roll_mod:netherite_frame'),
    [
        'A A',
        ' A ',
        'A A'
    ],
    {
        A: 'modern_industrialization:netherite_rod'
    }
)

event.shaped(
    Item.of('roll_mod:electric_fishing_rod'),
    [
        ' AB',
        'ABC',
        'BD '
    ],
    {
        A: 'roll_mod:carbon_mesh',
        B: 'modern_industrialization:annealed_copper_wire',
        C: 'roll_mod:carbon_fiber_rod',
        D: 'modern_industrialization:advanced_motor'
    }
)

event.shaped(
    Item.of('roll_mod:meteorite_metal_fishing_rod'),
    [
        '  A',
        ' AB',
        'CD '
    ],
    {
        A: 'roll_mod:meteorite_metal_rod',
        B: 'minecraft:fishing_rod',
        C: 'roll_mod:meteorite_metal_plate',
        D: 'minecraft:string'
    }
)

event.shaped(
    Item.of('roll_mod:meteorite_hook'),
    [
        '  A',
        'B B',
        ' B '
    ],
    {
        A: 'roll_mod:meteorite_metal_ingot',
        B: 'roll_mod:meteorite_metal_nugget'
    }
)

event.shaped(
    Item.of('roll_mod:lv_ore_scanner'),
    [
        'ABA',
        'CDC',
        'AEA'
    ],
    {
        A: 'modern_industrialization:steel_plate',
        B: 'minecraft:compass',
        C: 'modern_industrialization:analog_circuit',
        D: 'modern_industrialization:basic_machine_hull',
        E: 'roll_mod:redstone_battery'
    }
)

// Баки Sophisticated Storage
event.shaped(
    Item.of('sophisticatedstorage:tank'),
    [
        'ABA',
        'BCB',
        'ABA'
    ],
    {
        A: 'modern_industrialization:iron_plate',
        B: 'modern_industrialization:iron_rod',
        C: 'modern_industrialization:iron_tank'
    }
)

const sophisticatedTanks = [
    ['copper_tank', 'tank', 'bronze_plate'],
    ['iron_tank', 'copper_tank', 'steel_plate'],
    ['gold_tank', 'iron_tank', 'aluminum_plate'],
    ['diamond_tank', 'gold_tank', 'stainless_steel_plate'],
    ['netherite_tank', 'diamond_tank', 'titanium_plate']
]

// Формат Sophisticated Storage: вміст бака зберігається при покращенні
sophisticatedTanks.forEach(([tank, previous, plate]) => {
    event.custom({
        type: 'sophisticatedstorage:storage_tier_upgrade',
        category: 'misc',
        key: {
            A: { item: `modern_industrialization:${plate}` },
            B: { item: `sophisticatedstorage:${previous}` }
        },
        pattern: [
            'AAA',
            'ABA',
            'AAA'
        ],
        result: { count: 1, id: `sophisticatedstorage:${tank}` }
    })
})

event.shaped(
    Item.of('sophisticatedstorage:pump_upgrade'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        A: 'modern_industrialization:rubber_sheet',
        B: 'modern_industrialization:bronze_water_pump',
        C: 'minecraft:bucket',
        D: 'sophisticatedstorage:upgrade_base'
    }
)

// Формат Sophisticated Core: налаштування апгрейду зберігаються
event.custom({
    type: 'sophisticatedcore:upgrade_next_tier',
    category: 'misc',
    key: {
        A: { item: 'modern_industrialization:rubber_sheet' },
        B: { item: 'modern_industrialization:fluid_pipe' },
        C: { item: 'sophisticatedstorage:pump_upgrade' },
        D: { item: 'modern_industrialization:steel_water_pump' }
    },
    pattern: [
        'ABA',
        'BCB',
        'ADA'
    ],
    result: { count: 1, id: 'sophisticatedstorage:advanced_pump_upgrade' }
})

event.custom({
    type: 'sophisticatedcore:upgrade_next_tier',
    category: 'misc',
    key: {
        A: { item: 'modern_industrialization:pump' },
        B: { item: 'minecraft:experience_bottle' },
        C: { item: 'minecraft:ender_eye' },
        D: { item: 'sophisticatedstorage:advanced_pump_upgrade' }
    },
    pattern: [
        'ABA',
        'CDC',
        'ABA'
    ],
    result: { count: 1, id: 'sophisticatedstorage:xp_pump_upgrade' }
})

event.shaped(
    Item.of('roll_mod:meteorite_metal_block'),
    [
        'AAA',
        'AAA',
        'AAA'
    ],
    {
        A: 'roll_mod:meteorite_metal_ingot'
    }
)

// Апгрейди баків roll_mod: на 1 рівень — 8 пластин рівня навколо рідинної труби,
// на кілька рівнів — поєднання послідовних апгрейдів
const tankTiers = ['basic', 'copper', 'iron', 'gold', 'diamond', 'netherite']
const tankTierPlates = {
    copper: 'bronze_plate',
    iron: 'steel_plate',
    gold: 'aluminum_plate',
    diamond: 'stainless_steel_plate',
    netherite: 'titanium_plate'
}

tankTiers.slice(0, -1).forEach((tierFrom, i) => {
    let tierTo = tankTiers[i + 1]
    event.shaped(
        Item.of(`roll_mod:${tierFrom}_to_${tierTo}_tank_upgrade`),
        [
            'AAA',
            'ABA',
            'AAA'
        ],
        {
            A: `modern_industrialization:${tankTierPlates[tierTo]}`,
            B: 'modern_industrialization:fluid_pipe'
        }
    )
})

tankTiers.forEach((tierFrom, i) => {
    tankTiers.forEach((tierTo, j) => {
        if (j < i + 2) return
        let steps = tankTiers.slice(i, j).map((tier, k) => `roll_mod:${tier}_to_${tankTiers[i + k + 1]}_tank_upgrade`)
        event.shapeless(`roll_mod:${tierFrom}_to_${tierTo}_tank_upgrade`, steps)
    })
})

// Етрій: декоративні блоки (за зразком Ad Astra)
event.shaped(
    Item.of('ad_astra:etrium_plateblock', 64),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        A: 'ad_astra:etrium_plate',
        B: 'modern_industrialization:steel_rod'
    }
)

event.shaped(
    Item.of('ad_astra:etrium_panel', 64),
    [
        'ABA',
        'BBB',
        'ABA'
    ],
    {
        A: 'ad_astra:etrium_plate',
        B: 'ad_astra:etrium_ingot'
    }
)

event.shaped(
    Item.of('ad_astra:encased_etrium_block', 64),
    [
        'BBB',
        'AAA',
        'BBB'
    ],
    {
        A: 'ad_astra:etrium_plate',
        B: 'modern_industrialization:steel_ingot'
    }
)
event.shaped("styleoversubstance:garment_table", ["ABA", "CDC", "ACA"], {
    A: "modern_industrialization:iron_plate",
    B: "minecraft:shears",
    C: "modern_industrialization:copper_wire",
    D: "minecraft:loom"
    }
)
event.shaped(
    Item.of('ad_astra:etrium_factory_block', 64),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        A: 'ad_astra:etrium_plate',
        B: 'ad_astra:etrium_ingot'
    }
)
 
event.shaped("easy_villagers:auto_trader", ["AAA", "ABA", "CDC"], {
    A: "minecraft:glass_pane",
    B: "modern_industrialization:advanced_machine_hull",
    C: "modern_industrialization:robot_arm",
    D: "modern_industrialization:netherite_large_plate"
});
})
