---
layout: refactor-page
title: Rules
subtitle: Rules of game play
permalink: /board-games/refactor/rules/
---

## Objective

**Refactor** is a card game in which players construct, challenge, and correct algorithms. Players earn points by solving problems, demonstrating flaws in algorithms, and correcting errors.

## Components

- Instruction cards
- Cell cards
- Challenge cards

Instruction cards represent operations that may be performed by an algorithm. Cell cards identify the data locations upon which instructions operate. Challenge cards describe problems to be solved.


## Player Workspace

Each player maintains:

- A hand of at most five instruction cards.
- An algorithm space in which to construct an algorithm.
- Four personal discard piles, referred to as reserve piles.

A player's hand is private. Their algorithm space and the top card of each reserve pile are visible to all players.

Cell cards are freely available and do not count toward the hand limit.


## Setup

1. Shuffle the instruction cards to form a common draw pile.
2. Deal five instruction cards to each player.
3. Select a challenge and make it visible to all players.
4. Select a starting player.

All players attempt to solve the same challenge.

## Taking a Turn

At the beginning of their turn, a player draws one instruction card if they have fewer than five cards in their hand.

The player then performs one of the following actions:

- Construct
- Destruct
- Inject
- Discard

### *Construct*

Move one instruction card from their hand or the top of one of their reserve piles into their algorithm space.

The player may refactor their algorithm (i.e., rearrange the cards in the algorithm space).

Note: An algorithm under construction need not be complete or correct. Instruction cards may be placed in the algorithm space without their associated operands.

During refactoring, players may assign, remove, or change operands and rearrange their instruction cards.

When an algorithm is presented for review, every instruction must have all required operands, and all instruction cards in the algorithm space must be involved in the solution.

### *Destruct*
Remove one instruction card from their algorithm space and place it in the common discard pile.

The player may refactor their algorithm.


### *Inject*
Place a BUG card in your opponent's algorithm space.


### *Discard*
Move one instruction card from their hand onto one of their four reserve piles.

Only the top card of each reserve pile is available for future play.


## Refactoring
When permitted to refactor, a player may freely rearrange the instructions in their algorithm space and change their associated cell operands.

Refactoring does not permit the addition or removal of further instruction cards.

An instruction card placed in the algorithm space may never be returned to a player's hand or reserve piles.

An algorithm under construction need not be complete or correct.

## The Draw Pile

When the common draw pile is exhausted, shuffle the common discard pile to form a new draw pile.

## Presenting an Algorithm

When a player believes their algorithm solves the challenge, they may present it for review.

The presenter must explain how their algorithm satisfies the requirements of the challenge. 

All instruction cards in their algorithm space must be involved in the solution. There can be no BUG cards in the algorithm space. All BUGs must be removed before presenting an algorithm.

## Challenging an Algorithm

A player may challenge a presented algorithm by providing a counterexample: a valid input for which the algorithm fails to produce the required result.

The challenger provides the counterexample without explaining the cause of the failure or proposing a correction.

A successful challenge earns the challenger five points.

## Correcting an Algorithm

Following a successful challenge, the presenter is given one opportunity to correct their algorithm.

The presenter may perform one of the following actions:

- Add one instruction card from their hand or the top of one of their reserve piles.
- Remove one instruction card and place it in the common discard pile.
- Retain their existing collection of instruction cards.

In each case, the presenter may freely rearrange their instructions and change their associated operands.

All remaining instruction cards must be involved in the revised solution.

The presenter then submits the revised algorithm for review. If accepted, the presenter earns three points.

Other players may challenge the revised algorithm, but no points are awarded for doing so. The presenter is not given another correction opportunity.

## Scoring

| Achievement | Points |
|---|---:|
| Presenting an accepted original solution | 5 |
| Successfully challenging an original solution | 5 |
| Successfully correcting one's own algorithm | 3 |

## Reflection
Following the competitive portion of a round, players are encouraged to reflect on the algorithms developed during play.

Players may explain the causes of demonstrated failures, propose corrections, explore alternative solutions, discuss potential improvements, and share discoveries.

Reflection is collaborative and is not scored.

## Variations

### Team Play

Players may form teams. Each team shares a hand, an algorithm space, and four reserve piles. A team takes its turn as a single player.

### Solitaire

A single player attempts to construct an algorithm that satisfies the requirements of a challenge.