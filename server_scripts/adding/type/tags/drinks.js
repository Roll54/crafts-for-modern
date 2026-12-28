// The daily task "Barista" (cook_drinks) counts pot dishes in farmersdelight:drinks.
// The coffees, teas and cocktails of the other cooking mods are not in that tag by themselves.
ServerEvents.tags('item', event => {

    event.add('farmersdelight:drinks', [
        // Rustic Delight
        'rusticdelight:coffee',
        'rusticdelight:dark_coffee',
        'rusticdelight:milk_coffee',
        'rusticdelight:chocolate_coffee',
        'rusticdelight:honey_coffee',
        'rusticdelight:syrup_coffee',
        'rusticdelight:pumpkin_coffee',
        'rusticdelight:cherry_blossom_coffee',
        // Fruits Delight
        'fruitsdelight:hawberry_tea',
        'fruitsdelight:lychee_cherry_tea',
        'fruitsdelight:mango_tea',
        'fruitsdelight:mangosteen_tea',
        'fruitsdelight:peach_tea',
        'fruitsdelight:mango_milkshake',
        'fruitsdelight:bellini_cocktail',
        // End's Delight
        'ends_delight:bubble_tea',
        'ends_delight:chorus_flower_tea',
        'ends_delight:chorus_fruit_milk_tea'
    ]);
});
