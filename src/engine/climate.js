// The climate (docs/MODEL.md): temperature through the year,
// the winds' template, moisture and rain, and the soft climate zones.
//
// Temperature. A seasonal energy-balance model (standard: Budyko, Sellers,
// North): C ∂T/∂t = S(1 − α) − (A + B T) + 5.35 ln(CO₂/CO₂₀) + ∇·(D ∇T), with
// the heat capacity of the ocean's mixed layer at sea and of the air over
// land, and over a lake's share of a cell its water's mixed layer while it
// isn't frozen (`heatCapacity`). The year is solved as harmonics, T = T̄ + Σₖ Re(T̂ₖ e^{ikωt}), each
// one elliptic: (B + ikωC) T̂ₖ − ∇·D∇T̂ₖ = F̂ₖ, so the oceans' seasonal lag and
// the continents' wide seasons come straight out of it. Albedo (snow, sea
// ice, deserts) depends on the temperature through the year, so the absorbed
// sunlight is re-evaluated at 24 points of the year from the last solution
// and its harmonics re-solved: a fixed point, warm-started and iterated with
// Anderson's mixing (`energyBalance`), which also keeps the ice-albedo
// feedback's hysteresis. The diffusion carries moist static energy, h = T + s MSE r W_s(T_s) + a share of
// the geopotential in kelvin (standard in zonal models: Frierson and others' moist EBMs, from memory;
// synthesis in 2D), r the moisture's column humidity at six points of the year (a cycle behind, relaxed),
// W_s the saturated column at the surface's temperature and s the eddies' share of the latent part (less
// in the deep tropics, where the overturning carries the heat): dry air draws heat in (the deserts'
// summers) and moist air spreads it. Its latent part is split per edge into the operator's factor
// D(1 + μ), μ = s ∂q/∂T, and a lagged rest that cancels it at the fixed point (`latentSource`). The diffusivity falls toward the poles (synthesis). T is the sea-level temperature; the
// surface is colder by the lapse rate, and high ground's outgoing longwave reads part of that drop,
// A + B (T − OLR_Z Γ z) (synthesis: a high surface radiates from its own cold top through a thinner
// column; read at sea level, Tibet's OLR ran ~30 W/m² above CERES's and its year ~5 K cold). Solved
// on the level below the surface's (220 km cells): heat spreads over thousands of km.
//
// Circulation (synthesis). A template, not a solve: the ITCZ stands at each sector of longitude's
// energy flux equator, softly, where the energy balance's own transport of moist static energy has no
// meridional part (the ITCZ near the energy flux equator: standard for zonal means, Kang and others 2008,
// Bischoff and Schneider 2014, from memory), between the sectors' centres
// by longitude, the Hadley cell's edge scales
// as Held and Hou's, ∝ √ΔT / Ω, and surface pressure has the ITCZ's trough,
// the subtropical highs, the subpolar lows and the polar highs, plus a low
// over land warmer than its latitude and a high over land colder than it
// (the monsoons). The surface wind balances the pressure gradient against
// Coriolis and friction, r u + f k×u = −∇p/ρ: geostrophic with a cross-isobar
// drift at mid-latitudes, down the gradient at the equator.
//
// Moisture (synthesis). Column water W is carried by those winds and eddy
// diffusion, ∇·(uW) − ∇·(κ∇W) = E − P, steady, at six points of the year.
// The sea evaporates toward saturation (Clausius–Clapeyron, ~6.5%/K); land
// recycles part of its rain, by its soil's wetness (the ground's evaporative
// efficiency at that point of the year), and a lake's share of a cell
// evaporates as the sea does (a fifth as much when frozen). It rains where the column passes 75% of
// saturation (convergence and cooling: the ITCZ, air rising over mountains),
// where air is lifted up a slope, and lightly elsewhere except where the air
// is sinking (the subtropical highs). Lee slopes get rain shadows because the
// air that crosses a range has already rained out. Solved by Gauss–Seidel
// sweeps in four directions of the globe (fast sweeping), warm-started.
//
// Zones (synthesis, soft-everywhere). Köppen's classes (Peel and others'
// thresholds, from memory) are thresholds on the monthly temperatures and
// precipitation. Each threshold here is a logistic whose width stands for the
// spread from year to year, so each cell holds a probability over the
// fourteen classes.
//
// The ground (src/engine/soil.js). Each cycle's months (surface temperature,
// rain, the potential evaporation of Budyko's scale month by month) drive the
// soil's bucket, snowpack and ground heat to their periodic year: the closure
// the year steps live from (src/engine/ground.js). Its runoff, by month and in
// the year, goes to the landscape and the rivers; its evaporative efficiency
// to the next cycle's moisture. Lakes (src/engine/lakes.js) add open water to
// the moisture balance and the albedo.
//
// The plants' cover (src/engine/vegetation.js, through src/engine/life.js:
// `cover`, trees' and grass's shares), once known, sets land's albedo
// (VECODE's surface albedos; trees mask snow) in place of the zones', and
// land's evaporation: bare ground and grass at the ground's β, trees at √β.
//
// Clouds (src/engine/clouds.js, `clouds`): each point of the year's moisture diagnoses high cloud
// where it rains and low cloud from the column's humidity and, at sea, the inversion's strength;
// the next energy balance sees them over the clear sky's albedo (`albedo`, the surface and the clear
// air) by the adding formula, and the high cloud's cold top in the longwave over A + B T.
//
// Dust (src/engine/aeolian.js, `dust`) packs its sources at each point of the
// year after the winds and rain, and is solved after the six; its last
// cycle's darkening of snow and ice (`dustDark`) enters the albedo, and its
// forcing (`dustForcing`) the absorbed sunlight.

import { buildGrid, gradient } from '../grid/icosphere.js';
import { makeTransfer, prolong, prolongT, restrict } from '../grid/transfer.js';
import { EARTH_ORBIT, S0, insolation, solarLongitude, monthPhase } from './orbit.js';
import { Soil, SOIL, potentialEvaporation, soilYearCells, riverBase } from './soil.js';
import { landAlbedo, VEG } from './vegetation.js';
import { ICE } from './ice.js';
import { SeaHeat } from './seaheat.js';
import { DeepSea } from './deepsea.js';
import { AirHeat, AIRHEAT } from './airheat.js';
import { Clouds, CLOUDS, shortwave, longwave } from './clouds.js';
import { shared, toShared } from './shared.js';
import { parallel } from './pool.js';
import { rainSpread, YEAR } from './year.js';

// Tuned on today's Earth (2026-11-17; tools/earth/: climate-score.mjs against observed climatologies,
// tune.mjs): the constants below marked "Earth" were set by a pattern search over the land's January,
// July and annual temperature, the sea's surface and ice by latitude, the land's rain and the Köppen
// map, settled at level 6, and since the clouds the top of the atmosphere against CERES. Before it the
// climate had been tuned to Earth's numbers from memory on seeded planets; on Earth's own map it scored
// 25% of the land's Köppen classes and 56% of its groups right (53% and 74% after the first tuning, 48%
// and 71% with the clouds), with land 3.8 K cold in the year and 14 K off in January.
export const CLIMATE = {
  // OLR = A + B·T (W/m², T in °C), the clear sky's: B North's fit to Earth (from memory); A Earth's,
  // against CERES's clear sky (its 268 W/m² over a mean ~15 °C: ~238; tuned 234, 235.6 with high ground's drop, OLR_Z, and the equator's upwelling), the clouds' longwave
  // taken from it (src/engine/clouds.js). Before the clouds, 206: the all-sky's, North's 203.3 raised.
  A: 235.6, B: 2.09,
  // Heat diffusion, W m⁻² K⁻¹ on the unit sphere (the annual mean), at the equator; it falls toward
  // the poles as 1 + D_LAT sin²φ (each edge's weight carries it). Synthesis: a uniform 0.45 was
  // tuned to the opening's fourth cycle, a transient; converged it left the planet 2–3 K cold, 60°
  // 5–6 K colder than Earth's and 16–23% of the sea under ice. Uniform D enough for the sea ice
  // (0.75) made the polar cap a flat −7 °C (Earth's Arctic ~−18, from memory); falling poleward
  // (the polar air's stable layering carries less heat per kelvin of gradient) it gives 70–80°
  // at −9 to −14 °C, 60° near 0 and the sea ice at 8–11%: Earth's ~7% (from memory) with
  // Antarctica's area as sea, as this planet's ocean poles have it. Earth: 0.85 and −0.75 (from 1.0
  // and −0.6), so the tropics hold more of their heat (Earth's tropical sea was 3–5 K cold); 0.91 and −0.85 with the sea's heat transport (src/engine/seaheat.js) beside it;
  // 0.86 with the air's (src/engine/airheat.js); 1.14 with the clouds (retuned with them: at 0.86 the
  // tropical sea ran ~4 K warm and the Southern Ocean's ice 25 points too wide); 0.6 and −0.615 with moist
  // static energy (MSE below), whose latent part carries the rest (~2× the dry diffusion's in the tropics).
  D: 0.6, D_LAT: -0.615,
  // For the seasonal harmonics: transport smooths a season's land–sea contrast less. Synthesis: with
  // the capacity mixed over each coarse cell, 0.1 left 55–65° continents with summers ~3 K cooler
  // than Earth's (from memory) and D climates at 15% of land, and 0.085 stood in for that mixing;
  // with each cell's own seasons (SUBGRID), 0.085 made 60–70° N land's summers 2–4 K warm, and 0.11
  // holds them near Earth's (~11 °C in June–August, from memory). Earth: 0.29 with maritime air (an
  // exchange with the sea's air carried inland, since replaced by the wind's own transport,
  // src/engine/airheat.js); 0.49 with the sea's heat transport and the belts at Earth's latitudes; 0.44 with the clouds.
  D_SEASON: 0.22,          // 0.44 before moist static energy
  // Moist static energy (`latent`, `latentSource`): the diffusion carries h = T + MSE · r W_s(T_s), not T
  // alone, K per mm of the column's water (L / c_p over a column of ~2,400 kg/m² is ~1 K per mm, from
  // memory), r the moisture's column humidity at each point of the year (held softly at 1, coarse) and
  // W_s its saturated water at the surface's temperature: so dry air draws heat in (the Sahara and the
  // Middle East, ~4–7 K cold in summer under T's diffusion alone) and moist air spreads it (standard in
  // zonal models: Frierson and others' moist EBMs, from memory; in 2D with the moisture's own humidity,
  // synthesis). r lags a cycle, relaxed by MSE_RELAX (at 1 the wet tropics' humidity and their heat flip
  // from one cycle to the next); W_s answers the energy balance's own state within its steps. The latent
  // part's diffusion is the eddies' (`latentShare`): MSE_TROP of it within MSE_LAT[0]° of the equator, the
  // whole past MSE_LAT[1]°, where the overturning carries the heat (whole, it smoothed the warm pool into
  // the cold tongue: the western Pacific 2.7 K cold, the tropical sea's rms 1.05 → 1.5 K). And h has MSE_Z
  // of the surface's geopotential, (g/c_p − LAPSE) z over land (T is the sea-level temperature; c_p T + g z
  // whole made the high deserts' summers ~3 K colder, none left Tibet's July 7 K warm, its cold dry air
  // drawing in India's).
  MSE: 0.88, MSE_RELAX: 0.5, MSE_TROP: 0.3, MSE_LAT: [10, 25], MSE_Z: 0.7,   // Earth (MSE, MSE_TROP, MSE_Z)
  // Continental seasons (`continentalSeasons`): each cell's seasonal harmonics from its own heat
  // capacity, not its coarse cell's mixed one.
  SUBGRID: true,
  // W m⁻² K⁻¹: each cell's exchange with its coarse cell's mean (synthesis): onshore winds carry the
  // sea's air over a coast's first ~100 km (ρc_p h u/L ≈ 25 for a 1 km layer at 5 m/s across 220 km,
  // onshore about a third of the time), so a coast's land has seasons about halfway between the
  // sea's and inland's, as west coasts do (Bergen's ~13 K against inland Scandinavia's ~20–25,
  // Seattle's against Spokane's; from memory). 0: none below the coarse grid's scale; ∞: the mixed capacity.
  SUB_K: 8,
  C_OCEAN: 8.3,            // W yr m⁻² K⁻¹: a 63 m mixed layer (Earth; 7.9 before the energy flux equator)
  C_LAND: 0.44,            // Earth (the air's column with the ground's seasonal layer; 0.6 before the energy flux equator)
  C_ICE: 1.2,
  // A lake's share of a land cell (`heatCapacity`): its water's to the depth a season's mixing reaches,
  // C_WATER a metre (ρ c_p over a year's seconds, standard), at least land's, and land's under its ice
  // (the ice insulates the water below it; synthesis). LAKE_MIX: a lake's seasonal mixed layer (temperate
  // lakes' summer thermocline lies ~5–20 m down, and the autumn's overturn reaches deeper; from memory).
  C_WATER: 0.1325, LAKE_MIX: 20,
  LAPSE: 5.4,             // K/km. Earth (from 6.5, then 5.6): the surface's, which broad uplands warm (Tibet's air)
  OLR_Z: 0.65,             // the share of the lapse rate's drop over land the outgoing longwave reads (`olrDrop`). Earth (tuned: Tibet's OLR 248 → 233 W/m², CERES's 218; 0.45 before moist static energy)
  // The clear sky's albedo at the top of the atmosphere (the surface and the clear air; the clouds
  // are src/engine/clouds.js's, over it), + ALB_POLAR·sin²φ at sea and ALB_POLAR_LAND·sin²φ on land
  // (a low sun: water's reflection grows at a slant, land's less). Earth, against CERES's clear sky
  // (the sea's ~0.10 in the tropics, deserts' ~0.3, the ice sheets' ~0.65; tuned). Before the clouds,
  // the planetary albedo with them folded in: the sea 0.25 + 0.12 sin²φ, land 0.225 (from 0.27: a
  // diffusive balance imports heat only where land is colder than its neighbours, so land as bright as
  // it is left subtropical land ~10 K cold), snow and the ice sheets 0.62, sea ice 0.56.
  ALB_OCEAN: 0.09, ALB_LAND: 0.17, ALB_POLAR: 0.13, ALB_POLAR_LAND: 0.07,   // ALB_LAND 0.18 before moist static energy
  ALB_SNOW: 0.44, ALB_ICE: 0.62, ALB_SEAICE: 0.46,   // land's snow (trees mask it further: VEG), the ice sheets', sea ice's
  ALB_DESERT: 0.07, ALB_FOREST: -0.03,
  ALB_COVER: 0,            // snow-free land's offset under the plants' cover (which also masks snow): Earth (from 0.03)
  CO2: 280, CO2_REF: 280,  // ppm
  S: S0,
  // Circulation and moisture
  OMEGA: 7.292e-5,         // rad/s, the planet's spin
  FRICTION: 4.5e-5,        // 1/s
  ITCZ_PEN: 0,             // K per (latitude/14°)²: the ITCZ's pull toward the equator, against the warmest latitude in each sector (Earth; 0.6, then 0.5 before the equator's upwelling, which cools it in its own right: India's monsoon 0.66 → ~0.95 of Earth's; 0.05 before the dry air's penalty)
  ITCZ_MAX: 0.45,          // rad: the ITCZ's reach from the equator (Earth; 0.4 before the energy flux equator, 0.5 before the land's own evaporation)
  ITCZ_SMOOTH: 3,          // passes of the ITCZ's smoothing along the sectors
  // The ITCZ's latitude in each sector is its 2° bands' weighted by e^{score/ITCZ_SOFT} (K), not the best
  // band's: under moist static energy the tropics' temperature is flat, and the best of near-equal bands
  // jumped ~15° from one cycle to the next, the deep tropics' rain with it. A band's score is its moist
  // static energy as the transport sees it (Climate.phase). It replaced the warmest latitude less a
  // penalty for dry air (2026-11-28), which read the column the trough itself had wetted, so each point
  // of the year locked onto where it rained before: two months late and ~15° too far south at the
  // equinoxes (the trough against GPCP's by sector and season, 10.0° rms over land, 10.7° at sea).
  ITCZ_SOFT: 0.15,         // Earth (0.6 under the warmest latitude)
  // The seasons' weight in the ridge: the energy balance's transport gives D_SEASON/D (0.37), which kept
  // the trough near the equator all year (India's monsoon trough at +1° in June–July, GPCP's +15°); the
  // Hadley cells' seasonal transport is stronger than the diffusion that holds the seasons' temperatures.
  ITCZ_KAP: 1.2,           // Earth
  // hPa per K: the low where it's warmer than its latitude, the high where it's colder, bounded softly at
  // THERMAL_MAX (hPa). Earth's winter highs over cold continents and lows over warm seas are ~1 hPa/K
  // (from memory). Earth: 0.75, then 0.4, 0.2, and 0.12 with the air's heat transport, whose winds at
  // 0.6–1 carried a summer continent's heat into its interior (Siberia's July 25–28 °C against 16) and at
  // 1.5 ran away; with the clouds, which shade a summer continent's rain, 1.0 holds (against 0.12:
  // January's land 6.4 → 5.7 K rms, eastern North America's January 2 K colder; Siberia's July 2.5 K warm).
  // With moist static energy, 0.6: the deserts' and India's heat lows deepened as their summers warmed, and
  // at 1.15 India's monsoon flipped on and off from one cycle to the next (a wet India exported its heat).
  THERMAL: 0.9, THERMAL_MAX: 30,   // Earth (0.6 before the energy flux equator, 1.15 before moist static energy)
  // The Hadley edge, where the subtropical highs stand: Held and Hou's √ΔT/Ω, HADLEY degrees at
  // an equator-to-60° contrast of HADLEY_DT; the subpolar lows at LOWS of it. Earth: its highs at
  // ~30–35° and its lows at ~60–65° (the Southern Ocean's trough ~65° S; from memory), so its
  // westerlies blow strongest at 45–55°. (A 38 K reference put Earth's edge at 26° and its lows at
  // 54°: the westerlies peaked at 30–40° and blew easterly past 50° N and 55° S, over Europe and
  // Drake Passage.)
  HADLEY: 30, HADLEY_DT: 28, LOWS: 2.05,   // Earth
  // The subtropical highs' share that land takes away (smoothed over ~1,500 km): 0 zonal bands, 1
  // oceanic cells (Earth's highs sit over the eastern oceans, and their western flanks carry the sea's
  // air up the continents' east coasts: zonal bands left eastern China and the eastern US as deserts).
  HIGH_LAND: 0.775,        // Earth (0.825 before the energy flux equator)
  CARRY: 0.4,              // share of the down-gradient (frictional) drift the moisture-bearing layer takes (Earth; 0.5 before the energy flux equator)
  KAPPA_W: 2.25e5,         // km²/day, eddy mixing of moisture in the storm tracks (Earth; 1.65e5 everywhere before, 1.95e5 before moist static energy)
  // The eddies' mixing is the storm tracks': KW_TROP of it in the deep tropics, the whole past KW_LAT[1]°
  // (smoothly from KW_LAT[0]°), where the mean circulation carries the water (standard in kind).
  KW_TROP: 0.075, KW_LAT: [10, 30],   // Earth
  CONV_A: 12.1,            // convective rain = (W_s/60 mm) e^{a (r − r₀)} mm/day at column humidity r (Earth; 13.6 before the energy flux equator)
  CONV_R0: 0.593,          //   (the shape of Bretherton and others' tropical fit, from memory; r₀ Earth, 0.743 before)
  RAIN_BG: 0.14,           // 1/day where the air isn't sinking (Earth; 0.08 ungated, then 0.12)
  // Descent (synthesis on Sverdrup's balance, βv = f ∂w/∂z: Rodwell and Hoskins's subtropical
  // anticyclones): air moving equatorward in the subtropics is sinking aloft, poleward rising. The
  // carrying wind's equatorward speed over SUB_V (tapered within 15° of the equator, where f fails)
  // is a cell's descent, 0–1: it raises the humidity convection needs by SUB_R0 and holds back the
  // background rain by e^{−SUB_BG}. So the Sahara under the trades is dry while eastern China under
  // the summer's southerlies rains, at the same latitude.
  SUB_V: 3, SUB_R0: 0.37, SUB_BG: 4.75,   // Earth (SUB_R0 0.19 and SUB_BG 3.25 before the energy flux equator)
  // The background rain needs moist air: its rate rises from nothing at a column humidity of BG_R1
  // to RAIN_BG at BG_R2 (smoothly; the humidity is the last solve's at that point of the year), so a
  // hot desert's air, holding much water but far from saturation, doesn't drizzle (synthesis).
  BG_R1: 0.2, BG_R2: 0.69,   // Earth (0.65 before)
  // Convection needs a warm surface: its rain rises from nothing at a surface temperature of CONV_T0
  // (°C) to Bretherton's curve at CONV_T1, so a cool plateau's humid winter air doesn't storm (synthesis).
  CONV_T0: 15, CONV_T1: 28,   // Earth (17 before)
  RAIN_ORO: 3.1,           // 1/day per m/s of lift up a slope (Earth; 1.5 before the land's own evaporation)
  EVAP: 0.3,               // 1/day toward saturation at 7 m/s (Earth; 0.25 before)
  RAIN_MAX: 25,            // mm/day in a cell: past it the column stays supersaturated and carries on (precipitation efficiency)
  LAND_EVAP: 0.56,         // land's evaporation relative to the sea's, at the soil's full efficiency (β = 1): retuned
  LAND_EVAP_COVER: 0.46,   // the same with the plants' cover (src/engine/vegetation.js's factors): Earth (0.52 before)
  LAND_FLUX: 1,            // over land the air takes the ground's own evaporation (its year's, × this; 1 keeps the water), once the ground has a year; 0: the deficit's, as the sea
  LAKE_ICE: 0.15,          // a frozen lake's evaporation relative to open water's
  SWEEPS: 6,               // Gauss–Seidel sweeps of the moisture balance on the CPU, warm-started (four times as many cold)
  GPU_PASSES: 120,         // Jacobi passes of the moisture balance on the GPU, warm-started (three times as many cold)
  F_VOLC: 0,               // W/m²: the volcanoes' mean forcing against the opening's (src/engine/volcanoes.js)
  F_PEOPLE: 0,             // W/m²: the people's waste heat and sulfate (src/engine/peoplelink.js; CO₂'s comes with the carbon)
  F_OLR: 0,                // W/m², uniform: the outgoing longwave's departure from A + BT as it saturates, and the steam's (src/engine/runaway.js; set before each step)
  // The energy balance's fixed point (absorbed sunlight reads the temperature through snow and
  // sea ice), by Anderson's mixing over the last EBM_DEPTH steps (`energyBalance`): a cycle steps
  // until a step moves T by less than EBM_TOL (K rms over the year and the globe), at most
  // EBM_MAX steps warm and EBM_MAX_COLD cold or until the climate has settled (at two a cycle the
  // opening's residual stayed at 0.3–0.8 K, its mean moving ~2/3 as far each cycle as the last:
  // today's Earth settled at cycle 10 on the page, the temperature the last to settle).
  EBM_TOL: 0.02, EBM_MAX: 2, EBM_MAX_COLD: 6, EBM_DEPTH: 3,
  // The CPU's harmonic solves (COCG): relative residual and iterations, warm then cold.
  EBM_CG: [1e-4, 45, 1e-5, 120],
  // The CPU's moisture: past SWEEPS, sweeps carry on in fours until the last four moved no
  // cell's column by more than MOIST_TOL of its saturation, at most MOIST_MAX (warm; ×4 cold).
  MOIST_TOL: 2e-3, MOIST_MAX: 40,
  // The climate has settled (`stats.settled`, the cycle it did) once two cycles running moved
  // the mean temperature less than SETTLE_T (K) a cycle and rain, global and on land, less than
  // SETTLE_P of itself, each read as half its change over two cycles: rain alternates by ±0.3–0.7%
  // from one cycle to the next at level 7, so cycle against cycle two calm ones never came and every
  // opening ran to SETTLE_MAX. At the latest SETTLE_MAX cycles. The opening's references wait for it.
  SETTLE_T: 0.02, SETTLE_P: 0.005, SETTLE_MAX: 16,
  // The zones' widths: the year's own spread (src/engine/year.js) where there is one, with these
  // floors in quadrature (the classification's own uncertainty: a cell is 55–220 km of climates);
  // without one, the fixed widths (K, and in log rain).
  ZONE_FLOOR_T: 0.5, ZONE_FLOOR_P: 0.1, ZONE_T: 1.5, ZONE_P: 0.25,
};

