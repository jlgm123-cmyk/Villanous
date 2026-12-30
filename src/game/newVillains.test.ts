import assert from 'node:assert/strict';
import {
  canPlayCard,
  canTargetHeroForVanquish,
  createGame,
  endTurn,
  getAllyEffectiveStrength,
  getHeroEffectiveStrength,
  getLocationActionStates,
  getObjectiveProgress,
  moveVillain,
  resolveNewVillainChoice,
  resolvePlayCard,
  resolveVanquish,
} from './engine';
import { ASSETS, VILLAINS, VILLAIN_LIST } from './villains';
import { computeNextAiStep } from './ai';
import {
  addSkFireTokenAtLocation,
  checkSkBalooIntercept,
  handleSkActivateCard,
  onSkHeroDefeated,
} from './newVillains/shereKhan';
import {
  onDjHeroDefeated,
  placeDjSupplyTreasureOnHero,
  revealDjTreasureOnHero,
} from './newVillains/davyJones';
import {
  checkTamatoaInstantWin,
  onTamatoaHeroDefeated,
  playHeartOfTeFitiAtLocation,
} from './newVillains/tamatoa';
import { addPhFrozenRings, onPhHeroDefeated } from './newVillains/princeHans';
import { flipEdPhotoAt, getEdFaceDownCount } from './newVillains/ernesto';
import { evaluateSsRecipeProgress, onSsHeroDefeated } from './newVillains/sandersonSisters';
import { advanceKcRacer, advanceKcTrack, handleKcPlayCard } from './newVillains/kingCandy';
import {
  canTetPlayCardAtLocation,
  getTetVanquishStrengthBonus,
  handleTetFateCard,
  handleTetPlayCard,
  onTetEndTurn,
  onTetStartTurn,
} from './newVillains/tortaEvilTwin';
import type { CardInstance, FateCardInstance, GameState, VillainId } from './types';

function testShereKhan() {
  let g = createGame('shere_khan', 'prince_john', 'ai', 'normal', 101);
  assert.equal(g.players[0].skFireTokens?.length, 0);

  // Add fire token on loc 0 action 0 -> blocks that slot
  g = addSkFireTokenAtLocation(g, 0, 0, 'sk_ri_disc');
  assert.equal(g.players[0].skFireTokens?.length, 1);
  g = moveVillain(g, 0);
  const slotStates = getLocationActionStates(g.players[0], 0);
  assert.equal(slotStates.find((s) => s.slot.id === 'sk_ri_disc')?.blocked, true);

  // Activate Monkeys at loc 0 with 1 Power -> removes Fire token & discards Monkeys
  const monkeys: CardInstance = {
    uid: 'test_monkeys',
    defId: 'sk_monkeys',
    name: 'Monos',
    type: 'ally',
    cost: 1,
    strength: 2,
    activatable: true,
    effectKey: 'sk_monkeys',
    description: '',
  };
  g.players[0].power = 2;
  g.players[0].locations[0].allies.push(monkeys);
  g = handleSkActivateCard(g, 0, 0, monkeys)!;
  assert.equal(g.players[0].skFireTokens?.length, 0);
  assert.equal(g.players[0].power, 1);

  // Baloo intercepts defeat of Mowgli
  const mowgli: FateCardInstance = {
    uid: 'test_mowgli',
    defId: 'sk_f_mowgli',
    name: 'Mowgli',
    type: 'hero',
    strength: 2,
    description: '',
  };
  const baloo: FateCardInstance = {
    uid: 'test_baloo',
    defId: 'sk_f_baloo',
    name: 'Baloo',
    type: 'hero',
    strength: 4,
    description: '',
  };
  g.players[0].locations[0].heroes.push(mowgli, baloo);
  const balooRes = checkSkBalooIntercept(g, 0, mowgli);
  assert.equal(balooRes.intercepted, true);
  assert.equal(balooRes.state.players[0].locations[0].heroes.find((h) => h.uid === 'test_baloo')?.balooPowerTokens, 1);

  // Defeating Mowgli with 0 Fire tokens -> instant win!
  g = onSkHeroDefeated(g, 0, mowgli);
  assert.equal(g.status, 'gameover');
  assert.equal(g.winnerIndex, 0);
  console.log('✓ Shere Khan mechanics passed');
}

