# Running state file template (the fourth pillar)
# The volatile companion to your durable config. Regenerate frequently.
# Checkpoint sequence: A, B, C … then A2, B2 … on wrap. Newest wins.
# Rule: if a line here would still be true in 60 days, it belongs in the
# DURABLE config, not here.

# STATE — Checkpoint [X]
# Created: [YYYY-MM-DD].  Pairs with: durable config v[N].

## NEW SINCE [previous checkpoint]
- [What changed this session that the next session must know.]

## TOP PRIORITY CARRYING IN
- [The single most time-sensitive item. Check this first next session.]

## LIVE KEEPER DOCS / RECORDS
- [name: identifier — current status]
- [name: identifier — current status]

## TO-DO LEDGER
- [ ] [open task]
- [ ] [open task]
# (Rebuild this list each session from state + inbox.)

## TRASH / CLEANUP QUEUE
- [Items flagged for manual deletion, with a findable link each.]

## SESSION MECHANICS
- Checkpoint sequence: … → [X] → [next].
- Durable config is v[N] (current).
- [Any tooling quirk worth remembering next session.]