export const ZONES = ['Af', 'Am', 'Aw', 'As', 'BW', 'BS', 'Cf', 'Cs', 'Cw', 'Df', 'Ds', 'Dw', 'ET', 'EF'];
export const NZ = 16;          // padded to four vec4s per cell for the GPU
const NS = 24;                 // samples of the year for albedo
const NP = 6;                  // points of the year for the winds and rain
const NLAT = 181;
const R_KM = 6371, R_M = 6.371e6;
const W0 = 25, WA = 0.065;     // saturated column water (mm) = W0 e^{WA (T − 15)}

const sigmoid = x => 1 / (1 + Math.exp(-x));
const ramp = (x, a, b) => { const t = (x - a) / (b - a); return t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); };
const EXP_INV = 128, EXP_MAX = 16, EXP_N = EXP_MAX * EXP_INV + 1;
const EXP_NEG = Float64Array.from({ length: EXP_N }, (_, k) => Math.exp(-k / EXP_INV));
const fastExpNeg = u => {
  if (u <= 0) return 1;
  if (u >= EXP_MAX) return 0;
  const x = u * EXP_INV, k = x | 0;
  return EXP_NEG[k] + (EXP_NEG[k + 1] - EXP_NEG[k]) * (x - k);
};
const fastSig = x => {
  if (x >= 0) { const e = fastExpNeg(x); return 1 / (1 + e); }
  const e = fastExpNeg(-x); return e / (1 + e);
};
// Fast exp(u) for u in [-14, 20] (moisture Newton inner loop).
const MEXP_LO = -14, MEXP_HI = 20, MEXP_INV = 64, MEXP_N = (MEXP_HI - MEXP_LO) * MEXP_INV + 1;
const MEXP_TAB = Float64Array.from({ length: MEXP_N }, (_, k) => Math.exp(MEXP_LO + k / MEXP_INV));
const fastExpM = u => {
  if (u <= MEXP_LO) return 0;
  if (u >= MEXP_HI) return Math.exp(u < 40 ? u : 40);
  const x = (u - MEXP_LO) * MEXP_INV, k = x | 0;
  return MEXP_TAB[k] + (MEXP_TAB[k + 1] - MEXP_TAB[k]) * (x - k);
};
const WSAT_LO = -45, WSAT_INV = 10, WSAT_N = 901;
const WSAT_TAB = Float64Array.from({ length: WSAT_N }, (_, k) => W0 * Math.exp(WA * (WSAT_LO + k / WSAT_INV - 15)));
export function wsat(T) {
  if (T <= WSAT_LO) return WSAT_TAB[0];
  if (T >= 45) return WSAT_TAB[WSAT_N - 1];
  const x = (T - WSAT_LO) * WSAT_INV, k = x | 0;
  return WSAT_TAB[k] + (WSAT_TAB[k + 1] - WSAT_TAB[k]) * (x - k);
}
/**
 * A cell's heat capacity (W yr m⁻² K⁻¹) at its cold share of the year `snow` (snowAnn): the sea's mixed
 * layer, toward C_ICE under its ice; land's, with its lakes' open water `lake` (Climate.lakeHeat) for the
 * share of the year they aren't frozen. The energy balance's (both paths: src/gpu/ebm.js) and the year's.
 */
export function heatCapacity(land, lake, snow, C = CLIMATE) {
  return land ? C.C_LAND + lake * (1 - snow) : C.C_OCEAN + (C.C_ICE - C.C_OCEAN) * snow;
}
/** The latent part's share of the diffusion on an edge whose middle is at z = sin φ (CLIMATE.MSE_TROP, MSE_LAT): the eddies'. */
export function latentShare(z, C = CLIMATE) {
  const la = Math.asin(Math.min(1, Math.abs(z))) * 180 / Math.PI;
  return C.MSE_TROP + (1 - C.MSE_TROP) * ramp(la, C.MSE_LAT[0], C.MSE_LAT[1]);
}

/**
 * The surface wind from the template's sea-level pressure (hPa about the mean): r u + f k×u =
 * −∇p/ρ, as 3-vectors (m/s) in each cell's tangent plane, written into `wind`. With `carry`,
 * also the moisture's carrying wind: the geostrophic part and CARRY of the frictional drift.
 * The climate's phases and the page's Air chart (src/render/streamlines.js) both take it. Cells
 * `from` to `to` only, if given (the engine's pool's kernel, src/engine/kernels.js).
 */
export function surfaceWind(g, pres, omega, wind, carry = null, gp = new Float64Array(3 * g.n), from = 0, to = g.n, C = CLIMATE) {
  gradient(g, pres, gp, from, to);
  const r = C.FRICTION, cy = C.CARRY, pos = g.pos;
  for (let i = from; i < to; i++) {
    const gx = -gp[3 * i] * 100 / R_M / 1.2, gy = -gp[3 * i + 1] * 100 / R_M / 1.2, gz = -gp[3 * i + 2] * 100 / R_M / 1.2;
    const px = pos[3 * i], py = pos[3 * i + 1], pz = pos[3 * i + 2];
    const f = 2 * omega * pz;
    // k × G
    const kx = py * gz - pz * gy, ky = pz * gx - px * gz, kz = px * gy - py * gx;
    const d = r * r + f * f;
    wind[3 * i] = (r * gx - f * kx) / d; wind[3 * i + 1] = (r * gy - f * ky) / d; wind[3 * i + 2] = (r * gz - f * kz) / d;
    if (carry) { carry[3 * i] = (cy * r * gx - f * kx) / d; carry[3 * i + 1] = (cy * r * gy - f * ky) / d; carry[3 * i + 2] = (cy * r * gz - f * kz) / d; }
  }
  return wind;
}

/**
 * The template's sea-level pressure (hPa about the mean) on cells [a, b) at a point of the year
 * (Climate.phase, and the engine's pool's kernel): the ITCZ's trough at each sector's latitude, the
 * subtropical highs and subpolar lows either side of it at the Hadley cell's edge phiH, the polar
 * highs, and the thermal part, −THERMAL per kelvin of the land's departure from its latitude
 * (`anom`), bounded softly at THERMAL_MAX.
 */
export function pressureCells(x, a, b) {
  const { lat, secX, landSmooth, polarHi, anom, itcz, phiH, pres, C } = x;
  const inv02 = 0.5 / (0.2 * 0.2), inv017 = 0.5 / (0.17 * 0.17);
  const thMax = C.THERMAL_MAX, invThMax = thMax > 0 ? 1 / thMax : 0, thK = -C.THERMAL, highLand = C.HIGH_LAND;
  const lowPhi = Math.min(1.2, C.LOWS * phiH);
  for (let i = a; i < b; i++) {
    const sx = secX[i], k = sx >= 0 ? sx | 0 : Math.floor(sx), u = sx - k, la = lat[i];
    const pi = itcz[(k + 36) % 36] * (1 - u) + itcz[(k + 1) % 36] * u;
    const p45 = 0.45 * pi, p30 = 0.3 * pi;
    const N = phiH + p45, S = -phiH + p45;
    const NL = lowPhi + p30, SL = -lowPhi + p30;
    const d0 = la - pi, dN = la - N, dS = la - S, dNL = la - NL, dSL = la - SL;
    const y = thK * anom[i];
    let th;
    if (thMax > 0) {
      const z = y * invThMax;
      if (z >= 8) th = thMax;
      else if (z <= -8) th = -thMax;
      else if (z >= 0) { const e = fastExpNeg(2 * z); th = thMax * (1 - e) / (1 + e); }
      else { const e = fastExpNeg(-2 * z); th = thMax * (e - 1) / (1 + e); }
    } else th = y;
    pres[i] = -7 * fastExpNeg(d0 * d0 * inv02)
      + 11 * (1 - highLand * landSmooth[i]) * (fastExpNeg(dN * dN * inv017) + fastExpNeg(dS * dS * inv017))
      - 13 * (fastExpNeg(dNL * dNL * inv02) + fastExpNeg(dSL * dSL * inv02))
      + 8 * polarHi[i] + th;
  }
}

/** The zonal mean `zm` (by 2° band) at latitude la, between its bands' centres. */
const zonalAt = (zm, la) => { const x = (la + Math.PI / 2) / Math.PI * 90 - 0.5, b = Math.max(0, Math.min(88, Math.floor(x))), w = Math.min(1, Math.max(0, x - b)); return zm[b] * (1 - w) + zm[b + 1] * w; };

/**
 * A point of the year's sea-level temperature on cells [a, b), and in the ITCZ's bands (±30°) each cell's
 * parts of the moist static energy the energy balance diffuses (Climate.phase, and the engine's pool's
 * kernel): `dse` its sea-level temperature with the geopotential's share, `q` its latent part MSE r W_s(T_s)
 * by the last cycle's water at this point (none at `L` 0), r held softly at 1 as `humidCells` holds it.
 */
export function phaseCells(x, a, b) {
  const { tau, Tf, T, band, land, elev, sst, W, L: ML, Z: MZ, LAPSE, dse, q } = x, T0 = Tf[0], T1 = Tf[1], T2 = Tf[2], T3 = Tf[3], T4 = Tf[4];
  const c = Math.cos(2 * Math.PI * tau), sv = Math.sin(2 * Math.PI * tau), c2 = c * c - sv * sv, s2 = 2 * sv * c;
  for (let i = a; i < b; i++) {
    const Ti = T[i] = T0[i] + T1[i] * c - T2[i] * sv + T3[i] * c2 - T4[i] * s2, bd = band[i];
    if (bd >= 30 && bd < 60) {
      const L = land[i], ws = wsat(L ? Ti - LAPSE * elev[i] : Math.max(-1.8, Ti + sst[i])), v = W[i] / ws;
      dse[i] = Ti + (L ? MZ * (9.77 - LAPSE) * elev[i] : 0);
      q[i] = ML > 0 ? ML * ws * v / Math.sqrt(Math.sqrt(1 + v * v * v * v)) : 0;
    }
  }
}

/** The land's departure from its latitude's zonal mean `zm` on cells [a, b) (the thermal pressure's; the engine's pool's kernel). */
export function anomCells(x, a, b) {
  const { T, lat, zm, anom } = x;
  for (let i = a; i < b; i++) anom[i] = T[i] - zonalAt(zm, lat[i]);
}

/**
 * The ground's year's outputs on cells [a, b) (Climate.groundYear, and the engine's pool's kernel): rain and
 * open water's balance over the year, the runoff by month with the aquifer's baseflow (`riverBase`, src/engine/soil.js), and
 * the evaporative efficiency and evaporation at each point of the year, the months' means in it.
 */
export function groundCells(x, a, b) {
  const { Smax, A, SWE, quick, base, S, evap, P12, PET12, land, pAnn, peAnn, runoff, runoffM, betaPh, evapPh, ph, FC, CV, AQ } = x;
  const cnt = new Float64Array(NP), invCnt = new Float64Array(NP), invEv = new Float64Array(NP);
  for (let m = 0; m < 12; m++) cnt[ph[m]]++;
  for (let p = 0; p < NP; p++) { invCnt[p] = 1 / cnt[p]; invEv[p] = 1 / (30.44 * cnt[p]); }
  const fBase = 1 - AQ.F_AQ, invTau12 = 1 / (AQ.TAU_A * 12), invFC = 1 / FC;
  const bp0 = betaPh[0], bp1 = betaPh[1], bp2 = betaPh[2], bp3 = betaPh[3], bp4 = betaPh[4], bp5 = betaPh[5];
  const ep0 = evapPh[0], ep1 = evapPh[1], ep2 = evapPh[2], ep3 = evapPh[3], ep4 = evapPh[4], ep5 = evapPh[5];
  for (let i = a; i < b; i++) {
    const smax = Smax[i], o = 12 * i, isLand = land[i];
    if (isLand) {
      let pa = 0, ea = 0;
      for (let m = 0; m < 12; m++) { pa += P12[o + m]; ea += PET12[o + m]; }
      pAnn[i] = pa * 0.001; peAnn[i] = (pa - ea) * 0.001;
    } else {
      pAnn[i] = 0; peAnn[i] = 0;
    }
    if (!(smax > 0)) {
      if (runoff[i] !== 0) {
        runoff[i] = 0;
        for (let m = 0; m < 12; m++) runoffM[o + m] = 0;
      }
      bp0[i] = bp1[i] = bp2[i] = bp3[i] = bp4[i] = bp5[i] = 0;
      ep0[i] = ep1[i] = ep2[i] = ep3[i] = ep4[i] = ep5[i] = 0;
      continue;
    }
    bp0[i] = bp1[i] = bp2[i] = bp3[i] = bp4[i] = bp5[i] = 0;
    ep0[i] = ep1[i] = ep2[i] = ep3[i] = ep4[i] = ep5[i] = 0;
    const aqBase = A[i] * invTau12, invSmaxFC = invFC / smax;
    let ro = 0;
    for (let m = 0; m < 12; m++) {
      const k = o + m, sw = SWE[k], p = ph[m];
      const rm = (quick[k] + fBase * base[k] + aqBase) * 0.001;
      runoffM[k] = rm; ro += rm;   // the rivers' months, with the aquifer's baseflow
      const b0 = S[k] * invSmaxFC;
      betaPh[p][i] += (b0 < 1 ? b0 : 1) * (1 - sw / (sw + CV)) * invCnt[p];
      evapPh[p][i] += evap[k] * invEv[p];
    }
    runoff[i] = ro;
  }
}

/**
 * The clouds' longwave on cells [a, b) (Climate.cloudLongwave, and the engine's pool's kernel): each
 * cell's area × the year-mean high cloud's over the clear sky's A + B T at its annual mean (less the drop
 * its outgoing longwave reads over land, `olrDrop`), into out.
 */
export function olrCells(x, a, b) {
  const { hi, T, land, elev, area, n, A, B, OLR_Z, LAPSE, out } = x;
  for (let i = a; i < b; i++) {
    let h = 0;
    for (let p = 0; p < NP; p++) h += hi[p * n + i];
    out[i] = area[i] * longwave(A + B * (T[i] - (land[i] ? OLR_Z * LAPSE * elev[i] : 0)), h / NP);
  }
}

/**
 * Moist static energy's humidity on cells [a, b) at each of the six points of the year (Climate.latent,
 * and the engine's pool's kernel): the column's water over saturation's at the surface's temperature
 * (−LAPSE z on land, the gyres' anomaly at sea), held softly at 1, into out[p].
 */
export function humidCells(x, a, b) {
  const { Tf, W, land, elev, sst, lapse, out } = x, T0 = Tf[0], T1 = Tf[1], T2 = Tf[2], T3 = Tf[3], T4 = Tf[4];
  for (let p = 0; p < NP; p++) {
    const tau = (p + 0.5) / NP, c = Math.cos(2 * Math.PI * tau), s = Math.sin(2 * Math.PI * tau), c2 = c * c - s * s, s2 = 2 * s * c, Wp = W[p], f = out[p];
    for (let i = a; i < b; i++) {
      const T = T0[i] + T1[i] * c - T2[i] * s + T3[i] * c2 - T4[i] * s2;
      const v = Wp[i] / wsat(land[i] ? T - lapse * elev[i] : Math.max(-1.8, T + sst[i]));
      f[i] = v / Math.sqrt(Math.sqrt(1 + v * v * v * v));
    }
  }
}

/**
 * Harmonics of rain, the months and the zones on cells [a, b) (Climate.finishSteps, and the engine's
 * pool's kernel). The thresholds' widths stand for the spread from year to year: the year's anomaly's
 * (its closure: a month's temperature, a year's log rain), as a logistic's scale (σ / 1.7 matches a
 * normal's spread), where the planet has a year (`sp`, Year.spreadFine).
 */