function testDavyJones() {
  let g = createGame('davy_jones', 'prince_john', 'ai', 'normal', 202);
  assert.equal(g.players[0].djTreasures?.length, 5);

  // Place & reveal & collect all 5 treasures
  for (let i = 0; i < 5; i++) {
    const hero: FateCardInstance = {
      uid: `dj_h_${i}`,
      defId: 'dj_f_elizabeth_swann',
      name: `Hero ${i}`,
      type: 'hero',
      strength: 2,
      description: '',
    };
    g.players[0].locations[0].heroes.push(hero);
    g = placeDjSupplyTreasureOnHero(g, 0, hero.uid);
    g = revealDjTreasureOnHero(g, 0, hero.uid);
    g = onDjHeroDefeated(g, 0, 0, hero);
  }
  assert.equal(g.status, 'gameover');
  assert.equal(g.winnerIndex, 0);
  console.log('✓ Davy Jones mechanics passed');
}

function testTamatoa() {
  let g = createGame('tamatoa', 'prince_john', 'ai', 'normal', 303);
  assert.equal(g.players[0].mauiDeck?.length, 10);

  // Place Heart of Te Fiti (auto-attaches to Moana) at Guarida (loc 2)
  const heart: FateCardInstance = {
    uid: 'tm_heart_1',
    defId: 'tm_f_heart_of_te_fiti',
    name: 'Corazón de Te Fiti',
    type: 'item',
    description: '',
  };
  g = playHeartOfTeFitiAtLocation(g, 0, heart, 2);
  const moana = g.players[0].locations[2].heroes.find((h) => h.defId === 'tm_f_moana');
  assert.ok(moana, 'Moana should be summoned with Heart attached');

  // Defeat Moana -> Heart transfers to Tamatoa's side at loc 2
  g = onTamatoaHeroDefeated(g, 0, 2, moana!);
  assert.ok(g.players[0].locations[2].items.some((i) => i.defId === 'tm_f_heart_of_te_fiti'));

  // Add Maui's Hook at loc 2 -> wins IMMEDIATELY without waiting for start of turn!
  g.players[0].locations[2].items.push({
    uid: 'tm_hook_1',
    defId: 'tm_mauis_hook',
    name: 'Anzuelo de Maui',
    type: 'item',
    cost: 0,
    description: '',
  });
  g = checkTamatoaInstantWin(g, 0);
  assert.equal(g.status, 'gameover');
  assert.equal(g.winnerIndex, 0);
  console.log('✓ Tamatoa mechanics passed');
}

function testPrinceHans() {
  let g = createGame('prince_hans', 'prince_john', 'ai', 'normal', 404);
  assert.equal(g.players[0].phFrozenRings?.length, 4);
  assert.equal(g.players[0].phBoardFrozen, false);

  // Wolves gain +1 Strength per Frozen Ring at their location
  const wolf: CardInstance = {
    uid: 'w1',
    defId: 'ph_wolves',
    name: 'Lobos',
    type: 'ally',
    cost: 1,
    strength: 0,
    description: '',
  };
  assert.equal(getAllyEffectiveStrength(g.players[0].locations[0], wolf, g.players[0]), 1);

  // Add 12 more rings -> hits 16 -> flips to Frozen side with 8 rings (2 per loc)
  g = addPhFrozenRings(g, 0, 12);
  assert.equal(g.players[0].phBoardFrozen, true);
  assert.equal(g.players[0].phFrozenRings?.length, 8);

  // Fill loc 0 to 4 rings (fully frozen) and defeat Anna & Elsa there -> instant win!
  g = addPhFrozenRings(g, 0, 2, 0);
  const anna: FateCardInstance = { uid: 'a1', defId: 'ph_f_anna', name: 'Anna', type: 'hero', strength: 4, description: '' };
  const elsa: FateCardInstance = { uid: 'e1', defId: 'ph_f_elsa', name: 'Elsa', type: 'hero', strength: 6, description: '' };
  g = onPhHeroDefeated(g, 0, 0, anna);
  assert.equal(g.players[0].phRemovedAnna, true);
  assert.equal(g.status, 'playing');
  g = onPhHeroDefeated(g, 0, 0, elsa);
  assert.equal(g.players[0].phRemovedElsa, true);
  assert.equal(g.status, 'gameover');
  assert.equal(g.winnerIndex, 0);
  console.log('✓ Prince Hans mechanics passed');
}

