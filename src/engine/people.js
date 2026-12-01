// People, from the first hominins to the takeoff and the ending (docs/MODEL.md). It reads a planet's fields (src/engine/peoplelink.js,
// `fieldsOf`): held fixed on a cached opening (tools/people/planet.mjs), or re-read from a live
// Planet after each climate cycle and written back to it through the planet's own inputs (the
// page: src/engine/people-worker.js beside the engine's worker; headless: tools/people/couple.mjs).
// Marks: standard, synthesis, speculation.
//
// One loop (Kremer's, standard; Kremer 1993, from memory): minds make ideas, ideas raise what the
// land carries, and what it carries makes minds. v1 splits the factors where a split brings its own
// dynamics and lands on a layer the planet has, each switched on by era:
//
//   knowledge   z, in e-folds of productivity, per cell, in two domains:
//             production (`zc`, techniques: every yield and its thresholds, cold, boats, trade's
//             reach, industry and the economy) and learning (`zl`, writing, numeracy, science:
//             contact, copying's pace, research's yield), bound together only by production's
//             epistemic base: its ideas fall away once it runs D_BASE ahead of learning (Mokyr's
//             argument). Learning is where the elite's and the cities' ideas lean (TILT; an elite's
//             minds R_ELITE a commoner's: ideas by class, batch 3f). Ideas come from the minds a cell
//             can learn from, M (the collective brain: Henrich 2004, from memory), at A M^ψ a year
//             (harder to find as knowledge grows: the agrarian world's tinkering × e^{−BETA_A (z_L − Z_BA)}
//             until learning passes Z_UP and science lifts it, then BETA_R past industry),
//             and are lost at λ z (imperfect copying; Tasmania's loss over ~10 kyr sets λ), less
//             where a cell's works keep them (`works`: monuments, writing, schools; the land's
//             works, terraces, water control, granaries and roads, are the cities' labour sent back to
//             the land that feeds them, and the terraces and water control the farmers' own slack
//             season's too, Boserup's, `stocks`, with the canals' salt). A is
//             Kremer's constant (von Foerster's C = 1/(θA)). With ψ = 1 and a capacity ∝ e^{θz}, the loop's population runs as
//             1/(t* − t), von Foerster's hyperbola (standard algebra). Below a threshold the loop
//             has a low fixed point (a saddle-node's: A M₀ θ e > λ is where it vanishes, synthesis),
//             so a people "tips" when the minds within its reach pass ~λ/(Aθe), about a million.
//   minds     M: people pass ideas over a contact length ℓ, which the species' clock and knowledge
//             lengthen (ℓ = ℓ_S(t) e^{z/Z_L}: one clock for everyone, `reachL`, speculation), within
//             the connected body they live in (land peopled at
//             MIND_REL of the inhabited world's mean density, and with boats narrow seas): M = N_C
//             (1 − e^{−πℓ²ρ/N_C}), the local minds' density ρ over a disc of radius ℓ, saturating at
//             the body's total N_C (synthesis). The threshold rises with the world: a forager world is
//             one body, a farming world's sparse margins (the Arctic, the deserts) part it, so the
//             Americas and Australia keep Kremer's lag. Minds are people × research intensity (rising
//             with income); AI's research minds join them through the task CES below. Knowledge is
//             also copied from neighbours who know more, as often as people meet (each side's
//             density against RHO_COPY).
//   people    a density per cell. Births and deaths (`demography`): deaths by food per person
//             (hunger below subsistence, disease at density), cut by medicine as industrial income
//             rises and, past industry's own places, as learning brings it once the frontier has it
//             (`modern`: the post-war shock); births fall
//             with industrial income only; so mortality falls before fertility
//             (the demographic transition's stages, standard; Earth's rates from memory). Each
//             cell's pyramid of five-year cohorts rides its total (src/engine/cohorts.js): its old
//             people's deaths are the cell's aging, its working ages the economy's workers. The cell's
//             total is solved exactly against its capacity. Spread down one potential (batch 3d), crowding
//             against real income N/(K + goods), rather than density (toward the ideal free distribution:
//             Fretwell and Lucas, from memory): before industry food a person, which on even capacity is
//             Fisher–KPP (standard: a front at ~2√(rD), less Bramson's delay), with slope and the
//             capacity's zero as barriers; with industry goods too. Into a schooled place across a border ×
//             1 − (1 − B_MIG) × its schooling (passports and quotas); between peoples × (1 + K_CHAIN
//             likeness)/(1 + K_CHAIN) (chains); from a place × its weight of those of an age to migrate
//             against its stable pyramid's at its own births and growth (the emigration hump: a cohort's
//             bulge; Hatton and Williamson, from memory); war's toll F_FLEE refugees, housed by the land
//             neighbours' room, carrying who they are but not their state (`flee`). The sea is crossed by voyages: an empty
//             shore is settled by a founding party, an event whose chance falls as e^{−km/reach}
//             (rafts from the start, boats with knowledge; `voyages`), the flux only between coasts
//             both settled; every crossing to 6 sea cells, past that each group of landmasses its
//             nearest other's (`graph`). Across the open ocean, settlers by sail and steam
//             between markets (round 2, `settlers`): each oceanic pair relaxed exactly toward equal
//             crowding at R_SET × navigation's or steam's share × e^{−cost/reach} × survival among the destination's pathogens × chains ×
//             borders, D_PASS dying a year at sea, landing by the open room, carrying their state.
//   food      K = area × cold limit(z) × [(1 − f) max(b_L meat P_F(z) e^{K_G g}, herd) + b_S F P_F e^{K_G g}
//             + Y(f) s P_A(z) CO₂ / sick]: foraging's base density on land b_L from the accessible
//             NPP and water, its productivity P_F capped at CAP_F (the wild food, a flow), its large
//             game (`meat`, a stock hunted down where people arrive, src/engine/people.js `stocks`);
//             the water's b_S, the fishers', from the coast's export production, a lakeshore's lake's and
//             a river's floodplain, its fish F a stock that industry's fleets draw down; herders on the land the plough can't use, held by the leaner of
//             their summer and winter pastures within a season's move (`rates`) and by their herd
//             (`herds`, below); farming's fields Y(f) take a
//             river's floodplain first (watered, renewed by its floods, cropped as often as the
//             growing season's degree-days allow), then the land water control waters (a river's
//             canals, the wet season's surplus held in bunds and tanks, the wells on the aquifer:
//             cropped as the floodplain is, `water`; a river's water what reaches the cell past the canals
//             upstream, `canals`), then the paddies (the wet season's crop in bunded,
//             puddled fields on the flat land its surplus ponds, where that season is warm, cropped every
//             year at Y_PAD on a soil its pond keeps: works, as far as the crops farmed carry the paddy
//             from their origin's wetland, `padRoom`), and then the uplands (rain-fed, cropped only as
//             far as the rain hasn't leached the soil and dust, fresh rock and the land's own floor (B_FERT) haven't renewed it: the
//             rest lies fallow, until industry's fertilizer; and as deep as the regolith,
//             `soilYield`); P_A capped by the organic
//             economy (Wrigley, from memory) until industry's energy lifts it; f the farmed share,
//             at most the arable land (a growing period long enough, flat enough, unfrozen; the cold
//             grasslands' sod turned only by industry's ploughs); s the package's suitability, bred
//             toward the place; the warm, wet tropics' diseases among farmers until medicine; CO₂'s
//             fertilization (`rates`, `capAt`). × heat by place (batch 3e, `heat`): the hottest month's
//             wet bulb (Stull's fit, from its mean temperature, the column's humidity at the year's warmest
//             point and, on the cached planet, the warming × A_LAND) takes outdoor work, 1 − L_HEAT
//             σ((T_w − TW_LAB)/W_LAB) (Dunne and others 2013, from memory), and past TW_MAX the land is
//             unlivable outdoors (Sherwood and Huber 2010), but for those who can buy cooling (industry ×
//             (1 − e^{−y/Y_COOL})), whose power, W_COOL a person by the cooling degree-days, is bought as
//             food is; heat's deaths D_HEAT × the hottest month's expected excess over TW_D, × e^{−y/Y_COOL}.
//             Each way's food, and industry's output, × its elite's organizing of it (coordination, batch
//             3f: Y = A E^μ L^{1−μ} against its best, src/engine/classes.js `coord`).
//   soil      a renewable stock: the regolith h, made by Heimsath's production and stripped by the
//             rivers and by tillage; within a cell the land is ranked (deep, flat bottoms first),
//             so the fields hold h̄ (1 − ln f) less a deficit of their own, and their tillage is
//             E_TILL ((1 − f) ln(1 − f) + f)(s̄/S_REF) e^{−(z − Z_FARM)/Z_CONS} (10–100× the
//             geological rate on slopes, Montgomery 2007, from memory; conservation with knowledge,
//             synthesis), stepped exactly (`regolithStep`): held here on the cached planet, the
//             planet's own regolith when live.
//   stores    working capital's one distinct role: a harvest spread (a year's rain and warmth
//             spread on the planet, `harvestSigma`: less by rivers, pooled by trade over each
//             market's supply basket along the routes, src/engine/routes.js) against granaries of up to S_MAX years' food, famine's expected deaths in the
//             demography; where the dial resolves the year, the planet's own years in place of
//             the spread (`addYears`: a drought or a volcanic winter is a famine where it fell);
//             and the seed kept for the next sowing (1/R of the harvest, R rising with knowledge).
//   seasons   the hungry season: each cell's harvest calendar from its twelve months (`calendar`:
//             seasons of growing months, a crop each M_CROP months as the warmth allows, roots dug
//             as needed where the year never cools), the store losing its grain over the longest
//             gap between harvests (faster with warmth, slower with knowledge), the crops' rain spread
//             over the months they grow (several crops pool it), and the granary's room past the
//             season's need kept against bad years (`reserve`).
//   herds     animals domesticated at a farming origin from the large game still standing about it
//             (so a fauna hunted out leaves its farmers none: Diamond's argument, from memory),
//             carried with the crops and passed by contact; each cell's herd a stock, its share of
//             what the land keeps, logistic less die-offs in bad years (a dry year; a cold one where
//             the winter is snowbound: the dzud); herders' food, and mixed farming's manure (less
//             fallow) and traction (the organic ceiling lifted), less in the trypanosomes' tropics.
//   farming   an origin hazard where people are settled near foraging's ceiling, know enough
//             (z ≥ Z_FARM) and have domesticates (the zones' seasonally dry climates: after Blumler
//             via Diamond, from memory), as far as no crops at hand suit the place; packages (each
//             its origin's climate) spread by contact and are taken up where they suit better,
//             farmers breeding them toward each place over T_ADAPT (`suit`, `suitHere`).
//   industry  starts where z passes Z_IND, and learning Z_UP (the upper tail), near coal and ore (the fossil map seeded on the opening's
//             lowland basins and shelves, a9, 2026-11-15; the ore map on its arcs, old crust and
//             cut relief, `oreMap`), then spreads by contact at up to IND_PACE times its own pace,
//             slowly across borders and between peoples until schooling comes (`apart`); medicine and
//             industry's fertilizer reach farther, with learning (`modern`). One world economy
//             (`industrialStep`): Y = Ã K^α L^{1−α} (standard forms; α ⅓), Ã the places' sum
//             (`placeShares`: each makes fc A(z) of its own bundle, so capital and work standing apart,
//             or badly organized, lose output), each market's held to the energy it gets (a CES of low
//             elasticity against the capital–labour bundle, the intensity falling with z, energy's
//             cost share too: heavy industry's falling); saving by class (S_CAP of capital's income, AI's
//             work among it, S_WAGE of the rest: Kaldor's, from memory); fixed capital (δ 4%/yr), energy
//             capital for fossil carbon (its return falling as it's drawn down), surface renewables
//             (soft-capped at F_SUN of absorbed sunlight), fusion and space solar, and compute (δ 25%/yr);
//             investment to energy first, then among fixed capital, compute and robots by their marginal
//             products, each part only as far as its return covers its cost (the step's share solved
//             in-step; fixed capital's at the places' efficient allocation, where new capital goes); building needs materials, whose energy follows the grades down (Lasky's rule,
//             Skinner's barrier; from memory), or asteroids'. Energy by market (batch 4.5, the routes'
//             markets, `markets`): its fossil plants run on fuel the steam layer brings, losing by the
//             freight (`fuel`: an iceberg cost from the cheapest source), and on its neighbours'
//             mine-mouth power by the grid; surface solar reaches a market by its grid, space solar
//             (beamed) and fusion (built at the loads) every market. Each market's energy price is its
//             marginal product (no market to clear). Each place takes its market's output by its own o (`regional`, batch 2b), less
//             its fuel's rent R_FOS to the sources it draws on, its ore's freight and R_ORE rent to its
//             mines; N_TAX of each place's output to its states' capitals; each state's saving invested
//             across its own places where it earns; capital's claim all but labour's share of the
//             bundle's (the factory's claim). Industry's works are each place's own (batch 3f, `wi`:
//             factories, railways, the grid, power plants, datacenters, robots), worn where they stand
//             and broken where war is fought; a state builds the land's works where it has industry,
//             then railways toward their room (W_RAIL a km² where people are dense enough), the grid
//             toward its (W_GRID a W drawn, once electrification comes), then factories where the
//             bundle earns most at its market's energy and ore; fossil plants are built by market where
//             their power pays, datacenters the more where it's cheap; steam by land runs on the
//             railways (src/engine/routes.js), and the factories and datacenters are drawn where they stand.
//   AI        capital that does labour (synthesis on Aghion, Jones and Jones; Davidson; from memory):
//             compute × χ(z) labour-equivalents (rising e-fold per unit of z to X_MAX, speculation),
//             drawing power. Capability follows effective compute (`capability`: the stock × its
//             efficiency e^{θ_C z}): the automatable shares of cognitive tasks β_c and of physical
//             tasks β_p (GAP_P orders further) are logistics across the FLOP gap, so investing in
//             compute buys capability as well as workers. Physical work needs bodies: robots are
//             capital (`labour`), built by marginal product, worn, powered, cheaper with knowledge.
//             Within each task group AI and people substitute until AI fills the automatable
//             tasks, then the tasks combine at σ (`taskLabor`); cognitive against physical at σ_G
//             (`groupCES`): σ < 1 bounds output by what isn't automated or embodied (Baumol).
//             Research is cognitive, and runs on its own compute: R&D's share of output (S_RD),
//             spent on compute as far as AI can do research, and research's share Q_R of AI's
//             compute (labs train and research beside deploying); ideas have no market return, so
//             production's compute alone would leave research to people. By polity (batch 4.5,
//             `aiGroups`, `labourG`; speculation): each polity runs the best model it can get on the
//             chips it holds, the better of its own training run (its compute at its researchers'
//             learning) and the models held where its labs stand (per cell, so conquest carries them),
//             which leak toward the leader's by likeness less the leader's closure (by default from the
//             rival's threat, its unlikeness and the leader's margin in years); a group's AI research makes its
//             share of the world's algorithmic advance again in its labs (`aiAfter`: self-improvement, each
//             group's, so a lead compounds), and the machines' work counts in its arms; and chips are withheld
//             from rivals alike; AI's work is traded as a service, so the tasks are the world's, done at
//             the automatable shares the groups' AI work weighs, and its earnings go to the places where
//             its machines stand.
//   heat      surface and space solar are heat-neutral on Earth to first order; fossil carbon and
//             fusion add heat, together within Earth's heat budget: people's HEAT_MAX W/m², then the
//             ending's as AI comes to run things. Sulfate from coal cools, scrubbed as knowledge grows.
//   endings   drawn by chance at early takeoff on two axes (a9): aligned, misaligned or paused, and
//             Earth preserved or sacrificed. Paused (3a, 3b; speculation): frontier capability is held
//             where the draw finds it by agreement, so the hyperbola breaks and the run goes on; 3a
//             leaves the climate to the economy, 3b phases fossil carbon out and draws CO₂ back by
//             people's own capture. Sacrificed, Earth is a radiator and the oceans boil past the runaway's
//             forcing; preserved, industry goes off-world, CO₂ is drawn down, sulfate holds the
//             forcing at none and farms return. Misaligned, humans' control and their births follow
//             AI's share of the work down; aligned, people leave for space as Earth fails or by
//             choice. Food is bought with energy for those the land can't feed (speculation all).
//   cities    `places`, `foodshed`, `feed`: farmers' urban share of their food (as their people work the
//             fields: x^{1 − LAND_SH} of it where they're x of their usual hands), U_SPEND of their land
//             elites' take (Cantillon's landlords spending their rents in the towns, batch 3f), and
//             industry's, sent along the routes to cities that grow by their sites and their size, less what
//             the carriers eat; the people follow the food, and die faster in cities until
//             sanitation; the cities' sizes weigh their dwellers' minds (urban scaling, the world's
//             minds kept). Industry's machines on its workers' footprint (drawn).
//   origin    the first people (Homo sapiens, ~215 kyr before the dial runs out on Earth) at the heart
//             of the broadest tree–grass mosaic on the landmass that can hold the most of them, summed
//             over R_ORIGIN (speculation). The archaic peoples before them (batch 4c, `archaics`) live on
//             the home world-island (`home`) at a fixed knowledge, sharing the land's food with the
//             first people by their capacities and passing into them by contact; the game is wary
//             where they lived.
//
// Units: years, km, people, z in e-folds; output in subsistence-years a year (sy/yr, a person's
// subsistence a year), capital in sy; energy in W; carbon in Pg C.
import { NZ } from './climate.js';
import { miami, VEG } from './vegetation.js';
import { regolithStep } from './regolith.js';
import { SOIL } from './soil.js';
import { WORLDS } from './worlds.js';
import { OUR_SYSTEM, quarryName } from './solar.js';
export { WORLDS };
import { stream } from '../rng.js';
import { buildGrid } from '../grid/icosphere.js';
import { makeTransfer, prolong } from '../grid/transfer.js';
import { Year, YEAR } from './year.js';
import { Routes, sized } from './routes.js';
import { Peoples, wrap } from './peoples.js';
import { Polities, KP as KPOL } from './polities.js';
import { Classes } from './classes.js';
import { Pathogens } from './pathogens.js';
import { COHORTS, MIG, stableMig, stable, stableLookup, stepPyramid, stepTables, ageClock, settle, reference } from './cohorts.js';
import { fastExpNeg, fastSig, fastPartialG } from './fastmath.js';

export const PEOPLE = {
  // Habitat (synthesis)
  B0: 0.025, NPP_REF: 0.4,         // foragers per km² at NPP_REF kg C m⁻² yr⁻¹ of accessible NPP (Binford's order, from memory; 0.03 before the lakes and rivers fed fishers, the world's foraging held where it was: the water's share of it 7% → 23%, as fishing's of warm-climate foragers' food is about a fifth, Marlowe 2005, from memory)
  // The water's people, its fishers (synthesis): a cell's water feeds up to B_SEA a km², half that where
  // its productivity is one: its coast's sea's export production over PS_REF g C m⁻² yr⁻¹ (the coasts'
  // median on today's Earth and the seeded planets, ~12–14; upwelling coasts and river mouths ~30), so a
  // desert coast on an upwelling (Peru's, Namibia's) feeds people the land can't; plus F_LAKE × a
  // lakeshore's lake's on the same scale (src/engine/peoplelink.js, `lakeEx`); plus F_RIV × a river's
  // floodplain share (as the fields', its valley floor or its floods' reach, `floodplain`: a tenth of it feeds as a median
  // coast; floodplain fisheries, the Amazon's várzea and the Mekong's, yield by the flooded area,
  // Welcomme's rule, from memory) × Q/(Q + Q_RIVER), so a wadi's trickle feeds no fishers (by √Q alone
  // every desert's streams did). Aquatic food is what let foragers live densely and stay put (Binford
  // 2001; Kelly; the Northwest Coast's salmon rivers, the Green Sahara's lake and Nile harpoon fishers,
  // Sutton 1974: all from memory). B_SEA kept the coasts' mean at the flat bonus (half of b) the sea's
  // term replaced: the sea's food moved toward the productive coasts, not added.
  B_SEA: 0.019, PS_REF: 13, F_LAKE: 1, F_RIV: 10,
  R_FISH: 0.3, H_FISH: 0.03, H_FISH_IND: 0.45,   // the fish's regrowth (/yr: Schaefer's r for the stocks people take, a few tenths, from memory); fishing's take before industry and at industry's height (past the regrowth: the twentieth century's collapses), easing with knowledge as tillage does (Z_CONS)
  // Herders (synthesis): pastoralists' densities (~1 a km² on good steppe, from memory) on the grass
  // within a season's move, held by the leaner of summer's pasture and winter's (grazed standing,
  // where the coldest month is milder than −T_SNOW or the winter too dry for deep snow).
  D_HERD: 0.8, CAP_H: 2, G_HERD: 0.3, T_SNOW: 8, W_SNOW: 3, P_SNOW: 60,
  Z_HERD: 3.25, W_HERD: 0.25,     // herding's knowledge (past farming's: animals are domesticated with the crops, then herded where crops can't go)
  // Herds as a stock (synthesis on Diamond's argument, from memory: the large domesticates came from
  // the large herbivores still standing where people had long lived). A farming origin domesticates
  // the large game about it (`mega`: wary faunas held where hominins began, naive ones were hunted
  // out), its animals carried with its crops and passed by contact among people who know farming
  // (C_ANIM a year at full contact, by the herds the neighbour keeps: its land's room for them is full
  // at K_KEEP of it in fields, or pasture keeping that share of a full herders' density, a good
  // steppe's, so the tundra, the deserts and the tsetse's belt pass them slowly). A cell's herd is a share of what its grass and fodder could keep: logistic at R_HERD (cattle herds grow ~10–20% a year at best, from memory), less die-offs in bad
  // years, F_DIE of the pasture's shortfall past TH_DIE (a dry year's grass, and a cold year where the
  // winter is snowbound, B_DZUD a K: the steppe's dzud, which took ~a fifth of Mongolia's herds in
  // 2009–10, from memory), rebuilt over years. The warm, wet tropics' trypanosomes (nagana: the tsetse's
  // belt, standard) keep PATH_ANIM of the herds out where the farmers' diseases are. Herders need
  // animals; mixed farming's manure makes up MANURE of the fallow's lack, and traction lifts the organic
  // ceiling's yield by TRACT (the plough, the ox; the values speculation).
  R_HERD: 0.15, F_DIE: 1.5, TH_DIE: 0.15, B_DZUD: 0.1, C_ANIM: 0.01, K_KEEP: 0.3, A_SEED: 0.05, PATH_ANIM: 0.8, MANURE: 0.35, TRACT: 0.3,
  // Megafauna (synthesis; the overkill's timing speculation): large game as a stock a cell, regrowing
  // slowly and hunted in proportion to the foragers there and their knowledge; animals that evolved
  // beside hominins are wary (NAIVE_CO of a naive fauna's take): the home world-island's (`home`), so
  // they hold where people began and are hunted out beyond it (the Americas', Sahul's). Below M_EXT they're gone.
  R_MEGA: 0.03, H_MEGA: 0.04, NAIVE_CO: 0.15, M_EXT: 0.02, MEAT: 0.3, MG_REF: 0.6,   // regrowth (/yr: slow breeders, from memory), the take at a forager density B0 with full knowledge, wariness, extinction, meat's share of foraging at the full stock and the stock it was calibrated at
  TREE_EDIBLE: 0.4,                // trees' NPP's share a forager reaches, against grass's
  COAST: 0.5, P_DRY: 250, Q_RIVER: 200, ICE_MAX: 10,   // the coast's bonus; rain (mm) below which water limits; a river (m³/s); ice (m)
  T_COLD0: 2, K_COLD: 12, W_COLD: 3, // coldest month (°C) a knowledge of z holds: T_COLD0 − K_COLD z, over W_COLD (−10 °C at the tip, −22 °C at z 2: the Upper Palaeolithic on the mammoth steppe and in Beringia before farming, from memory)
  CAP_F: 8,                        // foraging's ceiling on the base density
  F0: 1, CAP_A: 40,              // farmers per km² at adoption (at NPP_REF, before the seed is kept and famines taken), and the organic economy's ceiling on its growth (~150/km² of good farmland at the top, as pre-industrial China's and Egypt's, from memory; the recalibration's 40 binds through the last agrarian millennia, Wrigley's organic economy: at 100 it never did, and at 55 the industrial era ran away, 1950's people 5.3 B)
  // Crops' land (synthesis): a river's floodplain is watered and renewed by its floods (the Nile's,
  // the Ganges'), the uplands rain-fed on soils the rain leaches and fresh rock renews.
  W_FP: 0.3, FP_MAX: 0.6, P_IRR: 1500,          // a river's valley floor, km per √(m³/s) of discharge (hydraulic geometry's width ∝ √Q, standard; the belt's multiple of the channel from memory: the Nile's ~15 km, the Yangtze's ~50), its canals commanding K_CMD times it; the floodplain's most of a cell (the valley or its floods', `floodplain`); the water (mm a year) a floodplain's fields get, for their crops' climate
  B_FERT: 1.5,   // the uplands' renewal's floor in L_FERT's units, beside fresh rock's and dust's: low, an old, stable, dusted-little land (a shield's) farms poor however little its rain leaches it (Walker and Syers, from memory). Round 2's fit took 1 → 1.5, within eight draws' noise of 1; it bites only where the rain leaches (the Amazon's, West Africa's), not a dry old shield (Australia's: its soils' age, which the model doesn't carry, docs/CALIBRATION.md)
  // Paddies (round 2, synthesis; a9: paddies as works, not a kind): bunded, puddled fields hold the wet
  // season's rain, so the wet season's crop is cropped every year on land whose standing water keeps
  // F_PAD of what the rain would leach (and its algae fix nitrogen), at Y_PAD times a dry field's crop
  // (rice's yield and the water never short; monsoon Asia's ~60–80 people a km² against dry farming's
  // far fewer, from memory). Room: the flat uplands (slopes under S_PAD's e-folding), as far as the year's
  // surplus of rain over the potential evaporation ponds them (SUR_PAD mm for all), where the wet
  // season is warm (its months' surplus-weighted mean past T_PAD, softly over W_PAD); built as works,
  // W_PADDY person-years a km² (~250 person-days a hectare of bunding and levelling, from memory). A crop
  // package carries the paddy as far as its origin's uplands were paddies' room (`pad`: wild rice's seasonal
  // marshes), so wet rice spreads with the farmers whose crops began in a warm, ponding lowland (monsoon
  // Asia's, the Niger's), not wherever the rain would pond one (the Amazon's and the Congo's had none).
  F_PAD: 0.7, Y_PAD: 1.5, S_PAD: 0.004, SUR_PAD: 600, T_PAD: 20, W_PAD: 2, W_PADDY: 100,
  L_FERT: 0.6, T_LEACH: 15, E_FERT: 0.05, D_FERT: 0.02, FP_RENEW: 0.5,   // the uplands' fertility 1/(1 + leaching/(L_FERT (1 + erosion/E_FERT + dust/D_FERT))), dust's deposition in kg m⁻² yr⁻¹ (batch 4c: the loess's, Saharan dust's on the Amazon, a few g m⁻² yr⁻¹; from memory; its weight speculation): leaching is the drainage (m/yr) × e^{(T − 15)/T_LEACH} (weathering's Arrhenius, ~doubling per 10 K), renewal fresh rock's (mm/yr of erosion); old leached tropical soils lose their nutrients, young temperate and eroding ones keep them (Walker and Syers; Porder and Vitousek; from memory). Where it is low the land lies fallow most years (swidden: the cropped share is the fertility), until industry's fertilizer makes it up. The floods make up FP_RENEW of what the uplands lack (the Nile's silt; the Amazon's and the Congo's floodplains, where rivers drain old shields, less)
  PATH: 2, T_PATH: 20, W_PATH: 2.5, P_PATH: 1200,   // the warm, wet tropics' diseases (malaria, sleeping sickness: the pathogens' latitudinal gradient, standard; their weight synthesis): capacity ÷ (1 + PATH × warmth × wetness × what medicine leaves), warmth a logistic in the annual mean, wetness the rain over P_PATH
  LGP_DRY: 1.5, LGP_WET: 4, LGP_SOIL: 100, PET_K: 55 / 12,   // rain-fed fields none with a growing period of LGP_DRY months or less, all from LGP_WET (a rain-fed grain needs ~90–120 days, FAO's zones from memory); the soil water (mm) a month carries on; the ground's PET_K (T + 4) mm a month
  S_ARABLE: 0.0075, ARABLE_MAX: 0.85,   // the gradient between cells whose e-folding share is too steep to plough (~15% hillslopes at ~20× it; synthesis), and the most of a cell under fields (villages, woods, pasture, wetland)
  GDD0: 800, GDD_E: 1200, GDD_CROP: 2500, CROPS_MAX: 3,          // crops' warmth: 1 − e^{−(GDD − GDD0)/GDD_E} of Miami's 3,000 g m⁻² yr⁻¹, a crop's (none in a boreal summer's ~800, two thirds at the prairies' ~2,000, all of it in the tropics); watered fields crop GDD/GDD_CROP times a year, at most CROPS_MAX
  CLIM_S: [7, 10, 0.9, 0.6],       // a crop's climate (its package's origin) against a cell's, Gaussian in the coldest month (K), the warmest (K), log rain and the summer's share of the rain: how far each may differ (a crop's envelope, after BIOCLIM's; synthesis: frost bounds the tropics' crops and the winter's chill the temperate ones', while sowing dates take up the season's rain)
  S_HALF: 0.05, T_ADAPT: 2000, A_ADAPT: 0.3, MIGR_F: 0.5, MIGR_S: 0.5, CLEAR_PACE: 5,
  SOD: 0.8,                        // the share of a cold grassland's arable land its sod keeps from the hoe and the wooden plough (by the cover's grass and the winter's cold: sod × logistic in −T_coldest/5 K)                    // a package suited s takes s/(s + S_HALF) × (1 + S_HALF) of the arable land (farmers grow a poor crop on the best land only)
  R_SEED0: 4, Z_R: 2,              // the harvest's yield on its seed at farming's start (pre-industrial grain ~4–10, from memory), ×e per Z_R of knowledge
  LIFT_MAX: 10,                    // industry's farming at most this many times the organic ceiling (modern grain against the organic economy's ~5–8×, irrigated and double-cropped more, from memory; the ceiling 400 at NPP_REF either way: at 4 × 40 the post-war boom had nowhere to grow, 2000's people 4.6 B)
  E_AG: 200,                       // W of industrial energy a person fed past the organic ceiling takes (fertilizer, machines, transport; rough, from memory), against the people industry and medicine reach
  T_HANDS: 200,                    // years a place's holdings take to resize to its people (`feed`'s x̄: the deserted villages after the Black Death, abandoned over a century and more; from memory, speculation)
  LAND_SH: 0.4,                    // land's share of the fields' output, the rest labour's (`feed`: the fields yield x^{1 − LAND_SH} of their capacity worked by x of their usual hands; the Malthusian models' Cobb–Douglas land share ~⅓–½, from memory; speculation): 1 is the land's alone, every field yielding its capacity however few work it
  CO2_FERT: 0.25,                  // crops' yield × (1 + β ln(CO₂/280)), VECODE's β
  // Stores: the harvests' weather against granaries and trade (working capital's one distinct role;
  // trade pools the harvests along the routes, src/engine/routes.js)
  E_RAIN: 0.7, IRR: 0.5,           // a harvest's spread per unit of a year's log-rain spread (rain-fed; ×IRR by a river or lake)
  S_MAX: 0.5, Z_STORE: 1.5,        // years of food a farmer can keep against bad years past a single harvest's year (reached e-fold per Z_STORE of knowledge past Z_FARM); a shorter gap between harvests leaves the granary more room (`reserve`)
  // The hungry season (standard in outline; the forms synthesis): a harvest is kept until the next,
  // so a single harvest's food must last the year and a warm delta's three crops only four months.
  // The calendar (`calendar`): each season of at least M_SEASON growing months bears a crop each M_CROP
  // months (as many as the warmth allows), harvested at its end; the longest gap between harvests is
  // the store's, the month before the harvest that ends it the lean month. A store loses L_KEEP a year
  // at farming's start, e-fold less per Z_KEEP of knowledge past Z_FARM, to L_KEEP_MIN (pre-modern farm
  // stores lost ~10–20% of their grain over a season to rot, insects and rodents, from memory), faster
  // in the warmth (Q_ROT). Where the whole year grows and never cools (past T_ROOT), roots and plantains
  // are dug as needed, a gap of M_ROOT (the perhumid tropics' yams, taro and bananas, from memory).
  // Cold months only wait (a winter wheat sown in autumn ripens in spring). A harvest's rain anomaly is its
  // growing months' (white at the month: its spread × √(M_CROP/months), a single crop's as the year's
  // was), so several crops a year pool it and a season too short for one bears more.
  L_KEEP: 0.3, Z_KEEP: 2, L_KEEP_MIN: 0.02, Q_ROT: 2, M_CROP: 4, M_SEASON: 2, M_ROOT: 2, T_ROOT: 18,   // …; the losses × Q_ROT per 10 K of the year's mean past 15 °C (insects and moulds: grain keeps worst in the warm, damp tropics, from memory)
  C_TRADE: 0.1, C_TRADE_L: 1, C_TRADE_PKG: 1,   // knowledge and crops copied from the markets met by trade, against a neighbour's (× the share of life through markets): production's techniques little (tacit: learned at someone's elbow; synthesis), learning's as a neighbour's (texts travel), crops as a neighbour's. (Both at a whole neighbour's had carried ideas down the Americas, a quarter of the world at takeoff on Earth, against ~19% without; both at 0.3, ~21%.)
  B_TMAX: 0.5,                     // a harvest's most sensitivity to a year's warmth (per K: a crop near its degree-days' floor, where a cold summer takes half of it a degree; synthesis)
  SIG_REF: 0.3,                    // farming begins where harvests are steady: its hazard × e^{−σ/SIG_REF} (Richerson, Boyd and Bettinger, from memory; at 0.15 the wet tropics' steady rain outweighed the dry lands' domesticates, and Earth's first fields were in the Congo)
  // Soil (a renewable stock)
  H_YIELD: 0.3, Y_STONY: 0.3,      // m: the yield's e-folding in soil depth (topsoil); what fields on thin and stony ground still bear (terraced and manured hillsides: the Mediterranean's, farmed since the Neolithic; synthesis)
  E_TILL: 1, S_REF: 0.005, Z_CONS: 2,   // mm/yr of tillage's erosion at slope S_REF, falling e-fold per Z_CONS of knowledge past Z_FARM
  SDR: 0.3,                        // the share of it that leaves the cell (the rest settles downslope and on its floodplains: sediment delivery ratios of ~0.1–0.3 at this scale, from memory); the fields lose it all
  T_REFILL: 2000,                  // yr: the soil's production refilling the fields' deficit (~0.1 mm/yr near the surface, Heimsath's, from memory)
  // People
  // Births and deaths (/yr; Earth's series from memory: deaths ~3.5% → ~1.5% by 1950 → ~0.8%, births
  // ~3.5% → 3.4% in 1965 → 2.2% in 2000 → 1.7%; growth peaked ~2.1%/yr in the 1960s)
  B_PRE: 0.035, B_MIN: 0.01245, Y_B: 8, K_B: 3,   // births: the pre-industrial rate, the floor, falling with industrial income y_g past ~Y_B (8: England and Wales's crude births ~3.5% in 1870, ~2.4% in 1913, ~1.6% in 1950 at its goods then, as reported from the Registrar-General's and Mitchell's series; today's Earth at ~8–9 B at early takeoff; 5.5, set on the poorer one-world economy, had the industrial world's births fall a generation early); steepness K_B; the floor is replacement, the crude birth rate of the rich end's stationary life table (src/engine/cohorts.js, `replacement`: e₀ ~80, 22% over 65), so a rich population neither grows nor dies out (Earth's rich countries sit below it now, and heritable fertility would bring it back over generations: speculation)
  D_LO: 0.015, F_FAM: 0.2,         // deaths where food is plentiful (so a frontier grows at B_PRE − D_LO, 2%/yr), and famine's rate per unit shortfall
  F_DIS: 0.5, T_USUAL: 150,        // the most of the deaths here (the floor's and the density's) that stand for the diseases a people usually bears (batch 4a, src/engine/pathogens.js; pre-modern deaths were about half infection's, from memory), and the years over which its usual is its pathogens' own (a people's numbers settle to the diseases it bears: the Americas' recovered a century and a half after contact, from memory): the pathogens' deaths take the usual's place by a soft maximum, so they bite where they pass it (a plague, a people meeting pathogens it never had) (recalibrated at the batch's end)
  M_MIN: 0.25, Y_D: 3.2, M_SEN: 0.5,   // … and medicine's reach into senescence: its hazard × m^{M_SEN} (src/engine/cohorts.js)           // medicine: deaths × M_MIN + (1 − M_MIN) e^{−y_g/Y_D}
  // Industry's reach past its own works (synthesis on Preston's shifting curve, 1975, and the Green
  // Revolution; from memory): medicine and industry's farm inputs reached the agrarian world with its
  // science, ahead of its industry (Asia's and Africa's crude deaths fell by about half over 1945–80 at
  // incomes near subsistence). Once industry is somewhere, where learning passes Z_MOD (over W_MOD)
  // medicine's reach adds U_MED to its income's, and the fields take industry's lift as an
  // industrial place's do (`modern`).
  Z_MOD: 7.3, W_MOD: 0.25, U_MED: 1.4, Z_MEDF: 7.9, W_MEDF: 0.3,   // (Z_MOD 7.45 before the peoples spread over the torus and learning copied less between them, 2026-11-29) … and they wait on the frontier: medicine and fertilizer reach past industry's places only as the world's best production passes Z_MEDF (sanitation and vaccination, then antibiotics, DDT and vaccines, the Haber–Bosch plants and the high-yielding varieties: the poor world's mortality fell mostly after 1945, Preston's curve shifting, from memory; the recalibration: by learning alone the boom came 1913–50, 3.3 B people in 1950 against 2.52; gated sharply at 1940's frontier, 1913's people ~20% short). Their reach then 16%, 65% and 91% of the people at 1913, 1950 and 1973
  AGE: 0.0087, Y_AGE: 30,          // aging without a pyramid (the demography alone): crude deaths + AGE (1 − e^{−y_g/Y_AGE}), AGE = B_MIN − M_MIN D_LO so a rich population is at replacement as with one (young growing populations die little, aged ones more: Earth's crude rate ~0.75% now, ~1%+ ahead; from memory)
  D0: 4, D_Z: 0.35, D_MAX: 3000, H_SLOPE: 1.5,   // dispersal km²/yr, its rise per unit z, cap; relief's cost (km)
  D_IND: 1e4,                      // … and industry's (railways and steamships, a logistic about Z_IND: the American and Siberian frontiers moved ~30–50 km a year in the nineteenth century, from memory), on top, past D_MAX
  // Ideas
  THETA: 1, A_INV: 6e-12, PSI: 1, LAMBDA: 1e-5,   // A: von Foerster's C = 1/(θA) ≈ 1.7e11 person-years; λ: Tasmania's loss (~10% in 10 kyr)
  // Works (speculation): what a surplus builds besides people (monuments, writing, schools), in
  // person-years a cell: S_WORK of its city people's labour, decaying over T_WORK without upkeep.
  // Forgetting falls as λ/(1 + w/W_WORK), w the works a person, so a people with works keeps its
  // knowledge through a crash; the labour is the Malthusian choice, fewer children fed (capacity × 1 − S_WORK u).
  S_WORK: 0.25, T_WORK: 500, W_WORK: 10, W_WORK_P: Infinity,   // works keep learning (W_WORK person-years a person halves its forgetting); production's, practised every day, by none (W_WORK_P)
  // Works by kind (synthesis; the labour's sizes from memory, rough): F_LEARN of a city's works labour
  // builds its learning (the works above); the rest goes back to the land that feeds it, in proportion
  // to the food each place sends, and fills each kind as far as the place could use it (its room,
  // in person-years: W_TERR a km² of hillside a plough can't take, W_CANAL a km² of dry land a river
  // can water, W_GRAN a person, W_ROAD a km² of land whose food goes to the cities). Terraces open
  // the steep land to the fields and cut tillage's erosion by TERR_ERO; canals water dry land past the
  // floodplain, over a strip K_CMD times the floodplain's width, as far as ETA_IRR of the river's
  // water meets the year's deficit of rain (at most IRR_MAX of the dry land); granaries raise the reserve × (1 + G_X) and cut the store's losses by
  // G_K; roads and canals cut the routes' land costs where they're built (src/engine/routes.js R_ROAD,
  // K_CANAL). Each decays over T_WORK unkept, canals over T_CANAL.
  F_LEARN: 0.5, W_TERR: 300, W_CANAL: 30, W_GRAN: 0.1, W_ROAD: 10,   // terraces ~1,000 person-days a hectare, canals ~100 (the Andes' and Mesopotamia's, from memory)
  TERR_ERO: 0.8, ETA_IRR: 0.3, IRR_MAX: 0.8, K_CMD: 1, D_MIN: 0.1, G_X: 1, G_K: 0.5,
  T_CANAL: 100,                    // years canals take to silt up unkept (dredged every year or lost within a lifetime or two: Mesopotamia's, from memory; the other works T_WORK)
  // Salt (standard in outline: irrigation in a dry land raises the water table and leaves the salts
  // the evaporation concentrates; Jacobsen and Adams 1958 on southern Mesopotamia's wheat giving way to
  // barley and then fields lost over a millennium or two, from memory; the rates synthesis): on the
  // canals' land, s' = R_SALT × the canals' share × aridity × (1 − s) − (L_SALT0 + L_SALT × runoff) s,
  // stepped exactly; the canals' fields yield × (1 − s), and the canals are kept only as far as they
  // still pay. A floodplain's floods carry its salts away.
  R_SALT: 1.5e-3, L_SALT0: 3e-4, L_SALT: 0.01,
  // Water control (batch 4c; synthesis, a9: paddies as works, not a kind): the canals' work holds water
  // from three sources, each the share of the cell it could water against the year's deficit of rain
  // (`need`: at least D_MIN m): a river's along its command strip where the warm season is dry (ETA_IRR of
  // its water, as before); the wet season's surplus (the months' rain past their potential evaporation)
  // held in bunds and tanks on the flat and terraced uplands, ETA_TANK of it (Asia's paddies, South India's
  // and Sri Lanka's tanks, from memory); and the ground's by wells, F_WELL of the aquifer's recharge before
  // industry (dug wells, qanats, the shaduf) and with industry's reach its store over T_PUMP too (pumps: the
  // Punjab's, the North China Plain's and the Ogallala's drawdown, from memory) to W_PUMP a year, drawn exactly
  // from the aquifer's store (src/engine/soil.js; the people's own on the cached planet, the planet's when live).
  // The tanks and wells only as far as the warm season outlasts the rain's growing one (a monsoon's land and a
  // desert's, not the humid temperate lands' or the perhumid tropics', where water adds no season); at most
  // IRR_MAX of the land beyond the floodplain. (At ETA_TANK 0.3, ungated, a draw watered 1.7 billion ha by
  // industry and 3.6 billion by 2000, against history's ~40 M in 1900, and held 11.8 billion people.) Watered land crops as the floodplain does, by warmth, on
  // soil its standing water renews (puddled fields neither leach nor lose their nitrogen, fixed in warm
  // water: standard, from memory), the floodplain's φ; it goes onto the uplands' own fields first, then
  // opens dry land; the crops' climate counts its water as the floodplain's (P_IRR).
  ETA_TANK: 0.05, F_WELL: 0.5, T_PUMP: 100, W_PUMP: 10,   // … the pumps at most W_PUMP mm a year over a cell (the world's groundwater withdrawals ~60 mm a year over its cropland, the Punjab's ~700: from memory; at 30 over 50 yr two draws drew 1,600 km³ a year in 2000 and depleted the aquifers by 1,300, against ~900 and ~150–300)
  // Farmers' own labour (batch 4c, a9; Boserup's intensification, 1965, standard): S_FARM of each farmer's year,
  // the slack season's, builds terraces and water control on their own land, as far as crowding (N/K) presses
  // (the cities' labour sent back to the land builds beside it).
  S_FARM: 0.01,
  // A region's luck (speculation: the chanciness of discovery, which a mean field of ideas leaves out):
  // each cell's ideas × e^{σξ − σ²/2}, ξ a smooth random field of unit variance (K_LUCK bumps of width
  // L_LUCK km, their amplitudes Ornstein–Uhlenbeck in knowledge: renewed e-fold per Z_LUCK of the
  // frontier's advance), its mean over the world's people held at one, so the lead passes among the
  // places where minds are thick rather than holding at the densest from the first fields to the
  // takeoff (every new line of equal knowledge had risen at one spot). It hastens history (the world
  // follows its luckiest dense region): σ 0.7 left ~5 billion people at early takeoff.
  // Only past Z_LUCK0 (the settled peoples', a unit before farming's): on the foragers' tip too, the
  // first tip came ~100 kyr early (its time goes exponentially with the ideas' rate) and the takeoff
  // too soon after industry.
  SIG_LUCK: 0.4, L_LUCK: 1500, K_LUCK: 160, Z_LUCK: 0.3, Z_LUCK0: 2,
  // Ideas get harder to find (Jones's semi-endogenous growth; Bloom and others 2020, from memory): the
  // agrarian world's tinkering yields e-fold less per 1/BETA_A of learning past Z_BA, until learning passes
  // Z_UP and science lifts it (the industrial enlightenment, Mokyr's; the recalibration, batch 3f: without it
  // the agrarian loop ran on Earth's 1960 A, its people at 1 CE half history's and growing ninefold to
  // industry against ~3.5-fold, industry firing a few centuries short of the agrarian hyperbola's end; lifted
  // nowhere, the industrial era stalled); past industry's knowledge, people's research × e^{−BETA_R (z − Z_IND)}
  // (research productivity falling while productivity's growth holds). AI's minds at full yield (their pace is THETA_C's).
  BETA_A: 0.6, Z_BA: 3.5, BETA_R: 0.25,
  // The species' clock (speculation): the first people's contact length ℓ_S (km, at z = 0) rises from
  // L_S0, e-fold per T_S at first, toward L_SMAX (a logistic in ℓ_S): one clock for everyone, so the
  // tip is still the loop's threshold, crossed where density and climate let the minds pass it (the
  // Middle Stone Age's innovations that came and went with its people's numbers: Powell, Shennan and
  // Thomas 2009, from memory). Contact ℓ = ℓ_S e^{z/Z_L}, at most L_CMAX.
  L_S0: 1000, L_SMAX: 3000, T_S: 35e3, Z_L: 1.5, L_CMAX: 2e4,
  MIND_REL: 0.3,                   // the density (against the inhabited world's mean) a body's people keep up across
  V0: 1, Z_V: 1.5,                  // copying's pace ×e per Z_V of knowledge
  COPY: 2e-3, RHO_COPY: 0.02,      // copying better neighbours (/yr at z = 0); the density (per km²) at which half the contacts are made
  RHO_R: 0.5, S_R_MAX: 1,          // research intensity ∝ y^ρ, capped at a subsistence-year's: a rich people's larger research share is offset by research's falling yield (BETA_R), so Kremer's A holds at Earth's 1960 (~1.8%/yr of productivity at 3 B; 3 at 3× gave the industrial era ~5–9%/yr at takeoff, and 90–220 Pg C burned by then)
  Z_BOAT: 0, L_SEA0: 40, L_SEA: 600, Z_SEA: 1.5, HOPS: 6, LONG_HOPS: 40, K_LONG: 4,   // sea crossings: from knowledge Z_BOAT, the reach L_SEA0 + L_SEA (1 − e^{−z/Z_SEA}) (km: rafts', then boats' along coasts and between islands, a few hundred km by the Upper Palaeolithic: Sahul and Bering crossed); cells of sea a crossing spans (every edge within HOPS; past it, each group of landmasses its K_LONG nearest others, to LONG_HOPS, then rounds until all are joined)
  L_OCEAN: 4000, Z_OCEAN: 6.2, W_OCEAN: 0.2,   // … and the open ocean's, a logistic in knowledge (deep-sea navigation: the Polynesians', then Europe's ~1500; synthesis): coastal craft reach a few hundred km for tens of kyr, then ships cross oceans within centuries
  OCEAN_HOPS: 80, M_ROUTE: 6, D_ROUTE: 1500,   // ocean routes: each landmass to every other within OCEAN_HOPS cells of sea, at up to M_ROUTE landings at least D_ROUTE km apart (the Atlantic beside Bering: a crossing between landmasses that the short ones already join, but by the long way round)
  S_SEA: 1e-3, FOUNDERS: 50,       // a voyage that founds a people across the sea: a year per crossing at full crowding and reach, ×e per Z_V of knowledge, × e^{−km/reach}; the founders (synthesis)
  F_SAP: 1.8,                      // the first people's foraging over the base density's (cooking, projectiles, nets; speculation): what the hominins' evolving reach had come to by their tip
  // Production's epistemic base (speculation, after Mokyr's Gifts of Athena, 2002, from memory:
  // techniques plateau unless the knowledge beneath them widens): production's ideas × sig((D_BASE −
  // (z_P − z_L))/W_BASE), so they fall away once techniques run D_BASE ahead of learning. Copying
  // isn't bounded (a technique can be taken up without its why).
  D_BASE: 1, W_BASE: 0.25,
  Z0: 0.5,                         // the knowledge the first people begin with (the Middle Stone Age's, the archaic peoples' before them; speculation)
  N_MIN: 0.003,                    // per km²: land counted as peopled (reached, the minds' bodies, the spread's crossings)
  R_ORIGIN: 1000,                  // km: the first people at the heart of the broadest tree–grass mosaic, summed this far (speculation)
  // The home world-island (synthesis): the origin's land, joined by land and by crossings of up to
  // D_ARCH km, as cold as a knowledge of Z_ARCH holds (the archaic peoples', Neanderthals' Europe and
  // Denisovans' Asia; Sunda by the glacial shelves, Flores and Luzon, not Sahul or the Americas: from
  // memory). Its game had long known hominins and is wary; elsewhere it meets people naive.
  Z_ARCH: 1, D_ARCH: 300,
  // The archaic peoples (batch 4c, a9; synthesis, the forms speculation): on the home world-island a density
  // of archaic people, at its balance when the first people arise, foraging at a fixed knowledge Z_AK (no loop of
  // their own) without the first people's reach (F_SAP), as cold as Z_ARCH holds. The two share one land's food,
  // each counting the other by its own capacity (competition's Lotka–Volterra, the coefficients the capacities'
  // ratio: each archaic eats K_a/K of a modern's room, each modern K/K_a of an archaic's), so the better forager
  // replaces the other and an archaic land is open to the first people only as far as they outforage it. The
  // archaics grow at R_ARCH (B_PRE − D_LO), their crowding by the moderns counted to C_ARCH, and pass into the
  // moderns at R_ASSIM a year as often as they meet (the moderns' density against RHO_COPY, as copying's), so
  // none is made or lost; no ancestry is kept (a9). R_ASSIM is a trickle: ~2% of the people the archaics' when
  // they're gone (Neanderthals' share outside Africa, from memory); at 2e-3 two thirds of them passed into the
  // moderns, carrying the first people across Eurasia within ~10 kyr. With it this weak, past F_ARCH ~1.72 the
  // first people never leave Africa. The game is wary where they lived, softly (by their density over RHO_WARY),
  // and the Settlement map draws their land in a tone between terra incognita and the land's.
  Z_AK: 0.5, F_ARCH: 1.65, R_ARCH: 0.02, C_ARCH: 3, R_ASSIM: 2e-5, RHO_WARY: 0.005,
  // Farming. Its origin's knowledge is sharp (W_FARM): at 0.15 the hazard's tail, summed over every
  // place and millennium, began the first fields at knowledge ~2.6, ~17 kyr before early takeoff (and
  // 12–25 kyr before industry), where history's began ~11.4 kyr ago (the Fertile Crescent; Zeder 2011),
  // ~11 kyr before industry.
  Z_FARM: 3, W_FARM: 0.05, H_FARM: 2e-5, SED: 0.6, R_ADOPT: 0.02, C_FARM: 4e-3, C_PKG: 0.05,
  BREED: 1,                        // industry's breeding: a crop's climate envelope × (1 + BREED × industry's share)
  // Domesticates by zone: the seasonally dry climates' large-seeded annuals (after Blumler via
  // Diamond, from memory), next to none in the perhumid tropics; and a river's floodplain in a dry
  // land (an oasis: water, wild cereals and people gathered in one strip; after Childe, from memory),
  // D_OASIS × its floodplain share × the land's aridity. (With deserts at none, the Nile's and the
  // Tigris's floodplains could never begin it, and Earth's first fields were by Lake Victoria and on
  // the Congo's rim.)
  DOMESTIC: { Af: 0.01, Am: 0.02, Aw: 0.25, As: 0.5, BS: 0.6, Cf: 0.2, Cs: 1, Cw: 0.7, Df: 0.1, Ds: 0.2, Dw: 0.2 },
  D_OASIS: 5,
  // Industry: where it starts and how it spreads
  IND_PACE: 60,                    // industry's spread by contact keeps knowledge's pace only to this many times its own (the works, capital and skills a place builds: industrialization reached the world's regions over two centuries, not one; from memory)
  B_IND: 0.1, L_IND: 0.7, Q_IND: 5,   // industry's spread and its techniques' copying across a border × B_IND + (1 − B_IND) s^Q_IND, s the holders two places share (a contested march shares ~⅓ and is no market), between unlike peoples × (1 − L_IND (1 − likeness^Q_IND)) (`apart`; synthesis): Q_IND 1 let a border's march pass industry at ~⅓, and the Old World industrialized within a century; 0.02 and 0.9 on the tighter torus, where few borders parted unlike peoples, took the industrial era's spread to a third once the peoples spread over it as a mosaic; 0.25 and 0.5 for the mosaic put the world 96% industrial by 2000 once peoples were whole again (the drift a field), at incomes ~1.4× history's
  // Schooling opens the way (synthesis on Abramovitz's social capability and the post-1950 catch-up,
  // from memory): where a place's learning passes Z_ABS (over W_ABS), industry and its techniques reach
  // it whatever border or people lies between (`apart`): the agrarian world industrialized as its
  // schooling came, not when its first neighbour did.
  Z_ABS: 8.3, W_ABS: 0.25,
  RHO_IND: 10,                     // people per km² past which a farming people has the labour and the markets for industry
  // W_IND: the onset's width in knowledge. The hazard fires in its soft tail, summed over every place and
  // year, so a sharper onset sparks industry later in the world's growth. Earth: 0.06 (0.1 before the
  // equator's upwelling wetted the model's Sahel, whose dense farmers then sparked industry in six draws
  // of eight at a smaller world: 2000 at 4.0 B against history's 6.07; at 0.06 two of eight, as before)
  // The spark reads learning too (batch 3f: Mokyr's upper tail, Squicciarini and Voigtländer, from memory): ×
  // σ((z_L − Z_UP)/W_UP), learning where the elite's and the cities' ideas go (TILT, R_ELITE), so a dense
  // farming people's techniques alone don't spark it.
  Z_UP: 6, W_UP: 0.25,
  Z_IND: 7, W_IND: 0.06, COAL_MIN: 5, H_IND: 0.02, C_IND: 2e-3, R_IND: 0.05, FOSSIL: 5000, COAL_SHARE: 0.6, CO2_0: 280,
  ORE_MIN: 0.5, ORE_REF: [0.0623, 0.264, 0.0178],  // ore within reach, against the land's mean, where industry can start (a soft threshold); the default planet's mean arc, old-crust and placer weights over its land (X_CRUST's reference)
  ORE_SIG: 0.5,                    // the ores' lognormal scatter about their settings' weight (1.2 before 2026-11-28: on today's Earth the settings alone place USGS's major deposits better, tools/earth/resources-score.mjs)
  J_PGC: 4e19,                     // J per Pg C of fossil carbon (~40 MJ per kg C)
  // The industrial economy (standard forms; Earth's values from memory)
  // TFP at Z_IND, ×e^{THETA_I} per unit of knowledge past it: industry's first places near ~5 sy a person
  // a century on and its frontier ~10× that by the takeoff, ~1.5%/yr, as Maddison's (western Europe 4.9 sy
  // in 1870, the US 70 in 2000, at $400 1990 GK$ a sy; Maddison 2003); TFP at knowledge 10.35 as before the
  // regional economies (0.7 × e^{0.85 × 3.35}), × 0.875 in the recalibration (2000's income a person 15.6 sy,
  // Maddison's 15), ÷ ~0.87 for the places' sum (batch 4.5: 1870–1950's incomes Maddison's); capital's share, workers' share
  A_I0: 4, THETA_I: 0.33, ALPHA: 1 / 3, LFP: 0.5,
  // Saving by class (batch 3f; classical, after Kaldor, from memory): S_CAP of capital's income saved and
  // S_WAGE of the rest, capital's the share α + (1 − α) × the machines' share of the work (AI's work earns
  // its owners), so the saving rate is 0.3 before AI and rises toward S_CAP as AI does the work (with fixed
  // capital's wear at DELTA_F 4%, K/Y ~3.3 in 1913 and 1973: Earth's ~3–4; at ¼ and 5%, ~2.3).
  S_CAP: 0.6, S_WAGE: 0.15,
  // Railways (batch 3f; works as capital): W_RAIL sy a km² for a full network (~0.1 km of track a km², the
  // densest of 1910's Europe, at ~2,000 sy a km; from memory) where people are dense enough to pay for it
  // (1 − e^{−ρ/RHO_RAIL}), built from at most F_RAIL of a state's fixed investment (the railway booms took a
  // quarter to a third of it, from memory) over T_RAIL; steam's land legs run on them (src/engine/routes.js).
  W_RAIL: 200, RHO_RAIL: 20, F_RAIL: 0.3, T_RAIL: 30,
  N_TAX: 0.1, R_FOS: 0.3,          // regional economies (batch 2b, landing 2): a state's share of each place's output to its capital (taxes, and a colony's drain; ~10% of output before 1914, from memory), fossil carbon's rent as a share of the fuel's worth (synthesis)
  // Fuel by freight (batch 4.5; synthesis): a market's fossil plants run on the cheapest fuel the steam layer
  // brings, an iceberg cost e^{−c/C_FUEL} on what they give (Samuelson's iceberg, standard), c the route's
  // sea-km from a market with fossil carbon, whose seams yield F/(F + F_HALF) of an unbounded field's. C_FUEL:
  // coal's pithead price about doubled ~450 km by rail or ~5,000 km by steamer, ~1900 (from memory);
  // ×e per Z_FUEL of knowledge past Z_IND (bulk carriers, unit trains, then oil and gas by tanker and
  // pipeline: ~10× by the takeoff; speculation in size). K_FUEL sources kept a market, drawn by
  // (yield × e^{−c/C_FUEL})^Q_FUEL; reread every DT_FUEL years.
  C_FUEL: 2000, Z_FUEL: 1.2, F_HALF: 2, K_FUEL: 8, Q_FUEL: 4, DT_FUEL: 5,
  // The grid (batch 4.5; synthesis): works, as railways are, once electrification comes (σ((z − Z_ELEC)/W_ELEC):
  // the 1880s' first grids, from memory), W_GRID sy a W of the power a place draws (networks about half a power
  // system's capital, ~$1 a W, from memory), at most F_GRID of a state's fixed investment past its railways, its
  // gap closed over T_GRID. A market's built share γ is how far surface solar's power reaches it (fusion,
  // built at the loads, and space solar, beamed, reach every market), and its neighbours' within D_GRID km send their mine-mouth power at
  // γ γ' e^{−d/L_GRID} (a line's losses ~5% a thousand km, from memory).
  Z_ELEC: 8.1, W_ELEC: 0.25, W_GRID: 1e-3, F_GRID: 0.2, T_GRID: 20, L_GRID: 1e4, D_GRID: 700,
  // Ores by freight (batch 4.5; synthesis): S_ORE of what building costs is ore at the mine (iron, copper, the
  // rest; from memory), brought by the steam layer as fuel is from markets whose ore O (their mean of the ore
  // map, the land's 1) yields O/(O + O_HALF); a market's building pays the freight, S_ORE (1/ψ − 1) of it, lost
  // on the way, and R_ORE of the ore's worth to the mines' holders (a rent beside fossil carbon's).
  S_ORE: 0.05, O_HALF: 1, R_ORE: 0.3,
  // AI by polity (batch 4.5; speculation; a9: models are controlled as chips are): a polity runs the best model it
  // can get on the chips it holds. The K_AI polities holding the most compute are each a group, the rest one, the
  // stateless one (`aiGroups`). A group's capability is the better of its own training run (its compute at its
  // algorithms) and the models held where its labs stand (`xF`, per cell, so conquest and secession carry them); its
  // algorithms the better of its researchers' learning's and those its labs hold (`aF`: else a conquest of poorer
  // land lowered them, and the leader's work, e-fold per 0.025 of the mean). Its models and algorithms move toward
  // the leader's at R_LEAK a year × how alike its rulers are to the leader's (open models ~a year behind the
  // frontier, from memory) × (1 − closure) × (1 − AI's share of research's output: the leak is people's, papers' and
  // staff's, so it slows through the takeoff and stops as AI does the research; a9). By default the leader closes toward a rival by CL_MAX × its threat
  // (balancing's φ of what it can field against the leader's) × its unlikeness × (1 − e^{−margin/T_CL}), the
  // margin its lead in years at the frontier's pace over T_PACE (a leader with something to keep).
  K_AI: 12, R_LEAK: 1, CL_MAX: 0.9, T_CL: 1, T_PACE: 1,
  DELTA_F: 0.04, DELTA_C: 0.25, DELTA_E: 0.04,      // wear: fixed capital (structures and equipment together, ~3–6%, from memory), compute, energy capital (/yr)
  E_SUB: 200, Z_EFF: 5.5, E_MIN_Y: 2,               // W per sy/yr of output at Z_IND (~100 at the takeoff, as Earth's ~19 TW over ~8 B × ~22 sy now), falling toward E_MIN_Y e-fold per Z_EFF
  SIGMA_E: 0.3, W_E: 0.07,                          // energy against the capital–labour bundle: elasticity (standard estimates ~0.1–0.6) and energy's cost share (~6–8% of world output); both from memory
  W_E0: 0.25, Z_HEAVY: 1,                           // heavy industry's share falls with knowledge (batch 4.5; speculation in form): energy's cost share W_E + (W_E0 − W_E) e^{−(z − Z_IND)/Z_HEAVY}, a quarter at industry's start (iron, steam and the chemicals), 12% by 1913's knowledge, toward today's; so early industry is drawn to cheap fuel and late industry footloose
  R_EF0: 1250, R_ER0: 1500, R_EU0: 1000,            // W per sy of energy capital: fossil (full stock, × √ of what's left; 1,000 on fuel at the mine, ÷ the plants' ~0.8 yield on freighted fuel, batch 4.5), renewables and fusion when mature (solar near parity with fossil at Earth's present, from memory)
  Z_REN: 10.2, W_REN: 0.5, Z_FUS: 12.5, W_FUS: 0.5, // where renewables and fusion come of age: renewables near parity at the takeoff's start (Z_AI) but fossil carbon still a little the cheaper delivered energy, as on Earth now (a9), so renewables grow through the takeoff ahead of space (at 11.5 they came of age with it)
  MARGIN: 0.05, T_BUILD: 5, F_IE: 0.6,              // energy capacity's margin; years to close a shortfall; energy's most of investment
  // Building power takes physical work (a9: "humans also seem able to tile the earth in factories and solar panels before
  // there's even 10 million robots"): power plants on Earth are built at most at S_BUILD of the physical work (people's and
  // robots', worker-years) × B_POW W of average power a worker-year at Z_AI (~10 kW: solar's jobs against its installs,
  // from memory), e-fold per Z_BP of knowledge, to B_UP times it (better tools, but hands: speculation); space solar by the
  // robots alone, B_SPACE W a robot-year (thin film from asteroids: speculation).
  S_BUILD: 0.1, B_POW: 1e4, Z_BP: 2, B_UP: 10, B_SPACE: 1e8,
  M_K: 1, E_M0: 30, X_SCALE: 2e13, X_CRUST: 1e14, G_B: 0.3, SKINNER: 10,   // materials per sy invested; their energy (W per unit a year) at the first grades, rising as 1/grade while the grade falls arithmetically as the tonnage drawn rises geometrically (Lasky's rule, from memory), from X_SCALE to G_B of the first grade at the end of the crust's rich ores (X_CRUST), then ×SKINNER (common rock past Skinner's barrier; the lumped number speculation)
  R_MIN: 0.03, W_INV: 0.1,                          // the return beyond wear that investment must clear (a real interest rate, from memory); the switch's width in log return over cost
  AER: 0.11, Z_SCRUB: 2,                            // sulfate's forcing, W/m² per Pg C/yr of coal (~−1.1 at 10, from memory), scrubbed e-fold per Z_SCRUB
  // AI (speculation): capability from effective compute, labour from compute, bodies from robots
  ALG: 0.8,                                        // AI's efficiency: algorithms' share, on learning (research-weighted, `za`), against hardware's on production (log ratio of algorithms' ~3×/yr to FLOP per dollar's ~1.35×/yr, Epoch, from memory; a9, batch 1c): AI needs science first, its chips second
  Z_AI: 9.7, B_MAX: 1, SIGMA: 0.5,                  // knowledge where AI's efficiencies are referenced: the dial (the singularity) comes ~28 yr after the world's people pass 6 billion, as late 2027 is after 1999 (a9; at 10.35, ~43 yr after; 9.88 with batch 4.5's leader's run, 9.81 with the peoples a mosaic over the torus, 9.84 with them whole, 10.2 with the states at the economy's pace, 9.7 with rivalry's lift held to a whole share), early takeoff ~5 yr before it at ~26 sy a person (Earth's ~20–25); the automatable share's most; the tasks' elasticity
  X20: 8.08, THETA_C: 40, FLOP_GAP: 4,              // log₁₀ effective compute (sy of compute × e^{θ_C (z − Z_AI)}) where 20% of cognitive tasks automate; ~98% FLOP_GAP orders on (Davidson's FLOP gap, from memory). θ_C: AI's efficiency (algorithms and hardware) is its own fast field, so effective compute grows ~10×/yr at early takeoff (frontier training compute ~4–5×/yr and algorithms ~3×/yr, Epoch, from memory) where general TFP grows a few %/yr. (8.7 with S_IT at 5%: lowered by S_IT's log ratio, so the timeline holds.)
  GAP_P: 1.5, PHI: 0.5, SIGMA_G: 0.5,               // physical tasks need GAP_P orders more (Moravec, speculation); their share of production's tasks (~half, from memory); cognitive against physical, elasticity
  // Ordinary computing's share of investment past energy (compute exists before AI pays): Earth's
  // datacenters take ~1% of its investment (~$300 B of ~$27 T a year) and draw ~50 GW (~415 TWh in
  // 2024; from memory). At 5% the stock at early takeoff was ~$8 T of hardware drawing 170 GW, all
  // of Earth's ICT with its networks and devices; at 1.2%, 50 GW, its research's share (the labs'
  // training) ~15 GW. X20, X_AI and X_MAX are scaled with it, so AI's capability and labour per
  // unit of investment, and the timeline, hold.
  S_IT: 0.012,
  X_AI: 4.17e-3, THETA_AI: 40, X_MAX: 4.17e4, W_C: 12,  // labour-equivalents per sy of compute at Z_AI, ×e per 1/θ_AI (the same algorithms and hardware: inference's cost at a fixed capability falls ~10×/yr or faster, from memory), at most; its power (W/sy: ~20 W per $1,000 of hardware at ~$600 a sy, an H100's ~1 kW with its overhead per ~$30 k)
  S_RD: 0.03, Q_R: 0.4,                             // research's share of output (Earth's R&D ~2.5% of GDP, from memory), spent on compute as far as AI can do research (β_c); and research's share of AI's compute (training and research against deployment, speculation)
  C_R0: 50, Z_RC: 2, DELTA_R: 0.1, W_R: 400,        // a robot's body: sy at Z_AI (a humanoid's ~$25k, from memory), cheaper e-fold per Z_RC; wear /yr; its power (W)
  T_ROB: 1.44, B_SEED: 1e6,                         // the working fleet grows at most e-fold per T_ROB years (doubling a year: factories building the robots that build factories; synthesis on the industrial explosion's robot doubling times, ~a year at first, from memory), from B_SEED bodies (industrial robots now ~4 M, humanoids a few thousand)
  // Food bought with energy, space, and the endings (speculation)
  W_FOOD: 3000, Z_SYN: 10.35, W_SYN: 0.25, H_NEED: 1, H_FOOD: 19, F_ROOM: 0.01,   // W a person fed and housed indoors (synthetic or controlled-environment food, ~1 kW electrochemical-microbial to ~20 kW under LEDs, and shelter); where it matures (z) and the logistic's width; bought for the unfed, × (1 + H_NEED), whatever it costs; and room to (1 + H_FOOD) × the people (crowding's deaths negligible at replacement births) as far as it costs under F_ROOM of their income at energy's price at the margin
  Z_SPACE: 12, W_SPACE: 0.5, R_ES0: 1000, L_SUN: 3.83e26, E_SPACE: 100,   // industry off-world: where it matures (launch is no bind: robots go where they're wanted); W a sy of space solar; the Sun's output (W, standard); materials' energy from asteroids (W per unit a year)
  // The swarm is as large as its material (a9: "let the material set it"): collectors at 1 AU of
  // SIGMA_SW kg/m² with their radiators (thin film ~10× lighter than today's panels; speculation),
  // S_AU W/m² there (standard), so the whole Sun takes ~2.8e23 kg. The minable mass: the inner planet
  // (Mercury), taken apart for the swarm (a9: "Mercury should go to the Dyson swarm first and foremost":
  // a Kardashev-2 civilization is short of energy before it's short of room; after Armstrong and
  // Sandberg 2013, from memory), and the belt, for habitats (both masses from memory; these are
  // today's, and the People's constructor takes the planet's own system's: src/engine/solar.js). The
  // Moon (the tides), the settled worlds and Venus (its well and its air) are kept.
  SIGMA_SW: 1, S_AU: 1361, M_BELT: 2.4e21, M_MERC: 3.3e23,
  // People off-world (aligned; speculation): a habitat's mass a person (the 1975 Stanford torus
  // study's ~10 Mt for 10,000, mostly shielding, from memory); people a km² on other worlds'
  // surfaces (under domes and underground, at a city's density). Heritable fertility (a9): where
  // room is slack the mean growth rate rises at the additive variance in it (Fisher's fundamental
  // theorem, standard; its size from fertility's heritability ~0.2–0.3 and its spread between
  // families, from memory) toward a frontier's (R_FRONT: Malthus's colonies doubling in 25 years,
  // standard).
  M_HAB: 1e6, D_SURF: 4000, V_FERT: 1.7e-4, R_FRONT: 0.028, Z_SETTLE: 0.4,   // …, and the spread (decades of log₁₀ robots off-world) over which each world opens
  // Earth, aligned and past scarcity (a9: "the population of Earth rising rapidly once again once
  // abundance is achieved"; speculation): its room an ecumenopolis of D_ECU people a km² of living
  // land (a dense city's: Paris ~20,000, from memory) × its habitability; drawn with W_DC_P W a
  // person of datacenters (its own people's computing; drawn only).
  D_ECU: 1e4, W_DC_P: 5e3,
  // Probes to the stars (speculation): sent once the swarm takes F_PROBE of the Sun, at V_PROBE of
  // light's speed (after Armstrong and Sandberg's 50–99%, from memory); stars a cubic light-year
  // near the Sun (~0.14 a cubic parsec, from memory).
  F_PROBE: 0.01, V_PROBE: 0.5, N_STAR: 0.004, HAB_OPENS: 7,   // …; and where habitats about the Sun open (as WORLDS' `opens`)
  FOUNDERS_STAR: 1e4,                               // aligned: the people a probe starts a star's settlement with (grown or carried; speculation)
  S_ABS: 238,                                       // the sunlight Earth absorbs (W/m²: (1 − 0.3) × 1361/4, standard), which a sacrificing swarm shades by its share
  P_PAUSE: 1 / 3, T_PHASE: 30, T_CDR_P: 300, HEAT_HELD: 0.5,   // … and the waste heat 3b's coordination allows (W/m², reached as fossil carbon is phased out)     // a pause's odds (the rest aligned or not at P_ALIGN); 3b's fossil phase-out (yr, e-fold) and people's capture (yr to draw the excess CO₂ down, against an aligned AI's T_CDR)
  P_ALIGN: 0.5, P_PRESERVE: 0.5, ENDING: null,      // the endings' odds on two axes (a9: "up to chance"), drawn at early takeoff from the seed: aligned or not, Earth preserved or not ('1a' misaligned and Earth sacrificed, '1b' misaligned and preserved, '2a' aligned and sacrificed, '2b' aligned and preserved); ENDING forces one
  T_SA: 2, T_DIS: 30,                               // AI's share of the work it could do (sA) is handed to it over T_SA years; misaligned: humans' control falls toward AI's share of the work over T_DIS years (gradual disempowerment, Kulveit and others 2025, from memory), and their births with it (no floor)
  HEAT_SAC: 1000, HEAT_PRES: 0.1,                   // Earth's heat budget (W/m²) as AI comes to run things: sacrificed (Earth a radiator at ~385 K: the oceans boil) or preserved (heavy industry off-world)
  T_CDR: 30, J_CDR: 2.2e19,                         // preserved: CO₂ drawn back to CO2_0 over T_CDR years at J_CDR J a Pg C (direct air capture, ~6 GJ a t CO₂, from memory), sulfate holding the forcing at none meanwhile
  F_RUN: 40, E_BOIL: 3.7e27,       // the runaway greenhouse's forcing (W/m²: absorbed past ~282 W/m², Goldblatt and others 2013, from memory); the heat that boils the oceans away (J: 1.4e21 kg from 15 °C, standard)
  // Heat by place (batch 3e; synthesis, the values speculation): each place's wet bulb in its hottest month,
  // Stull's formula (2011) from the month's mean temperature and the column's humidity at the year's warmest
  // point, the world's warming × A_LAND added on the cached planet (land warms ~1.5× the mean, from memory;
  // live, the climate's months carry it). Outdoor work × (1 − L_HEAT σ((Tw − TW_LAB)/W_LAB)), the hot season's
  // loss (Dunne and others 2013, from memory), industry's work by its outdoor share F_OUT; heat's deaths D_HEAT a
  // year a kelvin of the hottest month's expected excess over TW_D (the year's spread, sigT), × e^{−y/Y_COOL};
  // the land unlivable outdoors past TW_MAX over W_TW (Sherwood and Huber 2010's 35 °C at the hottest hours,
  // the month's mean a degree or so below; ~31 in Vecellio and others 2022, from memory), lived in indoors by
  // those who can buy cooling (industry × (1 − e^{−y/Y_COOL})), whose power is W_COOL a person at CDD_REF
  // cooling degree-days (base 18 °C), bought as food is (W_FOOD), whatever it costs.
  A_LAND: 1.5, TW_MAX: 34, W_TW: 0.6, TW_LAB: 31, W_LAB: 1.5, L_HEAT: 0.5, F_OUT: 0.3, TW_D: 20, D_HEAT: 2e-5, Y_COOL: 10, W_COOL: 100, CDD_REF: 1000,
  R_VOL: 1e-3, R_RET: 1e-3, R_MIG: 0.5, W_HAB: 1e4,   // aligned: Earth's people leaving for space a year by choice, and off-world's coming back by choice (× Earth's habitability: half and half where it's whole; a9: "offworlders migrate back to earth too"), and leaving as Earth's habitability fails; W a person off-world (live, the runaway and the warming are the planet's: src/engine/runaway.js)
  // Energy and heat
  B_EBM: 2.09, HEAT_MAX: 11.8,     // B (W m⁻² K⁻¹); the heat fossil carbon and fusion may add (W/m²)
  P_SITES: 1, P_HEAT: 4,           // soft ceilings: sites of uneven quality (harmonic), and the heat budget (a choice, so sharp; the ending's)
  // Where people and machines are (drawn only: `places`; synthesis)
  U_SPEND: 0.5, U_IND: 0.8,        // Cantillon's cities (batch 3f): the share of the land elites' take, rent and tax alike, spent in the towns, so a farming place's urban share is U_SPEND × its take (src/engine/classes.js `take`; agrarian empires' cities ~5–10%; 0.2 drew 2.8% of the people into cities at 1 CE, the mean take of the fields' food ~0.14), toward U_IND where industry is whole (rich countries now ~80%); both from memory
  // Peoples (src/engine/peoples.js, docs/MODEL.md; synthesis, the values speculation): identity's torus (TOR
  // around: a language apart is 1, a family ~2.3); its drift (σ² a dimension a year: a language apart in ~1.25 kyr
  // parted, Romance's, from memory), its share each way's own in a place and its octaves' grid levels (~7,200 to
  // 1,800 km: each place's own walk had held the world in a quarter of the torus at contact 0.01, a9: most of it
  // visited, and at 0.0025 left neighbours a language apart, a9: splotchy), and a founder's kick (a dimension) where
  // migrants settle an empty place; contact's rate at no distance (a dialect levels in about fifty years), the distance
  // that halves it, its floor (unlike peoples still borrow and intermarry), and its share between two ways of life
  // (whole with the cities);
  // the conformist mixing's scale (near peoples average, far ones shift to the larger); the share of the way to a new
  // way of life's customs its takers take, and every point's drift toward its way's (~100 kyr: weak, a9; at ~10 kyr it held
  // the foragers' world within a unit of their point, ≈2 peoples);
  // identity's contact length, ID_L0 km, e-fold per Z_IDL of learning past writing's Z_ID0 (a band's marriages and a
  // village's, then writing's, print's, broadcast's: ~500 km at learning 6, ~1,400 at 7, the world by ~10; at
  // e^{z_L/1.75} from the first, continents had fused by farming), to ID_LMAX; the media's pull toward the world's
  // mean past it (R_MEDIA × 1 − e^{−(ℓ/L_WORLD)²}); learning's copying by how alike two places are (D_SIM, a family
  // apart, halves it: the literate's language spans spoken ones, Pollock's cosmopolis, from memory; ID_COPY of the way
  // to none, once learning is written: past Z_ID0); a common language's lift in trade's kernel (CL_TRADE: ×1.5
  // between peoples alike against strangers; gravity models find ~1.4–2, from memory); migrants carried past ID_EPS
  // of where they go a substep; peoples counted alike within D_HILL; identity stepped every DT_ID years at least.
  TOR: 8, ID_SIG2: 2e-4, ID_WHITE: 0.1, ID_OCT0: 0, ID_OCT1: 2, ID_KICK: 0.05, R_CONT: 0.02, D_CONT: 0.5, G_FLOOR: 0.02, X_WAY: 0.05, D_MIX: 0.3, F_CONV: 0.25, R_ATT: 1e-5,
  ID_L0: 100, Z_ID0: 4, Z_IDL: 1, ID_LMAX: 2e4, R_MEDIA: 0.02, L_WORLD: 1e4, DT_ID: 10,
  D_SIM: 2, ID_COPY: 1, CL_TRADE: 0.5, ID_EPS: 1e-2, D_HILL: 0.5,
  // States (batch 2a; src/engine/polities.js, docs/MODEL.md; synthesis, the values speculation; tuned to
  // Earth's history of states on the earth seed, its geography allowed for). A state's reach e-fold over C_POL0 +
  // K_POL × the trade's reach of route cost (~260 km by road at farming's start, ~1,000 by the Iron Age's), softly
  // at most L_POLMAX (~3,300 km by road; an ocean by sea); arms e-fold per Z_MIL of production, a herder's × (1 +
  // M_HERD) (the horse); allegiance toward d π^γ/(Σπ^γ + π₀^γ) (POL_G) over T_WAR; those who deliver: herders
  // DL_HERD, fishers DL_FISH, foragers none; the stateless resistance B_LOC × the region's arms × (1 + K_RUG
  // slope/0.01) × (1 + K_EXIT exit); strangers resist (× (1 + K_KIN sim)/(1 + K_KIN)); cohesion Turchin's asabiya
  // by place, R_ASA × the frontier's weight, D_ASA × the rest (a family apart, D_META; another way of life; another
  // state's at W_RIVAL), at least A_MIN, rising to the nation's A_NAT as learning passes Z_NAT (Gellner), a
  // founding's places lifted toward its founders' COH0 (Ibn Khaldun); founded at R_FORM × x²/(1 + x²), x a stateless
  // city's people over N_STATE (softly: the first states found at cities of ~a third of it, Uruk's tens of
  // thousands; at 2 × 10⁴, ~2 kyr before Uruk's date), a successor's and a dynasty's seat over N_SEC; a lost capital's cohesion × CAP_LOSS; gone under N_DIE people; capitals marked past
  // N_MARK; identity pulled toward the capital's at R_STATE × the share held (a9: softly); stepped with the people (a9:
  // at the economy's pace), at most every DT_POL years (a day); shares past S_MIN.
  DT_POL: 1 / 365.25, T_WAR: 20, POL_G: 3, B_LOC: 0.012, K_RUG: 1, K_EXIT: 2, Z_MIL: 1.5, M_HERD: 2, Z_RIDE: 4.6, W_RIDE: 0.15, DL_HERD: 0.5, DL_FISH: 0.5,
  C_POL0: 1000, K_POL: 25, L_POLMAX: 1e5, K_KIN: 1, S_MIN: 1e-3, D_META: 2, R_ASA: 0.07, D_ASA: 0.005, COH0: 0.7, A_MIN: 0.03, A_NAT: 0.6, Z_NAT: 6.5, W_NAT: 0.3,
  R_FORM: 5e-3, N_STATE: 1e5, N_SEC: 2e4, N_DIE: 1000, CAP_LOSS: 0.7, N_MARK: 1e6, R_STATE: 0.002, W_RIVAL: 0.1,
  // What states do (speculation): war's toll where allegiance moves, W_DEATH of those changing hands and W_WORKS
  // of the works by the share moved; the state's granaries widen a place's store × (1 + G_STATE × the share held);
  // trade across a border at B_TRADE (McCallum's border effect, ~2–20× by era and estimate, from memory); rivalry
  // with peer states lifts new ideas × (1 + K_RIVAL × the border's share facing them; a9: contested, so weak). The
  // toll's refugees and captives move together at most every DT_TOLL years (each place's year's: `settle`).
  W_DEATH: 0.05, W_WORKS: 0.2, G_STATE: 0.5, B_TRADE: 0.5, K_RIVAL: 0.2, DT_TOLL: 1,
  // Empires (batch 2b, landing 1; synthesis): power projected past a state's own people, F_PROJ of a place's
  // region's arms (garrisons and the troops raised there) e-fold over LP of route cost from the capital, LP =
  // L_PROJ × i/(i + I_PROJ), i the industry of the state's core (steam navies and the telegraph, which a
  // little industry builds: opened with the open sea's navigation, every state projected alike and the
  // pre-industrial world merged into a few; opened at the capital's knowledge, the first industrial states'
  // capitals were short of it for a century; in proportion to industry, the reach came after the wealth that
  // armed it had spread); a schooled
  // place resists strangers' rule × e^{−K_SELF (1 − likeness)} (Gellner's congruence of state and nation:
  // decolonization, the breakup of empires by nation).
  // Arms with industry: × (1 + K_ARM × industrial income a person over the world's mean): a great power's
  // is its wealth against the others' (Kennedy, from memory), and the troops a state raises overseas are
  // armed at its own. (At F_PROJ 0.3 and K_ARM 2, set while incomes barely parted, once they parted as
  // history's did the first industrial states took their unindustrialized neighbours, alike peoples whom
  // no nationalism defends: at early takeoff ~4 effective states, the largest with half the world.)
  F_PROJ: 0.1, L_PROJ: 2e4, I_PROJ: 0.05, K_SELF: 1, K_ARM: 0.5,
  // Empires overseas (batch 4b, src/engine/polities.js; synthesis, the values speculation): power projected by
  // sail once the capital navigates the open ocean (People.nav), e-fold over L_PROJ_S of route cost (short of
  // steam's: Lisbon's ~20,000 km to Goa e-fold twice), toward steam's L_PROJ as its core has industry; each market
  // weighs the KJ_PROJ states projecting most into it. Strangers die: the projection × 1/(1 + m T_TOUR), m a
  // stranger's deaths a year there (src/engine/pathogens.js, `seasoning`; a garrison's tour, its officials'),
  // quinine cutting them by F_QUIN past Z_QUIN of learning over W_QUIN (the 1850s: Curtin, from memory).
  // Balancing (realism's balance of power: Waltz, from memory; speculation as a flux): a state's power at
  // places another state holds ÷ (1 + K_BAL × what its rivals field against it over its own), each rival's
  // weighted by how far the state outweighs it. Captives (batch 3's deferred forced migration): F_CAPT of war's
  // toll and of the raided, carried to where coerced labour earns most (the KD_CAPT best markets a source
  // reaches), the product a worker past Y_COER × the hold × the open room, D_PASS of them dying a year at sea
  // (~12–15% across the Atlantic, from memory). Coercion's weight K_COER falls as schooling and the media spread
  // (abolition: one norm for serfdom and slavery; speculation as a mechanism).
  L_PROJ_S: 1e4, KJ_PROJ: 4, T_TOUR: 5, Z_QUIN: 7.0, W_QUIN: 0.2, F_QUIN: 0.85, K_BAL: 1,
  F_CAPT: 0.2, KD_CAPT: 4, Y_COER: 1, D_PASS: 2,
  // Classes (batch 3a, src/engine/classes.js; synthesis, the values speculation): each way's elite's most
  // claim (herders' 0.25 of the herds' increase, fishers' 0.15 of the catch, farmers' half the harvest,
  // sharecropping's; the city's elite 0.2 of what it takes in, and capital's ALPHA of its goods), cut
  // e-fold-ish where the land about is open, X_EXIT of spare room halving it, a state's hold raising that
  // K_COER-fold (Domar's serfdom); an elite lives at C_E × the place's mean income; elites past their
  // positions fall back over T_DOWN, empty positions fill over T_UP, stepped H_CLS years at most. Stress:
  // immiseration below Y_COMF food and goods a person (and K_FAM × famine's rate), saturating over M0;
  // the elites' overproduction over E0; the state's fiscal strain × K_SFD. At ψ = 1: cohesion spent at
  // D_PSI a year, internal war's deaths W_IW and works W_IWW a year, the elites culled K_CULL a year.
  TH_W: [0, 0.25, 0.15, 0.5, 0.2], X_EXIT: 0.1, K_COER: 2, C_E: 10, T_DOWN: 20, T_UP: 10, H_CLS: 10,
  Y_COMF: 1.15, K_FAM: 5, M0: 0.05, E0: 0.5, K_SFD: 0.5, D_PSI: 0.02, W_IW: 0.004, W_IWW: 0.01, K_CULL: 0.03,
  // Coordination (batch 3f; a9; speculation): the elite as a factor, Y = A E^μ L^{1−μ} by way of life
  // (src/engine/classes.js `coord`, `mu`), μ the functional share: near none for foragers, herders and
  // fishers, the fields' × (1 + K_MU × their canals' and terraces' share), the cities' toward MU_IND with
  // industry (managers' and owners' share of the work, a few percent to a tenth, from memory); the people
  // organize themselves to S0_MU of μ without one.
  MU: [0, 0.005, 0.005, 0.02, 0.04], K_MU: 2, MU_IND: 0.08, S0_MU: 0.25,
  // Secession (batch 3b, src/engine/polities.js; synthesis, the values speculation): a held city's successor at
  // R_SEC a year at most, as its region's resistance passes its state's hold there (ρ^G/(1 + ρ^G), G = SEC_G),
  // as far as it's organized (its cohesion about A_ORG) and × (1 + K_SECP ψ); a schooled stateless place founds × (1 + K_NATF × its schooling); the border norm slows a state's
  // gains of places another state holds × (1 + K_NORM × the media's span × φ(what the rest field against it)).
  R_SEC: 0.02, SEC_G: 3, A_ORG: 0.3, K_SECP: 3, K_NATF: 10, K_NORM: 10,
  // The machines fight (a9, 2026-11-30; speculation): their work at a place counts in its arms as K_MACH people each.
  // Self-improvement by group (speculation): K_RSI of its AI research's share of the world's algorithmic advance is
  // made again in its labs (People.aiAfter).
  // Supply (a9; synthesis, the value speculation): a state's arms and projection count as far as its holdings link
  // them to its capital, the link's weakest held share h by h (1 + H_SUP)/(h + H_SUP) (src/engine/polities.js, `supply`).
  K_MACH: 1, H_SUP: 0.05, K_RSI: 1,
  // Capacity and tribute (batch 3c, src/engine/polities.js; synthesis, the values speculation): a state's fiscal
  // capacity κ from KAP0 at founding, raised by war's pressure over T_KUP toward a ceiling KAP0 + (1 − KAP0)
  // σ((z − Z_KAP)/W_KAP) by its capital's production (its techniques of rule; Z_KAP a little past riding's), falling in
  // peace over T_KDN; what it doesn't administer sends F_TRIB of what direct rule would (vassals keep their
  // rent and pay tribute), and K_RENT of the land elites' rent becomes tax where it does. The steppe: a
  // herders' state founded as x² = (1 + the horse) × its region's herders × its settled people / N_CAMP²
  // passes 1, F_RIDE of its riders' arms massed anywhere in its reach (as its own arms there),
  // administering its herders alone, its power past them tribute, at most T_TRIB of what the place's
  // administrators take, and raids killing W_RAID × the tribute's share of the stateless a year; a
  // tributary's city falls to it at R_SEC × ψ × the tribute's saturation a year (conquest); the horse's edge
  // fades as the world's best production passes Z_GUN over W_GUN (gunpowder). A state's identity drawn
  // toward its capital's people over T_DYN.
  // Pathogens (batch 4a, src/engine/pathogens.js; synthesis, the values speculation): the table's slots; births,
  // H_SPILL a person a year at a whole herd's or K_WILD a whole wild host's contact × the crowding (the wild hosts
  // W_WILD + (1 − W_WILD) × the vectors' climate), at most SPILL_MAX a step, stillborn where it can't pass and
  // its reservoir there is under R_EPS; traits drawn at birth, R0 lognormal about R0_MED (σ R0_SIG), the
  // infectious period D (yr), immunity's waning (/yr) and virulence log-uniform over their ranges, the vector's
  // share uniform, a reservoir F_RES of the time, log-uniform from R_RES to 1; crowding (ρ/(ρ + RHO_PATH))^Q_PATH
  // × (1 + K_CITY × the city's share), the host's envelope CLIM_S × ENV_W; persistence σ(ln(I*/I_MIN)/W_P)
  // (I_MIN from measles' critical community size, ~2.5–5 × 10⁵: Bartlett 1957, from memory); an endemic
  // pathogen's epidemics at L_END a year; introductions L_INTRO a year at a whole prevalence and contact (a trade
  // partner's × e^{−T/(D G_TRANS)}, its journey's years T against G_TRANS generations of infection on the way), the
  // land neighbours' at K_LAND of a market partner's, the reservoir's L_RES a year at its whole; deaths ×
  // (1 + K_COLL × S^Q_COLL × (1 − medicine's reach), S the place's virgin soil: its grown people taken sick for the
  // first time by cases brought in (not those an endemic pool keeps among its own), this pathogen's and its recent
  // ones' fading over T_SICK years, the exposed taken to be the grown first (no ages: the grown's never-exposed share
  // 1 − e e^{b A_NURSE}, A_NURSE the years a child is nursed by the grown): the virgin-soil excess is the sick nursing
  // the sick and the fields untended, worst when the diseases come together, and medicine ends it (round 2: ungated
  // and by one epidemic alone, raising it swept industry's own new pathogens through the world at ×31, and at 40 the
  // agrarian world's plagues held it under 50 M people; S as every case's share made a crowd's endemic churn an
  // excess, and less its usual over T_USUAL still did, the pathogens circulating growing from ~7 to the table's 32
  // through the agrarian boom faster than a usual follows: at 10 the industrial era stalled at ~0.3 B; S as an
  // introduction's event alone missed a continent's spread from place to place, the Americas falling ~10% at 30;
  // the grown's first cases whole, an endemic pool's too, held the industrial era to ~1.5 B in 2000 at 10; a
  // stranger's first case, an adult's alone, is K_ADULT's);
  // an endemic childhood case kills ~1–2% (measles), a people meeting it for the
  // first time a quarter and more, all ages sick together, from memory), a case again K_RE of a first; vaccination V_COV of medicine's reach × e^{−ω/OM_VAC}; gone after
  // T_IDLE years with no case, or for a new one when the table's full, the least active under N_EVICT cases a year;
  // stepped every DT_PATH years at least; a reservoir's host ranging where land joins it to its origin within R_ENV σ of its climate.
  // Round 2's values: K_COLL 30 (the virgin-soil form's survey: the Americas' fall ~35–50%, the industrial era whole) and
  // G_TRANS 4 → 1.6 (the joint fit's step; on eight draws within the noise of 2).
  P_MAX: 32, H_SPILL: 4e-10, K_WILD: 0.5, W_WILD: 0.25, SPILL_MAX: 4, R_EPS: 1e-3,
  R0_MED: 1.5, R0_SIG: 0.9, D_PATH: [0.01, 0.5], OM_PATH: [0.001, 0.3], V_PATH: [0.0003, 0.05], F_RES: 0.3, R_RES: 1e-3,
  RHO_PATH: 2, Q_PATH: 0.5, K_CITY: 1, ENV_W: 1, I_MIN: 450, W_P: 0.5, L_END: 2, L_INTRO: 1e4, K_LAND: 0.01, L_RES: 1, G_TRANS: 1.6,
  K_COLL: 30, Q_COLL: 2, T_SICK: 10, A_NURSE: 15, K_ADULT: 10, K_RE: 0.1, V_COV: 0.95, OM_VAC: 0.05, T_IDLE: 2000, N_EVICT: 1e3, DT_PATH: 1, R_ENV: 2,
  KAP0: 0.2, T_KUP: 100, T_KDN: 300, Z_KAP: 5, W_KAP: 0.75, F_TRIB: 0.3, K_RENT: 0.5,
  // A ruler renews its places' elites from its capital at κ × its share / T_REN a year (its officials, planters and
  // garrisons: the recalibration after batch 4c; speculation, an official's term and a planter's generation), against
  // their drift toward their commoners over T_DYN, so a colony's elite stays its rulers' (with T_DYN alone an unlike
  // elite ruled ~0 of the people by 1913, against Earth's empires' ~31%).
  T_REN: 50,
  N_CAMP: 1e5, F_RIDE: 0.3, T_TRIB: 0.2, W_RAID: 0.01, Z_GUN: 6.6, W_GUN: 0.15, T_DYN: 150,
  // Migration (batch 3d, `diffuse`; synthesis, the values speculation): down one potential, crowding against real
  // income, N/(K + goods) (food a person before industry, which was the crowding; goods with it after); into a
  // schooled place across a border × 1 − (1 − B_MIG) × its schooling (passports and quotas: the 1920s); between
  // peoples × (1 + K_CHAIN likeness)/(1 + K_CHAIN) (chains: migrants go to their own); × the leaving place's
  // weight of those of an age to migrate against the reference pyramid's (the young adults' share: the
  // emigration hump, Hatton and Williamson, from memory); F_FLEE of war's toll flees to the neighbours' room,
  // carrying who they are but not their state (refugees; 0.5 until batch 4b took its captives, F_CAPT, from them,
  // so war's deaths stay half its toll).
  B_MIG: 0.1, K_CHAIN: 1, F_FLEE: 0.3,
  // Settlers across the open ocean (round 2, `settlers`; synthesis, the rate speculation): R_SET a year, each
  // oceanic pair of markets relaxing toward equal crowding at it × e^{−cost/reach} × survival × chains × borders
  // (Earth's Europe sent ~50–60 M overseas 1820–1930, ~1% of its people a decade at the peak; before 1800 a few
  // million in three centuries: from memory). Without it the Americas refilled only from their own survivors.
  R_SET: 0.001, DT_SET: 10, KL_SET: 8,
  // The Histomap's record (Fig. 9, Polities.snapshot): every DT_HIST years (DT_HIST_IND with industry), the
  // states holding HIST_MIN of the world's people or more, the HIST_K largest; past HIST_MAX entries the
  // oldest half is thinned to every other.
  DT_HIST: 50, DT_HIST_IND: 5, HIST_MIN: 1e-3, HIST_K: 48, HIST_MAX: 600,
  BETA_CITY: 1.15, S_CITY_REF: 2e4, DT_PLACES: 25,   // cities' minds (synthesis on urban scaling, innovation ∝ N^β, β ~1.15–1.25: Bettencourt and others 2007, from memory): a city dweller's ideas × (its city's size/S_CITY_REF)^{β−1}, the world's minds kept (normalized over everyone), so the loop runs faster where cities are large; the cities placed again in the step every DT_PLACES years
  // Where ideas go (synthesis, a9; the size speculation): a place's new ideas are shared between the
  // domains, learning's share ½ − TILT among those who feed themselves (foragers, herders, fishers,
  // farmers: their thoughts go to their work) and ½ + TILT among city dwellers (fed by others), the
  // cell's by its city dwellers' share of its minds; each domain gains 2 × its share of the ideas, so
  // the world's ideas are kept and an even split is one number's.
  TILT: 0.15,
  R_ELITE: 4,                      // an elite's minds against a commoner's (ideas by class, batch 3f: agrarian elites mostly lettered against a few in a hundred of their commoners, the leisure besides; from memory), fed by others as city dwellers are, so their ideas lean to learning
  G_CITY: 1.25, S0_CITY: 1,       // agglomeration's exponent on a city's density (>1: the largest win, Zipf's way); the density (per km²) every site starts from
  K_CITY: 1.5, K_LOSS: 10, C_CITY0: 3000, C_NAT0: 15000,   // a city's pull on a cell's food falls e-fold over C_CITY0 + K_CITY × the trade's reach of route cost (src/engine/routes.js: ~100 km by road at farming's start, ~200 km and ~6,000 by sea at the Iron Age's knowledge; the country's scale over C_NAT0 + K_NAT × it, ~500 km by road: at the trade's reach alone, farming's largest city was a tenth of history's, ~25,000 at 65 million people), and e^{−cost/(K_LOSS reach)} of it arrives (the carriers eat the rest: grain hauled ~100 km by cart lost ~15%, from memory)
  T_URB: 40,                       // years the cities' share of a cell's food takes to follow its urban share (people move to the towns as fast as the work does, over about a generation: the nineteenth century's urbanization ran at ~0.5–1 point a year, from memory); moved at once, the countryside starved faster than it could walk to the cities
  D_CITY: 0.01,                    // deaths a year past the countryside's in a city's people (the crowd diseases: pre-industrial cities' deaths outran their births, kept up by migrants; standard, the size from memory), × the square of medicine's share still to come (sewers and clean water made the rich world's cities as healthy as its countryside by ~1900, ahead of most of medicine: from memory)
  SITE_COAST: 1.5, SITE_RIVER: 1,  // a port's and a river's pull on a city, against an inland site's
  N_CITY: 0.2, K_NATION: 48, K_NAT: 4, G_NATION: 1.3,   // the country's scale: a share of each place's cities' food drawn to the K largest cities over the markets' routes, e-fold per K_NAT × the trade's reach, by their density^G_NATION (capitals and primate cities, Rome's grain from Egypt; 35% at 1.6 ran away to one city of ~680 M)
  D_URB: 4000, D_RUR: 500, D_FAC: 30, D_DC: 500, D_SOL: 10,     // land each use takes: residents per km² of city; W/m² of factories, of datacenters, of solar farms at a sunny, dry site (from memory: dense cities 2,000–10,000 a km², heavy industry tens of W/m², datacenters hundreds to thousands, solar farms 5–10 W/m²); D_RUR the most a km² that live as countryside (the densest farmland's ~1,000, from memory): past it they live in towns, drawn as city
  SOL_FARM: 0.2, SOL_ROOM: 0.9,    // solar farms' preference for farmland against open land of the same sun (fields are worth more standing); the most of a cell's land they may cover (roads, rock, water)
  P_STEAM: 270, P_DIM: 30,         // the boiled sea's steam (bar, all of it: src/engine/runaway.js) and the pressure that dims the sunlight at the ground e-fold (the globe's steam wash; synthesis: Venus's ground, under 92 bar, is lit at a few %, from memory)
  T_WILD: 30,                      // years abandoned fields take to go back to the wild (old fields reforest in decades, from memory)
  MACH_FLOOR: 1e-3,                // the machines' footprint everywhere on living land (mines, roads, then machines wherever there is room), against its mean
  // Stepping
  T_ROUTES: 1000, T_ROUTES_IND: 40,   // years between the routes' rereadings (src/engine/routes.js `reprice`: the land, the winds, currents, sea ice and rivers, the works), and once industry builds railways
  DT_MAX: 500, DZ_MAX: 0.05, DT_MIN: 1e-5, NSUB_MAX: 4, NSUB_IND: 48,   // the spread's most substeps a step, before industry and after (its mobility needs them in the economy's 10-year steps)
  DT_EARLY: 2000,                  // the step's most before the people tip (the forager era, where nothing moves faster; after it, longer steps let several farming origins fire at once)
  T_FINE: 300,                     // years past the dial over which a step is at most a year (the ending's slow parts resolve)
  DT_ECON: 10,                     // the step's most from early takeoff on (past the fine stretch, 500-year steps set the economy oscillating: energy collapsing and recovering a step apart, the people to trillions)
  Z_SAT: 30,                       // knowledge past which nothing here changes (χ at X_MAX, β at B_MAX, energy's intensity at its floor, every source mature): held there (synthesis)
};

const ZN = ['Af', 'Am', 'Aw', 'As', 'BW', 'BS', 'Cf', 'Cs', 'Cw', 'Df', 'Ds', 'Dw', 'ET', 'EF'];
const KINDS = ['T', 'C', 'P', 'G', 'R'];   // the land's works: terraces, canals (water control), paddies, granaries, roads
const R = 6371, YEAR_S = 3.156e7, AREA_M2 = 4 * Math.PI * (R * 1e3) ** 2;
const sig = fastSig;
const T_SEA = 25;      // years a sea crossing's settlers' seasoning is read for (`diffuse`)
/**
 * A soft ceiling: x/(1 + (x/c)^p)^{1/p}, linear well below c, approaching c above (synthesis).
 * p = 1 is the harmonic form, 1/y = 1/x + 1/c (two limits in series; what many uneven units with
 * their own limits sum to: the best sites first); larger p is a sharper bound.
 */
export const softMin = (x, c, p = 1) => (x > 0 ? x / Math.pow(1 + Math.pow(x / c, p), 1 / p) : 0);
/** The wet-bulb temperature (°C) at temperature T (°C) and relative humidity rh (0–1): Stull's fit (2011, from memory; within ~1 K over 5–99% humidity and −20 to 50 °C at sea level's pressure). */
export function wetBulb(T, rh) {
  const R = Math.max(5, Math.min(99, 100 * rh));
  return T * Math.atan(0.151977 * Math.sqrt(R + 8.313659)) + Math.atan(T + R) - Math.atan(R - 1.676331) + 0.00391838 * R ** 1.5 * Math.atan(0.023101 * R) - 4.686035;
}
/** The normal distribution's partial expectation: E[(v − X)_+] for X ~ N(0, 1) is G(v) = vΦ(v) + φ(v). */
export function partialG(v) {
  const phi = Math.exp(-v * v / 2) / Math.sqrt(2 * Math.PI);
  // Φ by Abramowitz and Stegun's 7.1.26 (|error| < 1.5e-7)
  const x = Math.abs(v) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  const Phi = 0.5 * (1 + (v >= 0 ? erf : -erf));
  return v * Phi + phi;
}
/**
 * A crop's year (synthesis; PEOPLE's hungry season): `mo` the twelve months (January first), 2 where
 * a crop grows, 1 where it lies dormant (too cold: a winter wheat waits under the snow, so the cold
 * doesn't end its season), 0 where the season ends (warm but dry); `hCap` the most crops a season's
 * warmth allows, `allGap` the gap (months) where every month grows. Each season (a run of months not
 * ended) whose growing months number at least M_SEASON bears min(hCap, ⌊L/M_CROP⌋) crops (at least one),
 * each harvested at the end of its share of them. Returns { gap, grow, lean, n }: the longest span
 * between harvests (months; 12 for one harvest, and where nothing ripens), the months the crops grow,
 * the month before the harvest that ends the longest gap (−1 where none), and the harvests a year.
 */
/**
 * A river's floodplain in cell i (of `area` km²), at most FP_MAX: its valley floor, a strip W_FP √Q km wide across the
 * cell's width (the land a river waters and renews over the centuries, flooding this year or not), or as far as its
 * floods reach at their height in the year where that is further (src/engine/floods.js, the fields' `flood`: the
 * floodplain's lakes and swamps, a Tonle Sap's, the Sudd's, farmed as the water falls).
 */
export function floodplain(P, f, i, area) {
  const valley = P.W_FP * Math.sqrt(Math.max(0, f.discharge[i])) / Math.sqrt(area);
  return Math.min(P.FP_MAX, Math.max(valley, f.flood ? f.flood[i] : 0));
}

export function calendar(mo, hCap, allGap, P, out = {}) {
  let nGrow = 0, s0 = -1;
  for (let m = 0; m < 12; m++) { if (mo[m] === 2) nGrow++; if (!mo[m]) s0 = m; }
  if (nGrow === 12) { out.gap = allGap; out.grow = 12; out.lean = -1; out.n = 12 / allGap; return out; }
  // Seasons run between the months that end them; with none, one season wraps the year from the
  // first growing month after a dormant one.
  if (s0 < 0) for (let m = 0; m < 12; m++) if (mo[m] === 1 && mo[(m + 1) % 12] === 2) { s0 = m; break; }
  const harv = [];
  let grow = 0;
  if (s0 >= 0) for (let k = 1; k <= 12; k++) {
    const m0 = (s0 + k) % 12;
    if (!mo[m0] || (mo[(m0 + 11) % 12] && k > 1)) continue;   // the start of a season
    const gm = [];
    for (let L = 0; L < 12; L++) { const m = (m0 + L) % 12; if (!mo[m] || (L > 0 && m === (s0 + 1) % 12)) break; if (mo[m] === 2) gm.push(m); }
    if (gm.length < P.M_SEASON) continue;
    const h = Math.max(1, Math.min(hCap, Math.floor(gm.length / P.M_CROP)));
    for (let j = 0; j < h; j++) harv.push(gm[Math.round((j + 1) * gm.length / h) - 1]);
    grow += Math.min(gm.length, h * P.M_CROP);
  }
  out.grow = grow; out.n = harv.length;
  if (!harv.length) { out.gap = 12; out.lean = -1; return out; }
  harv.sort((a, b) => a - b);
  let gap = 0, end = harv[0];
  for (let j = 0; j < harv.length; j++) {
    const a = harv[j], b = harv[(j + 1) % harv.length], d = harv.length === 1 ? 12 : (b - a + 12) % 12;
    if (d > gap) { gap = d; end = b; }
  }
  out.gap = gap; out.lean = (end + 11) % 12;
  return out;
}
/** The share of a harvest left on average as it is eaten evenly over a gap of G years, the store losing ℓ a year: (1 − e^{−ℓG})/(ℓG). */
export const kept = (G, l) => { const x = l * G; return x > 1e-9 ? (1 - Math.exp(-x)) / x : 1 - x / 2; };
const ex = x => Math.exp(Math.min(x, 300));
const deg = r => r * 180 / Math.PI;
/** A solar farm's yield where it stands, against a dry subtropical site's (D_SOL): the sun's height and the sky's clearness (synthesis). */
const sunAt = (lat, arid) => Math.min(1, Math.cos(lat) * (0.6 + 0.4 * arid) / 0.9);

/**
 * Labour from people Lh and AI's labour-equivalents A when a share β of tasks can be automated
 * (synthesis on Aghion, Jones and Jones's task model): within the automatable tasks AI and people
 * substitute perfectly, so while A ≤ β/(1 − β) Lh the total is Lh + A; past that the people have
 * all moved to the other tasks, and the two kinds combine at elasticity σ,
 * [β^{1/σ} A^ρ + (1 − β)^{1/σ} Lh^ρ]^{1/ρ}, ρ = (σ − 1)/σ (continuous at the boundary). With
 * σ < 1 and β < 1 it is bounded by (1 − β)^{1/(σ−1)} Lh however much AI there is (Baumol).
 * Returns L and ∂L/∂A.
 */
export function taskLabor(Lh, A, beta, sigma) {
  if (!(A > 0) || !(beta > 0)) return { L: Lh, dLdA: beta > 0 ? 1 : 0 };
  if (beta >= 1) return { L: Lh + A, dLdA: 1 };
  if (A <= beta / (1 - beta) * Lh) return { L: Lh + A, dLdA: 1 };
  if (Math.abs(sigma - 1) < 1e-6) {
    const L = Math.pow(A / beta, beta) * Math.pow(Lh / (1 - beta), 1 - beta);
    return { L, dLdA: beta * L / A };
  }
  const rho = (sigma - 1) / sigma, wa = Math.pow(beta, 1 / sigma), wl = Math.pow(1 - beta, 1 / sigma);
  // In logs, so huge A neither overflows nor loses Lh.
  const la = Math.log(A), ll = Math.log(Math.max(Lh, 1e-300)), xa = Math.log(wa) + rho * la, xl = Math.log(wl) + rho * ll;
  const mx = Math.max(xa, xl), lu = mx + Math.log(Math.exp(xa - mx) + Math.exp(xl - mx)), lL = lu / rho;
  const L = Math.exp(Math.min(lL, 700));
  return { L, dLdA: Math.exp(Math.min(Math.log(wa) + (1 - rho) * lL + (rho - 1) * la, 700)) };
}

/**
 * Births and deaths (synthesis on the demographic transition's standard stages; Earth's rates from
 * memory). Food per person y_f = K/N and industrial income per person y_g (subsistence-years):
 *   births b = B_MIN + (B_PRE − B_MIN)/(1 + (y_g/Y_B)^K_B): fertility falls with industry's income,
 *     not with food (a well-fed frontier keeps its births);
 *   deaths d = m(y_g) [D_LO + (B_PRE − D_LO)/y_f] + age(y_g) while fed (disease and density: zero
 *     growth at the food capacity before medicine), plus famine F_FAM (1/y_f − 1) below it; medicine
 *     m = M_MIN + (1 − M_MIN) e^{−y_g/Y_D − U_MED μ} (μ: industry's reach past its works, `modern`) comes first, so mortality falls before fertility, and aging
 *     lifts the crude rate once fertility has fallen: m^{M_SEN} × `aging`, the cell's pyramid's senescence past
 *     the pre-industrial reference's (src/engine/cohorts.js), or without a pyramid its closure AGE
 *     (1 − e^{−y_g/Y_AGE}).
 * The harvest varies from year to year (σ, its relative spread) and a store covers shortfalls up to
 * `store` years of food: famine's expected deaths over the year's spread, F_FAM y σ G(u/(y σ)) with
 * u = 1 − store − y (G the normal's partial expectation), add what the mean shortfall alone misses
 * (none as σ → 0). This is the closure for the droughts a step of years to centuries can't resolve
 * (synthesis, as the planet's layers carry their statistics when the dial outruns them). Where the
 * planet's own years are known (`real`: the share phi of the step they cover, and the harvest's
 * anomaly over them, mean m and spread s), they stand in for that share: F_FAM y s G((u − y m)/(y s)).
 * dN/dt = N (b − d) is a logistic on either side of N = K (fed, and short), each solved exactly; a
 * step that crosses K keeps its side's law (a small error). Returns the new total, the births' and
 * deaths' rates, famine's deaths and medicine's factor on senescence.
 */
export function demography(N, K, yg, dt, P, sigma = 0, store = 0, bf = 1, real = null, aging = null, city = 0, med = 0, heat = 0, path = 0, usual = Infinity, out = {}) {
  const yp = yg > 0 ? yg : 0;
  const b = yp > 0 ? bf * (P.B_MIN + (P.B_PRE - P.B_MIN) / (1 + Math.pow(yp / P.Y_B, P.K_B))) : bf * P.B_PRE;
  // The pathogens (src/engine/pathogens.js): soft max of order 8 against usual.
  let exPath = 0;
  if (path > 0) {
    const capS = P.F_DIS * (P.D_LO + (P.B_PRE - P.D_LO) * (K > 1e-9 ? (N < K ? N / K : 1) : 1));
    const S = usual < capS ? usual : capS;
    if (S <= 0) exPath = path;
    else {
      const hi = S > path ? S : path, lw = S < path ? S : path;
      const q = lw / hi, q2 = q * q, q4 = q2 * q2;
      exPath = hi * Math.sqrt(Math.sqrt(Math.sqrt(1 + q4 * q4))) - S;
    }
  }
  let m, ms;
  if (yp === 0 && med === 0) { m = 1; ms = 1; }
  else {
    m = P.M_MIN + (1 - P.M_MIN) * fastExpNeg(yp / P.Y_D + P.U_MED * med);
    ms = Math.pow(m, P.M_SEN);
  }
  const dis = m * path;
  const cityTerm = city > 0 ? P.D_CITY * city * ((m - P.M_MIN) / (1 - P.M_MIN)) ** 2 : 0;
  const age = (aging !== null ? ms * aging : (yp > 0 ? P.AGE * (1 - fastExpNeg(yp / P.Y_AGE)) : 0)) + cityTerm + heat + m * exPath;
  const floor = m * P.D_LO + age;
  if (!(K > 1e-9)) { out.N = N * fastExpNeg(dt / 20); out.b = b; out.d = 0.05; out.famine = 0; out.m = ms; out.floor = floor; out.dis = dis; return out; }
  let r, a;
  if (N <= K) { r = b - floor; a = m * (P.B_PRE - P.D_LO) / K; }
  else { r = b - m * P.B_PRE - age + P.F_FAM; a = P.F_FAM / K; }
  // The years' famines past the mean's, held over the step.
  let dv = 0;
  if ((sigma > 1e-6 || real) && N > 0) {
    const y = K / N, u = 1 - store - y, ph = real ? real.phi : 0;
    let tot = 0;
    if (ph < 1) {
      const ys = y * sigma;
      tot += (1 - ph) * (ys > 1e-9 ? ys * fastPartialG(u / ys) : (u > 0 ? u : 0));
    }
    if (ph > 0) {
      const ys = y * real.s, um = u - y * real.m;
      tot += ph * (ys > 1e-9 ? ys * fastPartialG(um / ys) : (um > 0 ? um : 0));
    }
    const diff = tot - (u > 0 ? u : 0);
    if (diff > 0) { dv = P.F_FAM * diff; r -= dv; }
  }
  const rdt = r * dt;
  const e = Math.exp(rdt < -50 ? -50 : rdt > 50 ? 50 : rdt);
  const Nn = r > 1e-12 || r < -1e-12 ? r * N * e / (r + a * N * (e - 1)) : N / (1 + a * N * dt);
  out.N = Nn > 0 && Number.isFinite(Nn) ? Nn : 0;
  out.b = b; out.d = b - (r - a * N); out.famine = dv; out.m = ms; out.floor = floor; out.dis = dis;
  return out;
}

/**
 * Output's share of what its factors could make when it gets a share q of the energy they'd use:
 * [(1 − w) + w q^ρ]^{1/ρ}, ρ = (σ − 1)/σ, normalized to 1 at q = 1 (energy against the capital–labour
 * bundle at elasticity σ, energy's cost share w; standard KLE nesting). σ → 0 is Leontief, min(1, q).
 */
export function energyCES(q, sigma, w) {
  const rho = (sigma - 1) / sigma, xa = Math.log(1 - w), xb = Math.log(w) + rho * Math.log(Math.max(q, 1e-300)), mx = Math.max(xa, xb);
  return Math.exp((mx + Math.log(Math.exp(xa - mx) + Math.exp(xb - mx))) / rho);
}

/** Energy's cost share in the capital–labour–energy CES at knowledge z: heavy industry's share falling (batch 4.5, W_E0, Z_HEAVY). */
export function energyShare(z, P) { return P.W_E + (P.W_E0 - P.W_E) * Math.exp(-Math.max(0, z - P.Z_IND) / P.Z_HEAVY); }

/**
 * Capability (speculation, after Davidson's compute-centric framework, from memory): effective
 * compute is the compute stock × hardware's and algorithms' efficiency, e^{θ_C (z − Z_AI)} at AI's
 * knowledge z (`za`: ALG of it learning's, the rest production's); tasks'
 * requirements spread over the FLOP gap, so the automatable share of cognitive tasks is a
 * logistic in log₁₀ effective compute, 20% at X20 and ~98% FLOP_GAP orders on, and physical
 * tasks' the same GAP_P orders further (Moravec's paradox).
 */
export function capability(Kc, z, P, xH = -Infinity) {
  const s = P.FLOP_GAP / (Math.log(49) + Math.log(4)), mid = Math.log(4) * s;
  const x1 = Math.max(Math.log10(Math.max(Kc, 1e-30)) + P.THETA_C * (z - P.Z_AI) / Math.LN10 - P.X20, xH), x = P.X_CAP != null ? Math.min(x1, P.X_CAP) : x1;   // the better of its own run and the models it holds (xH, batch 4.5); a pause holds the frontier (X_CAP)
  return { x, bc: P.B_MAX * sig((x - mid) / s), bp: P.B_MAX * sig((x - P.GAP_P - mid) / s) };
}

/** Cognitive against physical tasks: [(1−Φ)^{1/σ} Gc^ρ + Φ^{1/σ} Gp^ρ]^{1/ρ}, normalized so Gc = (1−Φ)L, Gp = ΦL gives L. */
function groupCES(Gc, Gp, phi, sigma) {
  if (!(Gc > 0) || !(Gp > 0)) return sigma < 1 ? 0 : Gc + Gp;
  const rho = (sigma - 1) / sigma, xa = Math.log(1 - phi) / sigma + rho * Math.log(Gc), xb = Math.log(phi) / sigma + rho * Math.log(Gp), mx = Math.max(xa, xb);
  return Math.exp((mx + Math.log(Math.exp(xa - mx) + Math.exp(xb - mx))) / rho);
}

/**
 * Production's labour from people Lh, production's compute Kc and robots Kr at production's knowledge z
 * (the robots' bodies) and AI's za (its capability and its labour a unit of compute), with
 * the machines running at the shares `run` ({c, r, q}: production's compute, the robots,
 * research's compute; a number for all three); research's compute Kq runs AI's research minds,
 * and both stocks make the largest training runs (capability). Of production's AI
 * labour-equivalents Kc χ(z) run.c, physical work only as far as there are running bodies
 * (soft-min with the robots), the remainder cognitive; each task group by `taskLabor` (people
 * split by the groups' shares), the groups by `groupCES`.
 */
export function labour(Lh, Kc, Kr, z, run, P, Kq = 0, bmax = Infinity, za = z, xH = -Infinity) {
  const uc = typeof run === 'number' ? run : run.c, ur = typeof run === 'number' ? run : run.r, uq = typeof run === 'number' ? run : run.q;
  const chiRaw = P.X_AI * ex(P.THETA_AI * (za - P.Z_AI)), chi = chiRaw / (1 + chiRaw / P.X_MAX);
  const { bc, bp, x } = capability(Kc + Kq, za, P, xH);
  const Ar = Kq * chi * uq, Aprod = Kc * chi * uc, A = Ar + Aprod;
  const cost = P.C_R0 * Math.exp(-Math.min(Math.max(0, z - P.Z_AI) / P.Z_RC, 300)), bodies = Math.min(Kr / cost, bmax);
  const Ap = softMin(P.PHI * Aprod, ur * bodies, 4), Ac = Aprod - Ap;
  const Gc = taskLabor((1 - P.PHI) * Lh, Ac, bc, P.SIGMA).L, Gp = taskLabor(P.PHI * Lh, Ap, bp, P.SIGMA).L;
  return { L: groupCES(Gc, Gp, P.PHI, P.SIGMA_G), A, Ar, Ap, Ac, Aprod, bc, bp, x, chi, bodies, Gc, Gp };
}

/**
 * Production's labour with AI by polity (batch 4.5; `labour` without groups): each group g (People.aiGroups)
 * holds dc_g of the compute (production's and research's alike) and rb_g of the robots, at its own AI
 * knowledge za_g (its labour a unit of compute) and the better of its own training run and the models it
 * holds (xH_g: its capability); its robots are driven by its own AI. AI's work is a light good, traded as a
 * service, so the tasks are the world's: the groups' cognitive and physical AI work summed, at the
 * automatable shares their AI work weighs (the laggards' AI doing fewer of the tasks). With one group it is
 * `labour`. Robots with no place yet go with the compute (else the first could earn nowhere). With `out`, each
 * group's work and capability into it.
 */
export function labourG(Lh, Kc, Kr, z, run, P, Kq, bmax, za, G, out = null) {
  if (!G) return labour(Lh, Kc, Kr, z, run, P, Kq, bmax, za);
  const uc = typeof run === 'number' ? run : run.c, ur = typeof run === 'number' ? run : run.r, uq = typeof run === 'number' ? run : run.q;
  const cost = P.C_R0 * Math.exp(-Math.min(Math.max(0, z - P.Z_AI) / P.Z_RC, 300));
  let Ar = 0, Aprod = 0, Ap = 0, bodies = 0, wc = 0, wp = 0, sw = 0, cb = 0, cp = 0, cx = 0, x = -Infinity, ds = 0, rs = 0;
  for (let g = 0; g < G.n; g++) rs += G.rb[g];
  for (let g = 0; g < G.n; g++) {
    const d = G.dc[g], r = rs > 0 ? G.rb[g] : d, chiRaw = P.X_AI * ex(P.THETA_AI * (G.za[g] - P.Z_AI)), chi = chiRaw / (1 + chiRaw / P.X_MAX);
    const cap = capability((Kc + Kq) * d, G.za[g], P, G.xH[g]);
    const ar = Kq * d * chi * uq, apr = Kc * d * chi * uc, bo = r > 0 ? Math.min(Kr * r / cost, bmax * r) : 0, ap = softMin(P.PHI * apr, ur * bo, 4);
    Ar += ar; Aprod += apr; Ap += ap; bodies += bo; x = Math.max(x, cap.x);
    wc += (apr - ap) * cap.bc; wp += ap * cap.bp; sw += apr - ap; cb += d * cap.bc; cp += d * cap.bp; cx += d * chi; ds += d;
    if (out) { out.Ac[g] = apr - ap; out.Ap[g] = ap; out.Ar[g] = ar; out.x[g] = cap.x; out.bc[g] = cap.bc; }
  }
  const bc = sw > 0 ? wc / sw : ds > 0 ? cb / ds : 0, bp = Ap > 0 ? wp / Ap : ds > 0 ? cp / ds : 0, Ac = Aprod - Ap, A = Ar + Aprod;
  const Gc = taskLabor((1 - P.PHI) * Lh, Ac, bc, P.SIGMA).L, Gp = taskLabor(P.PHI * Lh, Ap, bp, P.SIGMA).L;
  return { L: groupCES(Gc, Gp, P.PHI, P.SIGMA_G), A, Ar, Ap, Ac, Aprod, bc, bp, x, chi: ds > 0 ? cx / ds : 0, bodies, Gc, Gp };
}

/**
 * The follow dial's rate of change (/yr): what changes fastest, growing or shrinking, among the
 * record's keys, each counted from the scale where it shows (`x0`: ln(x + x0), so a quantity
 * appearing from nothing ramps the pace in rather than setting it at once; the hard floors these
 * replace had the dial drop two decades in a second as the first fields, the first works and AI's
 * first labour came). Each revolution counts its own growth: the farmed land (from ~2% of the
 * agrarian world's), energy (from a terawatt), AI's labour (from 10⁸ workers' worth), and from early
 * takeoff the people on Earth and off it (what the ending moves). The keys combine as a soft maximum
 * (their rates' 4-norm: the lead passing from one to another doesn't step the dial), over a window of
 * about a doubling at the pace over the last 20 steps (at least 3 steps, at most 60), so a step's
 * length doesn't set it.
 */
export const FOLLOW_KEYS = {
  before: [['minds', 0], ['farmA', 1e6], ['energy', 1e12], ['AI', 1e8]],
  after: [['minds', 0], ['AI', 1e8], ['energy', 1e12], ['earth', 0], ['space', 1e7]],
};
export function paceOf(h, present) {
  const n = h.length;
  if (n < 2) return 0;
  const keys = present ? FOLLOW_KEYS.after : FOLLOW_KEYS.before, b = h[n - 1];
  const over = j => {
    const a = h[j], dt = b.t - a.t;
    if (!(dt > 0)) return 0;
    let s = 0;
    for (const [k, x0] of keys) {
      const u = (a[k] || 0) + x0, v = (b[k] || 0) + x0;
      if (u > 0 && v > 0) s += (Math.log(v / u) / dt) ** 4;
    }
    return s ** 0.25;
  };
  const g0 = over(Math.max(0, n - 21));
  if (!(g0 > 0)) return g0;
  let j = n - 1;
  while (j > 0 && n - j < 60 && b.t - h[j - 1].t <= Math.LN2 / g0) j--;
  return over(Math.max(0, Math.min(j, n - 4)));
}

/**
 * The robots at work on Earth (worker-equivalents; synthesis): the physical work its own economy
 * needs, the jobs its workers' physical tasks filled (Φ Lh), or its share sE of the energy where that
 * is more (a sacrificed Earth's industry), together as a soft maximum and at most all of them; the
 * rest go off-world as it opens (aS). (By the energy's share alone, a preserved Earth on 51 TW of
 * fusion beside a swarm's 10²⁵ W kept a million robots.) Where they're counted and drawn only.
 */
export function earthBots(Ap, Lh, sE, aS, P) {
  if (!(Ap > 0)) return 0;
  const need = Math.pow(Math.pow(P.PHI * Lh / Ap, 4) + Math.pow(sE, 4), 0.25);
  return Ap * (1 - aS * Math.max(0, 1 - need));
}

/**
 * Heritable fertility (speculation on Fisher's fundamental theorem, standard): the mean growth rate
 * past replacement rises at the additive variance in it, V_FERT, where room is slack (s, 0–1), and
 * the variance erodes as it nears a frontier's R_FRONT: dr/dt = V s (1 − r/R), stepped exactly.
 */
export function fertility(r, s, dt, P) {
  return P.R_FRONT - (P.R_FRONT - r) * Math.exp(-P.V_FERT * s * dt / P.R_FRONT);
}

/**
 * People moving between Earth (N) and off-world (S) over dt (aligned): out at a = open (R_VOL +
 * R_MIG (1 − hE)) a person a year as far as there's room off-world, back at b = open R_RET hE as far
 * as Earth has room (RE). Returns the net moved off-world (back if negative).
 */
export function migration(N, S, room, RE, open, hE, dt, P) {
  const a = open * (P.R_VOL + P.R_MIG * (1 - hE)), b = open * P.R_RET * hE;
  const out = Math.min(N * (1 - Math.exp(-a * dt)), Math.max(0, room - S));
  const back = N > 0 ? Math.min(S * (1 - Math.exp(-b * dt)), Math.max(0, RE - (N - out))) : 0;
  return out - back;
}

/** The saving rate by class (batch 3f): S_CAP of capital's income, S_WAGE of the rest, capital's the share α + (1 − α) sA (AI's work its owners'). */
/**
 * The eras' thresholds in knowledge, by the domain each needs: farming's and industry's in production, AI's in
 * learning (its knowledge `za` mostly its algorithms', on learning: ALG). The Knowledge map draws each as a
 * line where a place's knowledge crosses it (`marks`).
 */
export const ERAS = { production: ['Z_FARM', 'Z_IND'], learning: ['Z_AI'] };
/** The eras' thresholds under parameters P (`ERAS`). */
export function marks(P) { return Object.fromEntries(Object.entries(ERAS).map(([k, v]) => [k, v.map(z => P[z])])); }

export function saveRate(P, sA = 0) { const k = P.ALPHA + (1 - P.ALPHA) * sA; return P.S_CAP * k + P.S_WAGE * (1 - k); }

/** A fresh industrial economy (before industry: off). */
export function newEconomy(P) {
  return { on: false, Kf: 0, Kc: 0, Kq: 0, Kr: 0, Ke: [0, 0, 0, 0], S: P.FOSSIL, sA: 0, Es: 0, EfoodGot: 0, EcdrGot: 0, capU: P.HEAT_MAX * AREA_M2, X: 0, I: 0, Y: 0, Ypot: 0, avail: 1, A: 0, chi: 0, beta: 0, betaP: 0, AAI: 0, AIr: 0, Ap: 0, bodies: 0,
    need: 0, Ef: 0, Er: 0, Eu: 0, Emat: 0, Ecomp: 0, burned: 0, heat: 0, aer: 0, Lh: 0, z: 0 };
}

/** The world economy as one market (no friction): every share whole. */
const ONE = { n: 1, chi: Float64Array.of(1), pf: Float64Array.of(1), phi: Float64Array.of(1), dc: Float64Array.of(1), rb: Float64Array.of(1), food: Float64Array.of(1), gam: Float64Array.of(1) };

/**
 * One step of the world's industrial economy over dt years, given its workers Lh and its knowledge
 * z (the industrial cells' mean): output held to the energy it gets, investment to energy first and
 * then between fixed capital and compute by their marginal products, capital worn and built exactly
 * for a steady inflow, fossil carbon burned, materials drawn.
 *
 * Energy by market (batch 4.5, `M`; one market without it): each market m holds χ_m of the output's
 * capital–labour bundle, pf_m of the fossil plants (yielding φ_m on the fuel the steam layer brings,
 * People.fuel), dc_m of the datacenters, rb_m of the robots and food_m of Earth's food and cooling power.
 * Its fossil plants serve it alone; surface solar reaches it by its grid's share gam_m, space solar (beamed)
 * and fusion (built at the loads) every market, off-world's loads first. Each market's output is its
 * own bundle at the energy it gets, X_m g(q_m), and its energy's price its marginal product λ_m (no
 * market to clear: People.regional builds where it pays). Into M.out per market: Y, q, lam, sKL, Ef,
 * need, gap. One market reproduces the world's KLE CES exactly (homogeneous of degree one).
 */
export function industrialStep(E, { Lh, z, za = z, A: Aw = null, eff = 1, Efood = 0, Eoff = 0, Ecdr = 0, ending = null, sA = 0, capR: capR0 = null, capS: capS0 = null, keepF: keep = 1, heatB: heat0 = null, M = null, G = null }, dt, P) {
  const mk = M || ONE, nm = mk.n, chi = mk.chi, pf = mk.pf, phi = mk.phi, dc = mk.dc, rb = mk.rb, fd = mk.food, gam = mk.gam, wE = energyShare(z, P);
  if (!mk.out || mk.out.Y.length !== nm) mk.out = Object.fromEntries(['Y', 'q', 'lam', 'sKL', 'Ef', 'need', 'gap', 's2', 'take'].map(k => [k, new Float64Array(nm)]));
  const mo = mk.out;
  const rr = P.R_ER0 * sig((z - P.Z_REN) / P.W_REN), ru = P.R_EU0 * sig((z - P.Z_FUS) / P.W_FUS);
  const rf = E.S > 0 ? P.R_EF0 * Math.sqrt(E.S / P.FOSSIL) : 0;
  const A = Aw ?? P.A_I0 * ex(P.THETA_I * (z - P.Z_IND)), sv = saveRate(P, sA);   // `A`: the places' (People.placeShares), else one place at z
  // The robots this step can field: the paid-for bodies, as far as the fleet's ramp has grown.
  const bmax = Math.max(P.B_SEED, E.Bc || 0) * Math.exp(dt / P.T_ROB), bodyCost = P.C_R0 * Math.exp(-Math.min(Math.max(0, z - P.Z_AI) / P.Z_RC, 300));
  // AI by polity (batch 4.5, `G`: People.aiGroups; the world as one without it).
  const lab = (Kc, Kr, run, bm, out = null) => labourG(Lh, Kc, Kr, z, run, P, E.Kq, bm, za, G, out);
  const T0 = lab(E.Kc, E.Kr, 1, bmax);
  // Energy: compute's power, materials' for building, output's (its intensity falling with z).
  const eY = P.E_MIN_Y + (P.E_SUB - P.E_MIN_Y) * Math.exp(-(z - P.Z_IND) / P.Z_EFF);
  // Ores' grades fall smoothly past the crust's rich ones (Skinner's barrier as a gap in the grades' distribution).
  const XC = P.X_CRUST * (E.oreRich ?? 1);   // this planet's rich ores (the ore map's richness)
  const grade = 1 - (1 - P.G_B) * Math.log10(1 + softMin(E.X, XC, 4) / P.X_SCALE) / Math.log10(1 + XC / P.X_SCALE);
  let em = P.E_M0 / grade * (1 + (P.SKINNER - 1) * sig((E.X - XC) / (0.25 * XC)));
  // Off-world industry: space solar (no heat on Earth), and materials from asteroids where they
  // cost less than the crust's ores (their share aA, a smooth switch; the crust draws down only by
  // the rest).
  const aS = sig((z - P.Z_SPACE) / P.W_SPACE), rs = P.R_ES0 * aS;
  const aA = aS * sig(Math.log(em / P.E_SPACE) / P.W_INV);
  em = em * (1 - aA) + P.E_SPACE * aA;
  const Ecomp = P.W_C * (E.Kc + E.Kq) + P.W_R * T0.Ap;   // compute's power, and the working robots', at full running
  // Capacities: surface renewables and space solar approach their ceilings as the best sites fill
  // (harmonic); fossil carbon and fusion share Earth's heat budget (sharp: a choice). The budget is
  // people's (HEAT_MAX) until AI runs things (its share of the work, sA), then the ending's: a
  // sacrificed Earth is a radiator, a preserved one keeps its heavy industry off-world and its
  // fossil carbon in the ground.
  const heatB = heat0 ?? (ending ? P.HEAT_MAX * (1 - sA) + (ending.preserve ? P.HEAT_PRES : P.HEAT_SAC) * sA : P.HEAT_MAX);   // `heatB`: a paused world's own
  const keepF = (ending && ending.preserve ? 1 - sA : 1) * keep;   // `keep`: a paused world's own phase-out
  // Surface solar's ceiling is the land it may stand on (People.solarRoom: D_SOL W/m² where the
  // sun is best, less as it weakens; by default all Earth's land, 1.49e14 m², standard); space
  // solar's what its material builds (People.swarmRoom; by default the whole Sun).
  const capR = capR0 ?? P.D_SOL * P.SOL_ROOM * 1.49e14, capU = heatB * AREA_M2, capS = capS0 ?? P.L_SUN;
  E.capR = capR;
  const cr = softMin(E.Ke[1] * rr, capR, P.P_SITES), cs = softMin(E.Ke[3] * rs, capS, P.P_SITES);
  E.cs = cs;
  // The fossil plants' mean yield on their fuel (φ by where they stand), and where the next would be built (the last step's gaps).
  let phiF = 0, dcs = 0;
  for (let m = 0; m < nm; m++) { phiF += pf[m] * phi[m]; dcs += dc[m]; }
  if (!(E.Ke[0] > 0)) phiF = 1;
  const phiN = mk.phiG ?? phiF;
  // The markets with anything to make or run (the rest none: their output and power stay nothing).
  const act = mk.act && mk.act.length >= nm ? mk.act : (mk.act = new Int32Array(nm));
  let na = 0;
  for (let m = 0; m < nm; m++) { if (chi[m] > 0 || rb[m] > 0) act[na++] = m; else { mo.Y[m] = 0; mo.q[m] = 0; } }
  const h0 = E.Ke[0] * rf * keepF * phiF + E.Ke[2] * ru, hk = h0 > 0 ? softMin(h0, capU, P.P_HEAT) / h0 : 1;
  const cfw = E.Ke[0] * rf * keepF * hk, cf = cfw * phiF, cu = E.Ke[2] * ru * hk, foot = cs + cu;   // fusion and space solar footloose
  const Kf3 = A * Math.pow(Math.max(E.Kf, 0), P.ALPHA), Yfull = Kf3 * Math.pow(T0.L, 1 - P.ALPHA);
  // Returns at the margin: a renewable's falls as the sites fill, the heat budget's as it's spent.
  const mR = Math.pow(1 + Math.pow(E.Ke[1] * rr / capR, P.P_SITES), -1 - 1 / P.P_SITES), mH = h0 > 0 ? Math.pow(1 + Math.pow(h0 / capU, P.P_HEAT), -1 - 1 / P.P_HEAT) : 1;
  const mS = Math.pow(1 + Math.pow(E.Ke[3] * rs / capS, P.P_SITES), -1 - 1 / P.P_SITES);
  const gR = mk.gR0 ?? 1;   // how far surface solar reaches (the grids' share, by need, the last step)
  const rets = [rf * keepF * mH * phiN, rr * mR * gR, ru * mH, rs * mS], wts = rets.map(r => r ** 4), ws = wts.reduce((a, b) => a + b, 0);
  const rbar = ws > 0 ? wts.reduce((a, w, k) => a + w * rets[k], 0) / ws : 0, Ke = E.Ke.reduce((a, b) => a + b, 0);
  const rho = (P.SIGMA_E - 1) / P.SIGMA_E, hc = Math.max(1e-3 * E.Kc, 1), hr = Math.max(1e-3 * E.Kr, 1);

  // The step at an investment share s: building takes materials, and their energy, in the step's
  // own investment, so it is part of output's energy per unit (eY + em M_K s). The share realized
  // falls as the share charged rises (dearer output, energy's worth at the margin down, fewer
  // investments clearing their cost), so the step's share is the one fixed point, by bisection.
  // (Charged on the last step's investment, a large step's building took the next step's energy
  // and output flipped step to step.)
  const plan = s => {
    const eYM = eY + em * P.M_K * s, Yf = eYM * Yfull, Wcd = P.W_C * (E.Kc + E.Kq), Wr0 = P.W_R * T0.Ap;
    // Each market's want at full power. Surface solar reaches each market as far as its grid does; space
    // solar (beamed) and fusion (built at the loads) reach all, off-world's loads first; each market's fossil
    // plants make up the rest (the world's dispatch order: renewables, space solar, fusion, fossil carbon;
    // fossil carbon and fusion share Earth's heat budget, sunlight adds no heat).
    // Each pool goes to the wants it reaches in the world's order (people's food and capture, research's compute,
    // production's, the robots, output), each class's share alike wherever it reaches: so a pool reaching all
    // markets alone is the world's dispatch exactly.
    const sOff = Math.min(Eoff, foot), Wq = P.W_C * E.Kq, Wc = P.W_C * E.Kc;
    const want = (k, m) => (k === 0 ? Efood * fd[m] + Ecdr * chi[m] : k === 1 ? Wq * dc[m] : k === 2 ? Wc * dc[m] : k === 3 ? Wr0 * rb[m] : Yf * chi[m]);
    let need = 0;
    for (let m = 0; m < nm; m++) { let n1 = 0; for (let k = 0; k < 5; k++) n1 += want(k, m); mo.need[m] = n1; need += n1; }
    const fR = [0, 0, 0, 0, 0], fF = [0, 0, 0, 0, 0];
    let left = cr;
    for (let k = 0; k < 5; k++) { let w = 0; for (let m = 0; m < nm; m++) w += gam[m] * want(k, m); fR[k] = w > 0 ? Math.min(1, left / w) : 1; left = Math.max(0, left - fR[k] * w); }
    left = foot - sOff;
    for (let k = 0; k < 5; k++) { let w = 0; for (let m = 0; m < nm; m++) w += (1 - gam[m] * fR[k]) * want(k, m); fF[k] = w > 0 ? Math.min(1, left / w) : 1; left = Math.max(0, left - fF[k] * w); }
    // In each market: people's food and shelter first (what the land can't carry), then drawing down CO₂;
    // then research's compute (its budget pays for it), production's compute (the brains, cheap per
    // worker-equivalent), then the robots only as far as their work pays for the power it takes from
    // output (the running share that makes the most output); the rest is output's and its building's.
    // Energy against the capital–labour bundle is a CES of low elasticity, normalized so the output the
    // factors could make is what full energy gives (standard KLE nesting); σ_E → 0 is Leontief.
    let usedR = 0, usedF = sOff, Ef = 0, sF = sOff, sC = 0, sup = 0, uq = 0, uc = 0, s2 = 0, gap = Math.max(0, Eoff - foot);
    for (let m = 0; m < nm; m++) {
      let tR = 0, tF = 0;
      for (let k = 0; k < 5; k++) { const w = want(k, m), r = gam[m] * fR[k]; tR += w * r; tF += w * (1 - r) * fF[k]; }
      const n1 = mo.need[m], take = tR + tF, cfm = cfw * pf[m] * phi[m], ef = Math.min(cfm, Math.max(0, n1 - take)), sup0 = take + ef;
      const f1 = Math.min(Efood * fd[m], sup0), c1 = Math.min(Ecdr * chi[m], sup0 - f1), su = sup0 - f1 - c1;
      const Eq = P.W_C * E.Kq * dc[m], u1 = Eq > 0 ? Math.min(1, su / Eq) : 1, s1 = su - u1 * Eq;
      const Epc = P.W_C * E.Kc * dc[m], u2 = Epc > 0 ? Math.min(1, s1 / Epc) : 1, s2m = Math.max(0, s1 - u2 * Epc);
      mo.take[m] = take; mo.Ef[m] = ef; mo.s2[m] = s2m; mo.gap[m] = Math.max(0, n1 * (1 + P.MARGIN) - cfm - tR - tF);
      usedR += tR; usedF += tF; Ef += ef; sF += f1; sC += c1; sup += su; uq += u1 * dc[m]; uc += u2 * dc[m]; s2 += s2m; gap += mo.gap[m];
    }
    uq = dcs > 0 ? uq / dcs : 1; uc = dcs > 0 ? uc / dcs : 1;
    const Er = Math.min(cr, usedR), Es = Math.min(cs, usedF), Eu = Math.min(cu, usedF - Es), sup0 = usedR + usedF + Ef;
    const outAt = (ur, write = false) => {
      const T = lab(E.Kc, E.Kr, { c: uc, r: ur, q: uq }, bmax, write && G ? G.out : null), Ypot = Kf3 * Math.pow(T.L, 1 - P.ALPHA), wr = P.W_R * T.Ap;
      let Y = 0, Eo = 0;
      for (let i = 0; i < na; i++) {
        const m = act[i], X = chi[m] * Ypot, eo = Math.max(0, mo.s2[m] - wr * rb[m]), q = X > 0 ? eo / (eYM * X) : 0, y = X > 0 ? X * energyCES(q, P.SIGMA_E, wE) : 0;
        Y += y; Eo += eo;
        if (write) { mo.Y[m] = y; mo.q[m] = q; }
      }
      return { T, Ypot, Eo, Y };
    };
    // The robots' share their power allows (W_R Ap ≤ s2, inverting the soft-min), then the best within it.
    const Tc = lab(E.Kc, E.Kr, { c: uc, r: 1, q: uq }, bmax), xP = P.PHI * Tc.Aprod, aMax = s2 / P.W_R;
    let urMax = 1;
    if (xP > aMax && Tc.bodies > 0) urMax = Math.min(1, aMax > 0 ? xP / Math.pow(Math.pow(xP / aMax, 4) - 1, 0.25) / Tc.bodies : 0);
    // All the robots run unless fewer running makes measurably more (a part in 10⁶): where energy
    // binds, output barely moves with them, and the search's pick was rounding (past the dial,
    // the running share wandered 0.3–1 and the fleet's building with it).
    let best = outAt(urMax, true), ur = urMax, wroteUr = true;
    const better = (x, y) => x.Y > y.Y * (1 + 1e-6);
    if (urMax > 0 && better(outAt(urMax * (1 - 1e-3)), best)) {
      let a = 0, b = urMax;
      const g = (Math.sqrt(5) - 1) / 2;
      let x1 = b - g * (b - a), x2 = a + g * (b - a), f1 = outAt(x1).Y, f2 = outAt(x2).Y;
      for (let k = 0; k < 40; k++) {
        if (f1 < f2) { a = x1; x1 = x2; f1 = f2; x2 = a + g * (b - a); f2 = outAt(x2).Y; }
        else { b = x2; x2 = x1; f2 = f1; x1 = b - g * (b - a); f1 = outAt(x1).Y; }
      }
      const opt = outAt(0.5 * (a + b));
      if (better(opt, best)) { ur = 0.5 * (a + b); best = opt; wroteUr = false; }
    }
    const { T, Ypot, Eo, Y } = best, run = { c: uc, r: ur, q: uq };
    if (!wroteUr) outAt(ur, true);
    // Where the robots work: on Earth those its own economy needs (earthBots), the rest off-world
    // as it opens (where they're counted and drawn; launch is no bind, so space solar's building
    // draws on the whole fleet, as Earth's power does).
    const ApE = earthBots(T.Ap, Lh, sup0 > 0 ? (Er + Eu + Ef) / sup0 : 1, aS, P), ApS = T.Ap - ApE;
    // What the capital–labour bundle earns of output (its share in the KLE CES, falling to nothing
    // where energy binds), and energy's worth at the margin (sy/yr of output a W); capital's
    // materials carry their energy, so a unit of capital costs 1 + em M_K λ_E.
    // Each market's: its bundle's share and its energy's worth; the world's the output's and the need's means.
    let sKY = 0, lw = 0, nw = 0;
    const wErho = Math.pow(wE, 1 / rho), invEym = 1 / eYM;
    for (let m = 0; m < nm; m++) {
      const q = mo.q[m], k = q > 0 ? (1 - wE) / (1 - wE + wE * Math.exp(Math.min(rho * Math.log(q), 700))) : 0;
      const Xm = chi[m] * Ypot;
      const ce = q > 0 ? (Xm > 0 ? mo.Y[m] / Xm : energyCES(q, P.SIGMA_E, wE)) : 0;
      const l = (q > 0 ? ce / q : wErho) * (1 - k) * invEym;
      mo.sKL[m] = k; mo.lam[m] = l; sKY += k * mo.Y[m]; lw += l * mo.need[m]; nw += mo.need[m];
    }
    const q0 = Ypot > 0 ? Eo / (eYM * Ypot) : 0, sKL = Y > 0 ? sKY / Y : 0;
    const lamE = nw > 0 ? lw / nw : (q0 > 0 ? energyCES(q0, P.SIGMA_E, wE) / q0 : Math.pow(wE, 1 / rho)) * (1 - sKL) / eYM, emb = 1 + em * P.M_K * lamE;
    // Investment: of the saving sv·Y (by class: `saveRate`), energy first (wear, and the shortfall closed over T_BUILD,
    // to the best returns among sources with room), research's compute, then fixed capital,
    // compute and robots by their marginal products. Each part only as far as its return covers
    // its cost (wear, R_MIN, and its materials' energy; a smooth switch in log return over cost,
    // so each stock settles where its margin's return meets its cost): the rest is consumed.
    // Where energy binds, capital that can't be powered earns nothing and isn't built.
    const I = sv * Y;
    let Ie = 0, gE = 0, Ies = [0, 0, 0, 0];
    if (ws > 0) {
      gE = sig(Math.log(Math.max(lamE * rbar / ((P.DELTA_E + P.R_MIN) * emb), 1e-300)) / P.W_INV);
      Ie = gE * Math.min(P.F_IE * I, P.DELTA_E * Ke + gap / (rbar * P.T_BUILD));
      // Each source by its return at the margin, then held to the power the physical work can
      // build a year (BUILD, above): on Earth people's and the robots', in space the robots'.
      Ies = wts.map(v => Ie * v / ws);
      const kB = P.B_POW * Math.exp(Math.min(Math.log(P.B_UP), (z - P.Z_AI) / P.Z_BP));
      const wE = Ies[0] * rf * keepF * phiN + Ies[1] * rr + Ies[2] * ru, bE = P.S_BUILD * kB * (P.PHI * Lh + T.Ap);
      if (wE > bE) { const f = bE / wE; Ies[0] *= f; Ies[1] *= f; Ies[2] *= f; }
      const wS = Ies[3] * rs, bS = P.S_BUILD * P.B_SPACE * T.Ap;
      if (wS > bS) Ies[3] *= bS / wS;
      Ie = Ies[0] + Ies[1] + Ies[2] + Ies[3];
    }
    // The rest: ordinary computing's share to compute, the remainder among fixed capital, compute
    // and robots by their marginal products (each by a small difference in labour, so compute's
    // includes the capability a bigger run buys: the loop from investment to capability to
    // returns). Research's compute: R&D's share of output, as far as AI can do research (β_c),
    // ahead of the rest.
    // Research's budget buys compute with its power: a unit's power a year at energy's worth beside
    // its wear (while energy is cheap, under 2% of it). (Without it, past the space solar's ceiling
    // research's compute settled at about a third of all the power, and output starved.)
    const Iq = Math.min(Math.max(0, I - Ie), P.S_RD * Y * T.bc / (1 + lamE * P.W_C / P.DELTA_C));
    const Isave = Math.max(0, I - Ie - Iq), YL = T.L > 0 ? (1 - P.ALPHA) * Y / T.L : 0;
    // At the margin, in output: the capital–labour bundle earns its share sKL of what a unit adds to
    // the bundle; machines left idle for want of power earn nothing; running, each pays its power at
    // energy's worth in output (compute W_C a unit, the robots W_R a worker-equivalent they do). (Paid
    // only once the fleet could all run, a robot's return jumped from nothing to the bottleneck's
    // worth as power came free, and a step's saving went to robots: below, at most what the ramp fields.)
    // Fixed capital's at the places' efficient allocation (`eff`, People.placeShares: new capital is sited
    // where it earns most, so the next unit earns at least that, by Jensen's inequality): read at the
    // average, a seed's factories in one place with industry's workers spread past it earned under
    // their cost, nothing was built, and the first industry wore away (Earth's draw 2: TFP 0.2, a century).
    const MPf = E.Kf > 0 ? sKL * P.ALPHA * Y * eff / E.Kf : Infinity;
    const MPc = YL > 0 && uc >= 1 ? Math.max(0, sKL * YL * Math.max(0, lab(E.Kc + hc, E.Kr, run, bmax).L - T.L) / hc - lamE * P.W_C) : 0;
    let wf = 1, wc = 0;
    if (MPf !== Infinity) { const a = MPf ** 4, b = MPc ** 4, t = a + b; if (t > 0) { wf = a / t; wc = b / t; } }
    const RU = MPf === Infinity ? Infinity : Math.max(MPf / (P.DELTA_F + P.R_MIN), MPc / (P.DELTA_C + P.R_MIN)) / emb;
    // Robots apart (a9: "robots turn on and off"). A body costs little (past the dial ~0.003 sy) and
    // its power much, so their margin net of power against the body's cost read ~1,000× the moment the
    // work's worth edged past the power's and nothing a hair below: past the dial, where the two sit
    // close, the fleet was bought to the ramp every few steps and wore down between. A unit's yearly
    // product against all it costs a year (its power at energy's worth, its wear and return) takes the
    // same smooth switch as the other stocks, of what the ramp can field; and the margin is taken as if
    // the ramp could field them (taken at the ramp, a fleet bought up to it read nothing until the ramp
    // had outgrown it).
    let Rr = 0;
    if (YL > 0 && ur >= urMax && urMax >= 1) {
      const Tu = lab(E.Kc, E.Kr, run, Infinity), Tr = lab(E.Kc, E.Kr + hr, run, Infinity);
      const gain = sKL * YL * Math.max(0, Tr.L - Tu.L) / hr, cost = lamE * P.W_R * Math.max(0, Tr.Ap - Tu.Ap) / hr;
      Rr = gain / (cost + (P.DELTA_R + P.R_MIN) * emb);
    }
    // Robots past what the fleet's ramp can field (a step's ramp ahead), or past what AI's physical
    // work can drive (a quarter over), aren't built. (With the ramp alone the fleet quadrupled in a
    // year's step past the minds that drive it, stood idle and wore down, a cycle every ~40 years.)
    const Krmax = Math.min(bmax * Math.exp(dt / P.T_ROB), Math.max(P.B_SEED, 1.25 * P.PHI * T.Aprod)) * bodyCost, ed = Math.exp(-P.DELTA_R * dt);
    const IrMax = Math.max(0, (Krmax - E.Kr * ed) * P.DELTA_R / (1 - ed));
    const Irob = Math.min(Isave, IrMax * sig(Math.log(Math.max(Rr, 1e-300)) / P.W_INV));
    const Ir = (RU === Infinity ? 1 : sig(Math.log(Math.max(RU, 1e-300)) / P.W_INV)) * (Isave - Irob);
    const gK = Isave > 0 ? (Ir + Irob) / Isave : 0;
    const Iall = Ie + Iq + Ir + Irob;
    return { s, sReal: Y > 0 ? Iall / Y : 0, eYM, need, Er, Es, Eu, Ef, sup0, sF, sC, sup, T, Ypot, Eo, Y, run, sKL, lamE, gE, gK, Ie, Ies, Iq, Ir, Irob, wf, wc, Iall, ApE, ApS };
  };
  let st = plan(Math.min(E.sInv ?? sv, sv));
  if (Math.abs(st.sReal - st.s) > 1e-5) {
    // sReal(s) is non-increasing in s, so [min(s, sReal), max(s, sReal)] brackets the fixed point.
    let a = Math.max(0, Math.min(st.s, st.sReal)), b = Math.min(sv, Math.max(st.s, st.sReal));
    let solved = false;
    for (let k = 0; k < 24; k++) {
      const m = 0.5 * (a + b), x = plan(m);
      if (Math.abs(x.sReal - m) <= 1e-5 || b - a <= 1e-6) { st = x; solved = true; break; }
      if (x.sReal > m) a = m; else b = m;
    }
    if (!solved) st = plan(0.5 * (a + b));
  }
  const { Y, Ypot, Eo, T, run, Er, Es, Eu, Ef, sup, need, Ie, Ies, Iq, Ir, Irob, wf, wc, ApE, ApS } = st, avail = Ypot > 0 ? Y / Ypot : 1;
  { let g = 0, gp = 0, nw = 0, ng = 0; for (let m = 0; m < nm; m++) { g += mo.gap[m]; gp += mo.gap[m] * phi[m]; nw += mo.need[m]; ng += mo.need[m] * gam[m]; } mk.phiG = g > 0 ? gp / g : phiF; mk.gR0 = nw > 0 ? ng / nw : 1; }   // where the next fossil plants would stand; surface solar's reach
  const Ica = (1 - P.S_IT) * Ir * wc, Ic = P.S_IT * Ir + Ica, Ir_ = Irob, If = (1 - P.S_IT) * Ir * wf;
  // Labs keep research's share of AI's compute: for each unit deployed, Q_R/(1 − Q_R) for training and research.
  const Iq2 = Math.min(If, P.Q_R / (1 - P.Q_R) * Ica), IfNet = If - Iq2;
  const grow = (K, inflow, d) => K * Math.exp(-d * dt) + inflow * (1 - Math.exp(-d * dt)) / d;
  E.Kf = grow(E.Kf, IfNet, P.DELTA_F); E.Kc = grow(E.Kc, Ic, P.DELTA_C); E.Kr = grow(E.Kr, Ir_, P.DELTA_R); E.Kq = grow(E.Kq, Iq + Iq2, P.DELTA_C);
  E.Bc = Math.min(E.Kr / bodyCost, bmax);   // the fleet fielded, which the ramp grows from
  E.flows = { f: IfNet, c: Ic, r: Ir_, e: Ie, q: Iq + Iq2 };
  E.Ke = E.Ke.map((K, s) => grow(K, Ies[s], P.DELTA_E));
  const burned = Math.min(E.S, Ef * YEAR_S * dt / P.J_PGC);
  const Iall = st.Iall, Emat = em * P.M_K * Iall;
  E.S -= burned; E.X += P.M_K * Iall * (1 - aA) * dt; E.I = Iall; E.sInv = st.s;
  E.sup = sup;
  Object.assign(E, { cfu: rf * keepF * hk, wE, Y, Ypot, avail, A, run, Es, EfoodGot: st.sF, EcdrGot: st.sC, capU, capS, aA, ApE, ApS, Ecomp: sup - Eo, chi: T.chi, beta: T.bc, betaP: T.bp, x: T.x, AAI: T.A, AIr: T.Ar, Ap: T.Ap, bodies: T.bodies, need, Ef, Er, Eu, Emat, EcompFull: Ecomp, burned, Lh, z, za, eY, em, wc, wr: Ir + Irob > 0 ? Irob / (Ir + Irob) : 0,
    sKL: st.sKL, lamE: st.lamE, gK: st.gK, gE: st.gE, grade, sReal: st.sReal, A0: T0.A });
  E.heat = (Ef + Eu) / AREA_M2;
  E.aer = dt > 0 ? -P.AER * (burned / dt) * Math.exp(-Math.max(0, z - P.Z_IND) / P.Z_SCRUB) : 0;
  return E;
}

/** A logistic share M over dt with growth R and a take h a year (dM/dt = R M (1 − M) − h M), exact. */
function logiStep(M, R, h, dt) {
  const r = R - h;
  if (!(M > 0)) return 0;
  if (Math.abs(r) < 1e-12) return M / (1 + R * M * dt);
  const e = Math.exp(Math.max(-60, Math.min(60, r * dt)));
  return r * M * e / (r + R * M * (e - 1));
}

/** The cached planet's own soil and air: the regolith stepped here, CO₂ by the Pulse's shares. */
class CachedEnv {
  constructor(p) { this.p = p; this.box = [0, 0, 0]; }
  co2() { const b = this.box; return this.p.P.CO2_0 + (b[0] + b[1] + b[2]) / 2.12; }
  // The Pulse experiment's shares as a response (synthesis): 0.807 at 150 yr, 0.14 at 5 kyr, 0.053 at 140 kyr.
  emit(PgC, dt) {
    const a = [0.807, 0.14, 0.053], tau = [150, 5000, 140000];
    for (let k = 0; k < 3; k++) this.box[k] = this.box[k] * Math.exp(-dt / tau[k]) + a[k] * PgC;
  }
  soil(dt, Ef) {
    const p = this.p, h = p.soil;
    for (let c = 0; c < p.nL; c++) if (p.H.alive[c]) h[c] = regolithStep(h[c], p.H.p0[c], (p.H.ero[c] + Ef[c]) * 1e-3, dt);
  }
}

export class People {
  /** On a planet's fields (people-worker.js), with PEOPLE overrides and its solar system (src/engine/solar.js: the worlds to settle, the swarm's quarry and the belt). */
  constructor(planet, params = {}, system = OUR_SYSTEM) {
    this.sys = system;
    this.worlds = system.worlds;
    this.P = { ...PEOPLE, M_MERC: system.quarry.mass, M_BELT: system.belt.mass, ...params };
    this.planet = planet;
    this.rng = stream(planet.seed, 'people'); this.seaRng = stream(planet.seed, 'people:sea');
    this.t = 0; this.events = []; this.history = []; this.tTip = null; this.t6 = null;   // t6: when the people first pass 6 billion (the dial's other calendar)
    this.index(); this.rates(planet); this.graph(); this.fossilMap(); this.oreMap();
    const nL = this.nL;
    this.soil = new Float64Array(nL); this.dField = new Float64Array(nL);   // the regolith's mean (m); the fields' deficit past it (m)
    for (let c = 0; c < nL; c++) this.soil[c] = planet.reg ? planet.reg[this.cells[c]] : 1;
    this.Ef = new Float64Array(nL);
    this.f = new Float32Array(nL); this.pkg = new Int16Array(nL).fill(-1); this.packages = []; this.pkgT = new Float64Array(nL);   // the farmed share, its package, and when it was taken up
    this.ind = new Float32Array(nL);
    // The people: each cell's numbers, knowledge, minds, and capacity at its own production (K) and at
    // the best anywhere (K2: what migrants could make of it, the spread's weights).
    // Knowledge is production's (zc) and learning's (zl).
    this.Ntot = new Float64Array(nL); this.zc = new Float64Array(nL); this.zl = new Float64Array(nL);
    this.M = new Float64Array(nL); this.K = new Float64Array(nL); this.K2 = new Float64Array(nL);
    this.Out = new Float64Array(nL); this.goods = new Float64Array(nL);
    this.reached = new Uint8Array(nL);   // where people have lived (sticky: the Settlement map's explored land)
    // The stocks people draw on (`stocks`): large game and the water's fish (shares of their own
    // without people), and how wary each cell's game is of people (the home world-island's, `seed`).
    this.herdS = new Float64Array(nL); this.past = new Float64Array(nL); this.Kown = new Float64Array(nL);   // herders' hold on the unfarmed land, their pasture's share of the cell (drawn), and the capacity it was found at
    this.mega = new Float64Array(nL).fill(1); this.fish = new Float64Array(nL).fill(1); this.naive = new Float64Array(nL).fill(1);
    // The archaic peoples (batch 4c, `archaics`): each cell's, their capacity there and the moderns' before their
    // share was taken; their number in all, at the start, and those who've passed into the moderns.
    this.arch = new Float64Array(nL); this.Ka = new Float64Array(nL); this.Kma = new Float64Array(nL); this.isle = new Uint8Array(nL);
    this.archN = 0; this.archN0 = 0; this.assim = 0;
    // Herds (`stocks`, `farming`): the domesticates people have here (0–1 of a full set), the herd's
    // share of what the grass and fodder could keep, and its die-offs a year (`herdYears`).
    this.anim = new Float64Array(nL); this.herdM = new Float64Array(nL); this.hLoss = new Float64Array(nL);
    // Each cell's pyramid (src/engine/cohorts.js), at the pre-industrial reference until people come;
    // the aging it adds to the crude death rate, and its workers' share.
    const KC = COHORTS.K, ref = stable(this.P.B_PRE, 0);
    this.pyr = new Float64Array(KC * nL); for (let c = 0; c < nL; c++) this.pyr.set(ref, KC * c);
    let refMig = 0; for (let k = 0; k < KC; k++) refMig += ref[k] * MIG[k];
    this.migW = new Float64Array(nL).fill(refMig);
    this.bR = new Float64Array(nL).fill(this.P.B_PRE); this.gR = new Float64Array(nL);   // each cell's births and growth a year, the last step's (3d's hump reads the stable pyramid at them)
    this.senRef = reference(this.P).sen; this.sen = new Float64Array(nL).fill(this.senRef); this.aging = new Float64Array(nL); this.lfp = new Float64Array(nL).fill(this.P.LFP);
    this.works = new Float64Array(nL);   // learning's works a cell (person-years, `stocks`)
    this.wk = { T: new Float64Array(nL), C: new Float64Array(nL), P: new Float64Array(nL), G: new Float64Array(nL), R: new Float64Array(nL) };   // the land's works by kind (terraces, canals, paddies, granaries, roads; person-years)
    this.landLab = new Float64Array(nL); this.salt = new Float64Array(nL);   // the cities' labour on the land that feeds them (person-years a year), the canals' salt
    this.pyrTmp = new Float64Array(KC + 1); this.Ng = new Float64Array(nL); this.pyrSum = new Float64Array(nL).fill(1); this.pyrOut = { sen: 0, work: 0 };
    this.econ = newEconomy(this.P);
    this.econ.oreRich = this.oreRich;
    // The regional economies (`regional`): industry's works each place holds (sy: factories, railways,
    // power plants, datacenters, robots), the land's works its capital builds (sy a year), and its fossil
    // carbon left (PgC; the coal map's shares of the whole).
    this.wi = { F: new Float64Array(nL), L: new Float64Array(nL), P: new Float64Array(nL), U: new Float64Array(nL), D: new Float64Array(nL), B: new Float64Array(nL), G: new Float64Array(nL) };   // P fossil plants, U fusion's, G the grid
    this.pNeed = new Float64Array(nL);   // the power each place drew at full running, the last step (W: the grid's room)
    this.fo = new Float64Array(nL);   // the share of each place's factories and railways built beyond its own saving (batch 4b, the drain: their profit its holders' capitals')
    this.capt = { made: 0, carried: 0, landed: 0, sea: 0, over: 0, overLanded: 0 };   // captives a run (batch 4b, `captives`): taken, carried from their place, landed, dead at sea, carried across the open ocean (Routes.oceanic) and landed there
    this.landCap = new Float64Array(nL);
    this.fos = Float64Array.from(this.coal, x => x / this.P.COAL_SHARE);
    this.env = new CachedEnv(this);
    this.flags = {}; this.co2 = this.P.CO2_0; this.O = 0; this.people = 0; this.lastRate = 0; this.emitted = 0;
    this.forcing = { heat: 0, aer: 0, geo: 0, shade: 0 };
    // The ending (drawn at early takeoff), food bought with energy, Earth's habitability, the oceans, people off-world.
    this.endRng = stream(planet.seed, 'people:ending'); this.ending = null;
    this.Ksyn = new Float64Array(nL); this.dis = 0; this.hE = 1; this.boiled = 0;
    // Heat by place (`heat`): each place's habitability, outdoor work's share left, heat's deaths a year, the
    // share who buy cooling and its degree-days; the warming added to the fields' months (K).
    this.hEc = new Float64Array(nL).fill(1); this.labH = new Float64Array(nL).fill(1); this.dHeat = new Float64Array(nL); this.cool = new Float64Array(nL); this.cdd = new Float64Array(nL); this.tw = new Float64Array(nL); this.dTw = 0; this.space = 0; this.removed = 0; this.rewild = 0;
    // Off-world: the heritable growth rate past replacement, Earth's people when the ending is drawn
    // (a whole Earth's room), the room off-world, the mass mined (kg: the belt's, then Mercury's) and
    // its yearly flow, the habitats' people, and when the probes left.
    this.fert = 0; this.room = 0; this.mined = 0; this.mMerc = 0; this.mBelt = 0; this.src = null; this.flow = 0; this.hab = 0; this.probeT = null;
    this.offBots = 0;   // the most robots ever at work off-world: a world once opened stays open
    this.swPeak = 0;    // the swarm's largest yet (W): its mass is kept for it, so its swings don't take homes back
    // Peoples (src/engine/peoples.js): each cell's food by way of life (`capAt`: foraging's, herding's,
    // the sea's, the fields', what energy buys), and the identities kept by them.
    this.wol = new Float32Array(5 * nL);
    this.ids = new Peoples(this);
    // States (src/engine/polities.js): who people deliver to; classes (src/engine/classes.js): who takes.
    this.pol = new Polities(this);
    this.classes = new Classes(this);
    // Pathogens (src/engine/pathogens.js): what people catch from their animals and each other.
    this.pathogens = new Pathogens(this); this.disD = 0;
  }

  /** The ending, by chance on two axes (a9): aligned, misaligned or paused; Earth preserved or sacrificed. */
  drawEnding() {
    const P = this.P, codes = { '1a': [false, false], '1b': [false, true], '2a': [true, false], '2b': [true, true], '3a': [null, false], '3b': [null, true] };
    let aligned, preserve;
    if (P.ENDING && codes[P.ENDING]) [aligned, preserve] = codes[P.ENDING];
    else {
      const u = this.endRng.uniform(), v = this.endRng.uniform();
      aligned = u < P.P_PAUSE ? null : (u - P.P_PAUSE) / (1 - P.P_PAUSE) < P.P_ALIGN; preserve = v < P.P_PRESERVE;
    }
    const paused = aligned === null, code = (paused ? '3' : aligned ? '2' : '1') + (preserve ? 'b' : 'a');
    this.ending = { aligned: !!aligned, paused, preserve, code };
    this.endAt = this.t;
    // Paused: frontier capability held where it stands (log₁₀ effective compute, `capability`).
    if (paused) P.X_CAP = this.econ.x;
    const text = { '1a': 'misaligned, and Earth sacrificed: its heat budget is the machines\' (the oceans boil)', '1b': 'misaligned, and Earth preserved: industry off-world, CO₂ drawn down and sulfate sprayed, but people disempowered, their births falling with it',
      '2a': 'aligned, and Earth sacrificed to reach the stars: people leave as it fails', '2b': 'aligned, and Earth preserved for real: industry off-world, CO₂ drawn down, sulfate meanwhile, farms returned',
      '3a': 'paused: frontier AI held where it is by agreement, and the climate left to the economy', '3b': 'paused: frontier AI held where it is by agreement, and the climate held too: fossil carbon phased out, CO₂ drawn back by people\'s own capture' }[code];
    this.event('ending', `the ending is drawn${P.ENDING ? ' (forced)' : ''}: ${code}, ${text}`);
  }

  // ---- The planet ------------------------------------------------------------------------
  // The land cells (fixed at the opening; one that drowns or freezes over is closed, not dropped).
  index() {
    const P = this.P, pl = this.planet, g = pl.grid, n = g.n;
    const loc = new Int32Array(n).fill(-1), cells = [];
    for (let i = 0; i < n; i++) if (pl.elev[i] > 0 && pl.ice[i] < P.ICE_MAX) { loc[i] = cells.length; cells.push(i); }
    const nL = cells.length;
    Object.assign(this, { loc, cells: Int32Array.from(cells), nL });
    this.H = {
      area: new Float64Array(nL), b: new Float64Array(nL), a: new Float64Array(nL), Tc: new Float64Array(nL),
      D: new Float64Array(nL), coast: new Uint8Array(nL), lat: new Float64Array(nL), lon: new Float64Array(nL),
      elev: new Float64Array(nL), zv: new Float32Array(14 * nL), deg: new Uint8Array(nL), mosaic: new Float64Array(nL),
      alive: new Uint8Array(nL), p0: new Float64Array(nL), ero: new Float64Array(nL), slope: new Float64Array(nL), sigY: new Float64Array(nL), sigP: new Float64Array(nL), sigT: new Float64Array(nL), sigTy: new Float64Array(nL), sR: new Float64Array(nL), irr: new Float64Array(nL), bF: new Float64Array(nL), bW: new Float64Array(nL), bL: new Float64Array(nL), bS: new Float64Array(nL), herd: new Float64Array(nL), fg: new Float64Array(nL), sumH: new Float64Array(nL), winH: new Float64Array(nL), river: new Uint8Array(nL), arid: new Float64Array(nL),
      hot: new Float64Array(nL), tHot: new Float64Array(nL), rh: new Float64Array(nL), sun: new Float64Array(nL), arable: new Float64Array(nL), terrPot: new Float64Array(nL), irrPot: new Float64Array(nL), aridS: new Float64Array(nL), sLeach: new Float64Array(nL),
      irrQ: new Float64Array(nL), irrT: new Float64Array(nL), gDry: new Float64Array(nL), irrW: new Float64Array(nL), need: new Float64Array(nL), wCap: new Float64Array(nL), Pa: new Float64Array(nL), aqR: new Float64Array(nL),
      iqA: new Float64Array(nL), iqB: new Float64Array(nL), Qn: new Float64Array(nL), Qin: new Float64Array(nL),   // the canals' room's parts, the river's own flow and what reaches the cell past the canals upstream (m³/s: `canals`)
      padPot: new Float64Array(nL), padS: new Float64Array(nL), phiPad: new Float64Array(nL), aPad: new Float64Array(nL),   // paddies' room (share of the cell; of its uplands), fertility and yield a km² of field
      sfp: new Float64Array(nL), phi: new Float64Array(nL), sod: new Float64Array(nL), phiFP: new Float64Array(nL), path: new Float64Array(nL), afp: new Float64Array(nL), aup: new Float64Array(nL), clim: new Float32Array(4 * nL),
      // The hungry season (`calendar`): the floodplain's and the uplands' longest gaps between harvests
      // (years), the fields' gap by their yields, the crops' rain spread against a single grain's
      // season (κ), the lean month (−1 where none); the herds' winter snow and the share of them the
      // tropics' trypanosomes leave.
      gapFP: new Float64Array(nL).fill(1), gapUp: new Float64Array(nL).fill(1), rot: new Float64Array(nL).fill(1), gapY: new Float64Array(nL).fill(1), kap: new Float64Array(nL).fill(1), lean: new Int8Array(nL).fill(-1), snowy: new Float64Array(nL), habA: new Float64Array(nL),
    };
    this.sol = new Float64Array(nL);   // the share of each cell under solar farms (People.placeSolar)
    this.aq = new Float64Array(nL); this.wDraw = new Float64Array(nL);   // the aquifer's store (mm) and the wells' draw on it (mm/yr), batch 4c's `water`
    this.X = { cells: new Int32Array(0), area: new Float64Array(0), sun: new Float64Array(0), sol: new Float64Array(0) };
    const H = this.H;
    for (let c = 0; c < nL; c++) {
      const i = cells[c];
      H.area[c] = g.area[i] * R * R;
      H.deg[c] = g.nbrOff[i + 1] - g.nbrOff[i];
      const x = g.pos[3 * i], y = g.pos[3 * i + 1], z = g.pos[3 * i + 2];
      H.lat[c] = Math.asin(z); H.lon[c] = Math.atan2(y, x);
    }
  }

  /** The rates the planet sets, from its fields (once on the cached opening; after each climate cycle when live). */
  rates(f) {
    const P = this.P, g = f.grid, H = this.H, cells = this.cells, nL = this.nL;
    this.fields = f;
    const dw = ZN.map(z => P.DOMESTIC[z] || 0), okUp = new Uint8Array(12), okFp = new Uint8Array(12), cal = {};
    for (let c = 0; c < nL; c++) {
      const i = cells[c];
      H.alive[c] = f.elev[i] > 0 && f.ice[i] < P.ICE_MAX ? 1 : 0;
      let Ta = 0, Pa = 0, Tc = 99;
      for (let m = 0; m < 12; m++) { const T = f.T12[12 * i + m]; Ta += T / 12; Pa += f.P12[12 * i + m]; Tc = Math.min(Tc, T); }
      const ft = f.ft[i], fg = f.fg[i];
      const river = f.discharge[i] > P.Q_RIVER || f.lake[i] > 0.05;
      const water = river ? 1 : Math.min(1, Pa / P.P_DRY);
      let coast = 0, slope = 0;
      for (let o = g.nbrOff[i]; o < g.nbrOff[i + 1]; o++) {
        const j = g.nbr[o];
        if (!(f.elev[j] > 0)) coast = 1;
        else slope = Math.max(slope, Math.abs(f.elev[i] - f.elev[j]) / (g.dist[o] * R));
      }
      const acc = f.npp[i] * (fg + P.TREE_EDIBLE * ft);
      // Past the cover's heat limit (an annual mean of 38–46 °C) nothing grows, crops included:
      // Miami's NPP saturates with warmth rather than failing, so a 1,200 °C cell rated as farmland.
      const uh = Math.min(1, Math.max(0, (Ta - VEG.T_HOT[0]) / (VEG.T_HOT[1] - VEG.T_HOT[0])));
      H.hot[c] = uh * uh * (3 - 2 * uh);
      // Foraging on land, and the water's: the coast's sea's export production (`sea`, src/engine/peoplelink.js),
      // a lakeshore's lake's (`lakeEx`) and a river's floodplain (its share as for the fields, below).
      H.bL[c] = H.alive[c] ? P.B0 * acc / P.NPP_REF * water * (1 - H.hot[c]) : 0;
      const fp = floodplain(P, f, i, H.area[c]);
      const ps = (coast && f.sea ? Math.max(0, f.sea[i]) / P.PS_REF : 0) + (f.lakeEx ? P.F_LAKE * Math.max(0, f.lakeEx[i]) / P.PS_REF : 0) + P.F_RIV * fp * f.discharge[i] / (f.discharge[i] + P.Q_RIVER);
      H.bS[c] = H.alive[c] ? P.B_SEA * ps / (1 + ps) * (1 - H.hot[c]) : 0;
      H.b[c] = H.bL[c] + H.bS[c];
      // Herders' pastures: summer's the grass's production, winter's what of it stands to be grazed.
      let Pw = 0; { const o = Array.from({ length: 12 }, (_, m) => m).sort((x, y) => f.T12[12 * i + x] - f.T12[12 * i + y]); for (let k = 0; k < 4; k++) Pw += f.P12[12 * i + o[k]]; }
      const graze = H.alive[c] ? fg * f.npp[i] * (1 - H.hot[c]) : 0, snowy = (1 - sig((Tc + P.T_SNOW) / P.W_SNOW)) * sig((Pw - P.P_SNOW) / 20);
      H.sumH[c] = graze; H.winH[c] = graze * (1 - snowy) * sig((fg - P.G_HERD) / 0.1); H.fg[c] = fg; H.snowy[c] = snowy;
      // Crops (synthesis): on a river's floodplain watered (the climate's warmth alone limits them)
      // and renewed by its floods; on the uplands rain-fed, on soil the rain leaches.
      const sfp = fp;
      const leach = (f.runoff ? Math.max(0, f.runoff[i]) : 0.3) * Math.exp((Ta - 15) / P.T_LEACH), ero = f.ero ? Math.max(0, f.ero[i]) : 0, dep = f.dep ? Math.max(0, f.dep[i]) : 0;
      const lr = leach / (P.L_FERT * (P.B_FERT + ero / P.E_FERT + dep / P.D_FERT)), phi = 1 / (1 + lr);
      // The uplands a plough can work: not frozen, wet enough, not too steep (hillslopes steeper than
      // a plough's, their slopes spread exponentially about ~20× the cell's gradient between cells).
      // Wet enough is a growing season long enough (FAO's length of growing period, standard: months
      // warmer than 5 °C whose rain meets half the ground's potential evaporation, a month's soil
      // water carried into the next), ramping from LGP_DRY months to LGP_WET: a monsoon's few wet
      // months grow a crop that the year's mean aridity would deny.
      let lgp = 0, carry = 0, warmM = 0;
      for (let k = 0; k < 24; k++) {
        const m = k % 12, T = f.T12[12 * i + m], pm = f.P12[12 * i + m], pe = P.PET_K * Math.max(0, T + 4);
        const ok = T > 5 && pm + carry >= 0.5 * pe;
        carry = Math.min(P.LGP_SOIL, Math.max(0, carry + pm - pe));
        if (k >= 12) { if (ok) lgp++; if (T > 5) warmM++; okUp[m] = ok ? 2 : T > 5 ? 0 : 1; okFp[m] = T > 5 ? 2 : 1; }
      }
      const wet = Math.min(1, Math.max(0, (lgp - P.LGP_DRY) / (P.LGP_WET - P.LGP_DRY)));
      const cold = (1 - f.perma[i]) * (f.elev[i] < 3 ? 1 : 0.3), up = P.ARABLE_MAX * cold * wet * (1 - Math.exp(-P.S_ARABLE / Math.max(slope, 1e-6)));
      const ok = H.alive[c] ? 1 - H.hot[c] : 0;
      H.sfp[c] = sfp * cold; H.phi[c] = phi; H.phiPad[c] = 1 / (1 + (1 - P.F_PAD) * lr);
      H.phiFP[c] = 1 - (1 - phi) * (1 - P.FP_RENEW);
      H.path[c] = sig((Ta - P.T_PATH) / P.W_PATH) * Math.min(1, Pa / P.P_PATH);
      H.sod[c] = fg * sig(-Tc / 5);   // the cold grasslands' sod (the steppe's, the prairies', the pampas')
      // The crops' warmth by the growing season's degree-days over 5 °C (a grain crop needs ~1,000
      // to ripen, standard; the saturating form and its scale synthesis), their water by Miami's rain.
      let gdd = 0; for (let m = 0; m < 12; m++) gdd += 30.4 * Math.max(0, f.T12[12 * i + m] - 5);
      const warm = 3000 * (1 - Math.exp(-Math.max(0, gdd - P.GDD0) / P.GDD_E)), rain = 3000 * (1 - Math.exp(-0.000664 * Pa));
      // Watered fields crop as often as the season allows: one crop a GDD_CROP (wet rice's two and
      // three a year in the warm deltas, standard; synthesis as a count).
      const crops = Math.max(1, Math.min(P.CROPS_MAX, gdd / P.GDD_CROP));
      H.afp[c] = ok * P.F0 * 0.45e-3 * warm * crops / P.NPP_REF;            // per km² of field
      H.aup[c] = ok * P.F0 * 0.45e-3 * Math.min(warm, rain) / P.NPP_REF;    // per km² of field cropped
      const arable = Math.min(1, H.sfp[c] + (1 - H.sfp[c]) * up);
      H.arable[c] = H.alive[c] ? arable : 0;   // the most of a cell fields can take (none on permafrost: a9)
      // What works could add (`works`): terraces the steep land a plough can't take; canals the dry
      // land a river can water, as far as ETA_IRR of its water meets the year's deficit of rain (m).
      let def = 0; for (let m = 0; m < 12; m++) def += Math.max(0, P.PET_K * Math.max(0, f.T12[12 * i + m] + 4) - f.P12[12 * i + m]);
      def *= 1e-3;
      H.terrPot[c] = H.alive[c] ? (1 - H.sfp[c]) * P.ARABLE_MAX * cold * wet * Math.exp(-P.S_ARABLE / Math.max(slope, 1e-6)) : 0;
      // Canals help where the warm season is long enough but dry: the growing period they'd add, on
      // the ramp the rain's is on (a short, cold summer isn't watered into a longer one).
      const wetI = Math.min(1, Math.max(0, (warmM - P.LGP_DRY) / (P.LGP_WET - P.LGP_DRY)));
      // A canal network commands a strip beside its river K_CMD times the floodplain's width past it
      // (the Nile's valley and delta, ~35,000 km², from memory), as far as ETA_IRR of the river's water
      // meets the year's deficit of rain.
      const cmd = P.K_CMD * P.W_FP * Math.sqrt(Math.max(0, f.discharge[i])) / Math.sqrt(H.area[c]), need = Math.max(P.D_MIN, def);
      // The river's water is what reaches the cell past the canals upstream (`canals`, each step).
      H.iqA[c] = Math.max(0, wetI - wet) * cold; H.iqB[c] = Math.min(1 - H.sfp[c], cmd, P.IRR_MAX); H.Qn[c] = Math.max(0, f.discharge[i]);
      // Water control's other sources (batch 4c, `water`): the wet season's surplus held in bunds and tanks
      // on the flat and terraced uplands, and (per step) the wells.
      let sur = 0; for (let m = 0; m < 12; m++) sur += Math.max(0, f.P12[12 * i + m] - P.PET_K * Math.max(0, f.T12[12 * i + m] + 4));
      // Both only where the warm season outlasts the rain's growing one (the dry, warm months water could add, on
      // the rain's ramp): a monsoon's and a desert's, not the humid temperate lands' or the perhumid tropics'.
      H.gDry[c] = Math.min(1, Math.max(0, warmM - lgp) / P.LGP_WET);
      H.irrT[c] = H.alive[c] ? cold * H.gDry[c] * Math.min(Math.max(0, arable - H.sfp[c]) + H.terrPot[c], P.ETA_TANK * sur * 1e-3 / need) : 0;
      // Paddies' room (`P`): the flat uplands the wet season's surplus ponds, where that season is warm.
      { let ws = 0, wt = 0;
        for (let m = 0; m < 12; m++) { const T = f.T12[12 * i + m], x = Math.max(0, f.P12[12 * i + m] - P.PET_K * Math.max(0, T + 4)); ws += x; wt += x * T; }
        const warmWet = ws > 0 ? sig((wt / ws - P.T_PAD) / P.W_PAD) : 0, flat = (1 - Math.exp(-P.S_PAD / Math.max(slope, 1e-6))) / Math.max(1e-6, 1 - Math.exp(-P.S_ARABLE / Math.max(slope, 1e-6)));
        H.padPot[c] = H.alive[c] ? Math.max(0, arable - H.sfp[c]) * Math.min(1, flat) * Math.min(1, sur / P.SUR_PAD) * warmWet : 0;
        H.padS[c] = H.padPot[c] / Math.max(1e-9, arable - H.sfp[c]);
        H.aPad[c] = ok * P.Y_PAD * P.F0 * 0.45e-3 * warm / P.NPP_REF; }
      H.need[c] = need; H.wCap[c] = H.alive[c] ? cold * Math.min(1 - H.sfp[c], P.IRR_MAX) : 0; H.Pa[c] = Pa;
      H.aqR[c] = f.aqR ? Math.max(0, f.aqR[i]) : 0;
      this.aq[c] = f.aq ? Math.max(0, f.aq[i]) : SOIL.TAU_A * H.aqR[c];   // the planet's store (live: its wells' draw written back)
      H.aridS[c] = def / (def + Pa * 1e-3 + 1e-9);
      H.sLeach[c] = P.L_SALT0 + P.L_SALT * (f.runoff ? Math.max(0, f.runoff[i]) : 0);
      H.a[c] = H.sfp[c] * H.afp[c] * H.phiFP[c] + Math.max(0, arable - H.sfp[c]) * phi * H.aup[c];   // the cell's crops, fully farmed (a summary)
      // A crop's climate here: the coldest month, the warmest, log water (the rain, and the river's
      // where it waters the floodplain: the Nile's crops knew no rain), the summer half's share of the rain.
      let Tw = -99; for (let m = 0; m < 12; m++) Tw = Math.max(Tw, f.T12[12 * i + m]);
      const ord = Array.from({ length: 12 }, (_, m) => m).sort((x, y) => f.T12[12 * i + y] - f.T12[12 * i + x]);
      let Ps = 0; for (let k = 0; k < 6; k++) Ps += f.P12[12 * i + ord[k]];
      H.clim[4 * c] = Tc; H.clim[4 * c + 1] = Tw; H.clim[4 * c + 3] = Pa > 1 ? Ps / Pa : 0.5;   // its water (index 2) by `water`, with the watered land's
      H.Tc[c] = Tc; H.coast[c] = coast; H.elev[c] = f.elev[i]; H.slope[c] = slope; H.river[c] = river ? 1 : 0;
      H.arid[c] = f.zones[NZ * i + 4] + f.zones[NZ * i + 5];   // BW and BS: where solar farms go first
      H.sun[c] = sunAt(H.lat[c], H.arid[c]);
      let D = 0, zz = 0;
      for (let k = 0; k < 14; k++) { const p = f.zones[NZ * i + k]; D += dw[k] * p; zz += p * p; }
      H.D[c] = D + P.D_OASIS * H.sfp[c] * H.arid[c];
      zz = Math.sqrt(zz) || 1;
      for (let k = 0; k < 14; k++) H.zv[14 * c + k] = f.zones[NZ * i + k] / zz;
      H.mosaic[c] = H.bL[c] * (1 + P.COAST * coast) * 4 * ft * fg * sig((Tc - P.T_COLD0 - 10) / P.W_COLD);
      H.p0[c] = f.p0 ? f.p0[i] : 1e-4; H.ero[c] = f.ero ? f.ero[i] : 0;
      // The harvest's years (`harvestSigma`): a year's log-rain spread and its mean T′'s, the month's
      // log-rain spread (their covariance), and the yield's warmth sensitivity d ln Y/dT (synthesis):
      // the crops' through their degree-days (a uniform shift moves the GDD 30.4 days for each month
      // over 5 °C), on the uplands only where warmth limits them rather than rain; the foragers'
      // through Miami's temperature limb where it limits the NPP.
      H.sigP[c] = f.sigP ? f.sigP[i] : 0; H.sigT[c] = f.sigT ? f.sigT[i] : 0; H.sigTy[c] = f.sigTy ? f.sigTy[i] : 0;
      { let th = -99; for (let m = 0; m < 12; m++) th = Math.max(th, f.T12[12 * i + m]); H.tHot[c] = th; H.rh[c] = f.rh ? f.rh[i] : 0.5; }
      H.sR[c] = Year.rainSigma(Pa); H.irr[c] = river ? P.IRR : 1;
      let wm = 0; for (let m = 0; m < 12; m++) if (f.T12[12 * i + m] > 5) wm++;
      const dg = 30.4 * wm, dWarm = gdd > P.GDD0 ? 3000 * Math.exp(-(gdd - P.GDD0) / P.GDD_E) / P.GDD_E * dg : 0;
      const bUp = warm > 0 && warm < rain ? dWarm / warm : 0, nc = gdd / P.GDD_CROP;
      const bFp = (warm > 0 ? dWarm / warm : 0) + (nc > 1 && nc < P.CROPS_MAX ? dg / gdd : 0);
      const wFp = H.sfp[c] * H.afp[c] * H.phiFP[c], wUp = Math.max(0, arable - H.sfp[c]) * phi * H.aup[c];
      H.bF[c] = wFp + wUp > 0 ? Math.min(P.B_TMAX, (wFp * bFp + wUp * bUp) / (wFp + wUp)) : 0;
      const nT = 3000 / (1 + Math.exp(1.315 - 0.119 * Ta)), nP = 3000 * (1 - Math.exp(-0.000664 * Pa));
      H.bW[c] = nT < nP ? Math.min(P.B_TMAX, 0.119 * (1 - nT / 3000)) : 0;
      // The hungry season (`calendar`): the floodplain's crops by warmth alone, as many as its
      // degree-days allow; the uplands' by their growing months, at most two (and where the whole year
      // grows and never cools, roots dug as needed). Their gaps (years), and the crops' rain spread over
      // the months they grow against a single crop's, by the fields' yields.
      const hFp = Math.max(1, Math.min(P.CROPS_MAX, Math.round(nc))), hUp = Math.max(1, Math.min(2, Math.floor(nc)));
      calendar(okFp, hFp, 12 / hFp, P, cal); const gFp = cal.gap / 12, kFp = Math.sqrt(P.M_CROP / Math.max(1, cal.grow)), lFp = cal.lean;
      calendar(okUp, hUp, Tc > P.T_ROOT ? P.M_ROOT : 12 / hUp, P, cal); const gUp = cal.gap / 12, kUp = Math.sqrt(P.M_CROP / Math.max(1, cal.grow)), lUp = cal.lean;
      const wk = wFp + wUp;
      H.gapFP[c] = gFp; H.gapUp[c] = gUp; H.rot[c] = Math.min(4, Math.max(0.25, Math.pow(P.Q_ROT, (Ta - 15) / 10)));
      H.gapY[c] = wk > 0 ? (wFp * gFp + wUp * gUp) / wk : 1;
      H.kap[c] = wk > 0 ? Math.min(1.6, Math.max(0.5, (wFp * kFp + wUp * kUp) / wk)) : 1;
      H.lean[c] = wk > 0 ? (wFp >= wUp ? lFp : lUp) : -1;
      H.habA[c] = 1 - P.PATH_ANIM * H.path[c];
      H.sigY[c] = this.harvestSigma(c, 1);
    }
    // The rivers' drainage on the people's cells (`down`: −1 at a mouth, a closed lake or land no one holds), upstream first.
    const dn = this.dn && this.dn.length === nL ? this.dn : (this.dn = new Int32Array(nL)), ind = new Int32Array(nL), ord = this.dOrd || (this.dOrd = new Int32Array(nL));
    for (let c = 0; c < nL; c++) { const j = f.down ? f.down[cells[c]] : -1; dn[c] = j >= 0 ? this.loc[j] : -1; if (dn[c] === c) dn[c] = -1; }
    for (let c = 0; c < nL; c++) if (dn[c] >= 0) ind[dn[c]]++;
    let head = 0, tail = 0;
    for (let c = 0; c < nL; c++) if (!ind[c]) ord[tail++] = c;
    while (head < tail) { const d = dn[ord[head++]]; if (d >= 0 && --ind[d] === 0) ord[tail++] = d; }
    if (tail < nL) for (let c = 0; c < nL; c++) if (ind[c] > 0) { dn[c] = -1; ord[tail++] = c; }   // a loop the coarse grid's drainage made: cut
    this.canals();
    // Herders move within a season's reach (the cell and its neighbours): the best summer pasture and
    // the best winter one, held by the leaner (softly), on the cell's own grass.
    for (let c = 0; c < nL; c++) {
      const i = cells[c];
      let su = H.sumH[c], wi = H.winH[c];
      for (let o = g.nbrOff[i]; o < g.nbrOff[i + 1]; o++) { const k = this.loc[g.nbr[o]]; if (k >= 0) { su = Math.max(su, H.sumH[k]); wi = Math.max(wi, H.winH[k]); } }
      H.herd[c] = H.alive[c] ? P.D_HERD * softMin(su, wi, 2) / P.NPP_REF * sig((f.fg[i] - P.G_HERD) / 0.1) : 0;
    }
    // Land the people's cells don't hold (the opening's ice sheets gone, the seafloor a boiling sea
    // leaves): no one lives there, but the machines and solar farms may (People.placeSolar, drawn).
    const xs = [];
    for (let i = 0; i < g.n; i++) if (this.loc[i] < 0 && f.elev[i] > 0 && f.ice[i] < P.ICE_MAX) xs.push(i);
    if (xs.length !== this.X.cells.length || xs.some((i, k) => i !== this.X.cells[k])) {
      const old = new Map(Array.from(this.X.cells, (i, k) => [i, k]));
      const X = { cells: Int32Array.from(xs), area: new Float64Array(xs.length), sun: new Float64Array(xs.length), sol: new Float64Array(xs.length) };
      xs.forEach((i, k) => {
        X.area[k] = g.area[i] * R * R;
        const o = old.get(i); if (o !== undefined) X.sol[k] = this.X.sol[o];
      });
      this.X = X;
    }
    for (let k = 0; k < this.X.cells.length; k++) {
      const i = this.X.cells[k], z = g.pos[3 * i + 2];
      this.X.sun[k] = sunAt(Math.asin(z), f.zones[NZ * i + 4] + f.zones[NZ * i + 5]);
    }
    if (this.hEc) this.heat();   // heat by place at the new months
  }

  /**
   * The stocks over a step (synthesis): works (built by the city people's labour, S_WORK of it a
   * year, decaying over T_WORK); large game and the water's fish, each logistic in its own
   * share with a take h, dM/dt = R M (1 − M) − h M, solved exactly. Game: h = H_MEGA × wariness ×
   * the foragers' density against B0 (at most 3) × their foraging's knowledge (P_F/CAP_F); gone below
   * M_EXT for good. Fish: H_FISH where people live by the water (by their crowding), and industry's
   * fleets H_FISH_IND × its share, easing with knowledge as tillage does.
   */
  stocks(dt) {
    const P = this.P, H = this.H, nL = this.nL, Ntot = this.Ntot, z = this.zc;
    const ew = Math.exp(-dt / P.T_WORK), ec = Math.exp(-dt / P.T_CANAL), wk = this.wk, wl = this.wol;
    const ew1 = P.T_WORK * (1 - ew), ec1 = P.T_CANAL * (1 - ec);
    const wkT = wk.T, wkC = wk.C, wkP = wk.P, wkG = wk.G, wkR = wk.R;
    const wTerr = P.W_TERR, wCanal = P.W_CANAL, wPaddy = P.W_PADDY, wGran = P.W_GRAN, wRoad = P.W_ROAD;
    const area = H.area, terrPot = H.terrPot, irrPot = H.irrPot, irrQ = H.irrQ, irrT = H.irrT, irrW = H.irrW;
    const wCap = H.wCap, aqR = H.aqR, need = H.need, gDry = H.gDry, Pa = H.Pa, sfp = H.sfp, clim = H.clim;
    const padPot = H.padPot, aridS = H.aridS, sLeach = H.sLeach, alive = H.alive, bS = H.bS, bH = H.b;
    const fArr = this.f, saltArr = this.salt, aqArr = this.aq, wDraw = this.wDraw, ind = this.ind, econOn = this.econ.on;
    const uSent = this.uSent, pkg = this.pkg, pkgs = this.packages, lift = this.lift || 0;
    const invTauA = 1 / SOIL.TAU_A, wPump = P.W_PUMP, tPump = P.T_PUMP, invTPump = 1 / tPump, wpTp = wPump * tPump;
    const fWell = P.F_WELL, pIrr = P.P_IRR;
    const logi = (M, R, h) => { const r = R - h; if (!(M > 0)) return 0; if (Math.abs(r) < 1e-12) return M / (1 + R * M * dt); const e = Math.exp(Math.max(-60, Math.min(60, r * dt))); return r * M * e / (r + R * M * (e - 1)); };
    for (let c = 0; c < nL; c++) {
      if (!alive[c]) continue;
      const N = Ntot[c], ac = area[c], fc = fArr[c];
      if (this.mega[c] > 0) {
        const zz = z ? z[c] : 0, ez = ex(P.THETA * zz), PF = ez / (1 + (ez - 1) / P.CAP_F);
        const rho = N / ac * (1 - fc), h = P.H_MEGA * this.naive[c] * Math.min(3, rho / P.B0) * PF / P.CAP_F;
        const m = logi(this.mega[c], P.R_MEGA, h);
        this.mega[c] = m < P.M_EXT ? 0 : m;
      }
      if (this.anim[c] > 0) this.herdM[c] = logi(this.herdM[c], P.R_HERD, this.hLoss[c]);
      const ip0 = irrPot[c], wcc0 = wkC[c];
      const builtC0 = wcc0 > 0 && ip0 > 0 ? Math.min(1, wcc0 / (wCanal * ac * ip0)) : 0;
      if (ip0 > 0 || saltArr[c] > 0) {
        const a = P.R_SALT * builtC0 * (fc > 0 ? 1 : 0) * aridS[c], b = sLeach[c], sx = a + b > 0 ? a / (a + b) : 0;
        saltArr[c] = sx + (saltArr[c] - sx) * Math.exp(-(a + b) * dt);
      }
      const lab = this.landLab[c] + this.landCap[c];
      const o5 = 5 * c, wsum = wl[o5] + wl[o5 + 1] + wl[o5 + 2] + wl[o5 + 3] + wl[o5 + 4];
      const labF = fc > 0 && wsum > 0 && this.K[c] > 0 ? P.S_FARM * N * wl[o5 + 3] / wsum * Math.min(1, N / this.K[c]) : 0;
      let build = this.city ? P.F_LEARN * P.S_WORK * this.city[c] : 0;
      if (lab > 0 || labF > 0 || wkT[c] > 0 || wcc0 > 0 || wkP[c] > 0 || wkG[c] > 0 || wkR[c] > 0) {
        const rT = wTerr * ac * terrPot[c];
        const rC = wCanal * ac * ip0 * (1 - saltArr[c]);
        const pq = pkg[c], rP = pq >= 0 && padPot[c] > 0 ? wPaddy * ac * padPot[c] * (pkgs[pq].pad || 0) : 0;
        const rG = fc > 0 ? wGran * N : 0;
        const rR = uSent ? wRoad * ac * uSent[c] : 0;
        const gT = rT > wkT[c] ? rT - wkT[c] : 0;
        const gC = rC > wcc0 ? rC - wcc0 : 0;
        const gP = rP > wkP[c] ? rP - wkP[c] : 0;
        const gG = rG > wkG[c] ? rG - wkG[c] : 0;
        const gR = rR > wkR[c] ? rR - wkR[c] : 0;
        const gF = gT + gC + gP, gs = gF + gG + gR;
        const invGs = gs > 0 ? lab / gs : 0, invGF = gF > 0 ? labF / gF : 0;
        { const b = gT * (invGs + invGF), w0 = wkT[c] * ew, w = w0 + b * ew1; wkT[c] = b > 0 ? (w < (rT > w0 ? rT : w0) ? w : (rT > w0 ? rT : w0)) : w; }
        { const b = gC * (invGs + invGF), w0 = wcc0 * ec, w = w0 + b * ec1; wkC[c] = b > 0 ? (w < (rC > w0 ? rC : w0) ? w : (rC > w0 ? rC : w0)) : w; }
        { const b = gP * (invGs + invGF), w0 = wkP[c] * ew, w = w0 + b * ew1; wkP[c] = b > 0 ? (w < (rP > w0 ? rP : w0) ? w : (rP > w0 ? rP : w0)) : w; }
        { const b = gG * invGs, w0 = wkG[c] * ew, w = w0 + b * ew1; wkG[c] = b > 0 ? (w < (rG > w0 ? rG : w0) ? w : (rG > w0 ? rG : w0)) : w; }
        { const b = gR * invGs, w0 = wkR[c] * ew, w = w0 + b * ew1; wkR[c] = b > 0 ? (w < (rR > w0 ? rR : w0) ? w : (rR > w0 ? rR : w0)) : w; }
        if (!(gs > 0)) build += lab;
      }
      const wc = wCap[c];
      if (wc > 0) {
        const r = aqR[c], tot = irrQ[c] + irrT[c] + irrW[c], a0 = aqArr[c];
        const wcc1 = wkC[c], builtC1 = wcc1 > 0 && ip0 > 0 ? Math.min(1, wcc1 / (wCanal * ac * ip0)) : 0;
        const pump = econOn && lift > 0 ? Math.max(ind[c], this.modern(c)) * lift : 0;
        const lin = a0 < wpTp, cap = (fWell * r + pump * (lin ? a0 * invTPump : wPump)) * 1e-3;
        const u = builtC1 > 0 && tot > 0 && cap > 0 ? builtC1 * Math.min(1, wc / tot) * Math.min(1, irrW[c] * need[c] / cap) : 0;
        const k = invTauA + (lin ? u * pump * invTPump : 0), as = (r * (1 - u * fWell) - (lin ? 0 : u * pump * wPump)) / k;
        const e = Math.exp(-k * dt), a1 = Math.max(0, as + (a0 - as) * e), am = as + (a0 - as) * (1 - e) / (k * dt);
        aqArr[c] = a1; wDraw[c] = Math.max(0, u * (fWell * r + pump * (lin ? am * invTPump : wPump)));
        // Inline water(c): update irrW, irrPot, and clim[4*c+2] (skip Math.log when watered share didn't move).
        const cap1 = (fWell * r + pump * Math.min(a1 * invTPump, wPump)) * 1e-3;
        const iw1 = Math.min(wc, gDry[c] * cap1 / need[c]);
        const ip1 = Math.min(wc, irrQ[c] + irrT[c] + iw1);
        irrW[c] = iw1; irrPot[c] = ip1;
        const wat1 = wcc1 > 0 && ip1 > 0 ? ip1 * Math.min(1, wcc1 / (wCanal * ac * ip1)) : 0;
        const wat0 = wcc0 > 0 && ip0 > 0 ? ip0 * builtC0 : 0;
        if (wat1 !== wat0 || ip1 !== ip0) {
          const val = Pa[c] + (sfp[c] + wat1) * pIrr;
          clim[4 * c + 2] = Math.log(val > 10 ? val : 10);
        }
      }
      if (build > 0 || this.works[c] > 0) this.works[c] = this.works[c] * ew + build * ew1;
      if (bS[c] > 0) {
        const zz = z ? z[c] : 0, cons = fastExpNeg(Math.max(0, zz - P.Z_IND - 1) / P.Z_CONS);
        const h = (N > 0 ? P.H_FISH * Math.min(1, N / Math.max(1e-9, ac * bH[c] * P.CAP_F)) : 0) + P.H_FISH_IND * ind[c] * cons;
        this.fish[c] = logi(this.fish[c], P.R_FISH, h);
      }
    }
  }

  /** The world's pyramid in five-year groups (0–4 … 95–99, 100 and over): each one's share of everyone on Earth. */
  pyramid() {
    const KC = COHORTS.K, G = Math.ceil(KC / 5), out = new Float32Array(G);
    let s = 0;
    for (let c = 0; c < this.nL; c++) { const N = this.Ntot[c]; if (!(N > 0)) continue; s += N; for (let k = 0; k < KC; k++) out[Math.floor(k / 5)] += N * this.pyr[KC * c + k]; }
    if (s > 0) for (let k = 0; k < G; k++) out[k] /= s;
    return out;
  }

  /**
   * The harvest's year-to-year anomaly at cell c with farmed share fc (synthesis): a = α R + β T̄′, R a
   * year's log-rain anomaly and T̄′ its mean temperature anomaly; α = E_RAIN (× IRR by a river or a
   * lake), β the yield's warmth sensitivity (`rates`); farmers bear it whole, their rain's part as the
   * months their crops grow have it (κ, `calendar`: a single short season more, several crops a year
   * less), foragers half (they move), less the sea's share of their food. Into `out`: [α, β].
   */
  harvestCoef(c, fc, out = this.hc || (this.hc = [0, 0])) {
    const H = this.H, sea = H.b[c] > 0 ? H.bS[c] / H.b[c] : 0, fo = 0.5 * (1 - fc) * (1 - sea);   // the water's food doesn't follow the land's rain or warmth
    out[0] = this.P.E_RAIN * H.irr[c] * (fc * H.kap[c] + fo); out[1] = fc * H.bF[c] + fo * H.bW[c];   // the crops' rain over the months they grow (κ: several crops a year pool it)
    return out;
  }
  /**
   * The closure's relative spread of the harvest: R and T̄′ correlated as the year makes them (over
   * land a warm year is a dry one: cov = ρ s σ_Ty²/σ_T, s the month's log-rain spread, src/engine/year.js).
   */
  harvestSigma(c, fc) { const [a, b] = this.harvestCoef(c, fc); return this.spreadOf(c, a, b); }
  /** The closure's spread of a R + b T̄′ at cell c. */
  spreadOf(c, a, b) {
    const H = this.H, sT = H.sigTy[c];
    const cov = H.sigT[c] > 0 ? YEAR.RHO_LAND * H.sR[c] * sT * sT / H.sigT[c] : 0;
    return Math.sqrt(Math.max(0, a * a * H.sigP[c] * H.sigP[c] + b * b * sT * sT + 2 * a * b * cov));
  }
  /**
   * The planet's realized years (src/engine/peoplelink.js, `HarvestYears`), sent a few times a
   * second while the dial resolves the year: on the year's own grid, the years and the sums of a
   * year's log-rain unit z, its square, T̄′, its square and their product, a cell each. Pooled here
   * (prolonged to the people's grid) until the steps take them, each step as many years as it lasts.
   */
  addYears(mom, level) {
    const g = this.planet.grid;
    if (!this.yrT || this.yrT.level !== level) {
      const coarse = buildGrid(level);
      this.yrT = { level, T: level < g.level ? makeTransfer(g, coarse) : null, nc: coarse.n, x: new Float64Array(coarse.n), y: new Float64Array(g.n) };
      this.yr = Array.from({ length: 5 }, () => new Float64Array(this.nL)); this.yrW = 0;
    }
    const { T, nc, x, y } = this.yrT;
    if (mom.length !== 6 * nc || !(mom[0] > 0)) return;
    if (this.debug && !this.yrBad) for (let i = 0; i < mom.length; i++) if (!Number.isFinite(mom[i])) { this.yrBad = `the planet's years [${i % 6}] at ${Math.floor(i / 6)} of ${nc} = ${mom[i]} (its moments ${Array.from(mom.subarray(6 * Math.floor(i / 6), 6 * Math.floor(i / 6) + 6)).join(' ')})`; console.error(`[isochron] the people: ${this.yrBad}`); break; }
    this.yrW += mom[0];
    for (let j = 0; j < 5; j++) {
      for (let i = 0; i < nc; i++) x[i] = mom[6 * i + j + 1];
      if (T) prolong(T, x, y); else y.set(x);
      const a = this.yr[j];
      for (let c = 0; c < this.nL; c++) a[c] += y[this.cells[c]];
    }
  }
  /**
   * A step's share of the realized years at cell c: { phi (the share of the step they cover), m, s
   * (the harvest anomaly's mean and spread over them) }, pooled by trade (`tp`, Routes.pool): the
   * mean (1 − τ) the cell's own and τ its market's supply basket's (`pooledYears`), the spread as
   * the closure's; null when there are none. `take` is the step's years taken from the pool (set by `step`).
   */
  realYears(c, fc, tp, out) {
    const W = this.yrW;
    if (!(W > 1e-9) || !(this.yrTake > 0)) return null;
    const [a, b] = this.harvestCoef(c, fc), s = this.H.sR[c], yr = this.yr;
    const mZ = yr[0][c] / W, mT = yr[2][c] / W;
    const vZ = Math.max(0, yr[1][c] / W - mZ * mZ), vT = Math.max(0, yr[3][c] / W - mT * mT), cZT = yr[4][c] / W - mZ * mT;
    const m = a * s * mZ + b * mT, tau = tp ? tp.tau : 0;
    out.phi = this.yrPhi;
    out.m = tau > 0 && this.yrM ? (1 - tau) * m + tau * this.yrM[tp.k] : m;
    out.s = Math.sqrt(Math.max(0, a * a * s * s * vZ + b * b * vT + 2 * a * b * s * cZT)) / (tp ? tp.pool : 1);
    return out;
  }
  /**
   * The realized years' mean harvest anomaly in each market's supply basket (Routes.trade's `W`):
   * each market's own the food-weighted mean of its cells' (as farmers bear it), then each buyer's
   * the basket's mean of its sellers'.
   */
  pooledYears(rt) {
    const nm = rt.nm, W = this.yrW, yr = this.yr, own = sized(this, 'yrOwn', Float64Array, nm), wt = sized(this, 'yrWt', Float64Array, nm);
    const M = sized(this, 'yrM', Float64Array, nm);   // at the markets' count, which the routes' rebuild changes
    own.fill(0); wt.fill(0); M.fill(0);
    if (!(W > 1e-9)) return;
    for (let c = 0; c < this.nL; c++) {
      if (!(this.f[c] > 0)) continue;
      const k = rt.marketOf[c], q = this.Out[c] - this.goods[c];
      if (!(q > 0)) continue;
      const [a, b] = this.harvestCoef(c, this.f[c]);
      own[k] += q * (a * this.H.sR[c] * yr[0][c] / W + b * yr[2][c] / W); wt[k] += q;
    }
    for (let k = 0; k < nm; k++) if (wt[k] > 0) own[k] /= wt[k];
    const act = rt.active || [], Wm = rt.W;
    for (const i of act) { let x = 0; for (const j of act) x += Wm[i * nm + j] * own[j]; M[i] = x; }
  }
  /**
   * The routes (built the first time anyone farms: before, nobody trades food), and the trade's
   * kernel over them (every ROUTES.DT_TRADE years). Reread with the world at most every T_ROUTES years
   * (T_ROUTES_IND with industry, as railways are built): built anew where the land under them changed
   * (the sea's level, an ice sheet), else re-costed from the winds, currents, sea ice, rivers and works
   * and solved again where they've moved (`Routes.reprice`); the cities' foodsheds then follow the new
   * catchments within the step (`places`).
   */
  trading() {
    if (!this.packages.length) return null;
    const f = this.fields;
    if (!this.routes) { this.routes = new Routes(this, f, this.routeParams || {}); this.tRoutes = this.t; }
    else if (this.t - this.tRoutes >= (this.econ.on ? this.P.T_ROUTES_IND : this.P.T_ROUTES)) {
      this.tRoutes = this.t;
      if (this.routes.reprice(f)) { this.tPlaces = null; this.nRoutes = (this.nRoutes || 0) + 1; }
    }
    this.routes.trade();
    return this.routes;
  }

  /**
   * The herds' die-offs a year at each cell with animals (synthesis): F_DIE of the pasture's shortfall
   * past TH_DIE, its anomaly E_RAIN R + B_DZUD × snowy × T̄′ (a dry year's grass; a cold year where the
   * winter is snowbound: the dzud), over the closure's spread, and where the dial resolves the year over
   * the step's realized years for their share (as `realYears`). Read before the step takes its years.
   */
  herdYears() {
    const P = this.P, H = this.H, nL = this.nL, W = this.yrW, ph = W > 1e-9 && this.yrTake > 0 ? this.yrPhi : 0, yr = this.yr;
    const loss = (m, s) => P.F_DIE * (s > 1e-9 ? s * partialG((-m - P.TH_DIE) / s) : Math.max(0, -m - P.TH_DIE));
    for (let c = 0; c < nL; c++) {
      if (!(this.anim[c] > 0)) { this.hLoss[c] = 0; continue; }
      const a = P.E_RAIN, b = P.B_DZUD * H.snowy[c];
      let L = ph < 1 ? (1 - ph) * loss(0, this.spreadOf(c, a, b)) : 0;
      if (ph > 0) {
        const s = H.sR[c], mZ = yr[0][c] / W, mT = yr[2][c] / W;
        const vZ = Math.max(0, yr[1][c] / W - mZ * mZ), vT = Math.max(0, yr[3][c] / W - mT * mT), cZT = yr[4][c] / W - mZ * mT;
        L += ph * loss(a * s * mZ + b * mT, Math.sqrt(Math.max(0, a * a * s * s * vZ + b * b * vT + 2 * a * b * s * cZT)));
      }
      this.hLoss[c] = L;
    }
  }

  // Edges between land cells (with the relief's cost) and crossings of up to HOPS sea cells (with
  // their length), in one CSR.
  graph() {
    const P = this.P, pl = this.planet, g = pl.grid, { loc, cells, nL } = this;
    const lists = Array.from({ length: nL }, () => []);
    for (let c = 0; c < nL; c++) {
      const i = cells[c];
      for (let o = g.nbrOff[i]; o < g.nbrOff[i + 1]; o++) {
        const j = g.nbr[o], d = loc[j];
        if (d < 0) continue;
        lists[c].push([d, g.ell[o] / g.dist[o], Math.exp(-Math.abs(pl.elev[i] - pl.elev[j]) / P.H_SLOPE), g.dist[o] * R, 0]);
      }
    }
    // Crossings: a breadth-first walk through open sea from each coastal cell.
    const seen = new Int32Array(g.n).fill(-1), dkm = new Float64Array(g.n);
    let hopEdges = 0;
    for (let c = 0; c < nL; c++) {
      if (!this.H.coast[c]) continue;
      const i = cells[c], best = new Map();
      let front = [i]; seen[i] = c; dkm[i] = 0;
      for (let h = 1; h <= P.HOPS + 1 && front.length; h++) {
        const next = [];
        for (const u of front) for (let o = g.nbrOff[u]; o < g.nbrOff[u + 1]; o++) {
          const v = g.nbr[o];
          if (seen[v] === c) continue;
          if (pl.elev[v] > 0) {
            if (u === i) continue;   // a neighbour by land: already an edge
            const d = loc[v];
            if (d >= 0 && d !== c) { const L = dkm[u] + g.dist[o] * R; if (!best.has(d) || best.get(d)[1] > L) best.set(d, [h - 1, L]); }
            continue;
          }
          if (h > P.HOPS) continue;
          seen[v] = c; dkm[v] = dkm[u] + g.dist[o] * R; next.push(v);
        }
        front = next;
      }
      for (const [d, [hops, L]] of best) if (hops >= 1) { lists[c].push([d, 1, 1, L, hops]); hopEdges++; }
    }
    // Long crossings: the groups of landmasses those join reach their nearest others across open
    // sea, to LONG_HOPS cells: each its K_LONG nearest, then in rounds until every group within
    // reach is joined (Borůvka's).
    const par = Int32Array.from({ length: nL }, (_, k) => k);
    const root = k => { while (par[k] !== k) k = par[k] = par[par[k]]; return k; };
    for (let c = 0; c < nL; c++) for (const [d] of lists[c]) { const a = root(c), b = root(d); if (a !== b) par[a] = b; }
    // First, each group's K_LONG nearest other groups across open sea, to LONG_HOPS: more than one
    // way in, so a landmass whose nearest neighbour is an islet nobody settles isn't cut off behind
    // it (a9: a 10 M km² continent never reached by takeoff; its one way in was from an islet).
    {
      const groups = new Map();
      for (let c = 0; c < nL; c++) if (this.H.coast[c]) { const k = root(c); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(c); }
      const mark = new Int32Array(g.n).fill(-1), from = new Int32Array(g.n), dk = new Float64Array(g.n), add = [];
      let tag = 0;
      for (const [k, cs] of groups) {
        tag++;
        let front = [];
        for (const c of cs) { const i = cells[c]; mark[i] = tag; from[i] = c; dk[i] = 0; front.push(i); }
        const near = new Map();
        for (let h = 1; h <= P.LONG_HOPS + 1 && front.length && near.size < P.K_LONG; h++) {
          const next = [];
          for (const u of front) for (let o = g.nbrOff[u]; o < g.nbrOff[u + 1]; o++) {
            const v = g.nbr[o];
            if (mark[v] === tag) continue;
            if (pl.elev[v] > 0) {
              const d = loc[v];
              if (h > 1 && d >= 0) {
                const kd = root(d), L = dk[u] + g.dist[o] * R, b = near.get(kd);
                if (kd !== k && (!b || L < b[2])) near.set(kd, [from[u], d, L, h - 1]);
              }
              continue;
            }
            if (h > P.LONG_HOPS) continue;
            mark[v] = tag; from[v] = from[u]; dk[v] = dk[u] + g.dist[o] * R; next.push(v);
          }
          front = next;
        }
        for (const x of [...near.values()].sort((a, b) => a[2] - b[2]).slice(0, P.K_LONG)) add.push(x);
      }
      const have = new Set();
      for (const [c, d, L, hops] of add) {
        const key = c < d ? `${c}:${d}` : `${d}:${c}`;
        if (have.has(key)) continue;
        have.add(key);
        lists[c].push([d, 1, 1, L, hops]); lists[d].push([c, 1, 1, L, hops]); hopEdges += 2;
      }
      for (const [c, d] of add) { const a = root(c), b = root(d); if (a !== b) par[a] = b; }
    }
    const stamp = new Int32Array(g.n).fill(-1), orig = new Int32Array(g.n);
    let round = 0;
    for (;;) {
      const coasts = new Map();
      for (let c = 0; c < nL; c++) if (this.H.coast[c]) { const k = root(c); if (!coasts.has(k)) coasts.set(k, []); coasts.get(k).push(c); }
      if (coasts.size < 2) break;
      const found = [];
      for (const [k, cs] of coasts) {
        const tag = round * nL + k;   // unique per group and round
        let front = [];
        for (const c of cs) { const i = cells[c]; stamp[i] = tag; orig[i] = c; dkm[i] = 0; front.push(i); }
        let hit = null;
        for (let h = 1; h <= P.LONG_HOPS + 1 && front.length && !hit; h++) {
          const next = [];
          for (const u of front) for (let o = g.nbrOff[u]; o < g.nbrOff[u + 1]; o++) {
            const v = g.nbr[o];
            if (stamp[v] === tag) continue;
            if (pl.elev[v] > 0) {
              const d = loc[v];
              if (h > 1 && d >= 0 && root(d) !== k) { const L = dkm[u] + g.dist[o] * R; if (!hit || L < hit[2]) hit = [orig[u], d, L, h - 1]; }
              continue;
            }
            if (h > P.LONG_HOPS) continue;
            stamp[v] = tag; orig[v] = orig[u]; dkm[v] = dkm[u] + g.dist[o] * R; next.push(v);
          }
          front = next;
        }
        if (hit) found.push(hit);
      }
      round++;
      let joined = 0;
      for (const [c, d, L, hops] of found) {
        if (root(c) === root(d)) continue;
        par[root(c)] = root(d); joined++;
        lists[c].push([d, 1, 1, L, hops]); lists[d].push([c, 1, 1, L, hops]); hopEdges += 2;
      }
      if (!joined) break;
    }
    // Ocean routes (synthesis): each landmass (by land alone) to every other its sea reaches within
    // OCEAN_HOPS cells, past HOPS, at up to M_ROUTE landings each at least D_ROUTE km from the others
    // and from the crossings already made. The short crossings join Earth's Americas to Asia at
    // Bering, so without these the Atlantic was never crossed: no crop, people or industry reached
    // the Americas but by way of Siberia.
    {
      const lp = Int32Array.from({ length: nL }, (_, k) => k);
      const lr = k => { while (lp[k] !== k) k = lp[k] = lp[lp[k]]; return k; };
      for (let c = 0; c < nL; c++) for (const [d, , , , hops] of lists[c]) if (!hops) { const a = lr(c), b = lr(d); if (a !== b) lp[a] = b; }
      const xyz = c => { const i = cells[c]; return [g.pos[3 * i], g.pos[3 * i + 1], g.pos[3 * i + 2]]; };
      const cosSep = Math.cos(P.D_ROUTE / R);
      // The landings made so far, by landmass pair.
      const landed = new Map();
      const note = (a, d) => { const k = `${lr(a)}:${lr(d)}`; if (!landed.has(k)) landed.set(k, []); landed.get(k).push(xyz(d)); };
      for (let c = 0; c < nL; c++) for (const [d, , , , hops] of lists[c]) if (hops) note(c, d);
      const comps = new Map();
      for (let c = 0; c < nL; c++) if (this.H.coast[c]) { const k = lr(c); if (!comps.has(k)) comps.set(k, []); comps.get(k).push(c); }
      const mark = new Int32Array(g.n).fill(-1), from = new Int32Array(g.n), dk = new Float64Array(g.n);
      let tag = 0;
      for (const [k, cs] of comps) {
        tag++;
        let front = [];
        for (const c of cs) { const i = cells[c]; mark[i] = tag; from[i] = c; dk[i] = 0; front.push(i); }
        const cand = new Map();   // landmass → [[from, to, km, hops]]
        for (let h = 1; h <= P.OCEAN_HOPS + 1 && front.length; h++) {
          const next = [];
          for (const u of front) for (let o = g.nbrOff[u]; o < g.nbrOff[u + 1]; o++) {
            const v = g.nbr[o];
            if (mark[v] === tag) continue;
            if (pl.elev[v] > 0) {
              const d = loc[v];
              if (h > P.HOPS + 1 && d >= 0 && lr(d) !== k) { mark[v] = tag; const kd = lr(d); if (!cand.has(kd)) cand.set(kd, []); cand.get(kd).push([from[u], d, dk[u] + g.dist[o] * R, h - 1]); }
              continue;
            }
            if (h > P.OCEAN_HOPS) continue;
            mark[v] = tag; from[v] = from[u]; dk[v] = dk[u] + g.dist[o] * R; next.push(v);
          }
          front = next;
        }
        for (const [kd, list] of cand) {
          if (kd < k && comps.has(kd)) continue;   // each pair once (from the lower id; both ways when one has no coast here)
          list.sort((a, b) => a[2] - b[2]);
          const have = (landed.get(`${k}:${kd}`) || []).concat(landed.get(`${kd}:${k}`) || []);
          let n = 0;
          for (const [c, d, L, hops] of list) {
            if (n >= P.M_ROUTE) break;
            const p = xyz(d);
            if (have.some(q => p[0] * q[0] + p[1] * q[1] + p[2] * q[2] > cosSep)) continue;
            have.push(p); n++;
            lists[c].push([d, 1, 1, L, hops]); lists[d].push([c, 1, 1, L, hops]); hopEdges += 2;
          }
        }
      }
    }
    const off = new Int32Array(nL + 1);
    for (let c = 0; c < nL; c++) off[c + 1] = off[c] + lists[c].length;
    const m = off[nL], E = { off, nb: new Int32Array(m), cond: new Float64Array(m), slope: new Float64Array(m), km: new Float64Array(m), hop: new Uint8Array(m) };
    for (let c = 0; c < nL; c++) lists[c].forEach(([d, cd, s, km, hop], k) => { const o = off[c] + k; E.nb[o] = d; E.cond[o] = cd; E.slope[o] = s; E.km[o] = km; E.hop[o] = hop; });
    this.E = E; this.hopEdges = hopEdges;
    // The same edges once each, flat, for the spread.
    const fa = [], fb = [], fk = [], fh = [];
    for (let c = 0; c < nL; c++) for (let o = off[c]; o < off[c + 1]; o++) if (E.nb[o] > c) {
      fa.push(c); fb.push(E.nb[o]); fh.push(E.hop[o]); fk.push(E.hop[o] ? E.km[o] : E.cond[o] * E.slope[o]);
    }
    this.F = { a: Int32Array.from(fa), b: Int32Array.from(fb), k: Float64Array.from(fk), hop: Uint8Array.from(fh), m: fa.length };
    // Each cell's one ring by land (itself and its land neighbours): its area, for the minds' density.
    this.ringArea = new Float64Array(nL);
    for (let c = 0; c < nL; c++) { let A = this.H.area[c]; for (let o = off[c]; o < off[c + 1]; o++) if (!E.hop[o]) A += this.H.area[E.nb[o]]; this.ringArea[c] = A; }
    this.dx = 0; let k = 0;
    for (let o = 0; o < m; o++) if (!E.hop[o]) { this.dx += E.km[o]; k++; }
    this.dx /= k;
  }

  // The seeded fossil carbon (a9, 2026-11-15): coal in the lowland basins (low and flat), oil on the
  // shelves, each cell's share lognormal about its setting's weight (synthesis); where the planet carries
  // its own coal-bearing share (today's Earth's coalfields: src/engine/earth.js), that share by area. Not by today's
  // forests: coal is the peat of swamps long gone (Earth's richest the Carboniferous's, under
  // today's temperate north), so today's rainforests had held the most of it. Coal within reach of a land
  // cell is the resolvent of the coal over the land at τ 0.85 (a few cells). The economy draws on
  // the whole (one world market once industry spreads); the map says where industry can start.
  fossilMap() {
    const P = this.P, pl = this.planet, g = pl.grid, { nL, cells, E } = this, r = stream(pl.seed, 'people:fossil');
    const coal = this.coal = new Float64Array(nL), given = pl.coal && pl.coal[cells[0]] >= 0;
    let cs = 0;
    for (let c = 0; c < nL; c++) {
      const i = cells[c], e = pl.elev[i];
      if (given) coal[c] = pl.coal[i] * this.H.area[c];   // the planet's own coal-bearing share (today's Earth's)
      else if (e < 0.6) coal[c] = (0.6 - e) * Math.exp(-this.H.slope[c] / 0.005) * Math.exp(1.2 * r.normal());
      cs += coal[c];
    }
    for (let c = 0; c < nL; c++) coal[c] *= P.FOSSIL * P.COAL_SHARE / cs;
    const reach = this.coalReach = Float64Array.from(coal);
    for (let s = 0; s < 40; s++) for (let c = 0; c < nL; c++) {
      let acc = coal[c];
      for (let o = E.off[c]; o < E.off[c + 1]; o++) if (!E.hop[o]) acc += 0.85 / this.H.deg[c] * reach[E.nb[o]];
      reach[c] = acc;
    }
  }

  // The ores (synthesis on standard associations, from memory): porphyry metals over arcs (the arcs within
  // ARC_REACH, src/engine/peoplelink.js), iron in old continental crust (the cratons' banded iron), placers
  // where rivers cut relief. Each
  // setting is taken against its mean over the land, the three weighted alike, and each cell's
  // share is lognormal about its weight, as the coal's. Ore within reach is its resolvent, as the
  // coal's: industry starts where coal and ore meet (Coalbrookdale's), and the world's rich ores
  // (X_CRUST) are this planet's against the default planet's, per area of land (`oreRich`).
  oreMap() {
    const P = this.P, pl = this.planet, H = this.H, { nL, cells, E } = this, r = stream(pl.seed, 'people:ore');
    const parts = [new Float64Array(nL), new Float64Array(nL), new Float64Array(nL)], mean = [0, 0, 0];
    let A = 0;
    // Old crust: older than the land's median, full at its 90th percentile (genesis dates the
    // continents, so the ages are this planet's own; Earth's banded iron is its oldest crust's).
    const ages = pl.age ? Array.from(cells, i => pl.age[i]).sort((a, b) => a - b) : [0, 1];
    const a50 = ages[Math.floor(0.5 * ages.length)], a90 = ages[Math.floor(0.9 * ages.length)];
    for (let c = 0; c < nL; c++) {
      const i = cells[c], a = H.area[c];
      parts[0][c] = pl.arc ? Math.min(3, pl.arc[i]) : 0;
      parts[1][c] = pl.phi && pl.age ? pl.phi[i] * Math.min(1, Math.max(0, (pl.age[i] - a50) / Math.max(1, a90 - a50))) : 0;
      parts[2][c] = Math.sqrt(Math.max(0, pl.discharge[i])) * H.slope[c];
      for (let k = 0; k < 3; k++) mean[k] += a * parts[k][c];
      A += a;
    }
    const dens = this.ore = new Float64Array(nL);
    let s = 0;
    for (let c = 0; c < nL; c++) {
      let w = 0;
      for (let k = 0; k < 3; k++) if (mean[k] > 0) w += parts[k][c] / (mean[k] / A) / 3;
      dens[c] = w * Math.exp(P.ORE_SIG * r.normal() - P.ORE_SIG * P.ORE_SIG / 2);   // the lognormal's mean is 1
      s += H.area[c] * dens[c];
    }
    // Richness: each setting's mean over the land against the default planet's, averaged.
    this.oreMeans = mean.map(m => m / A);
    this.oreRich = this.oreMeans.reduce((a, m, k) => a + m / P.ORE_REF[k], 0) / 3;
    const k = A / Math.max(s, 1e-30);
    for (let c = 0; c < nL; c++) dens[c] *= k;
    const reach = this.oreReach = Float64Array.from(dens);
    for (let it = 0; it < 40; it++) for (let c = 0; c < nL; c++) {
      let acc = dens[c];
      for (let o = E.off[c]; o < E.off[c + 1]; o++) if (!E.hop[o]) acc += 0.85 / this.H.deg[c] * reach[E.nb[o]];
      reach[c] = acc;
    }
    // Within reach against the land's mean reach, so ORE_MIN is a share of it.
    let rm = 0; for (let c = 0; c < nL; c++) rm += H.area[c] * reach[c];
    rm /= A;
    for (let c = 0; c < nL; c++) reach[c] /= rm;
  }

  // ---- The first people -----------------------------------------------------------------
  // The first people: the heart of the broadest tree–grass mosaic (the mosaic summed within
  // R_ORIGIN) on the landmass that can hold the most of them. People arise across an ecotone on a
  // continent, not in one cell or on an islet: the best single cell is a near tie among tropical
  // coasts the world over (on today's Earth within 2% from Southeast Asia to West Africa).
  seed() {
    const P = this.P, H = this.H, nL = this.nL, body = this.components(() => true, 0);
    const room = new Float64Array(body.count);
    for (let c = 0; c < nL; c++) room[body.id[c]] += H.area[c] * H.b[c] * this.coldOK(c, 0);
    let home = 0; for (let k = 1; k < body.count; k++) if (room[k] > room[home]) home = k;
    const cand = [];
    for (let c = 0; c < nL; c++) if (body.id[c] === home && H.mosaic[c] > 0) cand.push(c);
    const xyz = cand.map(c => [Math.cos(H.lat[c]) * Math.cos(H.lon[c]), Math.cos(H.lat[c]) * Math.sin(H.lon[c]), Math.sin(H.lat[c])]);
    const cosR = Math.cos(this.P.R_ORIGIN / R);
    let best = -1, bestS = -1;
    for (let a = 0; a < cand.length; a++) {
      const [x, y, z] = xyz[a];
      let sum = 0;
      for (let b = 0; b < cand.length; b++) { const q = xyz[b]; if (x * q[0] + y * q[1] + z * q[2] > cosR) sum += H.area[cand[b]] * H.mosaic[cand[b]]; }
      if (sum > bestS) { bestS = sum; best = cand[a]; }
    }
    if (best < 0) for (let c = 0; c < nL; c++) if (body.id[c] === home && (best < 0 || H.b[c] > H.b[best])) best = c;
    this.origin = best;
    const E = this.E, seedCells = [best];
    for (let o = E.off[best]; o < E.off[best + 1]; o++) if (!E.hop[o]) seedCells.push(E.nb[o]);
    for (const c of seedCells) { this.Ntot[c] = 0.5 * H.area[c] * H.b[c]; this.zc[c] = this.zl[c] = P.Z0; }
    this.ids.seed(seedCells);
    const isle = this.isle = this.home(best);
    // The archaic peoples at their balance on the home world-island (batch 4c), and the game wary where they
    // lived, by their density.
    let a0 = 0;
    for (let c = 0; c < nL; c++) {
      const k = isle[c] ? this.archCap(c) : 0;
      this.Ka[c] = this.arch[c] = k; a0 += k;
      this.naive[c] = 1 - (1 - P.NAIVE_CO) * (1 - Math.exp(-k / H.area[c] / P.RHO_WARY));
    }
    this.archN = this.archN0 = a0;
    this.event('origin', `the first people at ${deg(H.lat[best]).toFixed(0)}°, ${deg(H.lon[best]).toFixed(0)}° (b ${H.b[best].toFixed(3)}/km²)`);
  }
  /**
   * The home world-island (PEOPLE.Z_ARCH, D_ARCH): the land joined to `from` by land and by crossings
   * of up to D_ARCH km, as cold as a knowledge of Z_ARCH holds; 1 there, 0 elsewhere.
   */
  home(from) {
    const P = this.P, E = this.E, H = this.H, nL = this.nL, isle = new Uint8Array(nL), ok = c => H.alive[c] && this.coldOK(c, P.Z_ARCH) > 0.5;
    if (!ok(from)) return isle;
    const stack = [from]; isle[from] = 1;
    while (stack.length) {
      const u = stack.pop();
      for (let o = E.off[u]; o < E.off[u + 1]; o++) {
        const d = E.nb[o];
        if (isle[d] || !ok(d) || (E.hop[o] && E.km[o] > P.D_ARCH)) continue;
        isle[d] = 1; stack.push(d);
      }
    }
    return isle;
  }
  /** The archaic peoples' food here (people, batch 4c): the land's and the water's at knowledge Z_AK and reach F_ARCH (the first people's F_SAP), as cold as Z_ARCH holds. */
  archCap(c) {
    const P = this.P, H = this.H;
    if (!H.alive[c]) return 0;
    const ez = Math.exp(P.THETA * P.Z_AK), PF = ez / (1 + (ez - 1) / P.CAP_F) * P.F_ARCH, forage = H.bL[c] * (1 + P.MEAT * this.mega[c]) / (1 + P.MEAT * P.MG_REF) * PF;
    return this.hEc[c] * this.labH[c] * H.area[c] * this.coldOK(c, P.Z_ARCH) * ((1 - this.f[c]) * forage + H.bS[c] * this.fish[c] * PF);
  }
  /**
   * The archaic peoples over a step (batch 4c): each cell's a logistic in its share of their capacity K_a at
   * R_ARCH, crowded by the moderns' N K/K_a² (at most C_ARCH), exact; then passing into the moderns at R_ASSIM ×
   * the moderns' density against RHO_COPY (as often as they meet), exact, each one a modern more.
   */
  archaics(dt) {
    const P = this.P, H = this.H, A = this.arch, N = this.Ntot;
    let tot = 0;
    for (let c = 0; c < this.nL; c++) {
      if (!(A[c] > 0)) continue;
      const ka = this.Ka[c];
      if (!(ka > 1e-9)) A[c] *= Math.exp(-P.R_ARCH * P.C_ARCH * dt);
      else A[c] = ka * logiStep(A[c] / ka, P.R_ARCH, P.R_ARCH * Math.min(P.C_ARCH, N[c] * this.Kma[c] / (ka * ka)), dt);
      const rho = N[c] / H.area[c], q = P.R_ASSIM * rho / (rho + P.RHO_COPY), moved = A[c] * -Math.expm1(-q * dt);
      A[c] -= moved; N[c] += moved; this.assim += moved;
      if (A[c] < 1) A[c] = 0;   // the last of them gone
      tot += A[c];
    }
    this.archN = tot;
  }
  event(kind, text) { this.events.push({ t: this.t, kind, text }); if (this.onEvent) this.onEvent(this.t, kind, text); }

  // ---- The step ---------------------------------------------------------------------------
  coldOK(c, z) { const P = this.P; return sig((this.H.Tc[c] - (P.T_COLD0 - P.K_COLD * z)) / P.W_COLD); }
  /**
   * Soil within a cell (synthesis on a catena): the land ranked best first, its soil's depth and
   * its slope each exponentially distributed about the cell's mean (deep and flat in the bottoms,
   * thin and steep on the hills), farmers taking the best share f first. The fields' mean depth is
   * then h̄ (1 − ln f), less what tillage has taken from the fields beyond the cell's mean (`dField`).
   */
  fieldSoil(c) { return Math.max(0, this.soil[c] * (1 - Math.log(Math.max(this.f[c], 0.02))) - this.dField[c]); }
  soilYield(c) { const P = this.P; return P.Y_STONY + (1 - P.Y_STONY) * (1 - fastExpNeg(this.fieldSoil(c) / P.H_YIELD)); }
  capacity() {
    const P = this.P, H = this.H, nL = this.nL, N = this.Ntot, Z = this.zc, K = this.K, K2 = this.K2, eg = P.F_SAP;
    const f = this.f, ind = this.ind, econOn = this.econ.on;
    // K at each cell's own knowledge, and K2 at the best anywhere people live (what their migrants
    // could make of a cell: the spread's weights; crowding uses K), fused into one pass.
    let zb = 0, fed = 0;
    const zl = this.zl, medF = this.medF || 0, zMod = P.Z_MOD, invWMod = 1 / P.W_MOD;
    if (econOn) {
      for (let c = 0; c < nL; c++) {
        const nc = N[c];
        if (nc > 0) {
          if (Z[c] > zb) zb = Z[c];
          const mc = medF * fastSig((zl[c] - zMod) * invWMod);
          fed += nc * (ind[c] > mc ? ind[c] : mc);
        }
      }
    } else {
      for (let c = 0; c < nL; c++) if (N[c] > 0 && Z[c] > zb) zb = Z[c];
    }
    const fert = Math.max(0.5, 1 + P.CO2_FERT * Math.log(this.co2 / P.CO2_0));
    const lift = econOn ? softMin((this.econ.sup || 0) / Math.max(1, P.E_AG * fed), 1, 4) : 0;
    this.lift = lift;
    // Hoist all zConst (zb) quantities for K2 out of the loop.
    const ezC = ex(P.THETA * zb), pfC = ezC / (1 + (ezC - 1) / P.CAP_F);
    const xFarmC = ex(P.THETA * (zb - P.Z_FARM));
    const capBaseC = xFarmC / (1 + (xFarmC - 1) / P.CAP_A);
    const capIC = lift > 0 ? softMin(xFarmC, P.CAP_A * P.LIFT_MAX, 1) : 0;
    const seedC = 1 / (P.R_SEED0 * Math.exp(Math.min(Math.max(0, zb - P.Z_FARM) / P.Z_R, 50)));
    const keepC = this.keepRate(zb);
    const zhC = zb - P.Z_HERD, xhC = ex(P.THETA * (zhC > 0 ? zhC : 0));
    const rewild1 = 1 - this.rewild, boiled1 = 1 - this.boiled;
    const herdBaseC = fastSig(zhC / P.W_HERD) * xhC / (1 + (xhC - 1) / P.CAP_H) * rewild1;
    const migFarm = zb >= P.Z_FARM;
    const alive = H.alive, pathH = H.path, bL = H.bL, bS = H.bS, herdH = H.herd, area = H.area, Tc = H.Tc;
    const sfp = H.sfp, afp = H.afp, aPad = H.aPad, aup = H.aup, phi = H.phi, phiFP = H.phiFP, phiPad = H.phiPad;
    const rot = H.rot, gapFP = H.gapFP, gapUp = H.gapUp, irrPot = H.irrPot, padPot = H.padPot, arable = H.arable, terrPot = H.terrPot;
    const habA = H.habA, anim = this.anim, herdM = this.herdM, soil = this.soil, dField = this.dField, salt = this.salt;
    const goods = this.goods, mega = this.mega, fish = this.fish, fC = this.classes.fC, pkg = this.pkg, pkgs = this.packages;
    const wkT = this.wk.T, wkC = this.wk.C, wkP = this.wk.P, wkG = this.wk.G;
    const hEc = this.hEc, labH = this.labH, Ksyn = this.Ksyn, wol = this.wol, herdS = this.herdS, Kown = this.Kown;
    const handsArr = this.hands || (this.hands = new Float64Array(nL));
    const meatDen = 1 / (1 + P.MEAT * P.MG_REF), invY_D = 1 / P.Y_D, invWCold = 1 / P.W_COLD, invWHerd = 1 / P.W_HERD;
    const invZR = 1 / P.Z_R, invZKeep = 1 / P.Z_KEEP, invHYield = 1 / P.H_YIELD;
    const tCold0 = P.T_COLD0, kCold = P.K_COLD, zFarm = P.Z_FARM, zHerd = P.Z_HERD, theta = P.THETA;
    const capF = P.CAP_F, capA = P.CAP_A, capH = P.CAP_H, liftMax = capA * P.LIFT_MAX;
    const rSeed0 = P.R_SEED0, lKeepMin = P.L_KEEP_MIN, lKeepDiff = P.L_KEEP - lKeepMin, gK = P.G_K;
    const tract = P.TRACT, manure = P.MANURE, yStony = P.Y_STONY, yStony1 = 1 - yStony;
    const wTerr = P.W_TERR, wCanal = P.W_CANAL, wPaddy = P.W_PADDY, wGran = P.W_GRAN;
    const coldShift2 = tCold0 - kCold * zb, pathP = P.PATH, uMed = P.U_MED, meatP = P.MEAT, migrF = P.MIGR_F, migrS = P.MIGR_S;
    const fastKept = (G, l) => { const x = l * G; return x > 1e-4 ? (1 - fastExpNeg(x)) / x : 1 - 0.5 * x; };
    for (let c = 0; c < nL; c++) {
      if (!alive[c]) { K[c] = 0; K2[c] = 0; continue; }
      const z1 = Z[c], ac = area[c], nc = N[c], fc0 = f[c], ic = ind[c];
      const modC = econOn ? medF * fastSig((zl[c] - zMod) * invWMod) : 0;
      const an = anim[c] > 0 ? anim[c] * herdM[c] * habA[c] : 0;
      const yg = nc > 0 ? goods[c] / nc : 0;
      const sick = pathH[c] > 0 ? (yg <= 0 && modC === 0 ? 1 + pathP * pathH[c] : 1 + pathP * pathH[c] * fastExpNeg((yg > 0 ? yg : 0) * invY_D + uMed * modC)) : 1;
      const invSick = 1 / sick;
      const ez1 = ex(theta * z1), pf1 = ez1 / (1 + (ez1 - 1) / capF);
      const forageBase = bL[c] * (1 + meatP * mega[c]) * meatDen * eg;
      const forage1 = forageBase * pf1, forage2 = forageBase * pfC;
      const o5 = 5 * c;
      const seaBase = bS[c] * fish[c] * eg * fC[o5 + 2];
      const sea1 = seaBase * pf1, sea2 = seaBase * pfC;
      let herd1 = 0, herd2 = 0;
      if (an > 0 && herdH[c] > 0) {
        const hhAn = herdH[c] * an * fC[o5 + 1];
        const zh1 = z1 - zHerd, xh1 = ex(theta * (zh1 > 0 ? zh1 : 0));
        herd1 = fastSig(zh1 * invWHerd) * xh1 / (1 + (xh1 - 1) / capH) * rewild1 * hhAn;
        herd2 = herdBaseC * hhAn;
      }
      let farm1 = 0, farm2 = 0, hands1 = 1, fc2 = fc0;
      if (fc0 > 0) {
        const x1 = ex(theta * (z1 - zFarm));
        const capBase1 = x1 / (1 + (x1 - 1) / capA);
        const capI1 = lift > 0 ? softMin(x1, liftMax, 1) : 0;
        const dz1 = z1 > zFarm ? z1 - zFarm : 0;
        const seed1 = 1 / (rSeed0 * Math.exp(dz1 * invZR < 50 ? dz1 * invZR : 50));
        const kr1 = lKeepMin + lKeepDiff * fastExpNeg(dz1 * invZKeep);
        const anTract = 1 + tract * an;
        const cap1 = capBase1 * anTract, cap2 = capBaseC * anTract;
        const im = ic > modC ? ic : modC, imLift = lift > 0 ? im * lift : 0;
        const PA1 = imLift > 0 && capI1 > cap1 ? cap1 + imLift * (capI1 - cap1) : cap1;
        const PA2 = imLift > 0 && capIC > cap2 ? cap2 + imLift * (capIC - cap2) : cap2;
        hands1 = (cap1 / PA1) * (1 - ic);
        const gRoom = wGran * nc, gBuilt = wkG[c] > 0 && gRoom > 0 ? (wkG[c] < gRoom ? wkG[c] / gRoom : 1) : 0;
        const gFac = 1 - gK * gBuilt, l1 = kr1 * gFac, l2 = keepC * gFac;
        // Shared field yield geometry & fertility for fc0 > 0 (identical between K and K2).
        const s = sfp[c], f1 = fc0 < s ? fc0 : s;
        const ip = irrPot[c], wcc = wkC[c], wat = wcc > 0 && ip > 0 ? ip * Math.min(1, wcc / (wCanal * ac * ip)) : 0;
        const rem1 = fc0 > s ? fc0 - s : 0, f2 = rem1 < wat ? rem1 : wat;
        const pq = pkg[c], pr = pq >= 0 && padPot[c] > 0 ? padPot[c] * (pkgs[pq].pad || 0) : 0;
        const pad = pr > 0 && wkP[c] > 0 ? pr * Math.min(1, wkP[c] / (wPaddy * ac * pr)) : 0;
        const rem2 = rem1 > f2 ? rem1 - f2 : 0, f3 = rem2 < pad ? rem2 : pad, f4 = rem2 > f3 ? rem2 - f3 : 0;
        const xFert = imLift, mAn = manure * an;
        const pFP = phiFP[c], qFP = pFP + (1 - pFP) * mAn, fw = qFP + (1 - qFP) * xFert;
        const pPd = phiPad[c], qPd = pPd + (1 - pPd) * mAn, fPd = qPd + (1 - qPd) * xFert;
        const pUp = phi[c], qUp = pUp + (1 - pUp) * mAn, fUp = qUp + (1 - qUp) * xFert;
        const fs0 = soil[c] * (1 - Math.log(fc0 > 0.02 ? fc0 : 0.02)) - dField[c];
        const sy = yStony + yStony1 * (1 - fastExpNeg((fs0 > 0 ? fs0 : 0) * invHYield));
        const yFP = (f1 + f2 * (1 - salt[c])) * afp[c] * fw;
        const yUP = (f3 * aPad[c] * fPd + f4 * aup[c] * fUp) * sy;
        const rotC = rot[c], gFP = gapFP[c], gUp = gapUp[c];
        const fy1 = l1 > 0 ? yFP * fastKept(gFP, l1 * rotC) + yUP * fastKept(gUp, l1 * rotC) : yFP + yUP;
        const fy2 = l2 > 0 ? yFP * fastKept(gFP, l2 * rotC) + yUP * fastKept(gUp, l2 * rotC) : yFP + yUP;
        const sh = this.suitHere(c), fC3 = fC[o5 + 3] * fert * sh;
        farm1 = fy1 * PA1 * (1 - seed1) * fC3;
        farm2 = fy2 * PA2 * (1 - seedC) * fC3;
      } else if (migFarm) {
        const bT = wkT[c] > 0 && terrPot[c] > 0 ? Math.min(1, wkT[c] / (wTerr * ac * terrPot[c])) : 0;
        const up0 = (arable[c] > sfp[c] ? arable[c] - sfp[c] : 0) + terrPot[c] * bT;
        const ip = irrPot[c], wcc = wkC[c], wat = wcc > 0 && ip > 0 ? ip * Math.min(1, wcc / (wCanal * ac * ip)) : 0;
        const ar = Math.min(1, arable[c] + terrPot[c] * bT + (wat > up0 ? wat - up0 : 0));
        fc2 = migrF * ar;
        if (fc2 > 0) {
          const cap2 = capBaseC * (1 + tract * an);
          const im = ic > modC ? ic : modC, imLift = lift > 0 ? im * lift : 0;
          const PA2 = imLift > 0 && capIC > cap2 ? cap2 + imLift * (capIC - cap2) : cap2;
          const gRoom = wGran * nc, gBuilt = wkG[c] > 0 && gRoom > 0 ? (wkG[c] < gRoom ? wkG[c] / gRoom : 1) : 0;
          const l2 = keepC * (1 - gK * gBuilt);
          const s = sfp[c], f1 = fc2 < s ? fc2 : s;
          const rem1 = fc2 > s ? fc2 - s : 0, f2 = rem1 < wat ? rem1 : wat;
          const pq = pkg[c], pr = pq >= 0 && padPot[c] > 0 ? padPot[c] * (pkgs[pq].pad || 0) : 0;
          const pad = pr > 0 && wkP[c] > 0 ? pr * Math.min(1, wkP[c] / (wPaddy * ac * pr)) : 0;
          const rem2 = rem1 > f2 ? rem1 - f2 : 0, f3 = rem2 < pad ? rem2 : pad, f4 = rem2 > f3 ? rem2 - f3 : 0;
          const mAn = manure * an;
          const pFP = phiFP[c], qFP = pFP + (1 - pFP) * mAn, fw = qFP + (1 - qFP) * imLift;
          const pPd = phiPad[c], qPd = pPd + (1 - pPd) * mAn, fPd = qPd + (1 - qPd) * imLift;
          const pUp = phi[c], qUp = pUp + (1 - pUp) * mAn, fUp = qUp + (1 - qUp) * imLift;
          const fs0 = soil[c] * (1 - Math.log(0.02)) - dField[c];
          const sy = yStony + yStony1 * (1 - fastExpNeg((fs0 > 0 ? fs0 : 0) * invHYield));
          const rotC = rot[c], lr2 = l2 * rotC;
          const kf2 = l2 > 0 ? fastKept(gapFP[c], lr2) : 1, ku2 = l2 > 0 ? fastKept(gapUp[c], lr2) : 1;
          const fy2 = (f1 + f2 * (1 - salt[c])) * afp[c] * fw * kf2 + (f3 * aPad[c] * fPd + f4 * aup[c] * fUp) * sy * ku2;
          farm2 = fy2 * migrS * PA2 * fert * (1 - seedC) * fC[o5 + 3];
        }
      }
      const envBase = hEc[c] * labH[c], syn = Ksyn[c] * boiled1, tcc = Tc[c];
      const cold1 = fastSig((tcc - (tCold0 - kCold * z1)) * invWCold);
      const cold2 = fastSig((tcc - coldShift2) * invWCold);
      const envF1 = envBase * cold1, envA1 = envF1 * ac, envA2 = envBase * cold2 * ac;
      const L1 = (1 - fc0) * (forage1 > herd1 ? forage1 : herd1), farmS1 = farm1 * invSick;
      const L2 = (1 - fc2) * (forage2 > herd2 ? forage2 : herd2), farmS2 = farm2 * invSick;
      const k1 = envA1 * (L1 + sea1 + farmS1) + syn;
      K[c] = k1;
      K2[c] = envA2 * (L2 + sea2 + farmS2) + syn;
      const hs = herd1 > 0 ? fastSig(Math.log(herd1 / (forage1 > 1e-12 ? forage1 : 1e-12)) * (1 / 0.3)) : 0;
      herdS[c] = (1 - fc0) * hs * envF1;
      Kown[c] = k1;
      wol[o5] = envA1 * L1 * (1 - hs); wol[o5 + 1] = envA1 * L1 * hs; wol[o5 + 2] = envA1 * sea1; wol[o5 + 3] = envA1 * farmS1; wol[o5 + 4] = syn;
      handsArr[c] = hands1;
    }
    // The archaic peoples' share of the land's food (batch 4c, `archaics`): each eats K_a/K of a modern's room.
    if (this.archN > 0) {
      const A = this.arch;
      for (let c = 0; c < nL; c++) {
        if (!(A[c] > 0)) continue;
        const ka = this.Ka[c] = this.isle[c] ? this.archCap(c) : 0, km = this.Kma[c] = K[c];
        K[c] = Math.max(0, km - A[c] * ka / Math.max(km, 1e-12));
        K2[c] = Math.max(0, K2[c] - A[c] * ka / Math.max(K2[c], 1e-12));
      }
    }
  }
  capAt(Zs, K, eg, zConst = 0) {
    const P = this.P, H = this.H, nL = this.nL, f = this.f, ind = this.ind, econOn = this.econ.on;
    // Industry lifts farming past the organic ceiling as far as farming's own energy is met (E_AG a person fed).
    let fed = 0;
    if (econOn) for (let c = 0; c < nL; c++) if (this.Ntot[c] > 0) fed += this.Ntot[c] * Math.max(ind[c], this.modern(c));
    const fert = Math.max(0.5, 1 + P.CO2_FERT * Math.log(this.co2 / P.CO2_0)), lift = econOn ? softMin((this.econ.sup || 0) / Math.max(1, P.E_AG * fed), 1, 4) : 0;
    this.lift = lift;
    // When z is constant (!Zs: K2), hoist all z-only quantities out of the 10,741-cell loop.
    let ezC = 0, pfC = 0, xFarmC = 0, capBaseC = 0, capIC = 0, seedC = 0, keepC = 0, herdBaseC = 0;
    if (!Zs) {
      ezC = ex(P.THETA * zConst);
      pfC = ezC / (1 + (ezC - 1) / P.CAP_F);
      xFarmC = ex(P.THETA * (zConst - P.Z_FARM));
      capBaseC = xFarmC / (1 + (xFarmC - 1) / P.CAP_A);
      capIC = softMin(xFarmC, P.CAP_A * P.LIFT_MAX, 1);
      seedC = 1 / (P.R_SEED0 * Math.exp(Math.min(Math.max(0, zConst - P.Z_FARM) / P.Z_R, 50)));
      keepC = this.keepRate(zConst);
      const zh = zConst - P.Z_HERD, xh = ex(P.THETA * Math.max(0, zh));
      herdBaseC = sig(zh / P.W_HERD) * xh / (1 + (xh - 1) / P.CAP_H) * (1 - this.rewild);
    }
    const alive = H.alive, pathH = H.path, bL = H.bL, bS = H.bS, herdH = H.herd, area = H.area;
    const Ntot = this.Ntot, goods = this.goods, mega = this.mega, fish = this.fish, fC = this.classes.fC;
    const hEc = this.hEc, labH = this.labH, Ksyn = this.Ksyn, boiled1 = 1 - this.boiled, rewild1 = 1 - this.rewild;
    const meatDen = 1 / (1 + P.MEAT * P.MG_REF), invY_D = 1 / P.Y_D;
    const handsArr = Zs ? (this.hands || (this.hands = new Float64Array(nL))) : null;
    for (let c = 0; c < nL; c++) {
      if (!alive[c]) { K[c] = 0; continue; }
      const z = Zs ? Zs[c] : zConst;
      let PF;
      if (Zs) { const ez = ex(P.THETA * z); PF = ez / (1 + (ez - 1) / P.CAP_F); } else PF = pfC;
      let farm = 0, hands = 1;
      const fc0 = f[c];
      const fc = !Zs && fc0 <= 0 && zConst >= P.Z_FARM ? P.MIGR_F * this.arableOf(c) : fc0;
      const ic = ind[c], modC = econOn ? this.modern(c) : 0;
      if (fc > 0) {
        let capBase, capI, seed, kr;
        if (Zs) {
          const x = ex(P.THETA * (z - P.Z_FARM));
          capBase = x / (1 + (x - 1) / P.CAP_A);
          capI = lift > 0 ? softMin(x, P.CAP_A * P.LIFT_MAX, 1) : 0;
          seed = 1 / (P.R_SEED0 * Math.exp(Math.min(Math.max(0, z - P.Z_FARM) / P.Z_R, 50)));
          kr = this.keepRate(z);
        } else {
          capBase = capBaseC; capI = capIC; seed = seedC; kr = keepC;
        }
        const cap = capBase * (1 + P.TRACT * this.animHere(c));
        const PA = lift > 0 ? cap + (ic > modC ? ic : modC) * lift * (capI > cap ? capI - cap : 0) : cap;
        hands = (cap / PA) * (1 - ic);
        const l = kr * (1 - P.G_K * this.built(c, 'G'));
        farm = this.fieldYield(c, fc, l) * (fc === fc0 ? this.suitHere(c) : P.MIGR_S) * PA * fert * (1 - seed);
      }
      const nc = Ntot[c], yg = nc > 0 ? goods[c] / nc : 0;
      const sick = pathH[c] > 0 ? (yg <= 0 && modC === 0 ? 1 + P.PATH * pathH[c] : 1 + P.PATH * pathH[c] * fastExpNeg((yg > 0 ? yg : 0) * invY_D + P.U_MED * modC)) : 1;
      const forage = bL[c] * (1 + P.MEAT * mega[c]) * meatDen * PF * eg;
      let herd = 0;
      const an = herdH[c] > 0 ? this.animHere(c) : 0;
      if (an > 0) {
        if (Zs) {
          const zh = z - P.Z_HERD, xh = ex(P.THETA * (zh > 0 ? zh : 0));
          herd = sig(zh / P.W_HERD) * herdH[c] * an * xh / (1 + (xh - 1) / P.CAP_H) * rewild1;
        } else {
          herd = herdBaseC * herdH[c] * an;
        }
      }
      const o5 = 5 * c;
      herd *= fC[o5 + 1]; farm *= fC[o5 + 3];
      const sea = bS[c] * fish[c] * PF * eg * fC[o5 + 2];
      const cold = this.coldOK(c, z), envF = hEc[c] * labH[c] * cold, envA = envF * area[c];
      const L = (1 - fc) * (forage > herd ? forage : herd), farmS = farm / sick, syn = Ksyn[c] * boiled1;
      K[c] = envA * (L + sea + farmS) + syn;
      if (Zs) {
        const hs = herd > 0 ? sig(Math.log(herd / (forage > 1e-12 ? forage : 1e-12)) / 0.3) : 0;
        this.herdS[c] = (1 - fc) * hs * envF;
        this.Kown[c] = K[c];
        const w = this.wol;
        w[o5] = envA * L * (1 - hs); w[o5 + 1] = envA * L * hs; w[o5 + 2] = envA * sea; w[o5 + 3] = envA * farmS; w[o5 + 4] = syn;
        handsArr[c] = hands;
      }
    }
  }
  /**
   * The fields' yield per km² of the cell at NPP_REF's crops (synthesis): the fields take the
   * floodplain first (watered and renewed: cropped every year), then the uplands, where the leached
   * soil lies fallow but for its fertility's share, industry's fertilizer making up the rest.
   */
  fertility(c, p = this.H.phi[c]) {
    // Mixed farming's manure makes up MANURE of the fallow's lack where the animals are kept; industry's fertilizer the rest (where its reach is, `modern`).
    const x = this.ind ? Math.max(this.ind[c], this.modern(c)) * (this.lift || 0) : 0, q = this.anim ? p + (1 - p) * this.P.MANURE * this.animHere(c) : p;
    return q + (1 - q) * x;
  }
  /** The fields' yield; with a store's loss rate `l` (a year, at 15 °C: × the cell's warmth, `rot`), what's left of it as it's eaten over each kind of field's gap between harvests (`kept`). */
  /**
   * Each kind of the land's works against the room the place has for it (person-years): terraces
   * W_TERR a km² of steep land, canals W_CANAL a km² of the dry land a river can water (as far as
   * they still pay against the salt), granaries W_GRAN a person, roads W_ROAD a km² of the land whose
   * food goes to the cities.
   */
  workRoom(c, k) {
    const P = this.P, H = this.H;
    switch (k) {
      case 'T': return P.W_TERR * H.area[c] * H.terrPot[c];
      case 'C': return P.W_CANAL * H.area[c] * H.irrPot[c] * (1 - this.salt[c]);
      case 'P': return P.W_PADDY * H.area[c] * this.padRoom(c);
      case 'G': return this.f[c] > 0 ? P.W_GRAN * this.Ntot[c] : 0;
      default: return this.uSent ? P.W_ROAD * H.area[c] * this.uSent[c] : 0;
    }
  }
  /** The share of a kind's room its works fill (0–1; granaries and roads by their own rooms). */
  built(c, k) {
    const w = this.wk[k][c];
    if (!(w > 0)) return 0;
    const P = this.P, H = this.H, room = k === 'T' ? P.W_TERR * H.area[c] * H.terrPot[c] : k === 'C' ? P.W_CANAL * H.area[c] * H.irrPot[c] : k === 'P' ? P.W_PADDY * H.area[c] * this.padRoom(c) : k === 'G' ? P.W_GRAN * this.Ntot[c] : P.W_ROAD * H.area[c];
    return room > 0 ? Math.min(1, w / room) : 0;
  }
  /**
   * Water control's room (batch 4c): the share of the cell its three sources could water, the river's
   * (`irrQ`), the bunds' and tanks' (`irrT`) and the wells' by the aquifer's store as it stands (`irrW`: F_WELL
   * of its recharge, and with industry's reach and energy its store over T_PUMP), at most `wCap`; and the
   * crops' climate's water, the rain with the floodplain's and the watered land's (as P_IRR).
   */
  water(c) {
    const P = this.P, H = this.H, pump = this.econ && this.ind ? Math.max(this.ind[c], this.modern(c)) * (this.lift || 0) : 0;
    const cap = (P.F_WELL * H.aqR[c] + pump * Math.min(this.aq[c] / P.T_PUMP, P.W_PUMP)) * 1e-3;   // m/yr the wells could draw
    H.irrW[c] = Math.min(H.wCap[c], H.gDry[c] * cap / H.need[c]);
    H.irrPot[c] = Math.min(H.wCap[c], H.irrQ[c] + H.irrT[c] + H.irrW[c]);
    H.clim[4 * c + 2] = Math.log(Math.max(H.Pa[c] + (H.sfp[c] + (this.wk ? this.watered(c) : 0)) * P.P_IRR, 10));
  }
  /**
   * The canals' books down the rivers (each step, and as the fields are read): in drainage order, upstream
   * first, each cell's river brings what reaches it past the canals above (`Qin`: its own flow less what
   * was drawn upstream, never past none), its canals' room is ETA_IRR of that against the year's deficit,
   * and what they take (`qDraw`, m³/s: the river's share of the watered land × the deficit, the water the
   * crops use; standard as a consumptive use) is gone from every cell below. So a long river through a
   * desert is drawn down its length (the Amu Darya's and the Syr Darya's, the Nile's below Aswan), and
   * written back, the lakes it fed take in less (src/engine/peoplelink.js). Synthesis.
   */
  canals() {
    const P = this.P, H = this.H, nL = this.nL, dn = this.dn, ord = this.dOrd;
    const lost = this.qLost || (this.qLost = new Float64Array(nL)), q = this.qDraw || (this.qDraw = new Float64Array(nL));
    lost.fill(0);
    for (let k = 0; k < nL; k++) {
      const c = ord ? ord[k] : k, Q = Math.max(0, H.Qn[c] - lost[c]);
      H.Qin[c] = Q;
      H.irrQ[c] = H.alive[c] ? H.iqA[c] * Math.min(H.iqB[c], P.ETA_IRR * Q * YEAR_S / (H.need[c] * 1e6 * H.area[c])) : 0;
      this.water(c);
      const tot = H.irrQ[c] + H.irrT[c] + H.irrW[c];
      q[c] = this.wk && H.irrQ[c] > 0 && tot > 0 ? this.built(c, 'C') * H.irrQ[c] * Math.min(1, H.wCap[c] / tot) * H.need[c] * 1e6 * H.area[c] / YEAR_S : 0;
      const d = dn ? dn[c] : -1;
      if (d >= 0) lost[d] += Math.min(lost[c], H.Qn[c]) + q[c];
    }
  }
  /** The watered share of the cell past its floodplain: water control's room as far as its works fill it. */
  watered(c) { const H = this.H; return H.irrPot[c] > 0 ? H.irrPot[c] * this.built(c, 'C') : 0; }
  /** The most of the cell fields can take: the land's own arable share, the terraced steep land and the dry land water control opens (past the uplands' own fields, which it waters first). */
  arableOf(c) {
    const H = this.H, bT = this.built(c, 'T'), up = Math.max(0, H.arable[c] - H.sfp[c]) + H.terrPot[c] * bT;
    return Math.min(1, H.arable[c] + H.terrPot[c] * bT + Math.max(0, this.watered(c) - up));
  }
  fieldYield(c, f = this.f[c], l = 0) {
    const H = this.H, s = H.sfp[c], lr = l * H.rot[c], kf = l > 0 ? kept(H.gapFP[c], lr) : 1, ku = l > 0 ? kept(H.gapUp[c], lr) : 1;
    // The floodplain's soil is its alluvium; then the watered land, cropped as the floodplain is on soil
    // its standing water renews and losing to the salt; then the paddies (the wet season's crop, its pond
    // keeping the soil); the uplands' the regolith (soilYield).
    const f1 = Math.min(f, s), f2 = Math.min(Math.max(0, f - s), this.watered(c)), fw = this.fertility(c, H.phiFP[c]), f3 = Math.min(Math.max(0, f - s - f2), this.paddied(c)), sy = this.soilYield(c);
    return f1 * H.afp[c] * fw * kf + f2 * H.afp[c] * fw * (1 - this.salt[c]) * kf + f3 * H.aPad[c] * this.fertility(c, H.phiPad[c]) * sy * ku
      + Math.max(0, f - s - f2 - f3) * H.aup[c] * this.fertility(c) * sy * ku;
  }
  /** Paddies' room for the crops farmed here: the cell's, as far as their package carries the paddy (`pad`). */
  padRoom(c) { const q = this.pkg[c]; return q >= 0 && this.H.padPot[c] > 0 ? this.H.padPot[c] * (this.packages[q].pad || 0) : 0; }
  /** The paddied share of the cell: paddies' room as far as their works fill it. */
  paddied(c) { const r = this.padRoom(c); return r > 0 ? r * this.built(c, 'P') : 0; }
  /** A store's loss a year at knowledge z: L_KEEP at farming's start, e-fold less per Z_KEEP, to L_KEEP_MIN. */
  keepRate(z) { const P = this.P; return P.L_KEEP_MIN + (P.L_KEEP - P.L_KEEP_MIN) * fastExpNeg(Math.max(0, z - P.Z_FARM) / P.Z_KEEP); }
  /** The animals kept here against a full herd of a full set of domesticates: their availability × the herd's share × what the tropics' trypanosomes leave. */
  animHere(c) { return this.anim[c] > 0 ? this.anim[c] * this.herdM[c] * this.H.habA[c] : 0; }
  /** The years of food kept against bad years (`demography`'s store): the granary's room past the season's need, S_MAX + 1 − G of a year (G the fields' gap: a single harvest's S_MAX), as knowledge builds it. */
  reserve(c, fc, z) { const P = this.P; return fc * Math.max(0, P.S_MAX + 1 - this.H.gapY[c]) * (1 - fastExpNeg(Math.max(0, z - P.Z_FARM) / P.Z_STORE)) * (1 + P.G_X * this.built(c, 'G')) * (1 + P.G_STATE * this.pol.held(c)); }
  /** The share of the cell under crops this year (the rest of the farmed share fallow). */
  cropped(c) { const f = this.f[c], s = this.H.sfp[c], w = Math.min(Math.max(0, f - s), this.watered(c)), p = Math.min(Math.max(0, f - s - w), this.paddied(c)); return (Math.min(f, s) + w) * this.fertility(c, this.H.phiFP[c]) + p * this.fertility(c, this.H.phiPad[c]) + Math.max(0, f - s - w - p) * this.fertility(c); }
  /**
   * A package's suitability here: its crops' climate (its origin's) against the cell's, a Gaussian
   * in the coldest month, the warmest, log rain and the summer's share of rain (CLIM_S), the
   * envelope widened by industry's breeding and inputs (maize's and wheat's ranges now, from memory).
   */
  suit(q, c) {
    if (q < 0) return 0;
    const pq = this.packages[q], x = this.H.clim;
    if (pq._clim !== x) {
      const nL = this.nL, o = pq.clim, S = this.P.CLIM_S;
      const o0 = o[0], o1 = o[1], o2 = o[2], o3 = o[3];
      const i0 = 1 / S[0], i1 = 1 / S[1], i2 = 1 / S[2], i3 = 1 / S[3];
      const d2 = new Float32Array(nL), s0 = new Float32Array(nL);
      for (let i = 0; i < nL; i++) {
        const b = 4 * i;
        const a0 = (x[b] - o0) * i0, a1 = (x[b + 1] - o1) * i1, a2 = (x[b + 2] - o2) * i2, a3 = (x[b + 3] - o3) * i3;
        const dd = a0 * a0 + a1 * a1 + a2 * a2 + a3 * a3;
        d2[i] = dd;
        s0[i] = dd > 36 ? 0 : Math.exp(-0.5 * dd);
      }
      pq._clim = x; pq._d2 = d2; pq._s0 = s0;
    }
    const ic = this.ind ? this.ind[c] : 0;
    if (!(ic > 0)) return pq._s0[c];
    const w = 1 + this.P.BREED * ic;
    return fastExpNeg(0.5 * pq._d2[c] / (w * w));
  }
  /**
   * The suitability of the crops farmed here, as farmers have bred them to the place since they took
   * them up: s^{a}, a falling e-fold per T_ADAPT to at least A_ADAPT (wheat and barley bred to the
   * north's summers within a few thousand years, maize to the eastern woodlands' in a few more;
   * frost still bounds a tropical crop: from memory, synthesis as a form).
   */
  suitHere(c) {
    const q = this.pkg[c];
    if (q < 0) return 0;
    const s = this.suit(q, c), P = this.P;
    if (!(s > 0)) return 0;
    const e = fastExpNeg(Math.max(0, this.t - this.pkgT[c]) / P.T_ADAPT);
    return Math.pow(s, e > P.A_ADAPT ? e : P.A_ADAPT);
  }
  /** The species' contact length at the step's time (km, at z = 0): a logistic from L_S0 toward L_SMAX, e-fold per T_S at first. */
  clockL(t = this.t) { const P = this.P; return P.L_SMAX / (1 + (P.L_SMAX / P.L_S0 - 1) * Math.exp(-t / P.T_S)); }
  /** Contact length (km) at knowledge z: the species' clock × e^{z/Z_L}, at most L_CMAX. */
  reachL(z) { const P = this.P; return softMin(this.clockL() * Math.exp(Math.min(Math.max(0, z) / P.Z_L, 300)), P.L_CMAX, 4); }
  speed(z) { const P = this.P; return P.V0 * Math.exp(Math.min(z, 60) / P.Z_V); }
  /** Industry's reach past its own works (PEOPLE.Z_MOD): medicine's and the fields' inputs, by learning, once industry is somewhere. */
  modern(c) { const P = this.P; return this.econ.on ? (this.medF || 0) * sig((this.zl[c] - P.Z_MOD) / P.W_MOD) : 0; }
  Dz(z) { const P = this.P; return softMin(P.D0 * Math.exp(Math.min(P.D_Z * z, 300)), P.D_MAX, 4) + P.D_IND * sig((z - P.Z_IND) / 0.5); }
  /** The sea's reach (km) at production z: rafts and boats along coasts, then the open ocean. */
  seaReach(z) { const P = this.P; return z >= P.Z_BOAT ? P.L_SEA0 + P.L_SEA * (1 - fastExpNeg(Math.max(0, z) / P.Z_SEA)) + P.L_OCEAN * this.nav(z) : 0; }
  /**
   * A stranger from place c's medicine (batch 4b): demography's mortality factor at its income and medicine,
   * M_MIN + (1 − M_MIN) e^{−y/Y_D − U_MED med}, × 1 − F_QUIN σ((z_L − Z_QUIN)/W_QUIN), quinine's and
   * the tropics' prophylaxis by its learning (Curtin: West Africa's soldiers' deaths cut tenfold in the
   * 19th century, from memory). Its people's deaths among strangers' pathogens (src/engine/pathogens.js, `seasoning`).
   */
  mortF(c) {
    const P = this.P, n = this.Ntot[c], y = n > 0 ? Math.max(0, this.goods[c] / n) : 0;
    return (P.M_MIN + (1 - P.M_MIN) * fastExpNeg(y / P.Y_D + P.U_MED * this.modern(c))) * (1 - P.F_QUIN * sig((this.zl[c] - P.Z_QUIN) / P.W_QUIN));
  }
  /** Deep-sea navigation at production z (0–1): the open ocean's logistic past Z_OCEAN, for the voyages, the trade's ocean legs (src/engine/routes.js) and the states' reach by sail (src/engine/polities.js). */
  nav(z) { const P = this.P; return sig((z - P.Z_OCEAN) / P.W_OCEAN); }

  step(dtWanted) {
    const P = this.P, nL = this.nL;
    const Ntot = this.Ntot, prof = this.prof || (this.prof = {});
    let tq = performance.now();
    const lap = k => { const t1 = performance.now(); prof[k] = (prof[k] || 0) + t1 - tq; tq = t1; };
    this.compCache = new Map();
    this.co2 = this.env.co2();
    // The frontier's production, which medicine's and fertilizer's reach waits on (`modern`).
    if (this.econ.on) { let zt = 0; for (let c = 0; c < nL; c++) if (Ntot[c] > 0 && this.zc[c] > zt) zt = this.zc[c]; this.medF = sig((zt - P.Z_MEDF) / P.W_MEDF); }
    // Capacity.
    this.capacity();
    if (this.debug) this.check('capacity');
    lap('capacity');
    const dt = dtWanted;
    // The cities' food along the routes (`feed`): their people are fed from their catchments.
    this.feed(dt);
    if (this.debug) this.check('feed');
    lap('feed');
    // People: births and deaths (`demography`), the cell's total exact over the step.
    this.famine = 0;
    const bf = this.ending && !this.ending.aligned && !this.ending.paused ? 1 - this.dis : 1;   // misaligned: births fall with humans' control (no floor)
    const K = this.K;
    // The planet's realized years: this step takes as many as it lasts (the rest wait for the next).
    this.yrTake = this.yrW > 1e-9 ? Math.min(this.yrW, dt) : 0; this.yrPhi = this.yrTake / dt;
    const ry = this.ry || (this.ry = { phi: 0, m: 0, s: 0 });
    // Trade along the routes (src/engine/routes.js): the harvests pool over each market's supply basket.
    const rt = this.trading();
    if (rt && this.yrTake > 0) this.pooledYears(rt);
    lap('trade');
    // Pathogens (src/engine/pathogens.js): their births, epidemics and endemic cases over the step, its deaths a rate.
    const pg = this.pathogens, dPg = pg.d;
    pg.step(dt, rt);
    this.disD = 0;
    lap('disease');
    // The cohorts' clock: this step moves every pyramid on by `shift` whole years.
    const [shift, clk] = ageClock(this.ageClk || 0, dt); this.ageClk = clk;
    // A step past most of a lifetime leaves nothing of the pyramids but their rates' stable
    // populations, which the first shorter step sets from its own (the long steps come before
    // industry, where neither aging nor the workers' share is read).
    const pyT = this.pyT = stepTables(dt, shift, this.pyT), longStep = dt >= COHORTS.T_STABLE;
    if (longStep) this.pyrStale = true;
    const demOut = this.demOut || (this.demOut = { N: 0, b: 0, d: 0, famine: 0, m: 0, floor: 0, dis: 0 });
    for (let c = 0; c < nL; c++) {
      const Nt = Ntot[c];
      if (!(Nt > 1e-6)) { Ntot[c] = 0; continue; }
      const Kh = Math.max(K[c], 1e-12);
      // The harvests' spread here: rain-fed farmers bear it whole, foragers half (they move), trade
      // pools it over the market's supply basket; granaries hold up to a share of a year.
      const z = this.zc ? this.zc[c] : 0, fc = this.f[c], tp = rt ? rt.pool(c) : null, sg = this.harvestSigma(c, fc) / (tp ? tp.pool : 1);
      const st = this.reserve(c, fc, z);
      const real = this.realYears(c, fc, tp, ry);
      const dm = demography(Nt, Kh, this.goods[c] / Nt, dt, P, sg, st, bf, real, this.aging[c], this.cityShare ? this.cityShare[c] : 0, this.modern(c), this.dHeat[c], dPg[c], pg.usual[c], demOut);
      const Nn = dm.N, famine = dm.famine, bc = dm.b, dc = dm.d, mc = dm.m, floor = dm.floor, dis = dm.dis;
      this.disD += dis * Nt;
      // (demography takes a total that isn't finite as none: said here, where it arose)
      if (this.debug && !Number.isFinite(famine)) throw new Error(`growth: famine at ${c} = ${famine} (N ${Nt}, K ${Kh}, goods ${this.goods[c]}, σ ${sg}, store ${st}, years ${real ? `φ ${real.phi} m ${real.m} s ${real.s}` : 'none'}, the years' moments ${this.yr ? this.yr.map(a => a[c]).join(' ') : '–'} over ${this.yrW}, pool ${tp ? `${tp.pool} τ ${tp.tau} market ${tp.k} mean ${this.yrM ? this.yrM[tp.k] : '–'}` : '–'}, harvest ${this.harvestCoef(c, fc).join(' ')}, sR ${this.H.sR[c]}) at t ${this.t.toFixed(1)}; not finite there: ${this.unfinite(c)}`);
      this.famine += famine * Nt;
      const gr = Nn > 0 ? Math.log(Nn / Nt) / dt : 0;
      this.bR[c] = bc; this.gR[c] = gr;
      this.classes.accrue(c, Math.max(0, dc - floor), famine, dt);
      // The pyramid over the step: births, the deaths past senescence (the total's, less the pyramid's
      // own senescence under medicine), the step's growth.
      if (this.pyrStale && !longStep) { stableLookup(bc, gr, this.pyr, COHORTS.K * c); this.pyrSum[c] = 1; this.migW[c] = stableMig(bc, gr); }
      else if (!longStep) this.pyrSum[c] = stepPyramid(this.pyr, COHORTS.K * c, bc, dc - mc * this.sen[c], mc, gr, pyT, this.pyrTmp, this.migW, c);
      Ntot[c] = Nn > 1e-6 ? Nn : 0;
    }
    this.classes.tAcc += dt;
    if (this.archN > 0) this.archaics(dt);
    this.herdYears();
    if (this.yrTake > 0) { const k = 1 - this.yrTake / this.yrW; for (const a of this.yr) for (let c = 0; c < nL; c++) a[c] *= k; this.yrW -= this.yrTake; if (this.yrW < 1e-9) this.yrW = 0; }
    lap('growth');
    if (this.debug) this.check('growth');
    // Spread: Fisher–KPP, knowledge carried with the migrants (upwind).
    const Ng = this.Ng; Ng.set(Ntot);
    this.diffuse(dt); this.voyages(dt); this.settlers(dt);
    if (this.debug) this.check('spread');
    lap('spread');
    // The pyramids: migrants by their schedule, then each cell's aging and workers' share.
    const KC = COHORTS.K, ps = this.pyrSum, po = this.pyrOut;
    if (!longStep) this.pyrStale = false;
    for (let c = 0; c < nL && !longStep; c++) {
      if (!(Ntot[c] > 0) && !(Ng[c] > 0)) continue;
      settle(this.pyr, KC * c, ps[c], Ng[c], Ntot[c] - Ng[c], po); ps[c] = 1;
      this.migW[c] = po.mig;
      this.sen[c] = po.sen;
      this.aging[c] = Math.max(0, po.sen - this.senRef);   // aging lifts the crude rate (× medicine); a young frontier's few old are already in D_LO
      this.lfp[c] = P.LFP * po.work / COHORTS.W_REF;
    }
    this.canals();
    this.stocks(dt);
    // Food, the industrial economy, goods; emissions and forcing.
    this.economy(dt);
    if (this.debug) this.check('economy');
    lap('economy');
    // Minds within reach, and knowledge; research's intensity by the cell's output a person.
    const sR = this.sR || (this.sR = new Float64Array(nL)), sL = this.sL || (this.sL = new Float64Array(nL));
    for (let c = 0; c < nL; c++) { sR[c] = Ntot[c] > 0 ? softMin(Math.pow(Math.max(this.Out[c] / Ntot[c], 1e-3), P.RHO_R), P.S_R_MAX, 4) : 0; sL[c] = 0.5 - P.TILT; }
    // Cities' minds: a cell's city people's by their city's size, and its elite's R_ELITE-fold (ideas by
    // class: Mokyr's upper tail; Squicciarini and Voigtländer, from memory), normalized so the world's are
    // kept (`places`, every DT_PLACES years once anyone farms); and learning's share of the cell's ideas,
    // by the share of its minds fed by others, its city dwellers' and its elite's (TILT).
    if (this.packages.length) {
      const dtPlaces = this.econ.on ? P.DT_PLACES : Math.max(P.DT_PLACES, 100);
      if (this.tPlaces == null || this.t - this.tPlaces >= dtPlaces) this.places();
      const u = this.cityShare, S = this.city, sc = this.uScale || (this.uScale = new Float64Array(nL)), eP = this.classes.eP;
      let wN = 0, nN = 0;
      for (let c = 0; c < nL; c++) {
        if (!(Ntot[c] > 0)) continue;
        const uc = u[c];
        sc[c] = uc > 0 ? uc * Math.pow(Math.max(S[c], 1) / P.S_CITY_REF, P.BETA_CITY - 1) : 0;
        wN += ((1 - eP[c]) * ((1 - uc) + sc[c]) + eP[c] * P.R_ELITE) * sR[c] * Ntot[c]; nN += sR[c] * Ntot[c];
      }
      const k = wN > 0 ? nN / wN : 1;
      for (let c = 0; c < nL; c++) {
        if (!(Ntot[c] > 0)) continue;
        const fed = (1 - eP[c]) * sc[c] + eP[c] * P.R_ELITE, w = (1 - eP[c]) * (1 - u[c]) + fed;
        sR[c] *= k * w; sL[c] = 0.5 - P.TILT + 2 * P.TILT * fed / w;
      }
    }
    this.lucky();
    this.lastRate = this.knowledge(dt);
    if (this.debug) this.check('knowledge');
    lap('knowledge');
    // Who people are (src/engine/peoples.js): their ways of life, conformity, contact, drift.
    this.ids.step(dt);
    if (this.debug) this.check('peoples');
    lap('peoples');
    // States (src/engine/polities.js): power, allegiance, cohesion, founding.
    this.pol.step(dt);
    if (this.debug) this.check('states');
    lap('states');
    // Farming and its soil, industry's spread, the record.
    this.farming(dt);
    this.soilStep(dt);
    if (this.debug) this.check('farming');
    lap('farming');
    this.industry(dt);
    if (this.debug) this.check('industry');
    this.t += dt;
    this.record(dt); lap('record');
    return dt;
  }

  check(phase) {
    const bad = a => { for (let i = 0; i < a.length; i++) if (!Number.isFinite(a[i])) return i; return -1; };
    for (const k of ['Ntot', 'zc', 'zl', 'M', 'K', 'Out', 'goods', 'ind', 'lfp']) { const a = this[k]; if (!a) continue; const i = bad(a); if (i >= 0) throw new Error(`${phase}: ${k}[${i}] = ${a[i]} (N ${this.Ntot[i]}, z ${this.zc[i]}, zl ${this.zl[i]}, K ${this.K[i]}, M ${this.M[i]}, ind ${this.ind[i]}, out ${this.Out[i]}) at t ${this.t.toFixed(1)}, ${this.people.toPrecision(3)} people; not finite there: ${this.unfinite(i)}`); }
    for (const k of ['Kf', 'Kc', 'Kq', 'Kr', 'Y', 'S', 'z', 'sA', 'Ef', 'Er']) if (!Number.isFinite(this.econ[k])) throw new Error(`${phase}: econ.${k} = ${this.econ[k]} at t ${this.t.toFixed(1)} (Lh ${this.econ.Lh}, z ${this.econ.z})`);
    // The states', which the rest read a step later: their places' arrays and each live state's numbers, after the
    // phases that write them (the spread carries allegiance).
    const pol = this.pol;
    if (!pol || (phase !== 'states' && phase !== 'spread')) return;
    for (const k of ['s', 'S', 'fr', 'rv', 'flux', 'arm', 'pi0', 'rA', 'rY', 'nat', 'd', 'ex', 'tribT']) {
      const a = pol[k], i = a ? bad(a) : -1;
      if (i < 0) continue;
      // the place's people, its ways' total, arms and holder, and its land neighbours'
      const c = Math.floor(i / (a.length / this.nL)), E = this.E, ids = this.ids, at = b => `N ${this.Ntot[b]} T ${ids.T[b]} arm ${pol.arm[b]} own ${pol.owner(b)}`, nb = [];
      for (let e = E.off[c]; e < E.off[c + 1]; e++) if (!E.hop[e]) nb.push(`${E.nb[e]}: ${at(E.nb[e])}`);
      throw new Error(`${phase}: pol.${k}[${i}] = ${a[i]} at t ${this.t.toFixed(1)} (${at(c)}; ${nb.join('; ')}); not finite there: ${this.unfinite(c)}`);
    }
    for (const k of pol.live) {
      const q = pol.list[k];
      for (const f of ['N', 'A', 'P', 'G', 'coh', 'kap', 'y', 'ind', 'f', 'L', 'LP', 'w', 'bal', 'aN', 'supSea']) if (q[f] !== undefined && q[f] !== null && Number.isNaN(q[f])) throw new Error(`${phase}: state ${k}.${f} = NaN at t ${this.t.toFixed(1)} (N ${q.N}, A ${q.A}, coh ${q.coh}, kap ${q.kap}, G ${q.G}, cap ${q.cap}, camp ${q.camp}, area ${q.area})`);
    }
  }

  /** Every value at cell c that isn't finite: the people's per-cell arrays, the habitat's (H), the planet's fields (`rates`), the scalars capacity reads. */
  unfinite(c) {
    const out = [], nL = this.nL, f = this.fields, i = this.cells[c];
    const scan = (o, pre) => { for (const [k, a] of Object.entries(o || {})) {
      if (!ArrayBuffer.isView(a) || a.length < nL || a.length % nL) continue;
      const w = a.length / nL; for (let m = 0; m < w; m++) if (!Number.isFinite(a[w * c + m])) { out.push(`${pre}${k}${w > 1 ? `[${m}]` : ''} ${a[w * c + m]}`); break; } } };
    scan(this, ''); scan(this.H, 'H.');
    if (f) for (const [k, a] of Object.entries(f)) { if (!ArrayBuffer.isView(a) || a.length % f.n) continue; const w = a.length / f.n; for (let m = 0; m < w; m++) if (!Number.isFinite(a[w * i + m])) { out.push(`f.${k}${w > 1 ? `[${m}]` : ''} ${a[w * i + m]}`); break; } }
    for (const k of ['co2', 'hE', 'boiled', 'lift', 'rewild', 'people']) if (typeof this[k] === 'number' && !Number.isFinite(this[k])) out.push(`${k} ${this[k]}`);
    // And anywhere: each typed array of the people, the routes, the states and the peoples with a value
    // that isn't finite (Infinity's a cost's "none"), as how many and the first.
    const far = [], seen = new Set();
    const walk = (o, pre, depth) => { if (!o || typeof o !== 'object' || seen.has(o) || depth > 3) return; seen.add(o);
      if (ArrayBuffer.isView(o)) { let n = 0, first = -1; for (let j = 0; j < o.length; j++) if (Number.isNaN(o[j])) { n++; if (first < 0) first = j; } if (n) far.push(`${pre} ${n} (first ${first} of ${o.length})`); return; }
      if (Array.isArray(o) && o.length > 64) return;
      for (const k of Object.keys(o)) { if (k === 'planet' || k === 'fields' || k === 'pp' || k === 'H') continue; walk(o[k], pre ? `${pre}.${k}` : k, depth + 1); } };
    walk({ people: Object.fromEntries(Object.entries(this).filter(([, v]) => ArrayBuffer.isView(v) || (v && typeof v === 'object' && Object.values(v).some(ArrayBuffer.isView)))), routes: this.routes, pol: this.pol, ids: this.ids }, '', 0);
    return `${out.join(', ') || 'nothing else'}; NaN anywhere: ${far.join(', ') || 'none'}`;
  }

  diffuse(dt) {
    const H = this.H, F = this.F, nL = this.nL, N = this.Ntot, Z = this.zc, ZL = this.zl, K2 = this.K2, ids = this.ids;
    let zmax = 0;
    for (let c = 0; c < nL; c++) if (N[c] > 0 && Z[c] > zmax) zmax = Z[c];
    const Dm = this.Dz(zmax), reach = this.seaReach(zmax);
    // Cache land-edge row sums once per graph F; only sea-hop edges depend on reach.
    let rowLand = this.rowLand;
    if (!rowLand || this.rowLandF !== F) {
      rowLand = this.rowLand = new Float64Array(nL);
      this.rowLandF = F;
      const hops = [];
      for (let e = 0; e < F.m; e++) {
        if (F.hop[e]) hops.push(e);
        else { const k = F.k[e]; rowLand[F.a[e]] += k; rowLand[F.b[e]] += k; }
      }
      this.rowHops = Int32Array.from(hops);
    }
    const row = this.row || (this.row = new Float64Array(nL));
    row.set(rowLand);
    if (reach > 0) {
      const rh = this.rowHops, invR = 1 / reach;
      for (let i = 0; i < rh.length; i++) {
        const e = rh[i], k = fastExpNeg(F.k[e] * invR);
        row[F.a[e]] += k; row[F.b[e]] += k;
      }
    }
    // The leaving places' weight of those of an age to migrate against their stable pyramid's at their own
    // births and growth (the emigration hump: a cohort's bulge, 1 for a population at its rates), and its most,
    // for the step's bound. Uses precomputed this.migW (updated during stepPyramid / settle).
    const mA = this.migA || (this.migA = new Float64Array(nL)), migW = this.migW;
    let mMax = 1;
    for (let c = 0; c < nL; c++) {
      if (!(N[c] > 0)) { mA[c] = 1; continue; }
      const v = migW[c] / stableMig(this.bR[c], this.gR[c]);
      mA[c] = v;
      if (v > mMax) mMax = v;
    }
    let worst0 = 0;
    const area = H.area;
    for (let c = 0; c < nL; c++) { const w = 2 * Dm * mMax * row[c] / area[c]; if (w > worst0) worst0 = w; }
    const maxSub = this.econ.on ? this.P.NSUB_IND : this.P.NSUB_MAX;
    const need0 = dt * worst0 / 0.4, nsub0 = Math.max(1, Math.min(maxSub, Math.ceil(need0)));
    const dN = this.dN || (this.dN = new Float64Array(nL)), dZ = this.dZ || (this.dZ = new Float64Array(nL)), dL = this.dZL || (this.dZL = new Float64Array(nL));
    const u = this.dens || (this.dens = new Float64Array(nL)), kd = this.kden || (this.kden = new Float64Array(nL));
    const Dc = this.dcell || (this.dcell = new Float64Array(nL)), D0 = this.Dz(0);
    const nmin = this.nmin || (this.nmin = H.area.map(a => this.P.N_MIN * a));
    const { cells: act, nc: na, edges: ae, ne } = this.reach(N, nsub0);
    const gd = this.goods, Y2 = this.dY2 || (this.dY2 = new Float64Array(nL));
    for (let q = 0; q < na; q++) { const c = act[q]; Y2[c] = K2[c] + (gd ? Math.max(0, gd[c]) : 0); kd[c] = Y2[c] / area[c]; Dc[c] = N[c] > 0 ? this.Dz(Z[c]) : D0; }
    // Build edge coefficients once per step, separating land edges [0, nxLand) from sea hops [nxLand, nx),
    // and compute the exact local CFL outflow rate max_c (Σ xk * g / Y2[c]) to avoid loose global worst-case substeps.
    const pol = this.pol, T = ids.T, eps = this.P.ID_EPS;
    const xs = this.dEdges || (this.dEdges = { e: new Int32Array(F.m), c: new Int32Array(F.m), d: new Int32Array(F.m), k: new Float64Array(F.m), fw: new Float64Array(F.m), bk: new Float64Array(F.m), gc: new Float64Array(F.m), gd: new Float64Array(F.m) });
    const xe = xs.e, xc = xs.c, xd = xs.d, xk = xs.k, fw = xs.fw, bk = xs.bk, gC = xs.gc, gD = xs.gd, Fa = F.a, Fb = F.b, Fk = F.k, Fh = F.hop;
    const nat = pol ? pol.nat : null, P = this.P, kch = P.K_CHAIN, pg = this.pathogens, sea = this.dSea && this.dSea.length === 2 * F.m ? this.dSea : (this.dSea = new Float64Array(2 * F.m).fill(1));
    const seaT = this.dSeaT && this.dSeaT.length === F.m ? this.dSeaT : (this.dSeaT = new Float64Array(F.m).fill(-Infinity));
    const rateC = this.dRate || (this.dRate = new Float64Array(nL));
    for (let q = 0; q < na; q++) rateC[act[q]] = 0;
    const hopTmp = this.dHopTmp || (this.dHopTmp = []);
    hopTmp.length = 0;
    let nx = 0;
    const inv1pKch = 1 / (1 + kch), bMig1 = 1 - P.B_MIG;
    // Pre-extract learned identity coords once for fast inline ids.sim(c, d) across all active edges.
    const lX = this.dLX || (this.dLX = new Float64Array(nL)), lY = this.dLY || (this.dLY = new Float64Array(nL)), lOk = this.dLOk || (this.dLOk = new Uint8Array(nL));
    const iLead = ids.lead, iX = ids.X, TOR = P.TOR, halfTor = 0.5 * TOR, invDsim2 = 1 / (P.D_SIM * P.D_SIM);
    if (kch > 0) {
      for (let q = 0; q < na; q++) {
        const c = act[q], a = iLead[c];
        if (a >= 0) { lOk[c] = 1; lX[c] = iX[2 * a]; lY[c] = iX[2 * a + 1]; } else lOk[c] = 0;
      }
    }
    for (let x = 0; x < ne; x++) {
      const e = ae[x];
      if (Fh[e]) { hopTmp.push(e); continue; }
      const c = Fa[e], d = Fb[e], kc = kd[c], kk = kd[d], rho = kc > 0 && kk > 0 ? 2 * kc * kk / (kc + kk) : 0;
      if (!(rho > 0)) continue;
      const k = Math.sqrt(Dc[c] * Dc[d]) * Fk[e];
      let ch = 1;
      if (kch > 0) {
        let sm = 1;
        if (lOk[c] && lOk[d]) {
          let ddx = lX[d] - lX[c], ddy = lY[d] - lY[c];
          if (ddx > halfTor) ddx -= TOR; else if (ddx < -halfTor) ddx += TOR;
          if (ddy > halfTor) ddy -= TOR; else if (ddy < -halfTor) ddy += TOR;
          sm = 1 / (1 + (ddx * ddx + ddy * ddy) * invDsim2);
        }
        ch = (1 + kch * sm) * inv1pKch;
      }
      const bc = pol && nat && nat[c] > 0 ? pol.border(c, d, 1 - bMig1 * nat[c]) : 1, bd = pol && nat && nat[d] > 0 ? pol.border(c, d, 1 - bMig1 * nat[d]) : 1;
      const gc = bc * mA[d], gdd = bd * mA[c], coeff = k * rho * ch;
      xe[nx] = e; xc[nx] = c; xd[nx] = d; xk[nx] = coeff; gC[nx] = gc; gD[nx] = gdd; fw[nx] = 0; bk[nx] = 0;
      if (Y2[c] > 1e-12) rateC[c] += coeff * gdd / Y2[c];
      if (Y2[d] > 1e-12) rateC[d] += coeff * gc / Y2[d];
      nx++;
    }
    const nxLand = nx;
    for (let hi = 0; hi < hopTmp.length; hi++) {
      const e = hopTmp[hi], c = Fa[e], d = Fb[e], kc = kd[c], kk = kd[d], rho = kc > 0 && kk > 0 ? 2 * kc * kk / (kc + kk) : 0;
      if (!(rho > 0)) continue;
      const r = this.seaReach(0.5 * (Z[c] + Z[d]));
      if (!(r > 0)) continue;
      const k = Math.sqrt(Dc[c] * Dc[d]) * fastExpNeg(Fk[e] / r);
      let ch = 1;
      if (kch > 0) {
        let sm = 1;
        if (lOk[c] && lOk[d]) {
          let ddx = lX[d] - lX[c], ddy = lY[d] - lY[c];
          if (ddx > halfTor) ddx -= TOR; else if (ddx < -halfTor) ddx += TOR;
          if (ddy > halfTor) ddy -= TOR; else if (ddy < -halfTor) ddy += TOR;
          sm = 1 / (1 + (ddx * ddx + ddy * ddy) * invDsim2);
        }
        ch = (1 + kch * sm) * inv1pKch;
      }
      const bc = pol && nat && nat[c] > 0 ? pol.border(c, d, 1 - bMig1 * nat[c]) : 1, bd = pol && nat && nat[d] > 0 ? pol.border(c, d, 1 - bMig1 * nat[d]) : 1;
      let gc = bc * mA[d], gdd = bd * mA[c];
      if (pg.live.length && N[c] >= nmin[c] && N[d] >= nmin[d]) {
        if (!(this.t - seaT[e] < T_SEA)) { sea[2 * e] = pg.seasoning(d, c, this.mortF(d)); sea[2 * e + 1] = pg.seasoning(c, d, this.mortF(c)); seaT[e] = this.t; }
        gc *= sea[2 * e]; gdd *= sea[2 * e + 1];
      }
      const coeff = k * rho * ch;
      xe[nx] = e; xc[nx] = c; xd[nx] = d; xk[nx] = coeff; gC[nx] = gc; gD[nx] = gdd; fw[nx] = 0; bk[nx] = 0;
      if (Y2[c] > 1e-12) rateC[c] += coeff * gdd / Y2[c];
      if (Y2[d] > 1e-12) rateC[d] += coeff * gc / Y2[d];
      nx++;
    }
    let maxRate = 0;
    for (let q = 0; q < na; q++) { const r = rateC[act[q]]; if (r > maxRate) maxRate = r; }
    // Keep calibrated kScale when global need0 exceeds maxSub (e.g. pre-industry NSUB_MAX=4),
    // while using exact local CFL rate to choose the minimum stable substep count nsub.
    const kScale0 = need0 > maxSub ? maxSub / need0 : 1;
    const need = dt * kScale0 * maxRate / 0.35, nsub = Math.max(1, Math.min(maxSub, Math.ceil(need))), h = dt / nsub;
    const kScale = need > nsub ? kScale0 * nsub / need : kScale0, kh = kScale * h;
    for (let x = 0; x < nx; x++) xk[x] *= kh;
    const lump = nsub >= 2;
    const Nbatch = lump ? (this.dNb || (this.dNb = new Float64Array(nL))) : null;
    const outB = lump ? (this.dOutB || (this.dOutB = new Float64Array(nL))) : null;
    if (lump) { for (let q = 0; q < na; q++) { const c = act[q]; Nbatch[c] = N[c]; outB[c] = 0; } }
    const flushBatch = () => {
      const hasPg = pg.live.length > 0;
      for (let x = 0; x < nx; x++) {
        const net = fw[x] - bk[x];
        if (net === 0) continue;
        const c = xc[x], d = xd[x], hop = x >= nxLand;
        if (net > 0) {
          const t = T[c];
          if (net > eps * t || !(t > 0)) { ids.carry(d, c, net); if (hasPg) pg.flow(d, c, net); }
          if (hop && pol) pol.carry(d, c, net);
        } else {
          const fl = -net, t = T[d];
          if (fl > eps * t || !(t > 0)) { ids.carry(c, d, fl); if (hasPg) pg.flow(c, d, fl); }
          if (hop && pol) pol.carry(c, d, fl);
        }
        fw[x] = 0; bk[x] = 0;
      }
      if (hasPg) pg.settle(Nbatch);
      for (let q = 0; q < na; q++) { const c = act[q]; Nbatch[c] = N[c]; outB[c] = 0; }
    };
    for (let s = 0; s < nsub; s++) {
      for (let q = 0; q < na; q++) { const c = act[q]; dN[c] = 0; dZ[c] = 0; dL[c] = 0; u[c] = Y2[c] > 1e-12 ? N[c] / Y2[c] : 0; }
      if (lump) {
        for (let x = 0; x < nxLand; x++) {
          const c = xc[x], d = xd[x], uc = u[c], ud = u[d];
          if (uc === ud) continue;
          const flux = xk[x] * (ud - uc) * (ud > uc ? gC[x] : gD[x]);
          let zc, zl;
          if (flux > 0) { zc = Z[d]; zl = ZL[d]; fw[x] += flux; outB[d] += flux; }
          else { zc = Z[c]; zl = ZL[c]; bk[x] -= flux; outB[c] -= flux; }
          dN[c] += flux; dN[d] -= flux; dZ[c] += flux * zc; dZ[d] -= flux * zc; dL[c] += flux * zl; dL[d] -= flux * zl;
        }
        for (let x = nxLand; x < nx; x++) {
          const c = xc[x], d = xd[x];
          if (!(N[c] >= nmin[c] && N[d] >= nmin[d])) continue;
          const uc = u[c], ud = u[d];
          if (uc === ud) continue;
          const flux = xk[x] * (ud - uc) * (ud > uc ? gC[x] : gD[x]);
          let zc, zl;
          if (flux > 0) { zc = Z[d]; zl = ZL[d]; fw[x] += flux; outB[d] += flux; }
          else { zc = Z[c]; zl = ZL[c]; bk[x] -= flux; outB[c] -= flux; }
          dN[c] += flux; dN[d] -= flux; dZ[c] += flux * zc; dZ[d] -= flux * zc; dL[c] += flux * zl; dL[d] -= flux * zl;
        }
      } else {
        for (let x = 0; x < nxLand; x++) {
          const c = xc[x], d = xd[x], uc = u[c], ud = u[d];
          if (uc === ud) continue;
          const flux = xk[x] * (ud - uc) * (ud > uc ? gC[x] : gD[x]);
          let zc, zl;
          if (flux > 0) {
            zc = Z[d]; zl = ZL[d];
            const t = T[c]; if (flux > eps * t || !(t > 0)) { ids.carry(d, c, flux); pg.flow(d, c, flux); }
          } else {
            zc = Z[c]; zl = ZL[c];
            const t = T[d]; if (-flux > eps * t || !(t > 0)) { ids.carry(c, d, -flux); pg.flow(c, d, -flux); }
          }
          dN[c] += flux; dN[d] -= flux; dZ[c] += flux * zc; dZ[d] -= flux * zc; dL[c] += flux * zl; dL[d] -= flux * zl;
        }
        for (let x = nxLand; x < nx; x++) {
          const c = xc[x], d = xd[x];
          if (!(N[c] >= nmin[c] && N[d] >= nmin[d])) continue;
          const uc = u[c], ud = u[d];
          if (uc === ud) continue;
          const flux = xk[x] * (ud - uc) * (ud > uc ? gC[x] : gD[x]);
          let zc, zl;
          if (flux > 0) {
            zc = Z[d]; zl = ZL[d];
            const t = T[c]; if (flux > eps * t || !(t > 0)) { ids.carry(d, c, flux); pg.flow(d, c, flux); }
            if (pol) pol.carry(d, c, flux);
          } else {
            zc = Z[c]; zl = ZL[c];
            const t = T[d]; if (-flux > eps * t || !(t > 0)) { ids.carry(c, d, -flux); pg.flow(c, d, -flux); }
            if (pol) pol.carry(c, d, -flux);
          }
          dN[c] += flux; dN[d] -= flux; dZ[c] += flux * zc; dZ[d] -= flux * zc; dL[c] += flux * zl; dL[d] -= flux * zl;
        }
        pg.settle(N);
      }
      let needFlush = false;
      for (let q = 0; q < na; q++) {
        const c = act[q];
        if (lump && outB[c] > 0 && (outB[c] > 0.75 * Nbatch[c] || !(Nbatch[c] > 0))) needFlush = true;
        if (dN[c] === 0) continue;
        let Nn = N[c] + dN[c];
        const zz = N[c] * Z[c] + dZ[c], zy = N[c] * ZL[c] + dL[c];
        if (Nn > 1e-6) { Z[c] = Math.max(0, zz / Nn); ZL[c] = Math.max(0, zy / Nn); } else Nn = 0;
        N[c] = Nn;
      }
      if (lump && (needFlush || s === nsub - 1)) flushBatch();
    }
  }

  /**
   * Refugees (batch 3d): n people fleeing place c's war to its land neighbours by their room (K2 − N)⁺, carrying
   * who they are and what they know but not their state. Those with nowhere to go are lost. Returns those housed.
   */
  flee(c, n) {
    const E = this.E, N = this.Ntot, K = this.K2, Z = this.zc, ZL = this.zl, eps = this.P.ID_EPS;
    if (!(n > 0) || !(N[c] > n)) return 0;
    let w = 0;
    for (let e = E.off[c]; e < E.off[c + 1]; e++) if (!E.hop[e]) w += Math.max(0, K[E.nb[e]] - N[E.nb[e]]);
    if (!(w > 0)) return 0;
    const g = Math.min(n, w);
    for (let e = E.off[c]; e < E.off[c + 1]; e++) {
      if (E.hop[e]) continue;
      const b = E.nb[e], x = g * Math.max(0, K[b] - N[b]) / w;
      if (!(x > 0)) continue;
      const nb = N[b];
      Z[b] = (nb * Z[b] + x * Z[c]) / (nb + x); ZL[b] = (nb * ZL[b] + x * ZL[c]) / (nb + x);
      if (x > eps * nb || !(nb > 0)) { this.ids.carry(c, b, x); this.pathogens.mix(c, b, x, nb); }
      N[b] = nb + x;
    }
    N[c] -= g; this.fled = (this.fled || 0) + g;
    return g;
  }

  /** n captives taken at place c (Polities: war's toll, raids), queued for the polities' step's carrying (`captives`). */
  capture(c, n) {
    if (!(n > 0)) return;
    const Q = this.captQ || (this.captQ = new Map());
    Q.set(c, (Q.get(c) || 0) + n);
    this.capt.made += n;
  }

  /**
   * Captives (batch 4b; synthesis, the values speculation): carried where coerced labour earns most. A place's
   * demand is coercion's weight there (Polities.coer) × its states' hold × the product a worker past Y_COER ×
   * its open room (K − N)⁺ (Domar's open land under a strong hold: the plantation's), gathered by market at its
   * likeliest place. Each market's captives go to the KD_CAPT markets they'd reach most, by demand × e^{−cost/
   * reach} (the trade's routes and reach at the more advanced end, the ocean's legs by navigation:
   * Routes.between) × their survival there (src/engine/pathogens.js, `seasoning`: so the flow runs from where
   * people survive the destination's pathogens), D_PASS of them dying a year of the passage (Routes.years); they carry who they are,
   * what they know and their immunity, not their state. Where no one wants them, they stay.
   */
  captives() {
    const Q = this.captQ, rt = this.routes, pol = this.pol, P = this.P;
    if (!Q || !Q.size) return;
    if (!rt || !rt.mZ || rt.mZ.length !== rt.nm || !pol) { for (const [c, n] of Q) this.Ntot[c] += n; Q.clear(); return; }
    const nL = this.nL, N = this.Ntot, Z = this.zc, ZL = this.zl, nm = rt.nm, mo = rt.marketOf, K = this.K, K2 = this.K2, cp = this.capt, KD = P.KD_CAPT;
    // Cache destination demand + per-source-market top-KD routing table across yearly calls until rt.trade() refreshes
    // (every DT_TRADE = 10 yr; always fresh when t === 0 or rt.tTrade == null so unit tests recompute).
    const canCache = this.t > 0 && rt.tTrade != null;
    const cacheValid = canCache && this._captRtT === rt.tTrade && this._captNm === nm && this._captK === KD;
    let best, cTk, cTw, cTp, cNk, cSw, cStamp;
    if (!cacheValid) {
      const dm = sized(this, 'cDm', Float64Array, nm), bv = sized(this, 'cBv', Float64Array, nm);
      best = sized(this, 'cBest', Int32Array, nm);
      dm.fill(0); best.fill(-1); bv.fill(0);
      const polId = pol.id, polS = pol.s, polD = pol.d, polList = pol.list, polNat = pol.nat, polNorm1 = 1 - (pol.norm || 0);
      const hasPolArr = !!(polId && polS && polD), hasCoer = !!pol.coer, kCoer = P.K_COER, yCoer = P.Y_COER, goods = this.goods;
      for (let c = 0; c < nL; c++) {
        const n = N[c];
        if (!(n > 0)) continue;
        let h = 0, coerC = kCoer;
        if (hasPolArr) {
          const dc = polD[c];
          if (!(dc > 0)) continue;
          const pc = KPOL * c, invDc = 1 / dc;
          let chNat = 0;
          for (let j = 0; j < KPOL; j++) {
            const k = polId[pc + j];
            if (k < 0) break;
            const sh = polS[pc + j];
            h += sh;
            if (hasCoer && polNat) { const shD = sh * invDc; chNat += (shD < 1 ? shD : 1) * (polNat[polList[k].cap] || 0); }
          }
          if (!(h > 0)) continue;
          if (h > 1) h = 1;
          if (hasCoer) coerC = kCoer * (1 - (polNat ? (polNat[c] || 0) : 0)) * (1 - (chNat < 1 ? chNat : 1)) * polNorm1;
        } else {
          h = pol.held(c);
          if (!(h > 0)) continue;
          coerC = pol.coer(c);
        }
        const yx = (K[c] + (goods[c] > 0 ? goods[c] : 0)) / n - yCoer;
        if (!(yx > 0)) continue;
        const rm = K2[c] - n;
        if (!(rm > 0)) continue;
        const v = coerC * h * yx * rm;
        if (!(v > 0)) continue;
        const m = mo[c];
        dm[m] += v;
        if (v > bv[m]) { bv[m] = v; best[m] = c; }
      }
      const dst = this._captDst || (this._captDst = []);
      dst.length = 0;
      for (let m = 0; m < nm; m++) if (dm[m] > 0) dst.push(m);
      dst.sort((a, b) => dm[b] - dm[a]);
      const nDst = dst.length;
      const mReach = sized(this, 'cReach', Float64Array, nm);
      const mZ = rt.mZ;
      for (let m = 0; m < nm; m++) mReach[m] = rt.reach(mZ[m]);
      const pg = this.pathogens, pgLive = pg && pg.live ? pg.live : [], nPg = pgLive.length;
      let nActPg = 0;
      const actPgSlot = this.cPgS || (this.cPgS = new Int32Array(Math.max(nPg, 64)));
      let dstH = this.cDstH;
      if (nPg > 0 && nDst > 0) {
        if (!dstH || dstH.length < nPg * nDst) dstH = this.cDstH = new Float64Array(nPg * nDst);
        const pgInf = pg.inf, pgS = pg.s;
        for (let pi = 0; pi < nPg; pi++) {
          const q = pgLive[pi], o = q.slot * nL, qv = q.v, base = nActPg * nDst;
          let any = false;
          for (let di = 0; di < nDst; di++) {
            const b = best[dst[di]], f = pgInf[o + b];
            if (f > 0) { const sb = pgS[o + b]; dstH[base + di] = qv * f / (sb > 1e-3 ? sb : 1e-3); any = true; }
            else dstH[base + di] = 0;
          }
          if (any) actPgSlot[nActPg++] = q.slot;
        }
      }
      this._captNDst = nDst; this._captNActPg = nActPg;
      cTk = sized(this, 'cTkAll', Int32Array, nm * KD);
      cTw = sized(this, 'cTwAll', Float64Array, nm * KD);
      cTp = sized(this, 'cTpAll', Float64Array, nm * KD);
      cNk = sized(this, 'cNkAll', Int32Array, nm);
      cSw = sized(this, 'cSwAll', Float64Array, nm);
      cStamp = sized(this, 'cStamp', Int32Array, nm);
      this._captVer = (this._captVer || 0) + 1;
      if (this._captVer > 1e9) { cStamp.fill(0); this._captVer = 1; }
      this._captRtT = canCache ? rt.tTrade : null;
      this._captNm = nm; this._captK = KD;
    } else {
      best = this.cBest; cTk = this.cTkAll; cTw = this.cTwAll; cTp = this.cTpAll; cNk = this.cNkAll; cSw = this.cSwAll; cStamp = this.cStamp;
    }
    const ver = this._captVer, dm = this.cDm, dst = this._captDst, nDst = this._captNDst, nActPg = this._captNActPg;
    const mReach = this.cReach, actPgSlot = this.cPgS, dstH = this.cDstH;
    // Each source market's captives and its most captive place (whose people's survival stands for theirs).
    const src = new Map();
    for (const [c, n] of Q) { const m = mo[c]; let e = src.get(m); if (!e) src.set(m, e = { n: 0, rep: c, rn: 0, cells: [] }); e.n += n; e.cells.push(c); if (n > e.rn) { e.rn = n; e.rep = c; } }
    const nu = rt.mNu, mS = rt.mS, pg = this.pathogens;
    const RS = rt.R ? rt.R.S : null, nuMin = rt.C ? rt.C.NU_MIN : 1e-4;
    const RO = rt.oc ? rt.oc.R : null, RI = rt.st ? rt.st.R : null;
    const uAct = this.cUAct || (this.cUAct = new Float64Array(Math.max(nActPg, 64)));
    const kAd1 = 1 + P.K_ADULT, kRe = P.K_RE, tTour = P.T_TOUR;
    const pgE = pg ? pg.e : null, pgS = pg ? pg.s : null;
    for (const [ms, e] of src) {
      const baseK = ms * KD;
      if (cStamp[ms] !== ver) {
        cStamp[ms] = ver;
        let nk = 0;
        for (let r = 0; r < KD; r++) { cTk[baseK + r] = -1; cTw[baseK + r] = 0; cTp[baseK + r] = 0; }
        if (nDst > 0) {
          const mf = this.mortF(e.rep), rMs = mReach[ms], vMs = nu ? nu[ms] : 0, sMs = mS ? mS[ms] : 0, rowMs = ms * nm;
          const doSeas = nActPg > 0 && mf > 0;
          if (doSeas) {
            const rep = e.rep;
            for (let pi = 0; pi < nActPg; pi++) {
              const oa = actPgSlot[pi] * nL + rep, n = 1 - pgE[oa], sn = pgS[oa] - n;
              uAct[pi] = n * kAd1 + (sn > 0 ? kRe * sn : 0);
            }
          }
          const mfTour = mf * tTour;
          for (let di = 0; di < nDst; di++) {
            const m = dst[di], dmm = dm[m], worst = cTw[baseK + KD - 1];
            if (!(dmm > worst)) break;
            const rM = mReach[m], L = rMs > rM ? rMs : rM;
            const vM = nu ? nu[m] : 0, v = vMs > vM ? vMs : vM;
            const sM = mS ? mS[m] : 0, sI = sMs > sM ? sMs : sM;
            let x = 0;
            if (m !== ms) {
              if (RS) {
                const idxM = rowMs + m;
                if (v <= nuMin && sI <= 1e-6) {
                  x = RS[idxM];
                } else {
                  let lb = RS[idxM];
                  if (v > nuMin && RO && RO[idxM] < lb) lb = RO[idxM];
                  if (sI > 1e-6 && RI && RI[idxM] < lb) lb = RI[idxM];
                  if (lb > 18 * L) continue;
                  if (worst > 0 && dmm * fastExpNeg(lb / L) <= worst) continue;
                  x = rt.between(ms, m, v, sI, L);
                }
              } else {
                x = rt.between(ms, m, v, sI, L);
              }
            }
            if (x > 18 * L) continue;
            let w = dmm * fastExpNeg(x / L);
            if (!(w > worst)) continue;   // (survival only lowers it)
            if (doSeas) {
              let hm = 0;
              for (let pi = 0; pi < nActPg; pi++) hm += uAct[pi] * dstH[pi * nDst + di];
              w /= 1 + hm * mfTour;
              if (!(w > worst)) continue;
            }
            let r = KD - 1;
            while (r > 0 && cTw[baseK + r - 1] < w) { cTw[baseK + r] = cTw[baseK + r - 1]; cTk[baseK + r] = cTk[baseK + r - 1]; cTp[baseK + r] = cTp[baseK + r - 1]; r--; }
            cTw[baseK + r] = w; cTk[baseK + r] = m; cTp[baseK + r] = Math.exp(-P.D_PASS * rt.years(ms, m, v, sI, L));
            if (nk < KD) nk++;
          }
        }
        let sw = 0;
        for (let r = 0; r < nk; r++) sw += cTw[baseK + r];
        cNk[ms] = nk; cSw[ms] = sw;
      }
      const nk = cNk[ms], sw = cSw[ms], eps = P.ID_EPS;
      for (const c of e.cells) {
        const n = Q.get(c);
        if (!(sw > 0)) { N[c] += n; continue; }
        for (let r = 0; r < nk; r++) {
          const d = best[cTk[baseK + r]], x = n * cTw[baseK + r] / sw;
          if (d === c) { N[c] += x; continue; }
          const y = x * cTp[baseK + r];
          cp.carried += x; cp.landed += y; cp.sea += x - y;
          if (rt.oceanic(ms, cTk[baseK + r])) { cp.over += x; cp.overLanded += y; }
          if (!(y > 0)) continue;
          const nd = N[d];
          Z[d] = (nd * Z[d] + y * Z[c]) / (nd + y); ZL[d] = (nd * ZL[d] + y * ZL[c]) / (nd + y);
          if (y > eps * nd || !(nd > 0)) { this.ids.carry(c, d, y); this.pathogens.mix(c, d, y, nd); }
          N[d] = nd + y;
        }
      }
    }
    Q.clear();
  }

  /**
   * Settlers (round 2; synthesis, the values speculation): free migrants carried by sail and steam across the
   * open ocean, where `diffuse`'s sea edges, one pair of coasts each, carry only a trickle. Between two markets
   * joined only across the open ocean (Routes.oceanic), people move down `diffuse`'s potential, crowding against
   * real income u = N/(K + goods), at R_SET × the ocean-going ship's or the steamer's share (ν or industry's,
   * at the more advanced end: coasting craft carry no people's move across an ocean) × e^{−x/L} (the passage's
   * cost against the trade's reach there: Routes.between, the ocean's legs by navigation, steam's by industry) × their survival among
   * the destination's pathogens they lack (`seasoning`) × (1 + K_CHAIN likeness)/(1 + K_CHAIN) (chains) × the
   * border's cut into a schooled place (B_MIG), D_PASS of them dying a year of the passage. Each pair relaxes
   * exactly toward equal crowding over the step, n*(1 − e^{−2 r dt}) with n* = Δu/(1/Y_i + 1/Y_j), and no market
   * sends or takes more than its largest pair's n* (so none overshoots its partners), every DT_SET years. They
   * leave their market's places by their people and land on the destination's KL_SET roomiest by their open room
   * (K + goods − N)⁺ (by capacity where none has room: the ports and the frontier; `diffuse` spreads them on), carrying their town's ways, the market's knowledge, its immunity and their state
   * (colonies of settlement). The pairs' rates are read again with each trade's kernel.
   */
  settlers(dtStep) {
    const rt = this.routes, P = this.P;
    if (!rt || !rt.oc || !rt.active || !(P.R_SET > 0) || !rt.mN || rt.mN.length !== rt.nm || !(dtStep > 0)) return;
    // Every DT_SET years at most, over the years owed (each pair's relaxation is exact over any span).
    this.setDt = (this.setDt || 0) + dtStep;
    if (this.setDt < P.DT_SET) return;
    const dt = this.setDt;
    this.setDt = 0;
    const nm = rt.nm, nL = this.nL, N = this.Ntot, K2 = this.K2, gd = this.goods, mo = rt.marketOf, lead = rt.mLead;
    if (this.setT !== rt.tTrade) {
      this.setT = rt.tTrade;
      const act = rt.active, na = act.length, mZ = rt.mZ, nu = rt.mNu, mS = rt.mS, pg = this.pathogens, ids = this.ids, pol = this.pol, nat = pol ? pol.nat : null, pr = [];
      const RS = rt.R ? rt.R.S : null, RO = rt.oc ? rt.oc.R : null, RI = rt.st ? rt.st.R : null;
      const mReach = new Float64Array(na), mMf = new Float64Array(na), mLeadC = new Int32Array(na);
      for (let x = 0; x < na; x++) {
        const i = act[x], a = lead[i];
        mLeadC[x] = a;
        mReach[x] = rt.reach(mZ[i]);
        mMf[x] = a >= 0 ? this.mortF(a) : 0;
      }
      // Precompute compact active-pathogen hazards & vulnerabilities for active market leads.
      const pgLive = pg && pg.live ? pg.live : [], nPg = pgLive.length;
      let nActPg = 0;
      const actH = nPg > 0 && na > 0 ? new Float64Array(nPg * na) : null;
      const actU = nPg > 0 && na > 0 ? new Float64Array(nPg * na) : null;
      const kAd1 = 1 + P.K_ADULT, kRe = P.K_RE, tTour = P.T_TOUR;
      if (nPg > 0 && na > 0) {
        const pgInf = pg.inf, pgS = pg.s, pgE = pg.e;
        for (let pi = 0; pi < nPg; pi++) {
          const q = pgLive[pi], o = q.slot * nL, qv = q.v, base = nActPg * na;
          let any = false;
          for (let x = 0; x < na; x++) {
            const c = mLeadC[x];
            if (c < 0) { actH[base + x] = 0; actU[base + x] = 0; continue; }
            const f = pgInf[o + c];
            if (f > 0) { const sc = pgS[o + c]; actH[base + x] = qv * f / (sc > 1e-3 ? sc : 1e-3); any = true; }
            else actH[base + x] = 0;
            const n = 1 - pgE[o + c], sn = pgS[o + c] - n;
            actU[base + x] = n * kAd1 + (sn > 0 ? kRe * sn : 0);
          }
          if (any) nActPg++;
        }
      }
      const rSet = P.R_SET, kCh = P.K_CHAIN, invKch = 1 / (1 + kCh), bMig1 = 1 - P.B_MIG, dPass = P.D_PASS;
      for (let x = 0; x < na; x++) {
        const i = act[x], a = mLeadC[x];
        if (a < 0) continue;
        const rXi = mReach[x], vXi = nu[i], sXi = mS[i], rowI = i * nm, mfA = mMf[x] * tTour;
        for (let y = x + 1; y < na; y++) {
          const j = act[y], b = mLeadC[y];
          if (b < 0 || !rt.oceanic(i, j)) continue;
          const L = rXi > mReach[y] ? rXi : mReach[y], v = vXi > nu[j] ? vXi : nu[j], sI = sXi > mS[j] ? sXi : mS[j], mxVS = v > sI ? v : sI;
          if (RS) {
            const idxM = rowI + j;
            let lb = RS[idxM];
            if (RO && RO[idxM] < lb) lb = RO[idxM];
            if (RI && sI > 1e-6 && RI[idxM] < lb) lb = RI[idxM];
            if (!(rSet * mxVS * fastExpNeg(lb / L) > 1e-7)) continue;
          }
          const k = mxVS * Math.exp(-rt.between(i, j, v, sI, L) / L);
          if (!(rSet * k > 1e-7)) continue;   // (relaxing over more than 10⁷ years: none cross)
          const ch = ids ? (1 + kCh * ids.sim(a, b)) * invKch : 1;
          const bij = nat && nat[b] > 0 ? pol.border(b, a, 1 - bMig1 * nat[b]) : 1, bji = nat && nat[a] > 0 ? pol.border(a, b, 1 - bMig1 * nat[a]) : 1;
          let sAB = 1, sBA = 1;
          if (nActPg > 0) {
            const mfB = mMf[y] * tTour;
            let hAB = 0, hBA = 0;
            for (let pi = 0; pi < nActPg; pi++) { const base = pi * na; hAB += actU[base + x] * actH[base + y]; hBA += actU[base + y] * actH[base + x]; }
            if (mfA > 0) sAB = 1 / (1 + hAB * mfA);
            if (mfB > 0) sBA = 1 / (1 + hBA * mfB);
          }
          const rij = rSet * k * ch * bij * sAB, rji = rSet * k * ch * bji * sBA;
          if (rij > 0 || rji > 0) pr.push(i, j, rij, rji, Math.exp(-dPass * rt.years(i, j, v, sI, L)));
        }
      }
      this.setPairs = Float64Array.from(pr);
    }
    const pr = this.setPairs, np = pr ? pr.length / 5 : 0;
    if (!np) return;
    // Each market's people, capacity and open room now.
    const mN = sized(this, 'setN', Float64Array, nm), mY = sized(this, 'setY', Float64Array, nm), mR = sized(this, 'setR', Float64Array, nm);
    mN.fill(0); mY.fill(0); mR.fill(0);
    for (let c = 0; c < nL; c++) { const m = mo[c], y = K2[c] + (gd ? Math.max(0, gd[c]) : 0); mN[m] += N[c]; mY[m] += y; mR[m] += Math.max(0, y - N[c]); }
    // Each pair's settlers over the step (> 0 from i to j), and each market's most against its largest pair's.
    const fl = sized(this, 'setF', Float64Array, np), out = sized(this, 'setO', Float64Array, nm), inn = sized(this, 'setIn', Float64Array, nm), mo1 = sized(this, 'setMo', Float64Array, nm), mi1 = sized(this, 'setMi', Float64Array, nm);
    out.fill(0); inn.fill(0); mo1.fill(0); mi1.fill(0);
    let any = false;
    for (let p = 0; p < np; p++) {
      const i = pr[5 * p], j = pr[5 * p + 1];
      fl[p] = 0;
      if (!(mY[i] > 0 && mY[j] > 0 && (mN[i] > 0 || mN[j] > 0))) continue;
      const du = mN[i] / mY[i] - mN[j] / mY[j], r = du > 0 ? pr[5 * p + 2] : pr[5 * p + 3];
      if (!(r > 0) || du === 0) continue;
      const ns = Math.abs(du) / (1 / mY[i] + 1 / mY[j]), n = ns * -Math.expm1(-2 * r * dt), s = du > 0 ? i : j, d = du > 0 ? j : i;
      if (!(n > 1)) continue;
      fl[p] = du > 0 ? n : -n; out[s] += n; inn[d] += n; any = true;
      if (ns > mo1[s]) mo1[s] = ns;
      if (ns > mi1[d]) mi1[d] = ns;
    }
    if (!any) return;
    // Each market's places (grouped by market), for the leaving and the landing.
    const st = sized(this, 'setSt', Int32Array, nm + 1), cl = sized(this, 'setCl', Int32Array, nL);
    st.fill(0);
    for (let c = 0; c < nL; c++) st[mo[c] + 1]++;
    for (let m = 0; m < nm; m++) st[m + 1] += st[m];
    { const at = sized(this, 'setAt', Int32Array, nm); at.set(st.subarray(0, nm)); for (let c = 0; c < nL; c++) cl[at[mo[c]]++] = c; }
    const Z = this.zc, ZL = this.zl, ids = this.ids, pg = this.pathogens, pol = this.pol, mZ = rt.mZ, mZL = rt.mZL, tot = this.setl || (this.setl = { sent: 0, landed: 0 });
    const leave = sized(this, 'setLv', Float64Array, nm);
    leave.fill(0);
    // Each destination's landing places: its KL_SET roomiest (by capacity where none has room), weighed by it.
    const KL = P.KL_SET, lc = sized(this, 'setLc', Int32Array, nm * KL), lw = sized(this, 'setLw', Float64Array, nm * KL), lk = sized(this, 'setLk', Uint8Array, nm);
    lk.fill(0);
    const landing = d => {
      if (lk[d]) return; lk[d] = 1;
      const o = d * KL, roomy = mR[d] > 0;
      lc.fill(-1, o, o + KL); lw.fill(0, o, o + KL);
      for (let q = st[d]; q < st[d + 1]; q++) {
        const c = cl[q], cap = K2[c] + (gd ? Math.max(0, gd[c]) : 0), v = roomy ? cap - N[c] : cap;
        if (!(v > lw[o + KL - 1])) continue;
        let r = KL - 1;
        while (r > 0 && lw[o + r - 1] < v) { lw[o + r] = lw[o + r - 1]; lc[o + r] = lc[o + r - 1]; r--; }
        lw[o + r] = v; lc[o + r] = c;
      }
    };
    for (let p = 0; p < np; p++) {
      if (fl[p] === 0) continue;
      const s = fl[p] > 0 ? pr[5 * p] : pr[5 * p + 1], d = fl[p] > 0 ? pr[5 * p + 1] : pr[5 * p], a = lead[s];
      const n = Math.abs(fl[p]) * Math.min(1, mo1[s] / out[s], mi1[d] / inn[d], 0.5 * mN[s] / out[s]), y = n * pr[5 * p + 4];
      if (!(n > 1) || a < 0 || !(N[a] > 0)) continue;
      leave[s] += n; tot.sent += n; tot.landed += y;
      if (!(y > 0)) continue;
      landing(d);
      const o = d * KL;
      let w = 0;
      for (let r = 0; r < KL; r++) w += lw[o + r];
      if (!(w > 0)) continue;
      const eps = P.ID_EPS;
      for (let r = 0; r < KL; r++) {
        const c = lc[o + r], x = y * lw[o + r] / w;
        if (c < 0 || !(x > 0)) continue;
        const nc = N[c];
        Z[c] = (nc * Z[c] + x * mZ[s]) / (nc + x); ZL[c] = (nc * ZL[c] + x * mZL[s]) / (nc + x);
        if (x > eps * nc || !(nc > 0)) {
          if (ids) ids.send(a, c, x);
          pg.mix(a, c, x, nc);
          if (pol) pol.carry(a, c, x);
        }
        N[c] = nc + x;
      }
    }
    // Those leaving, from each market's places by their people (as the market stood at the step's start).
    for (let m = 0; m < nm; m++) {
      if (!(leave[m] > 0) || !(mN[m] > 0)) continue;
      const k = 1 - leave[m] / mN[m];
      for (let q = st[m]; q < st[m + 1]; q++) { const c = cl[q]; if (N[c] > 0) N[c] *= k; }
    }
  }

  /**
   * The cells within `rings` land edges of where N > 0 (ascending), and the flat edges (F) with an
   * end within rings − 1 (ascending): what a spread of `rings` substeps can touch.
   */
  reach(N, rings) {
    const nL = this.nL, E = this.E, F = this.F;
    const ring = this.ringOf || (this.ringOf = new Int8Array(nL));
    const cells = this.actCells || (this.actCells = new Int32Array(nL)), edges = this.actEdges || (this.actEdges = new Int32Array(F.m));
    ring.fill(-1);
    let nc = 0;
    for (let c = 0; c < nL; c++) if (N[c] > 0) { ring[c] = 0; cells[nc++] = c; }
    for (let r = 1, from = 0; r <= rings; r++) {
      const to = nc;
      for (let q = from; q < to; q++) {
        const c = cells[q];
        for (let o = E.off[c]; o < E.off[c + 1]; o++) { const d = E.nb[o]; if (!E.hop[o] && ring[d] < 0) { ring[d] = r; cells[nc++] = d; } }
      }
      from = to;
    }
    cells.subarray(0, nc).sort();
    let ne = 0;
    const inner = rings - 1;
    for (let e = 0; e < F.m; e++) { const ra = ring[F.a[e]], rb = ring[F.b[e]]; if ((ra >= 0 && ra <= inner) || (rb >= 0 && rb <= inner)) edges[ne++] = e; }
    return { cells, nc, edges, ne };
  }

  // Voyages (synthesis): an empty shore across the sea is settled by a founding party, an event
  // whose rate a year is S_SEA × the departure's crowding × knowledge's pace (e^{z/Z_V}) × e^{−km/reach}
  // per crossing. Spread across the sea (`diffuse`) is a flux only between settled coasts, so the
  // distance counts: a continuous flux, however faint, seeded every shore at once as soon as boats
  // reached it at all, and the people grow from a millionth of a person.
  voyages(dt) {
    const P = this.P, F = this.F, N = this.Ntot, Z = this.zc, ZL = this.zl, K = this.K2, nmin = this.nmin, r = this.seaRng;
    if (!nmin) return;
    const hops = this.hopList || (this.hopList = Int32Array.from({ length: F.m }, (_, e) => e).filter(e => F.hop[e]));
    for (const e of hops) {
      const a = F.a[e], b = F.b[e], sa = N[a] >= nmin[a], sb = N[b] >= nmin[b];
      if (sa === sb) continue;
      const c = sa ? a : b, d = sa ? b : a;
      if (!(K[d] > P.FOUNDERS)) continue;
      const reach = this.seaReach(Z[c]);
      if (!(reach > 0)) continue;
      const h = P.S_SEA * this.speed(ZL[c]) / P.V0 * Math.min(1, N[c] / Math.max(K[c], 1e-9)) * Math.exp(-F.k[e] / reach);
      if (r.uniform() > 1 - Math.exp(-h * dt)) continue;
      const n = Math.min(P.FOUNDERS, 0.1 * N[c]);
      this.pathogens.mix(c, d, n, N[d]);
      Z[d] = (N[d] * Z[d] + n * Z[c]) / (N[d] + n); ZL[d] = (N[d] * ZL[d] + n * ZL[c]) / (N[d] + n); N[d] += n; N[c] -= n;
      this.ids.carry(c, d, n); this.pol.carry(c, d, n);
    }
  }

  /**
   * Each market's fuel and ore (batch 4.5): its fossil plants' yield on the cheapest fossil carbon the steam
   * layer brings (Weber's least-cost source, standard), φ = the most over markets s holding fossil carbon F_s
   * of F_s/(F_s + F_HALF) e^{−c/C} (c the steam's sea-km from s, none at home; C = C_FUEL e^{(z − Z_IND)/Z_FUEL}),
   * and the K_FUEL sources it draws on, weighted by that to the Q_FUEL; the ore its building gets alike, ψ,
   * from markets' ore O_s (their mean of the ore map) at O_s/(O_s + O_HALF); across a border × trade's cut
   * (`Polities.border`: B_TRADE of it across a border, so a rival's coal comes dear). Reread every DT_FUEL years and
   * when the steam's layer is solved again. Into this.fu = { nm, phi, src, srcW, Fm, psi, osrc, osrcW, Om }.
   */
  fuel(z) {
    const P = this.P, rt = this.routes, nL = this.nL, fos = this.fos, H = this.H;
    const st = rt.steam(), nm = rt.nm, mo = rt.marketOf, K = P.K_FUEL, D = st.D;
    let fu = this.fu;
    if (fu && fu.st === st && fu.nm === nm && this.t - fu.t < P.DT_FUEL) return fu;
    if (!fu || fu.nm !== nm) fu = this.fu = { nm, ...Object.fromEntries(['phi', 'Fm', 'psi', 'Om', 'Am'].map(k => [k, new Float64Array(nm)])), src: new Int32Array(nm * K), srcW: new Float64Array(nm * K), osrc: new Int32Array(nm * K), osrcW: new Float64Array(nm * K) };
    fu.st = st; fu.t = this.t;
    const { Fm, Om, Am } = fu, C = P.C_FUEL * Math.exp(Math.max(0, z - P.Z_IND) / P.Z_FUEL);
    Fm.fill(0); Om.fill(0); Am.fill(0);
    for (let c = 0; c < nL; c++) { const m = mo[c]; Fm[m] += fos[c]; Om[m] += this.ore[c] * H.area[c]; Am[m] += H.area[c]; }
    for (let m = 0; m < nm; m++) Om[m] = Am[m] > 0 ? Om[m] / Am[m] : 0;
    const top = new Float64Array(K), lead = rt.mLead && rt.mLead.length === nm ? rt.mLead : null, pol = this.pol, invC = 1 / C, cutD = 18 * C;
    const cut = (s, m) => (lead && lead[s] >= 0 && lead[m] >= 0 && pol ? pol.border(lead[s], lead[m]) : 1);   // a border's, as trade's (B_TRADE)
    const gsBuf = sized(this, 'fGs', Float64Array, nm);
    const access = (G, half, out, src, srcW) => {
      const S = [];
      for (let m = 0; m < nm; m++) if (G[m] > 0) { S.push(m); gsBuf[m] = G[m] / (G[m] + half); }
      const nS = S.length;
      for (let m = 0; m < nm; m++) {
        top.fill(0); src.fill(-1, m * K, (m + 1) * K);
        for (let si = 0; si < nS; si++) {
          const s = S[si], gs = gsBuf[s], worst = top[K - 1];
          if (!(gs > worst)) continue;
          let x;
          if (s === m) x = gs;
          else {
            const d = D[s * nm + m];
            if (d > cutD) continue;
            const base = gs * fastExpNeg(d * invC);
            if (!(base > worst)) continue;
            x = base * cut(s, m);
          }
          if (!(x > worst)) continue;
          let j = K - 1;
          while (j > 0 && top[j - 1] < x) { top[j] = top[j - 1]; src[m * K + j] = src[m * K + j - 1]; j--; }
          top[j] = x; src[m * K + j] = s;
        }
        out[m] = top[0];
        let w = 0;
        for (let j = 0; j < K; j++) w += top[j] ** P.Q_FUEL;
        for (let j = 0; j < K; j++) srcW[m * K + j] = w > 0 ? top[j] ** P.Q_FUEL / w : 0;
      }
    };
    access(Fm, P.F_HALF, fu.phi, fu.src, fu.srcW);
    access(Om, P.O_HALF, fu.psi, fu.osrc, fu.osrcW);
    return fu;
  }

  /**
   * The markets' shares for the world's step (batch 4.5, `industrialStep`'s M): each market's of the output's
   * bundle (`placeShares`' o), of the fossil plants, datacenters and robots (`wi`) and of Earth's food and
   * cooling power; its fuel's yield (`fuel`); the grid's reach of the pool (whole, until the grid is built
   * as works). Null without routes.
   */
  markets(z, wantC) {
    const rt = this.routes;
    if (!rt) return null;
    const P = this.P, nL = this.nL, nm = rt.nm, mo = rt.marketOf, wi = this.wi, o = this.rOut, fu = this.fuel(z);
    let M = this.mkt;
    if (!M || M.n !== nm || M.rt !== rt.mpos) {
      M = this.mkt = { n: nm, rt: rt.mpos, ...Object.fromEntries(['chi', 'pf', 'dc', 'rb', 'food', 'gam', 'oM', 'phi', 'gR', 'gB'].map(k => [k, new Float64Array(nm)])) };
      // Each market's neighbours within D_GRID km, and how far apart.
      const X = rt.mpos, nb = [], dk = [], off = new Int32Array(nm + 1), cmin = Math.cos(P.D_GRID / 6371);
      for (let m = 0; m < nm; m++) {
        for (let n = 0; n < nm; n++) { if (n === m) continue; const d = X[3 * m] * X[3 * n] + X[3 * m + 1] * X[3 * n + 1] + X[3 * m + 2] * X[3 * n + 2]; if (d > cmin) { nb.push(n); dk.push(6371 * Math.acos(Math.min(1, d))); } }
        off[m + 1] = nb.length;
      }
      M.nb = { off, idx: Int32Array.from(nb), km: Float64Array.from(dk) };
    }
    M.fu = fu; M.mo = mo;
    const { chi, pf, dc, rb, food, gam, oM, phi, gR, gB } = M;
    for (const a of [chi, pf, dc, rb, food, gR, gB]) a.fill(0);
    for (let c = 0; c < nL; c++) {
      const m = mo[c], r = this.gridRoom(c);
      chi[m] += o[c]; pf[m] += wi.P[c]; dc[m] += wi.D[c]; rb[m] += wi.B[c]; gR[m] += P.W_GRID * this.pNeed[c]; gB[m] += Math.min(wi.G[c], r);
      food[m] += P.W_FOOD * wantC[c] + P.W_COOL * this.Ntot[c] * this.cool[c] * this.cdd[c] / P.CDD_REF;
    }
    oM.set(chi);
    // The grid's built share by market (of all the power it draws: electrification's own share at most),
    // and its fuel's yield with its neighbours' mine-mouth power.
    for (let m = 0; m < nm; m++) gam[m] = gR[m] > 0 ? gB[m] / gR[m] : 0;
    const { off, idx, km } = M.nb;
    for (let m = 0; m < nm; m++) {
      let x = fu.phi[m];
      if (gam[m] > 0) for (let j = off[m]; j < off[m + 1]; j++) { const n = idx[j], F = fu.Fm[n]; if (F > 0 && gam[n] > 0) x = Math.max(x, gam[m] * gam[n] * F / (F + P.F_HALF) * Math.exp(-km[j] / P.L_GRID)); }
      phi[m] = x;
    }
    for (const a of [chi, pf, dc, rb, food]) { let t = 0; for (let m = 0; m < nm; m++) t += a[m]; if (t > 0) for (let m = 0; m < nm; m++) a[m] /= t; }
    return M;
  }

  /**
   * AI by polity (batch 4.5; K_AI, R_LEAK, CL_MAX, T_CL): the groups for the world's step (`labourG`), each
   * the compute, robots, research minds and models its polities hold (by their shares of each place; the
   * stateless one group), its AI knowledge ALG of its researchers' learning and the rest production's, above it
   * the lead its labs' own AI research has made (`dF`, `aiAfter`: recursive self-improvement, each group's), and the
   * models it holds moved toward the leader's by the leak, less the leader's closure. Writes this.race: the
   * leader (its largest polity), its margin in years (its frontier's lead over the next at the frontier's pace),
   * the groups within a year of it, the closure toward them (compute-weighted). Null before any compute.
   */
  aiGroups(E, z, dt) {
    const P = this.P, nL = this.nL, pol = this.pol, list = pol.list, KPL = KPOL, wi = this.wi, N = this.Ntot, zl = this.zl, sR = this.sR, id = pol.id, sh = pol.s;
    const L = list.length, xF = this.xF && this.xF.length === nL ? this.xF : (this.xF = new Float64Array(nL).fill(-Infinity));
    const aF = this.aF && this.aF.length === nL ? this.aF : (this.aF = new Float64Array(nL).fill(-Infinity));
    const dF = this.dF && this.dF.length === nL ? this.dF : (this.dF = new Float64Array(nL));
    const pk = this.aiPk && this.aiPk.D.length >= L + 1 ? this.aiPk : (this.aiPk = Object.fromEntries(['D', 'B', 'm', 'mz', 'xh', 'ah', 'dh'].map(k => [k, new Float64Array(2 * L + 64)])));
    const { D, B, m, mz, xh, ah, dh } = pk;
    D.fill(0); B.fill(0); m.fill(0); mz.fill(0); xh.fill(-Infinity); ah.fill(-Infinity); dh.fill(0);
    let Dt = 0;
    // A lab's models (xF), algorithms (aF) and its own research's lead (dF) are its holders' by their shares (a share w
    // of its compute is log₁₀ w of a model's and ln w/θ_AI of the algorithms' efficiency).
    const acc = (k, w, d, b, mm, c, lab) => { D[k] += w * d; B[k] += w * b; m[k] += w * mm; mz[k] += w * mm * zl[c]; if (lab && w > 0) { const lw = Math.log(w) / P.THETA_AI; xh[k] = Math.max(xh[k], xF[c] + Math.log10(w)); ah[k] = Math.max(ah[k], aF[c] + lw); dh[k] = Math.max(dh[k], dF[c] + lw); } };
    for (let c = 0; c < nL; c++) {
      const d = wi.D[c], b = wi.B[c], mm = (sR ? sR[c] : 1) * N[c], lab = d > 0 || xF[c] > -Infinity;
      if (!(d > 0 || b > 0 || mm > 0)) continue;
      Dt += d;
      let held = 0;
      for (let j = 0; j < KPL; j++) { const k = id[KPL * c + j]; if (k < 0) break; held += sh[KPL * c + j]; acc(k, sh[KPL * c + j], d, b, mm, c, lab); }
      acc(L, Math.max(0, 1 - held), d, b, mm, c, lab);
    }
    if (!(Dt > 0)) { this.aiG = null; return null; }
    // The groups: the K_AI polities with the most compute, the rest, the stateless.
    const order = [];
    for (let k = 0; k < L; k++) if (D[k] > 0 || xh[k] > -Infinity) order.push(k);
    order.sort((a, b) => D[b] - D[a]);
    const K = Math.min(P.K_AI, order.length), n = K + 2;
    let G = this.aiG;
    if (!G || G.n !== n) G = this.aiG = { n, ...Object.fromEntries(['dc', 'rb', 'za', 'base', 'dl', 'xH', 'aH', 'Dg', 'Bg', 'own', 'cl', 'like'].map(k => [k, new Float64Array(n)])), top: new Int32Array(n), out: Object.fromEntries(['Ac', 'Ap', 'Ar', 'x', 'bc'].map(k => [k, new Float64Array(n)])) };
    const gOf = this.aiGof && this.aiGof.length >= L + 1 ? this.aiGof : (this.aiGof = new Int32Array(2 * L + 64));
    gOf.fill(K, 0, L); gOf[L] = K + 1;
    order.forEach((k, i) => { if (i < K) gOf[k] = i; });
    const mg = new Float64Array(n), mzg = new Float64Array(n);
    G.Dg.fill(0); G.Bg.fill(0); G.xH.fill(-Infinity); G.aH.fill(-Infinity); G.dl.fill(0); G.top.fill(-1);
    let Bt = 0;
    for (let k = 0; k <= L; k++) {
      const g = gOf[k];
      G.Dg[g] += D[k]; G.Bg[g] += B[k]; mg[g] += m[k]; mzg[g] += mz[k]; Bt += B[k];
      if (xh[k] > G.xH[g]) G.xH[g] = xh[k];
      if (ah[k] > G.aH[g]) G.aH[g] = ah[k];
      if (dh[k] > G.dl[g]) G.dl[g] = dh[k];
      if (k < L && (G.top[g] < 0 || D[k] > D[G.top[g]])) G.top[g] = k;
    }
    const Kt = E.Kc + E.Kq, zA = E.za || z;
    for (let g = 0; g < n; g++) {
      G.dc[g] = G.Dg[g] / Dt; G.rb[g] = Bt > 0 ? G.Bg[g] / Bt : G.dc[g];   // the first robots go where the compute is
      G.base[g] = P.ALG * (mg[g] > 0 ? mzg[g] / mg[g] : zA) + (1 - P.ALG) * z;   // its researchers' algorithms
      G.za[g] = Math.max(G.base[g] + G.dl[g], G.aH[g]);   // above them its labs' own research's lead, or the better its labs hold
      G.own[g] = Math.max(capability(Kt * G.dc[g], G.za[g], P).x, G.xH[g]);   // the best it has: its own run, its models
    }
    // The leader, its margin in years (at the frontier's pace), and each group's models moved toward its by the leak.
    let lead = 0;
    for (let g = 1; g < n; g++) if (G.own[g] > G.own[lead]) lead = g;
    let second = -Infinity;
    for (let g = 0; g < n; g++) if (g !== lead && G.dc[g] > 0 && G.own[g] > second) second = G.own[g];
    // The frontier's pace (orders of capability a year), averaged over T_PACE: read a step at a time, a step whose
    // leader ran on a model it held (its own run not yet past it) read none, and its margin the cap.
    const R = this.race || (this.race = {}), F = G.own[lead];
    if (R.F != null && this.t > R.t) { const r = (F - R.F) / (this.t - R.t); R.pace = R.pace == null ? r : R.pace + (r - R.pace) * (1 - Math.exp(-(this.t - R.t) / P.T_PACE)); }
    const pace = Math.max(1e-3, R.pace ?? 1), zaL = G.za[lead];
    R.F = F; R.t = this.t;
    const margin = Number.isFinite(second) ? Math.min(100, (F - second) / pace) : 100, kl = G.top[lead], ql = kl >= 0 ? list[kl] : null;
    const S = P.TOR, Dsim = P.D_SIM, like = (a, b) => { if (!a || !b || !a.X || !b.X) return 0.5; const dx = wrap(a.X[0] - b.X[0], S), dy = wrap(a.X[1] - b.X[1], S); return 1 / (1 + (dx * dx + dy * dy) / (Dsim * Dsim)); };
    let near = 0, clw = 0, cls = 0;
    for (let g = 0; g < n; g++) {
      G.xH[g] = G.own[g];
      if (g === lead) { G.cl[g] = 0; G.like[g] = 1; continue; }
      const q = G.top[g] >= 0 ? list[G.top[g]] : null, lk = like(q, ql), x = q && ql && ql.G > 0 ? (q.G || 0) / ql.G : 0, thr = x * x / (1 + x * x);
      const cl = P.CL_MAX * thr * (1 - lk) * (1 - Math.exp(-margin / P.T_CL));
      G.cl[g] = cl; G.like[g] = lk;
      const lf = 1 - Math.exp(-P.R_LEAK * lk * (1 - cl) * (1 - (this.sAI || 0)) * dt);   // models and algorithms leak alike, by people (papers, staff): as AI does the research, its secrets stay in the datacenters
      G.xH[g] = G.own[g] + lf * Math.max(0, F - G.own[g]);
      G.za[g] += lf * Math.max(0, zaL - G.za[g]);
      if (G.dc[g] > 0 && (F - G.xH[g]) / pace < 1) near++;
      clw += G.dc[g] * cl; cls += G.dc[g];
    }
    Object.assign(R, { lead: kl, margin, near, closure: cls > 0 ? clw / cls : 0, frontier: F });
    G.gOf = gOf; G.L = L;
    return G;
  }

  /**
   * After the world's step (batch 4.5): each lab's models are its holders' (the share-weighted frontier of the
   * groups holding it, kept: a lab doesn't forget), and where the machines' work stands for the next step's
   * places (`aiW`: each group's cognitive work where its datacenters are, its physical where its robots are;
   * `aiM` the same in workers' worth, the polities' arms).
   * Recursive self-improvement, each group's (speculation): its AI's research, a share sAI × Ar_g/ΣAr of the world's
   * (sAI AI's share of research's output, by the tasks it can do), makes that share of the step's advance in the
   * world's algorithms (`dz`) again, kept in its labs above its researchers' (`dF`: its own research's lead alone),
   * so its AI's labour a chip and its capability pull ahead as its research grows with them, and leak out to the
   * others as models do.
   */
  aiAfter(G, dz = 0, sAI = 0) {
    const nL = this.nL, pol = this.pol, KPL = KPOL, wi = this.wi, id = pol.id, sh = pol.s, xF = this.xF, gOf = G.gOf, L = G.L, o = G.out;
    const w = this.aiW && this.aiW.length === nL ? this.aiW : (this.aiW = new Float64Array(nL));
    const am = this.aiM && this.aiM.length === nL ? this.aiM : (this.aiM = new Float64Array(nL));
    let tot = 0, ar = 0;
    for (let g = 0; g < G.n; g++) { tot += o.Ac[g] + o.Ap[g]; ar += o.Ar[g] || 0; }
    const dF = this.dF, up = dz > 0 && sAI > 0 && ar > 0 ? this.P.K_RSI * dz * sAI / ar : 0;
    for (let c = 0; c < nL; c++) {
      w[c] = 0; am[c] = 0;
      const d = wi.D[c], b = wi.B[c];
      if (!(d > 0 || b > 0)) continue;
      let held = 0, xs = 0, as = 0, ls = 0;
      const one = (g, s1) => {
        xs += s1 * G.xH[g]; as += s1 * G.za[g]; ls += s1 * (G.dl[g] + up * (o.Ar[g] || 0));   // its own research's lead alone (what leaked in is aF's)
        const m = (G.Dg[g] > 0 ? o.Ac[g] * d / G.Dg[g] : 0) + (G.Bg[g] > 0 ? o.Ap[g] * b / G.Bg[g] : 0);
        am[c] += s1 * m; if (tot > 0) w[c] += s1 * m / tot;
      };
      for (let j = 0; j < KPL; j++) { const k = id[KPL * c + j]; if (k < 0) break; held += sh[KPL * c + j]; one(gOf[k], sh[KPL * c + j]); }
      one(gOf[L], Math.max(0, 1 - held));
      if (d > 0 && Number.isFinite(xs)) xF[c] = Math.max(xF[c], xs);
      if (d > 0 && Number.isFinite(as)) this.aF[c] = Math.max(this.aF[c], as);
      if (d > 0 && dF && Number.isFinite(ls)) dF[c] = Math.max(dF[c], ls);
    }
  }

  /**
   * Each place's part of the world's output (batch 4.5): its productivity fc A(z) (its cities' elite
   * organizing it, `Classes.fC`; its knowledge, against the best place's) on its shares of the world's
   * fixed capital k (its factories and railways) and of the work l: (1 − sA) its workers' and sA its
   * machines', AI's cognitive work where the datacenters stand and the robots' where they do (the last
   * step's split). Into `rOut` (o: fc A k^α l^{1−α}), `rW` (where capital would earn, (fc A)^{1/(1−α)} l)
   * and `kCap` (capital's share of its income); returns { so: Σ o, zmax }. Each place makes
   * fc A(z) K^α L^{1−α} of its own bundle, so the world's TFP is A(zmax) Σ o: where capital and labour
   * stand apart (Hölder's Σ k^α l^{1−α} ≤ 1) or are badly organized, output is lost.
   */
  placeShares(E, Lh) {
    const P = this.P, nL = this.nL, N = this.Ntot, ind = this.ind, zc = this.zc, lfp = this.lfp, wi = this.wi, a = P.ALPHA, sA = E.sA || 0;
    const o = this.rOut && this.rOut.length === nL ? this.rOut : (this.rOut = new Float64Array(nL)), gw = this.rW && this.rW.length === nL ? this.rW : (this.rW = new Float64Array(nL));
    const kc = this.kCap && this.kCap.length === nL ? this.kCap : (this.kCap = new Float64Array(nL));
    const cog = Math.max(0, (E.AAI || 0) - (E.AIr || 0) - (E.Ap || 0)), phys = E.Ap || 0, wA = cog + phys > 0 ? cog / (cog + phys) : 0.5;
    let zmax = -Infinity, so = 0, sg = 0, sF = 0, sD = 0, sB = 0, sw = 0;
    const aw0 = this.aiW && this.aiW.length === nL ? this.aiW : null;
    for (let c = 0; c < nL; c++) { sF += wi.F[c] + wi.L[c] + (wi.G ? wi.G[c] : 0); sD += wi.D[c]; sB += wi.B[c]; if (aw0) sw += aw0[c]; if (ind[c] > 0 && N[c] > 0 && zc[c] > zmax) zmax = zc[c]; }
    const aw = sw > 0.5 ? aw0 : null;   // AI's work by polity where its machines stand (`aiAfter`), else the world's split
    for (let c = 0; c < nL; c++) {
      const lw = (1 - sA) * lfp[c] * N[c] * ind[c] * (this.labH ? this.workH(c) : 1) / Lh;
      const lm = aw ? sA * aw[c] : sA * ((sD > 0 ? wA * wi.D[c] / sD : 0) + (sB > 0 ? (1 - wA) * wi.B[c] / sB : 0)) / ((sD > 0 ? wA : 0) + (sB > 0 ? 1 - wA : 0) || 1), l = lw + lm;
      kc[c] = l > 0 ? a + (1 - a) * lm / l : a;
      if (!(l > 0)) { o[c] = 0; gw[c] = 0; continue; }
      const A = Math.exp(P.THETA_I * (zc[c] - zmax)), k = sF > 0 ? (wi.F[c] + wi.L[c] + (wi.G ? wi.G[c] : 0)) / sF : 0;   // against the best's
      const fc = this.classes ? this.classes.fC[5 * c + 4] : 1;
      o[c] = k > 0 ? fc * A * Math.pow(k, a) * Math.pow(l, 1 - a) : 0;
      gw[c] = Math.pow(fc * A, 1 / (1 - a)) * l;
      so += o[c]; sg += gw[c];
    }
    return { so, soE: Math.pow(sg, 1 - a), zmax };   // soE: the sum were the capital at its efficient shares gw/Σgw (≥ so)
  }

  /**
   * The regional economies (batch 2b, landing 2; synthesis). The world's output is the sum of its places'
   * (batch 4.5, `placeShares`), each making fc A(z) K^α L^{1−α} of its own capital and work at the energy its
   * market gets (`industrialStep`'s M), so each takes its own o = fc A(z) φ^α ℓ^{1−α} of its market's output
   * (a9), φ its share of the world's fixed capital (its factories, railways and grid) and ℓ its share of
   * the work, (1 − sA) its workers' and sA its machines' (AI's cognitive work where the datacenters stand,
   * the robots' where they do). Each market pays its fuel's rent, R_FOS of the fuel's worth there (the power
   * it gives × energy's worth at the margin), to the sources it draws on (`fuel`), whose fossil carbon its
   * burning draws down; its building pays its ore's freight (lost on the way) and R_ORE of the ore's worth to
   * its mines; each source's rent goes to its places by their fossil carbon or ore, and so to their states'
   * capitals by the share each holds (concessions; the stateless share's to the place). Of each place's
   * output N_TAX goes to its states' capitals by their shares: a colony's goods drained as its grain is.
   *
   * Saving by class (batch 3f; classical, after Kaldor, from memory): each place saves S_CAP of capital's
   * income and S_WAGE of the rest, capital's the share all but labour's, (1 − α)(1 − its machines' share of
   * its work) × its market's bundle's share (AI's work earns its owners: compute and robots are capital; the
   * factory's claim, batch 4.5: energy's share is the plants' owners', so capital's share falls where energy
   * is plentiful). A place's saving is its people's states' (the stateless one pool), and what the world
   * built is shared among the states by their saving.
   *
   * Works as capital (batch 3f; a9): industry's works are each place's own stocks (`wi`: factories F,
   * railways L and the grid G at DELTA_F, power plants (fossil P, fusion U) at DELTA_E, datacenters D at
   * DELTA_C, robots B at DELTA_R), each worn where it stands and built where it's invested, so war breaks
   * them where it's fought. Of a state's part of the fixed capital built, the land's works first where it
   * has industry (each kind's room unfilled, over T_BUILD: industry's dams and roads), then railways (as far
   * as their room is unfilled, over T_RAIL, at most F_RAIL of it, to its places by their gap and the freight
   * they'd carry), then the grid (alike, T_GRID and F_GRID), the rest factories where capital would earn most,
   * φ ∝ (A v)^{1/(1−α)} ℓ, v the bundle's earnings a unit at its market's energy over its building's cost
   * with the ore's freight (Weber's location, standard): capital mobile within a state and at home across
   * them (Feldstein and Horioka's saving–investment correlation, from memory). Robots and fusion's plants
   * go where capital does, datacenters the more where power is cheap, fossil plants by market where their
   * power pays (its worth there on the fuel they get) for the wear of those there and the shortfall closed
   * over T_BUILD. Writes each place's income (`goods`).
   *
   * The drain (batch 4b; 3a's open question): the investment a place takes past its own saving keeps its
   * owners, the share `fo` of its factories, railways and grid built so (stepped with them, worn alike), and
   * that share of capital's income there goes to its states' capitals by their shares, home rather than to
   * the place's own capital class (the drain of wealth, Naoroji's, and food's ghost acres already in
   * People.feed: Pomeranz; both from memory). Where a place saves what it builds, its own; the stateless keep theirs.
   */
  regional(E, Lh, hs, K0, dt, sh = People.prototype.placeShares.call(this, E, Lh), M = null) {
    const P = this.P, nL = this.nL, N = this.Ntot, ind = this.ind, pol = this.pol, a = P.ALPHA;
    const wi = this.wi, goods = this.goods, Out = this.Out, fos = this.fos, Y = hs * E.Y;
    const o = this.rOut, gw = this.rW, kc = this.kCap, so = sh.so, inv = this.rInv && this.rInv.length === nL ? this.rInv : (this.rInv = new Float64Array(nL));
    const fo = this.fo && this.fo.length === nL ? this.fo : (this.fo = new Float64Array(nL));
    // By market (batch 4.5; one market without M): its output, its places' o, the fuel it burned and its worth
    // there, the fossil carbon each holds and the sources each draws on (`fuel`).
    const nm = M ? M.n : 1, mOf = M ? M.mo : (this.mo0 && this.mo0.length === nL ? this.mo0 : (this.mo0 = new Int32Array(nL))), K = M ? P.K_FUEL : 1;
    const R = this.rMk && this.rMk.Fs.length === nm ? this.rMk : (this.rMk = Object.fromEntries(['Fs', 'rp', 'rs', 'dS', 'vf', 'wP', 'ro', 'Os'].map(k => [k, new Float64Array(nm)])));
    const { Fs, rp, rs, dS, vf, wP, ro, Os } = R, src = M ? M.fu.src : Int32Array.of(0), srcW = M ? M.fu.srcW : Float64Array.of(1);
    const Ym = M ? M.out.Y : Float64Array.of(E.Y), Efm = M ? M.out.Ef : Float64Array.of(E.Ef || 0), lam = M ? M.out.lam : Float64Array.of(E.lamE || 0), om = M ? M.oM : Float64Array.of(so);
    const ore = this.ore, area = this.H ? this.H.area : null;
    Fs.fill(0); rs.fill(0); dS.fill(0); ro.fill(0); Os.fill(0);
    for (let c = 0; c < nL; c++) { Fs[mOf[c]] += fos[c]; if (M) Os[mOf[c]] += ore[c] * area[c]; }
    let fs = 0, Eft = 0, vb = 0, vw = 0;
    for (let m = 0; m < nm; m++) { fs += Fs[m]; Eft += Efm[m]; }
    // Each market pays its fuel's rent, R_FOS of its worth there, to the sources it draws on, and its fuel
    // burned is drawn from them; its building (the world's, by its output) pays its ore's freight, lost on the
    // way, and R_ORE of the ore's worth to its mines; all at most half its output.
    for (let m = 0; m < nm; m++) {
      const Im = M ? (E.I || 0) * om[m] / so : 0, psi = M ? M.fu.psi[m] : 1, oR = P.R_ORE * P.S_ORE * Im, oF = psi > 0 ? P.S_ORE * Im * (1 / psi - 1) : 0;
      const fR = fs > 0 ? P.R_FOS * Efm[m] * lam[m] : 0, cap = 0.5 * hs * Ym[m], tot = fR + oR + oF, k = tot > cap ? cap / tot : 1;
      rp[m] = (fR + oR + oF) * k;
      const b = Eft > 0 ? (E.burned || 0) * Efm[m] / Eft : 0;
      for (let j = 0; j < K; j++) { const x = src[m * K + j]; if (x < 0) break; rs[x] += fR * k * srcW[m * K + j]; dS[x] += b * srcW[m * K + j]; }
      if (M && oR > 0) for (let j = 0; j < K; j++) { const x = M.fu.osrc[m * K + j]; if (x < 0) break; ro[x] += oR * k * M.fu.osrcW[m * K + j]; }
      // The bundle's earnings a unit there (its share of what it makes at the energy it gets) over what building
      // there costs with its ore's freight, against the world's: where factories go.
      if (M && om[m] > 0) { const q = M.out.q[m]; vf[m] = M.out.sKL[m] * energyCES(q, P.SIGMA_E, E.wE ?? P.W_E) / (1 + P.S_ORE * (1 / psi - 1)); vb += vf[m] * om[m]; vw += om[m]; } else vf[m] = -1;
    }
    for (let m = 0; m < nm; m++) vf[m] = vf[m] < 0 || !(vb > 0) ? 1 : Math.pow(Math.max(1e-6, vf[m] * vw / vb), 1 / (1 - a));   // (at least a millionth of the mean's: a market with next to no energy had its weight underflow, and ∞ × 0)
    // The factory's claim: capital's share of a place's income is all but labour's, (1 − α)(1 − its machines'
    // share of the work) of the bundle's share, so it falls where energy is plentiful and rises where it's
    // dear (capital and energy complements, σ_E < 1; the power plants' owners capital too).
    for (let c = 0; c < nL; c++) { const m = mOf[c]; kc[c] = 1 - (1 - kc[c]) * (M ? M.out.sKL[m] : E.sKL ?? 1); if (M) gw[c] *= vf[m]; }
    // What was built over the step, by kind (worn as it was built).
    const eF = Math.exp(-P.DELTA_F * dt), eC = Math.exp(-P.DELTA_C * dt), eR = Math.exp(-P.DELTA_R * dt), eE = Math.exp(-P.DELTA_E * dt);
    const bF = Math.max(0, E.Kf - K0.F * eF), bD = Math.max(0, E.Kc + E.Kq - K0.D * eC), bB = Math.max(0, E.Kr - K0.B * eR), bP = Math.max(0, E.Ke[0] - K0.P * eE), bU = Math.max(0, E.Ke[2] - (K0.U || 0) * eE);
    // Nowhere earning (no output): each stock worn, and what was built where the stocks stand.
    const still = () => {
      const g = (e, b, t) => (t > 0 ? e + b / t : e), gF = g(eF, bF, K0.F), gD = g(eC, bD, K0.D), gB = g(eR, bB, K0.B), gP = g(eE, bP, K0.P), gU = g(eE, bU, K0.U || 0);
      for (let c = 0; c < nL; c++) { wi.F[c] *= gF; wi.L[c] *= gF; if (wi.G) wi.G[c] *= gF; wi.D[c] *= gD; wi.B[c] *= gB; wi.P[c] *= gP; wi.U[c] *= gU; }
      this.syncCapital(E);
    };
    if (!(so > 0)) return still();
    const id = pol.id, s = pol.s, list = pol.list, KPL = KPOL;
    this.drainY = 0; this.capY = 0;   // the drain and capital's income kept, a year (the states survey)
    for (let c = 0; c < nL; c++) {
      const m = mOf[c], f0 = Fs[m] > 0 ? fos[c] / Fs[m] : 0, y = om[m] > 0 ? (hs * Ym[m] - rp[m]) * o[c] / om[m] : 0, rc = rs[m] * f0 + (M && Os[m] > 0 ? ro[m] * ore[c] * area[c] / Os[m] : 0);
      fos[c] = Math.max(0, fos[c] - dS[m] * f0);
      if (!(y > 0) && !(rc > 0)) continue;
      let held = 0, taxed = 0;
      for (let j = 0; j < KPL; j++) {
        const k = id[KPL * c + j];
        if (k < 0) break;
        const sh = s[KPL * c + j], cap = list[k].cap, tk = pol.take ? pol.take(k) : 1;
        held += sh; taxed += sh * tk; goods[cap] += sh * (P.N_TAX * tk * y + rc);
      }
      held = Math.min(1, held); taxed = Math.min(1, taxed);
      // The drain: of what it keeps, capital's share × the share its holders' saving built goes to their capitals.
      const keep = y * (1 - P.N_TAX * taxed), dr = held > 0 ? keep * kc[c] * fo[c] * held : 0;
      goods[c] += keep - dr + (1 - held) * rc;
      this.drainY += dr; this.capY += keep * kc[c];
      if (dr > 0) for (let j = 0; j < KPL; j++) { const k = id[KPL * c + j]; if (k < 0) break; goods[list[k].cap] += dr * s[KPL * c + j] / held; }
    }
    for (let c = 0; c < nL; c++) Out[c] += goods[c];
    // The power each place drew at full running (its market's, by its output's share): the grid's room.
    const pN = this.pNeed && this.pNeed.length === nL ? this.pNeed : (this.pNeed = new Float64Array(nL)), G = wi.G || (wi.G = new Float64Array(nL));
    for (let c = 0; c < nL; c++) { const m = mOf[c]; pN[c] = M && om[m] > 0 ? M.out.need[m] * o[c] / om[m] : 0; }
    // Each place's gaps (sy): the land's works where it has industry (a person-year a sy), railways' and the grid's where people live.
    const gW = this.rGW && this.rGW.length === nL ? this.rGW : (this.rGW = new Float64Array(nL)), gL = this.rGL && this.rGL.length === nL ? this.rGL : (this.rGL = new Float64Array(nL)), gG = this.rGG && this.rGG.length === nL ? this.rGG : (this.rGG = new Float64Array(nL));
    for (let c = 0; c < nL; c++) {
      gW[c] = 0; gL[c] = 0; gG[c] = 0;
      if (!(N[c] > 0)) continue;
      gL[c] = Math.max(0, this.railRoom(c) - wi.L[c]);
      gG[c] = this.gridRoom ? Math.max(0, this.gridRoom(c) - G[c]) : 0;
      if (!(ind[c] > 0)) continue;
      for (const k of KINDS) gW[c] += Math.max(0, this.workRoom(c, k) - this.wk[k][c]);
      gW[c] *= ind[c];
    }
    // Saving by state, invested where it earns within the state (index L: the stateless, one pool).
    const L = list.length, need = L + 1;
    if (!this.rS || this.rS.length < need || !this.rGGk) for (const k of ['rS', 'rWk', 'rGWk', 'rGLk', 'rGGk', 'rFW', 'rFL', 'rFG', 'rFF']) this[k] = new Float64Array(2 * need + 64);
    const Sk = this.rS, Wk = this.rWk, GWk = this.rGWk, GLk = this.rGLk, GGk = this.rGGk, fW = this.rFW, fL = this.rFL, fG = this.rFG, fF = this.rFF;
    Sk.fill(0); Wk.fill(0); GWk.fill(0); GLk.fill(0); GGk.fill(0);
    for (let c = 0; c < nL; c++) {
      let held = 0;
      const S1 = (P.S_CAP * kc[c] + P.S_WAGE * (1 - kc[c])) * goods[c];
      for (let j = 0; j < KPL; j++) {
        const k = id[KPL * c + j];
        if (k < 0) break;
        const sh = s[KPL * c + j];
        held += sh; Sk[k] += sh * S1; Wk[k] += sh * gw[c]; GWk[k] += sh * gW[c]; GLk[k] += sh * gL[c]; GGk[k] += sh * gG[c];
      }
      const fr = Math.max(0, 1 - held);
      Sk[L] += fr * S1; Wk[L] += fr * gw[c]; GWk[L] += fr * gW[c]; GLk[L] += fr * gL[c]; GGk[L] += fr * gG[c];
    }
    let St = 0;
    for (let k = 0; k <= L; k++) if (Wk[k] > 0) St += Sk[k];
    if (!(St > 0)) return still();
    // Each state's part of the fixed capital built, by its saving: the land's works' gaps (over T_BUILD),
    // railways' (over T_RAIL, at most F_RAIL of the rest), the grid's (over T_GRID, at most F_GRID of what's
    // left), then its factories. Per unit of each weight.
    const xW = 1 - Math.exp(-dt / P.T_BUILD), xL = 1 - Math.exp(-dt / P.T_RAIL), xG = 1 - Math.exp(-dt / P.T_GRID);
    for (let k = 0; k <= L; k++) {
      fW[k] = fL[k] = fG[k] = fF[k] = 0;
      if (!(Wk[k] > 0)) continue;
      const b = bF * Sk[k] / St, w = Math.min(b, xW * GWk[k]), r = Math.min(P.F_RAIL * (b - w), xL * GLk[k]), g = Math.min(P.F_GRID * (b - w - r), xG * GGk[k]);
      fW[k] = GWk[k] > 0 ? w / GWk[k] : 0; fL[k] = GLk[k] > 0 ? r / GLk[k] : 0; fG[k] = GGk[k] > 0 ? g / GGk[k] : 0; fF[k] = (b - w - r - g) / Wk[k];
    }
    const lc = this.landCap || (this.landCap = new Float64Array(nL));
    let si = 0;
    for (let c = 0; c < nL; c++) {
      let held = 0, v = 0, bw = 0, bl = 0, bg = 0, bf = 0;
      for (let j = 0; j < KPL; j++) {
        const k = id[KPL * c + j];
        if (k < 0) break;
        const sh = s[KPL * c + j];
        held += sh; if (Wk[k] > 0) { v += Sk[k] * sh / Wk[k]; bw += sh * fW[k]; bl += sh * fL[k]; bg += sh * fG[k]; bf += sh * fF[k]; }
      }
      const fr = Math.max(0, 1 - held);
      if (Wk[L] > 0) { v += Sk[L] * fr / Wk[L]; bw += fr * fW[L]; bl += fr * fL[L]; bg += fr * fG[L]; bf += fr * fF[L]; }
      inv[c] = gw[c] > 1e-280 ? v * gw[c] / St : 0; si += inv[c];
      // The land's works built here (`stocks` takes them as labour, sy a year), its railways, and its factories by where capital earns.
      lc[c] = dt > 0 ? bw * gW[c] / dt : 0;
      const bfw = gw[c] > 1e-280 ? bf * gw[c] : 0, K1 = (wi.L[c] + wi.F[c] + G[c]) * eF, I = bl * gL[c] + bg * gG[c] + bfw;
      wi.L[c] = wi.L[c] * eF + bl * gL[c];
      G[c] = G[c] * eF + bg * gG[c];
      wi.F[c] = wi.F[c] * eF + bfw;
      // The share built past its own saving (its part of the world's building by its saving), the drain's.
      if (K1 + I > 0) { const own = held > 0 ? bF * (P.S_CAP * kc[c] + P.S_WAGE * (1 - kc[c])) * goods[c] / St : I; fo[c] = Math.min(1, (fo[c] * K1 + Math.max(0, I - own)) / (K1 + I)); }
    }
    // The machines where capital earns, datacenters the more where power is cheap; fusion's plants alike
    // (footloose: their power is the pool's). Fossil plants by market where their power pays (its worth there
    // on the fuel it gets, against where the next would stand), for the wear of those there and the shortfall
    // closed over T_BUILD, among its places by their output.
    const lb = E.lamE || 0, pG = M && M.phiG > 0 ? M.phiG : 1, cfu = E.cfu || 0, aG = this.aiG;
    let sd = 0, sP = 0;
    // Chips under controls (batch 4.5; a9: models are controlled as chips are): a place's datacenters × (1 −
    // the leader's closure toward its holders), the chips withheld going where they may.
    const ctl = c => {
      if (!aG || !aG.gOf || aG.L !== list.length) return 1;
      let held = 0, x = 0;
      for (let j = 0; j < KPL; j++) { const k = id[KPL * c + j]; if (k < 0) break; held += s[KPL * c + j]; x += s[KPL * c + j] * aG.cl[aG.gOf[k]]; }
      return 1 - x - Math.max(0, 1 - held) * aG.cl[aG.gOf[aG.L]];
    };
    const cheap = (m, c) => (M && lb > 0 && lam[m] > 0 ? 2 * sig(Math.log(lb / lam[m]) / P.W_INV) : 1) * ctl(c);
    for (let c = 0; c < nL; c++) sd += inv[c] * cheap(mOf[c], c);
    for (let m = 0; m < nm; m++) {
      const ph = M ? M.phi[m] : 1, r = M && lb > 0 ? 2 * sig(Math.log(Math.max(lam[m] * ph, 1e-300) / (lb * pG)) / P.W_INV) : 1;
      wP[m] = r * (P.DELTA_E * (M ? M.pf[m] : 1) * K0.P + (M && cfu * ph > 0 ? M.out.gap[m] / (cfu * ph * P.T_BUILD) : 0));
      sP += wP[m];
    }
    if (!(sP > 0)) for (let m = 0; m < nm; m++) { wP[m] = om[m]; sP += om[m]; }
    for (let c = 0; c < nL; c++) {
      const m = mOf[c], x = si > 0 ? inv[c] / si : 0, xd = sd > 0 ? inv[c] * cheap(m, c) / sd : x, xp = sP > 0 && om[m] > 0 ? wP[m] / sP * o[c] / om[m] : 0;
      wi.D[c] = wi.D[c] * eC + bD * xd; wi.B[c] = wi.B[c] * eR + bB * x; wi.U[c] = wi.U[c] * eE + bU * x; wi.P[c] = wi.P[c] * eE + bP * xp;
    }
    this.syncCapital(E);
  }

  /** Railways' room at a place (sy): W_RAIL a km² of its land as far as its people are dense enough to pay for them (1 − e^{−ρ/RHO_RAIL}). */
  railRoom(c) { const A = this.H.area[c], rho = this.Ntot[c] / A; return this.P.W_RAIL * A * (1 - Math.exp(-rho / this.P.RHO_RAIL)); }
  /** The grid's room at a place (sy): W_GRID a W of the power it drew at full running, as far as electrification has come there. */
  gridRoom(c) { const P = this.P; return P.W_GRID * this.pNeed[c] * sig((this.zc[c] - P.Z_ELEC) / P.W_ELEC); }
  /** The share of a place's railways' room built (0–1): steam's land legs run on it (src/engine/routes.js). */
  railShare(c) { const w = this.wi.L[c]; if (!(w > 0)) return 0; const r = this.railRoom(c); return r > 0 ? Math.min(1, w / r) : 1; }

  /**
   * The world's industrial stocks as its places hold them (`wi`), after a war has broken some: fixed
   * capital the factories and railways, compute (production's and research's alike) the datacenters,
   * the robots their bodies, fossil and fusion's power their plants (P, U).
   */
  syncCapital(E) {
    const wi = this.wi, nL = this.nL;
    let F = 0, D = 0, B = 0, Pf = 0, U = 0;
    for (let c = 0; c < nL; c++) { F += wi.F[c] + wi.L[c] + (wi.G ? wi.G[c] : 0); D += wi.D[c]; B += wi.B[c]; Pf += wi.P[c]; U += wi.U[c]; }
    E.Kf = F; E.Kr = B; E.Ke[0] = Pf; E.Ke[2] = U;
    const kd = E.Kc + E.Kq; if (kd > 0) { const r = D / kd; E.Kc *= r; E.Kq *= r; }
  }

  // Food (each cell's capacity), then the industrial economy over its
  // workers, its goods shared out by industry's share of each cell's workers; emissions to the air
  // and the people's forcing (heat and sulfate) for the planet.
  /**
   * The land solar farms may cover (a9: "turning land into energy, so directly competing with
   * farms"): SOL_ROOM of each living cell people have reached (a preserving AI gives it back with
   * the fields, `rewild`), and the land the people's cells don't hold; the power it could give at
   * D_SOL W/m² by each cell's sun (W), surface solar's ceiling in the economy.
   */
  solarRoom() {
    const P = this.P, H = this.H, nL = this.nL, X = this.X, keep = P.SOL_ROOM * (1 - this.rewild);
    const room = this.solRoom || (this.solRoom = new Float64Array(nL));
    let cap = 0;
    for (let c = 0; c < nL; c++) { room[c] = H.alive[c] && this.reached[c] ? keep : 0; cap += room[c] * H.area[c] * 1e6 * P.D_SOL * H.sun[c]; }
    for (let k = 0; k < X.cells.length; k++) cap += keep * X.area[k] * 1e6 * P.D_SOL * X.sun[k];
    this.solKeep = keep;
    // A boiled sea's steam dims the ground (the panels that no longer pay come down: placeSolar
    // sizes the land by the clear sky's yield).
    return cap * Math.exp(-P.P_STEAM * this.boiled / P.P_DIM);
  }

  /**
   * Solar farms for the power Er, at the clear sky's yield (under a steam sky the panels that
   * would give nothing come down): the sunniest land first and open land before fields (a field is
   * worth more standing: SOL_FARM), each cell to its room, a common reach found by bisection; the
   * fields give way where the panels stand.
   */
  placeSolar(Er) {
    const P = this.P, H = this.H, nL = this.nL, X = this.X, room = this.solRoom, keep = this.solKeep, sol = this.sol, f = this.f;
    const W1 = P.D_SOL * 1e6;
    if (!(Er > 0) || !room) { sol.fill(0); X.sol.fill(0); return; }
    let s2 = this._solS2, sW = this._solSW, xS2 = this._solXS2, xSW = this._solXSW;
    if (!s2 || this._solH !== H) {
      this._solH = H;
      s2 = this._solS2 = new Float64Array(nL); sW = this._solSW = new Float64Array(nL);
      for (let c = 0; c < nL; c++) { const s = H.sun[c]; s2[c] = s * s; sW[c] = H.area[c] * W1 * s; }
      const nx = X.cells.length;
      xS2 = this._solXS2 = new Float64Array(nx); xSW = this._solXSW = new Float64Array(nx);
      for (let k = 0; k < nx; k++) { const s = X.sun[k]; xS2[k] = s * s; xSW[k] = X.area[k] * W1 * s; }
    }
    const sf1 = 1 - P.SOL_FARM, nx = xS2.length;
    const fill = (lam, write) => {
      let W = 0;
      for (let c = 0; c < nL; c++) {
        const rm = room[c];
        if (!(rm > 0)) { if (write) sol[c] = 0; continue; }
        const v0 = lam * s2[c] * (1 - sf1 * f[c]), v = v0 < rm ? v0 : rm;
        if (write) sol[c] = v;
        W += v * sW[c];
      }
      for (let k = 0; k < nx; k++) { const v0 = lam * xS2[k], v = v0 < keep ? v0 : keep; if (write) X.sol[k] = v; W += v * xSW[k]; }
      return W;
    };
    let lo = 0, hi = this._solLam > 0 ? this._solLam : 1;
    let wHi = fill(hi, false);
    if (wHi >= Er) {
      while (hi > 1e-12 && wHi >= Er) { const n = hi * 0.25; const wn = fill(n, false); if (wn < Er) { lo = n; break; } hi = n; wHi = wn; }
    } else {
      while (wHi < Er && hi < 1e9) { lo = hi; hi *= 4; wHi = fill(hi, false); }
    }
    const tol = 1e-4 * Er;
    for (let k = 0; k < 24; k++) {
      const m = 0.5 * (lo + hi), wm = fill(m, false);
      if (Math.abs(wm - Er) <= tol) { hi = m; break; }
      if (wm < Er) lo = m; else hi = m;
    }
    this._solLam = hi;
    fill(hi, true);
    for (let c = 0; c < nL; c++) if (f[c] > 1 - sol[c]) f[c] = 1 - sol[c];
  }

  /** Solar farms' share of the living land. */
  solarShare() {
    const H = this.H, X = this.X;
    let a = 0, A = 0;
    for (let c = 0; c < this.nL; c++) if (H.alive[c]) { a += this.sol[c] * H.area[c]; A += H.area[c]; }
    for (let k = 0; k < X.cells.length; k++) { a += X.sol[k] * X.area[k]; A += X.area[k]; }
    return A > 0 ? a / A : 0;
  }

  economy(dt) {
    const P = this.P, nL = this.nL, Out = this.Out, Ntot = this.Ntot, ind = this.ind, zc = this.zc, K = this.K;
    Out.fill(0);
    let food = 0, people = 0;
    for (let c = 0; c < nL; c++) {
      if (!(Ntot[c] > 0)) continue;
      Out[c] = K[c]; food += K[c]; people += Ntot[c];
    }
    const E = this.econ, end0 = this.ending, pause = end0 && end0.paused ? end0 : null, end = pause ? null : end0, sA = E.on ? E.sA : 0;
    this.goods.fill(0);
    if (E.on) {
      let Lh = 0, zs = 0, mR = 0, zr = 0;
      const zl = this.zl, sR = this.sR;
      for (let c = 0; c < nL; c++) {
        const w = this.lfp[c] * Ntot[c] * ind[c] * this.workH(c); Lh += w; zs += w * zc[c];
        const m = (sR ? sR[c] : 1) * Ntot[c]; mR += m; zr += m * zl[c];
      }
      const z = Lh > 0 ? zs / Lh : E.z;
      // AI's knowledge: its algorithms' share learning's, where the researchers are (their minds, the
      // cities' by their size), the rest its chips', production's (ALG).
      const za = P.ALG * (mR > 0 ? zr / mR : z) + (1 - P.ALG) * z;
      // Food bought with energy, once the technology has come: for the people the land can't feed,
      // and room past it while it's cheap. A misaligned AI that sacrifices Earth keeps it, and the goods, from
      // people as it takes control.
      const hs = end && !end.aligned && !end.preserve ? 1 - this.dis : 1, syn = sig((z - P.Z_SYN) / P.W_SYN);
      const wantC = this.wantC || (this.wantC = new Float64Array(nL)), Ks = this.Ksyn, open = 1 - this.boiled;
      const yp = this.people > 0 ? E.Y / this.people : 0, cost = P.W_FOOD * (E.lamE || 0);   // sy/yr of output a person's room costs
      const aR = cost > 0 && yp > 0 ? sig(Math.log(P.F_ROOM * yp / cost) / P.W_INV) : 0;
      let want = 0, eat = 0;
      for (let c = 0; c < nL; c++) {
        const land = Math.max(0, K[c] - Ks[c] * open), unfed = (1 + P.H_NEED) * Math.max(0, Ntot[c] - land), room = Math.max(0, (1 + P.H_FOOD) * Ntot[c] - land);
        wantC[c] = syn * hs * ind[c] * (unfed + aR * Math.max(0, room - unfed));
        want += wantC[c]; eat += syn * hs * ind[c] * Math.max(0, Ntot[c] - land);
      }
      // Cooling, bought as food is: W_COOL a person who can buy it at CDD_REF of the place's degree-days.
      let Ecool = 0;
      for (let c = 0; c < nL; c++) Ecool += P.W_COOL * Ntot[c] * this.cool[c] * this.cdd[c] / P.CDD_REF;
      this.Ecool = Ecool;
      const Efood = P.W_FOOD * want + Ecool, Eoff = P.W_HAB * this.space;   // Earth's, by market; off-world's
      // Preserved: CO₂ drawn back toward CO2_0 as AI comes to run things.
      // Paused and kept (3b): people's own capture, ramping in as fossil carbon is phased out.
      const since = pause ? this.t - this.endAt : 0, phase = pause && pause.preserve ? 1 - Math.exp(-since / P.T_PHASE) : 0;
      const cdr = end && end.preserve ? sA * Math.max(0, (this.co2 - P.CO2_0) * 2.12) / P.T_CDR : phase * Math.max(0, (this.co2 - P.CO2_0) * 2.12) / P.T_CDR_P, Ecdr = cdr * P.J_CDR / YEAR_S;
      this.syncCapital(E);   // the places' works as a war left them
      const K0 = { F: E.Kf, D: E.Kc + E.Kq, B: E.Kr, P: E.Ke[0], U: E.Ke[2] };
      // The world's output is its places' (`placeShares`): its TFP A(zmax) Σ o.
      const sh = Lh > 0 ? this.placeShares(E, Lh) : null, Aw = sh && sh.so > 0 ? P.A_I0 * ex(P.THETA_I * (sh.zmax - P.Z_IND)) * sh.so : null;
      const M = sh ? this.markets(z, wantC) : null, G = this.aiGroups(E, z, dt);   // energy by market (`markets`, `fuel`); AI by polity (`aiGroups`)
      industrialStep(E, { Lh, z, za, A: Aw, eff: sh && sh.so > 0 ? sh.soE / sh.so : 1, M, G, Efood, Eoff, Ecdr, ending: end, sA, capR: this.solarRoom(), capS: this.swarmRoom(), keepF: 1 - phase, heatB: pause && pause.preserve ? P.HEAT_MAX * (1 - phase) + P.HEAT_HELD * phase : null }, dt, P);
      this.sAI = mR > 0 && E.AIr > 0 ? 1 - mR / taskLabor(mR, E.AIr, E.beta || 0, P.SIGMA).L : 0;   // AI's share of research's output, as `knowledge` joins it
      if (G) this.aiAfter(G, this.zaPrev != null ? za - this.zaPrev : 0, this.sAI);
      this.zaPrev = za;
      this.placeSolar(E.Er);
      this.offBots = Math.max(this.offBots, E.ApS || 0); this.swPeak = Math.max(this.swPeak, E.cs || 0);
      const gF = Efood + Eoff > 0 ? E.EfoodGot / (Efood + Eoff) : 1;
      this.EfoodE = P.W_FOOD * eat * gF;   // the power Earth's people eat by (their food factories: drawn)
      for (let c = 0; c < nL; c++) Ks[c] = gF * wantC[c];
      this.space *= gF + (1 - gF) * Math.exp(-dt);   // off-world, short of power, fewer live
      const removed = Ecdr > 0 ? cdr * (E.EcdrGot / Ecdr) * dt : 0;
      if (Lh > 0) this.regional(E, Lh, hs, K0, dt, sh, M);
      this.env.emit(E.burned - removed, dt);
      this.emitted += E.burned; this.removed += removed;
      // AI's share of the work it could do (at full power), handed over T_SA years; misaligned,
      // humans' control follows it down. (From the work AI did with the power it got, a preserving
      // AI's fossil cut took the power, AI's share fell and the fossil came back, step to step.)
      const sT = E.A0 > 0 ? E.A0 / (E.A0 + Lh) : 0;
      E.sA += (sT - E.sA) * (1 - Math.exp(-dt / P.T_SA));
      if (end && !end.aligned) this.dis += (E.sA - this.dis) * (1 - Math.exp(-dt / P.T_DIS));   // (paused: `end` is null here)
      // Forcing: waste heat and coal's sulfate; preserved, sulfate sprayed to hold it at none, and
      // the swarm kept out of Earth's light; sacrificed, the swarm shades Earth by its share of the
      // Sun (a swarm inside Earth's orbit intercepts that share of every line from the Sun; speculation).
      const Fc = 5.35 * Math.log(Math.max(this.co2, 1) / P.CO2_0);
      const shade = end && !end.preserve ? -P.S_ABS * Math.min(1, (E.Es || 0) / P.L_SUN) : 0;
      const geo = end && end.preserve ? -sA * Math.max(0, Fc + E.heat + E.aer) : 0;
      this.forcing.heat = E.heat; this.forcing.aer = E.aer + geo; this.forcing.geo = geo; this.forcing.shade = shade;
      this.rewild = end && end.preserve ? sA * syn : 0;
      // Aligned: people off-world. Their room (`offRoom`) is what off-world power keeps and the worlds
      // and habitats opened so far. Where it is slack, heritable fertility raises their growth past
      // replacement (Fisher: dr̄/dt = V_A, eroding toward a frontier's R_FRONT), r̄ = R − (R − r̄)
      // e^{−V s dt/R} with s the slack, and they fill it as a logistic, stepped exactly. They move
      // between Earth and space as it opens, by choice either way, and leave as Earth fails them:
      // out at a a person a year, as far as there's room off-world; back at b, as far as Earth has
      // room (the people it had when the ending was drawn, × its habitability), so a whole Earth
      // keeps its numbers and the frontier is off-world. (Two states relaxing to a/(a + b) of
      // everyone sent half of a trillion off-world people back to Earth.) Earth's people grow too,
      // where they live, toward an ecumenopolis (`earthRoom`); the growth rate rises where there's room
      // anywhere. (Earth held at the numbers it had when the ending was drawn stood at ~10 B while
      // Mars held 6 × 10¹¹.)
      if (end && end.aligned) {
        const open = sig((z - P.Z_SPACE) / P.W_SPACE), room = this.offRoom(E, open), RE = this.earthRoom(open);
        const all = people + this.space, rooms = room + RE;
        this.fert = fertility(this.fert, rooms > 0 ? open * Math.max(0, 1 - all / rooms) : 0, dt, P);
        const e = Math.exp(Math.min(50, this.fert * dt));
        if (this.space > 0 && room > 0 && this.fert > 0) this.space = room * this.space * e / (room + this.space * (e - 1));
        if (people > 0 && RE > people && this.fert > 0) {
          const g = RE * e / (RE + people * (e - 1));
          for (let c = 0; c < nL; c++) Ntot[c] *= g;
          people *= g;
        }
        const moved = migration(people, this.space, room, RE, open, this.hE, dt, P);
        if (people > 0 && moved !== 0) {
          const g = Math.max(0, 1 - moved / people);
          for (let c = 0; c < nL; c++) Ntot[c] *= g;
          this.space += people * (1 - g); people *= g;
        }
      }
      this.massBooks(E, dt);
    }
    // The runaway greenhouse and the oceans; Earth's habitability (on the cached planet its climate's
    // warming, F/B; live, the planet's own warming since the people began).
    const Fc = 5.35 * Math.log(Math.max(this.co2, 1) / P.CO2_0), Fh = this.forcing.heat + this.forcing.aer + this.forcing.shade, Ft = Fc + Fh;
    this.Ft = Ft;
    // Live, the sea's boiled share and the warming are the planet's (src/engine/runaway.js); on the cached planet, the people's own count.
    if (this.env.live) this.boiled = this.env.boiled || 0;
    else if (Ft > P.F_RUN) this.boiled = Math.min(1, this.boiled + (Ft - P.F_RUN) * AREA_M2 * YEAR_S * dt / P.E_BOIL);
    const dT = this.env.live ? Math.max(0, this.env.dT || 0) : Math.max(0, Ft) / P.B_EBM;
    this.dTw = this.env.live ? 0 : P.A_LAND * dT;
    this.heat();
    this.O = food + (E.on ? E.Y : 0); this.food = food; this.people = people;
  }

  /**
   * The worlds' room for people (WORLDS): each world's surface at D_SURF (or its built room) as it
   * opens, a logistic in log₁₀ of the most robots yet at work off-world (`opens`, over Z_SETTLE;
   * a world settled stays open while the fleet swings), and the habitats about the Sun's (`hab`) by
   * the same, from HAB_OPENS.
   */
  worldRooms(ApS = this.offBots) {
    const P = this.P, lg = Math.log10(Math.max(ApS, 1)), at = o => sig((lg - o) / P.Z_SETTLE);
    const rooms = this.worlds.map(w => (w.room ?? w.area * P.D_SURF) * at(w.opens));
    return { rooms, surf: rooms.reduce((a, b) => a + b, 0), hab: at(P.HAB_OPENS) };
  }

  /**
   * The room off-world (people): what off-world power keeps (W_HAB a person), softly against the
   * worlds' surfaces opened and the habitats built from the belt (each with the collector its power
   * needs, μ W_HAB). Mercury is the swarm's; the belt is the habitats' but for what the swarm needs
   * past Mercury (its largest yet, so its swings take no homes back). (With people first, an aligned
   * ending's habitats took all of Mercury back from the swarm, and AI's minds fell 10⁴-fold; with the
   * swarm's mass as it stood, its investment cycles killed a tenth of the people off-world each time.)
   */
  offRoom(E, open = 1) {
    const P = this.P, mu = P.SIGMA_SW / P.S_AU, w = this.worldRooms();
    const hab = w.hab * Math.max(0, P.M_BELT - Math.max(0, mu * Math.max(this.swPeak, E.cs || 0) - P.M_MERC)) / (P.M_HAB + mu * P.W_HAB);
    return (this.room = open * softMin((E.Es || 0) / P.W_HAB, w.surf + hab, 4));
  }

  /**
   * Heat by place (batch 3e): each place's hottest month's wet bulb (Stull 2011, from memory: within ~1 K
   * over 5–99% humidity) from its mean temperature (+ `dTw`, the warming the fields don't carry) and the
   * column's humidity at the year's warmest point; from it outdoor work's share left (`labH`), heat's deaths
   * (`dHeat`: the hottest month's expected excess over TW_D, the year's spread sigT, × e^{−y/Y_COOL}), the
   * share who can buy cooling (`cool`: industry × (1 − e^{−y/Y_COOL})), its degree-days (`cdd`), and the
   * habitability (`hEc`: livable outdoors below TW_MAX, indoors for the cooled; × the sea not boiled). Earth's
   * (`hE`, for the off-world room and its migration) is the living land's mean by area.
   */
  heat() {
    const P = this.P, H = this.H, nL = this.nL, f = this.fields, cells = this.cells, N = this.Ntot, dT = this.dTw, open = 1 - this.boiled;
    const econOn = !!(this.econ && this.econ.on);
    let dHeat0 = this._hDHeat0, outH = this._hOut;
    const climSame = dHeat0 && this._heatF === f && this._heatH === H && Math.abs(dT - this._heatDT) <= 0.015;
    if (!climSame) {
      if (!dHeat0 || dHeat0.length !== nL) { dHeat0 = this._hDHeat0 = new Float64Array(nL); outH = this._hOut = new Float64Array(nL); }
      let ha0 = 0, aa0 = 0;
      const invWLab = 1 / P.W_LAB, invWTW = 1 / P.W_TW;
      for (let c = 0; c < nL; c++) {
        const tw = this.tw[c] = wetBulb(H.tHot[c] + dT, H.rh[c]);
        this.labH[c] = 1 - P.L_HEAT * sig((tw - P.TW_LAB) * invWLab);
        const s = H.sigT[c] > 0.3 ? H.sigT[c] : 0.3, x = (tw - P.TW_D) / s;
        dHeat0[c] = P.D_HEAT * s * fastPartialG(x);
        const out = outH[c] = sig(-(tw - P.TW_MAX) * invWTW);
        let dd = 0;
        if (f) { const o12 = 12 * cells[c], T12 = f.T12; for (let m = 0; m < 12; m++) { const v = T12[o12 + m] + dT - 18; if (v > 0) dd += 30.44 * v; } }
        this.cdd[c] = dd;
        if (H.alive[c]) { ha0 += H.area[c] * out; aa0 += H.area[c]; }
      }
      this._heatDT = dT; this._heatF = f; this._heatH = H; this._heatHa0 = ha0; this._heatAa0 = aa0; this._heatZeroDone = false;
    }
    if (!econOn && !this.goods?.some?.(v => v > 0)) {
      if (this._heatZeroDone && this._heatOpen === open) return;
      for (let c = 0; c < nL; c++) {
        this.dHeat[c] = dHeat0[c]; this.cool[c] = 0; this.hEc[c] = open * outH[c];
      }
      this.hE = this._heatAa0 > 0 ? open * this._heatHa0 / this._heatAa0 : open;
      this._heatOpen = open; this._heatZeroDone = true;
      return;
    }
    this._heatZeroDone = false;
    let ha = 0, aa = 0;
    const goods = this.goods, ind = this.ind, invYCool = 1 / P.Y_COOL, alive = H.alive, area = H.area;
    for (let c = 0; c < nL; c++) {
      const nc = N[c], y = nc > 0 && goods && goods[c] > 0 ? goods[c] / nc : 0;
      const rich = y > 0 ? 1 - fastExpNeg(y * invYCool) : 0;
      this.dHeat[c] = dHeat0[c] * (1 - rich);
      const cool = this.cool[c] = (ind ? ind[c] : 0) * rich, out = outH[c];
      const he = this.hEc[c] = open * (out + (1 - out) * cool);
      if (alive[c]) { ha += area[c] * he; aa += area[c]; }
    }
    this.hE = aa > 0 ? ha / aa : open;
  }

  /** Industry's work at place c that the heat leaves: its outdoor share F_OUT × the hot season's loss. */
  workH(c) { return 1 - this.P.F_OUT * (1 - this.labH[c]); }

  /** Earth's room for people, aligned and past scarcity: an ecumenopolis of D_ECU a km² of its living land × its habitability, as abundance comes (`open`). */
  earthRoom(open = 1) {
    const H = this.H;
    let A = 0;
    for (let c = 0; c < this.nL; c++) if (H.alive[c]) A += H.area[c];
    return (this.roomE = open * this.hE * this.P.D_ECU * A);
  }

  /** Space solar's ceiling (W): the Sun's output, softly against what Mercury builds (~120% of it) and the belt the habitats leave. */
  swarmRoom() {
    const P = this.P, mu = P.SIGMA_SW / P.S_AU;
    return softMin(P.L_SUN, (P.M_MERC + Math.max(0, P.M_BELT - (P.M_HAB + mu * P.W_HAB) * this.hab)) / mu, 4);
  }

  /**
   * The mass off-world (kg): the swarm's collectors, from Mercury and past it the belt, and the
   * habitats' shells (with their power's collectors), from the belt. What's mined of each is the
   * most that has ever stood (a collector taken down is reused); its flow is Fig. 2's arrow from
   * space, named for the source drawn on most (`src`).
   */
  massBooks(E, dt) {
    const P = this.P, mu = P.SIGMA_SW / P.S_AU, S = this.space, sw = mu * (E.cs || 0);
    this.hab = S > 0 ? S - softMin(S, this.worldRooms().surf, 4) : 0;
    const m0 = this.mMerc, b0 = this.mBelt;
    this.mMerc = Math.max(m0, Math.min(P.M_MERC, sw));
    this.mBelt = Math.max(b0, Math.min(P.M_BELT, (P.M_HAB + mu * P.W_HAB) * this.hab + Math.max(0, sw - P.M_MERC)));
    const was = this.mined;
    this.mined = this.mMerc + this.mBelt;
    this.flow = dt > 0 ? (this.mined - was) / dt : 0;
    if (this.flow > 0) this.src = this.mMerc - m0 >= this.mBelt - b0 ? quarryName(this.sys) : 'asteroids';
  }

  /** Mined shares: the belt's and Mercury's. */
  minedShares() {
    const P = this.P;
    return { belt: P.M_BELT > 0 ? this.mBelt / P.M_BELT : 0, merc: P.M_MERC > 0 ? this.mMerc / P.M_MERC : 0 };
  }

  /**
   * People off-world by where they live (drawn only): the surfaces' share of them (soft-capped at
   * the worlds' room opened) split by each world's room, the rest in habitats about the Sun.
   */
  offworld() {
    const { rooms, surf } = this.worldRooms(), S = this.space, Ss = softMin(S, surf, 4), out = { habitats: S - Ss };
    this.worlds.forEach((w, k) => { out[w.k] = surf > 0 ? Ss * rooms[k] / surf : 0; });
    return out;
  }

  /**
   * The probes (speculation): sent at V_PROBE of light's speed once the swarm takes F_PROBE of the
   * Sun. `reach` (ly) is how far they've gone; `seen` how far a settled star could be for its light
   * to be back here, d/v + d/c = t (light-years and years, c = 1); `n` the stars within reach.
   * Aligned, `people` at other stars (drawn only: light-years apart, each system lives on its own):
   * each star's grow from FOUNDERS_STAR at the frontier's rate toward what the home system holds
   * (Earth's room and the room off it), a logistic from when the probes reach it, d/v after they
   * left; summed over shells out to the reach.
   */
  stars() {
    if (this.probeT === null) return null;
    const P = this.P, t = Math.max(0, this.t - this.probeT), reach = P.V_PROBE * t;
    const out = { reach, seen: t / (1 / P.V_PROBE + 1), n: P.N_STAR * 4 / 3 * Math.PI * reach ** 3, people: 0 };
    if (this.ending && this.ending.aligned && reach > 0) {
      const C = Math.max(this.room + (this.roomE || 0), P.FOUNDERS_STAR), n0 = P.FOUNDERS_STAR, K = 64;
      for (let k = 0; k < K; k++) {
        const d = reach * (k + 0.5) / K, e = Math.exp(Math.min(700, P.R_FRONT * (t - d / P.V_PROBE)));
        out.people += P.N_STAR * 4 * Math.PI * d * d * reach / K * C * n0 * e / (C + n0 * (e - 1));
      }
    }
    return out;
  }

  /** Knowledge over the step, each domain alike: ideas in, losses out, exact; copying from better neighbours and trade partners. */
  /**
   * How much of industry and its techniques passes into place c from its neighbour d (synthesis): a
   * border leaves B_IND + (1 − B_IND) s^Q of it, s the share of holders the two share, and unlike
   * peoples 1 − L_IND (1 − likeness^Q); where c's learning passes Z_ABS, all of it (o + (1 − o) × that,
   * o = sig((z_L − Z_ABS)/W_ABS)). Industrial techniques are tacit and institutional, carried by
   * skilled migrants, firms and states' own programmes, so they crossed borders and languages slowly
   * (Clark's labour efficiency, Comin and Hobijn's adoption lags, from memory) until schooling made
   * them learnable (Abramovitz's social capability): without it the model's Old World industrialized
   * within a century and its incomes converged as fast as they parted; read linearly (Q 1), a soft
   * border's march, sharing ~⅓ of its holders, let industry through at ~⅓ whatever B_IND.
   */
  apart(c, d, o = sig((this.zl[c] - this.P.Z_ABS) / this.P.W_ABS)) {
    if (o >= 1 - 1e-6) return 1;
    const P = this.P, q = P.Q_IND;
    let b = 1;
    if (P.B_IND < 1) { const br = this.pol.border(c, d, 0); b = P.B_IND + (1 - P.B_IND) * (q === 2 ? br * br : Math.pow(br, q)); }
    let l = 1;
    if (P.L_IND > 0) { const sm = this.ids.sim(c, d); l = 1 - P.L_IND * (1 - (q === 2 ? sm * sm : Math.pow(sm, q))); }
    return o + (1 - o) * b * l;
  }

  knowledge(dt) {
    const P = this.P, H = this.H, E = this.E, nL = this.nL, N = this.Ntot, ZP = this.zc, ZL = this.zl, Ntot = N, ids = this.ids;
    let zmax = 0, zmaxL = 0;
    for (let c = 0; c < nL; c++) {
      if (!(N[c] > 0)) continue;
      zmax = Math.max(zmax, ZP[c]); zmaxL = Math.max(zmaxL, ZL[c]);
    }
    // Minds within reach: the body's total, or a disc of radius ℓ (learning's) of the local
    // density; AI's research minds (one network, by then) join through the tasks they can do.
    const reach = this.seaReach(zmax), ell = this.reachL(zmaxL);
    // The body is the land its people keep in touch across: a share MIND_REL of the inhabited
    // world's mean density (synthesis): the sparse margins that carried the foragers' ideas (a
    // world of them before the tip) don't carry a farming world's, so the Arctic's foragers didn't
    // make the Americas one body with Eurasia, nor the Sahara Africa south of it.
    if (this.rhoStep !== this.t) {
      let n = 0, a = 0;
      for (let c = 0; c < nL; c++) if (Ntot[c] >= P.N_MIN * H.area[c]) { n += Ntot[c]; a += H.area[c]; }
      this.rhoStep = this.t; this.rhoMind = Math.max(P.N_MIN, P.MIND_REL * (a > 0 ? n / a : 0));
    }
    const key = reach.toPrecision(2);
    let comp = this.compCache.get(key);
    if (!comp) this.compCache.set(key, comp = this.components(c => Ntot[c] >= this.rhoMind * H.area[c], reach));
    const disc = Math.PI * ell * ell, ai = this.econ.on ? this.econ.AIr : 0, beta = this.econ.on ? this.econ.beta : 0;
    // People's minds in each cell (its people × research intensity, a city's by its size), within reach.
    const m = this.mbuf || (this.mbuf = new Float64Array(nL)), tot = new Float64Array(comp.count), M = this.M, sR = this.sR;
    m.fill(0);
    for (let c = 0; c < nL; c++) if (N[c] > 0) m[c] = sR[c] * N[c];
    for (let c = 0; c < nL; c++) if (comp.id[c] >= 0) tot[comp.id[c]] += m[c];
    const sL0 = this.sL, sLe = this.sLe || (this.sLe = new Float64Array(nL));
    for (let c = 0; c < nL; c++) {
      sLe[c] = sL0[c];
      if (!(N[c] > 0)) continue;
      let ring = m[c];
      for (let o = E.off[c]; o < E.off[c + 1]; o++) if (!E.hop[o]) ring += m[E.nb[o]];
      const loc = disc * ring / this.ringArea[c], body = comp.id[c] >= 0 ? tot[comp.id[c]] : m[c];
      // People's research yields less as knowledge grows (ideas get harder to find): the agrarian
      // world's tinkering e-fold per 1/BETA_A of learning past Z_BA, until learning passes Z_UP and
      // science lifts it (the industrial enlightenment: Mokyr's, from memory; the same upper tail that
      // sparks industry); and past industry's knowledge, BETA_R. AI's own progress is its measured pace
      // (THETA_C), so its minds join at full yield.
      const zL = ZL[c], lift = fastSig((zL - P.Z_UP) / P.W_UP), dA = P.BETA_A * Math.min(Math.max(0, zL - P.Z_BA), Math.max(0, P.Z_UP - P.Z_BA)) * (1 - lift);
      const Mh = (body > 0 ? body * (1 - fastExpNeg(loc / body)) : 0) * fastExpNeg(dA + P.BETA_R * Math.max(0, zL - P.Z_IND));
      M[c] = ai > 0 && Mh > 0 ? taskLabor(Mh, ai, beta, P.SIGMA).L : Mh;
      // AI's minds share their ideas as a city's do (labs are urban; a9): learning's share of what
      // they add is a city dweller's, whatever the cell's own mix.
      if (M[c] > Mh) sLe[c] = (sL0[c] * Mh + (0.5 + P.TILT) * (M[c] - Mh)) / M[c];
    }
    // Knowledge, each domain: ideas in, losses out, exact over the step; copying better neighbours and
    // trade partners, at learning's pace (people who read copy faster).
    const gain = P.A_INV, Wk = this.works, rt = this.routes && this.routes.active && this.routes.active.length ? this.routes : null;
    // Each domain's knowledge as the step found it (each cell's copying reads the others' before theirs).
    const oP = this.zOld || (this.zOld = new Float64Array(nL)), oL = this.zOldL || (this.zOldL = new Float64Array(nL));
    oP.set(ZP); oL.set(ZL);
    const densArr = this.kDens || (this.kDens = new Float64Array(nL));
    const paceArr = this.kPace || (this.kPace = new Float64Array(nL));
    const mPsi = this.kMPsi || (this.kMPsi = new Float64Array(nL));
    const lX = this.dLX || (this.dLX = new Float64Array(nL)), lY = this.dLY || (this.dLY = new Float64Array(nL)), lOk = this.dLOk || (this.dLOk = new Uint8Array(nL));
    const iLead = ids.lead, iX = ids.X, TOR = P.TOR, halfTor = 0.5 * TOR, invDsim2 = 1 / (P.D_SIM * P.D_SIM);
    const rhoCopy = P.RHO_COPY, invV0 = 1 / P.V0, area = H.area, rv = this.pol.rv, psi = P.PSI;
    const fArr = this.f, indArr = this.ind;
    const tauArr = rt ? (this.kTau || (this.kTau = new Float64Array(nL))) : null;
    const tauAg = rt ? rt.C.TAU_AG : 0, tauDiff = rt ? rt.C.TAU_IND - tauAg : 0;
    for (let c = 0; c < nL; c++) {
      if (Ntot[c] > 0) {
        const r = Ntot[c] / area[c];
        densArr[c] = r / (r + rhoCopy);
        paceArr[c] = this.speed(oL[c]) * invV0;
        mPsi[c] = (psi === 1 ? M[c] : Math.pow(M[c], psi)) * rv[c];
        const a = iLead[c];
        if (a >= 0) { lOk[c] = 1; lX[c] = iX[2 * a]; lY[c] = iX[2 * a + 1]; } else lOk[c] = 0;
        if (tauArr) tauArr[c] = fArr[c] > 0 ? tauAg + tauDiff * indArr[c] : 0;
      } else { densArr[c] = 0; paceArr[c] = 0; mPsi[c] = 0; lOk[c] = 0; if (tauArr) tauArr[c] = 0; }
    }
    // Precompute per-market trade partner max knowledge and weight divisor once per step for fast inline rt.gap.
    let mMaxP = null, mMaxL = null, mInvW = null, rtMo = null, rtPk = null, rtPw = null, rtKP = 0;
    if (rt) {
      const nm = rt.nm; rtKP = rt.C.K_PART; rtMo = rt.marketOf; rtPk = rt.part.k; rtPw = rt.part.w;
      mMaxP = sized(this, 'kMMaxP', Float64Array, nm);
      mMaxL = sized(this, 'kMMaxL', Float64Array, nm);
      mInvW = sized(this, 'kMInvW', Float64Array, nm);
      const rmZ = rt.mZ, rmZL = rt.mZL;
      for (let k = 0; k < nm; k++) {
        let mp = -1, ml = -1, w = 0;
        const baseK = k * rtKP;
        for (let q = 0; q < rtKP; q++) {
          const j = rtPk[baseK + q];
          if (j < 0) break;
          w += rtPw[baseK + q];
          if (rmZ[j] > mp) mp = rmZ[j];
          if (rmZL[j] > ml) ml = rmZL[j];
        }
        mMaxP[k] = mp; mMaxL[k] = ml; mInvW[k] = w > 1 ? 1 / w : 1;
      }
    }
    let rate = 0;
    const sL = this.sLe;
    const offE = E.off, nbE = E.nb, hopE = E.hop, kmE = E.km, slopeE = E.slope;
    const invReach = reach > 0 ? 1 / reach : 0;
    const invWBase = 1 / P.W_BASE, invWAbs = 1 / P.W_ABS, zAbs = P.Z_ABS, zId0 = P.Z_ID0, idCopy = P.ID_COPY;
    const zLuck0 = P.Z_LUCK0, dBase = P.D_BASE, copyP = P.COPY, zSat = P.Z_SAT, lamP = P.LAMBDA, invDt = 1 / dt;
    for (const [Z, zo, mZ, mMax, luckC, wW, cT, base] of [[ZP, oP, rt && rt.mZ, mMaxP, this.luckC, P.W_WORK_P, P.C_TRADE, true], [ZL, oL, rt && rt.mZL, mMaxL, this.luckL, P.W_WORK, P.C_TRADE_L, false]]) {
      const invWW = 1 / wW;
      for (let c = 0; c < nL; c++) {
        const nc = N[c];
        if (!(nc > 0)) continue;
        const z0 = zo[c];
        // Forgetting, less where works keep what's known (a person's share of the cell's works).
        const lam = Wk[c] > 0 ? lamP / (1 + Wk[c] / (nc > 1e-9 ? nc : 1e-9) * invWW) : lamP;
        const eL = fastExpNeg(lam * dt), fL = lam * dt > 1e-9 ? (1 - eL) / lam : dt;
        let wsum = 0, up = 0;
        const oc = base ? fastSig((oL[c] - zAbs) * invWAbs) : 0;
        const kc = base ? 0 : idCopy * fastSig((oL[c] - zId0) * 4);
        const okc = lOk[c], lxc = lX[c], lyc = lY[c];
        for (let o = offE[c], oe = offE[c + 1]; o < oe; o++) {
          const d = nbE[o];
          if (!(Ntot[d] > 0)) continue;
          const zd = zo[d];
          if (zd <= z0) { if (!hopE[o]) wsum += slopeE[o]; continue; }
          const e = hopE[o] ? (invReach > 0 ? fastExpNeg(kmE[o] * invReach) : 0) : slopeE[o];
          if (!(e > 0)) continue;
          let fac = 1;
          if (base) {
            const gI = indArr[d];
            if (gI > 1e-3) fac = 1 - gI * (1 - this.apart(c, d, oc));
          } else if (kc > 1e-6) {
            let sm = 1;
            if (okc && lOk[d]) {
              let ddx = lX[d] - lxc, ddy = lY[d] - lyc;
              if (ddx > halfTor) ddx -= TOR; else if (ddx < -halfTor) ddx += TOR;
              if (ddy > halfTor) ddy -= TOR; else if (ddy < -halfTor) ddy += TOR;
              sm = 1 / (1 + (ddx * ddx + ddy * ddy) * invDsim2);
            }
            fac = 1 - kc * (1 - sm);
          }
          up += e * densArr[d] * (zd - z0) * fac; wsum += e;
        }
        const pace = paceArr[c], copy = copyP * pace * densArr[c];
        const luck = luckC ? 1 + (luckC[c] - 1) * fastSig((z0 - zLuck0) * 4) : 1;
        const bound = base ? fastSig((dBase - (z0 - oL[c])) * invWBase) : 1;
        const share = 2 * (base ? 1 - sL[c] : sL[c]);
        let z = z0 * eL + gain * mPsi[c] * share * fL * luck * bound;
        if (wsum > 0 && up > 0) z += (1 - fastExpNeg(copy * dt)) * up / wsum;
        // And from the markets met by trade (src/engine/routes.js), as far as life goes through markets.
        if (rt) {
          const tu = tauArr[c];
          if (tu > 0) {
            const mk = rtMo[c];
            if (z0 < mMax[mk]) {
              let g = 0;
              const baseK = mk * rtKP;
              for (let q = 0; q < rtKP; q++) {
                const j = rtPk[baseK + q];
                if (j < 0) break;
                const dz = mZ[j] - z0;
                if (dz > 0) g += rtPw[baseK + q] * dz;
              }
              if (g > 0) z += (1 - fastExpNeg(cT * tu * copyP * pace * dt)) * g * mInvW[mk];
            }
          }
        }
        Z[c] = z = z < zSat ? z : zSat;
        const dr = Math.abs(z - z0) * invDt;
        if (dr > rate) rate = dr;
      }
    }
    return rate;
  }

  /**
   * A region's luck (PEOPLE.SIG_LUCK), one field each for production and learning (`luckC`, `luckL`):
   * each cell's multiplier on its ideas, e^{σξ − σ²/2}, ξ = Σ a_k w_k over its six nearest of K_LUCK
   * bumps (seeded sites, shared; weights Gaussian in distance over L_LUCK, normalized so ξ has unit
   * variance), each field's amplitudes a_k its own, Ornstein–Uhlenbeck in its domain's frontier's
   * advance (renewed e-fold per Z_LUCK of it): writing here, iron there.
   */
  lucky() {
    const P = this.P, nL = this.nL;
    if (!this.luckW) {
      const r = stream(this.planet.seed, 'people:luck'), K = P.K_LUCK, site = new Float64Array(3 * K);
      for (let k = 0; k < K; k++) { const z = 2 * r.uniform() - 1, a = 2 * Math.PI * r.uniform(), s = Math.sqrt(1 - z * z); site[3 * k] = s * Math.cos(a); site[3 * k + 1] = s * Math.sin(a); site[3 * k + 2] = z; }
      const rL = stream(this.planet.seed, 'people:luck:L');
      this.luckF = [{ A: Float64Array.from({ length: K }, () => r.normal()), r, z: this.zc, zf: null, out: (this.luckC = new Float64Array(nL).fill(1)) },
        { A: Float64Array.from({ length: K }, () => rL.normal()), r: rL, z: this.zl, zf: null, out: (this.luckL = new Float64Array(nL).fill(1)) }];
      this.luckI = new Int16Array(6 * nL); this.luckW = new Float32Array(6 * nL);
      const g = this.planet.grid, d = new Float64Array(K), o = Array.from({ length: K }, (_, k) => k);
      for (let c = 0; c < nL; c++) {
        const i = this.cells[c], x = g.pos[3 * i], y = g.pos[3 * i + 1], z = g.pos[3 * i + 2];
        for (let k = 0; k < K; k++) d[k] = R * Math.acos(Math.max(-1, Math.min(1, x * site[3 * k] + y * site[3 * k + 1] + z * site[3 * k + 2])));
        o.sort((a, b) => d[a] - d[b]);
        let s2 = 0;
        for (let j = 0; j < 6; j++) { const w = Math.exp(-0.5 * (d[o[j]] / P.L_LUCK) ** 2) + 1e-6; this.luckI[6 * c + j] = o[j]; this.luckW[6 * c + j] = w; s2 += w * w; }
        for (let j = 0; j < 6; j++) this.luckW[6 * c + j] /= Math.sqrt(s2);
      }
    }
    const s = P.SIG_LUCK, I = this.luckI, W = this.luckW, Ntot = this.Ntot, halfS2 = 0.5 * s * s;
    for (const F of this.luckF) {
      // The domain's frontier's advance since the last step renews its amplitudes.
      let zf = 0;
      for (let c = 0; c < nL; c++) if (Ntot[c] > 0 && F.z[c] > zf) zf = F.z[c];
      const dz = F.zf === null ? 0 : Math.max(0, zf - F.zf);
      F.zf = F.zf === null ? zf : Math.max(F.zf, zf);
      const dirty = dz > 0 || !F.raw || F.sig !== s;
      if (dz > 0) {
        const e = Math.exp(-dz / P.Z_LUCK), q = Math.sqrt(1 - e * e), A = F.A;
        for (let k = 0; k < A.length; k++) A[k] = A[k] * e + q * F.r.normal();
      }
      const raw = F.raw || (F.raw = new Float64Array(nL)), out = F.out;
      if (dirty) {
        const A = F.A;
        for (let c = 0; c < nL; c++) {
          const o = 6 * c;
          const xi = A[I[o]] * W[o] + A[I[o + 1]] * W[o + 1] + A[I[o + 2]] * W[o + 2] + A[I[o + 3]] * W[o + 3] + A[I[o + 4]] * W[o + 4] + A[I[o + 5]] * W[o + 5];
          raw[c] = Math.exp(s * xi - halfS2);
        }
        F.sig = s;
      }
      let sw = 0, sn = 0;
      for (let c = 0; c < nL; c++) { const nc = Ntot[c]; if (nc > 0) { sw += nc * raw[c]; sn += nc; } }
      // Its mean over the world's people one at every step, so luck moves the ideas about and adds none.
      const k = sw > 0 ? sn / sw : 1;
      for (let c = 0; c < nL; c++) out[c] = raw[c] * k;
    }
  }

  // Connected bodies of cells that pass `ok`, by land and by crossings within `reach`.
  components(ok, reach) {
    const E = this.E, nL = this.nL, id = new Int32Array(nL).fill(-1);
    let count = 0;
    const stack = [];
    for (let c = 0; c < nL; c++) {
      if (id[c] >= 0 || !ok(c)) continue;
      id[c] = count; stack.push(c);
      while (stack.length) {
        const u = stack.pop();
        for (let o = E.off[u]; o < E.off[u + 1]; o++) {
          const d = E.nb[o];
          if (id[d] >= 0 || !ok(d)) continue;
          if (E.hop[o] && !(reach > 0 && Math.exp(-E.km[o] / reach) > 0.05)) continue;
          id[d] = count; stack.push(d);
        }
      }
      count++;
    }
    return { id, count };
  }

  farming(dt) {
    const P = this.P, H = this.H, E = this.E, nL = this.nL, f = this.f, pkg = this.pkg, Ntot = this.Ntot;
    const rt = this.routes && this.routes.active && this.routes.active.length ? this.routes : null;
    const zc = this.zc;
    // The best-suited package farmed here or next door.
    const bestNear = c => {
      let s = pkg[c] >= 0 ? this.suitHere(c) : 0;
      for (let o = E.off[c]; o < E.off[c + 1]; o++) { const d = E.nb[o]; if (pkg[d] >= 0 && f[d] > 0 && pkg[d] !== pkg[c]) s = Math.max(s, this.suit(pkg[d], c)); }
      return s;
    };
    // Origins: settled near foraging's ceiling, knowing enough, with domesticates (the seasonally dry
    // climates' annuals: after Blumler via Diamond, from memory), and no crops at hand that suit the
    // place: a package farmed here or next door suited s leaves 1 − s of the hazard (synthesis; the
    // crops of one climate didn't pre-empt another's own: rice and millet beside wheat).
    const zFarmLo = P.Z_FARM - 15 * P.W_FARM, invWFarm = 1 / P.W_FARM, invSigRef = 1 / P.SIG_REF;
    const hD = H.D, hAlive = H.alive, hArea = H.area, hB = H.b, hSigY = H.sigY, hTc = H.Tc;
    const tCold0 = P.T_COLD0, kCold = P.K_COLD, invWCold = 1 / P.W_COLD;
    for (let c = 0; c < nL; c++) {
      if (!(Ntot[c] > 0) || hD[c] <= 0 || !hAlive[c] || zc[c] < zFarmLo) continue;
      const Kf = hArea[c] * fastSig((hTc[c] - (tCold0 - kCold * zc[c])) * invWCold) * hB[c] * P.CAP_F;
      let haz = P.H_FARM * hD[c] * fastSig((zc[c] - P.Z_FARM) * invWFarm) * fastSig((Ntot[c] / (Kf > 1e-9 ? Kf : 1e-9) - P.SED) * 10) * fastExpNeg(hSigY[c] * invSigRef);
      if (!(haz * dt > 1e-9)) continue;
      haz *= (1 - bestNear(c)) ** 2;
      if (haz <= 0 || this.rng.uniform() > 1 - Math.exp(-haz * dt)) continue;
      const q = this.packages.length, clim = Float32Array.from(H.clim.subarray(4 * c, 4 * c + 4));
      let zk = 0; for (let k = 1; k < 14; k++) if (H.zv[14 * c + k] > H.zv[14 * c + zk]) zk = k;
      let mg = this.mega[c];
      for (let o = E.off[c]; o < E.off[c + 1]; o++) if (!E.hop[o]) mg = Math.max(mg, this.mega[E.nb[o]]);
      const anim = Math.min(1, mg / P.MG_REF);
      this.packages.push({ c, t: this.t, lat: H.lat[c], lon: H.lon[c], clim, zone: ZN[zk], anim, pad: H.padS[c] });
      pkg[c] = q; this.pkgT[c] = this.t; f[c] = Math.max(f[c], 0.01 * H.arable[c] + 1e-4);
      this.tame(c, anim);
      this.event('farming', `farming begins (package ${q}) at ${deg(H.lat[c]).toFixed(0)}°, ${deg(H.lon[c]).toFixed(0)}° in ${this.packages[q].zone} (z ${zc[c].toFixed(2)})`);
    }
    // Spread and growth within cells. Fields no one works go back to the wild over T_WILD (they
    // had stood as they were: the fields outlasted the sea after Earth emptied).
    const f0 = this.f0 && this.f0.length === nL ? this.f0 : (this.f0 = new Float32Array(nL));
    const p0 = this.p0 && this.p0.length === nL ? this.p0 : (this.p0 = new Int16Array(nL));
    f0.set(f); p0.set(pkg);
    const wild = Math.exp(-dt / P.T_WILD), zIndLo = P.Z_IND - 10, eBase = Math.exp(Math.min(50, P.R_ADOPT * dt));
    const take = s => Math.min(1, s * (1 + P.S_HALF) / (s + P.S_HALF));
    const srBuf = this.fSr || (this.fSr = new Float64Array(nL));
    for (let c = 0; c < nL; c++) srBuf[c] = Ntot[c] > 0 ? this.seaReach(zc[c]) : 0;
    // Aggregate each market's trade-partner package weights by distinct package once per step (typically 1-3 unique vs 12).
    let mpOff = null, mpPkg = null, mpW = null, rtMo = null, tauAg = 0, tauDiff = 0;
    if (rt) {
      const nm = rt.nm, K = rt.C.K_PART, rpk = rt.part.k, rpw = rt.part.w, rmPkg = rt.mPkg, rmFd = rt.mFd, rmA = rt.mA;
      rtMo = rt.marketOf; tauAg = rt.C.TAU_AG; tauDiff = rt.C.TAU_IND - tauAg;
      mpOff = sized(this, 'fMpOff', Int32Array, nm + 1);
      mpPkg = sized(this, 'fMpPkg', Int32Array, nm * K);
      mpW = sized(this, 'fMpW', Float64Array, nm * K);
      let cur = 0;
      for (let k = 0; k < nm; k++) {
        mpOff[k] = cur;
        const baseK = k * K, start = cur;
        for (let q = 0; q < K; q++) {
          const j = rpk[baseK + q];
          if (j < 0) break;
          const qj = rmPkg[j];
          if (qj < 0) continue;
          const wj = P.C_TRADE_PKG * rpw[baseK + q] * rmFd[j] / (rmA[j] > 1e-9 ? rmA[j] : 1e-9);
          let found = -1;
          for (let i = start; i < cur; i++) if (mpPkg[i] === qj) { found = i; break; }
          if (found >= 0) mpW[found] += wj;
          else { mpPkg[cur] = qj; mpW[cur] = wj; cur++; }
        }
      }
      mpOff[nm] = cur;
    }
    const offE = E.off, nbE = E.nb, hopE = E.hop, kmE = E.km, slopeE = E.slope;
    const indArr = this.ind, lift = this.lift || 0, rewild1 = 1 - this.rewild, hHot = H.hot, hSod = H.sod, solArr = this.sol;
    for (let c = 0; c < nL; c++) {
      let zk = zc[c];
      if (!(Ntot[c] > 0)) {
        zk = 0;
        for (let o = offE[c], oe = offE[c + 1]; o < oe; o++) { const d = nbE[o]; if (!hopE[o] && f0[d] > 0 && Ntot[d] > 0 && zc[d] > zk) zk = zc[d]; }
        if (!(zk > 0)) { if (f[c] > 0) f[c] *= wild; continue; }
      }
      const know = fastSig((zk - (P.Z_FARM - 0.5)) * 4);
      const pc0 = p0[c];
      let s0 = pc0 >= 0 ? this.suitHere(c) : 0, bestQ = -1, bestIn = 0, rate = 0;
      if (know > 1e-3) {
        for (let o = offE[c], oe = offE[c + 1]; o < oe; o++) {
          const d = nbE[o], pd = p0[d];
          if (pd < 0 || !(f0[d] > 0) || pd === pc0) continue;
          const s = this.suit(pd, c);
          if (!(s > s0)) continue;
          const w = (hopE[o] ? (srBuf[d] > 0 ? 0.3 * fastExpNeg(kmE[o] / srBuf[d]) : 0) : slopeE[o]) * f0[d] * (s - s0);
          rate += w; if (w > bestIn) { bestIn = w; bestQ = pd; }
        }
        if (rt && f0[c] > 0) {
          const tu = tauAg + tauDiff * indArr[c], k = rtMo[c];
          for (let i = mpOff[k], ie = mpOff[k + 1]; i < ie; i++) {
            const qj = mpPkg[i];
            if (qj === pc0) continue;
            const s = this.suit(qj, c);
            if (!(s > s0)) continue;
            const w = tu * mpW[i] * (s - s0);
            rate += w; if (w > bestIn) { bestIn = w; bestQ = qj; }
          }
        }
      }
      const pace = zk > zIndLo ? 1 + (softMin(this.speed(zk) / P.V0, P.IND_PACE, 4) - 1) * fastSig((zk - P.Z_IND) * 2) : 1;
      if (bestQ >= 0 && this.rng.uniform() < 1 - fastExpNeg(P.C_PKG * know * rate * pace * dt)) { pkg[c] = bestQ; this.pkgT[c] = this.t; s0 = this.suit(bestQ, c); this.tame(c, this.packages[bestQ].anim || 0); }
      if (pkg[c] < 0) continue;
      const sod = 1 - P.SOD * hSod[c] * (1 - indArr[c] * lift);
      const tgt = Math.min(this.arableOf(c) * sod * take(s0) * rewild1 * (1 - hHot[c]), 1 - solArr[c]);
      let seedIn = 0;
      if (f0[c] < tgt && know > 1e-3) {
        const pc = pkg[c], fc0 = f0[c];
        for (let o = offE[c], oe = offE[c + 1]; o < oe; o++) {
          const d = nbE[o];
          if (pkg[d] !== pc || !(f0[d] > fc0)) continue;
          seedIn += (hopE[o] ? (srBuf[d] > 0 ? 0.3 * fastExpNeg(kmE[o] / srBuf[d]) : 0) : slopeE[o]) * (f0[d] - fc0);
        }
      }
      const fs = Math.max(f0[c], Math.min(tgt, f0[c] + P.C_FARM * know * s0 * seedIn * pace * dt));
      const e = pace === 1 ? eBase : Math.exp(Math.min(50, P.R_ADOPT * Math.min(pace, P.CLEAR_PACE) * dt));
      f[c] = tgt > 1e-9 ? (fs > 0 ? tgt * fs * e / (tgt + fs * (e - 1)) : 0) : fs / e;
    }
    const a0 = this.a0 || (this.a0 = new Float64Array(nL));
    a0.set(this.anim);
    const animK = this.fAnimK || (this.fAnimK = new Float64Array(nL));
    const herdM = this.herdM, habA = H.habA, herdH = H.herd, invDHerd = 1 / P.D_HERD, invKKeep = 1 / P.K_KEEP;
    for (let c = 0; c < nL; c++) {
      if (a0[c] > 0 && Ntot[c] > 0) {
        const r = (f0[c] + herdH[c] * invDHerd) * invKKeep;
        animK[c] = herdM[c] * habA[c] * (r < 1 ? r : 1);
      } else animK[c] = 0;
    }
    for (let c = 0; c < nL; c++) {
      if (!hAlive[c]) continue;
      const ac0 = a0[c];
      let zk = Ntot[c] > 0 ? zc[c] : 0, gap = 0, W = 0;
      for (let o = offE[c], oe = offE[c + 1]; o < oe; o++) {
        const d = nbE[o];
        if (!(a0[d] > ac0) || !(Ntot[d] > 0)) continue;
        const kd = animK[d];
        if (!(kd > 0)) continue;
        const e = kd * (hopE[o] ? (srBuf[d] > 0 ? 0.3 * fastExpNeg(kmE[o] / srBuf[d]) : 0) : slopeE[o]);
        if (!(e > 0)) continue;
        gap += e * (a0[d] - ac0); W += e;
        if (!(Ntot[c] > 0) && zc[d] > zk) zk = zc[d];
      }
      if (!(W > 0)) continue;
      const know = fastSig((zk - (P.Z_FARM - 0.5)) * 4);
      if (know < 1e-3) continue;
      const pace = zk > zIndLo ? 1 + (softMin(this.speed(zk) / P.V0, P.IND_PACE, 4) - 1) * fastSig((zk - P.Z_IND) * 2) : 1;
      this.tame(c, ac0 + (1 - fastExpNeg(P.C_ANIM * know * pace * W * dt)) * gap / W);
    }
  }
  /** Animals reach cell c (a share `a` of a full set of domesticates): its herd starts from A_SEED of what the land keeps. */
  tame(c, a) {
    if (!(a > this.anim[c])) return;
    this.anim[c] = a;
    if (this.herdM[c] < this.P.A_SEED) this.herdM[c] = this.P.A_SEED;
  }

  // Tillage's erosion (mm/yr) on the farmed share, by the slope, falling as conservation comes with
  // knowledge; the soil stepped by the planet (cached: here; live: the planet's regolith).
  soilStep(dt) {
    const P = this.P, H = this.H, nL = this.nL, zc = this.zc, Ef = this.Ef;
    const dF = this.dField, fP = this.fPrev || (this.fPrev = new Float32Array(nL)), eR = Math.exp(-dt / P.T_REFILL), eR1 = P.T_REFILL * (1 - eR);
    const fArr = this.f, slope = H.slope, sfp = H.sfp, area = H.area, irrPot = H.irrPot, padPot = H.padPot, terrPot = H.terrPot;
    const phiFP = H.phiFP, phiPad = H.phiPad, phi = H.phi, habA = H.habA, anim = this.anim, herdM = this.herdM;
    const wkT = this.wk.T, wkC = this.wk.C, wkP = this.wk.P, pkg = this.pkg, pkgs = this.packages;
    const ind = this.ind, zl = this.zl, econOn = this.econ.on, medF = this.medF || 0, lift = this.lift || 0;
    const zMod = P.Z_MOD, invWMod = 1 / P.W_MOD, manure = P.MANURE, wTerr = P.W_TERR, wCanal = P.W_CANAL, wPaddy = P.W_PADDY;
    const eTillInvS = P.E_TILL / P.S_REF, invZCons = 1 / P.Z_CONS, zFarm = P.Z_FARM, terrEro = P.TERR_ERO, sdr = P.SDR;
    const Eo = this.Eout || (this.Eout = new Float64Array(nL));
    for (let c = 0; c < nL; c++) {
      const f = fArr[c];
      if (!(f > 0)) { Ef[c] = 0; Eo[c] = 0; dF[c] *= eR; fP[c] = 0; continue; }
      const g = f < 1 ? (1 - f) * Math.log(1 - f) + f : 1;
      const ac = area[c], s = sfp[c], f1 = f < s ? f : s, rem1 = f > s ? f - s : 0;
      const ip = irrPot[c], wcc = wkC[c], wat = wcc > 0 && ip > 0 ? ip * Math.min(1, wcc / (wCanal * ac * ip)) : 0;
      const f2 = rem1 < wat ? rem1 : wat, rem2 = rem1 > f2 ? rem1 - f2 : 0;
      const pq = pkg[c], pr = pq >= 0 && padPot[c] > 0 ? padPot[c] * (pkgs[pq].pad || 0) : 0;
      const pad = pr > 0 && wkP[c] > 0 ? pr * Math.min(1, wkP[c] / (wPaddy * ac * pr)) : 0;
      const f3 = rem2 < pad ? rem2 : pad, f4 = rem2 > f3 ? rem2 - f3 : 0;
      const modC = econOn ? medF * fastSig((zl[c] - zMod) * invWMod) : 0;
      const xFert = lift > 0 ? (ind[c] > modC ? ind[c] : modC) * lift : 0;
      const mAn = anim[c] > 0 ? manure * anim[c] * herdM[c] * habA[c] : 0;
      const qFP = phiFP[c] + (1 - phiFP[c]) * mAn, qPd = phiPad[c] + (1 - phiPad[c]) * mAn, qUp = phi[c] + (1 - phi[c]) * mAn;
      const crop = (f1 + f2) * (qFP + (1 - qFP) * xFert) + f3 * (qPd + (1 - qPd) * xFert) + f4 * (qUp + (1 - qUp) * xFert);
      const bT = wkT[c] > 0 && terrPot[c] > 0 ? Math.min(1, wkT[c] / (wTerr * ac * terrPot[c])) : 0;
      const ef = eTillInvS * slope[c] * g * fastExpNeg(Math.max(0, zc[c] - zFarm) * invZCons) * crop / f * (1 - terrEro * bT);
      Ef[c] = ef; Eo[c] = sdr * ef;
      if (f > fP[c] && fP[c] > 0) dF[c] *= fP[c] / f;
      const q = 1e-3 * ef / f * (1 - f);
      dF[c] = dF[c] * eR + q * eR1;
      fP[c] = f;
    }
    this.env.soil(dt, Eo);
  }

  industry(dt) {
    const P = this.P, E = this.E, nL = this.nL, ind = this.ind, zc = this.zc;
    if (!this.flags.industry) {
      // A hazard where knowledge (production's, and learning's: the upper tail), a dense farming people
      // (its labour and markets: RHO_IND a km²) and coal and ore all suffice (each a logistic, not a gate; by the farmed share alone, it had
      // begun on the Arctic's thin fields).
      for (let c = 0; c < nL; c++) {
        if (!(this.Ntot[c] > 0) || zc[c] < P.Z_IND - 1) continue;
        const haz = P.H_IND * sig((zc[c] - P.Z_IND) / P.W_IND) * sig((this.zl[c] - P.Z_UP) / P.W_UP) * sig(this.f[c] > 0 ? (this.Ntot[c] / this.H.area[c] - P.RHO_IND) / (0.3 * P.RHO_IND) : -50) * sig(this.coalReach[c] - P.COAL_MIN) * sig((this.oreReach[c] - P.ORE_MIN) / 0.15);
        if (this.rng.uniform() > 1 - Math.exp(-haz * dt)) continue;
        ind[c] = 0.01; this.flags.industry = true;
        // The first works: fixed capital at its Solow balance for the cell's workers, and the
        // fossil capacity to run it.
        const ec = this.econ, Lh = this.lfp[c] * this.Ntot[c] * ind[c], A = P.A_I0 * ex(P.THETA_I * (zc[c] - P.Z_IND));
        ec.on = true;
        ec.Kf = Math.pow(saveRate(P) * A / P.DELTA_F, 1 / (1 - P.ALPHA)) * Lh;
        const Y = A * Math.pow(ec.Kf, P.ALPHA) * Math.pow(Lh, 1 - P.ALPHA);
        ec.Ke[0] = 1.2 * P.E_SUB * Y / P.R_EF0;
        this.wi.F[c] = ec.Kf; this.wi.P[c] = ec.Ke[0];
        this.event('industry', `industry begins at ${deg(this.H.lat[c]).toFixed(0)}°, ${deg(this.H.lon[c]).toFixed(0)}° (z ${zc[c].toFixed(2)}, learning ${this.zl[c].toFixed(2)}, elite ${(100 * this.classes.eP[c]).toFixed(1)}%, coal within reach ${this.coalReach[c].toFixed(0)} Pg C, ore ${this.oreReach[c].toFixed(1)}× the land's)`);
        break;
      }
      return;
    }
    const i0 = Float32Array.from(ind);
    for (let c = 0; c < nL; c++) {
      if (!(this.Ntot[c] > 0)) continue;
      let v = i0[c] > 0 ? P.R_IND * i0[c] * (1 - i0[c]) : 0;
      const know = sig((zc[c] - (P.Z_IND - 1)) / 0.25);
      if (know > 1e-3) for (let o = E.off[c]; o < E.off[c + 1]; o++) {
        const d = E.nb[o];
        if (i0[d] > i0[c]) v += P.C_IND * know * (E.hop[o] ? 0.5 * Math.exp(-E.km[o] / Math.max(this.seaReach(zc[d]), 1e-9)) : 1) * (i0[d] - i0[c]) * softMin(this.speed(zc[c]) / P.V0, P.IND_PACE, 4) * this.apart(c, d);
      }
      ind[c] = Math.min(1, i0[c] + v * dt);
    }
  }

  // Merges, extinctions, splits (every CHECK years).
  record(dt) {
    const P = this.P, nL = this.nL, E = this.econ, H = this.H;
    // The effective number of peoples (src/engine/peoples.js, `count`), every 2 kyr, every 25 years past industry.
    if (this.tCount == null || this.t - this.tCount >= (E.on ? P.DT_PLACES : 2000)) { this.ids.count(); this.tCount = this.t; }
    for (let c = 0; c < nL; c++) if (!this.reached[c] && this.Ntot[c] >= P.N_MIN * H.area[c]) this.reached[c] = 1;
    let minds = 0, people = 0, farm = 0, indp = 0, zmax = 0, soilF = 0, farmA = 0;
    for (let c = 0; c < nL; c++) {
      const y = this.Ntot[c] > 0 ? this.Out[c] / this.Ntot[c] : 0;
      minds += softMin(Math.pow(Math.max(y, 1e-3), P.RHO_R), P.S_R_MAX, 4) * this.Ntot[c];
      people += this.Ntot[c]; farm += this.Ntot[c] * this.f[c]; indp += this.Ntot[c] * this.ind[c];
      if (this.f[c] > 0) { const a = H.area[c] * this.f[c]; soilF += a * this.fieldSoil(c); farmA += a; }
    }
    if (E.on) minds += E.AIr;
    // The people tip where their mean knowledge passes 1 (the loop's low branch gone).
    let zs = 0, best = 0;
    for (let c = 0; c < nL; c++) if (this.Ntot[c] > 0) { zs += this.Ntot[c] * this.zc[c]; if (this.zc[c] > zmax) { zmax = this.zc[c]; best = c; } }
    this.zbar = people > 0 ? zs / people : 0;
    if (this.tTip === null && this.zbar > 1) {
      this.tTip = this.t; this.flags.tipped = true;
      this.event('tip', `the people tip: mean knowledge past 1 (${people.toFixed(0)} people, contact ${this.reachL(0).toFixed(0)} km at none, frontier at ${deg(this.H.lat[best]).toFixed(0)}°, ${deg(this.H.lon[best]).toFixed(0)}°)`);
    }
    const earth = people;
    if (this.t6 === null && earth >= 6e9) this.t6 = this.t;
    people += this.space;
    const y = earth > 0 ? this.O / earth : 0, F = this.flags;
    const once = (k, cond, text) => { if (!F[k] && cond) { F[k] = true; this.event(k, typeof text === 'function' ? text() : text); } };
    once('transition', y > 2 && people > 1e8, () => `income passes twice subsistence: the demographic transition (${(people / 1e9).toFixed(2)} billion)`);
    if (E.on) {
      F.peakFos = Math.max(F.peakFos || 0, E.Ef);
      once('peak', F.peakFos > 1e11 && E.Ef < 0.9 * F.peakFos, () => `fossil carbon's peak passed (${(F.peakFos / 1e12).toFixed(1)} TW; ${this.emitted.toFixed(0)} Pg C burned, ${E.S.toFixed(0)} left)`);
      once('renewables', E.Er > E.Ef && E.Er > 1e11, () => `renewables pass fossil carbon (${(E.Er / 1e12).toFixed(1)} TW)`);
      if (F.present && !this.ending) this.drawEnding();
      once('present', E.beta >= 0.15, () => `early takeoff (β_c 0.15; effective compute ${E.x.toFixed(2)} orders from 20%'s, compute ${E.Kc.toExponential(2)} sy): ${(this.t - (this.events.find(e => e.kind === 'industry') || { t: this.t }).t).toFixed(0)} yr after industry, ${(people / 1e9).toFixed(2)} billion people, ${((E.Ef + E.Er + E.Eu) / 1e12).toFixed(1)} TW (fossil ${(100 * E.Ef / Math.max(1, E.Ef + E.Er + E.Eu)).toFixed(0)}%), ${this.emitted.toFixed(0)} Pg C burned, CO₂ ${this.co2.toFixed(0)} ppm; ${(E.Y / people).toFixed(1)} sy of goods a person, K/Y ${(E.Kf / E.Y).toFixed(2)}, output at ${(100 * E.avail).toFixed(0)}% of its factors', famine ${(1000 * (this.famine / Math.max(1, people))).toFixed(2)}‰/yr; AI's leader ${this.race ? `${this.race.margin.toFixed(1)} yr ahead, ${this.race.near} within a year, closure ${(100 * this.race.closure).toFixed(0)}%` : '–'} (Earth's now: ~265 yr, 8.2, ~19 TW at ~80%, ~500 Pg C, ~425 ppm, ~20–25 sy, K/Y ~3–4; from memory)`);
      once('robots', E.Ap > P.PHI * E.Lh && E.Lh > 0, () => `robots' work passes people's physical work (β_p ${E.betaP.toFixed(2)}, ${E.bodies.toExponential(2)} bodies)`);
      once('compute', E.AAI > E.Lh && E.Lh > 0, () => `AI's labour passes people's (β ${E.beta.toFixed(2)}, ${(people / 1e9).toFixed(2)} billion people)`);
      once('fusion', E.Eu > E.Er && E.Eu > 1e11, () => `fusion passes renewables (${(E.Eu / 1e12).toFixed(0)} TW)`);
      once('sun', E.capR > 0 && E.Er >= 0.5 * E.capR, () => `solar farms on half the land they may cover (${(E.Er / 1e12).toFixed(0)} TW, ${(100 * this.solarShare()).toFixed(0)}% of the land)`);
      once('cap', E.Eu + E.Ef >= 0.9 * E.capU, () => `fossil carbon and fusion near Earth's heat budget (${(E.capU / AREA_M2).toFixed(1)} W/m², ${(E.capU / AREA_M2 / P.B_EBM).toFixed(1)} K before feedbacks)`);
      once('space', E.Es > E.Ef + E.Er + E.Eu && E.Es > 1e11, () => `off-world energy passes Earth's (${(E.Es / 1e12).toFixed(0)} TW)`);
      // The swarm's material, and the probes it sends.
      const ms = this.minedShares(), share = (E.Es || 0) / P.L_SUN;
      once('belt', ms.belt > 0.9, () => `the belt is nine-tenths mined (the swarm ${(100 * share).toPrecision(2)}% of the Sun)`);
      const quarry = quarryName(this.sys);
      once('mercury', ms.merc > 0.01, () => `${quarry} is taken apart for the swarm (${(100 * share).toPrecision(2)}% of the Sun)`);
      once('mercuryGone', ms.merc > 0.99, () => `${quarry} is gone (the swarm ${(100 * share).toPrecision(2)}% of the Sun, ${this.space > 0 ? `${(this.space / 1e9).toPrecision(3)} billion people off-planet` : 'no people off-planet'})`);
      if (this.probeT === null && share >= P.F_PROBE) { this.probeT = this.t; this.event('stars', `probes leave for the stars at ${P.V_PROBE}c (the swarm ${(100 * share).toPrecision(2)}% of the Sun)`); }
      once('disempowered', this.dis > 0.5, () => `people hold less than half the control (${(earth / 1e9).toFixed(2)} billion people)`);
      once('fossil', E.S <= 1e-6, () => `the fossil carbon is spent (${this.emitted.toFixed(0)} Pg C)`);
      F.peakCO2 = Math.max(F.peakCO2 || 0, this.co2);
      once('restored', F.peakCO2 > 350 && this.co2 < 300, () => `CO₂ drawn back below 300 ppm (${this.removed.toFixed(0)} Pg C taken back)`);
    }
    once('runaway', this.env.live ? this.boiled > 0 : this.Ft > P.F_RUN, () => `the runaway greenhouse: forcing ${this.Ft.toFixed(0)} W/m² (the oceans begin to boil away)`);
    once('boiled', this.boiled > 0.99, () => `the oceans are gone`);
    once('exodus', this.space > earth && this.space > 1e6, () => `more people off-planet than on Earth (${(this.space / 1e9).toFixed(2)} billion)`);
    once('trillion', this.space > 1e12, () => `a trillion people off-planet (growth ${(100 * this.fert).toFixed(2)}%/yr past replacement)`);
    once('emptied', F.present && earth < 1e4, () => `Earth is empty of people (${(this.space / 1e9).toFixed(2)} billion off-planet)`);
    once('extinct', F.present && people < 1e4, () => `the last people die`);
    const h = this.history;
    h.push({ t: this.t, dt, people, minds, O: this.O, food: this.food, zmax, peoples: this.ids.nPeoples, states: this.pol.nStates, stTop: this.pol.topShare, stHeld: people > 0 ? this.pol.heldN / people : 0, farm: earth > 0 ? farm / earth : 0, ind: earth > 0 ? indp / earth : 0,
      Y: E.Y, Kf: E.Kf, Kc: E.Kc, Kq: E.Kq, Kr: E.Kr, AI: E.AAI, x: E.x, ze: E.z, za: E.za, Ap: E.Ap, margin: this.race ? this.race.margin : null, near: this.race ? this.race.near : 0, beta: E.beta, betaP: E.betaP, avail: E.avail, Ef: E.Ef, Er: E.Er, Eu: E.Eu, Emat: E.Emat, Ecomp: E.Ecomp,
      energy: E.Ef + E.Er + E.Eu + (E.Es || 0), Es: E.Es || 0, co2: this.co2, earth, space: this.space, fert: this.fert, room: this.room, hab: this.hab, mined: this.mined, flow: this.flow, ApE: E.ApE || 0, hE: this.hE, boiled: this.boiled, dis: this.dis, sA: E.sA || 0, geo: this.forcing.geo, removed: this.removed, Ft: this.Ft, fossil: E.S, X: E.X, heat: this.forcing.heat, aer: this.forcing.aer,
      soil: farmA > 0 ? soilF / farmA : 0, farmA, famine: earth > 0 ? this.famine / earth : 0, pDeaths: this.disD, nPath: this.pathogens.circulating() });
    // The dial runs out where the minds double in under a day over the last few steps (one step's
    // blip isn't it); for T_FINE years after, a step is at most a year, so the ending resolves.
    const n = h.length;
    if (!F.dial && n >= 3) {
      const k = Math.max(0, n - 6), g = Math.log(h[n - 1].minds / h[k].minds) / Math.max(h[n - 1].t - h[k].t, 1e-12);
      if (g > 0 && Math.log(2) / g < 1 / 365.25) { F.dial = true; this.dialAt = this.t; this.dtCap = 1; const ind = this.events.find(e => e.kind === 'industry'); this.event('dial', `the minds double in under a day: the dial runs out (${ind ? `${(this.t - ind.t).toFixed(1)} yr after industry, ` : ''}${this.t6 !== null ? `${(this.t - this.t6).toFixed(1)} after the people passed 6 billion, ` : ''}${(h[n - 1].earth / 1e9).toFixed(2)} billion people; Earth's late 2027: ~268 yr after 1760, ~29 after 1999's 6 billion, ~8.3)`); }
    }
    if (F.dial && this.dtCap && this.t - this.dialAt > P.T_FINE) this.dtCap = null;
  }

  /** The next step: from the knowledge's pace and the minds' doubling, at most twice the last. */
  nextDt() {
    const P = this.P, h = this.history, n = h.length;
    let grow = 0;
    if (n >= 2 && h[n - 1].minds > 0 && h[n - 2].minds > 0) grow = Math.log(h[n - 1].minds / h[n - 2].minds) / h[n - 1].dt;
    const last = n ? h[n - 1].dt : P.DT_MAX / 2;
    return Math.max(P.DT_MIN, Math.min(this.flags.present ? P.DT_ECON : this.flags.tipped ? P.DT_MAX : P.DT_EARLY, P.DZ_MAX / Math.max(this.lastRate, 1e-12), grow > 0 ? 0.05 / grow : Infinity, 2 * last, this.dtCap || Infinity));
  }

  /** The follow dial's rate of change (/yr; `paceOf`). */
  pace() { return paceOf(this.history, this.flags.present); }

  /** The write-back on the people's grid (src/engine/peoplelink.js): each cell's farmed share, tillage's erosion, the wells' draw on the aquifer (mm/yr) and the canals' on the rivers (m³/s). */
  writeBack(out = null) {
    const n = this.planet.grid.n, area = this.planet.grid.area;
    if (!out) out = { f: new Float32Array(n), Ef: new Float32Array(n), s: new Float32Array(n), x: new Float32Array(n), m: new Float32Array(n), w: new Float32Array(n), q: new Float32Array(n) };
    out.f.fill(0); out.Ef.fill(0); out.s.fill(0); out.x.fill(0); out.m.fill(1); out.w.fill(0); out.q.fill(0);
    for (let c = 0; c < this.nL; c++) out.m[this.cells[c]] = this.mega[c];   // large game's share left (the cover's browsing, src/engine/vegetation.js)
    let any = false;
    for (let c = 0; c < this.nL; c++) {
      const i = this.cells[c]; out.f[i] = this.cropped(c); out.Ef[i] = this.Ef[c]; out.s[i] = this.sol[c]; out.w[i] = this.wDraw[c]; out.q[i] = this.qDraw ? this.qDraw[c] : 0;
      // Where coal's sulfate is lifted, per unit area: industry's workers (src/engine/peoplelink.js carries it).
      const w = this.Ntot[c] * this.ind[c];
      if (w > 0) { out.x[i] = w / area[i]; any = true; }
    }
    if (!any) for (let c = 0; c < this.nL; c++) if (this.wi.F[c] > 0) out.x[this.cells[c]] = this.wi.F[c] / area[this.cells[c]];   // an empty Earth's machines: where its factories stand
    const X = this.X;
    for (let k = 0; k < X.cells.length; k++) out.s[X.cells[k]] = X.sol[k];
    return out;
  }

  /**
   * Where the cities are and who feeds them, every DT_PLACES years (synthesis; docs/MODEL.md). Each farming cell's urban share u
   * (U_SPEND of its land elites' take once it farms, Cantillon's landlords spending their rents in the towns,
   * src/engine/classes.js `take`; rising to U_IND with industry) of its food goes to the cities it is drawn
   * to (`foodshed`); `feed` moves it each step, and the people follow it by the spread. A city's
   * people are the share of its cell's food that came in (`cityShare`). With G_CITY > 1 the largest
   * grow at the others' expense (agglomeration; standard in spirit, Zipf's law the outcome).
   */
  places() {
    const P = this.P, H = this.H, nL = this.nL;
    if (!this.city) {
      this.site = Float64Array.from(H.coast, (co, c) => 1 + P.SITE_COAST * co + P.SITE_RIVER * H.river[c]);
      this.city = new Float64Array(nL); this.uShare = new Float64Array(nL);
      this.cityShare = new Float64Array(nL); this.imp = new Float64Array(nL);
      this.tPlaces = null;
    }
    const S = this.city, u = this.uShare, Ntot = this.Ntot;
    this.tPlaces = this.t;
    for (let c = 0; c < nL; c++) {
      const ua = this.f[c] > 0 ? P.U_SPEND * this.classes.take[c] : 0;
      u[c] = H.alive[c] ? Math.min(1, ua + (P.U_IND - ua) * this.ind[c]) : 0;
      S[c] = Ntot[c] * this.cityShare[c];
    }
    if (this.routes) this.foodshed(this.routes);
  }

  /**
   * The cities' foodsheds (`places`): of each farming cell's cities' food, 1 − N_CITY goes over its
   * catchment by the local routes (Routes.catch), each city drawing as its site (ports, rivers) ×
   * its density^G_CITY × e^{−cost/(K_CITY reach)}, and N_CITY to the K_NATION largest cities over the
   * markets' routes, as their density^G_NATION × e^{−cost/(K_NAT reach)}, reach the trade's at the
   * cell's knowledge (Routes.reach) and the cost by sail or steam by industry's share; of each,
   * e^{−cost/(K_LOSS reach)} arrives. Into `dlv` (per catchment entry) and `dlvN` (per cell and
   * city), and the long ones' flows for the routes' drawing (Routes.feedFlows).
   */
  foodshed(rt) {
    const P = this.P, H = this.H, nL = this.nL, S = this.city, site = this.site, A = H.area, zc = this.zc, ind = this.ind, u = this.uShare;
    const { off, idx, cS, cI } = rt.catch, K = P.K_NATION;
    const Wt = this.wbuf || (this.wbuf = new Float64Array(nL));
    const s0Pow = Math.pow(P.S0_CITY, P.G_CITY);
    for (let c = 0; c < nL; c++) Wt[c] = H.alive[c] ? site[c] * (S[c] > 0 ? Math.pow(S[c] / A[c] + P.S0_CITY, P.G_CITY) : s0Pow) : 0;
    // The K largest by weight, ties in their order (a stable sort's first K), by insertion.
    const tb = this.topBuf && this.topBuf.length === K ? this.topBuf : (this.topBuf = new Int32Array(K));
    let nt = 0;
    for (let c = 0; c < nL; c++) {
      if (!H.alive[c]) continue;
      const w = Wt[c];
      if (nt === K && !(w > Wt[tb[nt - 1]])) continue;
      let i = nt < K ? nt++ : nt - 1;
      while (i > 0 && w > Wt[tb[i - 1]]) { tb[i] = tb[i - 1]; i--; }
      tb[i] = c;
    }
    const top = Array.from(tb.subarray(0, nt));
    this.top = Int32Array.from(top);
    const Wn = top.map(c => site[c] * Math.pow(S[c] / A[c] + P.S0_CITY, P.G_NATION));
    const dl = this.dlv && this.dlv.length === idx.length ? this.dlv : (this.dlv = new Float32Array(idx.length));
    const dn = this.dlvN && this.dlvN.length === nL * K ? this.dlvN : (this.dlvN = new Float32Array(nL * K));
    const dP = this.dlvP || (this.dlvP = new Float32Array(nL * KPOL)), cP = this.capP || (this.capP = new Int32Array(nL * KPOL)), kP = this.kP || (this.kP = new Int32Array(nL * KPOL)), pol = this.pol;
    const tP = this.tribP || (this.tribP = new Float32Array(nL)), tC = this.tribC || (this.tribC = new Int32Array(nL)), kT = this.tribKk || (this.tribKk = new Int32Array(nL));
    dl.fill(0); dn.fill(0); dP.fill(0); cP.fill(-1); kP.fill(-1); tP.fill(0); tC.fill(-1); kT.fill(-1);
    const mo = rt.marketOf, nTop = top.length, cost = new Float64Array(nTop), wk = new Float64Array(nTop), far = new Map();
    const topMo = new Int32Array(nTop), topInd = new Float64Array(nTop), topNv = new Float64Array(nTop);
    const nv = this.navBuf || (this.navBuf = new Float64Array(nL));
    for (let c = 0; c < nL; c++) nv[c] = zc ? this.nav(zc[c]) : 0;
    for (let k = 0; k < nTop; k++) { const c = top[k]; topMo[k] = mo[c]; topInd[k] = ind[c]; topNv[k] = nv[c]; }
    const RS = rt.R ? rt.R.S : null, RO = rt.oc ? rt.oc.R : null, RI = rt.st ? rt.st.R : null, nm = rt.nm, nuMin = rt.C ? rt.C.NU_MIN : 1e-4, rho = rt.rho, rhoDraw = rt.rhoDraw;
    const cost2 = this.cost2 || (this.cost2 = new Float64Array(rt.C.M_CATCH + 1));
    for (let d = 0; d < nL; d++) {
      if (!(u[d] > 0)) continue;
      const r = rt.reach(zc ? zc[d] : 0), ll = P.K_LOSS * r, invLL = 1 / ll, cutLL = 16 * ll;
      const denomNat = P.C_NAT0 + P.K_NAT * r, invNat = 1 / denomNat, cutNat = 16 * denomNat;
      const s = ind[d], md = mo[d], nd = nv[d], rowMd = md * nm;
      // The country's scale: to the largest cities over the markets' routes (needed only for the stateless share 1 - h > 0).
      const h = pol.held(d);
      let Zn = 0;
      if (h < 1) {
        for (let k = 0; k < nTop; k++) {
          const mc = topMo[k], v = nd > topNv[k] ? nd : topNv[k], sc = s > topInd[k] ? s : topInd[k];
          let x = 0;
          if (md !== mc) {
            if (RS) {
              const idxM = rowMd + mc;
              if (v <= nuMin && sc <= 1e-6) x = RS[idxM];
              else {
                let lb = RS[idxM];
                if (v > nuMin && RO && RO[idxM] < lb) lb = RO[idxM];
                if (sc > 1e-6 && RI && RI[idxM] < lb) lb = RI[idxM];
                x = lb >= cutNat ? lb : rt.between(md, mc, v, sc, ll);
              }
            } else x = rt.between(md, mc, v, sc, ll);
          }
          cost[k] = x;
          if (x < cutNat) { const w = Wn[k] * fastExpNeg(x * invNat); wk[k] = w; Zn += w; } else wk[k] = 0;
        }
      }
      // A state's share of it to its capitals (src/engine/polities.js), what it administers as tax and the
      // rest as its vassals' tribute (Polities.take: one flow), the rest of the vassals' share kept in the
      // region; the stateless share to the largest cities. A herders' state's tribute (Polities.tribT) is
      // its share of what the place's administrators take, to its camp.
      const nat = Zn > 0 || h > 0 ? P.N_CITY : 0, q = u[d] * Math.max(0, this.Out[d] - this.goods[d]), natG = Zn > 0 ? nat * (1 - h) : 0;
      const kt = pol.tribK[d], tau = kt >= 0 ? pol.tribT[d] : 0, pay = 1 - tau;
      let kept = 0, taken = natG;
      if (h > 0) for (let j = 0; j < KPOL; j++) {
        const k = pol.id[KPOL * d + j];
        if (k < 0) break;
        const c = pol.list[k].cap, mc = mo[c], sc = s > ind[c] ? s : ind[c], v = nd > nv[c] ? nd : nv[c];
        const sh = nat * Math.min(1, pol.s[KPOL * d + j] / pol.d[d]), tk = pol.take(k);
        const x = md === mc ? 0 : (RS && v <= nuMin && sc <= 1e-6 ? RS[rowMd + mc] : rt.between(md, mc, v, sc, ll));
        const y = x < cutLL ? sh * tk * pay * fastExpNeg(x * invLL) : 0;
        kept += sh * (1 - tk); taken += sh * tk;
        dP[KPOL * d + j] = y; cP[KPOL * d + j] = c; kP[KPOL * d + j] = k;
        if (mc !== md && q * y > 0 && rho[mc * nm + md] < rhoDraw) { const key = mc * 65536 + md; far.set(key, (far.get(key) || 0) + q * y); }
      }
      if (tau > 0 && taken > 0) {
        const c = pol.list[kt].cap, mc = mo[c], sc = s > ind[c] ? s : ind[c], v = nd > nv[c] ? nd : nv[c];
        const x = md === mc ? 0 : (RS && v <= nuMin && sc <= 1e-6 ? RS[rowMd + mc] : rt.between(md, mc, v, sc, ll));
        const y = x < cutLL ? tau * taken * fastExpNeg(x * invLL) : 0;
        tP[d] = y; tC[d] = c; kT[d] = kt;
        if (mc !== md && q * y > 0 && rho[mc * nm + md] < rhoDraw) { const key = mc * 65536 + md; far.set(key, (far.get(key) || 0) + q * y); }
      }
      if (natG > 0) {
        const fac = natG * pay / Zn, dK = d * K;
        for (let k = 0; k < nTop; k++) {
          const w = wk[k];
          if (!(w > 0) || cost[k] >= cutLL) continue;
          const x = fac * w * fastExpNeg(cost[k] * invLL);
          dn[dK + k] = x;
          const mc = topMo[k];
          if (mc !== md && q * x > 0 && rho[mc * nm + md] < rhoDraw) { const key = mc * 65536 + md; far.set(key, (far.get(key) || 0) + q * x); }
        }
      }
      // The region's: over the catchment by the local routes (their works on each edge, Routes.catchments).
      let Z = 0;
      const denomCity = P.C_CITY0 + P.K_CITY * r, invCity = 1 / denomCity, cutCity = 16 * denomCity;
      const invBoth = invCity + invLL;
      const o0 = off[d], o1 = off[d + 1];
      let oEnd = o1;
      if (s === 0) {
        for (let k = o0; k < o1; k++) {
          const x = cS[k];
          if (x > cutCity) { oEnd = k; break; }
          const w = Wt[idx[k]] * fastExpNeg(x * invCity);
          Z += w;
          dl[k] = x < cutLL ? Wt[idx[k]] * fastExpNeg(x * invBoth) : 0;
        }
      } else {
        const s1 = 1 - s;
        for (let k = o0; k < o1; k++) {
          const x = s1 * cS[k] + s * cI[k];
          if (x > cutCity) { dl[k] = 0; continue; }
          const w = Wt[idx[k]] * fastExpNeg(x * invCity);
          Z += w;
          dl[k] = x < cutLL ? Wt[idx[k]] * fastExpNeg(x * invBoth) : 0;
        }
      }
      const rg = 1 - nat + kept;
      if (Z > 0) {
        const rgZ = rg / Z;
        for (let k = o0; k < oEnd; k++) dl[k] *= rgZ;
      } else if (o0 < o1) dl[o0] = rg;
    }
    rt.feedFlows = [...far].map(([key, q]) => [Math.floor(key / 65536), key % 65536, q]).sort((a, b) => b[2] - a[2]).slice(0, rt.C.N_FLOW);
  }

  /**
   * The cities fed (each step, after the capacities): each farming cell sends a share of its food
   * (its people's mean capacity) to its cities (`foodshed`), the share following its urban share u
   * over T_URB, so its own people keep the rest and every cell gains what arrives; the works' labour (S_WORK of a city's people, before
   * industry) feeds no one. The capacity and its migrants' (K2) move alike: the food is the
   * place's, whoever eats it. A cell's `cityShare` is the share of its food that came in as the
   * cities' (its people's share in its city).
   *
   * The fields as their people work them (synthesis on the standard Cobb–Douglas in land and labour): a
   * cell's fields yield their capacity × (x/x̄)^{1 − LAND_SH} (at most one: more hands than the fields need add
   * nothing), x = N/(K h) its crowding against the hands its fields need, K the food its people would eat
   * were every field worked, h the share of the fields' capacity hands work (`capAt`: the organic economy's
   * part of the yield, less what industry's machines do; industry's lift and fertilizer need none), and x̄
   * its running mean over T_HANDS: a place's holdings are sized to the hands it usually has (an agrarian
   * people settles well below its capacity, by its famines, diseases and wars), so a fall below them leaves
   * fields untilled until the people come back or the holdings shrink to them. So the food a
   * depopulated countryside sends its cities, its lords and its states falls with its people (`gF`, the
   * fields' worked share; `work`, the cell's own food's; `Kr`, the food its people have), while the
   * demography still reads the capacity's crowding (its equilibrium, N = K, where every field is worked).
   */
  feed(dt) {
    const P = this.P, nL = this.nL, Ntot = this.Ntot, rt = this.routes;
    this.fedR = false;
    if (!rt || !this.dlv || !this.uShare) return;
    const u = this.uSent || (this.uSent = new Float64Array(nL)), a = 1 - Math.exp(-dt / P.T_URB);
    for (let c = 0; c < nL; c++) u[c] += (this.uShare[c] - u[c]) * a;
    const { off, idx } = rt.catch, dl = this.dlv, dn = this.dlvN, top = this.top, K = P.K_NATION, nt = top.length, dP = this.dlvP, cP = this.capP;
    const imp = this.imp, ex = this.exS || (this.exS = new Float64Array(nL)), own = this.ownK || (this.ownK = new Float64Array(nL));
    imp.fill(0); ex.fill(0); own.fill(0);
    own.set(this.K);
    const send = (d, q) => {
      for (let k = off[d]; k < off[d + 1]; k++) imp[idx[k]] += q * dl[k];
      for (let k = 0; k < nt; k++) imp[top[k]] += q * dn[d * K + k];
      if (dP) for (let j = 0; j < KPOL; j++) { const c = cP[KPOL * d + j]; if (c < 0) break; imp[c] += q * dP[KPOL * d + j]; }
      if (this.tribC && this.tribC[d] >= 0) imp[this.tribC[d]] += q * this.tribP[d];
    };
    for (let d = 0; d < nL; d++) {
      if (!(u[d] > 0) || !(Ntot[d] > 0)) continue;
      ex[d] = u[d]; send(d, u[d] * own[d]);
    }
    // The fields as worked: x by what each cell would eat with every field worked, then the food sent again as worked.
    const gF = this.gF && this.gF.length === nL ? this.gF : (this.gF = new Float64Array(nL)), work = this.work && this.work.length === nL ? this.work : (this.work = new Float64Array(nL));
    gF.fill(1); work.fill(1);
    if (P.LAND_SH < 1) {
      const wol = this.wol, xb = this.xHands && this.xHands.length === nL ? this.xHands : (this.xHands = new Float64Array(nL)), ah = 1 - Math.exp(-dt / P.T_HANDS);
      for (let c = 0; c < nL; c++) {
        const k = own[c] * (1 - ex[c]) + imp[c], o = 5 * c, fd = wol[o] + wol[o + 1] + wol[o + 2] + wol[o + 3] + wol[o + 4];
        if (!(k > 0) || !(wol[o + 3] > 0) || !(fd > 0)) continue;
        const hd = this.hands ? this.hands[c] : 1;
        if (!(hd > 0)) continue;
        // Against the hands the place usually has (its holdings sized to them over T_HANDS): its crowding's running mean.
        const x = Ntot[c] / (k * hd);
        xb[c] = xb[c] > 0 ? xb[c] + (x - xb[c]) * ah : x;
        gF[c] = Math.pow(Math.min(1, x / xb[c]), 1 - P.LAND_SH);
        work[c] = 1 - (1 - gF[c]) * wol[o + 3] / fd;
      }
      imp.fill(0);
      for (let d = 0; d < nL; d++) if (ex[d] > 0) send(d, u[d] * own[d] * work[d]);
    }
    const cs = this.cityShare, wl = this.econ.on ? 0 : P.S_WORK;
    for (let c = 0; c < nL; c++) { const k = own[c] * (1 - ex[c]) + imp[c]; cs[c] = k > 0 ? imp[c] / k : 0; }
    // The cities' works labour on the land that feeds them (1 − F_LEARN of it), each place's by the
    // share of the city's food it sends over the catchment (`stocks` builds the land's works with it).
    const lab = this.landLab, S = this.city;
    lab.fill(0);
    for (let d = 0; d < nL; d++) {
      if (!(ex[d] > 0)) continue;
      const q = u[d] * own[d] * work[d];
      for (let k = off[d]; k < off[d + 1]; k++) { const c = idx[k]; if (imp[c] > 0 && S[c] > 0) lab[d] += (1 - P.F_LEARN) * P.S_WORK * S[c] * q * dl[k] / imp[c]; }
      // A capital's works go out to the places that send it their share (roads and works out from the centre).
      if (dP) for (let j = 0; j < KPOL; j++) { const c = cP[KPOL * d + j]; if (c < 0) break; if (imp[c] > 0 && S[c] > 0) lab[d] += (1 - P.F_LEARN) * P.S_WORK * S[c] * q * dP[KPOL * d + j] / imp[c]; }
      lab[d] *= 1 - this.ind[d];   // industry's own works (railways, dams, machines) are its capital's
    }
    const Kl = this.K, K2 = this.K2, Kr = this.Kr && this.Kr.length === nL ? this.Kr : (this.Kr = new Float64Array(nL));
    for (let c = 0; c < nL; c++) {
      if (!(ex[c] > 0) && !(imp[c] > 0)) { Kr[c] = Kl[c] * work[c]; continue; }
      const w = 1 - wl * cs[c];
      Kr[c] = (Kl[c] * (1 - ex[c]) * work[c] + imp[c]) * w;
      Kl[c] = (Kl[c] * (1 - ex[c]) + imp[c]) * w;
      K2[c] = (K2[c] * (1 - ex[c]) + imp[c]) * w;
    }
    this.fedR = true;
  }

  /**
   * What the People view draws, eight values a cell of the people's grid: people per km² (rural and
   * city, `places`) and the robots at work per km² (worker-equivalents), the two tints; and the land's
   * uses, each a share of the cell and together at most all of it: cities, factories, datacenters,
   * farms and solar farms (synthesis). Each use takes the land its footprint density gives (D_URB
   * residents a km² of city; D_FAC, D_DC, D_SOL W/m²), claimed in that order: cities, then factories
   * and datacenters (packing denser to fit where the room runs out), farms (the model's farmed share)
   * as far as they leave room, then solar farms.
   * Layout: [people, farms, cities, factories], [datacenters, solar farms, robots, reached] (reached:
   * 1 where people have ever lived, the Settlement map's explored land).
   */
  drawn(out = null) {
    const n = this.planet.grid.n, H = this.H, E = this.econ, P = this.P, nL = this.nL;
    out = out || new Float32Array(8 * n); out.fill(0);
    if (!this.city) this.places();
    const S = this.city, A = H.area, wi = this.wi;
    // The machines on Earth: the world's by Earth's share of the energy, drawn where their works stand (`wi`).
    let Wf = 0, Wd = 0, Rb = 0;
    if (E.on) {
      const earth = E.Ef + E.Er + E.Eu, sE = earth > 0 ? earth / (earth + (E.Es || 0)) : 0, run = E.run || { c: 1, r: 1, q: 1 };
      // Factories: Earth's share of output's and capture's power, and its people's food (what they
      // eat by power, wherever it's made); datacenters: its share of compute's, and past scarcity its
      // own people's computing (W_DC_P a person).
      Wf = Math.max(0, (E.sup || 0) + (E.EcdrGot || 0) - (E.Ecomp || 0)) * sE + (this.EfoodE || 0);
      Wd = P.W_C * (E.Kc * run.c + E.Kq * run.q) * sE + P.W_DC_P * this.people * sig(((E.z || 0) - P.Z_SPACE) / P.W_SPACE);
      Rb = E.ApE ?? (E.Ap || 0) * sE;   // Earth's robots at work in worker-equivalents (earthBots: the bodies the AI drives on Earth; idle bodies past it aren't at work)
    }
    // Weights: the works as they stand (batch 3f: factories and power plants, datacenters, the robots'
    // bodies, which work onto the farms and into the cities too), and a floor on the machines' land: living
    // land people have reached, and land the people's cells don't hold (a9: factories had stood on a
    // continent no one had reached). Solar farms are the model's (People.placeSolar).
    const X = this.X, nX = X.cells.length;
    let Aal = 0, sd = 0, sr = 0, sf = 0, sc = 0, tF = 0, tD = 0, tB = 0;
    for (let c = 0; c < nL; c++) { if (H.alive[c] && this.reached[c]) { Aal += A[c]; sf += this.f[c] * A[c]; } sc += S[c]; tF += wi.F[c] + wi.P[c] + wi.U[c]; tD += wi.D[c]; tB += wi.B[c]; }
    for (let k = 0; k < nX; k++) Aal += X.area[k];
    const m = this.mfb || (this.mfb = new Float64Array(nL)), wd = this.wdb || (this.wdb = new Float64Array(nL)), wr = this.wrb || (this.wrb = new Float64Array(nL));
    for (let c = 0; c < nL; c++) {
      m[c] = tF > 0 ? (wi.F[c] + wi.P[c] + wi.U[c]) / tF : 0;
      wd[c] = tD > 0 ? wi.D[c] / tD : m[c]; sd += wd[c];
      wr[c] = (tB > 0 ? wi.B[c] / tB : m[c]) + (sf > 0 ? 0.3 * this.f[c] * A[c] / sf : 0) + (sc > 0 ? 0.3 * S[c] / sc : 0); sr += wr[c];
    }
    // The floor: MACH_FLOOR of the machines spread evenly over their land, or as much as they'd need
    // of all of it at their densities (a spent Earth's heat budget, ~500 PW, is more than factories
    // at 30 W/m² could cover the planet with, the seafloor a boiled sea leaves included).
    const fl = Math.max(P.MACH_FLOOR, Math.min(1, (Wf / P.D_FAC + Wd / P.D_DC) / Math.max(1, Aal * 1e6)));
    // Factories and datacenters (W/m² of the cell): each at its footprint density while there is
    // room; past it they pack denser to fit, to a common density D* (factories, the sparser, first),
    // so a full cell splits by power. (In order, the factories' 30 W/m² took all the land past the
    // dial and left datacenters none; shared by what each wanted, ~0.1% of it.)
    const pack = (pf, pd, room) => {
      let fac = pf / P.D_FAC, dc = pd / P.D_DC;
      if (fac + dc > room) {
        const Ds = room > dc ? pf / (room - dc) : Infinity;   // factories packed to fit beside datacenters at theirs
        if (Ds <= P.D_DC) fac = room - dc;
        else { const t = pf + pd; fac = t > 0 ? room * pf / t : 0; dc = t > 0 ? room * pd / t : 0; }
      }
      return [fac, dc];
    };
    for (let k = 0; k < nX; k++) {   // land the people's cells don't hold: machines and solar farms
      const o = 8 * X.cells[k], Am = X.area[k] * 1e6, floor = Aal > 0 ? X.area[k] / Aal : 0;
      const sol = X.sol[k], [fac, dc] = pack(Wf * fl * floor / (1 + fl) / Am, Wd * fl * floor / (1 + fl) / Am, Math.max(0, 1 - sol));
      out[o + 3] = fac; out[o + 4] = dc; out[o + 5] = sol;
      out[o + 6] = sr > 0 ? Rb * fl * floor / (1 + fl) / X.area[k] : 0; out[o + 7] = fac + dc + sol > 1e-3 ? 1 : 0;
    }
    for (let c = 0; c < nL; c++) {
      const i = this.cells[c], o = 8 * i, Am = A[c] * 1e6, floor = H.alive[c] && this.reached[c] && Aal > 0 ? A[c] / Aal : 0;
      const people = this.Ntot[c];
      // Each use's land, in order of claim.
      let room = H.alive[c] ? 1 : 0;
      const take = want => { const v = Math.min(Math.max(0, want), room); room -= v; return v; };
      // Solar farms are the model's land (the fields gave way to them there); cities, factories and
      // datacenters fit in what the panels leave, and the fields take the rest (factories crowding
      // out fields past the dial: a9, "a feature not a bug"). Where they want more than there is (an
      // ecumenopolis), datacenters, the densest, keep theirs and cities and factories share the
      // rest by what each wants. (In order, the factories' 30 W/m² had taken all the land past the
      // dial and left datacenters none.)
      const sol = take(this.sol[c]);
      const pf = Wf * (m[c] + fl * floor) / (1 + fl) / Am, pd = sd > 0 ? Wd * (wd[c] / sd + fl * floor) / (1 + fl) / Am : 0;
      const wc = (S[c] + Math.max(0, this.Ntot[c] - S[c] - P.D_RUR * A[c])) / (A[c] * P.D_URB), dc = take(pd / P.D_DC), wf = pf / P.D_FAC, k = wc + wf > room ? room / (wc + wf) : 1;
      const city = take(wc * k), fac = take(wf * k);
      const farm = take(this.cropped(c));
      // Herders' pasture, past the fields: their hold as far as the herders are there (the people
      // against the capacity, so a frontier's few graze little and food from elsewhere none), on the grass.
      // Both only on land people have reached (the Settlement map's frontier): a coast's few fishers
      // ahead of it had drawn their parcels on terra incognita.
      const known = this.reached[c] ? 1 : 0;
      this.past[c] = this.Kown[c] > 0 ? take(known * this.herdS[c] * Math.min(1, this.Ntot[c] / this.Kown[c]) * Math.min(1, H.fg[c] / 0.5)) : 0;
      // Fishers' parcels, past the pasture: the sea's share of the food the unfarmed land's people forage
      // (`capAt`, by way of life) on that land, as far as the people are there (drawn only).
      const wf5 = 5 * c, fs = this.wol[wf5] + this.wol[wf5 + 1] + this.wol[wf5 + 2];
      (this.fishU || (this.fishU = new Float32Array(nL)))[c] = this.Kown[c] > 0 && fs > 0 ? take(known * (1 - this.f[c]) * this.wol[wf5 + 2] / fs * Math.min(1, this.Ntot[c] / this.Kown[c])) : 0;
      out[o] = people / A[c]; out[o + 1] = farm; out[o + 2] = city; out[o + 3] = fac;
      out[o + 4] = dc; out[o + 5] = sol; out[o + 6] = sr > 0 ? Rb * (wr[c] / sr + fl * floor) / (1 + fl) / A[c] : 0;
      // where people or their machines have been; where only the archaic peoples live, a tone below ½ by their density (batch 4c)
      out[o + 7] = this.reached[c] || fac + dc + sol > 1e-3 ? 1 : this.arch[c] > 0 ? 0.45 * -Math.expm1(-this.arch[c] / H.area[c] / P.RHO_WARY) : 0;
    }
    // Densities as log₁₀ (people and robots a km², 10⁻⁹ for none), so the globe interpolates them in
    // log: a dense cell fades over its neighbours rather than filling its hexagon at a city's tint.
    for (let i = 0; i < n; i++) { out[8 * i] = Math.log10(Math.max(out[8 * i], 1e-9)); out[8 * i + 6] = Math.log10(Math.max(out[8 * i + 6], 1e-9)); }
    // Reached, carried onto the cells beside land where no one could live (the sea, a lake, an ice
    // sheet) as the most of their neighbours', so the frontier's hairline runs where land is unreached,
    // not along a coast, and the archaic peoples' tone (below ½, not reached) reaches the shore.
    const g = this.planet.grid, fd = this.fields, rch = this.rchB && this.rchB.length === n ? this.rchB : (this.rchB = new Float32Array(n));
    for (let i = 0; i < n; i++) rch[i] = out[8 * i + 7];
    for (let i = 0; i < n; i++) {
      if (rch[i] > 0) continue;
      const c = this.loc[i];
      if (c >= 0 && H.alive[c] && !(fd && fd.lake && fd.lake[i] > 0.3)) continue;
      let r = 0;
      for (let t = g.nbrOff[i]; t < g.nbrOff[i + 1]; t++) r = Math.max(r, rch[g.nbr[t]]);
      out[8 * i + 7] = r;
    }
    return out;
  }

  /**
   * What the People view draws besides `drawn`, four values a cell of the people's grid (drawn only):
   * the herders' pasture (a share of the cell, from `drawn`'s claims); production's and learning's
   * knowledge there (where no one lives, carried from where people do); and the works there a km²
   * (learning's and the land's, person-years). Each domain's frontier (the most anyone knows) is kept
   * as `zfP`, `zfL`. The Knowledge map reads the last three.
   */
  drawnB(out = null) {
    const n = this.planet.grid.n, nL = this.nL, wk = this.wk, A = this.H.area;
    out = out || new Float32Array(4 * n); out.fill(0);
    let fP = 0, fL = 0;
    for (let c = 0; c < nL; c++) {
      if (this.Ntot[c] > 0) { if (this.zc[c] > fP) fP = this.zc[c]; if (this.zl[c] > fL) fL = this.zl[c]; }
      const o = 4 * this.cells[c];
      out[o] = this.past[c];
      out[o + 3] = (this.works[c] + wk.T[c] + wk.C[c] + wk.P[c] + wk.G[c] + wk.R[c]) / A[c];
    }
    this.zfP = fP; this.zfL = fL;
    // Knowledge carried from where people live now onto every cell beyond, ring by ring, each its
    // known neighbours' mean, so the globe's interpolation draws no cliff of knowledge at a coast, an
    // ice sheet or the edge of the inhabited land however wide the land no one lives on (the map
    // shows it only where people have been). Ruins aren't held at what they knew: an ice sheet or a
    // sea that had advanced over land once lived on kept an old age's knowledge beside a living
    // frontier's, and its lines stacked along the ice and the drowned coast.
    const g = this.planet.grid, vP = this.zVal && this.zVal.length === n ? this.zVal : (this.zVal = new Float32Array(n));
    const vL = this.zValL && this.zValL.length === n ? this.zValL : (this.zValL = new Float32Array(n)), has = new Uint8Array(n);
    vP.fill(0); vL.fill(0);
    let front = [];
    for (let c = 0; c < nL; c++) if (this.Ntot[c] > 0) { const i = this.cells[c]; vP[i] = this.zc[c]; vL[i] = this.zl[c]; has[i] = 1; front.push(i); }
    const seen = new Uint8Array(n);
    for (const i of front) seen[i] = 1;
    while (front.length) {
      const next = [];
      for (const i of front) for (let t = g.nbrOff[i]; t < g.nbrOff[i + 1]; t++) { const j = g.nbr[t]; if (!seen[j]) { seen[j] = 1; next.push(j); } }
      for (const j of next) {
        let a = 0, b = 0, k = 0;
        for (let t = g.nbrOff[j]; t < g.nbrOff[j + 1]; t++) { const m = g.nbr[t]; if (has[m]) { a += vP[m]; b += vL[m]; k++; } }
        if (k) { vP[j] = a / k; vL[j] = b / k; }
      }
      for (const j of next) has[j] = 1;
      front = next;
    }
    for (let i = 0; i < n; i++) { out[4 * i + 1] = vP[i]; out[4 * i + 2] = vL[i]; }
    return out;
  }

  /** The largest cities (people), as `places` last left them. */
  cities(k = 3) {
    if (!this.city) return [];
    return Array.from(this.city.keys()).sort((a, b) => this.city[b] - this.city[a]).slice(0, k).map(c => ({ c, people: this.city[c], lat: this.H.lat[c], lon: this.H.lon[c] }));
  }

  /** Run until `stop` says so. */
  run({ tMax = 5e6, stop = () => false, onStep = null } = {}) {
    while (this.t < tMax) {
      this.step(this.nextDt());
      if (onStep) onStep(this);
      if (stop(this)) break;
    }
  }
}
