// One dust or 1000 mB per atom. Su is a divalent pack material.
// ore_datagen.js already handles raw ores through #c:ores and produces these dusts.
ServerEvents.recipes(event => {
    const mi = event.recipes.modern_industrialization;

    // HgSb4S8 -> HgS + 2 Sb2S3 + S. Existing cinnabar centrifuging recovers Hg.
    mi.centrifuge(128, 400)
        .itemIn("13x roll_mod:livingstonite_dust")
        .itemOut("2x roll_mod:cinnabar_dust")
        .itemOut("10x roll_mod:stibnite_dust")
        .itemOut("1x roll_mod:sulfur_dust");

    // Sb2S3 + 9 O -> Sb2O3 + 3 SO2
    mi.chemical_reactor(128, 400)
        .itemIn("5x roll_mod:stibnite_dust")
        .fluidIn("9000x modern_industrialization:oxygen")
        .itemOut("5x roll_mod:antimony_trioxide_dust")
        .fluidOut("9000x modern_industrialization:sulfur_dioxide");

    // Sb2O3 + 6 H -> 2 Sb + 3 H2O
    mi.blast_furnace(128, 400)
        .itemIn("5x roll_mod:antimony_trioxide_dust")
        .fluidIn("6000x modern_industrialization:hydrogen")
        .itemOut("2x modern_industrialization:antimony_dust")
        .fluidOut("9000x minecraft:water");

    // Su6(SO4)(PO4)2SiO4 -> SuSO4 + Su3(PO4)2 + Su2SiO4
    mi.centrifuge(256, 600)
        .itemIn("26x roll_mod:sunnarium_sulfophosphoorthosilicate_dust")
        .itemOut("6x roll_mod:sunnarium_sulfate_dust")
        .itemOut("13x roll_mod:sunnarium_phosphate_dust")
        .itemOut("7x roll_mod:sunnarium_orthosilicate_dust");

    // Su3(PO4)2 + 3 H2SO4 -> 3 SuSO4 + 2 H3PO4
    mi.chemical_reactor(256, 600)
        .itemIn("13x roll_mod:sunnarium_phosphate_dust")
        .fluidIn("21000x modern_industrialization:sulfuric_acid")
        .itemOut("18x roll_mod:sunnarium_sulfate_dust")
        .fluidOut("16000x extended_industrialization:phosphoric_acid");

    // Su2SiO4 + 2 H2SO4 -> 2 SuSO4 + SiO2 + 2 H2O
    mi.chemical_reactor(256, 400)
        .itemIn("7x roll_mod:sunnarium_orthosilicate_dust")
        .fluidIn("14000x modern_industrialization:sulfuric_acid")
        .itemOut("12x roll_mod:sunnarium_sulfate_dust")
        .itemOut("3x roll_mod:quartz_dust")
        .fluidOut("6000x minecraft:water");

    // SuF2 + H2SO4 -> SuSO4 + 2 HF
    mi.chemical_reactor(256, 200)
        .itemIn("3x roll_mod:fluosunnarite_dust")
        .fluidIn("7000x modern_industrialization:sulfuric_acid")
        .itemOut("6x roll_mod:sunnarium_sulfate_dust")
        .fluidOut("4000x modern_industrialization:hydrofluoric_acid");

    // SuSO4 + Na2CO3 -> SuCO3 + Na2SO4
    mi.chemical_reactor(256, 200)
        .itemIn("6x roll_mod:sunnarium_sulfate_dust")
        .itemIn("6x roll_mod:sodium_carbonate")
        .itemOut("5x roll_mod:sunnarium_carbonate_dust")
        .itemOut("7x roll_mod:sodium_sulfate");

    // SuCO3 -> SuO + CO2
    mi.blast_furnace(512, 400)
        .itemIn("5x roll_mod:sunnarium_carbonate_dust")
        .itemOut("2x roll_mod:sunnarium_oxide_dust")
        .fluidOut("3000x modern_industrialization:carbon_dioxide");

    // SuO -> Su + O
    mi.electrolyzer(512, 600)
        .itemIn("2x roll_mod:sunnarium_oxide_dust")
        .itemOut("1x modern_industrialization:sunnarium_dust")
        .fluidOut("1000x modern_industrialization:oxygen");
});
