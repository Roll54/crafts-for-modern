ServerEvents.recipes(event => {

event.shapeless(
    Item.of('roll_mod:mojito'),
    [
        'roll_mod:iceberg_mint_leaf',
        'roll_mod:iceberg_mint_leaf',
        'fruitsdelight:lemon_slice',
        'minecraft:sugar',
        'minecraft:ice',
        'brewinandchewin:red_rum',
        'minecraft:glass_bottle'
    ]
)

event.shapeless(
    Item.of('extendedae:active_formation_plane'),
    [
        'extendedae:concurrent_processor',
        'ae2:formation_plane'
    ]
)
    
event.shapeless(
    Item.of('extendedae:ex_pattern_access_part'),
    [
        'extendedae:concurrent_processor',
        'ae2:pattern_access_terminal'
    ]
)
    
    
event.shapeless(
    Item.of('railcraft:energy_minecart'),
    [
        'minecraft:minecart',
        'modern_industrialization:lv_storage_unit'
    ]
)

event.shapeless(
    Item.of('minecraft:copper_ingot', 9),
    [
        '#roll_mod:copper_block',
    ]
)

event.shapeless(
    Item.of('advanced_ae:adv_pattern_provider_capacity_upgrade'),
    [
        'advanced_ae:adv_pattern_provider_upgrade',
        'modern_industrialization:enderium_gear'
    ]
)
    
event.shapeless(
    Item.of('extendedcrafting:luminessence', 2),
    [
        '#roll_mod:glowstone_dust',
        '#roll_mod:glowstone_dust',
        '#c:dusts/redstone'
    ]
)

event.shapeless(
    Item.of('megacells:bulk_item_cell', 1),
    [
        'megacells:mega_item_cell_housing',
        'megacells:bulk_cell_component'
    ]
)

event.shapeless(
    Item.of('roll_mod:sulfur_dust'),
    [
        'modern_industrialization:sulfur_tiny_dust',
        'modern_industrialization:sulfur_tiny_dust',
        'modern_industrialization:sulfur_tiny_dust',
        'modern_industrialization:sulfur_tiny_dust',
        'modern_industrialization:sulfur_tiny_dust',
        'modern_industrialization:sulfur_tiny_dust',
        'modern_industrialization:sulfur_tiny_dust',
        'modern_industrialization:sulfur_tiny_dust',
        'modern_industrialization:sulfur_tiny_dust'
    ]
)

event.shapeless(
    Item.of('modern_industrialization:sulfur_tiny_dust', 9),
    [
        'roll_mod:sulfur_dust'
    ]
)

event.shapeless(
    Item.of('roll_mod:sulfur_dust', 9),
    [
        'modern_industrialization:sulfur_block'
    ]
)
    
event.shapeless(
    Item.of('modern_industrialization:sulfur_dust'),
    [
        'roll_mod:sulfur_dust'
    ]
)
    
event.shapeless(
    Item.of('modern_industrialization:beryllium_tiny_dust', 9),
    [
        'roll_mod:beryllium_dust'
    ]
)

const hatches = [
    { tier: 'bronze', input: 'yet_another_industrialization:bronze_mixed_input_hatch', output: 'yet_another_industrialization:bronze_mixed_output_hatch' },
    { tier: 'steel', input: 'yet_another_industrialization:steel_mixed_input_hatch', output: 'yet_another_industrialization:steel_mixed_output_hatch' },
    { tier: 'advanced', input: 'yet_another_industrialization:advanced_mixed_input_hatch', output: 'yet_another_industrialization:advanced_mixed_output_hatch' },
    { tier: 'highly_advanced', input: 'yet_another_industrialization:highly_advanced_mixed_input_hatch', output: 'yet_another_industrialization:highly_advanced_mixed_output_hatch' },
    { tier: 'turbo', input: 'yet_another_industrialization:turbo_mixed_input_hatch', output: 'yet_another_industrialization:turbo_mixed_output_hatch' }
];

hatches.forEach(hatch => {
    event.shapeless(hatch.output, [hatch.input]);
    event.shapeless(hatch.input, [hatch.output]);
});

event.shapeless(
    Item.of('modern_industrialization:monazite_block'),
    [
        '#c:dusts/monazite',
        '#c:dusts/monazite',
        '#c:dusts/monazite',
        '#c:dusts/monazite',
        '#c:dusts/monazite',
        '#c:dusts/monazite',
        '#c:dusts/monazite',
        '#c:dusts/monazite',
        '#c:dusts/monazite'
    ]
)

event.shapeless(
    Item.of('modern_industrialization:salt_block'),
    [
        '#c:dusts/salt',
        '#c:dusts/salt',
        '#c:dusts/salt',
        '#c:dusts/salt',
        '#c:dusts/salt',
        '#c:dusts/salt',
        '#c:dusts/salt',
        '#c:dusts/salt',
        '#c:dusts/salt'
    ]
)

event.shapeless(
    Item.of('modern_industrialization:sulfur_block'),
    [
        '#c:dusts/sulfur',
        '#c:dusts/sulfur',
        '#c:dusts/sulfur',
        '#c:dusts/sulfur',
        '#c:dusts/sulfur',
        '#c:dusts/sulfur',
        '#c:dusts/sulfur',
        '#c:dusts/sulfur',
        '#c:dusts/sulfur'
    ]
)

event.shapeless(
    Item.of('modern_industrialization:bauxite_block'),
    [
        '#c:dusts/bauxite',
        '#c:dusts/bauxite',
        '#c:dusts/bauxite',
        '#c:dusts/bauxite',
        '#c:dusts/bauxite',
        '#c:dusts/bauxite',
        '#c:dusts/bauxite',
        '#c:dusts/bauxite',
        '#c:dusts/bauxite'
    ]
)
  
event.shapeless('4x roll_mod:treated_planks', ['roll_mod:treated_log']);

event.shapeless("toms_storage:paint_kit", [
      "minecraft:feather",
      "minecraft:green_dye",
      "minecraft:black_dye",
      "minecraft:white_dye",
      "minecraft:blue_dye",
      "minecraft:red_dye",
      "minecraft:bucket"
  ])

event.shapeless(
    Item.of('roll_mod:nylon_fabric'),
    [
        '9x roll_mod:nylon_string'
    ]
)

event.shapeless(
    Item.of('modern_industrialization:coal_tiny_dust', 9),
    [
        'roll_mod:coal_dust'
    ]
)
  
event.shapeless('8x createcybernetics:andouille_sausage', [
    '4x createcybernetics:ground_offal',
    'createcybernetics:bodypart_intestines'
])

event.custom({
  "type": "minecraft:crafting_shapeless",
  "ingredients": [
    {
      "item": "modern_industrialization:copper_drill"
    },
    {
      "item": "minecraft:book"
    },
    {
      "item": "modern_industrialization:analog_circuit"
    }
  ],
  "result": {
    "id": "patchouli:guide_book",
    "components": {
      "patchouli:book": "buildinggadgets2:buildinggadgets2book"
    }
  }
})

event.shapeless('roll_mod:1_circuit', ['modern_industrialization:analog_circuit']);
event.shapeless('roll_mod:2_circuit', ['roll_mod:1_circuit']);
event.shapeless('roll_mod:3_circuit', ['roll_mod:2_circuit']);
event.shapeless('modern_industrialization:analog_circuit', ['roll_mod:3_circuit']);

event.shapeless('5x modern_industrialization:black_bronze_dust', ['#c:dusts/copper', '#c:dusts/copper', '#c:dusts/copper', '#c:dusts/copper', '#c:dusts/copper', '#c:dusts/gold','#c:dusts/gold', '#c:dusts/silver', '#c:dusts/silver']);

event.shapeless(
    Item.of('modern_industrialization:bismuth_bronze_dust', 4),
    [
        '#c:dusts/copper',
        '#c:dusts/copper',
        '#c:dusts/copper',
        'roll_mod:bismuth_dust',
        'roll_mod:bismuth_dust',
        '#c:dusts/copper',
        '#c:dusts/zinc',
        '#c:dusts/zinc',
        '#c:dusts/zinc'
    ]
)

event.shapeless(
    'patchouli:guide_book{"patchouli:book":"buildinggadgets2:buildinggadgets2book"}',
    [
        'modern_industrialization:copper_drill',
        'minecraft:book',
        'modern_industrialization:analog_circuit'
    ]
)
  
event.shapeless(
    Item.of('extendedae:assembler_matrix_glass'),
    [
        'extendedae:assembler_matrix_wall',
        'ae2:quartz_glass'
    ]
)
event.shapeless(
    Item.of('modern_industrialization:sulfur_dust'),
    [
        'railcraft:sulfur_dust'
    ]
)

event.shapeless(
    Item.of('railcraft:tank_minecart'),
    [
        'minecraft:minecart',
        'modern_industrialization:steel_tank'
    ]
)

event.shapeless(
    Item.of('roll_mod:meteorite_metal_nugget', 9),
    [
        'roll_mod:meteorite_metal_ingot'
    ]
)

event.shapeless(
    Item.of('roll_mod:meteorite_metal_ingot'),
    [
        '9x roll_mod:meteorite_metal_nugget'
    ]
)

event.shapeless(
    Item.of('roll_mod:meteorite_metal_ingot', 9),
    [
        'roll_mod:meteorite_metal_block'
    ]
)

// Перемикання вхід <-> вихід для люків roll_mod
const rollModHatchPairs = [
    ['iv_item_input_hatch', 'iv_item_output_hatch'],
    ['iv_fluid_input_hatch', 'iv_fluid_output_hatch'],
    ['lv_multi_fluid_input_hatch', 'lv_multi_fluid_output_hatch'],
    ['mv_multi_fluid_input_hatch', 'mv_multi_fluid_output_hatch'],
    ['hv_multi_fluid_input_hatch', 'hv_multi_fluid_output_hatch'],
    ['ev_multi_fluid_input_hatch', 'ev_multi_fluid_output_hatch'],
    ['iv_multi_fluid_input_hatch', 'iv_multi_fluid_output_hatch'],
    ['iv_mixed_input_hatch', 'iv_mixed_output_hatch']
]

rollModHatchPairs.forEach(([input, output]) => {
    event.shapeless(`roll_mod:${output}`, [`roll_mod:${input}`])
    event.shapeless(`roll_mod:${input}`, [`roll_mod:${output}`])
})

;['item', 'fluid', 'mixed'].forEach(kind => {
    const input = `industrialization_overdrive:me_${kind}_input_hatch`
    const output = `industrialization_overdrive:me_${kind}_output_hatch`
    event.shapeless(output, [input])
    event.shapeless(input, [output])
})

// Змішані IV люки — як у YAI: предметний + рідинний люк
;['input', 'output'].forEach(side => {
    event.shapeless(`roll_mod:iv_mixed_${side}_hatch`, [
        `roll_mod:iv_item_${side}_hatch`,
        `roll_mod:iv_fluid_${side}_hatch`
    ])
})
})