export function finishCells(x, a, b) {
  const { Pph, Tf, P, z, T12, P12, elev, land, lat, trig, sp, C } = x, lapse = C.LAPSE;
  const { c1, s1, c2, s2, mc, ms, mc2, ms2 } = trig;
  const tm = new Float64Array(12), pm = new Float64Array(12);
  let wT = C.ZONE_T, wP = C.ZONE_P;
  const P0 = Pph[0], P1 = Pph[1], P2 = Pph[2], P3 = Pph[3], P4 = Pph[4], P5 = Pph[5];
  const T0 = Tf[0], T1 = Tf[1], T2 = Tf[2], T3 = Tf[3], T4 = Tf[4];
  const Pf0 = P[0], Pf1 = P[1], Pf2 = P[2], Pf3 = P[3], Pf4 = P[4];
  const invNP = 1 / NP, twoInvNP = 2 / NP, zFT2 = C.ZONE_FLOOR_T * C.ZONE_FLOOR_T, zFP2 = C.ZONE_FLOOR_P * C.ZONE_FLOOR_P;
  for (let i = a; i < b; i++) {
    const v0 = P0[i], v1 = P1[i], v2 = P2[i], v3 = P3[i], v4 = P4[i], v5 = P5[i];
    const p0 = v0 + v1 + v2 + v3 + v4 + v5;
    const a1 = v0 * c1[0] + v1 * c1[1] + v2 * c1[2] + v3 * c1[3] + v4 * c1[4] + v5 * c1[5];
    const b1 = -(v0 * s1[0] + v1 * s1[1] + v2 * s1[2] + v3 * s1[3] + v4 * s1[4] + v5 * s1[5]);
    const a2 = v0 * c2[0] + v1 * c2[1] + v2 * c2[2] + v3 * c2[3] + v4 * c2[4] + v5 * c2[5];
    const b2 = -(v0 * s2[0] + v1 * s2[1] + v2 * s2[2] + v3 * s2[3] + v4 * s2[4] + v5 * s2[5]);
    const q0 = Pf0[i] = p0 * invNP, q1 = Pf1[i] = a1 * twoInvNP, q2 = Pf2[i] = b1 * twoInvNP, q3 = Pf3[i] = a2 * twoInvNP, q4 = Pf4[i] = b2 * twoInvNP;
    const o = NZ * i, o12 = 12 * i;
    let mat = 0, map = 0, th = -99, tc = 99, pdry = 1e9;
    const t0 = T0[i] - lapse * elev[i], t1 = T1[i], t2 = T2[i], t3 = T3[i], t4 = T4[i];
    for (let m = 0; m < 12; m++) {
      const tmm = t0 + t1 * mc[m] - t2 * ms[m] + t3 * mc2[m] - t4 * ms2[m];
      const pv = q0 + q1 * mc[m] - q2 * ms[m] + q3 * mc2[m] - q4 * ms2[m];
      const pmm = pv > 0 ? pv * 30.44 : 0;
      tm[m] = tmm; pm[m] = pmm;
      T12[o12 + m] = tmm; P12[o12 + m] = pmm;
      mat += tmm; map += pmm;
      if (tmm > th) th = tmm;
      if (tmm < tc) tc = tmm;
      if (pmm < pdry) pdry = pmm;
    }
    if (!land[i]) {
      if (z[o] !== 0 || z[o + 4] !== 0 || z[o + 6] !== 0 || z[o + 9] !== 0 || z[o + 12] !== 0 || z[o + 13] !== 0) {
        for (let k = 0; k < NZ; k++) z[o + k] = 0;
      }
      continue;
    }
    mat *= (1 / 12);
    if (sp) { const u = sp.T[i] / 1.7, v = rainSpread(sp, i, map) / 1.7; wT = Math.sqrt(u * u + zFT2); wP = Math.sqrt(v * v + zFP2); }
    const invWT = 1 / wT, invWP = 1 / wP;
    const north = lat[i] >= 0;
    let ps = 0, pw = 0, psd = 1e9, pwd = 1e9, psw = 0, pww = 0;
    for (let m = 0; m < 12; m++) {
      const pmm = pm[m];
      if ((m >= 3 && m <= 8) === north) { ps += pmm; if (pmm < psd) psd = pmm; if (pmm > psw) psw = pmm; }
      else { pw += pmm; if (pmm < pwd) pwd = pmm; if (pmm > pww) pww = pmm; }
    }
    const pth = 2 * mat + (ps >= 0.7 * map ? 28 : pw >= 0.7 * map ? 0 : 14);
    const pE = fastSig((10 - th) * invWT);
    const lmap = Math.log(map > 1 ? map : 1);
    const pB = 10 * pth > 1 ? (1 - pE) * fastSig((Math.log(10 * pth) - lmap) * invWP) : 0;
    const rest = 1 - pE - pB;
    const sA = fastSig((tc - 18) * invWT), sC = fastSig(tc * invWT);
    const pA = rest * sA, pC = rest * (1 - sA) * sC, pD = rest * (1 - sA) * (1 - sC);
    const sS = fastSig((40 - psd) * 0.125) * fastSig((pww * (1 / 3) - psd) * 0.125);
    const sW = fastSig((psw * 0.1 - pwd) * (1 / 6));
    const fS = sS, fW = (1 - sS) * sW, fF = (1 - sS) * (1 - sW);
    const af = fastSig((pdry - 60) * 0.1), am = (1 - af) * fastSig((pdry - (100 - map * 0.04)) * 0.1);
    const dryS = psd < pwd ? 1 : 0;
    z[o] = pA * af; z[o + 1] = pA * am;
    z[o + 2] = pA * (1 - af - am) * (1 - dryS); z[o + 3] = pA * (1 - af - am) * dryS;
    const bw = fastSig((Math.log(5 * (pth > 0.2 ? pth : 0.2)) - lmap) * invWP);
    z[o + 4] = pB * bw; z[o + 5] = pB * (1 - bw);
    z[o + 6] = pC * fF; z[o + 7] = pC * fS; z[o + 8] = pC * fW;
    z[o + 9] = pD * fF; z[o + 10] = pD * fS; z[o + 11] = pD * fW;
    const ef = fastSig(-th * invWT);
    z[o + 12] = pE * (1 - ef); z[o + 13] = pE * ef; z[o + 14] = 0; z[o + 15] = 0;
  }
}

/** The winds from a point of the year's pressure on cells [a, b) (surfaceWind): the engine's pool's kernel. */
export const windCells = (x, a, b) => { surfaceWind(x.g, x.pres, x.omega, x.wind, x.carry, x.gp, a, b, x.C); };

/** Preconditioned conjugate gradients for a complex symmetric system (COCG; real fast path when real=true). */
export function cocg(g, D, dr, di, br, bi, xr, xi, ws, maxIt, tol, real = false) {
  const n = g.n, nbrOff = g.nbrOff, nbr = g.nbr, w = ws.w;
  const { rr, ri, zr, zi, pr, pi, qr, qi, mr, mi } = ws;
  if (real) {
    for (let i = 0; i < n; i++) {
      let s = 0, sr = 0;
      const ui = xr[i];
      for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) { const wt = w[t]; s += wt; sr += wt * (xr[nbr[t]] - ui); }
      mr[i] = 1 / (dr[i] + D * s);
      qr[i] = dr[i] * ui - D * sr;
    }
    let bn = 0, rho = 0;
    for (let i = 0; i < n; i++) {
      const r = br[i] - qr[i], z = mr[i] * r;
      rr[i] = r; zr[i] = z; pr[i] = z; bn += br[i] * br[i]; rho += r * z;
    }
    const tol2 = tol * tol * (bn || 1);
    let it = 0;
    for (; it < maxIt; it++) {
      let denom = 0;
      for (let i = 0; i < n; i++) {
        let sr = 0;
        const pi0 = pr[i];
        for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) sr += w[t] * (pr[nbr[t]] - pi0);
        const q = dr[i] * pi0 - D * sr;
        qr[i] = q; denom += pi0 * q;
      }
      if (!(denom > 0)) break;
      const al = rho / denom;
      let rn = 0, nrho = 0;
      for (let i = 0; i < n; i++) {
        xr[i] += al * pr[i];
        const r = rr[i] - al * qr[i];
        rr[i] = r; rn += r * r;
        const z = mr[i] * r;
        zr[i] = z; nrho += r * z;
      }
      if (rn < tol2) { it++; break; }
      const bt = nrho / rho;
      for (let i = 0; i < n; i++) pr[i] = zr[i] + bt * pr[i];
      rho = nrho;
    }
    return it;
  }
  const apply = (ur, ui, outr, outi) => {
    for (let i = 0; i < n; i++) {
      let sr = 0, si = 0;
      const uri = ur[i], uii = ui[i];
      for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) { const j = nbr[t], wt = w[t]; sr += wt * (ur[j] - uri); si += wt * (ui[j] - uii); }
      outr[i] = dr[i] * uri - di[i] * uii - D * sr;
      outi[i] = dr[i] * uii + di[i] * uri - D * si;
    }
  };
  // Jacobi preconditioner: 1 / (d + D Σw).
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) s += w[t];
    const ar = dr[i] + D * s, ai = di[i], m2 = 1 / (ar * ar + ai * ai);
    mr[i] = ar * m2; mi[i] = -ai * m2;
  }
  apply(xr, xi, qr, qi);
  let bn = 0;
  for (let i = 0; i < n; i++) { rr[i] = br[i] - qr[i]; ri[i] = bi[i] - qi[i]; bn += br[i] * br[i] + bi[i] * bi[i]; }
  const tol2 = tol * tol * (bn || 1);
  let rhoR = 0, rhoI = 0;
  for (let i = 0; i < n; i++) {
    zr[i] = mr[i] * rr[i] - mi[i] * ri[i]; zi[i] = mr[i] * ri[i] + mi[i] * rr[i];
    pr[i] = zr[i]; pi[i] = zi[i];
    rhoR += rr[i] * zr[i] - ri[i] * zi[i]; rhoI += rr[i] * zi[i] + ri[i] * zr[i];
  }
  let it = 0;
  for (; it < maxIt; it++) {
    apply(pr, pi, qr, qi);
    let sR = 0, sI = 0;
    for (let i = 0; i < n; i++) { sR += pr[i] * qr[i] - pi[i] * qi[i]; sI += pr[i] * qi[i] + pi[i] * qr[i]; }
    const s2 = sR * sR + sI * sI;
    if (!(s2 > 0)) break;
    const aR = (rhoR * sR + rhoI * sI) / s2, aI = (rhoI * sR - rhoR * sI) / s2;
    let rn = 0, nR = 0, nI = 0;
    for (let i = 0; i < n; i++) {
      xr[i] += aR * pr[i] - aI * pi[i]; xi[i] += aR * pi[i] + aI * pr[i];
      const r0 = rr[i] - (aR * qr[i] - aI * qi[i]), r1 = ri[i] - (aR * qi[i] + aI * qr[i]);
      rr[i] = r0; ri[i] = r1; rn += r0 * r0 + r1 * r1;
      const z0 = mr[i] * r0 - mi[i] * r1, z1 = mr[i] * r1 + mi[i] * r0;
      zr[i] = z0; zi[i] = z1;
      nR += r0 * z0 - r1 * z1; nI += r0 * z1 + r1 * z0;
    }
    if (rn < tol2) { it++; break; }
    const r2 = rhoR * rhoR + rhoI * rhoI;
    const bR = (nR * rhoR + nI * rhoI) / r2, bI = (nI * rhoR - nR * rhoI) / r2;
    for (let i = 0; i < n; i++) {
      const p0 = pr[i], p1 = pi[i];
      pr[i] = zr[i] + bR * p0 - bI * p1; pi[i] = zi[i] + bR * p1 + bI * p0;
    }
    rhoR = nR; rhoI = nI;
  }
  return it;
}

/**
 * A complex system with a lopsided part: (dr + i di) x + Σ (D w + a)(x_I − x_J) = b on g, a per
 * directed edge (the air's inflow from the neighbour, src/engine/airheat.js), by BiCGSTAB (van der
 * Vorst's) preconditioned by Jacobi on the right, warm-started from x (xr, xi). Its scratch is
 * kept on ws. Returns the iterations taken.
 */
export function bicgstab(g, D, dr, di, br, bi, xr, xi, ws, a, maxIt, tol, real = false) {
  const n = g.n, nbrOff = g.nbrOff, nbr = g.nbr, w = ws.w, mE = nbrOff[n];
  const S = ws.bicg && ws.bicg.n === n ? ws.bicg : (ws.bicg = { n, v: Array.from({ length: 16 }, () => new Float64Array(n)), ea: new Float64Array(mE) });
  if (!S.ea || S.ea.length !== mE) S.ea = new Float64Array(mE);
  const [rr, ri, hr, hi, pr, pi, vr, vi, qr, qi, sr, si, tr, ti, mr, mi] = S.v, ea = S.ea;
  for (let e = 0; e < mE; e++) ea[e] = D * w[e] + a[e];
  if (real) {
    for (let i = 0; i < n; i++) {
      let s = dr[i], ax = 0;
      const ui = xr[i];
      for (let e = nbrOff[i], f = nbrOff[i + 1]; e < f; e++) { const k = ea[e]; s += k; ax += k * (ui - xr[nbr[e]]); }
      mr[i] = 1 / s;
      tr[i] = dr[i] * ui + ax;
    }
    let bn = 0, rn = 0;
    for (let i = 0; i < n; i++) {
      const r = br[i] - tr[i];
      rr[i] = r; hr[i] = r; pr[i] = 0; vr[i] = 0;
      bn += br[i] * br[i]; rn += r * r;
    }
    const tol2 = tol * tol * (bn || 1);
    if (rn < tol2) return 0;
    let rho = 1, alpha = 1, omega = 1, it = 0;
    for (; it < maxIt; it++) {
      let rho1 = 0;
      for (let i = 0; i < n; i++) rho1 += hr[i] * rr[i];
      if (!(rho1 !== 0)) break;
      const beta = (rho1 / rho) * (alpha / omega);
      for (let i = 0; i < n; i++) {
        const p = rr[i] + beta * (pr[i] - omega * vr[i]);
        pr[i] = p; qr[i] = mr[i] * p;
      }
      let hv = 0;
      for (let i = 0; i < n; i++) {
        let s = 0; const ui = qr[i];
        for (let e = nbrOff[i], f = nbrOff[i + 1]; e < f; e++) s += ea[e] * (ui - qr[nbr[e]]);
        const v = dr[i] * ui + s;
        vr[i] = v; hv += hr[i] * v;
      }
      if (!(hv !== 0)) break;
      alpha = rho1 / hv;
      let sn = 0;
      for (let i = 0; i < n; i++) { const r = rr[i] - alpha * vr[i]; rr[i] = r; sn += r * r; sr[i] = mr[i] * r; }
      if (sn < tol2) {
        for (let i = 0; i < n; i++) xr[i] += alpha * qr[i];
        it++; break;
      }
      let ts = 0, tt = 0;
      for (let i = 0; i < n; i++) {
        let s = 0; const ui = sr[i];
        for (let e = nbrOff[i], f = nbrOff[i + 1]; e < f; e++) s += ea[e] * (ui - sr[nbr[e]]);
        const t = dr[i] * ui + s;
        tr[i] = t; ts += t * rr[i]; tt += t * t;
      }
      omega = tt > 0 ? ts / tt : 0;
      rn = 0;
      for (let i = 0; i < n; i++) {
        xr[i] += alpha * qr[i] + omega * sr[i];
        const r = rr[i] - omega * tr[i];
        rr[i] = r; rn += r * r;
      }
      rho = rho1;
      if (rn < tol2 || !(omega !== 0)) { it++; break; }
    }
    return it;
  }
  const apply = (ur, ui, outr, outi) => {
    for (let i = 0; i < n; i++) {
      let s = 0, t = 0;
      const uri = ur[i], uii = ui[i];
      for (let e = nbrOff[i], f = nbrOff[i + 1]; e < f; e++) { const k = ea[e], j = nbr[e]; s += k * (uri - ur[j]); t += k * (uii - ui[j]); }
      outr[i] = dr[i] * uri - di[i] * uii + s; outi[i] = dr[i] * uii + di[i] * uri + t;
    }
  };
  for (let i = 0; i < n; i++) {
    let s = dr[i];
    for (let e = nbrOff[i], f = nbrOff[i + 1]; e < f; e++) s += ea[e];
    const m = 1 / (s * s + di[i] * di[i]);
    mr[i] = s * m; mi[i] = -di[i] * m;
  }
  apply(xr, xi, tr, ti);
  let bn = 0, rn = 0;
  for (let i = 0; i < n; i++) {
    rr[i] = br[i] - tr[i]; ri[i] = bi[i] - ti[i]; hr[i] = rr[i]; hi[i] = ri[i];
    pr[i] = pi[i] = vr[i] = vi[i] = 0;
    bn += br[i] * br[i] + bi[i] * bi[i]; rn += rr[i] * rr[i] + ri[i] * ri[i];
  }
  const tol2 = tol * tol * (bn || 1);
  if (rn < tol2) return 0;
  let rhoR = 1, rhoI = 0, aR = 1, aI = 0, wR = 1, wI = 0, it = 0;
  for (; it < maxIt; it++) {
    let r1R = 0, r1I = 0;
    for (let i = 0; i < n; i++) { r1R += hr[i] * rr[i] + hi[i] * ri[i]; r1I += hr[i] * ri[i] - hi[i] * rr[i]; }
    if (!(r1R * r1R + r1I * r1I > 0)) break;
    const rm = 1 / (rhoR * rhoR + rhoI * rhoI);
    const q1R = (r1R * rhoR + r1I * rhoI) * rm, q1I = (r1I * rhoR - r1R * rhoI) * rm;
    const wm = 1 / (wR * wR + wI * wI);
    const q2R = (aR * wR + aI * wI) * wm, q2I = (aI * wR - aR * wI) * wm;
    const bR = q1R * q2R - q1I * q2I, bI = q1R * q2I + q1I * q2R;
    for (let i = 0; i < n; i++) {
      const xr0 = pr[i] - (wR * vr[i] - wI * vi[i]), xi0 = pi[i] - (wR * vi[i] + wI * vr[i]);
      const p0 = rr[i] + bR * xr0 - bI * xi0, p1 = ri[i] + bR * xi0 + bI * xr0;
      pr[i] = p0; pi[i] = p1;
      qr[i] = mr[i] * p0 - mi[i] * p1; qi[i] = mr[i] * p1 + mi[i] * p0;
    }
    apply(qr, qi, vr, vi);
    let hvR = 0, hvI = 0;
    for (let i = 0; i < n; i++) { hvR += hr[i] * vr[i] + hi[i] * vi[i]; hvI += hr[i] * vi[i] - hi[i] * vr[i]; }
    const hvm = hvR * hvR + hvI * hvI;
    if (!(hvm > 0)) break;
    aR = (r1R * hvR + r1I * hvI) / hvm; aI = (r1I * hvR - r1R * hvI) / hvm;
    let sn = 0;
    for (let i = 0; i < n; i++) {
      const r0 = rr[i] - (aR * vr[i] - aI * vi[i]), r1 = ri[i] - (aR * vi[i] + aI * vr[i]);
      rr[i] = r0; ri[i] = r1; sn += r0 * r0 + r1 * r1;
      sr[i] = mr[i] * r0 - mi[i] * r1; si[i] = mr[i] * r1 + mi[i] * r0;
    }
    if (sn < tol2) {
      for (let i = 0; i < n; i++) { xr[i] += aR * qr[i] - aI * qi[i]; xi[i] += aR * qi[i] + aI * qr[i]; }
      it++; break;
    }
    apply(sr, si, tr, ti);
    let tsR = 0, tsI = 0, tt = 0;
    for (let i = 0; i < n; i++) {
      const t0 = tr[i], t1 = ti[i];
      tsR += t0 * rr[i] + t1 * ri[i]; tsI += t0 * ri[i] - t1 * rr[i];
      tt += t0 * t0 + t1 * t1;
    }
    if (tt > 0) { wR = tsR / tt; wI = tsI / tt; } else { wR = 0; wI = 0; }
    rn = 0;
    for (let i = 0; i < n; i++) {
      xr[i] += aR * qr[i] - aI * qi[i] + wR * sr[i] - wI * si[i];
      xi[i] += aR * qi[i] + aI * qr[i] + wR * si[i] + wI * sr[i];
      const r0 = rr[i] - (wR * tr[i] - wI * ti[i]), r1 = ri[i] - (wR * ti[i] + wI * tr[i]);
      rr[i] = r0; ri[i] = r1; rn += r0 * r0 + r1 * r1;
    }
    rhoR = r1R; rhoI = r1I;
    if (rn < tol2 || !(wR * wR + wI * wI > 0)) { it++; break; }
  }
  return it;
}

