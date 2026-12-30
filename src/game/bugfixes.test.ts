import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  cancelPendingInteraction,
  canFuryShrinkHero,
  confirmLocalHandoff,
  createGame,
  endTurn,
  getEffectiveCardCost,
  getHeroActionCoverCount,
  getLocationActionStates,
  isActionBlocked,
  isHeroEligibleForFateAttachment,
  isPlayerProtectedByFateToken,
  isRavenActionUsable,
  moveVillain,
  payToRemoveCleverDisguise,
  resolveConditionPrompt,
  resolveCruellaDevilishDefeat,
  resolveFateChoice,
  resolveFateTargetSelection,
  resolveHkCauldronStartDiscard,
  resolveHypnotizeHero,
  resolveLtThiefPick,
  resolveMoveAllyOrItem,
  resolveNewVillainChoice,
  resolvePlayCard,
  resolveShrinkHeroes,
  resolveSnakeAmI,
  resolveVanquish,
  triggerActionSlot,
} from './engine';
import { getAuthorizedOnlineSeats, validateHostSyncState } from './multiplayer';
import { checkNewVillainOpponentConditions } from './newVillains/conditions';
import { onSsVillainMove } from './newVillains/sandersonSisters';
import { onTamatoaHeroDefeated } from './newVillains/tamatoa';
import { VILLAINS } from './villains';
import type { CardInstance, FateCardInstance, PendingInteraction } from './types';

