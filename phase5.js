// Phase 5: self-review evidence prompts and extended worked solutions.
const phase5ReviewChecks = [
  ['Name the system or object you are describing.', 'Explain what changes and what causes the change in physical terms.'],
  ['Define each symbol in words and attach its units.', 'Distinguish measured quantities from directions, assumptions or chosen sign conventions.'],
  ['State how the quantities are related and why.', 'Name an assumption or boundary condition that makes the relationship valid.'],
  ['List the knowns and the unknown before calculating.', 'Show the model, substitution, units and a check of what the result means.'],
  ['State which assumption you changed.', 'Predict the direction of the effect first, then explain whether the model still applies.'],
  ['Name the engineering objective and the trade-off.', 'Justify the model choice and identify a condition where it could fail.']
];

function phase5MasteryGuide(stage) {
  const checks = phase5ReviewChecks[stage];
  if (!checks) return '';
  return '<aside class="phase5-review-guide" aria-label="Self-review evidence guide">' +
    '<div class="phase5-guide-title">Make your explanation checkable</div>' +
    '<ul>' + checks.map(item => '<li>' + esc(item) + '</li>').join('') + '</ul>' +
    '<p>Use these prompts to review your own notes. They do not score your answer or change the stage requirements.</p>' +
    '</aside>';
}