function testErnesto() {
  let g = createGame('ernesto_de_la_cruz', 'prince_john', 'ai', 'normal', 505);
  assert.equal(getEdFaceDownCount(g.players[0]), 1);

  // Hector Rivera dynamic strength = 1 + 5 face-up photos = 6
  const hector: FateCardInstance = {
    uid: 'hec1',
    defId: 'ed_f_hector_rivera',
    name: 'Héctor Rivera',
    type: 'hero',
    strength: 1,
    description: '',
  };
  assert.equal(getHeroEffectiveStrength(g.players[0].locations[0], hector, g.players[0]), 6);

  // Flip remaining 5 photos face down -> instant win!
  for (const idx of [0, 1, 3, 4, 5]) {
    g = flipEdPhotoAt(g, 0, idx, 'down');
  }
  assert.equal(getEdFaceDownCount(g.players[0]), 6);
  assert.equal(g.status, 'gameover');
  assert.equal(g.winnerIndex, 0);
  console.log('✓ Ernesto de la Cruz mechanics passed');
}

function testSandersonSisters() {
  let g = createGame('sanderson_sisters', 'prince_john', 'ai', 'normal', 606);
  assert.equal(g.players[0].ssCauldronActive, false);

  // Place Winifred at Cottage (loc 1) -> activates Cauldron
  const winifred: CardInstance = {
    uid: 'w_1',
    defId: 'ss_winifred_sanderson',
    name: 'Winifred Sanderson',
    type: 'ally',
    cost: 3,
    strength: 2,
    description: '',
  };
  const max: FateCardInstance = {
    uid: 'm_1',
    defId: 'ss_f_max_dennison',
    name: 'Max Dennison',
    type: 'hero',
    strength: 4,
    description: '',
  };
  g.players[0].locations[1].allies.push(winifred);
  g.players[0].locations[3].heroes.push(max, { ...max, uid: 'd_1', defId: 'ss_f_dani_dennison', name: 'Dani' });
  g.players[0].locations[0].allies.push({ ...winifred, uid: 'mary_1', defId: 'ss_mary_sanderson', name: 'Mary' });
  g.players[0].locations[2].allies.push({ ...winifred, uid: 'sarah_1', defId: 'ss_sarah_sanderson', name: 'Sarah' });
  g.players[0].ssPowerSpentThisTurn = 5;
  g.players[0].ssActivatesThisTurn = 3;

  // Evaluate recipe with justVanquished=true -> completes all 5 steps & attaches Life Potion to Max!
  g = evaluateSsRecipeProgress(g, 0, true);
  assert.equal(g.players[0].ssCauldronActive, true);
  assert.equal(g.players[0].ssRecipeStep, 5);
  const maxWithPotion = g.players[0].locations[3].heroes.find((h) => h.uid === 'm_1')!;
  assert.equal(maxWithPotion.hasLifePotion, true);

  // Defeating Max with Life Potion -> instant win!
  g = onSsHeroDefeated(g, 0, maxWithPotion);
  assert.equal(g.status, 'gameover');
  assert.equal(g.winnerIndex, 0);
  console.log('✓ Sanderson Sisters mechanics passed');
}

