/**
 * Public limitations for the heat-balance model.
 *
 * These mirror the backend's KNOWN_LIMITATIONS list in
 * mini-services/physics-service/app.py. They are rendered on the Proof page so
 * judges and visitors can see the caveats even when the physics service is
 * unavailable.
 */
export const MODEL_LIMITATIONS: string[] = [
  "No validation against measurements — model temperatures are outputs, not flight data.",
  "The enclosure is a lumped three-node heat-balance model, not a CFD simulation. Internal airflow, hot spots and temperature gradients are not resolved.",
  "Convection is the single biggest lever at altitude: at 5 m/s and 20 km the flat-plate correlation gives h ≈ 4.6 W/m²K, which moves more heat than radiation. A free-floating platform sees less wind; a powered HALE glider sees more. The h value is shown with every result.",
  "The DLR +190 °C unmitigated anchor is radiation-dominated at DLR's geometry; this model adds convection, so its bare-aluminum cases will not reproduce it while convection is on. That difference is the point of the wind slider.",
  "The benchmark does not reproduce the paper exactly (peak cooling vs 175 W/m²; ΔT definition mismatch: the paper reports against an empty-box reference, not a bare-aluminum contrast).",
  "The broadband Dai-Fang sky model is used in the benchmark; the layered band model is used elsewhere.",
  "Electronics heat load is a scenario value (5–50 W), not measured avionics power.",
];
