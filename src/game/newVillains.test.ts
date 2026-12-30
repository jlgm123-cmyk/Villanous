import assert from 'node:assert/strict';
import {
  createGame,
  endTurn,
  getAllyEffectiveStrength,
  getHeroEffectiveStrength,
  getLocationActionStates,
  getObjectiveProgress,
  moveVillain,
  resolveNewVillainChoice,
} from './engine';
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

  // Add Maui's Hook at loc 2 -> instant win!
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

function testAiMatchesForAll7() {
  const newIds: VillainId[] = [
    'davy_jones',
    'ernesto_de_la_cruz',
    'king_candy',
    'prince_hans',
    'sanderson_sisters',
    'shere_khan',
    'tamatoa',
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
    for (let step = 0; step < 30 && g.status === 'playing'; step++) {
      g = computeNextAiStep(g);
    }
    const prog = getObjectiveProgress(g.players[0]);
    assert.ok(prog.label.length > 0);
    // Sanity test resolveNewVillainChoice on non-choice returns unchanged
    assert.equal(resolveNewVillainChoice(g, 'x'), g);
  }
  console.log('✓ AI simulation (30 steps each) passed for all 7 new villains');
}

testShereKhan();
testDavyJones();
testTamatoa();
testPrinceHans();
testErnesto();
testSandersonSisters();
testKingCandy();
testAiMatchesForAll7();
console.log('ALL 7 NEW VILLAINS TESTS PASSED!');