function testKingCandy() {
  let g = createGame('king_candy', 'prince_john', 'ai', 'normal', 707);
  const van: FateCardInstance = {
    uid: 'van_1',
    defId: 'kc_f_vanellope',
    name: 'Vanellope von Schweetz',
    type: 'hero',
    strength: 2,
    description: '',
  };
  g.players[0].locations[0].heroes.push(van);

  // Play Glitch -> attaches to Vanellope & starts race at 0
  const glitch: CardInstance = {
    uid: 'gl_1',
    defId: 'kc_glitch',
    name: 'Fallo',
    type: 'item',
    cost: 1,
    effectKey: 'kc_glitch',
    description: '',
  };
  g = handleKcPlayCard(g, 0, glitch)!;
  assert.equal(g.players[0].kcRacerPos, 0);
  assert.equal(g.players[0].locations[0].heroes[0].kcGlitches?.length, 1);

  // Advance Racer past 18 -> returns Glitches to hand
  g = advanceKcRacer(g, 0, 18);
  assert.equal(g.players[0].locations[0].heroes[0].kcGlitches?.length, 0);
  assert.ok(g.players[0].hand.some((c) => c.uid === 'gl_1'));

  // Re-attach Glitch and advance King Candy 18 steps -> crosses Start/Finish -> instant win!
  g = handleKcPlayCard(g, 0, glitch)!;
  g = advanceKcTrack(g, 0, 18);
  assert.equal(g.status, 'gameover');
  assert.equal(g.winnerIndex, 0);
  console.log('✓ King Candy mechanics passed');
}