const phase5WorkedSolutions = {
  T1: { title: 'Choose the system before the equation', setup: 'A covered kettle is heated on a stove. Decide what crosses the boundary before choosing a model.', steps: [
    ['Choose the system', 'Take the water inside the kettle as the system. The kettle wall is part of the boundary.'],
    ['Identify transfers', 'Heat crosses into the water. If the lid stays closed, water mass does not cross the boundary.'],
    ['Choose the model', 'Treat the water as a closed system for this interval. Its energy changes even though its mass stays fixed.'],
    ['Check the choice', 'If steam escapes, mass crosses the boundary and the closed-system model no longer describes the whole event.']
  ]},
  T2: { title: 'Calculate density and check its units', setup: 'A sample has a mass of 1.2 kg and occupies 0.0015 m³.', steps: [
    ['List the knowns', 'Mass m = 1.2 kg; volume V = 0.0015 m³. The required property is density ρ.'],
    ['Choose the relationship', 'For a uniform sample, density is mass divided by volume: ρ = m / V.'],
    ['Substitute and calculate', 'ρ = 1.2 kg / 0.0015 m³ = 800 kg/m³.'],
    ['Check the result', 'The units reduce to kg/m³. Doubling the volume at the same mass would halve the density.']
  ]},
  T3: { title: 'Convert gauge pressure to absolute pressure', setup: 'A gauge reads 120 kPa above a local atmospheric pressure of 100 kPa.', steps: [
    ['Clarify the reference', 'Gauge pressure is measured relative to the surrounding atmosphere; absolute pressure starts at a vacuum reference.'],
    ['Choose the relationship', 'For this gauge, p_abs = p_gauge + p_atm.'],
    ['Substitute and calculate', 'p_abs = 120 kPa + 100 kPa = 220 kPa.'],
    ['Check the result', 'Absolute pressure is greater than atmospheric pressure because the gauge reading is positive. Keep all pressures on the same unit scale.']
  ]},
  T4: { title: 'Estimate constant-pressure boundary work', setup: 'A gas expands from 0.020 m³ to 0.050 m³ against a constant pressure of 200 kPa.', steps: [
    ['Find the volume change', 'ΔV = 0.050 − 0.020 = 0.030 m³.'],
    ['Choose the relationship', 'At constant boundary pressure, work done by the gas is W = PΔV.'],
    ['Substitute and calculate', 'W = 200 kPa × 0.030 m³ = 6.0 kJ, since 1 kPa·m³ = 1 kJ.'],
    ['Check the direction', 'The volume increases, so work done by the gas is positive under this sign convention.']
  ]},
  T5: { title: 'Apply the first law to a closed system', setup: 'A closed system receives 50 kJ of heat and does 10 kJ of work on its surroundings.', steps: [
    ['State the sign convention', 'Heat into the system is positive. Work done by the system is positive.'],
    ['Write the balance', 'For a closed system, Q − W = ΔU when changes in kinetic and potential energy are negligible.'],
    ['Substitute and calculate', 'ΔU = 50 kJ − 10 kJ = 40 kJ.'],
    ['Check the meaning', 'More energy entered as heat than left as work, so the system internal energy increased by 40 kJ.']
  ]},
  T6: { title: 'Use the ideal-gas relation for isothermal compression', setup: 'An ideal gas at 100 kPa occupies 0.020 m³ and is compressed isothermally to 0.010 m³.', steps: [
    ['Identify the process', 'The gas temperature remains constant. For a fixed mass of ideal gas, pV is constant.'],
    ['Write the relationship', 'p₁V₁ = p₂V₂, so p₂ = p₁V₁ / V₂.'],
    ['Substitute and calculate', 'p₂ = 100 kPa × 0.020 m³ / 0.010 m³ = 200 kPa.'],
    ['Check the trend', 'The volume halves while temperature and mass stay fixed, so pressure doubles.']
  ]},
  T7: { title: 'Find heat-engine work and efficiency', setup: 'A heat engine receives 600 kJ and rejects 360 kJ during one cycle.', steps: [
    ['Apply the cycle balance', 'Over a complete cycle, the working fluid returns to its initial state, so net energy change is zero.'],
    ['Find net work', 'W_net = Q_in − Q_out = 600 − 360 = 240 kJ.'],
    ['Calculate efficiency', 'η = W_net / Q_in = 240 / 600 = 0.40, or 40%.'],
    ['Check the limit', 'The rejected heat is nonzero, so the work output is less than the supplied heat.']
  ]},
  T8: { title: 'Calculate entropy generation between reservoirs', setup: 'A 300 kJ heat transfer moves from a 500 K reservoir to a 300 K reservoir.', steps: [
    ['Choose the system', 'Treat both reservoirs together as an isolated pair. Heat leaving the hot reservoir enters the cold one.'],
    ['Write the entropy changes', 'ΔS_hot = −Q / T_hot and ΔS_cold = Q / T_cold.'],
    ['Add the changes', 'S_gen = 300/300 − 300/500 = 1.00 − 0.60 = 0.40 kJ/K.'],
    ['Check the second law', 'Entropy generation is positive because heat flows across a finite temperature difference.']
  ]},
  T9: { title: 'Find specific volume inside the saturation dome', setup: 'A saturated liquid-vapour mixture has quality x = 0.20, v_f = 0.001 m³/kg and v_g = 0.100 m³/kg.', steps: [
    ['Interpret quality', 'Quality is the vapour mass fraction: 20% vapour and 80% liquid by mass.'],
    ['Choose the mixture relation', 'v = (1 − x)v_f + xv_g.'],
    ['Substitute and calculate', 'v = 0.80(0.001) + 0.20(0.100) = 0.0208 m³/kg.'],
    ['Check the range', 'The result lies between v_f and v_g, as a two-phase mixture value should.']
  ]},
  T10: { title: 'Calculate humidity ratio from a sample', setup: 'Moist air contains 0.012 kg of water vapour with 1.00 kg of dry air.', steps: [
    ['Separate the masses', 'Humidity ratio compares water-vapour mass with dry-air mass.'],
    ['Write the definition', 'ω = m_v / m_da.'],
    ['Substitute and calculate', 'ω = 0.012 kg / 1.00 kg = 0.012 kg water/kg dry air.'],
    ['Check the basis', 'Keep the dry-air basis in the units; humidity ratio is not water mass divided by total moist-air mass.']
  ]},
  T11: { title: 'Use the cycle balance to find net work', setup: 'A cyclic device receives 500 kJ of heat and rejects 400 kJ over one complete cycle.', steps: [
    ['Use the cycle condition', 'The system returns to its starting state, so its net change in stored energy over a cycle is zero.'],
    ['Write the energy balance', 'Q_net = W_net for the complete cycle.'],
    ['Calculate the net transfer', 'Q_net = 500 − 400 = 100 kJ, therefore W_net = 100 kJ.'],
    ['Connect to the diagram', 'The net work equals the signed area enclosed by the cycle on a P–V diagram.']
  ]},
  M1: { title: 'Resolve the weight of a body', setup: 'A small part has a mass of 8 kg. Use g = 9.81 m/s² near Earth’s surface.', steps: [
    ['Identify the force', 'Weight is the gravitational force acting downward on the mass.'],
    ['Choose the relationship', 'W = mg.'],
    ['Substitute and calculate', 'W = 8 kg × 9.81 m/s² = 78.5 N downward.'],
    ['Check the units', 'kg·m/s² is a newton. Do not confuse mass in kilograms with weight in newtons.']
  ]},
  M2: { title: 'Resolve a force into components', setup: 'A 100 N force acts 30° above the positive horizontal axis.', steps: [
    ['Sketch the axes', 'Measure the angle from the positive horizontal axis and keep the horizontal and vertical directions distinct.'],
    ['Choose the component relations', 'F_x = F cos θ and F_y = F sin θ for this angle reference.'],
    ['Substitute and calculate', 'F_x = 100 cos 30° = 86.6 N; F_y = 100 sin 30° = 50.0 N.'],
    ['Check the magnitude', '√(86.6² + 50.0²) ≈ 100 N, matching the original force.']
  ]},
  M3: { title: 'Calculate a moment about a point', setup: 'A perpendicular 75 N force acts 0.40 m from a pivot.', steps: [
    ['Identify the moment arm', 'The perpendicular distance from the pivot to the force line is 0.40 m.'],
    ['Choose the relationship', 'For a perpendicular force, M = Fd.'],
    ['Substitute and calculate', 'M = 75 N × 0.40 m = 30 N·m.'],
    ['Check the interpretation', 'The moment is a turning effect. Its clockwise or anticlockwise sign depends on the chosen convention.']
  ]},
  M4: { title: 'Find reactions for an offset point load', setup: 'A simply supported 6 m beam carries a 12 kN downward point load 2 m from support A.', steps: [
    ['Draw the free-body diagram', 'Replace the supports with vertical reactions R_A and R_B.'],
    ['Take moments about A', 'R_B × 6 − 12 × 2 = 0, giving R_B = 4 kN.'],
    ['Balance vertical forces', 'R_A + R_B − 12 = 0, so R_A = 8 kN.'],
    ['Check equilibrium', 'The reactions sum to 12 kN, and the moment balance about A is satisfied.']
  ]},
  M5: { title: 'Check whether static friction can hold', setup: 'A 100 N block on a horizontal surface has μ_s = 0.30 and is pushed horizontally with 25 N.', steps: [
    ['Find the normal force', 'With no vertical acceleration, N = 100 N.'],
    ['Find the maximum static friction', 'F_s,max = μ_sN = 0.30 × 100 = 30 N.'],
    ['Compare the demand with the limit', 'The applied 25 N is below 30 N, so static friction can match it.'],
    ['State the actual friction', 'The block remains at rest and friction is 25 N opposite the push, not automatically the maximum 30 N.']
  ]},
  M6: { title: 'Find a centre of mass from two point masses', setup: 'A 2 kg mass is at x = 0.50 m and a 3 kg mass is at x = 2.00 m.', steps: [
    ['List each mass and position', 'Use the same coordinate axis for both positions.'],
    ['Choose the weighted-average relation', 'x̄ = Σ(mx) / Σm.'],
    ['Substitute and calculate', 'x̄ = (2×0.50 + 3×2.00) / (2+3) = 7/5 = 1.40 m.'],
    ['Check the location', 'The centre lies between 0.50 m and 2.00 m and is closer to the heavier mass.']
  ]},
  M7: { title: 'Calculate a rectangle’s second moment of area', setup: 'A rectangle is 40 mm wide and 100 mm deep. Find I about its horizontal centroidal axis.', steps: [
    ['Choose the correct axis', 'For a rectangle about the horizontal centroidal axis, depth is cubed.'],
    ['Write the section formula', 'I_x = bh³ / 12.'],
    ['Substitute and calculate', 'I_x = 40 × 100³ / 12 = 3.33×10⁶ mm⁴.'],
    ['Check the dimensions', 'Area second moment has units of length to the fourth power, here mm⁴.']
  ]},
  M8: { title: 'Use joint equilibrium in a symmetric truss', setup: 'A symmetric triangular truss has 3–4–5 diagonal members and a 10 kN downward load at its top joint.', steps: [
    ['Isolate the loaded joint', 'By symmetry, both diagonal members carry the same axial force F.'],
    ['Resolve vertical components', 'Each diagonal has vertical direction ratio 4/5, so 2F(4/5) = 10 kN.'],
    ['Solve for member force', 'F = 10 × 5 / 8 = 6.25 kN. The diagonals are in compression for this loading.'],
    ['Check the joint', 'Horizontal components cancel by symmetry; the two vertical components balance the 10 kN load.']
  ]},
  M9: { title: 'Find acceleration and displacement', setup: 'A body speeds up uniformly from 2 m/s to 10 m/s in 4 s.', steps: [
    ['List the motion data', 'u = 2 m/s, v = 10 m/s and t = 4 s. Assume constant acceleration.'],
    ['Calculate acceleration', 'a = (v − u) / t = (10 − 2) / 4 = 2 m/s².'],
    ['Calculate displacement', 'Average speed = (u+v)/2 = 6 m/s, so s = 6 × 4 = 24 m.'],
    ['Check the graph meaning', 'On a velocity–time graph, the slope is 2 m/s² and the area over the interval is 24 m.']
  ]},
  M10: { title: 'Apply Newton’s second law', setup: 'A 10 kg cart experiences a net horizontal force of 20 N.', steps: [
    ['Use the net force', 'The 20 N value is the vector sum of all horizontal forces, not necessarily one applied force.'],
    ['Choose the relationship', 'Newton’s second law gives F_net = ma.'],
    ['Substitute and calculate', 'a = F_net / m = 20 / 10 = 2 m/s² in the direction of the net force.'],
    ['Check the trend', 'For the same mass, a larger net force gives a proportionally larger acceleration.']
  ]},
  M11: { title: 'Relate wheel rotation to centre speed', setup: 'A wheel of radius 0.30 m rolls without slipping at 10 rad/s.', steps: [
    ['State the rolling assumption', 'No slip means the contact point is instantaneously at rest relative to the ground.'],
    ['Choose the kinematic relation', 'The centre speed is v = rω.'],
    ['Substitute and calculate', 'v = 0.30 m × 10 rad/s = 3.0 m/s.'],
    ['Check the units', 'Radians are dimensionless, leaving metres per second. If the wheel slips, v = rω no longer holds.']
  ]}
};

function phase5WorkedSolution(module, lessonIndex) {
  const solution = phase5WorkedSolutions[module.id];
  if (!solution || lessonIndex !== 0) return '';
  return '<section class="phase5-worked" aria-labelledby="phase5-worked-title">' +
    '<div class="kicker dark">PHASE 5 · EXTENDED WORKED SOLUTION</div>' +
    '<h2 id="phase5-worked-title">' + esc(solution.title) + '</h2>' +
    '<p class="phase5-setup">' + esc(solution.setup) + '</p>' +
    '<p class="phase5-diagram-note">Use the topic schematic above to trace the system, process or force directions as you follow the steps.</p>' +
    '<ol class="phase5-steps">' + solution.steps.map(step => '<li><strong>' + esc(step[0]) + '</strong><p>' + esc(step[1]) + '</p></li>').join('') + '</ol>' +
    '</section>';
}
