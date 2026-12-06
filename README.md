# Three-axis Rubik’s Cube solver

[![Competition](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![Rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/Lancerzio/qqg-makefun-9fd2956d/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206/leaderboard)
[![Reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/Lancerzio/qqg-makefun-9fd2956d/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)

The solver starts with the official MIT-licensed two-phase reference, then searches for shorter answers in three rotated frames. In each frame it searches both the cube and its inverse with a fixed node allowance. Every reported move counts once in the half-turn metric. See NOTICE for the source and license of the search tables and cubie model.

Run with Node 22.22 using `MAKEFUN_INPUT_DIR=/path/to/input MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts`. Each input directory contains one cube.txt. The program writes a matching solution.txt for each cube.