function testTortaEvilTwin() {
  // 1. Verify exact deck configuration, 30th villain slot, and all custom assets
  const def = VILLAINS.torta_evil_twin;
  assert.ok(def, 'VILLAINS.torta_evil_twin should exist');
  assert.equal(VILLAIN_LIST.length, 30);
  assert.equal(def.locations.length, 4);

  const expectedVillainCopies: Record<string, number> = {
    tet_baby_robot_waffle: 4,
    tet_robot_cake: 4,
    tet_robot_pancake: 3,
    tet_strawberry_robot_cake: 2,
    tet_mass_production: 3,
    tet_force_field: 2,
    tet_its_a_trap: 3,
    tet_forced_teleportation: 3,
    tet_no_one_will_notice: 3,
    tet_artificial_bridge: 2,
    tet_torta_bebe_cries: 1,
    tet_guardians_reinforcements: 1,
  };
  for (const [defId, copies] of Object.entries(expectedVillainCopies)) {
    const c = def.villainDeck.find((x) => x.defId === defId);
    assert.ok(c, `Missing Villain card ${defId}`);
    assert.equal(c.copies, copies, `Unexpected copy count for ${defId}`);
    assert.ok(ASSETS.fullCardImages[defId], `Missing card artwork for ${defId}`);
  }
  assert.equal(def.villainDeck.reduce((s, c) => s + c.copies, 0), 31);

  const expectedFateCopies: Record<string, number> = {
    tet_f_torta: 1,
    tet_f_panqueca: 1,
    tet_f_waffle: 1,
    tet_f_torta_de_fresa: 1,
    tet_f_torta_bebe: 1,
    tet_f_pan_canilla: 1,
    tet_f_thats_not_my_baby: 2,
    tet_f_torta_is_here: 1,
    tet_f_bridge_of_dreams: 2,
    tet_f_production_sabotage: 2,
    tet_f_shield: 2,
  };
  for (const [defId, copies] of Object.entries(expectedFateCopies)) {
    const c = def.fateDeck.find((x) => x.defId === defId);
    assert.ok(c, `Missing Fate card ${defId}`);
    assert.equal(c.copies, copies, `Unexpected copy count for ${defId}`);
    assert.ok(ASSETS.fullCardImages[defId], `Missing Fate card artwork for ${defId}`);
  }
  assert.equal(def.fateDeck.reduce((s, c) => s + c.copies, 0), 15);
  assert.ok(ASSETS.portraits.torta_evil_twin);
  assert.ok(ASSETS.officialBoards.torta_evil_twin);
  assert.ok(ASSETS.movers.torta_evil_twin);
  assert.ok(ASSETS.villainCardBacks.torta_evil_twin);
  assert.ok(ASSETS.fateCardBacks.torta_evil_twin);

  const mkV = (defId: string, uid: string): CardInstance => {
    const cardDef = def.villainDeck.find((c) => c.defId === defId)!;
    return { ...cardDef, uid, strengthMod: 0, attachedItems: [] };
  };
  const mkF = (defId: string, uid: string): FateCardInstance => {
    const cardDef = def.fateDeck.find((c) => c.defId === defId)!;
    return { ...cardDef, uid, strengthMod: 0, attachedItems: [] };
  };

  let g = createGame('torta_evil_twin', 'prince_john', 'ai', 'normal', 808);
  assert.equal(g.players[0].tetSweetHeroesVanquished, 0);

  // 2. Ally strength mods + Strawberry Robot Cake vanquish bonus + Waffle/Torta de Fresa/Shield mods
  const babyWaffle = mkV('tet_baby_robot_waffle', 'brw_1');
  const robotCake = mkV('tet_robot_cake', 'rc_1');
  const strawCake = mkV('tet_strawberry_robot_cake', 'src_1');
  g.players[0].locations[1].allies.push(babyWaffle, robotCake, strawCake);
  // Baby Robot Waffle base 2 + 2 other robots = 4
  assert.equal(getAllyEffectiveStrength(g.players[0].locations[1], babyWaffle, g.players[0]), 4);
  // Robot Cake base 3 + 1 (with another robot) = 4
  assert.equal(getAllyEffectiveStrength(g.players[0].locations[1], robotCake, g.players[0]), 4);
  // Strawberry Robot Cake grants +1 Strength to each Robot Ally during Vanquish
  assert.equal(
    getTetVanquishStrengthBonus(1, [
      { locIdx: 1, ally: babyWaffle },
      { locIdx: 1, ally: robotCake },
      { locIdx: 1, ally: strawCake },
    ]),
    3
  );

  // Torta de Fresa gives -1 Strength to Allies at her location; Waffle gives +1 to Heroes; Shield gives +1 to attached Hero
  const tortaDeFresa = mkF('tet_f_torta_de_fresa', 'tdf_1');
  const waffle = mkF('tet_f_waffle', 'waf_1');
  const shield = mkF('tet_f_shield', 'shd_1');
  tortaDeFresa.attachedItems = [shield];
  g.players[0].locations[1].heroes.push(tortaDeFresa, waffle);
  assert.equal(getAllyEffectiveStrength(g.players[0].locations[1], robotCake, g.players[0]), 3); // 3 + 1 - 1
  assert.equal(getHeroEffectiveStrength(g.players[0].locations[1], tortaDeFresa, g.players[0]), 6); // 4 + 1 (Waffle) + 1 (Shield)
  assert.equal(getHeroEffectiveStrength(g.players[0].locations[1], waffle, g.players[0]), 3); // 2 + 1 (Waffle)

  // 3. Mass Production adds an extra Play a Card action slot at its location
  const basePlaySlots = getLocationActionStates(g.players[0], 1).filter((s) => s.slot.type === 'play_card').length;
  g.players[0].locations[1].items.push(mkV('tet_mass_production', 'mp_1'));
  const boostedPlaySlots = getLocationActionStates(g.players[0], 1).filter((s) => s.slot.type === 'play_card').length;
  assert.equal(boostedPlaySlots, basePlaySlots + 1);

  // 4. Torta Bebé is invincible; Torta blocks ALL Vanquish while in play
  const tortaBebe = mkF('tet_f_torta_bebe', 'tb_1');
  const torta = mkF('tet_f_torta', 'tor_1');
  torta.attachedItems = [mkF('tet_f_shield', 'shd_torta')];
  g.players[0].locations[2].heroes.push(tortaBebe);
  assert.equal(canTargetHeroForVanquish(g.players[0], tortaBebe), false);
  assert.equal(canTargetHeroForVanquish(g.players[0], waffle), true);
  g.players[0].locations[2].heroes.push(torta);
  assert.equal(canTargetHeroForVanquish(g.players[0], waffle), false);

  // 5. It's a Trap removes Torta (safely returning attached Shield to fateDiscard!) and plays Robot Cake from discard (+1 Power)
  const discardRobotCake = mkV('tet_robot_cake', 'rc_disc');
  g.players[0].villainDiscard.push(discardRobotCake);
  const powerBeforeTrap = g.players[0].power;
  g = handleTetPlayCard(g, 0, mkV('tet_its_a_trap', 'trap_1'))!;
  assert.ok(g.pending && g.pending.type === 'villain_choice');
  const tortaOpt = g.pending.options.find((o) => o.id.includes('tor_1'));
  assert.ok(tortaOpt, "It's a Trap should offer Torta as a target");
  g = resolveNewVillainChoice(g, tortaOpt.id);
  // Second choice: pick location 2 for the free Robot Cake from discard
  assert.ok(g.pending && g.pending.type === 'villain_choice');
  g = resolveNewVillainChoice(g, '2');
  // Torta removed from Realm & Shield returned to fateDiscard
  assert.equal(g.players[0].locations[2].heroes.some((h) => h.uid === 'tor_1'), false);
  assert.ok(g.players[0].fateDiscard.some((c) => c.uid === 'shd_torta'), 'Attached Shield must return to fateDiscard');
  // Robot Cake played for free at loc 2 and granted +1 Power
  assert.ok(g.players[0].locations[2].allies.some((a) => a.uid === 'rc_disc'));
  assert.equal(g.players[0].power, powerBeforeTrap + 1);
  // Vanquish is unlocked again
  assert.equal(canTargetHeroForVanquish(g.players[0], waffle), true);

  // 6. Force Field preserves Robot Allies on Vanquish + Robot Pancake grants +1 Power + Pan Canilla does NOT count as Sweet Hero
  const panCanilla = mkF('tet_f_pan_canilla', 'pc_1');
  const robotPancake = mkV('tet_robot_pancake', 'rp_1');
  g.players[0].locations[3].heroes.push(panCanilla);
  g.players[0].locations[3].allies.push(robotPancake);
  g.players[0].locations[3].items.push(mkV('tet_force_field', 'ff_1'));
  g.phase = 'actions';
  g.players[0].currentLocation = 3;
  g.pending = { type: 'vanquish_select', slotId: 'test_vanq', selectedAllyUids: [] };
  const powerBeforePan = g.players[0].power;
  g = resolveVanquish(g, 3, 'pc_1', ['rp_1']);
  assert.equal(g.players[0].locations[3].heroes.some((h) => h.uid === 'pc_1'), false);
  assert.equal(g.players[0].locations[3].allies.some((a) => a.uid === 'rp_1'), true, 'Force Field should preserve Robot Pancake');
  assert.equal(g.players[0].power, powerBeforePan + 1, 'Robot Pancake should grant +1 Power on Vanquish');
  assert.equal(g.players[0].tetSweetHeroesVanquished, 0, 'Pan Canilla is NOT a Sweet Hero');

  // 7. Panqueca blocks playing Allies at her location; Production Sabotage blocks Allies next turn then clears
  const panqueca = mkF('tet_f_panqueca', 'panq_1');
  g.players[0].locations[0].heroes.push(panqueca);
  const testAlly = mkV('tet_baby_robot_waffle', 'brw_hand');
  assert.equal(canTetPlayCardAtLocation(g.players[0], testAlly, 0), false);
  assert.equal(canTetPlayCardAtLocation(g.players[0], testAlly, 3), true);

  g = handleTetFateCard(g, 1, 0, mkF('tet_f_production_sabotage', 'ps_1'));
  assert.equal(g.players[0].tetCannotPlayAlliesNextTurn, true);
  g = onTetStartTurn(g, 0);
  assert.equal(g.players[0].tetCannotPlayAlliesThisTurn, true);
  assert.equal(canPlayCard(g.players[0], testAlly).ok, false);
  g = onTetEndTurn(g, 0);
  assert.equal(g.players[0].tetCannotPlayAlliesThisTurn, false);
  assert.equal(canPlayCard(g.players[0], testAlly).ok, true);

  // 8. Bridge of Dreams returns a Hero from fateDiscard & decrements tetSweetHeroesVanquished by 1
  g.players[0].tetSweetHeroesVanquished = 2;
  g.players[0].fateDiscard.push(mkF('tet_f_waffle', 'waf_disc'));
  g = handleTetFateCard(g, 1, 0, mkF('tet_f_bridge_of_dreams', 'bod_1'));
  if (g.pending?.type === 'villain_choice') {
    const pickHero = g.pending.options.find((o) => o.id.includes('waf_disc')) ?? g.pending.options[0];
    g = resolveNewVillainChoice(g, pickHero.id);
  }
  if (g.pending?.type === 'villain_choice') {
    g = resolveNewVillainChoice(g, g.pending.options[0].id);
  }
  assert.equal(g.players[0].tetSweetHeroesVanquished, 1);

  // 9. Immediate victory: Vanquish 3 Sweet Heroes + have 3 Robot Allies in Laura's Room
  g.players[0].tetSweetHeroesVanquished = 2;
  g.players[0].locations[0].heroes = [];
  g.players[0].locations[0].allies = [
    mkV('tet_baby_robot_waffle', 'win_r1'),
    mkV('tet_robot_cake', 'win_r2'),
    mkV('tet_robot_pancake', 'win_r3'),
  ];
  // Vanquish Waffle at loc 1 using Baby Robot Waffle -> reaches 3 Sweet Heroes & already has 3 Robots in Laura's Room -> instant win!
  g.players[0].locations[1].heroes = [mkF('tet_f_waffle', 'waf_win')];
  g.pending = { type: 'vanquish_select', slotId: 'test_win_vanq', selectedAllyUids: [] };
  g = resolveVanquish(g, 1, 'waf_win', ['brw_1']);
  assert.equal(g.players[0].tetSweetHeroesVanquished, 3);
  assert.equal(g.status, 'gameover');
  assert.equal(g.winnerIndex, 0);

  // Also test winning via Artificial Bridge of Dreams moving 3rd Robot into Laura's Room
  let g2 = createGame('torta_evil_twin', 'prince_john', 'ai', 'normal', 809);
  g2.players[0].tetSweetHeroesVanquished = 3;
  g2.players[0].locations[0].allies = [
    mkV('tet_baby_robot_waffle', 'b_r1'),
    mkV('tet_robot_cake', 'b_r2'),
  ];
  g2.players[0].locations[3].allies = [mkV('tet_robot_pancake', 'b_r3')];
  g2 = handleTetPlayCard(g2, 0, mkV('tet_artificial_bridge', 'ab_1'))!;
  if (g2.pending?.type === 'villain_choice') {
    g2 = resolveNewVillainChoice(g2, g2.pending.options[0].id);
  }
  assert.equal(g2.players[0].locations[0].allies.length, 3);
  assert.equal(g2.status, 'gameover');
  assert.equal(g2.winnerIndex, 0);

  // Verify resolvePlayCard respects Panqueca block in engine
  let g3 = createGame('torta_evil_twin', 'prince_john', 'ai', 'normal', 810);
  const handAlly = mkV('tet_baby_robot_waffle', 'hand_brw');
  g3.players[0].hand = [handAlly];
  g3.players[0].power = 5;
  g3.players[0].locations[0].heroes = [mkF('tet_f_panqueca', 'panq_block')];
  g3.phase = 'actions';
  g3.pending = { type: 'play_card_target', slotId: 'tet_lair_play', cardUid: handAlly.uid };
  const blockedRes = resolvePlayCard(g3, handAlly.uid, 0);
  assert.equal(blockedRes.players[0].locations[0].allies.length, 0, 'resolvePlayCard must not allow Ally at Panqueca location');

  console.log("✓ Torta's Evil Twin mechanics passed");
}

