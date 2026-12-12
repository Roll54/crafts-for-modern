ServerEvents.recipes(event => {
    if (!Platform.isLoaded('yet_another_industrialization')) return;

    // ==========================================
    // 1. РОСЛИНКИ З NO MAN'S LAND
    // ==========================================
    if (Platform.isLoaded('nomansland')) {
        const nomanslandTrees = [
            { sapling: 'nomansland:autumnal_oak_sapling', leaves: 'nomansland:autumnal_oak_leaves', log: 'minecraft:oak_log', fruit: null, fruit_count: 0 },
            { sapling: 'nomansland:pine_sapling', leaves: 'nomansland:pine_leaves', log: 'minecraft:spruce_log', fruit: null, fruit_count: 0 },
            { sapling: 'nomansland:yellow_birch_sapling', leaves: 'nomansland:yellow_birch_leaves', log: 'minecraft:birch_log', fruit: null, fruit_count: 0 },
            { sapling: 'nomansland:maple_sapling', leaves: 'nomansland:maple_leaves', log: 'minecraft:oak_log', fruit: null, fruit_count: 0 },
            { sapling: 'nomansland:red_maple_sapling', leaves: 'nomansland:red_maple_leaves', log: 'minecraft:oak_log', fruit: null, fruit_count: 0 },
            { sapling: 'nomansland:walnut_sapling', leaves: 'nomansland:walnut_leaves', log: 'minecraft:oak_log', fruit: 'minecraft:apple', fruit_count: 8 },
            { sapling: 'nomansland:willow_sapling', leaves: 'nomansland:willow_leaves', log: 'minecraft:oak_log', fruit: null, fruit_count: 0 },
            { sapling: 'nomansland:pale_cherry_sapling', leaves: 'nomansland:pale_cherry_leaves', log: 'minecraft:cherry_log', fruit: null, fruit_count: 0 }
        ];

        nomanslandTrees.forEach(tree => {
            const waterOutputs = [];
            const distilledOutputs = [];

            if (tree.fruit && tree.fruit_count > 0) {
                waterOutputs.push({ amount: tree.fruit_count, item: tree.fruit });
                distilledOutputs.push({ amount: tree.fruit_count * 2, item: tree.fruit });
            } else {
                waterOutputs.push({ amount: 16, item: tree.log });
                distilledOutputs.push({ amount: 32, item: tree.log });
            }

            waterOutputs.push({ amount: 32, item: tree.leaves });
            waterOutputs.push({ amount: 1, item: tree.sapling, probability: 0.5 });

            distilledOutputs.push({ amount: 64, item: tree.leaves });
            distilledOutputs.push({ amount: 1, item: tree.sapling, probability: 1.0 });

            event.custom({
                type: "yet_another_industrialization:arboreous_greenhouse",
                duration: 1200,
                eu: 15,
                fluid_inputs: [{ amount: 1000, fluid: "minecraft:water" }],
                item_inputs: [{ amount: 1, item: tree.sapling, probability: 0.0 }],
                item_outputs: waterOutputs,
                process_conditions: [
                    {
                        type: "yet_another_industrialization:arboreous_greenhouse_tier",
                        model: tree.sapling,
                        tier_id: "yet_another_industrialization:grass_block"
                    }
                ]
            });

            event.custom({
                type: "yet_another_industrialization:arboreous_greenhouse",
                duration: 1200,
                eu: 15,
                fluid_inputs: [{ amount: 250, fluid: "extended_industrialization:distilled_water" }],
                item_inputs: [{ amount: 1, item: tree.sapling, probability: 0.0 }],
                item_outputs: distilledOutputs,
                process_conditions: [
                    {
                        type: "yet_another_industrialization:arboreous_greenhouse_tier",
                        model: tree.sapling,
                        tier_id: "yet_another_industrialization:grass_block"
                    }
                ]
            });
        });
    }

    // ==========================================
    // 2. РОСЛИНКИ З FRUITS DELIGHT
    // ==========================================
    if (Platform.isLoaded('fruitsdelight')) {
        const fruitTrees = [
            'bayberry',
            'kiwi',
            'fig',
            'durian',
            'pear',
            'hawberry',
            'lychee',
            'mango',
            'persimmon',
            'peach',
            'orange',
            'mangosteen'
        ];

        // Цикл для стандартних фруктових дерев
        fruitTrees.forEach(tree => {
            // Звичайна вода
            event.custom({
                type: "yet_another_industrialization:arboreous_greenhouse",
                duration: 1200,
                eu: 15,
                fluid_inputs: [{ amount: 1000, fluid: "minecraft:water" }],
                item_inputs: [{ amount: 1, item: `fruitsdelight:${tree}_sapling`, probability: 0.0 }],
                item_outputs: [
                    { amount: 8, item: `fruitsdelight:${tree}` },
                    { amount: 16, item: "minecraft:oak_log" },
                    { amount: 32, item: `fruitsdelight:${tree}_leaves` },
                    { amount: 1, item: `fruitsdelight:${tree}_sapling`, probability: 0.5 }
                ],
                process_conditions: [
                    {
                        type: "yet_another_industrialization:arboreous_greenhouse_tier",
                        model: `fruitsdelight:${tree}_tree`,
                        tier_id: "yet_another_industrialization:grass_block"
                    }
                ]
            });

            // Дистильована вода
            event.custom({
                type: "yet_another_industrialization:arboreous_greenhouse",
                duration: 1200,
                eu: 15,
                fluid_inputs: [{ amount: 250, fluid: "extended_industrialization:distilled_water" }],
                item_inputs: [{ amount: 1, item: `fruitsdelight:${tree}_sapling`, probability: 0.0 }],
                item_outputs: [
                    { amount: 16, item: `fruitsdelight:${tree}` },
                    { amount: 32, item: "minecraft:oak_log" },
                    { amount: 64, item: `fruitsdelight:${tree}_leaves` },
                    { amount: 1, item: `fruitsdelight:${tree}_sapling`, probability: 1.0 }
                ],
                process_conditions: [
                    {
                        type: "yet_another_industrialization:arboreous_greenhouse_tier",
                        model: `fruitsdelight:${tree}_tree`,
                        tier_id: "yet_another_industrialization:grass_block"
                    }
                ]
            });
        });

        // --- Окремі рослини: Яблуня, Лимон, Чорниця ---
        const specialFruitPlants = [
            {
                input: "fruitsdelight:apple_sapling",
                fruit: "minecraft:apple",
                fruitAmount: 8,
                logAmount: 16,
                byproduct: "fruitsdelight:apple_leaves",
                byproductAmount: 32,
                seed: "fruitsdelight:apple_sapling",
                model: "fruitsdelight:apple_tree"
            },
            {
                input: "fruitsdelight:lemon_tree",
                fruit: "fruitsdelight:lemon",
                fruitAmount: 6,
                logAmount: 4,
                byproduct: "fruitsdelight:lemon_tree",
                byproductAmount: 8,
                seed: "fruitsdelight:lemon_seeds",
                model: "fruitsdelight:lemon_tree"
            },
            {
                input: "fruitsdelight:blueberry_bush",
                fruit: "fruitsdelight:blueberry",
                fruitAmount: 6,
                logAmount: 4,
                byproduct: "fruitsdelight:blueberry_bush",
                byproductAmount: 8,
                seed: "fruitsdelight:blueberry_bush",
                model: "fruitsdelight:blueberry_bush"
            }
        ];

        specialFruitPlants.forEach(plant => {
            // Звичайна вода
            event.custom({
                type: "yet_another_industrialization:arboreous_greenhouse",
                duration: 1200,
                eu: 15,
                fluid_inputs: [{ amount: 1000, fluid: "minecraft:water" }],
                item_inputs: [{ amount: 1, item: plant.input, probability: 0.0 }],
                item_outputs: [
                    { amount: plant.fruitAmount, item: plant.fruit },
                    { amount: plant.logAmount, item: "minecraft:oak_log" },
                    { amount: plant.byproductAmount, item: plant.byproduct },
                    { amount: 1, item: plant.seed, probability: 0.5 }
                ],
                process_conditions: [
                    {
                        type: "yet_another_industrialization:arboreous_greenhouse_tier",
                        model: plant.model,
                        tier_id: "yet_another_industrialization:grass_block"
                    }
                ]
            });

            // Дистильована вода
            event.custom({
                type: "yet_another_industrialization:arboreous_greenhouse",
                duration: 1200,
                eu: 15,
                fluid_inputs: [{ amount: 250, fluid: "extended_industrialization:distilled_water" }],
                item_inputs: [{ amount: 1, item: plant.input, probability: 0.0 }],
                item_outputs: [
                    { amount: plant.fruitAmount * 2, item: plant.fruit },
                    { amount: plant.logAmount * 2, item: "minecraft:oak_log" },
                    { amount: plant.byproductAmount * 2, item: plant.byproduct },
                    { amount: 1, item: plant.seed, probability: 1.0 }
                ],
                process_conditions: [
                    {
                        type: "yet_another_industrialization:arboreous_greenhouse_tier",
                        model: plant.model,
                        tier_id: "yet_another_industrialization:grass_block"
                    }
                ]
            });
        });
    }
});