export class Climate {
  constructor(tec, land = null, opts = {}) {
    this.tec = tec;
    this.land = land;
    const fine = this.grid = tec.grid;
    const n = fine.n;
    // The energy balance (and the ocean's gyres, on the same grid) at 220 km whatever the
    // engine's level: the temperature is smooth at that scale, and at 110 km the cold
    // cycle's three solves cost ~2 s of a level-7 opening.
    this.coarse = buildGrid(Math.min(fine.level - 1, 5));
    this.T = makeTransfer(fine, this.coarse);
    const nc = this.coarse.n;
    this.orbit = { ...EARTH_ORBIT, ...(opts.orbit || {}) };

    // Geometry, fine.
    this.lat = shared(Float64Array, n); this.lon = shared(Float64Array, n);
    this.row = shared(Int16Array, n); this.roww = shared(Float32Array, n);
    this.sector = shared(Uint8Array, n); this.band = shared(Uint8Array, n);
    this.secX = shared(Float32Array, n);      // per cell: its longitude in sectors from the first's centre (the ITCZ between them, `pressureCells`)
    this.cor = shared(Float64Array, n);
    this.eqw = shared(Float64Array, 3 * n);   // per cell: the unit vector toward the equator, tapered within 15° of it (descent's)
    this.sinking = shared(Float32Array, n);   // per cell: the descent at the point of the year being solved (`descent`)
    for (let i = 0; i < n; i++) {
      const z = fine.pos[3 * i + 2];
      const la = Math.asin(Math.max(-1, Math.min(1, z))), lo = Math.atan2(fine.pos[3 * i + 1], fine.pos[3 * i]);
      this.lat[i] = la; this.lon[i] = lo;
      { const sl = Math.sin(la), tap = -Math.sign(la) * Math.min(1, Math.abs(la) / (15 * Math.PI / 180));
        this.eqw[3 * i] = -sl * Math.cos(lo) * tap; this.eqw[3 * i + 1] = -sl * Math.sin(lo) * tap; this.eqw[3 * i + 2] = Math.cos(la) * tap; }
      const x = (la + Math.PI / 2) / Math.PI * (NLAT - 1);
      this.row[i] = Math.min(NLAT - 2, Math.floor(x)); this.roww[i] = x - this.row[i];
      this.sector[i] = Math.min(35, Math.floor((lo + Math.PI) / (2 * Math.PI) * 36));
      this.secX[i] = (lo + Math.PI) / (2 * Math.PI) * 36 - 0.5;
      this.band[i] = Math.min(89, Math.floor((la + Math.PI / 2) / Math.PI * 90));
    }
    this.bandArea = shared(Float64Array, 90);
    for (let i = 0; i < n; i++) this.bandArea[this.band[i]] += fine.area[i];
    // Edge weights for the coarse Laplacian.
    const cg = this.coarse;
    this.ws = { w: Float64Array.from(cg.ell, (l, t) => l / cg.dist[t]) };
    for (const k of ['rr', 'ri', 'zr', 'zi', 'pr', 'pi', 'qr', 'qi', 'mr', 'mi']) this.ws[k] = shared(Float64Array, nc);
    // The energy balance's: each edge's weight carries the diffusivity's shape in latitude,
    // 1 + D_LAT sin²φ at the edge's middle.
    this.wsD = { ...this.ws, w: Float64Array.from(this.ws.w) };
    for (let I = 0; I < nc; I++) for (let t = cg.nbrOff[I], e = cg.nbrOff[I + 1]; t < e; t++) {
      const z = 0.5 * (cg.pos[3 * I + 2] + cg.pos[3 * cg.nbr[t] + 2]);
      this.wsD.w[t] *= 1 + CLIMATE.D_LAT * z * z;
    }

    // Moist static energy's latent part (`latent`, `latentSource`): the column's humidity at each point of
    // the year and the surface's offset from the sea-level temperature, coarse; each edge's moist factor
    // 1 + μ, its weights (wsM: the energy balance's, wsD's, times it); the lagged source per harmonic.
    this.rc = Array.from({ length: NP }, () => new Float64Array(nc));
    this.dc = new Float64Array(nc);
    this.mu = new Float64Array(cg.nbrOff[nc]);
    this.lshare = new Float64Array(cg.nbrOff[nc]);   // each edge's latent share (`latentShare`)
    this.zs = new Float64Array(nc);                  // the geopotential's part of the lagged source (static, the annual mean's)
    this.wsM = { ...this.ws, w: Float64Array.from(this.wsD.w) };
    this.Sx = [0, 1, 2, 3, 4].map(() => new Float64Array(nc));
    this.mseOn = false;
    // State: harmonics of the sea-level temperature, coarse (warm start) and fine, seeded with a
    // zonal profile (~28 °C at the equator to −16 °C at the poles) and humid column (~65% of saturation)
    // so the first cycle's ice edge, winds and moisture start near an Earth-like balance.
    this.Tc = [shared(Float64Array, nc), shared(Float64Array, nc), shared(Float64Array, nc), shared(Float64Array, nc), shared(Float64Array, nc)];
    for (let I = 0; I < nc; I++) { const z = cg.pos[3 * I + 2]; this.Tc[0][I] = 28 - 44 * z * z; }
    this.Fc = [0, 1, 2, 3, 4].map(() => shared(Float64Array, nc));
    this.Tf = [0, 1, 2, 3, 4].map(() => shared(Float32Array, n));
    for (let i = 0; i < n; i++) { const z = fine.pos[3 * i + 2]; this.Tf[0][i] = 28 - 44 * z * z; }
    this.Pf = [0, 1, 2, 3, 4].map(() => shared(Float32Array, n));
    this.Pf[0].fill(2.5);
    const w0 = shared(Float32Array, n);
    for (let i = 0; i < n; i++) w0[i] = 0.65 * wsat(this.Tf[0][i]);
    this.W = Array.from({ length: NP }, (_, p) => p === 0 ? w0 : shared(Float32Array, n));
    for (let p = 1; p < NP; p++) this.W[p].set(w0);
    this.Pph = Array.from({ length: NP }, () => shared(Float32Array, n).fill(2.5));
    this.zones = shared(Float32Array, NZ * n);
    this.snowAnn = shared(Float32Array, n);    // fraction of the year under snow (land) or sea ice
    this.runoff = shared(Float32Array, n);         // m/yr, the ground's (its periodic year)
    this.runoffM = shared(Float32Array, 12 * n);   // runoff by month (m), January first: rivers' seasons
    // The ground: its periodic year under this climate's months (the closure; the year steps
    // it live, src/engine/ground.js). Sea and grounded ice hold no soil water.
    this.soil = new Soil(n, 0);
    this.T12 = shared(Float32Array, 12 * n);       // surface °C by month (12 i + m)
    this.P12 = shared(Float32Array, 12 * n);       // rain, mm in the month
    this.PET12 = shared(Float32Array, 12 * n);     // potential evaporation, mm in the month
    this.peAnn = shared(Float32Array, n);          // m/yr: rain less potential evaporation (what open water gains)
    this.pAnn = shared(Float32Array, n);           // m/yr: rain (land)
    this.betaPh = Array.from({ length: NP }, () => shared(Float32Array, n).fill(0.5));   // the ground's evaporative efficiency at each point of the year
    this.evapPh = Array.from({ length: NP }, () => shared(Float32Array, n));            // the ground's evaporation at each point of the year (mm/day), the air's source over land
    this.soilWarm = false;
    this.lakes = null;   // src/engine/lakes.js, when there is one
    this.lakeWet = shared(Float32Array, n);        // the lakes' share of each cell, as this cycle saw it
    this.lakeHeat = new Float32Array(n);           // W yr m⁻² K⁻¹: what its lakes' open water adds to a land cell's heat capacity (`heatCapacity`)
    this.ground = null;  // the live ground (src/engine/ground.js): its slow mean, weighed by the year's live weight
    this.upz = shared(Float64Array, 3 * n);
    this.elevPos = shared(Float64Array, n);
    this.landMask = shared(Uint8Array, n);
    this.landFracC = shared(Float64Array, nc);
    this.landSmooth = shared(Float64Array, n);   // the land's share smoothed over ~1,500 km (`geography`)
    this.wind = shared(Float32Array, 3 * n);   // the last phase's surface wind (m/s), for drawing
    this.windPhase = Array.from({ length: NP }, () => shared(Float32Array, 3 * n));
    this.pres = shared(Float32Array, n);
    this.presPhase = Array.from({ length: NP }, () => shared(Float32Array, n));   // the template's pressure at each point of the year
    this.itcz = shared(Float32Array, NP * 36);
    this.zonal = null;
    this.stats = { meanT: 14, iceLat: 90, cycles: 0, hadley: 30, settled: 0 };
    this.scratch = {
      f6: shared(Float64Array, n), c5: shared(Float64Array, nc), c5b: shared(Float64Array, nc),
      F: [0, 1, 2, 3, 4].map(() => shared(Float64Array, n)),
      alb: shared(Float32Array, n),
    };
    // Sweep orders for the moisture solve.
    const idx = Array.from({ length: n }, (_, i) => i);
    const byLon = idx.slice().sort((a, b) => this.lon[a] - this.lon[b]);
    const byLat = idx.slice().sort((a, b) => this.lat[a] - this.lat[b]);
    this.orders = [Int32Array.from(byLon), Int32Array.from(byLon.reverse()), Int32Array.from(byLat), Int32Array.from(byLat.reverse())];
    this.ice = null;     // src/engine/ice.js, when there is one
    this.dust = null;    // src/engine/aeolian.js, when there is one: its sources packed at each point of the year
    this.dustDark = null;      // its darkening of snow and ice (planetary albedo, ≤ 0), and its forcing (W/m²): the last cycle's
    this.dustForcing = null;
    this.peopleForcing = null;     // W/m² per cell: coal's sulfate where the winds carry it (src/engine/peoplelink.js)
    this.gpu = null;     // src/gpu/moisture.js, where there's a device (the page's engine)
    this.ebmGpu = null;  // src/gpu/ebm.js, where there's a device: the energy balance's steps
    this.airHeat = new AirHeat(this);     // the air's heat carried by the mean wind (src/engine/airheat.js): its wind from each cycle
    this.clouds = new Clouds(this);       // the clouds (src/engine/clouds.js): from each point of the year's moisture, in the next energy balance
    this.seaHeat = new SeaHeat(this);     // the sea's heat transport (src/engine/seaheat.js): the gyres and the overturning, their paths with the geography, their flows from each cycle's winds
    this.deep = new DeepSea(this);        // the deep sea's heat (src/engine/deepsea.js): the climate's slow response, stepped by the dial's years (Planet.fast)
    this.ocean = null;   // src/engine/ocean.js, when there is one
    this.year = null;    // src/engine/year.js, when there is one: the zones' widths
    this.warm = false;
    this.it = null;
    this.version = 0;
    this.qtab = null;
    this.qkey = '';
  }

  /** Insolation at NS phases of the year, by latitude row. */
  insolationRows() {
    const o = this.orbit, key = `${o.e},${o.obliquity},${o.perihelion},${CLIMATE.S}`;
    if (key === this.qkey) return this.qtab;
    const tab = new Float64Array(NLAT * NS);
    for (let s = 0; s < NS; s++) {
      const lam = solarLongitude((s + 0.5) / NS, o);
      for (let l = 0; l < NLAT; l++) tab[l * NS + s] = insolation(-Math.PI / 2 + Math.PI * l / (NLAT - 1), lam, o, CLIMATE.S);
    }
    this.qtab = tab; this.qkey = key;
    return tab;
  }

  /** Sea-level temperature at year phase τ, fine cell i. */
  tAt(i, tau) {
    const c = Math.cos(2 * Math.PI * tau), s = Math.sin(2 * Math.PI * tau);
    const c2 = c * c - s * s, s2 = 2 * s * c;
    const T = this.Tf;
    return T[0][i] + T[1][i] * c - T[2][i] * s + T[3][i] * c2 - T[4][i] * s2;
  }
  pAt(i, tau) {
    const c = Math.cos(2 * Math.PI * tau), s = Math.sin(2 * Math.PI * tau);
    const c2 = c * c - s * s, s2 = 2 * s * c;
    const P = this.Pf;
    return Math.max(0, P[0][i] + P[1][i] * c - P[2][i] * s + P[3][i] * c2 - P[4][i] * s2);
  }
  /** The template's sea-level pressure (hPa about the mean) at year phase τ, by the six points' harmonics. */
  presAt(i, tau) {
    const x = ((tau * NP - 0.5) % NP + NP) % NP, k = Math.floor(x), w = x - k;
    return this.presPhase[k][i] * (1 - w) + this.presPhase[(k + 1) % NP][i] * w;
  }
  /** Surface temperature: the sea-level value less the lapse rate over land. */
  surfaceT(i, tau) { return this.tAt(i, tau) - CLIMATE.LAPSE * this.elevPos[i]; }
  /** The column's humidity (its water over saturation's at the surface's temperature) at the year's warmest point at cell i: the people's heat (src/engine/people.js, the wet bulb). */
  humidHot(i) {
    let best = -Infinity, r = 0;
    for (let p = 0; p < NP; p++) { const T = this.surfaceT(i, (p + 0.5) / NP); if (T > best) { best = T; r = this.W[p][i] / wsat(T); } }
    return Math.max(0, Math.min(1, r));
  }

  /** Snapshot of the geography the climate sees. */
  geography() {
    const tec = this.tec, n = this.grid.n, s = tec.seaLevel, H = this.ice ? this.ice.H : null;
    // Heights from the air's datum (where the sea stood, if it has boiled away: src/engine/plates.js).
    const dz = s - (tec.airDatum ? tec.airDatum() : s);
    const L = this.lakes && this.lakes.built ? this.lakes : null;
    const lift = this.lakeLift || (this.lakeLift = new Float32Array(n));
    // Fast check whether terrain, sea, ice or lake-lift moved since the last call (skips gradient, restrict, seaHeat.geometry and landSmooth on static cycles).
    let hash = 0;
    const elevT = tec.elev, seaT = tec.sea;
    for (let i = 0; i < n; i += 17) hash = (Math.imul(hash, 31) + Math.round(elevT[i] * 1e4) + (seaT[i] ? 1 : 0) + (H ? Math.round(H[i]) : 0)) | 0;
    const tKey = `${tec.seaSolves || 0}|${tec.t}|${s}|${dz}|${tec.iceWater || 0}|${L ? L.builds : -1}|${hash}`;
    let liftMoved = false;
    if (tKey === this._geoKey) {
      if (L && L.regCells) {
        const rc = L.regCells, lid = L.lakeId, lev = L.level, wy = L.wetY;
        for (let k = 0; k < rc.length; k++) {
          const i = rc[k], h = H ? H[i] * 0.001 : 0;
          let up = 0;
          if (!(h > 0) && lid[i] >= 0) { const e = elevT[i] - s, top = lev[lid[i]] - s; if (top > e) up = wy[i] * (top - e); }
          const nl = 0.5 * (lift[i] + up);
          if (Math.abs(nl - lift[i]) > 1e-3) { liftMoved = true; break; }
        }
      }
    }
    if (tKey !== this._geoKey || liftMoved) {
      let landChanged = this._landKey == null;
      const lm = this.landMask, ep = this.elevPos;
      for (let i = 0; i < n; i++) {
        const e = elevT[i] - s, h = H ? H[i] * 0.001 : 0, sea = seaT[i], grounded = h > 0 && (!sea || h * ICE.RHO_I > -e * ICE.RHO_W);
        const land = !sea || grounded ? 1 : 0;
        if (lm[i] !== land) { lm[i] = land; landChanged = true; }
        let up = 0;
        if (L && !(h > 0) && L.lakeId[i] >= 0) { const top = L.level[L.lakeId[i]] - s; if (top > e) up = L.wetY[i] * (top - e); }
        lift[i] = 0.5 * (lift[i] + up);
        const z = e + h + dz + lift[i];
        ep[i] = land ? (!sea && e < 0 ? z : Math.max(0, z)) : 0;
      }
      gradient(this.grid, ep, this.upz);
      const invR = 1 / R_KM;
      for (let i = 0; i < 3 * n; i++) this.upz[i] *= invR;   // km per km
      const f6 = this.scratch.f6;
      const fa = this.grid.area;
      let od = 0, odw = 0;
      for (let i = 0; i < n; i++) { const l = lm[i]; if (l) od += fa[i] * ep[i]; odw += fa[i]; }
      this.elevLandMean = odw > 0 ? od / odw : 0;
      if (landChanged) {
        for (let i = 0; i < n; i++) f6[i] = lm[i];
        restrict(this.T, f6, this.landFracC);
        if (this.seaHeat) this.seaHeat.geometry();
        // The land's share smoothed over ~1,500 km (the subtropical highs' footprint: they stand over the sea).
        const cg = this.coarse, w = this.ws.w, c5 = this.scratch.c5, c5b = this.scratch.c5b;
        c5.set(this.landFracC);
        for (let pass = 0, m = Math.round(10 * cg.n / 10242); pass < m; pass++) {
          for (let I = 0; I < cg.n; I++) {
            let a = 0, ws = 0;
            for (let t = cg.nbrOff[I], e = cg.nbrOff[I + 1]; t < e; t++) { a += w[t] * c5[cg.nbr[t]]; ws += w[t]; }
            c5b[I] = 0.4 * c5[I] + 0.6 * a / ws;
          }
          c5.set(c5b);
        }
        prolong(this.T, c5, this.landSmooth);
        this._landKey = 1;
      }
      this._geoKey = tKey;
    }
    // The soil's capacity: land, but not under grounded ice (the ice owns its water).
    const cap = this.soilCap || (this.soilCap = new Float32Array(n));
    const reg = this.regolith;              // the regolith's depth sets it (src/engine/regolith.js)
    const smaxDef = SOIL.SMAX;
    for (let i = 0; i < n; i++) cap[i] = this.landMask[i] && !(H && H[i] > 1) ? (reg ? reg.capacity(i) : smaxDef) : 0;
    this.soil.setCapacity(cap);
    if (this.lakes) this.lakeWet.set(this.lakes.wetY); else this.lakeWet.fill(0);   // the year's (src/engine/lakes.js): a climatology, not this month's
    // … and the rivers' floods' year (src/engine/floods.js), open water too.
    if (this.floods && this.floods.version) {
      const fy = this.floods.shareY, lw = this.lakeWet;
      if (this.floods.nDirtyShare != null && this.floods.dirtyShare) {
        const ds = this.floods.dirtyShare, nd = this.floods.nDirtyShare;
        for (let k = 0; k < nd; k++) { const i = ds[k]; if (fy[i] > 0) lw[i] = Math.min(1, lw[i] + fy[i]); }
      } else {
        for (let i = 0; i < n; i++) if (fy[i] > 0) lw[i] = Math.min(1, lw[i] + fy[i]);
      }
    }
    // The lakes' heat: a lake's share holds its water's down to LAKE_MIX (its depth over the wet part:
    // `depth` is the cell's mean), over the land's (`heatCapacity`).
    {
      const C = CLIMATE, lw = this.lakeWet, out = this.lakeHeat, dep = L ? L.depth : null, wet = L ? L.wet : null, lm = this.landMask;
      const cw = C.C_WATER, lmix = C.LAKE_MIX, cl = C.C_LAND;
      for (let i = 0; i < n; i++) {
        if (!lm[i] || !(lw[i] > 0)) { out[i] = 0; continue; }
        const d = dep && wet[i] > 0 ? 1000 * dep[i] / wet[i] : 0;
        const h = cw * (d < lmix ? d : lmix) - cl;
        out[i] = h > 0 ? lw[i] * h : 0;
      }
    }
  }