describe('Integral Bugfix Regression Suite', () => {
  it('1.1 Tamatoa No Tan Rudo increments tmNextTurnCostDiscount and applies on next turn', () => {
    let g = createGame(
      [
        { villainId: 'prince_john', isAi: false },
        { villainId: 'tamatoa', isAi: false },
      ],
      'ai',
      'normal',
      1001
    );
    const notSoTough: CardInstance = {
      uid: 'tm_cond_1',
      defId: 'tm_not_so_tough',
      name: 'No Tan Rudo',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'tm_not_so_tough',
    };
    const dummyCard: CardInstance = {
      uid: 'tm_dummy_1',
      defId: 'tm_shiny',
      name: 'Brillante',
      type: 'effect',
      cost: 3,
      description: '',
    };
    g.players[1].hand = [notSoTough, dummyCard];

    // Opponent (seat 0) plays an Ally with Strength <= 3, triggering tm_not_so_tough
    g = checkNewVillainOpponentConditions(g, 0, 1, { playedAllyStrength: 2 });
    assert.equal(g.pending?.type, 'condition_prompt');
    g = resolveConditionPrompt(g, true);

    assert.equal(g.players[1].tmNextTurnCostDiscount, 1);
    assert.equal(g.players[1].tmActiveCostDiscount ?? 0, 0);

    // Move P0 and end turn -> Tamatoa's turn begins, discount activates!
    g = moveVillain(g, 0);
    g = endTurn(g);
    if (g.phase === 'handoff') g = confirmLocalHandoff(g);
    assert.equal(g.activePlayerIndex, 1);
    assert.equal(g.players[1].tmActiveCostDiscount, 1);
    assert.equal(g.players[1].tmNextTurnCostDiscount, 0);
    assert.equal(getEffectiveCardCost(g.players[1], dummyCard), 2);

    // Move Tamatoa and end turn -> discount resets to 0
    g = moveVillain(g, 0);
    g = endTurn(g);
    assert.equal(g.players[1].tmActiveCostDiscount, 0);
    assert.equal(getEffectiveCardCost(g.players[1], dummyCard), 3);
  });

  it('1.2 Tamatoa Maui Estrella de Mar allows staying at current location on next turn', () => {
    let g = createGame('tamatoa', 'prince_john', 'ai', 'normal', 1002);
    g = moveVillain(g, 1);
    g.players[0].tmCanStayNextTurn = true;
    g = endTurn(g);
    g = moveVillain(g, 0);
    g = endTurn(g);

    assert.equal(g.activePlayerIndex, 0);
    assert.equal(g.players[0].tmCanStayThisTurn, true);
    assert.equal(g.players[0].canStayAtCurrentLocationThisTurn, true);
    assert.equal(g.players[0].currentLocation, 1);

    // Stay at location 1!
    g = moveVillain(g, 1);
    assert.equal(g.phase, 'actions');
    assert.equal(g.players[0].currentLocation, 1);
  });

  it('1.3 Prince Hans Tan Desesperada por Amor enables 1 uncovered action per adjacent location', () => {
    let g = createGame('prince_hans', 'prince_john', 'ai', 'normal', 1003);
    g = moveVillain(g, 1);
    g.players[0].phAdjacentActionsThisTurn = true;
    g.players[0].phUsedAdjacentLocsThisTurn = [];

    // Location 0 and 2 are adjacent to 1; location 3 is not
    const loc0States = getLocationActionStates(g.players[0], 0);
    const loc2States = getLocationActionStates(g.players[0], 2);
    const loc3States = getLocationActionStates(g.players[0], 3);

    assert.ok(loc0States.some((s) => s.viaHansAdjacent && s.available));
    assert.ok(loc2States.some((s) => s.viaHansAdjacent && s.available));
    assert.ok(loc3States.every((s) => !s.viaHansAdjacent));

    // Trigger a gain_power action in adjacent loc 0
    const powerSlot0 = loc0States.find((s) => s.slot.type === 'gain_power' && s.available);
    assert.ok(powerSlot0);
    const beforePower = g.players[0].power;
    g = triggerActionSlot(g, powerSlot0!.slot.id);
    assert.ok(g.players[0].power > beforePower);
    assert.ok(g.players[0].phUsedAdjacentLocsThisTurn?.includes(0));

    // Loc 0 should no longer offer adjacent actions, while loc 2 still does
    const loc0After = getLocationActionStates(g.players[0], 0);
    const loc2After = getLocationActionStates(g.players[0], 2);
    assert.ok(loc0After.every((s) => !s.viaHansAdjacent));
    assert.ok(loc2After.some((s) => s.viaHansAdjacent && s.available));
  });

  it('2.1 Attached & stolen items return to proper discard piles (Cruella, Lady Tremaine, Horned King)', () => {
    const fateAttach: FateCardInstance = {
      uid: 'fa_1',
      defId: 'test_fate_item',
      name: 'Objeto Destino',
      type: 'item',
      description: '',
    };
    const villainAttach: CardInstance = {
      uid: 'va_1',
      defId: 'test_villain_item',
      name: 'Objeto Villano',
      type: 'item',
      cost: 1,
      description: '',
    };

    // Cruella human devilish defeat
    let gc = createGame('cruella', 'prince_john', 'ai', 'normal', 2001);
    const heroC: FateCardInstance = {
      uid: 'h_c1',
      defId: 'cr_f_pongo',
      name: 'Pongo',
      type: 'hero',
      strength: 3,
      description: '',
      attachedItems: [fateAttach],
      stolenItems: [villainAttach],
    };
    const devilishCard: CardInstance = {
      uid: 'cr_dev_1',
      defId: 'cr_devilish',
      name: 'Diabólica',
      type: 'condition',
      cost: 0,
      description: '',
    };
    gc.players[0].hand.push(devilishCard);
    gc.players[0].locations[0].heroes.push(heroC);
    gc.pending = {
      type: 'cruella_devilish_defeat',
      playerIndex: 0,
      conditionCardUid: devilishCard.uid,
    };
    gc = resolveCruellaDevilishDefeat(gc, 0, heroC.uid);
    assert.ok(gc.players[0].fateDiscard.some((c) => c.uid === 'fa_1'));
    assert.ok(gc.players[0].villainDiscard.some((c) => c.uid === 'va_1'));

    // Lady Tremaine thief pick
    let glt = createGame('lady_tremaine', 'prince_john', 'ai', 'normal', 2002);
    const heroLt: FateCardInstance = {
      uid: 'h_lt1',
      defId: 'lt_f_jaq',
      name: 'Jaq',
      type: 'hero',
      strength: 1,
      description: '',
      attachedItems: [{ ...fateAttach, uid: 'fa_lt' }],
      stolenItems: [{ ...villainAttach, uid: 'va_lt' }],
    };
    glt.players[0].locations[1].heroes.push(heroLt);
    glt.pending = { type: 'lt_thief_pick', slotId: 'test_slot', cardUid: 'test_thief' };
    glt = resolveLtThiefPick(glt, 1, heroLt.uid);
    assert.ok(glt.players[0].fateDiscard.some((c) => c.uid === 'fa_lt'));
    assert.ok(glt.players[0].villainDiscard.some((c) => c.uid === 'va_lt'));

    // Horned King Cauldron start discard returns ally attachedItems
    let ghk = createGame('horned_king', 'prince_john', 'ai', 'normal', 2003);
    const allyHk: CardInstance = {
      uid: 'a_hk1',
      defId: 'hk_cauldron_born',
      name: 'Nacido del Caldero',
      type: 'ally',
      cost: 2,
      strength: 2,
      description: '',
      effectKey: 'hk_cauldron_born',
      attachedItems: [{ ...villainAttach, uid: 'va_hk' }],
    };
    ghk.players[0].locations[0].allies.push(allyHk);
    ghk.pending = { type: 'hk_cauldron_start_discard', playerIndex: 0 };
    ghk = resolveHkCauldronStartDiscard(ghk, 0, allyHk.uid);
    assert.ok(ghk.players[0].villainDiscard.some((c) => c.uid === 'va_hk'));
  });

  it('3.1 Gaston Lumière & Sra. Potts move Heroes (including Beast pushing Allies) in human & AI modes', () => {
    let g = createGame(
      [
        { villainId: 'prince_john', isAi: true },
        { villainId: 'gaston', isAi: false },
      ],
      'ai',
      'normal',
      3001
    );
    const beast: FateCardInstance = {
      uid: 'beast_1',
      defId: 'gs_f_beast',
      name: 'La Bestia',
      type: 'hero',
      strength: 5,
      description: '',
      effectKey: 'gaston_beast',
    };
    const ally: CardInstance = {
      uid: 'gs_ally_1',
      defId: 'gs_le_fou',
      name: 'LeFou',
      type: 'ally',
      cost: 1,
      strength: 1,
      description: '',
    };
    const lumiere: FateCardInstance = {
      uid: 'lum_1',
      defId: 'gs_f_lumiere',
      name: 'Lumière',
      type: 'hero',
      strength: 3,
      description: '',
      effectKey: 'gaston_lumiere',
    };
    g.players[1].locations[0].heroes.push(beast);
    g.players[1].locations[1].allies.push(ally);
    g.pending = {
      type: 'fate_choose',
      slotId: 'test_fate',
      targetPlayerIndex: 1,
      actorPlayerIndex: 0,
      revealedCards: [lumiere],
    };

    // AI resolves Lumière -> moves Beast to loc 1 (with Ally) and pushes Ally away!
    g = resolveFateChoice(g, lumiere.uid, 2);
    assert.ok(g.players[1].locations[1].heroes.some((h) => h.uid === 'beast_1'));
    assert.equal(g.players[1].locations[1].allies.length, 0);
    assert.ok(
      g.players[1].locations[0].allies.some((a) => a.uid === 'gs_ally_1') ||
        g.players[1].locations[2].allies.some((a) => a.uid === 'gs_ally_1')
    );

    // Explicit human extras for Sra. Potts
    const mrsPotts: FateCardInstance = {
      uid: 'potts_1',
      defId: 'gs_f_mrs_potts',
      name: 'Sra. Potts y Chip',
      type: 'hero',
      strength: 1,
      description: '',
      effectKey: 'gaston_mrs_potts',
    };
    g.players[0].isAi = false;
    g.pending = {
      type: 'fate_choose',
      slotId: 'test_fate',
      targetPlayerIndex: 1,
      actorPlayerIndex: 0,
      revealedCards: [mrsPotts],
    };
    g = resolveFateChoice(g, mrsPotts.uid, 3, {
      gastonMrsPottsMoves: [{ kind: 'hero', fromLocIdx: 1, cardUid: 'beast_1', toLocIdx: 0 }],
    });
    assert.ok(g.players[1].locations[0].heroes.some((h) => h.uid === 'beast_1'));
  });

  it('3.2 AI resolves Lady Tremaine Sweet Nightingale / Bibbidi & Scar Nala automatically', () => {
    // Scar Nala AI
    let gs = createGame(
      [
        { villainId: 'prince_john', isAi: true },
        { villainId: 'scar', isAi: false },
      ],
      'ai',
      'normal',
      3002
    );
    const timon: FateCardInstance = {
      uid: 'timon_1',
      defId: 'sc_f_timon',
      name: 'Timón',
      type: 'hero',
      strength: 2,
      description: '',
    };
    const nala: FateCardInstance = {
      uid: 'nala_1',
      defId: 'sc_f_nala',
      name: 'Nala',
      type: 'hero',
      strength: 4,
      description: '',
      effectKey: 'nala_move_hero',
    };
    gs.players[1].locations[0].heroes.push(timon);
    gs.pending = {
      type: 'fate_choose',
      slotId: 'test_fate',
      targetPlayerIndex: 1,
      actorPlayerIndex: 0,
      revealedCards: [nala],
    };
    gs = resolveFateChoice(gs, nala.uid, 0);
    // AI should move Timon out of loc 0 to an uncovered location
    assert.equal(gs.players[1].locations[0].heroes.some((h) => h.uid === 'timon_1'), false);

    // Lady Tremaine Bibbidi AI frees trapped hero
    let glt = createGame(
      [
        { villainId: 'prince_john', isAi: true },
        { villainId: 'lady_tremaine', isAi: false },
      ],
      'ai',
      'normal',
      3003
    );
    const cindy: FateCardInstance = {
      uid: 'cindy_1',
      defId: 'lt_f_cinderella',
      name: 'Cenicienta',
      type: 'hero',
      strength: 3,
      trapped: true,
      description: '',
    };
    const bibbidi: FateCardInstance = {
      uid: 'bib_1',
      defId: 'lt_f_bibbidi',
      name: 'Bibbidi-Bobbidi-Boo',
      type: 'effect',
      description: '',
      effectKey: 'lt_bibbidi',
    };
    glt.players[1].locations[0].heroes.push(cindy);
    glt.pending = {
      type: 'fate_choose',
      slotId: 'test_fate',
      targetPlayerIndex: 1,
      actorPlayerIndex: 0,
      revealedCards: [bibbidi],
    };
    glt = resolveFateChoice(glt, bibbidi.uid, 0);
    const cindyAfter = glt.players[1].locations.flatMap((l) => l.heroes).find((h) => h.uid === 'cindy_1');
    assert.equal(cindyAfter?.trapped, false);
  });

  it('4.1 Tamatoa Maui triggers before move (start of turn) and victory triggers IMMEDIATELY upon getting both Items into Guarida', () => {
    let g = createGame('tamatoa', 'prince_john', 'ai', 'normal', 4001);
    // Avoid end-of-turn Condition prompt interruption
    g.players[0].hand = g.players[0].hand.filter((c) => c.type !== 'condition');
    g = moveVillain(g, 0);
    // Put Maui at location 0
    g.players[0].locations[0].heroes.push({
      uid: 'maui_1',
      defId: 'tm_f_maui',
      name: 'Maui',
      type: 'hero',
      strength: 5,
      description: '',
    });
    const mauiDeckBefore = g.players[0].mauiDeck?.length ?? 0;
    // End Tamatoa turn -> P1 moves and ends turn -> start of Tamatoa's turn reveals Maui card BEFORE move!
    g = endTurn(g);
    g = moveVillain(g, 0);
    g = endTurn(g);
    if (g.pending?.type === 'condition_prompt') g = resolveConditionPrompt(g, false);
    assert.equal(g.activePlayerIndex, 0);
    assert.equal(g.phase, 'move');
    assert.equal((g.players[0].mauiDeck?.length ?? 0), mauiDeckBefore - 1);

    // Path A: Playing Maui's Hook directly to Guarida de Tamatoa (loc 2) while Heart is already there wins IMMEDIATELY
    let gPlay = createGame('tamatoa', 'prince_john', 'ai', 'normal', 4011);
    gPlay = moveVillain(gPlay, 0);
    const hookDef = VILLAINS.tamatoa.villainDeck.find((c) => c.defId === 'tm_mauis_hook')!;
    const hookCard: CardInstance = {
      uid: 'tm_hook_play',
      defId: hookDef.defId,
      name: hookDef.name,
      type: hookDef.type,
      cost: hookDef.cost,
      requiresLocation: hookDef.requiresLocation,
      effectKey: hookDef.effectKey,
      description: hookDef.description,
    };
    gPlay.players[0].power = 10;
    gPlay.players[0].hand = [hookCard];
    gPlay.players[0].locations[2].items.push({
      uid: 'tm_heart_lair',
      defId: 'tm_f_heart_of_te_fiti',
      name: 'Corazón de Te Fiti',
      type: 'item',
      cost: 0,
      requiresLocation: true,
      description: '',
    });
    const playSlot = gPlay.players[0].locations[0].actions.find((a) => a.type === 'play_card')!;
    gPlay = triggerActionSlot(gPlay, playSlot.id);
    gPlay = resolvePlayCard(gPlay, hookCard.uid, 2);
    assert.equal(gPlay.status, 'gameover');
    assert.equal(gPlay.winnerIndex, 0);

    // Path B: Moving Corazón de Te Fiti into Guarida de Tamatoa (loc 2) while Hook is already there wins IMMEDIATELY
    let gMove = createGame('tamatoa', 'prince_john', 'ai', 'normal', 4012);
    gMove = moveVillain(gMove, 1);
    const heartAt1: CardInstance = {
      uid: 'tm_heart_move',
      defId: 'tm_f_heart_of_te_fiti',
      name: 'Corazón de Te Fiti',
      type: 'item',
      cost: 0,
      requiresLocation: true,
      description: '',
    };
    gMove.players[0].locations[1].items.push(heartAt1);
    gMove.players[0].locations[2].items.push({
      uid: 'tm_hook_lair',
      defId: 'tm_mauis_hook',
      name: 'Anzuelo de Maui',
      type: 'item',
      cost: 0,
      requiresLocation: true,
      effectKey: 'tm_mauis_hook',
      description: '',
    });
    const moveSlot = gMove.players[0].locations[1].actions.find((a) => a.type === 'move_item_ally')!;
    gMove.pending = { type: 'move_ally_item', slotId: moveSlot.id };
    gMove = resolveMoveAllyOrItem(gMove, 1, heartAt1.uid, 2);
    assert.equal(gMove.status, 'gameover');
    assert.equal(gMove.winnerIndex, 0);

    // Path C: Heart attached to Moana at loc 2 alongside Hook does NOT win until Moana is defeated!
    let gMoana = createGame('tamatoa', 'prince_john', 'ai', 'normal', 4013);
    gMoana = moveVillain(gMoana, 2);
    gMoana.players[0].locations[2].items.push({
      uid: 'tm_hook_lair_2',
      defId: 'tm_mauis_hook',
      name: 'Anzuelo de Maui',
      type: 'item',
      cost: 0,
      requiresLocation: true,
      effectKey: 'tm_mauis_hook',
      description: '',
    });
    const moana: FateCardInstance = {
      uid: 'tm_moana_guard',
      defId: 'tm_f_moana',
      name: 'Moana',
      type: 'hero',
      strength: 4,
      description: '',
      attachedItems: [
        {
          uid: 'tm_heart_attached',
          defId: 'tm_f_heart_of_te_fiti',
          name: 'Corazón de Te Fiti',
          type: 'item',
          description: '',
        },
      ],
    };
    gMoana.players[0].locations[2].heroes.push(moana);
    assert.equal(gMoana.status, 'playing');
    gMoana = onTamatoaHeroDefeated(gMoana, 0, 2, moana);
    assert.equal(gMoana.status, 'gameover');
    assert.equal(gMoana.winnerIndex, 0);
  });

  it('4.2 Prince Hans Olaf prompts human for Frozen Ring & destination, and Binx uses valid opponent actorIndex', () => {
    let gh = createGame('prince_hans', 'prince_john', 'ai', 'normal', 4002);
    const loc1Acts = gh.players[0].locations[1].actions;
    gh.players[0].phFrozenRings = [
      { locationIndex: 1, actionId: loc1Acts[0].id },
      { locationIndex: 1, actionId: loc1Acts[1].id },
    ];
    gh.players[0].locations[1].heroes.push({
      uid: 'olaf_1',
      defId: 'ph_f_olaf',
      name: 'Olaf',
      type: 'hero',
      strength: 2,
      description: '',
    });
    gh = moveVillain(gh, 1);
    assert.equal(gh.pending?.type, 'villain_choice');
    assert.equal(gh.pending.handlerKey, 'ph_olaf_pick_ring');
    const ringCountBefore = gh.players[0].phFrozenRings?.length ?? 0;
    const pickRingId = gh.pending.options[1].id;
    gh = resolveNewVillainChoice(gh, pickRingId);
    assert.equal((gh.players[0].phFrozenRings?.length ?? 0), ringCountBefore - 1);
    assert.equal(gh.pending?.type, 'villain_choice');
    assert.equal(gh.pending.handlerKey, 'ph_olaf_move_loc');
    gh = resolveNewVillainChoice(gh, '3');
    assert.ok(gh.players[0].locations[3].heroes.some((h) => h.uid === 'olaf_1'));

    // Sanderson Sisters Binx reveals Effect -> passes opponent index (1), not 0, and discards Effect
    let gss = createGame('sanderson_sisters', 'prince_john', 'ai', 'normal', 4003);
    gss.players[0].locations[1].heroes.push({
      uid: 'binx_1',
      defId: 'ss_f_binx',
      name: 'Thackery Binx',
      type: 'hero',
      strength: 2,
      description: '',
    });
    const revealEffect: FateCardInstance = {
      uid: 'ss_eff_1',
      defId: 'ss_f_billys_help',
      name: 'La Ayuda de Billy',
      type: 'effect',
      description: '',
      effectKey: 'ss_f_billys_help',
    };
    gss.players[0].fateDeck.unshift(revealEffect);
    gss = onSsVillainMove(gss, 0, 1);
    assert.ok(gss.players[0].fateDiscard.some((c) => c.uid === 'ss_eff_1'));
    if (gss.pending?.type === 'villain_choice') {
      assert.notEqual(gss.pending.actorPlayerIndex, 0);
    }
  });

  it('4.3 Official 5-6 player Fate Token blocks consecutive targeting & Turn 1 starts off-board (-1)', () => {
    let g = createGame(
      [
        { villainId: 'prince_john', isAi: false },
        { villainId: 'maleficent', isAi: true },
        { villainId: 'jafar', isAi: true },
        { villainId: 'ursula', isAi: true },
        { villainId: 'hades', isAi: true },
      ],
      'ai',
      'normal',
      4004
    );

    // Turn 1 off-board start (-1) allows moving to location 0!
    assert.equal(g.players[0].currentLocation, -1);
    g = moveVillain(g, 0);
    assert.equal(g.players[0].currentLocation, 0);
    assert.equal(g.phase, 'actions');

    // Trigger Fate target selection -> target seat 1
    g.pending = { type: 'fate_select_target', slotId: 'test_fate' };
    g = resolveFateTargetSelection(g, 1);
    assert.equal(g.fateTokenHolderIndex, 1);
    assert.equal(isPlayerProtectedByFateToken(g, 1), true);
    assert.equal(isPlayerProtectedByFateToken(g, 2), false);

    // Attempting to target seat 1 again is rejected while seat 2 succeeds & transfers token
    g.pending = { type: 'fate_select_target', slotId: 'test_fate_2' };
    const blocked = resolveFateTargetSelection(g, 1);
    assert.equal(blocked.pending?.type, 'fate_select_target');

    const transferred = resolveFateTargetSelection(g, 2);
    assert.equal(transferred.fateTokenHolderIndex, 2);
    assert.equal(isPlayerProtectedByFateToken(transferred, 1), false);
    assert.equal(isPlayerProtectedByFateToken(transferred, 2), true);
  });

  it('5.1 Classic Conditions preserve resumePending and paid modals resist cancelPendingInteraction', () => {
    let g = createGame('prince_john', 'maleficent', 'ai', 'normal', 5001);
    const savedPending = { type: 'play_card_select' as const, slotId: 'pj_sf_play' };
    const condCard: CardInstance = {
      uid: 'cond_greed_1',
      defId: 'pj_greed',
      name: 'Codicia',
      type: 'condition',
      cost: 0,
      description: '',
    };
    g.players[0].hand = [condCard];
    g.pending = {
      type: 'condition_prompt',
      playerIndex: 0,
      cardUid: condCard.uid,
      conditionKind: 'greed',
      resumePending: savedPending,
    };

    // Declining restores savedPending
    const declined = resolveConditionPrompt(g, false);
    assert.deepEqual(declined.pending, savedPending);

    // Accepting Greed also restores savedPending
    const accepted = resolveConditionPrompt(g, true);
    assert.deepEqual(accepted.pending, savedPending);

    // Paid modals must NOT be cleared by cancelPendingInteraction
    const paidPendings: PendingInteraction[] = [
      { type: 'pete_mischief_recover', playerIndex: 0, conditionCardUid: 'c1' },
      { type: 'pete_outrage_move', playerIndex: 0, conditionCardUid: 'c2' },
      { type: 'be_prepared_pick', cardUid: 'c3', slotId: 's1', selectedCardUids: [] },
      { type: 'yzma_cruel_irony_pick', cardUid: 'c4', slotId: 's2' },
    ];
    for (const paidPending of paidPendings) {
      const testState = { ...g, pending: paidPending };
      const afterCancel = cancelPendingInteraction(testState);
      assert.equal(afterCancel.pending?.type, paidPending.type);
    }
  });

  it('6.1 Multiplayer host sync validation checks seat authorization and monotonic version', () => {
    let g = createGame(
      [
        { villainId: 'prince_john', isAi: false },
        { villainId: 'maleficent', isAi: false },
      ],
      'local',
      'normal',
      6001
    );
    assert.deepEqual(getAuthorizedOnlineSeats(g), [0]);
    assert.deepEqual(validateHostSyncState(g, 5, 0, 5), { accepted: true });
    assert.deepEqual(validateHostSyncState(g, 5, 1, 5), { accepted: false, reason: 'unauthorized_seat' });
    assert.deepEqual(validateHostSyncState(g, 5, 0, 4), { accepted: false, reason: 'stale_version' });

    // During a Condition prompt for seat 1, seat 1 is authorized!
    g.pending = {
      type: 'condition_prompt',
      playerIndex: 1,
      cardUid: 'c1',
      conditionKind: 'malice',
    };
    assert.deepEqual(getAuthorizedOnlineSeats(g), [1]);
    assert.equal(validateHostSyncState(g, 5, 1, 5).accepted, true);
    assert.deepEqual(validateHostSyncState(g, 5, 0, 5), { accepted: false, reason: 'unauthorized_seat' });
  });

  it('7.1 Official card copies, deck totals (30 / 15 / 14+1), and objective texts match Disney Villainous rules', () => {
    const sumCopies = (cards: Array<{ copies: number }>) => cards.reduce((s, c) => s + c.copies, 0);
    const getCopies = (cards: Array<{ defId: string; copies: number }>, defId: string) => {
      const found = cards.find((c) => c.defId === defId);
      assert.ok(found, `Missing card ${defId}`);
      return found.copies;
    };

    // 1. All 9 modified Villain decks sum to exactly 30
    const nineVillains = [
      'prince_john',
      'maleficent',
      'captain_hook',
      'queen_of_hearts',
      'jafar',
      'hades',
      'evil_queen',
      'horned_king',
      'oogie_boogie',
    ] as const;
    for (const vid of nineVillains) {
      assert.equal(sumCopies(VILLAINS[vid].villainDeck), 30, `${vid} villainDeck must sum to 30`);
    }

    // 2. Modified Fate deck totals (6 villains = 15, Oogie Boogie = 14 + Santa Atroz on board = 15)
    for (const vid of ['maleficent', 'captain_hook', 'queen_of_hearts', 'jafar', 'evil_queen', 'horned_king'] as const) {
      assert.equal(sumCopies(VILLAINS[vid].fateDeck), 15, `${vid} fateDeck must sum to 15`);
    }
    assert.equal(sumCopies(VILLAINS.oogie_boogie.fateDeck), 14, 'oogie_boogie fateDeck must sum to 14 (+ Santa Atroz = 15)');

    // 3. Exact copy counts per defId
    assert.equal(getCopies(VILLAINS.prince_john.villainDeck, 'pj_taxes'), 3);
    assert.equal(getCopies(VILLAINS.prince_john.villainDeck, 'pj_imprison'), 3);
    assert.equal(getCopies(VILLAINS.prince_john.villainDeck, 'pj_bow'), 2);
    assert.equal(getCopies(VILLAINS.prince_john.villainDeck, 'pj_intimidation'), 1);

    assert.equal(getCopies(VILLAINS.maleficent.villainDeck, 'mal_dreamless_sleep'), 2);
    assert.equal(getCopies(VILLAINS.maleficent.villainDeck, 'mal_dragon_form'), 3);
    assert.equal(getCopies(VILLAINS.maleficent.fateDeck, 'mal_f_guards'), 3);
    assert.equal(getCopies(VILLAINS.maleficent.fateDeck, 'mal_f_once_upon_a_dream'), 2);
    assert.equal(getCopies(VILLAINS.syndrome.villainDeck, 'syn_guards'), 3);

    assert.equal(getCopies(VILLAINS.captain_hook.villainDeck, 'hk_give_them_a_scare'), 3);
    assert.equal(getCopies(VILLAINS.captain_hook.villainDeck, 'hk_worthy_opponent'), 3);
    assert.equal(getCopies(VILLAINS.captain_hook.villainDeck, 'hk_cunning'), 2);
    assert.equal(getCopies(VILLAINS.captain_hook.villainDeck, 'hk_cutlass'), 2);
    assert.equal(getCopies(VILLAINS.captain_hook.villainDeck, 'hk_pirate_brute'), 2);
    assert.equal(getCopies(VILLAINS.captain_hook.villainDeck, 'hk_ingenious_device'), 1);
    assert.equal(getCopies(VILLAINS.captain_hook.fateDeck, 'hk_f_lost_boys'), 2);
    assert.equal(getCopies(VILLAINS.captain_hook.fateDeck, 'hk_f_splitting_headache'), 2);

    assert.equal(getCopies(VILLAINS.queen_of_hearts.villainDeck, 'qh_off_heads'), 3);
    assert.equal(getCopies(VILLAINS.queen_of_hearts.villainDeck, 'qh_stopwatch'), 1);
    assert.equal(getCopies(VILLAINS.queen_of_hearts.fateDeck, 'qh_f_im_late'), 2);
    assert.equal(getCopies(VILLAINS.queen_of_hearts.fateDeck, 'qh_f_rabbit_hole'), 1);

    assert.equal(getCopies(VILLAINS.jafar.villainDeck, 'jf_guard'), 3);
    assert.equal(getCopies(VILLAINS.jafar.villainDeck, 'jf_hourglass'), 2);
    assert.equal(getCopies(VILLAINS.jafar.fateDeck, 'jf_f_wish'), 3);
    assert.equal(getCopies(VILLAINS.jafar.fateDeck, 'jf_f_treachery'), 1);

    assert.equal(getCopies(VILLAINS.hades.villainDeck, 'hd_mortality_potion'), 3);
    assert.equal(getCopies(VILLAINS.hades.villainDeck, 'hd_planets_align'), 3);
    assert.equal(getCopies(VILLAINS.hades.villainDeck, 'hd_achilles_heel'), 2);
    assert.equal(getCopies(VILLAINS.hades.villainDeck, 'hd_chariot'), 1);

    assert.equal(getCopies(VILLAINS.evil_queen.villainDeck, 'eq_take_a_bite'), 5);
    assert.equal(getCopies(VILLAINS.evil_queen.villainDeck, 'eq_ill_fix_ya'), 3);
    assert.equal(getCopies(VILLAINS.evil_queen.villainDeck, 'eq_black_magic'), 2);
    assert.equal(getCopies(VILLAINS.evil_queen.villainDeck, 'eq_huntsman'), 1);
    assert.equal(getCopies(VILLAINS.evil_queen.fateDeck, 'eq_f_loves_first_kiss'), 2);
    assert.equal(getCopies(VILLAINS.evil_queen.fateDeck, 'eq_f_wishing_well'), 1);

    assert.equal(getCopies(VILLAINS.horned_king.villainDeck, 'hk_ancient_soldiers'), 5);
    assert.equal(getCopies(VILLAINS.horned_king.villainDeck, 'hk_cauldron_born'), 5);
    assert.equal(getCopies(VILLAINS.horned_king.villainDeck, 'hk_guard_dog'), 1);
    assert.equal(getCopies(VILLAINS.horned_king.villainDeck, 'hk_captured'), 1);
    assert.equal(getCopies(VILLAINS.horned_king.villainDeck, 'hk_our_hour'), 2);
    assert.equal(getCopies(VILLAINS.horned_king.fateDeck, 'hk_f_fair_folk'), 1);
    assert.equal(getCopies(VILLAINS.horned_king.fateDeck, 'hk_f_gurgis_sacrifice'), 1);
    assert.equal(getCopies(VILLAINS.horned_king.fateDeck, 'hk_f_believe_in_you'), 2);
    assert.equal(getCopies(VILLAINS.horned_king.fateDeck, 'hk_f_reunited'), 2);

    assert.equal(getCopies(VILLAINS.oogie_boogie.fateDeck, 'oogie_f_set_things_right'), 1);

    // 4. Exact objectiveShort & objectiveDetail texts
    assert.equal(VILLAINS.hades.objectiveShort, 'Comienza tu turno con 3 Titanes sin atrapar en el Monte Olimpo');
    assert.equal(
      VILLAINS.ratigan.objectiveShort,
      'Comienza tu turno con La Reina Robot en el Palacio de Buckingham (o vence a Basil si es descartada)'
    );
    assert.equal(
      VILLAINS.lotso.objectiveShort,
      'Ten a Buzz Lightyear y 4 Héroes con 0 de Fuerza en el Cuarto de las Orugas'
    );
    assert.equal(
      VILLAINS.tamatoa.objectiveShort,
      'Ten el Corazón de Te Fiti y el Anzuelo de Maui en la Guarida de Tamatoa'
    );
    assert.equal(
      VILLAINS.tamatoa.objectiveDetail,
      'Encuentra y juega el Anzuelo de Maui (de tu mazo de Villano) y recupera el Corazón de Te Fiti (oculto en tu mazo de Destino, usualmente custodiado por Moana). Ganas al instante en cuanto ambos Objetos estén en el lado de Tamatoa (sin adjuntar a Héroes) en la Guarida de Tamatoa.'
    );
  });
});

