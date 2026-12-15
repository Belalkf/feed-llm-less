# Report selection review — December 15

A report can have up to 100,000 measured paths. Typing a goal or choosing one file used to search every row again, even if nothing was picked. The request now reads only picked indices for small selections. Sorting these indices keeps the original report order, including hidden picks. For large selections, the old linear scan stays. The starter scope, page filters and file facts do not change.

## Local checks

Linux, Node 22.16.0 and Python 3.13.5. All 17 report tests passed using the existing in-memory document and actual rendered demo. The copied source and existing test files match their GitHub blob hashes. New tests cover out-of-order picks, hidden files, task edits, deselection, clearing and dense selections across pages.

The following medians measure only the selection helper on 100,000 made-up rows, not drawing, copying or browser response time. Seven alternating rounds used 300 calls per small selection and 30 per large selection. Old and new rows matched in order for each workload. Both large-selection paths call the same linear scan.

| Picked rows | Old (ms) | New (ms) |
| ---: | ---: | ---: |
| 0 | 1.176 | <0.001 |
| 12 | 1.527 | 0.002 |
| 250 | 2.026 | 0.025 |
| 10,000 | 1.925 | 1.948 |
| 100,000 | 3.994 | 4.134 |

A separate filter-loop rewrite slowed narrow searches in an isolated test. It was not kept. The change does not claim token savings or a fixed browser speedup.

## Remaining checks

Use the full checkout and its installed tools. Run the existing Python, Node and package checks from Contributing, then open a made-up report with both a small and a large selection in the Mac browser. Check hidden picks, changing the task, clear and copy. Do not download new test tools just for this review. No visual or installed-package result is claimed here.

PR #9 merged during this review. With its exact new briefing and renderer sources, the 17 report checks and three starter selection tests passed again. Keep both changes; there were no shared edited files.

## Mac browser result

At `2c0de2b`, 61 Python and 17 Node checks passed. In installed headless Chromium 159.0.8154.59, a made-up 30-file report kept a hidden pick, updated the request after a task edit, copied the request through a test clipboard substitute, selected all 30 files and cleared all picks. The test removed the disposable repository after closing its browser. The full Treaner and Optize tracked inventories completed without read errors.

## Mac package check

At `292dc89`, the public-source guard reviewed 69 tracked text files with zero findings. Python 3.12.16 and the installed setuptools and wheel built both local archives from a clean Git snapshot. The checker rebuilt the source archive with the package index off. Both wheels contained the report assets and passed installed version, JSON, plan and static report commands in a disposable environment. The temporary packages and environment were removed.
