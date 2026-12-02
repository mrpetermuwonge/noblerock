/**
 * Noble Rock price list - THE ONLY FILE YOU NEED TO EDIT TO CHANGE PRICES.
 *
 * !!! All numbers below are PLACEHOLDERS so the estimator can be tested.
 * !!! Replace them with Noble Rock's real rates before promoting the site.
 *
 * Item modes:
 *   area    -> width x height in metres, rate per square metre (m2), "min" = minimum price per unit
 *   length  -> length in metres, rate per metre
 *   each    -> quantity, rate per unit (unitLabel names the unit)
 *   options -> pick a size/type from "options", each with its own price
 *   quote   -> no price shown; the request goes to WhatsApp for a custom quote
 *
 * materials:true lets the visitor choose mild/stainless steel; finish:true lets them choose a paint finish.
 * extras are optional add-ons (flat price per unit).
 */
window.NR_PRICING = {
  currency: "UGX",
  updated: "2026-12-02",          // update this date whenever you change prices
  placeholder: true,              // set to false once real prices are in (hides the warning banner)
  rangePct: 0.10,                 // estimate shown as price -10% .. +10%
  installPct: 0.12,               // installation = 12% of the item price
  deliveryFlat: 50000,            // delivery within Kampala, once per quote line
  roundTo: 10000,                 // round estimates to the nearest 10,000
  materials: {
    mild:      { label: "Mild steel",      mult: 1.0 },
    stainless: { label: "Stainless steel", mult: 1.8 }
  },
  finishes: {
    standard: { label: "Standard paint",    mult: 1.0 },
    wood:     { label: "Wood-finish paint", mult: 1.2 },
    powder:   { label: "Powder coat",       mult: 1.15 }
  },
  items: [
    { id: "gates", key: "sliding-gate", name: "Sliding gate", mode: "area", rate: 380000, min: 1500000, materials: true, finish: true,
      defaults: { w: 4, h: 1.8 }, extras: [{ id: "motor", label: "Automatic motor & remote", price: 1800000 }] },
    { id: "gates", key: "swing-gate", name: "Swing / opening gate", mode: "area", rate: 320000, min: 1200000, materials: true, finish: true,
      defaults: { w: 3, h: 1.8 } },
    { id: "windows", key: "window", name: "Window (with burglar bars)", mode: "area", rate: 260000, min: 150000, materials: true, finish: true,
      defaults: { w: 1.2, h: 1.2 } },
    { id: "doors", key: "door", name: "Door (security / sliding)", mode: "area", rate: 340000, min: 400000, materials: true, finish: true,
      defaults: { w: 1, h: 2.1 } },
    { id: "balconies-stairs", key: "railing", name: "Balcony / stair railing", mode: "length", rate: 180000, min: 300000, materials: true, finish: true,
      defaults: { l: 5 } },
    { id: "balconies-stairs", key: "staircase", name: "Staircase (per step)", mode: "each", rate: 220000, unitLabel: "steps", materials: true, finish: true,
      defaults: { q: 12 } },
    { id: "tanks", key: "tank-stand", name: "Stand tank / tower", mode: "options", materials: false, finish: false,
      options: [
        { label: "1,000 litres", price: 1200000 },
        { label: "2,000 litres", price: 2100000 },
        { label: "5,000 litres", price: 4800000 },
        { label: "10,000 litres", price: 8500000 }
      ] },
    { id: "structures", key: "structure", name: "Steel structure / roof frame", mode: "area", rate: 95000, min: 2000000, materials: false, finish: true,
      defaults: { w: 6, h: 8 }, areaLabels: ["Length (m)", "Width (m)"] },
    { id: "beds", key: "bed", name: "Bed", mode: "options", materials: false, finish: false,
      options: [
        { label: "Single (3.5 x 6)", price: 350000 },
        { label: "Three-quarter (4.5 x 6)", price: 450000 },
        { label: "Double (5 x 6)", price: 520000 },
        { label: "Double-decker bunk", price: 650000 }
      ] },
    { id: "custom", key: "custom", name: "Something else / custom design", mode: "quote" }
  ]
};