describe('5 Audited Villains Rules & AI Fixes', () => {
  it('1.1 Prince John Disfraz Ingenioso discards only 1 copy when paying 2 Power', () => {
    let g = createGame('prince_john', 'maleficent', 'ai', 'normal', 8101);
    g = moveVillain(g, 0);
    g.players[0].power = 6;
    const disguise1: FateCardInstance = {
      uid: 'cd_1',
      defId: 'pj_f_clever_disguise',
      name: 'Disfraz Ingenioso',
      type: 'item',
      description: '',
      effectKey: 'clever_disguise',
    };
    const disguise2: FateCardInstance = {
      uid: 'cd_2',
      defId: 'pj_f_clever_disguise',
      name: 'Disfraz Ingenioso',
      type: 'item',
      description: '',
      effectKey: 'clever_disguise',
    };
    const hero: FateCardInstance = {
      uid: 'h_pj_1',
      defId: 'pj_f_little_john',
      name: 'Pequeño Juan',
      type: 'hero',
      strength: 4,
      description: '',
      attachedItems: [disguise1, disguise2],
    };
    g.players[0].locations[0].heroes.push(hero);

    g = payToRemoveCleverDisguise(g, 0, 0, hero.uid);
    assert.equal(g.players[0].power, 4);
    assert.equal(g.players[0].locations[0].heroes[0].attachedItems?.length, 1);
    assert.equal(g.players[0].locations[0].heroes[0].attachedItems?.[0].uid, 'cd_2');
    assert.equal(g.players[0].fateDiscard.filter((c) => c.effectKey === 'clever_disguise').length, 1);

    // Paying 2 Power a second time removes the remaining copy
    g = payToRemoveCleverDisguise(g, 0, 0, hero.uid);
    assert.equal(g.players[0].power, 2);
    assert.equal(g.players[0].locations[0].heroes[0].attachedItems?.length, 0);
    assert.equal(g.players[0].fateDiscard.filter((c) => c.effectKey === 'clever_disguise').length, 2);
  });

  it('1.2 Prince John Arco y Flechas discards BOTH attached copies when saving an Ally in Vanquish', () => {
    let g = createGame('prince_john', 'maleficent', 'ai', 'normal', 8102);
    g = moveVillain(g, 0);
    const bow1: CardInstance = {
      uid: 'bow_1',
      defId: 'pj_bow',
      name: 'Arco y Flechas',
      type: 'item',
      cost: 1,
      description: '',
      attachToAlly: true,
      effectKey: 'bow_and_arrows',
    };
    const bow2: CardInstance = {
      uid: 'bow_2',
      defId: 'pj_bow',
      name: 'Arco y Flechas',
      type: 'item',
      cost: 1,
      description: '',
      attachToAlly: true,
      effectKey: 'bow_and_arrows',
    };
    const ally: CardInstance = {
      uid: 'pj_ally_1',
      defId: 'pj_rhino_guards',
      name: 'Guardias Rinoceronte',
      type: 'ally',
      cost: 3,
      strength: 4,
      description: '',
      attachedItems: [bow1, bow2],
    };
    const hero: FateCardInstance = {
      uid: 'pj_hero_1',
      defId: 'pj_f_friar_tuck',
      name: 'Fray Tuck',
      type: 'hero',
      strength: 3,
      description: '',
    };
    g.players[0].locations[0].allies.push(ally);
    g.players[0].locations[0].heroes.push(hero);
    g.pending = { type: 'vanquish_select', slotId: 'test_vanq', selectedAllyUids: [] };

    g = resolveVanquish(g, 0, hero.uid, [ally.uid]);
    assert.equal(g.players[0].locations[0].heroes.length, 0);
    assert.equal(g.players[0].locations[0].allies.length, 1);
    assert.equal(g.players[0].locations[0].allies[0].attachedItems?.length, 0);
    assert.equal(g.players[0].villainDiscard.filter((c) => c.effectKey === 'bow_and_arrows').length, 2);
  });

  it('1.3 Prince John resolves summon_robin_on_defeat BEFORE golden_arrow and handles Robin Hood already on board', () => {
    const robinCard: FateCardInstance = {
      uid: 'robin_1',
      defId: 'pj_f_robin',
      name: 'Robin Hood',
      type: 'hero',
      strength: 5,
      description: '',
      effectKey: 'robin_tax_drain',
    };
    const maidMarian: FateCardInstance = {
      uid: 'marian_1',
      defId: 'pj_f_maid_marian',
      name: 'Lady Marian',
      type: 'hero',
      strength: 3,
      description: '',
      effectKey: 'summon_robin_on_defeat',
    };
    const goldenArrow: CardInstance = {
      uid: 'ga_1',
      defId: 'pj_golden_arrow',
      name: 'Flecha Dorada',
      type: 'item',
      cost: 0,
      description: '',
      attachToAlly: true,
      effectKey: 'golden_arrow',
    };
    const ally: CardInstance = {
      uid: 'ally_ga_1',
      defId: 'pj_rhino_guards',
      name: 'Guardias Rinoceronte',
      type: 'ally',
      cost: 3,
      strength: 4,
      description: '',
      attachedItems: [goldenArrow],
    };

    // Case A: Robin Hood in fateDeck -> summoned BEFORE golden_arrow, so golden_arrow grants +1 Power (2 - 1 tax)
    let gA = createGame('prince_john', 'maleficent', 'ai', 'normal', 8103);
    gA = moveVillain(gA, 0);
    gA.players[0].power = 5;
    gA.players[0].fateDeck = [robinCard];
    gA.players[0].fateDiscard = [];
    gA.players[0].locations[1].heroes = [maidMarian];
    gA.players[0].locations[1].allies = [ally];
    gA.pending = { type: 'vanquish_select', slotId: 'test_vanq_a', selectedAllyUids: [] };

    gA = resolveVanquish(gA, 1, maidMarian.uid, [ally.uid]);
    assert.ok(gA.players[0].locations[1].heroes.some((h) => h.uid === 'robin_1'));
    assert.equal(gA.players[0].power, 6, 'Robin Hood tax (-1) must apply to golden_arrow (+2 -> +1)');

    // Case B: Robin Hood already on board at location 0 -> moves to location 1 (no duplicate), golden_arrow taxed
    let gB = createGame('prince_john', 'maleficent', 'ai', 'normal', 8104);
    gB = moveVillain(gB, 0);
    gB.players[0].power = 5;
    gB.players[0].fateDeck = [];
    gB.players[0].fateDiscard = [];
    gB.players[0].locations[0].heroes = [{ ...robinCard }];
    gB.players[0].locations[1].heroes = [{ ...maidMarian }];
    gB.players[0].locations[1].allies = [{ ...ally, attachedItems: [{ ...goldenArrow }] }];
    gB.pending = { type: 'vanquish_select', slotId: 'test_vanq_b', selectedAllyUids: [] };

    gB = resolveVanquish(gB, 1, maidMarian.uid, [ally.uid]);
    assert.equal(gB.players[0].locations[0].heroes.length, 0);
    assert.equal(gB.players[0].locations[1].heroes.filter((h) => h.defId === 'pj_f_robin').length, 1);
    assert.equal(gB.players[0].power, 6);
  });

  it('2.1 Maleficent move_item_ally allows moving Curses (and Raven recognizes Curses as usable)', () => {
    let g = createGame('maleficent', 'prince_john', 'ai', 'normal', 8201);
    g = moveVillain(g, 1);
    const curse: CardInstance = {
      uid: 'curse_1',
      defId: 'mal_green_fire',
      name: 'Fuego Verde',
      type: 'curse',
      cost: 3,
      description: '',
      effectKey: 'curse_green_fire',
    };
    g.players[0].locations[0].curses.push(curse);

    const moveSlot = g.players[0].locations
      .flatMap((l) => l.actions)
      .find((a) => a.type === 'move_item_ally')!;
    assert.ok(moveSlot);
    assert.equal(isRavenActionUsable(g.players[0], moveSlot), true);

    g.pending = { type: 'move_ally_item', slotId: moveSlot.id };
    g = resolveMoveAllyOrItem(g, 0, curse.uid, 1);
    assert.equal(g.players[0].locations[0].curses.length, 0);
    assert.equal(g.players[0].locations[1].curses.length, 1);
    assert.equal(g.players[0].locations[1].curses[0].uid, curse.uid);
  });

  it('2.2 Maleficent Forma de Dragón lasts across multiple Fate actions until start of her next turn', () => {
    let g = createGame(
      [
        { villainId: 'maleficent', isAi: false },
        { villainId: 'prince_john', isAi: false },
        { villainId: 'jafar', isAi: false },
      ],
      'ai',
      'normal',
      8202
    );
    g.players[0].power = 1;
    g.players[0].dragonFormFateBonusCount = 1;
    g.players[0].hand = [];
    g.players[1].hand = [];
    g.players[2].hand = [];
    g = moveVillain(g, 0);
    g = endTurn(g); // Seat 1's turn
    if (g.phase === 'handoff') g = confirmLocalHandoff(g);
    g = moveVillain(g, 0);

    // First Fate against Maleficent (from seat 1) -> +3 Power, dragonFormFateBonusCount stays 1
    g.pending = { type: 'fate_select_target', slotId: 'f_1' };
    g = resolveFateTargetSelection(g, 0);
    assert.equal(g.players[0].power, 4);
    assert.equal(g.players[0].dragonFormFateBonusCount, 1);
    g.pending = null;
    g = endTurn(g); // Seat 2's turn
    if (g.phase === 'handoff') g = confirmLocalHandoff(g);
    g = moveVillain(g, 0);

    // Second Fate against Maleficent (from seat 2) -> +3 Power again!
    g.pending = { type: 'fate_select_target', slotId: 'f_2' };
    g = resolveFateTargetSelection(g, 0);
    assert.equal(g.players[0].power, 7);
    assert.equal(g.players[0].dragonFormFateBonusCount, 1);
    g.pending = null;

    // End seat 2's turn -> start of Maleficent's next turn resets dragonFormFateBonusCount to 0
    g = endTurn(g);
    if (g.phase === 'handoff') g = confirmLocalHandoff(g);
    assert.equal(g.activePlayerIndex, 0);
    assert.equal(g.players[0].dragonFormFateBonusCount, 0);
  });

  it('2.3 Maleficent Fauna discards ONLY 1 copy of Sueño sin Ensueños', () => {
    let g = createGame('prince_john', 'maleficent', 'ai', 'normal', 8203);
    const ds1: CardInstance = {
      uid: 'ds_1',
      defId: 'mal_dreamless_sleep',
      name: 'Sueño sin Ensueños',
      type: 'curse',
      cost: 3,
      description: '',
      effectKey: 'curse_dreamless_sleep',
    };
    const ds2: CardInstance = {
      uid: 'ds_2',
      defId: 'mal_dreamless_sleep',
      name: 'Sueño sin Ensueños',
      type: 'curse',
      cost: 3,
      description: '',
      effectKey: 'curse_dreamless_sleep',
    };
    const fauna: FateCardInstance = {
      uid: 'fauna_1',
      defId: 'mal_f_fauna',
      name: 'Fauna',
      type: 'hero',
      strength: 2,
      description: '',
      effectKey: 'fauna_discard_dreamless',
    };
    g.players[1].locations[0].curses.push(ds1, ds2);
    g.pending = {
      type: 'fate_choose',
      slotId: 'f_fauna',
      targetPlayerIndex: 1,
      actorPlayerIndex: 0,
      revealedCards: [fauna],
    };

    g = resolveFateChoice(g, fauna.uid, 0);
    assert.equal(g.players[1].locations[0].curses.length, 1);
    assert.equal(g.players[1].locations[0].curses[0].uid, 'ds_2');
    assert.equal(g.players[1].villainDiscard.filter((c) => c.effectKey === 'curse_dreamless_sleep').length, 1);
  });

  it('3.1 Captain Hook blocks Polvo de Hadas & Provocar on Peter Pan while Hangman Tree is locked', () => {
    let g = createGame('prince_john', 'captain_hook', 'ai', 'normal', 8301);
    const hook = g.players[1];
    assert.equal(hook.locations[3].locked, true);

    const peterPan: FateCardInstance = {
      uid: 'pp_1',
      defId: 'hk_f_peter',
      name: 'Peter Pan',
      type: 'hero',
      strength: 8,
      description: '',
      effectKey: 'peter_pan_target',
    };
    const pixieDust: FateCardInstance = {
      uid: 'pd_1',
      defId: 'hk_f_pixie_dust',
      name: 'Polvo de Hadas',
      type: 'item',
      description: '',
      effectKey: 'pixie_dust_attach',
    };
    const taunt: FateCardInstance = {
      uid: 'taunt_1',
      defId: 'hk_f_taunt',
      name: 'Provocar',
      type: 'item',
      description: '',
      effectKey: 'taunt_attach',
    };
    hook.locations[0].heroes.push(peterPan);

    assert.equal(isHeroEligibleForFateAttachment(hook, hook.locations[0], peterPan, 'pixie_dust_attach'), false);
    assert.equal(isHeroEligibleForFateAttachment(hook, hook.locations[0], peterPan, 'taunt_attach'), false);

    // Attempting to attach Polvo de Hadas while locked discards it instead of attaching to Peter Pan
    g.pending = {
      type: 'fate_choose',
      slotId: 'f_pd',
      targetPlayerIndex: 1,
      actorPlayerIndex: 0,
      revealedCards: [pixieDust],
    };
    g = resolveFateChoice(g, pixieDust.uid, 0, peterPan.uid);
    assert.equal(g.players[1].locations[0].heroes[0].attachedItems?.length ?? 0, 0);
    assert.ok(g.players[1].fateDiscard.some((c) => c.uid === 'pd_1'));

    // Unlock Hangman's Tree -> both Polvo de Hadas and Provocar now attach to Peter Pan
    g.players[1].locations[3].locked = false;
    assert.equal(
      isHeroEligibleForFateAttachment(g.players[1], g.players[1].locations[0], peterPan, 'pixie_dust_attach'),
      true
    );
    assert.equal(
      isHeroEligibleForFateAttachment(g.players[1], g.players[1].locations[0], peterPan, 'taunt_attach'),
      true
    );
    g.pending = {
      type: 'fate_choose',
      slotId: 'f_taunt',
      targetPlayerIndex: 1,
      actorPlayerIndex: 0,
      revealedCards: [taunt],
    };
    g = resolveFateChoice(g, taunt.uid, 0, peterPan.uid);
    assert.ok(g.players[1].locations[0].heroes[0].attachedItems?.some((i) => i.uid === 'taunt_1'));
  });

  it('3.2 Captain Hook logs use "Oponente Digno" consistently', () => {
    let g = createGame('captain_hook', 'prince_john', 'ai', 'normal', 8302);
    g = moveVillain(g, 0);
    g.players[0].power = 5;
    const worthyCard: CardInstance = {
      uid: 'wo_1',
      defId: 'hk_worthy_opponent',
      name: 'Oponente Digno',
      type: 'effect',
      cost: 1,
      description: '',
      effectKey: 'worthy_opponent',
    };
    g.players[0].hand = [worthyCard];
    const playSlot = g.players[0].locations[0].actions.find((a) => a.type === 'play_card')!;
    g = triggerActionSlot(g, playSlot.id);
    g = resolvePlayCard(g, worthyCard.uid, 0);
    assert.ok(g.log.some((entry) => entry.message.includes('Oponente Digno')));
    assert.equal(g.log.some((entry) => entry.message.includes('Rival Digno')), false);
  });

  it('4.1 Queen of Hearts action coverage: Enlarged=3, Shrunk=1, Normal=2 with Enlarged > Shrunk > Normal priority', () => {
    const g = createGame('queen_of_hearts', 'prince_john', 'ai', 'normal', 8401);
    const baseLoc = g.players[0].locations[0];
    const topSlots = baseLoc.actions.filter((a) => a.position === 'top');
    const bottomSlots = baseLoc.actions.filter((a) => a.position === 'bottom');
    assert.equal(topSlots.length, 2);
    assert.equal(bottomSlots.length, 2);

    const makeHero = (uid: string, sizeState: 'normal' | 'shrunk' | 'enlarged'): FateCardInstance => ({
      uid,
      defId: 'qh_f_dodo',
      name: 'Dodo',
      type: 'hero',
      strength: 2,
      description: '',
      sizeState,
    });

    // Normal covers 2 (both top, neither bottom)
    const locNormal = { ...baseLoc, heroes: [makeHero('h1', 'normal')] };
    assert.equal(getHeroActionCoverCount(locNormal), 2);
    assert.equal(isActionBlocked(locNormal, topSlots[0]), true);
    assert.equal(isActionBlocked(locNormal, topSlots[1]), true);
    assert.equal(isActionBlocked(locNormal, bottomSlots[0]), false);
    assert.equal(isActionBlocked(locNormal, bottomSlots[1]), false);

    // Shrunk covers 1 (only top[0])
    const locShrunk = { ...baseLoc, heroes: [makeHero('h2', 'shrunk')] };
    assert.equal(getHeroActionCoverCount(locShrunk), 1);
    assert.equal(isActionBlocked(locShrunk, topSlots[0]), true);
    assert.equal(isActionBlocked(locShrunk, topSlots[1]), false);
    assert.equal(isActionBlocked(locShrunk, bottomSlots[0]), false);

    // Enlarged covers 3 (top[0], top[1], bottom[0]; bottom[1] remains open)
    const locEnlarged = { ...baseLoc, heroes: [makeHero('h3', 'enlarged')] };
    assert.equal(getHeroActionCoverCount(locEnlarged), 3);
    assert.equal(isActionBlocked(locEnlarged, topSlots[0]), true);
    assert.equal(isActionBlocked(locEnlarged, topSlots[1]), true);
    assert.equal(isActionBlocked(locEnlarged, bottomSlots[0]), true);
    assert.equal(isActionBlocked(locEnlarged, bottomSlots[1]), false);

    // Priority: Shrunk + Normal -> 1; Enlarged + Shrunk -> 3; Enlarged + Normal -> 3
    assert.equal(getHeroActionCoverCount({ ...baseLoc, heroes: [makeHero('a', 'normal'), makeHero('b', 'shrunk')] }), 1);
    assert.equal(getHeroActionCoverCount({ ...baseLoc, heroes: [makeHero('a', 'shrunk'), makeHero('b', 'enlarged')] }), 3);
    assert.equal(getHeroActionCoverCount({ ...baseLoc, heroes: [makeHero('a', 'normal'), makeHero('b', 'enlarged')] }), 3);
  });

  it('4.2 Queen of Hearts Furia only shrinks Normal Heroes (cannot normalize Enlarged Heroes)', () => {
    let g = createGame('queen_of_hearts', 'prince_john', 'ai', 'normal', 8402);
    const enlargedHero: FateCardInstance = {
      uid: 'qh_enl',
      defId: 'qh_f_dodo',
      name: 'Dodo',
      type: 'hero',
      strength: 2,
      description: '',
      sizeState: 'enlarged',
    };
    const normalHero: FateCardInstance = {
      uid: 'qh_norm',
      defId: 'qh_f_mad_hatter',
      name: 'Sombrerero Loco',
      type: 'hero',
      strength: 4,
      description: '',
      sizeState: 'normal',
    };
    const shrunkHero: FateCardInstance = {
      uid: 'qh_shr',
      defId: 'qh_f_dormouse',
      name: 'Lirón',
      type: 'hero',
      strength: 2,
      description: '',
      sizeState: 'shrunk',
    };
    assert.equal(canFuryShrinkHero(enlargedHero), false);
    assert.equal(canFuryShrinkHero(shrunkHero), false);
    assert.equal(canFuryShrinkHero(normalHero), true);

    const furyCard: CardInstance = {
      uid: 'qh_fury_1',
      defId: 'qh_fury',
      name: 'Furia',
      type: 'condition',
      cost: 0,
      description: '',
      effectKey: 'condition_fury',
    };
    g.players[0].hand = [furyCard];
    g.players[0].locations[0].heroes = [enlargedHero, normalHero];
    g.pending = {
      type: 'shrink_select_heroes',
      playerIndex: 0,
      mode: 'fury',
      cardUid: furyCard.uid,
      maxCount: 2,
    };

    // Trying to pick ONLY the Enlarged hero with Fury is rejected
    const rejected = resolveShrinkHeroes(g, [enlargedHero.uid]);
    assert.equal(rejected.pending?.type, 'shrink_select_heroes');
    assert.equal(rejected.players[0].locations[0].heroes[0].sizeState, 'enlarged');

    // Picking both shrinks ONLY the Normal hero and leaves the Enlarged hero Enlarged
    const applied = resolveShrinkHeroes(g, [enlargedHero.uid, normalHero.uid]);
    assert.equal(applied.pending, null);
    assert.equal(applied.players[0].locations[0].heroes.find((h) => h.uid === 'qh_enl')?.sizeState, 'enlarged');
    assert.equal(applied.players[0].locations[0].heroes.find((h) => h.uid === 'qh_norm')?.sizeState, 'shrunk');
  });

  it('5.1 Jafar Lámpara Mágica finds Genie in board heroes (preserving Fate items) or hypnotized allies (discarding Villain items)', () => {
    const lampDef = VILLAINS.jafar.villainDeck.find((c) => c.defId === 'jf_lamp')!;
    const makeLamp = (uid: string): CardInstance => ({
      uid,
      defId: lampDef.defId,
      name: lampDef.name,
      type: lampDef.type,
      cost: lampDef.cost,
      requiresLocation: lampDef.requiresLocation,
      effectKey: lampDef.effectKey,
      description: lampDef.description,
    });
    const genieFate: FateCardInstance = {
      uid: 'genie_1',
      defId: 'jf_f_genie',
      name: 'El Genio',
      type: 'hero',
      strength: 6,
      description: '',
      effectKey: 'genie_hero',
    };
    const wishItem: FateCardInstance = {
      uid: 'wish_1',
      defId: 'jf_f_wish',
      name: 'Deseo',
      type: 'item',
      description: '',
      effectKey: 'wish_attach',
    };
    const scimitarItem: CardInstance = {
      uid: 'scim_1',
      defId: 'jf_scimitar',
      name: 'Cimitarra',
      type: 'item',
      cost: 1,
      description: '',
      attachToAlly: true,
      effectKey: 'scimitar',
    };

    // Case A: Genie is already a Hero at location 1 with Wish attached -> moves to Cave of Wonders (loc 3) preserving Wish
    let gA = createGame('jafar', 'prince_john', 'ai', 'normal', 8501);
    gA = moveVillain(gA, 0);
    gA.players[0].power = 10;
    gA.players[0].locations[3].locked = false;
    gA.players[0].fateDeck = gA.players[0].fateDeck.filter((c) => c.defId !== 'jf_f_genie');
    gA.players[0].fateDiscard = [];
    gA.players[0].locations[1].heroes = [{ ...genieFate, attachedItems: [wishItem] }];
    const lampA = makeLamp('lamp_a');
    gA.players[0].hand = [lampA];
    const playSlotA = gA.players[0].locations[0].actions.find((a) => a.type === 'play_card')!;
    gA = triggerActionSlot(gA, playSlotA.id);
    gA = resolvePlayCard(gA, lampA.uid, 3);

    assert.equal(gA.players[0].locations[1].heroes.length, 0);
    const genieAtCaveA = gA.players[0].locations[3].heroes.find((h) => h.defId === 'jf_f_genie');
    assert.ok(genieAtCaveA);
    assert.equal(genieAtCaveA!.attachedItems?.length, 1);
    assert.equal(genieAtCaveA!.attachedItems?.[0].uid, 'wish_1');

    // Case B: Genie was previously hypnotized at location 0 with Scimitar attached -> restored as Hero at Cave (loc 3) & Scimitar goes to villainDiscard
    let gB = createGame('jafar', 'prince_john', 'ai', 'normal', 8502);
    gB = moveVillain(gB, 0);
    gB.players[0].power = 10;
    gB.players[0].locations[3].locked = false;
    gB.players[0].fateDeck = gB.players[0].fateDeck.filter((c) => c.defId !== 'jf_f_genie');
    gB.players[0].fateDiscard = [];
    gB.players[0].locations[0].allies = [
      {
        uid: genieFate.uid,
        defId: genieFate.defId,
        name: genieFate.name,
        type: 'ally',
        cost: 0,
        strength: 6,
        description: '',
        isHypnotizedHero: true,
        originalFateCard: { ...genieFate },
        attachedItems: [scimitarItem],
      },
    ];
    const lampB = makeLamp('lamp_b');
    gB.players[0].hand = [lampB];
    const playSlotB = gB.players[0].locations[0].actions.find((a) => a.type === 'play_card')!;
    gB = triggerActionSlot(gB, playSlotB.id);
    gB = resolvePlayCard(gB, lampB.uid, 3);

    assert.equal(gB.players[0].locations[0].allies.length, 0);
    assert.ok(gB.players[0].locations[3].heroes.some((h) => h.defId === 'jf_f_genie'));
    assert.ok(gB.players[0].villainDiscard.some((c) => c.uid === 'scim_1'));
    assert.equal(gB.players[0].locations[3].items.some((c) => c.uid === 'scim_1'), false);
  });

  it('5.2 Jafar defeating Aladdin/Abu returns jf_scimitar to villainDiscard and other stolen items to loc.items across vanquish, snake, and hypnotize', () => {
    const makeScimitar = (uid: string): CardInstance => ({
      uid,
      defId: 'jf_scimitar',
      name: 'Cimitarra',
      type: 'item',
      cost: 1,
      description: '',
      attachToAlly: true,
      effectKey: 'scimitar',
    });
    const makeLamp = (uid: string): CardInstance => ({
      uid,
      defId: 'jf_lamp',
      name: 'Lámpara Mágica',
      type: 'item',
      cost: 4,
      requiresLocation: true,
      description: '',
      effectKey: 'magic_lamp',
    });
    const makeAladdin = (uid: string, stolen: CardInstance[]): FateCardInstance => ({
      uid,
      defId: 'jf_f_aladdin',
      name: 'Aladdín',
      type: 'hero',
      strength: 4,
      description: '',
      effectKey: 'steal_item_on_enter',
      stolenItems: stolen,
    });

    // Route 1: Vanquish
    let g1 = createGame('jafar', 'prince_john', 'ai', 'normal', 8511);
    g1 = moveVillain(g1, 0);
    g1.players[0].locations[0].heroes = [makeAladdin('al_1', [makeScimitar('sc_1'), makeLamp('lp_1')])];
    g1.players[0].locations[0].allies = [
      { uid: 'gd_1', defId: 'jf_guard', name: 'Guardia de Palacio', type: 'ally', cost: 2, strength: 4, description: '' },
    ];
    g1.pending = { type: 'vanquish_select', slotId: 'v_1', selectedAllyUids: [] };
    g1 = resolveVanquish(g1, 0, 'al_1', ['gd_1']);
    assert.ok(g1.players[0].locations[0].items.some((i) => i.uid === 'lp_1'));
    assert.equal(g1.players[0].locations[0].items.some((i) => i.uid === 'sc_1'), false);
    assert.ok(g1.players[0].villainDiscard.some((i) => i.uid === 'sc_1'));

    // Route 2: A Snake Am I
    let g2 = createGame('jafar', 'prince_john', 'ai', 'normal', 8512);
    g2 = moveVillain(g2, 0);
    g2.players[0].power = 10;
    const snakeCard: CardInstance = {
      uid: 'snk_1',
      defId: 'jf_snake',
      name: 'Una Serpiente Soy',
      type: 'effect',
      cost: 2,
      description: '',
      effectKey: 'a_snake_am_i',
    };
    g2.players[0].hand = [snakeCard];
    g2.players[0].locations[0].heroes = [makeAladdin('al_2', [makeScimitar('sc_2'), makeLamp('lp_2')])];
    g2.pending = { type: 'snake_select_hero', slotId: 's_2', cardUid: snakeCard.uid };
    g2 = resolveSnakeAmI(g2, 0, 'al_2');
    assert.ok(g2.players[0].locations[0].items.some((i) => i.uid === 'lp_2'));
    assert.equal(g2.players[0].locations[0].items.some((i) => i.uid === 'sc_2'), false);
    assert.ok(g2.players[0].villainDiscard.some((i) => i.uid === 'sc_2'));

    // Route 3: Hypnotize
    let g3 = createGame('jafar', 'prince_john', 'ai', 'normal', 8513);
    g3 = moveVillain(g3, 0);
    g3.players[0].power = 10;
    const hypCard: CardInstance = {
      uid: 'hyp_1',
      defId: 'jf_hypnotize',
      name: 'Hipnotizar',
      type: 'effect',
      cost: 0,
      description: '',
      effectKey: 'hypnotize_hero',
    };
    g3.players[0].hand = [hypCard];
    g3.players[0].locations[0].heroes = [makeAladdin('al_3', [makeScimitar('sc_3'), makeLamp('lp_3')])];
    g3.pending = { type: 'hypnotize_select_hero', slotId: 's_3', cardUid: hypCard.uid };
    g3 = resolveHypnotizeHero(g3, 0, 'al_3');
    assert.ok(g3.players[0].locations[0].items.some((i) => i.uid === 'lp_3'));
    assert.equal(g3.players[0].locations[0].items.some((i) => i.uid === 'sc_3'), false);
    assert.ok(g3.players[0].villainDiscard.some((i) => i.uid === 'sc_3'));
  });
});

