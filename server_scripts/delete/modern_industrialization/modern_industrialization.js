ServerEvents.recipes(event => {
    const modernItems = [
        "modern_industrialization:quantum_circuit_board",
        "modern_industrialization:arithmetic_logic_unit",
        "modern_industrialization:random_access_memory",
        "modern_industrialization:qubit",
        "modern_industrialization:memory_management_unit",
        "modern_industrialization:gravichestplate",
        "modern_industrialization:quantum_helmet",
        "modern_industrialization:quantum_chestplate",
        "modern_industrialization:quantum_leggings",
        "modern_industrialization:quantum_boots",
        "modern_industrialization:op_amp",
        "modern_industrialization:magnalium_ingot",
        "modern_industrialization:replicator",
        "modern_industrialization:quantum_circuit",
        "modern_industrialization:processing_unit",
        "modern_industrialization:raw_lead",
        "modern_industrialization:salt_crushed_dust",
        "modern_industrialization:bauxite_crushed_dust",
        "modern_industrialization:emerald_crushed_dust",
        "modern_industrialization:redstone_crushed_dust",
        "modern_industrialization:monazite_crushed_dust",
        "modern_industrialization:processing_unit_board",
        "modern_industrialization:stainless_steel_hot_ingot",
        "modern_industrialization:tungsten_cable",
        "modern_industrialization:electric_quarry",
        "modern_industrialization:steam_quarry",
        "modern_industrialization:fusion_chamber",
        "modern_industrialization:sulfur_dust",
        'modern_industrialization:palladium_ingot',
        'modern_industrialization:quantum_sword',
        'modern_industrialization:plasma_handling_iridium_machine_casing',
        'modern_industrialization:coal_crushed_dust',
        'modern_industrialization:diamond_crushed_dust',
        'modern_industrialization:emerald_crushed_dust',
        'modern_industrialization:lapis_crushed_dust',
        'modern_industrialization:lignite_coal_crushed_dust',
        'modern_industrialization:bauxite_crushed_dust',
        'modern_industrialization:monazite_crushed_dust',
        'modern_industrialization:quartz_crushed_dust',
        'modern_industrialization:redstone_crushed_dust',
        'modern_industrialization:raw_tin',
        'modern_industrialization:raw_nickel',
        'modern_industrialization:raw_antimony',
        'modern_industrialization:raw_silver',
        'modern_industrialization:diesel_mining_drill',
        'modern_industrialization:monocrystalline_silicon',
        'modern_industrialization:superconductor_hot_ingot'
    ];

    const modernRecipes = [
        "modern_industrialization:alloy/mixer/kanthal/dust",
        "modern_industrialization:materials/mixer/fire_clay_dust",
        "modern_industrialization:materials/fire_clay_dust",
        "modern_industrialization:materials/mixer/oil_to_rubber_sheet",
        "modern_industrialization:oil/mixer/lubricant_from_plant_oil",
        "modern_industrialization:materials/mixer/lubricant_oil",
        "modern_industrialization:materials/mixer/rubber_sheet_from_synthetic",
        "modern_industrialization:materials/electrolyzer/bauxite",
        "modern_industrialization:materials/tungsten/craft/coil",
        "modern_industrialization:materials/tungsten/assembler/coil",
        "modern_industrialization:materials/tungsten/unpacker/coil",
        "modern_industrialization:materials/blast_furnace/titanium_from_raw",
        "modern_industrialization:materials/titanium/blast_furnace/dust",
        "modern_industrialization:materials/mixer/lubricant",
        "modern_industrialization:materials/ruthenium/smelting/dust_to_ingot_blasting",
        "modern_industrialization:materials/ruthenium/smelting/dust_to_ingot_smelting",
        "modern_industrialization:materials/palladium/smelting/dust_to_ingot_blasting",
        "modern_industrialization:materials/palladium/smelting/dust_to_ingot_smelting",
        "modern_industrialization:electric_age/component/implosion_compressor/singularity",
        "modern_industrialization:vanilla_recipes/implosion_compressor/nether_star",
        "modern_industrialization:vanilla_recipes/implosion_compressor/enchanted_golden_apple",
        "modern_industrialization:materials/sunnarium/smelting/dust_to_ingot_smelting",
        "modern_industrialization:materials/sunnarium/smelting/dust_to_ingot_blasting",
        "modern_industrialization:materials/netherite/macerator/ingot"
    ];

    const modernPairs = [
        { input: '#c:dusts/bauxite', output: 'modern_industrialization:titanium_tiny_dust' },
        { input: 'modern_industrialization:electrum_dust', output: 'modern_industrialization:electrum_ingot' },
        { input: 'modern_industrialization:silver_block', output: 'modern_industrialization:electrum_block' },
        { input: '#c:dusts/salt', output: 'modern_industrialization:sodium_dust' },
        { input: 'modern_industrialization:osmiridium_dust', output: 'modern_industrialization:osmiridium_ingot' },
        { input: 'modern_industrialization:titanium_64_dust', output: 'modern_industrialization:titanium_64_ingot' },
        { input: 'modern_industrialization:rhodium_dust', output: 'modern_industrialization:rhodium_ingot' },
        { input: 'modern_industrialization:rhodium_plated_palladium_dust', output: 'modern_industrialization:rhodium_plated_palladium_ingot' },
        { input: 'modern_industrialization:niobium_titanium_alloy_dust', output: 'modern_industrialization:niobium_titanium_alloy_ingot' },
        { input: 'modern_industrialization:incoloy_dust', output: 'modern_industrialization:incoloy_ingot' },
        { input: 'modern_industrialization:chrome_vanadium_steel_dust', output: 'modern_industrialization:chrome_vanadium_steel_ingot' },
        { input: 'modern_industrialization:enderium_dust', output: 'modern_industrialization:enderium_ingot' },
        { input: 'modern_industrialization:tantalum_rhenium_dust', output: 'modern_industrialization:tantalum_rhenium_ingot' }
    ];

    event.remove({ type: 'modern_industrialization:quarry' });

    modernItems.forEach(item => {
        event.remove({ output: item });
    });

    modernRecipes.forEach(id => {
        event.remove({ id: id });
    });

    modernPairs.forEach(pair => {
        event.remove([{ input: pair.input, output: pair.output }]);
    });
});