function testAiMatchesForAll8() {
  const newIds: VillainId[] = [
    'davy_jones',
    'ernesto_de_la_cruz',
    'king_candy',
    'prince_hans',
    'sanderson_sisters',
    'shere_khan',
    'tamatoa',
    'torta_evil_twin',
  ];
  for (const id of newIds) {
    let g: GameState = createGame(
      [
        { villainId: id, isAi: true },
        { villainId: 'prince_john', isAi: true },
      ],
      'ai',
      'normal',
      999
    );
    const steps = id === 'torta_evil_twin' ? 40 : 30;
    for (let step = 0; step < steps && g.status === 'playing'; step++) {
      g = computeNextAiStep(g);
    }
    const prog = getObjectiveProgress(g.players[0]);
    assert.ok(prog.label.length > 0);
    // Sanity test resolveNewVillainChoice on non-choice returns unchanged
    assert.equal(resolveNewVillainChoice(g, 'x'), g);
  }
  console.log('✓ AI simulation passed for all 8 new villains (including Torta\'s Evil Twin)');
}

testShereKhan();
testDavyJones();
testTamatoa();
testPrinceHans();
testErnesto();
testSandersonSisters();
testKingCandy();
testTortaEvilTwin();
testAiMatchesForAll8();
console.log('ALL 8 NEW VILLAINS TESTS PASSED!');
