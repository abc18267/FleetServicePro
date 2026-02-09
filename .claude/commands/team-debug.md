---
description: Spawn a debugging team with competing hypotheses to find root causes faster
---
Create an agent team to investigate a bug using competing hypotheses.
Spawn 3-5 teammates, each investigating a different theory about the root cause.

Rules for the team:
- Each teammate MUST investigate a different hypothesis
- Teammates should actively try to disprove each other's theories
- When a teammate finds evidence, share it immediately with the team
- The theory that survives scrutiny is most likely the actual root cause

Teammate spawn prompts should each include:
- "Investigate the hypothesis that [specific theory]. Try to prove it
  AND try to find evidence that disproves the other teammates' theories.
  Share evidence with the team as you find it."

Have teammates debate findings like a scientific investigation.
Synthesize the conclusion when the team converges on a root cause.

Bug to investigate:
$ARGUMENTS
