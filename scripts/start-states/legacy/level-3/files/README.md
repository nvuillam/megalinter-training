# reviewer-stats

> **Fictional story and code.** The practice project of the free
> [MegaLinter training](https://oxsecurity.github.io/megalinter-training/), Level 3.

reviewer-stats computes, every night, how long each pull request waited for its first review.
It was written years before Patchwork and nobody wants to rewrite it. Patchwork reads its numbers.
#How it runs
1. `scripts/nightly.sh` exports the pull requests
2. `stats/compute.py` computes the waiting times
3. `reports/*.sql` fill the dashboards
* Owner: the platform team
