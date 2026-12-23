---
target: Public landing page
total_score: 22
max_score: 32
na_heuristics: 7,9
p0_count: 0
p1_count: 3
timestamp: 2026-12-22T11-50-58Z
slug: src-components-landing-publiclandingpage-tsx
---
Method: dual-agent (A: design review · B: detector and browser evidence)

# Public landing page

Mostly authored for this product: the vet-time contradiction, passports in the tack room and "Save the group chat for horse photos" belong to nobody else. The hero line and photo would fit any equestrian app. Landing score 5.9/10 (typography 8, first impression 7, copy 7, mobile 7, story 6, atmosphere 6, scroll 5, path to signup 4, product proof 3).

| # | Heuristic | /4 | Evidence |
|---|---|---:|---|
| 1 | Status | 2 | Blank, then a "Loading page" screen with another header; the wipe often plays off-screen |
| 2 | Real-world fit | 4 | Fluent yard language |
| 3 | Control | 3 | Toggle works both ways, native scroll kept |
| 4 | Consistency | 2 | "See it in Paddock Pilot" shows no app |
| 5 | Error prevention | 3 | Clear labels |
| 6 | Recognition | 3 | Plans only in the footer |
| 7 | Efficiency | n/a | No repeated task |
| 8 | Minimalist | 3 | Focused |
| 9 | Error recovery | n/a | No form |
| 10 | Help | 2 | Nothing on cost or whether the yard must join |
| | Total | 22/32 | Acceptable |

## Priorities

1. P1 · Visitors scroll past the reveal ($impeccable animate). It runs on a 950ms timer in YardBoard.tsx `follow()`. At 800px/s the finished plan is on screen for 0ms while moving, at every size tested. Tie it to scroll position.
2. P1 · No signup until about 90% down ($impeccable layout). Put "Create your account" in the hero.
3. P1 · The product is never shown ($impeccable shape). Use a current app screen.
4. P2 · The server sends an empty page ($impeccable harden). AuthStateSwitch waits for Clerk, so the HTML has no headline. Render the signed-out page on the server.
5. P2 · The solo owner is missing ($impeccable clarify). Everything after the hero is about a shared yard.
6. P3 · public/landing/stable-command-center.png, the social share image, shows the old brand. Adam's bubble is 1.01:1 against the page.

Detector: 0 findings. No horizontal overflow or clipped text in English or Polish at five sizes. Only `.lp-ghost` is under 4.5:1.

## Direction

Scroll studies in docs/design/landing/scroll/. yard.html combines the strongest parts: the notes fly into Thursday's plan, the real timeline scrolls to an answer, and a stable door opens on the closing photograph. Horse photographs must be real and still.
