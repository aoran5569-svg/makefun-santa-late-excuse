# Santa's Late Delivery Excuse

[![make.fun bounty](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)

![rank](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9/aoran5569-svg/makefun-santa-late-excuse/rank.svg)

![reward](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9/aoran5569-svg/makefun-santa-late-excuse/reward.svg)

A dependency-free Node program whose entire output is one apology.
Santa reaches the door late, blames two vans blocking the lane, and
discovers that delivering everywhere still earns no priority label.
The humour comes from shrinking a magical night into ordinary traffic.

## How it works

- `main.ts` holds the sentence and checks it before writing anything.
- Checks cover emptiness, line breaks, length and stray outer spaces.
- The sentence lands in `entry.txt` with no trailing newline attached.
- `LICENSE` states the MIT terms covering this small repository.

## Running locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/santa-out node main.ts
cat /tmp/santa-out/entry.txt
```

Without that variable, the program writes under `/output` instead.
Node 22 or a newer release runs the TypeScript entry directly.
Repeated runs produce byte-identical output, as a one-liner should.