  /** Vectorized clear-sky albedo at annual-mean sea-level temperature Tf[0] (for aeolian.routeSteps). */
  albedoMean(out) {
    const C = CLIMATE, n = this.grid.n, T0 = this.Tf[0], lm = this.landMask, elev = this.elevPos;
    const s2 = this.sinLat2 || (this.sinLat2 = Float64Array.from(this.lat, la => { const s = Math.sin(la); return s * s; }));
    const H = this.ice ? this.ice.H : null, dkArr = this.dustDark, cv = this.cover, z = this.zones, lwArr = this.lakeWet;
    const albP = C.ALB_POLAR, albPL = C.ALB_POLAR_LAND, albSnow = C.ALB_SNOW, albIce = C.ALB_ICE;
    const albLand = C.ALB_LAND, albCov = C.ALB_COVER, albDes = C.ALB_DESERT, albFor = C.ALB_FOREST;
    const albOc = C.ALB_OCEAN, albSI = C.ALB_SEAICE, lapse = C.LAPSE;
    const ft = cv ? cv.ft : null, fg = cv ? cv.fg : null;
    for (let i = 0; i < n; i++) {
      const dk = dkArr ? dkArr[i] : 0;
      if (H && H[i] > 10) { out[i] = albIce + dk; continue; }
      const ss = s2[i], polar = albP * ss;
      if (lm[i]) {
        const polarL = albPL * ss, snowA = albSnow + dk, Ts = T0[i] - lapse * elev[i];
        const sn = ramp(-Ts, -1, 5);
        let a;
        if (ft) a = landAlbedo(ft[i], fg[i], sn, albLand + albCov + polarL, snowA);
        else {
          const o = NZ * i;
          const base = albLand + polarL + albDes * (z[o + 4] + 0.5 * z[o + 5]) + albFor * (z[o] + z[o + 1] + 0.5 * (z[o + 6] + z[o + 9]));
          a = base + (snowA - base) * sn;
        }
        const lw = lwArr[i];
        if (lw > 0) { const wa = albOc + polar; a += lw * (wa + (albSI - wa) * ramp(-Ts, 0, 4.5) - a); }
        out[i] = a;
      } else {
        const base = albOc + polar;
        out[i] = base + (albSI + dk - base) * ramp(-T0[i], 1.5, 6);
      }
    }
    return out;
  }

  /** Albedo of fine cell i at sea-level temperature T (at sea, the surface's: the air's plus the gyres' anomaly). */
  albedo(i, T) {
    const C = CLIMATE, s = Math.sin(this.lat[i]), s2 = s * s, polar = C.ALB_POLAR * s2, polarL = C.ALB_POLAR_LAND * s2;
    const dk = this.dustDark ? this.dustDark[i] : 0, snowA = C.ALB_SNOW + dk;   // dusty snow and ice are darker
    if (this.ice && this.ice.H[i] > 10) return C.ALB_ICE + dk;
    if (this.landMask[i]) {
      const z = this.zones, o = NZ * i, cv = this.cover, Ts = T - C.LAPSE * this.elevPos[i];
      let a;
      // The plants' cover where it's known (trees mask snow), else the zones'.
      if (cv) a = landAlbedo(cv.ft[i], cv.fg[i], ramp(-Ts, -1, 5), C.ALB_LAND + C.ALB_COVER + polarL, snowA);
      else {
        const base = C.ALB_LAND + polarL + C.ALB_DESERT * (z[o + 4] + 0.5 * z[o + 5]) + C.ALB_FOREST * (z[o] + z[o + 1] + 0.5 * (z[o + 6] + z[o + 9]));
        a = base + (snowA - base) * ramp(-Ts, -1, 5);
      }
      const lw = this.lakeWet[i];
      if (!(lw > 0)) return a;
      // A lake's share of the cell: open water, or its ice (fresh water freezes at 0 °C).
      const wa = C.ALB_OCEAN + polar;
      return a + lw * (wa + (C.ALB_SEAICE - wa) * ramp(-Ts, 0, 4.5) - a);
    }
    const base = C.ALB_OCEAN + polar;
    return base + (C.ALB_SEAICE + dk - base) * ramp(-T, 1.5, 6);
  }

  /** Cell i's heat capacity at its cold share of the year `snow` (`heatCapacity`, with its lakes' heat). */
  heatCapacity(i, snow) { return heatCapacity(this.landMask[i], this.lakeHeat[i], snow); }

  /**
   * Each cell's albedo (`albedo`) as c0 + c1 r₁(v) + c2 ramp(−v, 0, 4.5) at v = T + o, r₁ land's
   * snow ramp(−v, −1, 5) or the sea's ice ramp(−v, 1.5, 6) (also the cell's cold share), for the
   * energy balance on the GPU (src/gpu/ebm.js): pa (o, c0, c1, c2), pb (latitude row, its weight,
   * land as 1 + its lakes' heat (`heatCapacity`) or 0 at sea, dust's forcing). o is the lapse rate's
   * drop over land, the gyres' anomaly at sea.
   */
  packAlbedo(pa, pb) {
    const C = CLIMATE, n = this.grid.n, z = this.zones, cv = this.cover, H = this.ice ? this.ice.H : null;
    const sstA = this.ocean ? this.ocean.fine.sst : null, dF = this.dustForcing, pF = this.peopleForcing;
    const s2 = this.sinLat2 || (this.sinLat2 = Float64Array.from(this.lat, la => { const s = Math.sin(la); return s * s; }));
    const lm = this.landMask, elev = this.elevPos, lwArr = this.lakeWet, dkArr = this.dustDark, lhArr = this.lakeHeat;
    const row = this.row, roww = this.roww;
    for (let i = 0; i < n; i++) {
      const ss = s2[i], polar = C.ALB_POLAR * ss, polarL = C.ALB_POLAR_LAND * ss, dk = dkArr ? dkArr[i] : 0, snowA = C.ALB_SNOW + dk;
      const land = lm[i], o = land ? -C.LAPSE * elev[i] : sstA ? sstA[i] : 0;
      let c0, c1, c2 = 0;
      if (H && H[i] > 10) { c0 = C.ALB_ICE + dk; c1 = 0; }
      else if (land) {
        if (cv) {
          const base = C.ALB_LAND + C.ALB_COVER + polarL;
          c0 = landAlbedo(cv.ft[i], cv.fg[i], 0, base, snowA); c1 = landAlbedo(cv.ft[i], cv.fg[i], 1, base, snowA) - c0;
        } else {
          const q = NZ * i;
          c0 = C.ALB_LAND + polarL + C.ALB_DESERT * (z[q + 4] + 0.5 * z[q + 5]) + C.ALB_FOREST * (z[q] + z[q + 1] + 0.5 * (z[q + 6] + z[q + 9]));
          c1 = snowA - c0;
        }
        const lw = lwArr[i];
        if (lw > 0) { const wa = C.ALB_OCEAN + polar; c0 = (1 - lw) * c0 + lw * wa; c1 *= 1 - lw; c2 = lw * (C.ALB_SEAICE - wa); }
      } else { c0 = C.ALB_OCEAN + polar; c1 = C.ALB_SEAICE + dk - c0; }
      pa[4 * i] = o; pa[4 * i + 1] = c0; pa[4 * i + 2] = c1; pa[4 * i + 3] = c2;
      pb[4 * i] = row[i]; pb[4 * i + 1] = roww[i]; pb[4 * i + 2] = land ? 1 + lhArr[i] : 0; pb[4 * i + 3] = (dF ? dF[i] : 0) + (pF ? pF[i] : 0);
    }
  }

  /**
   * Continental seasons (synthesis on the standard linear seasonal balance). A cell's seasonal
   * harmonic k answers its own absorbed sunlight F̂ and the heat the coarse grid's transport
   * brings it, L (W/m²), through its own heat capacity: T̂ = (F̂ + L)/(B + ikωC). Mixing C over
   * each 220 km coarse cell, as the energy balance did, stands for lateral exchange infinitely
   * fast below the coarse grid's scale, and held a coast's land to the sea's seasons. Here a cell
   * exchanges with its coarse cell's mean T̂ₘ at SUB_K, (B + K + ikωC) T̂ = F̂ + L + K T̂ₘ (between
   * coarse cells the transport is D_SEASON's), so the cells' responses add as admittances in
   * parallel: the coarse cell's mean answers through Z = 1/⟨1/(B + K + ikωC)⟩ − K and the forcing
   * ⟨F̂/(B + K + ikωC)⟩/⟨1/(B + K + ikωC)⟩, solved as before; the transport per unit area that
   * solve carries is shared by the coarse cell's cells (prolonged), and each answers with its own
   * capacity (`fineTemperature`). A coarse cell of one kind solves as before; K → ∞ is the mixed
   * capacity. The annual mean isn't touched (its transport reaches thousands of km), and the
   * transport and the exchange move heat without making any (`fineTemperature`). Off (SUBGRID
   * false), the mixed capacity.
   */
  continentalSeasons(F, Cf) {
    const C = CLIMATE, n = this.grid.n, nc = this.coarse.n, B = C.B, K = C.SUB_K;
    const f32 = () => [0, 1].map(() => new Float32Array(n)), f64 = () => [0, 1].map(() => new Float64Array(nc));
    const sub = this.sub || (this.sub = {
      Yr: f32(), Yi: f32(), Fr: f32(), Fi: f32(),       // each cell's admittance 1/(B + K + ikωC) and forcing, per harmonic
      Zr: f64(), Zi: f64(), FYr: f64(), FYi: f64(),     // the coarse cells' impedance Z and ⟨F̂/(B + K + ikωC)⟩
      W: null, a: new Float64Array(n), b: new Float64Array(n), mr: new Float64Array(n), mi: new Float64Array(n), Lr: new Float64Array(nc), Li: new Float64Array(nc),
    });
    for (let k = 1; k <= 2; k++) {
      const om = 2 * Math.PI * k, Yr = sub.Yr[k - 1], Yi = sub.Yi[k - 1], Fr = sub.Fr[k - 1], Fi = sub.Fi[k - 1];
      const a = sub.a, b = sub.b, Fk = F[2 * k - 1], Fk2 = F[2 * k];
      for (let i = 0; i < n; i++) {
        const bk = B + K, z = om * Cf[i], m = 1 / (bk * bk + z * z), yr = bk * m, yi = -z * m;
        Yr[i] = yr; Yi[i] = yi; Fr[i] = Fk[i]; Fi[i] = Fk2[i];
        a[i] = Fk[i] * yr - Fk2[i] * yi; b[i] = Fk[i] * yi + Fk2[i] * yr;
      }
      restrict(this.T, a, sub.FYr[k - 1]); restrict(this.T, b, sub.FYi[k - 1]);
      const Zr = sub.Zr[k - 1], Zi = sub.Zi[k - 1];
      restrict(this.T, Yr, Zr); restrict(this.T, Yi, Zi);
      for (let I = 0; I < nc; I++) { const yr = Zr[I], yi = Zi[I], m = 1 / (yr * yr + yi * yi); Zr[I] = yr * m - K; Zi[I] = -yi * m; }
    }
  }

  /** The fine harmonics from the coarse: the annual mean prolonged; the seasons each cell's own (`continentalSeasons`), or prolonged. */
  fineTemperature() {
    const n = this.grid.n, nc = this.coarse.n, f6 = this.scratch.f6, Tc = this.Tc, sub = CLIMATE.SUBGRID ? this.sub : null, K = CLIMATE.SUB_K;
    for (let k = 0; k < (sub ? 1 : 5); k++) {
      prolong(this.T, Tc[k], f6);
      for (let i = 0; i < n; i++) this.Tf[k][i] = f6[i];
    }
    if (!sub) return;
    // Each coarse cell's weight under prolongation (Pᵀ of the cells' areas), so Σ a L = Σ A L_coarse = 0.
    const W = sub.W || (sub.W = prolongT(this.T, this.grid.area, new Float64Array(nc))), A = this.coarse.area;
    const Lr = sub.Lr, Li = sub.Li;
    for (let k = 1; k <= 2; k++) {
      const Zr = sub.Zr[k - 1], Zi = sub.Zi[k - 1], Gr = sub.FYr[k - 1], Gi = sub.FYi[k - 1], xr = Tc[2 * k - 1], xi = Tc[2 * k];
      // The transport per unit area, L = (Z + K) T̂ − ⟨F̂ Y⟩/⟨Y⟩ (Gr, Gi hold ⟨F̂ Y⟩, and Z + K = 1/⟨Y⟩).
      for (let I = 0; I < nc; I++) {
        const zr = Zr[I] + K, zi = Zi[I], w = A[I] / W[I];
        const gr = zr * Gr[I] - zi * Gi[I], gi = zr * Gi[I] + zi * Gr[I];
        Lr[I] = (Zr[I] * xr[I] - Zi[I] * xi[I] - gr) * w; Li[I] = (Zr[I] * xi[I] + Zi[I] * xr[I] - gi) * w;
      }
      prolong(this.T, Lr, sub.a); prolong(this.T, Li, sub.b);
      const Yr = sub.Yr[k - 1], Yi = sub.Yi[k - 1], Fr = sub.Fr[k - 1], Fi = sub.Fi[k - 1], Tr = this.Tf[2 * k - 1], Ti = this.Tf[2 * k];
      // The exchange with the coarse cell's mean: K (T̂ₘ − T̂) at each cell, T̂ₘ the coarse solution
      // prolonged. The transfer's averages aren't each other's adjoints, so its net over the globe
      // (a part in ~10³ of the forcing) is returned evenly, δ, which closes the budget exactly.
      let dr = 0, di = 0;
      if (K > 0) {
        prolong(this.T, xr, sub.mr); prolong(this.T, xi, sub.mi);
        const a = this.grid.area;
        let sa = 0, syr = 0, syi = 0, er = 0, ei = 0;
        for (let i = 0; i < n; i++) {
          const fr = Fr[i] + sub.a[i] + K * sub.mr[i], fi = Fi[i] + sub.b[i] + K * sub.mi[i];
          er += a[i] * (fr * Yr[i] - fi * Yi[i] - sub.mr[i]); ei += a[i] * (fr * Yi[i] + fi * Yr[i] - sub.mi[i]);
          sa += a[i]; syr += a[i] * Yr[i]; syi += a[i] * Yi[i];
        }
        // δ (Σa − K Σ a Y) = K Σ a (Y (F̂ + L + K T̂ₘ) − T̂ₘ)
        const pr = sa - K * syr, pi = -K * syi, q = 1 / (pr * pr + pi * pi);
        dr = K * (er * pr + ei * pi) * q; di = K * (ei * pr - er * pi) * q;
      }
      for (let i = 0; i < n; i++) {
        const fr = Fr[i] + sub.a[i] + dr + (K > 0 ? K * sub.mr[i] : 0), fi = Fi[i] + sub.b[i] + di + (K > 0 ? K * sub.mi[i] : 0);
        Tr[i] = fr * Yr[i] - fi * Yi[i]; Ti[i] = fr * Yi[i] + fi * Yr[i];
      }
    }
  }

  /** K below the sea-level temperature that cell i's outgoing longwave reads: OLR_Z of the lapse rate's drop over land (A + B (T − this)). */
  olrDrop(i) { return this.landMask[i] ? CLIMATE.OLR_Z * CLIMATE.LAPSE * this.elevPos[i] : 0; }

  /** The forcing outside the sunlight: CO₂, the volcanoes' mean, the people's (W/m²). */
  externalForcing() { const C = CLIMATE; return 5.35 * Math.log(C.CO2 / C.CO2_REF) + C.F_VOLC + C.F_PEOPLE; }

  /**
   * Before each energy-balance step: the outgoing longwave's departure from A + BT as it
   * saturates, or the steam's (src/engine/runaway.js), from the last step's mean absorbed
   * sunlight. Zero below the curve's knee, and with no runaway attached (headless climate alone).
   */
  *olrCorrection() {
    const C = CLIMATE, ext = this.externalForcing();
    if (this.runaway && this.absMean !== undefined) {
      // The limit is the planet's outgoing longwave: the clear sky's A + BT less the clouds' (their
      // mean from the last state), so the curve's knee stands where it did before the clouds.
      // Below the runaway knee (T_K = 25 °C) with no steam in the air, Lc cancels from correction()
      // (which returns 0), so only recompute cloudLongwave once per cycle unless near/above the knee.
      const needLc = this.runaway.b > 0 || this.absMean + ext >= C.A + C.B * 24 || this.lcCycle !== this.stats.cycles;
      const Lc = needLc ? (this.lastLc = yield* this.cloudLongwave(), this.lcCycle = this.stats.cycles, this.lastLc) : (this.lastLc || 0);
      C.F_OLR = this.runaway.correction(this.absMean - Lc, ext, C.A - Lc, C.B);
    } else C.F_OLR = 0;
    this.forcingUsed = ext + C.F_OLR;
  }

  /** The clouds' longwave, its global mean (W/m²), from each cell's year-mean high cloud and annual-mean temperature (both paths alike). */
  *cloudLongwave() {
    const cl = CLOUDS.ON ? this.clouds : null;
    if (!cl) return 0;
    const C = CLIMATE, n = this.grid.n, a = this.grid.area, out = this.lwCell || (this.lwCell = shared(Float64Array, n));
    // Each cell's (olrCells, by chunk on the engine's pool where there is one), then summed in order.
    yield* parallel('olr', olrCells, { hi: cl.hi, T: this.Tf[0], land: this.landMask, elev: this.elevPos, area: a, n, A: C.A, B: C.B, OLR_Z: C.OLR_Z, LAPSE: C.LAPSE, out, CLOUDS: { ...CLOUDS } }, n);
    let s = 0, w = 0;
    for (let i = 0; i < n; i++) { s += out[i]; w += a[i]; }
    return s / w;
  }

  /** After each step: its mean absorbed sunlight, from the annual mean's global balance, A + B (T̄ − the drop's mean) = Ā + the forcing (the transport sums to nothing). */
  olrMeasure() {
    const C = CLIMATE, a = this.coarse.area, T = this.Tc[0];
    let s = 0, w = 0;
    for (let I = 0; I < a.length; I++) { s += a[I] * T[I]; w += a[I]; }
    const drop = C.OLR_Z ? C.OLR_Z * C.LAPSE * (this.elevLandMean || 0) : 0;
    this.absMean = C.A + C.B * (s / w - drop) - this.forcingUsed;
  }

