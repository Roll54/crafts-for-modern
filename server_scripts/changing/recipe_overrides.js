// These recipes fail during decoding, before ServerEvents.recipes can change them.
ServerEvents.generateData('after_mods', event => {
    // The pack already removes all Engineering Table recipes in delete/createcybernetics.js.
    event.json('createcybernetics:recipe/machine_casing', {
        'neoforge:conditions': [{ type: 'neoforge:false' }]
    })

    // Keep the original wool pattern without the unused F (basic fabric) key.
    event.json('styleoversubstance:recipe/santa_hat', {
        'neoforge:conditions': [{ type: 'neoforge:item_exists', item: 'styleoversubstance:santa_hat' }],
        type: 'styleoversubstance:garment_table',
        accept_mirrored: true,
        key: {
            R: { item: 'minecraft:red_wool' },
            W: { item: 'minecraft:white_wool' }
        },
        pattern: ['  W  ', '  R  ', ' RRR ', ' WWW ', '     '],
        result: { id: 'styleoversubstance:santa_hat', count: 1 }
    })
})
