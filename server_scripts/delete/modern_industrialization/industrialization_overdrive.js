ServerEvents.recipes(event => {
    const addonItems = [
        "industrialization_overdrive:vajra",
        "industrialization_overdrive:multi_processing_array",
        "industrialization_overdrive:pyrolyse_oven",
    ];

    addonItems.forEach(item => {
        event.remove({ output: item });
    });

    // Предметні й рідинні ME-люки робимо в асемблері. Залишаємо об'єднання у змішані люки.
    event.remove({ id: /^industrialization_overdrive:shaped\/craft\/me_(item|fluid)_(input|output)_hatch$/ });

    event.remove({ type: "industrialization_overdrive:pyrolyse_oven" });
    
});