  /** The energy balance: absorbed sunlight from the last state, then the five harmonic solves. */
  *ebm(packedPa = null) {
    const C = CLIMATE, g = this.grid, n = g.n, cg = this.coarse, nc = cg.n;
    const Q = this.insolationRows(), F = this.scratch.F;
    const cs = this._ebmCs || (this._ebmCs = Float64Array.from({ length: NS }, (_, s) => Math.cos(2 * Math.PI * (s + 0.5) / NS)));
    const sn = this._ebmSn || (this._ebmSn = Float64Array.from({ length: NS }, (_, s) => Math.sin(2 * Math.PI * (s + 0.5) / NS)));
    const cs2 = this._ebmCs2 || (this._ebmCs2 = Float64Array.from({ length: NS }, (_, s) => cs[s] * cs[s] - sn[s] * sn[s]));
    const sn2 = this._ebmSn2 || (this._ebmSn2 = Float64Array.from({ length: NS }, (_, s) => 2 * sn[s] * cs[s]));
    // Use packed per-cell albedo coefficients (o, c0, c1, c2) so we never recompute sin(lat), vegetation or zones 24x per cell.
    let pa = packedPa;
    if (!pa) {
      pa = this._cpuPa || (this._cpuPa = new Float32Array(4 * n));
      const pb = this._cpuPb || (this._cpuPb = new Float32Array(4 * n));
      this.packAlbedo(pa, pb);
    }
    const dF = this.dustForcing, pF = this.peopleForcing;
    const cl = CLOUDS.ON && this.clouds ? this.clouds : null;
    const ck = this._ebmCk || (this._ebmCk = (() => {
      const a = new Int32Array(2 * NS);
      for (let s = 0; s < NS; s++) { const x = (((s + 0.5) / NS * NP - 0.5) % NP + NP) % NP, k = Math.floor(x); a[2 * s] = k * n; a[2 * s + 1] = ((k + 1) % NP) * n; }
      return a;
    })());
    const cw = this._ebmCw || (this._ebmCw = Float64Array.from({ length: NS }, (_, s) => { const x = (((s + 0.5) / NS * NP - 0.5) % NP + NP) % NP; return x - Math.floor(x); }));
    const T0 = this.Tf[0], T1 = this.Tf[1], T2 = this.Tf[2], T3 = this.Tf[3], T4 = this.Tf[4];
    const F0 = F[0], F1 = F[1], F2 = F[2], F3 = F[3], F4 = F[4];
    const row = this.row, roww = this.roww, lm = this.landMask, elev = this.elevPos, snowAnn = this.snowAnn;
    const clLo = cl ? cl.lo : null, clHi = cl ? cl.hi : null, clS2 = cl ? cl.s2 : null;
    const kALo = CLOUDS.A_LO, kAHi = CLOUDS.A_HI, kZ = CLOUDS.Z, kLMax = CLOUDS.L_MAX;
    const kETop = 5.670374e-8 * Math.pow(CLOUDS.T_TOP, 4);
    const CA = C.A, CB = C.B, ozL = C.OLR_Z * C.LAPSE, invNS = 1 / NS, twoInvNS = 2 / NS;
    for (let i = 0; i < n; i++) {
      const l = row[i], w = roww[i], land = lm[i];
      const o4 = 4 * i, offT = pa[o4], c0 = pa[o4 + 1], c1 = pa[o4 + 2], c2 = pa[o4 + 3];
      const t0 = T0[i], t1 = T1[i], t2 = T2[i], t3 = T3[i], t4 = T4[i];
      const zo = land ? ozL * elev[i] : 0;
      const al = cl ? kALo + kZ * clS2[i] * (1 - kALo) : 0, ah = cl ? kAHi + kZ * clS2[i] * (1 - kAHi) : 0;
      const omAl2 = (1 - al) * (1 - al), omAh2 = (1 - ah) * (1 - ah);
      const qBase0 = l * NS, qBase1 = (l + 1) * NS, omW = 1 - w;
      let f0 = 0, a1 = 0, b1 = 0, a2 = 0, b2 = 0, cold = 0;
      for (let s = 0; s < NS; s++) {
        const q = Q[qBase0 + s] * omW + Q[qBase1 + s] * w;
        const c = cs[s], sv = sn[s], c2s = cs2[s], s2s = sn2[s];
        const Tsl = t0 + t1 * c - t2 * sv + t3 * c2s - t4 * s2s;
        const v = Tsl + offT;
        let r1;
        if (land) {
          const t = (-v + 1) * (1 / 6);
          r1 = t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
        } else {
          const t = (-v - 1.5) * (1 / 4.5);
          r1 = t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
        }
        let a = c0 + c1 * r1;
        if (c2 !== 0) {
          const t = -v * (1 / 4.5);
          a += c2 * (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
        }
        let fa;
        if (cl) {
          const u = cw[s], k0 = ck[2 * s] + i, k1 = ck[2 * s + 1] + i;
          const lo = clLo[k0] * (1 - u) + clLo[k1] * u, hi = clHi[k0] * (1 - u) + clHi[k1] * u;
          a = (1 - lo) * a + lo * (al + omAl2 * a / (1 - al * a));
          a = (1 - hi) * a + hi * (ah + omAh2 * a / (1 - ah * a));
          const clr = CA + CB * (Tsl - zo), Lc = clr < kLMax ? clr : kLMax;
          fa = q * (1 - a) + (Lc > kETop ? hi * (Lc - kETop) : 0);
        } else fa = q * (1 - a);
        f0 += fa; a1 += fa * c; b1 -= fa * sv; a2 += fa * c2s; b2 -= fa * s2s;
        cold += r1;
      }
      F0[i] = f0 * invNS + CB * zo + (dF ? dF[i] : 0) + (pF ? pF[i] : 0);
      F1[i] = a1 * twoInvNS; F2[i] = b1 * twoInvNS; F3[i] = a2 * twoInvNS; F4[i] = b2 * twoInvNS;
      snowAnn[i] = cold * invNS;
    }
    yield;
    for (let k = 0; k < 5; k++) restrict(this.T, F[k], this.Fc[k]);
    // Heat capacity: land, open sea, and sea under ice, per cell; the coarse cells' is its mean.
    const cap = this.scratch.c5, Cf = this.capF || (this.capF = new Float64Array(n));
    for (let i = 0; i < n; i++) Cf[i] = this.heatCapacity(i, snowAnn[i]);
    restrict(this.T, Cf, cap);
    const A = cg.area, dr = this._ebmDr || (this._ebmDr = new Float64Array(nc)), di = this._ebmDi || (this._ebmDi = new Float64Array(nc));
    const br = this._ebmBr || (this._ebmBr = new Float64Array(nc)), bi = this._ebmBi || (this._ebmBi = new Float64Array(nc));
    const forcing = 5.35 * Math.log(C.CO2 / C.CO2_REF) + C.F_VOLC + C.F_PEOPLE + C.F_OLR;
    const sv = C.EBM_CG, tol = this.warm ? sv[0] : sv[2], maxIt = this.warm ? sv[1] : sv[3];
    const sh = this.seaTerms(this.Tc[0]);
    for (let I = 0; I < nc; I++) {
      dr[I] = A[I] * C.B + (sh ? sh.diag[I] : 0); di[I] = 0;
      br[I] = A[I] * (this.Fc[0][I] - C.A + forcing) + (sh ? sh.rhs[I] : 0); bi[I] = 0;
    }
    const zero = this.scratch.c5b.fill(0), ah = this.airHeat && this.airHeat.on ? this.airHeat : null;
    const X = ah && ah.cross(this.Tc) ? ah.X : null;
    if (X) for (let I = 0; I < nc; I++) br[I] += X[0][I];
    const mse = this.mseOn, wsE = mse ? this.wsM : this.wsD, Sx = this.Sx;
    if (mse) for (let I = 0; I < nc; I++) br[I] += C.D * Sx[0][I];
    if (ah) bicgstab(cg, C.D, dr, di, br, bi, this.Tc[0], zero, wsE, ah.a, maxIt, tol, true);
    else cocg(cg, C.D, dr, di, br, bi, this.Tc[0], zero, wsE, maxIt, tol, true);
    yield;
    if (C.SUBGRID) this.continentalSeasons(F, Cf);
    for (let k = 1; k <= 2; k++) {
      const om = 2 * Math.PI * k, sub = C.SUBGRID ? this.sub : null;
      for (let I = 0; I < nc; I++) {
        if (sub) {
          const zr = sub.Zr[k - 1][I], zi = sub.Zi[k - 1][I], yr = sub.FYr[k - 1][I], yi = sub.FYi[k - 1][I], ur = zr + C.SUB_K;
          dr[I] = A[I] * zr; di[I] = A[I] * zi;
          br[I] = A[I] * (ur * yr - zi * yi); bi[I] = A[I] * (ur * yi + zi * yr);
        } else {
          dr[I] = A[I] * C.B; di[I] = A[I] * om * cap[I];
          br[I] = A[I] * this.Fc[2 * k - 1][I]; bi[I] = A[I] * this.Fc[2 * k][I];
        }
      }
      if (X) for (let I = 0; I < nc; I++) { br[I] += X[2 * k - 1][I]; bi[I] += X[2 * k][I]; }
      if (mse) for (let I = 0; I < nc; I++) { br[I] += C.D_SEASON * Sx[2 * k - 1][I]; bi[I] += C.D_SEASON * Sx[2 * k][I]; }
      if (ah && AIRHEAT.SEASONS) bicgstab(cg, C.D_SEASON, dr, di, br, bi, this.Tc[2 * k - 1], this.Tc[2 * k], wsE, ah.a, maxIt, tol, false);
      else cocg(cg, C.D_SEASON, dr, di, br, bi, this.Tc[2 * k - 1], this.Tc[2 * k], wsE, maxIt, tol, false);
      yield;
    }
    this.fineTemperature();
    this.temperatureStats();
  }

  /**
   * After a cycle's six points, moist static energy's humidity: r = W/W_s at each point of the year, each
   * cell's held softly at 1 (past it the rain's cap carries the water on, and a cold surface's column holds
   * more than its own saturation), restricted to the energy balance's cells and relaxed by MSE_RELAX; the
   * surface's offset from the sea-level temperature (−LAPSE z on land, the gyres' anomaly at sea); and each
   * edge's moist factor from the state now, the next energy balance's start (`moistWeights`).
   */
  *latent() {
    const C = CLIMATE, n = this.grid.n, nc = this.coarse.n;
    if (!(C.MSE > 0)) { this.mseOn = false; return; }
    const f = this.scratch.f6, c = this.scratch.c5, sst = this.ocean ? this.ocean.fine.sst : null, lapse = C.LAPSE;
    const om = this.mseOn ? C.MSE_RELAX : 1;
    // Each fine cell's at the six points (humidCells, by chunk on the engine's pool where there is one), then each restricted.
    const H = this.humidF || (this.humidF = Array.from({ length: NP }, () => shared(Float64Array, n)));
    if (!this.sstZero && !sst) this.sstZero = shared(Float32Array, n);
    yield* parallel('humid', humidCells, { Tf: this.Tf, W: this.W, land: this.landMask, elev: this.elevPos, sst: sst || this.sstZero, lapse, out: H }, n);
    for (let p = 0; p < NP; p++) {
      const r = this.rc[p];
      restrict(this.T, H[p], c);
      for (let I = 0; I < nc; I++) r[I] += om * (c[I] - r[I]);
    }
    for (let i = 0; i < n; i++) f[i] = this.landMask[i] ? -lapse * this.elevPos[i] : (sst ? sst[i] : 0);
    restrict(this.T, f, this.dc);
    // The geopotential's share, MSE_Z (g/c_p − LAPSE) z, a static part of h: its diffusion is a fixed source.
    for (let i = 0; i < n; i++) f[i] = this.landMask[i] ? C.MSE_Z * (9.77 - lapse) * this.elevPos[i] : 0;
    restrict(this.T, f, c);
    const cg = this.coarse, w0 = this.wsD.w, zs = this.zs;
    for (let I = 0; I < nc; I++) { let v = 0; for (let t = cg.nbrOff[I], e = cg.nbrOff[I + 1]; t < e; t++) v += w0[t] * (c[cg.nbr[t]] - c[I]); zs[I] = v; }
    this.mseOn = true;
    this.moistWeights();
  }

  /**
   * Each edge's moist factor 1 + μ, μ its latent share (`latentShare`) of the mean over the year of
   * ∂(MSE r W_s)/∂T at its two cells (mI, each cell's) from the state Tc (W_s's growth stops past ±45 °C, wsat's bounds: the hot climates' guard), into the energy
   * balance's weights (wsM). μ only splits the latent part into an implicit piece and a lagged rest
   * (`latentSource`), which cancel at the fixed point; held for a cycle (the GPU's levels take it once).
   */
  moistWeights() {
    const C = CLIMATE, cg = this.coarse, nc = cg.n, Tc = this.Tc, rc = this.rc, dc = this.dc, trig = this.phaseTrig();
    const m = this.mI || (this.mI = new Float64Array(nc));
    for (let I = 0; I < nc; I++) {
      let s = 0;
      for (let p = 0; p < NP; p++) {
        const [c1, s1, c2, s2] = trig[p], Ts = Tc[0][I] + Tc[1][I] * c1 - Tc[2][I] * s1 + Tc[3][I] * c2 - Tc[4][I] * s2 + dc[I];
        if (Ts > -45 && Ts < 45) s += WA * C.MSE * rc[p][I] * wsat(Ts);
      }
      m[I] = s / NP;
    }
    const w0 = this.wsD.w, w = this.wsM.w, mu = this.mu, sh = this.lshare;
    for (let I = 0; I < nc; I++) for (let t = cg.nbrOff[I], e = cg.nbrOff[I + 1]; t < e; t++) {
      const J = cg.nbr[t];
      sh[t] = latentShare(0.5 * (cg.pos[3 * I + 2] + cg.pos[3 * J + 2]), C);
      mu[t] = sh[t] * 0.5 * (m[I] + m[J]);
      w[t] = w0[t] * (1 + mu[t]);
    }
  }

  /** The six points of the year's cosines and sines, [cos θ, sin θ, cos 2θ, sin 2θ] at θ = 2π (p + ½)/6. */
  phaseTrig() {
    return this.pTrig || (this.pTrig = Array.from({ length: NP }, (_, p) => { const th = 2 * Math.PI * (p + 0.5) / NP; return [Math.cos(th), Math.sin(th), Math.cos(2 * th), Math.sin(2 * th)]; }));
  }

  /**
   * Before each energy-balance step, from its state Tc: the latent part q = MSE r W_s(T + δ) at the six
   * points of the year, as harmonics, and its lagged source per harmonic, Sx = Σₑ w (s Δq − μ ΔT) over each
   * cell's edges, s the edge's latent share (the solve adds D Sx, or D_SEASON's; the annual mean's with the
   * geopotential's, zs): with the operator's D w (1 + μ) ΔT the transport is D w Δ(T + s q), exactly when the
   * step's state is its fixed point.
   */
  latentSource() {
    const cg = this.coarse, nc = cg.n, L = CLIMATE.MSE, Tc = this.Tc, rc = this.rc, dc = this.dc, trig = this.phaseTrig();
    const q = this.qc || (this.qc = [0, 1, 2, 3, 4].map(() => new Float64Array(nc)));
    const T0 = Tc[0], T1 = Tc[1], T2 = Tc[2], T3 = Tc[3], T4 = Tc[4];
    const q0 = q[0], q1 = q[1], q2 = q[2], q3 = q[3], q4 = q[4];
    const r0 = rc[0], r1 = rc[1], r2 = rc[2], r3 = rc[3], r4 = rc[4], r5 = rc[5];
    const c10 = trig[0][0], s10 = trig[0][1], c20 = trig[0][2], s20 = trig[0][3];
    const c11 = trig[1][0], s11 = trig[1][1], c21 = trig[1][2], s21 = trig[1][3];
    const c12 = trig[2][0], s12 = trig[2][1], c22 = trig[2][2], s22 = trig[2][3];
    const c13 = trig[3][0], s13 = trig[3][1], c23 = trig[3][2], s23 = trig[3][3];
    const c14 = trig[4][0], s14 = trig[4][1], c24 = trig[4][2], s24 = trig[4][3];
    const c15 = trig[5][0], s15 = trig[5][1], c25 = trig[5][2], s25 = trig[5][3];
    const invNP = 1 / NP, twoNP = 2 / NP;
    for (let I = 0; I < nc; I++) {
      const t0 = T0[I] + dc[I], t1 = T1[I], t2 = T2[I], t3 = T3[I], t4 = T4[I];
      const v0 = L * r0[I] * wsat(t0 + t1 * c10 - t2 * s10 + t3 * c20 - t4 * s20);
      const v1 = L * r1[I] * wsat(t0 + t1 * c11 - t2 * s11 + t3 * c21 - t4 * s21);
      const v2 = L * r2[I] * wsat(t0 + t1 * c12 - t2 * s12 + t3 * c22 - t4 * s22);
      const v3 = L * r3[I] * wsat(t0 + t1 * c13 - t2 * s13 + t3 * c23 - t4 * s23);
      const v4 = L * r4[I] * wsat(t0 + t1 * c14 - t2 * s14 + t3 * c24 - t4 * s24);
      const v5 = L * r5[I] * wsat(t0 + t1 * c15 - t2 * s15 + t3 * c25 - t4 * s25);
      q0[I] = (v0 + v1 + v2 + v3 + v4 + v5) * invNP;
      q1[I] = (v0 * c10 + v1 * c11 + v2 * c12 + v3 * c13 + v4 * c14 + v5 * c15) * twoNP;
      q2[I] = -(v0 * s10 + v1 * s11 + v2 * s12 + v3 * s13 + v4 * s14 + v5 * s15) * twoNP;
      q3[I] = (v0 * c20 + v1 * c21 + v2 * c22 + v3 * c23 + v4 * c24 + v5 * c25) * twoNP;
      q4[I] = -(v0 * s20 + v1 * s21 + v2 * s22 + v3 * s23 + v4 * s24 + v5 * s25) * twoNP;
    }
    const w0 = this.wsD.w, mu = this.mu, sh = this.lshare, off = cg.nbrOff, nbr = cg.nbr, zs = this.zs;
    const S0 = this.Sx[0], S1 = this.Sx[1], S2 = this.Sx[2], S3 = this.Sx[3], S4 = this.Sx[4];
    for (let I = 0; I < nc; I++) {
      let a0 = zs[I], a1 = 0, a2 = 0, a3 = 0, a4 = 0;
      const q0i = q0[I], q1i = q1[I], q2i = q2[I], q3i = q3[I], q4i = q4[I];
      const t0i = T0[I], t1i = T1[I], t2i = T2[I], t3i = T3[I], t4i = T4[I];
      for (let t = off[I], e = off[I + 1]; t < e; t++) {
        const J = nbr[t], w = w0[t], ws = w * sh[t], wm = w * mu[t];
        a0 += ws * (q0[J] - q0i) - wm * (T0[J] - t0i);
        a1 += ws * (q1[J] - q1i) - wm * (T1[J] - t1i);
        a2 += ws * (q2[J] - q2i) - wm * (T2[J] - t2i);
        a3 += ws * (q3[J] - q3i) - wm * (T3[J] - t3i);
        a4 += ws * (q4[J] - q4i) - wm * (T4[J] - t4i);
      }
      S0[I] = a0; S1[I] = a1; S2[I] = a2; S3[I] = a3; S4[I] = a4;
    }
  }

  /**
   * The sea's terms in the annual mean against the state T (coarse): its currents' heat and the deep's
   * uptake, summed (each `diag` and `rhs`, src/engine/seaheat.js and src/engine/deepsea.js), or null.
   */
  seaTerms(T) {
    const sh = this.seaHeat && this.seaHeat.terms(T) ? this.seaHeat : null, dp = this.deep && this.deep.terms(T) ? this.deep : null;
    if (!sh || !dp) return sh || dp;
    const nc = this.coarse.n, s = this.seaSum || (this.seaSum = { diag: new Float64Array(nc), rhs: new Float64Array(nc) });
    for (let I = 0; I < nc; I++) { s.diag[I] = sh.diag[I] + dp.diag[I]; s.rhs[I] = sh.rhs[I] + dp.rhs[I]; }
    return s;
  }

  /**
   * Mean surface temperature, and the ice line: the latitude whose polar cap has the area
   * colder than −10 °C in the annual mean (Budyko's criterion), per hemisphere.
   */
  temperatureStats() {
    const C = CLIMATE, g = this.grid, n = g.n;
    let sum = 0, capN = 0, capS = 0;
    for (let i = 0; i < n; i++) {
      const Ts = this.Tf[0][i] - C.LAPSE * this.elevPos[i];
      sum += Ts * g.area[i];
      if (Ts < -10) { if (this.lat[i] >= 0) capN += g.area[i]; else capS += g.area[i]; }
    }
    this.stats.meanT = sum / (4 * Math.PI);
    const edge = a => Math.asin(Math.max(0, Math.min(1, 1 - a / (2 * Math.PI)))) * 180 / Math.PI;
    this.stats.iceLat = 0.5 * (edge(capN) + edge(capS));
  }

  /**
   * The energy balance to its fixed point. Absorbed sunlight reads the temperature (snow, sea
   * ice, and sea ice's heat capacity), so each pass of `ebm` is one step T ← G(T). Plain steps
   * converge slowly or not at all: the annual mean's ice–albedo feedback contracts by ~0.5–0.9
   * a step, and the seasonal harmonics flip (successive changes correlate at about −1: the
   * sea ice's albedo and heat capacity overshoot), so at one step a cycle the seasons
   * alternated between two states ~0.4 K rms apart for as long as the climate ran. Anderson's
   * mixing (standard; Walker and Ni 2011) over the last EBM_DEPTH steps: each step starts from
   * G(T) less the combination of the last steps' changes in G that best cancels the residual
   * G(T) − T, in the norm of T's variance over the year and the globe. The memory carries over
   * from cycle to cycle while the residual is above EBM_TOL (the map changes a little between
   * cycles, as the cover and the rain move), so a warm cycle takes one step, two while the
   * climate is moving, and a settled climate plain steps; it restarts when a step grows the
   * residual (the map is nonlinear at the ice's edges, and a change of forcing moves it).
   * Cold, from a uniform 14 °C, six steps leave ~0.2 K (three plain steps left ~1.5 K).
   */
  *energyBalance() {
    const C = CLIMATE, cg = this.coarse, nc = cg.n, N = 5 * nc, m = C.EBM_DEPTH;
    const maxIt = this.warm && this.stats.settled ? C.EBM_MAX : C.EBM_MAX_COLD;
    // The norm's weights: area, and each harmonic's share of the year's variance.
    const ws = this.ebmWs || (this.ebmWs = {
      w: Float64Array.from({ length: N }, (_, j) => cg.area[j % nc] / (4 * Math.PI) * (j < nc ? 1 : 0.5)),
      x: new Float64Array(N), g: new Float64Array(N),
      hg: Array.from({ length: m + 1 }, () => new Float64Array(N)), hf: Array.from({ length: m + 1 }, () => new Float64Array(N)),
      dF: Array.from({ length: m }, () => new Float64Array(N)), dG: Array.from({ length: m }, () => new Float64Array(N)),
      hist: 0, last: Infinity,
    });
    const { w, x, g, hg, hf } = ws, Tc = this.Tc, f6 = this.scratch.f6;
    const dot = (a, b) => { let s = 0; for (let j = 0; j < N; j++) s += w[j] * a[j] * b[j]; return s; };
    // The next start from the memory: x = g − Σ γⱼ ΔGⱼ, γ minimizing |f − Σ γⱼ ΔFⱼ| (normal equations).
    const mix = () => {
      const q = ws.hist - 1, f = hf[q];
      x.set(hg[q]);
      if (q < 1) return;
      for (let j = 0; j < q; j++) {
        const a = ws.dF[j], b = ws.dG[j], F0 = hf[j], F1 = hf[j + 1], G0 = hg[j], G1 = hg[j + 1];
        for (let i = 0; i < N; i++) { a[i] = F1[i] - F0[i]; b[i] = G1[i] - G0[i]; }
      }
      const M = [], r = [];
      for (let j = 0; j < q; j++) { M.push([]); for (let k = 0; k < q; k++) M[j].push(dot(ws.dF[j], ws.dF[k])); r.push(dot(ws.dF[j], f)); }
      for (let j = 0; j < q; j++) M[j][j] = M[j][j] * (1 + 1e-6) + 1e-30;
      for (let c = 0; c < q; c++) for (let i = c + 1; i < q; i++) {
        const s = M[i][c] / M[c][c];
        for (let k = c; k < q; k++) M[i][k] -= s * M[c][k];
        r[i] -= s * r[c];
      }
      const gam = new Float64Array(q);
      for (let i = q - 1; i >= 0; i--) { let s = r[i]; for (let k = i + 1; k < q; k++) s -= M[i][k] * gam[k]; gam[i] = s / M[i][i]; }
      // The fit's own residual, |f − ΔF γ|² = |f|² − γ·r (for the unreduced r): where the memory
      // explains less than a fifth of the residual (it was laid down under a map that has since
      // moved: the orbit, CO₂, the geography) or γ is ill-conditioned, the plain step, and the
      // memory restarts from it.
      let fit = 0;
      for (let j = 0; j < q; j++) fit += gam[j] * dot(ws.dF[j], f);
      if (!gam.every(v => Math.abs(v) < 20) || fit < 0.2 * dot(f, f)) {
        hg[0].set(hg[q]); hf[0].set(f); ws.hist = 1;
        return;
      }
      for (let j = 0; j < q; j++) { const b = ws.dG[j], c = gam[j]; for (let i = 0; i < N; i++) x[i] -= c * b[i]; }
    };
    // On the GPU (src/gpu/ebm.js, the engine's): each step whole there, the coarse harmonics read back.
    const gpu = this.ebmGpu && C.SUBGRID ? this.ebmGpu : null;
    if (gpu) gpu.begin(this);
    const start = () => {
      for (let k = 0; k < 5; k++) Tc[k].set(x.subarray(k * nc, (k + 1) * nc));
      if (gpu) gpu.start(Tc); else this.fineTemperature();
    };
    // The memory's last pair stands for the state now when Tc is still its G (nothing has set the
    // state since): then start from its mix.
    if (!this.warm) ws.hist = 0;
    if (ws.hist > 0) {
      const G = hg[ws.hist - 1];
      for (let k = 0; k < 5 && ws.hist > 0; k++) { const t = Tc[k], o = k * nc; for (let I = 0; I < nc; I++) if (t[I] !== G[o + I]) { ws.hist = 0; break; } }
    }
    if (ws.hist > 1) { mix(); start(); } else for (let k = 0; k < 5; k++) x.set(Tc[k], k * nc);
    let cpuPa = null;
    if (!gpu) {
      cpuPa = this._cpuPa || (this._cpuPa = new Float32Array(4 * this.grid.n));
      const cpuPb = this._cpuPb || (this._cpuPb = new Float32Array(4 * this.grid.n));
      this.packAlbedo(cpuPa, cpuPb);
    }
    for (let it = 0; it < maxIt; it++) {
      yield* this.olrCorrection();
      if (this.mseOn) this.latentSource();
      if (gpu) {
        gpu.setSeaHeat(this.seaTerms(Tc[0]));
        gpu.setAirHeat(this.airHeat, Tc, this.mseOn ? this.Sx : null);
        yield gpu.step(Tc, this.warm);
      } else yield* this.ebm(cpuPa);
      this.olrMeasure();
      for (let k = 0; k < 5; k++) g.set(Tc[k], k * nc);
      // Remember (x, G(x)) as the residual f = G(x) − x and G(x), oldest first.
      if (ws.hist === m + 1) { hg.push(hg.shift()); hf.push(hf.shift()); ws.hist--; }
      const f = hf[ws.hist];
      for (let j = 0; j < N; j++) f[j] = g[j] - x[j];
      hg[ws.hist].set(g);
      const res = Math.sqrt(dot(f, f));
      this.stats.ebmSteps = it + 1; this.stats.ebmRes = res;
      // A step that grew the residual restarts the memory from itself.
      if (res > 2 * ws.last && ws.hist > 0) { hg[0].set(g); hf[0].set(f); ws.hist = 0; }
      ws.hist++; ws.last = res;
      if (res < C.EBM_TOL) { ws.hist = 0; ws.last = Infinity; break; }
      if (it === maxIt - 1) break;
      mix(); start();
      yield;
    }
    if (gpu) { yield gpu.readFine(this.Tf, this.snowAnn); this.temperatureStats(); }
  }

  /** Winds and rain at one point of the year. */
  *phase(p) {
    const n = this.grid.n;
    const T = this.scratch.f6;
    if (!this.carry) this.carry = shared(Float32Array, 3 * n);
    yield* this.phasePre(p, T, this.carry);
    yield* this.moisture(p, T, this.carry);
    if (this.clouds) yield* this.clouds.phaseSteps(p, T);
    if (this.dust) { yield; yield* this.dust.phaseSteps(p, T); }
  }

  /** Pre-moisture part of phase p: temperature, ITCZ, pressure and surface/carrying winds into T and carry. */
  *phasePre(p, T, carry) {
    const C = CLIMATE, g = this.grid, n = g.n;
    const tau = (p + 0.5) / NP, Tf = this.Tf;
    const zm = new Float64Array(90), za = new Float64Array(90), sstA = this.ocean ? this.ocean.fine.sst : null;
    const NB = 30, sec = new Float64Array(36 * NB), secQ = new Float64Array(36 * NB), secA = new Float64Array(36 * NB);   // ±30° in 2° bands
    const dse = this.dseF || (this.dseF = shared(Float64Array, n)), qv = this.qF || (this.qF = shared(Float64Array, n));
    if (!this.sstZero && !sstA) this.sstZero = shared(Float32Array, n);
    yield* parallel('phaseT', phaseCells, { tau, Tf, T, band: this.band, land: this.landMask, elev: this.elevPos, sst: sstA || this.sstZero, W: this.W[p], L: this.warm ? C.MSE : 0, Z: C.MSE_Z, LAPSE: C.LAPSE, dse, q: qv }, n);
    for (let i = 0; i < n; i++) {
      const b = this.band[i], a = g.area[i];
      zm[b] += T[i] * a; za[b] += a;
      if (b >= 30 && b < 60) { const k = this.sector[i] * NB + b - 30; sec[k] += dse[i] * a; secQ[k] += qv[i] * a; secA[k] += a; }
    }
    for (let b = 0; b < 90; b++) zm[b] = za[b] > 0 ? zm[b] / za[b] : 0;
    const sB = this.itczShare || (this.itczShare = Float64Array.from({ length: NB - 1 }, (_, b) => latentShare(Math.sin((-28 + 2 * b) * Math.PI / 180), C)));
    const Hh = this.itczH || (this.itczH = new Float64Array(NP * 36 * NB)), have = this.itczHave || (this.itczHave = new Uint8Array(NP));
    for (let s = 0; s < 36; s++) {
      const o = (p * 36 + s) * NB, k0 = s * NB, at = b => (secA[k0 + b] > 0 ? b : b < 15 ? b + 1 : b - 1);
      const Tb = b => sec[k0 + at(b)] / secA[k0 + at(b)], Qb = b => secQ[k0 + at(b)] / secA[k0 + at(b)];
      Hh[o + 15] = Tb(15);
      for (let b = 15, acc = 0; b < NB - 1; b++) { acc += sB[b] * (Qb(b + 1) - Qb(b)); Hh[o + b + 1] = Tb(b + 1) + acc; }
      for (let b = 15, acc = 0; b > 0; b--) { acc -= sB[b - 1] * (Qb(b) - Qb(b - 1)); Hh[o + b - 1] = Tb(b - 1) + acc; }
    }
    have[p] = 1;
    let nh = 0; for (let k = 0; k < NP; k++) nh += have[k];
    const kap = C.ITCZ_KAP;
    const itcz = new Float64Array(36), score = new Float64Array(30);
    for (let s = 0; s < 36; s++) {
      let best = -1e9, bb = 15;
      for (let b = 0; b < 30; b++) {
        const la = -29 + 2 * b, here = Hh[(p * 36 + s) * NB + b];
        let mean = 0; for (let k = 0; k < NP; k++) if (have[k]) mean += Hh[(k * 36 + s) * NB + b] / nh;
        score[b] = mean + kap * (here - mean) - C.ITCZ_PEN * (la / 14) * (la / 14);
        if (score[b] > best) { best = score[b]; bb = b; }
      }
      let lat = -29 + 2 * bb;
      if (C.ITCZ_SOFT > 0) {
        let sw = 0, sl = 0;
        for (let b = 0; b < 30; b++) { const w = Math.exp((score[b] - best) / C.ITCZ_SOFT); sw += w; sl += w * (-29 + 2 * b); }
        lat = sl / sw;
      }
      itcz[s] = lat * Math.PI / 180;
    }
    for (let pass = 0; pass < C.ITCZ_SMOOTH; pass++) {
      const t = itcz.slice();
      for (let s = 0; s < 36; s++) itcz[s] = 0.25 * t[(s + 35) % 36] + 0.5 * t[s] + 0.25 * t[(s + 1) % 36];
    }
    for (let s = 0; s < 36; s++) { itcz[s] = Math.max(-C.ITCZ_MAX, Math.min(C.ITCZ_MAX, itcz[s])); this.itcz[p * 36 + s] = itcz[s]; }
    const zAt = la => zonalAt(zm, la);
    const dT = Math.max(5, zAt(0) - 0.5 * (zAt(1.05) + zAt(-1.05)));
    const phiH = Math.max(0.2, Math.min(1.0, (C.HADLEY * Math.PI / 180) * Math.sqrt(dT / C.HADLEY_DT) * (7.292e-5 / C.OMEGA)));
    this.stats.hadley = phiH * 180 / Math.PI;
    yield;
    const anom = this.scratch.F[0], c5 = this.scratch.c5, c5b = this.scratch.c5b;
    yield* parallel('anom', anomCells, { T, lat: this.lat, zm: Array.from(zm), anom }, n);
    restrict(this.T, anom, c5);
    {
      const cg = this.coarse, w = this.ws.w;
      const passes = Math.round(6 * this.coarse.n / 10242);
      for (let pass = 0; pass < passes; pass++) {
        for (let I = 0; I < cg.n; I++) {
          let s = 0, ws = 0;
          for (let t = cg.nbrOff[I], e = cg.nbrOff[I + 1]; t < e; t++) { s += w[t] * c5[cg.nbr[t]]; ws += w[t]; }
          c5b[I] = 0.4 * c5[I] + 0.6 * s / ws;
        }
        c5.set(c5b);
      }
    }
    prolong(this.T, c5, anom);
    const pres = this.pres, G = (x, w) => Math.exp(-0.5 * (x / w) * (x / w));
    const polarHi = this.polarHi || (this.polarHi = toShared(Float64Array.from(this.lat, la => G(la - Math.PI / 2, 0.28) + G(la + Math.PI / 2, 0.28))));
    const consts = { ...C };
    yield* parallel('pressure', pressureCells, { lat: this.lat, secX: this.secX, landSmooth: this.landSmooth, polarHi, anom, itcz: Array.from(itcz), phiH, pres, C: consts }, n);
    this.presPhase[p].set(pres);
    if (!this.gp) this.gp = shared(Float64Array, 3 * n);
    const gv = { n, pos: g.pos, nbrOff: g.nbrOff, nbr: g.nbr, gw: g.gw };
    yield* parallel('wind', windCells, { g: gv, pres, omega: C.OMEGA, wind: this.windPhase[p], carry, gp: this.gp, C: consts }, n);
  }

  /** Submit phase p's moisture balance to the GPU (non-blocking, paired with gpu.finishFrom). */
  submitMoistureGpu(p, T, wind) {
    const C = CLIMATE, n = this.grid.n;
    const beta = this.betaPh[p], G = this.ground, gw = G && G.betaSlow ? G.weight : 0, gratio = gw > 0 ? G.betaRatio : null;
    const bf = this.betaF || (this.betaF = new Float32Array(n));
    if (this.landFlux()) {
      const ev = this.evapPh[p], lw = this.lakeWet, k = C.LAND_FLUX;
      for (let i = 0; i < n; i++) bf[i] = this.landMask[i] ? k * (1 - lw[i]) * ev[i] * (gw > 0 ? 1 - gw + gw * gratio[i] : 1) : 0;
    } else if (gw > 0) for (let i = 0; i < n; i++) bf[i] = beta[i] * (1 - gw + gw * gratio[i]); else bf.set(beta);
    return this.gpu.submitFrom(wind, T, bf, this.W[p], this.warm ? C.GPU_PASSES : 3 * C.GPU_PASSES, C.CONV_A, C.CONV_R0, C.RAIN_MAX, this.descent(wind), this.W[p]);
  }

  /** Whether the air takes land's evaporation from the ground (LAND_FLUX, once the ground has had a year). */
  landFlux() { return CLIMATE.LAND_FLUX > 0 && !!this.soilWarm; }

  /**
   * Each edge's share of KAPPA_W (the eddies' mixing of moisture): KW_TROP in the deep tropics,
   * rising to the whole between KW_LAT's latitudes, at the edge's mean latitude (kept until those move).
   */
  mixFactor() {
    const C = CLIMATE, g = this.grid, n = g.n, key = `${C.KW_TROP},${C.KW_LAT}`;
    if (this.kfKey === key) return this.kf;
    const kf = this.kf || (this.kf = new Float32Array(g.nbrOff[n])), l0 = C.KW_LAT[0] * Math.PI / 180, l1 = C.KW_LAT[1] * Math.PI / 180;
    for (let i = 0; i < n; i++) for (let t = g.nbrOff[i]; t < g.nbrOff[i + 1]; t++) {
      const la = 0.5 * (Math.abs(this.lat[i]) + Math.abs(this.lat[g.nbr[t]]));
      kf[t] = C.KW_TROP + (1 - C.KW_TROP) * ramp(la, l0, l1);
    }
    this.kfKey = key;
    return kf;
  }

  /** Each cell's descent (0–1) under the carrying wind (CLIMATE.SUB_V; see SUB_R0): its equatorward speed over SUB_V. */
  descent(wind) {
    const n = this.grid.n, e = this.eqw, sub = this.sinking, v0 = CLIMATE.SUB_V;
    for (let i = 0; i < n; i++) sub[i] = Math.min(1, Math.max(0, (wind[3 * i] * e[3 * i] + wind[3 * i + 1] * e[3 * i + 1] + wind[3 * i + 2] * e[3 * i + 2]) / v0));
    return sub;
  }

  /** The steady moisture balance at phase p, by fast sweeping. */
  *moisture(p, T, wind) {
    const C = CLIMATE, g = this.grid, n = g.n, nbrOff = g.nbrOff, nbr = g.nbr, tan = g.tan, ell = g.ell, dist = g.dist;
    const m = nbrOff[n], pmax = C.RAIN_MAX;
    if (this.gpu && this.gpu.solveFrom) {
      // On the GPU (src/gpu/moisture.js), packed there from the wind and the temperature, with
      // the cycle's geography (packed before its six points: `cycle`) and β's factor (the live ground's slow mean against the
      // closure's, by the year's live weight).
      const beta = this.betaPh[p], G = this.ground, gw = G && G.betaSlow ? G.weight : 0, gratio = gw > 0 ? G.betaRatio : null;
      const bf = this.betaF || (this.betaF = new Float32Array(n));
      if (this.landFlux()) {
        const ev = this.evapPh[p], lw = this.lakeWet, k = C.LAND_FLUX;
        for (let i = 0; i < n; i++) bf[i] = this.landMask[i] ? k * (1 - lw[i]) * ev[i] * (gw > 0 ? 1 - gw + gw * gratio[i] : 1) : 0;
      } else if (gw > 0) for (let i = 0; i < n; i++) bf[i] = beta[i] * (1 - gw + gw * gratio[i]); else bf.set(beta);
      yield this.gpu.solveFrom(wind, T, bf, this.W[p], this.Pph[p], this.warm ? C.GPU_PASSES : 3 * C.GPU_PASSES, C.CONV_A, C.CONV_R0, pmax, this.descent(wind), this.W[p]);
      return;
    }
    if (!this.edgeU) { this.edgeU = new Float32Array(m); this.coefA = new Float64Array(n); this.ws_ = new Float64Array(n); this.lam = new Float64Array(n); this.ecoef = new Float64Array(n); this.lflux = new Float64Array(n); }
    const un = this.edgeU, A = this.coefA, Ws = this.ws_, lam = this.lam, ec = this.ecoef, fl = this.lflux;
    const toKmDay = 86.4;
    // Edge-normal winds, and the divergence.
    const div = this.scratch.F[2];
    for (let i = 0; i < n; i++) {
      let dv = 0;
      for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) {
        const j = nbr[t];
        const u = 0.5 * ((wind[3 * i] + wind[3 * j]) * tan[3 * t] + (wind[3 * i + 1] + wind[3 * j + 1]) * tan[3 * t + 1] + (wind[3 * i + 2] + wind[3 * j + 2]) * tan[3 * t + 2]);
        un[t] = u;
        dv += u * ell[t];
      }
      div[i] = dv / g.area[i] / R_M;   // 1/s
    }
    const P = this.Pph[p], W = this.W[p];
    const areaKm = R_KM * R_KM, sub = this.descent(wind);
    const r0 = this.r0 || (this.r0 = new Float64Array(n));   // each cell's convective threshold: CONV_R0, raised by descent
    const cvf = this.cvf || (this.cvf = new Float64Array(n)); // and its convection's share by the surface's warmth
    // The live ground's slow mean of β against the closure's (src/engine/ground.js), by the year's live weight.
    const beta = this.betaPh[p], G = this.ground, gw = G && G.betaSlow ? G.weight : 0, gratio = gw > 0 ? G.betaRatio : null;
    for (let i = 0; i < n; i++) {
      const land = this.landMask[i];
      const Ts = land ? T[i] - C.LAPSE * this.elevPos[i] : Math.max(-1.8, T[i] + (this.ocean ? this.ocean.fine.sst[i] : 0));
      Ws[i] = wsat(Ts);
      const ux = wind[3 * i], uy = wind[3 * i + 1], uz = wind[3 * i + 2], speed = Math.sqrt(ux * ux + uy * uy + uz * uz);
      const lift = wind[3 * i] * this.upz[3 * i] + wind[3 * i + 1] * this.upz[3 * i + 1] + wind[3 * i + 2] * this.upz[3 * i + 2];
      const sink = Math.max(0, div[i]) / 3e-6;
      lam[i] = C.RAIN_BG * (0.25 + 0.75 * Math.exp(-sink - C.SUB_BG * sub[i])) * ramp(W[i] / Ws[i], C.BG_R1, C.BG_R2) + C.RAIN_ORO * Math.max(0, lift);
      r0[i] = C.CONV_R0 + C.SUB_R0 * sub[i];
      cvf[i] = ramp(Ts, C.CONV_T0, C.CONV_T1);
      let e = C.EVAP * (speed + 3) / 10;
      fl[i] = 0;
      if (land && this.landFlux()) {
        // The ground's own evaporation (its year's, at this point of the year: the water the soil
        // loses is the air's), off the land a lake doesn't cover; a lake's open water as the sea's.
        const lw = this.lakeWet[i];
        fl[i] = C.LAND_FLUX * (1 - lw) * this.evapPh[p][i] * (gw > 0 ? 1 - gw + gw * gratio[i] : 1);
        e = lw * e * (1 - (1 - C.LAKE_ICE) * ramp(-Ts, 0, 4.5));
      } else if (land) {
        // The soil's evaporative efficiency at this point of the year, and a lake's open water.
        // With the plants' cover: bare ground and grass at β, trees at √β (deeper roots).
        const b = beta[i] * (gw > 0 ? 1 - gw + gw * gratio[i] : 1), cv = this.cover;
        const bc = cv ? (VEG.E_BARE * Math.max(0, 1 - cv.ft[i] - cv.fg[i]) + cv.fg[i]) * b + VEG.E_TREE * cv.ft[i] * Math.sqrt(b) : b;
        const el = e * (cv ? C.LAND_EVAP_COVER : C.LAND_EVAP) * bc * ramp(Ts, -5, 5), lw = this.lakeWet[i];
        e = lw > 0 ? el + lw * (e * (1 - (1 - C.LAKE_ICE) * ramp(-Ts, 0, 4.5)) - el) : el;
      } else if (T[i] < -1.8) e *= 0.15;   // sea ice
      ec[i] = e;
      A[i] = g.area[i] * areaKm;
    }
    // Each cell solves a W + A P(W) = b, P convex in W, by Newton from its last value.
    const sweeps = this.warm ? C.SWEEPS : 4 * C.SWEEPS, ca = C.CONV_A, cr = C.CONV_R0, kap = C.KAPPA_W, kf = this.mixFactor();
    if (this.gpu) {
      // On the GPU (src/gpu/moisture.js): every cell at once, many times (the page's engine).
      const co = this.gpuCo || (this.gpuCo = new Float32Array(16 * n)), cin = new Float64Array(6);
      for (let i = 0; i < n; i++) {
        let a = 0;
        cin.fill(0);
        for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) {
          const k = t - nbrOff[i], L = ell[t] * R_KM * toKmDay, u = un[t], kd = kap * kf[t] * ell[t] / dist[t];
          if (u > 0) a += u * L; else cin[k] -= u * L;
          a += kd; cin[k] += kd;
        }
        const Ai = A[i], ws = Ws[i], o = 16 * i;
        a += Ai * (lam[i] + ec[i]);
        co[o] = cin[0]; co[o + 1] = cin[1]; co[o + 2] = cin[2]; co[o + 3] = cin[3];
        co[o + 4] = cin[4]; co[o + 5] = cin[5]; co[o + 6] = a; co[o + 7] = Ai * (ec[i] * ws + fl[i]);
        co[o + 8] = cvf[i] * Ai * ws / 60 * Math.exp(-ca * r0[i]); co[o + 9] = ca / ws; co[o + 10] = lam[i]; co[o + 11] = ws;
        co[o + 12] = Ai; co[o + 13] = Ai * pmax; co[o + 14] = r0[i]; co[o + 15] = cvf[i];
      }
      yield this.gpu.solve(co, W, this.warm ? C.GPU_PASSES : 4 * C.GPU_PASSES, ca, cr, pmax);
    } else {
      // Precompute static sweep coefficients once per phase: edge inflow+diffusion weight, diagonal a, base RHS, convective base & shift.
      if (!this.mA) {
        this.mA = new Float64Array(n); this.mB0 = new Float64Array(n); this.mK0 = new Float64Array(n); this.mAl = new Float64Array(n);
        this.mC0 = new Float64Array(n); this.mEdge = new Float64Array(m); this.mPmax = new Float64Array(n); this.mInvAcap = new Float64Array(n);
      }
      const mA = this.mA, mB0 = this.mB0, mK0 = this.mK0, mAl = this.mAl, mC0 = this.mC0, mEdge = this.mEdge, mPmax = this.mPmax, mInvAcap = this.mInvAcap;
      const rKmDay = R_KM * toKmDay;
      for (let i = 0; i < n; i++) {
        let a = 0;
        for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) {
          const L = ell[t] * rKmDay, u = un[t], kd = kap * kf[t] * ell[t] / dist[t];
          if (u > 0) { a += u * L + kd; mEdge[t] = kd; }
          else { a += kd; mEdge[t] = kd - u * L; }
        }
        const Ai = A[i], ws = Ws[i];
        a += Ai * (lam[i] + ec[i]);
        mA[i] = a;
        mB0[i] = Ai * (ec[i] * ws + fl[i]);
        mK0[i] = cvf[i] > 0 ? cvf[i] * Ai * ws * (1 / 60) : 0;
        mAl[i] = ca / ws;
        mC0[i] = ca * r0[i];
        mPmax[i] = Ai * pmax;
        mInvAcap[i] = 1 / Math.max(1e-9, a - Ai * lam[i]);
      }
      for (let s = 0, moved = 0, top = Math.max(sweeps, this.warm ? C.MOIST_MAX : 4 * C.MOIST_MAX); s < top; s++) {
        const ord = this.orders[s & 3];
        for (let k = 0; k < n; k++) {
          const i = ord[k];
          let b = mB0[i];
          for (let t = nbrOff[i], e = nbrOff[i + 1]; t < e; t++) b += mEdge[t] * W[nbr[t]];
          const a = mA[i], kb = mK0[i];
          let w = b / a;
          if (kb > 0) {
            const al = mAl[i], c0 = mC0[i];
            if (al * w - c0 > -14) {
              if (W[i] < w) w = W[i];
              let ex = 0;
              for (let it = 0; it < 4; it++) {
                ex = kb * fastExpM(al * w - c0);
                const step = (a * w + ex - b) / (a + al * ex);
                w -= step;
                if (step > -1e-3 && step < 1e-3) break;
              }
              ex = kb * fastExpM(al * w - c0);
              if (A[i] * lam[i] * w + ex > mPmax[i]) {
                const wc = (b - mPmax[i]) * mInvAcap[i];
                if (wc > w) w = wc;
              }
            } else if (lam[i] * w > pmax) {
              const wc = (b - mPmax[i]) * mInvAcap[i];
              if (wc > w) w = wc;
            }
          } else if (lam[i] * w > pmax) {
            const wc = (b - mPmax[i]) * mInvAcap[i];
            if (wc > w) w = wc;
          }
          if (w < 0) w = 0;
          const dw = (w > W[i] ? w - W[i] : W[i] - w) / Ws[i];
          if (dw > moved) moved = dw;
          W[i] = w;
        }
        this.stats.sweeps = s + 1;
        if (s % 4 === 3) {
          if (s + 1 >= sweeps && moved < C.MOIST_TOL) break;
          moved = 0;
          yield;
        }
      }
    }
    for (let i = 0; i < n; i++) {
      const w = W[i], ws = Ws[i];
      P[i] = Math.min(pmax, lam[i] * w + this.cvf[i] * ws / 60 * Math.exp(Math.min(40, ca * (w / ws - this.r0[i]))));
    }
  }

  /** Harmonics of rain, the months, and the zones, whole (`finishSteps`). */
  finish() { const it = this.finishSteps(); while (!it.next().done); }

  /**
   * Harmonics of rain, the months, and the zones, a slice of the cells at a time. The months'
   * and the six points' phases are the same for every cell, so their cosines are taken once.
   */
  *finishSteps() {
    // Monthly values, the zones, and runoff (finishCells, by chunk on the engine's pool where there is one).
    yield* parallel('finish', finishCells, this.finishArgs(), this.grid.n);
    yield* this.zonalSteps();
  }
  /** `finishCells`'s arguments: the six points' and the months' phases' cosines, taken once, and the year's spread. */
  finishArgs() {
    const ph = this.finishTrig || (this.finishTrig = (() => {
      const t = { c1: new Float64Array(NP), s1: new Float64Array(NP), c2: new Float64Array(NP), s2: new Float64Array(NP), mc: new Float64Array(12), ms: new Float64Array(12), mc2: new Float64Array(12), ms2: new Float64Array(12) };
      for (let p = 0; p < NP; p++) { const th = 2 * Math.PI * (p + 0.5) / NP; t.c1[p] = Math.cos(th); t.s1[p] = Math.sin(th); t.c2[p] = Math.cos(2 * th); t.s2[p] = Math.sin(2 * th); }
      for (let m = 0; m < 12; m++) {
        const tau = monthPhase(m), c = Math.cos(2 * Math.PI * tau), sv = Math.sin(2 * Math.PI * tau);
        t.mc[m] = c; t.ms[m] = sv; t.mc2[m] = c * c - sv * sv; t.ms2[m] = 2 * sv * c;
      }
      return t;
    })());
    const sp = this.year ? this.year.spreadFine() : null, trig = {};
    for (const k in ph) trig[k] = Array.from(ph[k]);
    return { Pph: this.Pph, Tf: this.Tf, P: this.Pf, z: this.zones, T12: this.T12, P12: this.P12, elev: this.elevPos, land: this.landMask, lat: this.lat, trig,
      sp: sp ? { T: sp.T, mem: sp.mem, land: sp.land } : null, C: { ...CLIMATE }, YEAR: this.year ? { ...YEAR } : null };
  }

  /**
   * The ground's periodic year under this cycle's months (by chunk of cells, on the engine's pool
   * where there is one, src/engine/kernels.js; warm from the last), then its runoff for the
   * landscape and the rivers, open water's balance for the lakes, and its evaporative efficiency
   * at each point of the year for the next cycle.
   */
  *groundYear() {
    const n = this.grid.n, s = this.soil, o = s.out, FC = SOIL.FC, CV = SOIL.COVER;
    potentialEvaporation(this.T12, this.PET12, this.landMask);
    const rs = yield* parallel('soilYear', soilYearCells, { soil: s.arrays(), T: this.T12, P: this.P12, PET: this.PET12, cold: !this.soilWarm, SOIL: { ...SOIL } }, n);
    let years = 0, cells = 0;
    for (const r of rs) { years += r.meanYears * r.cells; cells += r.cells; }
    this.soilWarm = true;
    this.stats.soilYears = cells ? years / cells : 0;
    // The aquifer beneath (src/engine/soil.js): over the years since the last cycle by the planet's
    // clock, at its balance until the climate has settled (the opening's lakes are held so too).
    const now = this.clock ? this.clock() : null, cs = this.stats, open = !(cs.settled && cs.cycles > cs.settled);
    s.aquiferStep(open || now === null || this.aqT == null ? Infinity : Math.max(0, now - this.aqT));
    this.aqT = now;
    const ph = this.monthPh || (this.monthPh = Array.from({ length: 12 }, (_, m) => Math.floor(((monthPhase(m) % 1) + 1) % 1 * NP) % NP));
    yield* parallel('groundTail', groundCells, { Smax: s.Smax, A: s.A, SWE: o.SWE, quick: o.quick, base: o.base, S: o.S, evap: o.evap, P12: this.P12, PET12: this.PET12, land: this.landMask,
      pAnn: this.pAnn, peAnn: this.peAnn, runoff: this.runoff, runoffM: this.runoffM, betaPh: this.betaPh, evapPh: this.evapPh, ph: Array.from(ph), FC, CV, AQ: { F_AQ: SOIL.F_AQ, TAU_A: SOIL.TAU_A } }, n);
    if (this.land) this.land.runoff.set(this.runoff);
  }

  /** Zonal means for Fig. 3: by 2° band, annual T and its monthly range, rain; the ITCZ's range; Hadley edges. */
  zonalStats() { const it = this.zonalSteps(); while (!it.next().done); }
  /** `zonalStats` a slice of the cells at a time. */
  *zonalSteps(slice = Math.ceil(this.grid.n / 4)) {
    const g = this.grid, n = g.n;
    const T = new Float64Array(90), Tlo = new Float64Array(90), Thi = new Float64Array(90), P = new Float64Array(90), Pl = new Float64Array(90), La = new Float64Array(90);
    const Tm = new Float64Array(90 * 12), Tf = this.Tf, lapse = CLIMATE.LAPSE;
    const ph = this.finishTrig;
    const mc = ph ? ph.mc : Array.from({ length: 12 }, (_, m) => Math.cos(2 * Math.PI * monthPhase(m)));
    const ms = ph ? ph.ms : Array.from({ length: 12 }, (_, m) => Math.sin(2 * Math.PI * monthPhase(m)));
    const mc2 = ph ? ph.mc2 : Array.from({ length: 12 }, (_, m) => mc[m] * mc[m] - ms[m] * ms[m]);
    const ms2 = ph ? ph.ms2 : Array.from({ length: 12 }, (_, m) => 2 * ms[m] * mc[m]);
    const T0 = Tf[0], T1 = Tf[1], T2 = Tf[2], T3 = Tf[3], T4 = Tf[4], P0 = this.Pf[0];
    const band = this.band, area = g.area, elev = this.elevPos, landMask = this.landMask;
    let pm = 0, lsum = 0, land = 0;
    for (let i = 0; i < n; i++) {
      if (i > 0 && i % slice === 0) yield;
      const b = band[i], a = area[i], t0 = T0[i] - lapse * elev[i], t1 = T1[i], t2 = T2[i], t3 = T3[i], t4 = T4[i];
      const bo = b * 12;
      for (let m = 0; m < 12; m++) Tm[bo + m] += a * (t0 + t1 * mc[m] - t2 * ms[m] + t3 * mc2[m] - t4 * ms2[m]);
      const p0i = P0[i], pa = a * p0i, paY = pa * 365.25;
      P[b] += paY; pm += pa;
      if (landMask[i]) { Pl[b] += paY; La[b] += a; lsum += pa; land += a; }
    }
    for (let b = 0; b < 90; b++) {
      const A = this.bandArea[b] || 1, bo = b * 12;
      let s = 0, lo = 1e9, hi = -1e9;
      for (let m = 0; m < 12; m++) { const v = Tm[bo + m] / A; s += v; if (v < lo) lo = v; if (v > hi) hi = v; }
      T[b] = s / 12; Tlo[b] = lo; Thi[b] = hi; P[b] /= A; Pl[b] = La[b] > 0 ? Pl[b] / La[b] : NaN;
    }
    let ilo = 1, ihi = -1;
    for (let p = 0; p < NP; p++) {
      let s = 0;
      for (let k = 0; k < 36; k++) s += this.itcz[p * 36 + k];
      s /= 36;
      if (s < ilo) ilo = s; if (s > ihi) ihi = s;
    }
    this.zonal = { T, Tlo, Thi, P, Pland: Pl, itczLo: ilo * 180 / Math.PI, itczHi: ihi * 180 / Math.PI, hadley: this.stats.hadley };
    this.stats.meanP = pm / (4 * Math.PI) * 365.25;
    this.stats.landP = land > 0 ? lsum / land * 365.25 : 0;
  }

  /** One full cycle: geography, energy balance, six points of the year, then rain and zones. */
  *cycle() {
    this.co2Seen = CLIMATE.CO2;
    this.geography();
    yield;
    if (this.seaHeat) yield* this.seaHeat.solveSteps();   // the overturning's flows when the sea has moved (src/engine/seaheat.js)
    if (this.deep) this.deep.begin();
    yield* this.energyBalance();
    if (this.deep) this.deep.end();
    // The moisture's geography on the GPU, once for the six points (it was packed at each: ~3 ms).
    if (this.gpu && this.gpu.submitFrom) {
      this.gpu.setGeography(this, CLIMATE, VEG);
      const n = this.grid.n;
      const Tbuf = this._pipeT || (this._pipeT = [this.scratch.f6, shared(Float64Array, n)]);
      const Cbuf = this._pipeC || (this._pipeC = [this.carry || (this.carry = shared(Float32Array, 3 * n)), shared(Float32Array, 3 * n)]);
      yield* this.phasePre(0, Tbuf[0], Cbuf[0]);
      let prom = this.submitMoistureGpu(0, Tbuf[0], Cbuf[0]);
      for (let p = 0; p < NP; p++) {
        const cur = p & 1, nxt = (p + 1) & 1;
        // Overlap CPU phasePre(p+1) with GPU moisture(p) when p === 0; for p > 0, phasePre(p) already ran!
        if (p + 1 < NP) yield* this.phasePre(p + 1, Tbuf[nxt], Cbuf[nxt]);
        yield this.gpu.finishFrom(prom, this.W[p], this.Pph[p]);
        if (p + 1 < NP) prom = this.submitMoistureGpu(p + 1, Tbuf[nxt], Cbuf[nxt]);
        this.carry = Cbuf[cur];
        if (this.clouds) yield* this.clouds.phaseSteps(p, Tbuf[cur]);
        if (this.dust) { yield; yield* this.dust.phaseSteps(p, Tbuf[cur]); }
      }
      this.carry = Cbuf[0];
    } else {
      if (this.gpu && this.gpu.solveFrom) this.gpu.setGeography(this, CLIMATE, VEG);
      for (let p = 0; p < NP; p++) yield* this.phase(p);
    }
    yield* this.latent();   // moist static energy's humidity, for the next energy balance
    // The year's winds carry the air's heat in the next cycle's energy balance (src/engine/airheat.js).
    if (this.airHeat) yield* this.airHeat.windSteps();
    // The gyres after the winds they're driven by (before them, the first cycle's saw none), and
    // the sea's heat transport after both (src/engine/seaheat.js).
    if (this.ocean) yield* this.ocean.solve();
    if (this.seaHeat) yield* this.seaHeat.flowSteps();
    yield* this.finishSteps();
    if (this.dust) { yield* this.dust.solve(); yield; }
    yield* this.groundYear();
    this.warm = true;
    // Settling: two cycles running that moved the mean temperature and rain (global and on
    // land) less than SETTLE_T and SETTLE_P a cycle, over two cycles so their alternation cancels
    // (the opening's references wait for it).
    const C = CLIMATE, s = this.stats, h = this.means || (this.means = []);
    h.push({ T: s.meanT, P: s.meanP, L: s.landP });
    if (h.length > 3) h.shift();
    if (h.length === 3) {
      const q = h[0];
      s.dT = (s.meanT - q.T) / 2; s.dP = (s.meanP / q.P - 1) / 2; s.dPland = (s.landP / Math.max(1e-9, q.L) - 1) / 2;
      const near = Math.abs(s.dT) < C.SETTLE_T && Math.abs(s.dP) < C.SETTLE_P && Math.abs(s.dPland) < C.SETTLE_P;
      this.calm = near ? (this.calm || 0) + 1 : 0;
    }
    s.cycles++;
    if (!s.settled && (this.calm >= 2 || s.cycles >= C.SETTLE_MAX)) s.settled = s.cycles;
    this.version++;
  }

  /** Work for at most `ms` milliseconds; returns true when a cycle completed. */
  work(ms) {
    const t0 = performance.now();
    let done = false;
    while (performance.now() - t0 < ms) {
      if (!this.it) this.it = this.cycle();
      const r = this.it.next();
      if (r.done) { this.it = null; done = true; if (this.idle) break; }
    }
    return done;
  }

  /** Run whole cycles, awaiting the GPU's work where the climate has it (`gpu`). */
  async solveAsync(cycles = 1) {
    for (let c = 0; c < cycles; c++) {
      const it = this.cycle();
      for (let r = it.next(); !r.done; r = it.next()) if (r.value && r.value.then) await r.value;
    }
  }

  /** Headless: run whole cycles. */
  solve(cycles = 1) {
    for (let c = 0; c < cycles; c++) { const it = this.cycle(); while (!it.next().done); }
    this.it = null;
  }
}
