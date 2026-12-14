# Support and checks

Feed LLM Less is an early version. It needs Python 3.9+ and Git.

| System | Support |
| --- | --- |
| macOS | Supported; local checks run here |
| Linux | Supported; the hosted workflow checks it |
| Native Windows | Unsupported: safe file reading needs POSIX features |
| WSL | Not checked |

The [Checks workflow](https://github.com/Belalkf/feed-llm-less/actions/workflows/ci.yml) shows results for each published change. See [Contributing](../CONTRIBUTING.md) to run the same checks.

Tests use made-up projects. They cover the command, file reading, report controls, and package installation. They do not prove screen-reader support or how every browser looks. Mobile layout, Linux browser appearance, and the interactive Finder launcher still need checks. A screenshot is only a view of one demo.

There is no measured token saving or independent test of an agent's decisions. The tool measures files and gives path hints. It does not parse or change the code, or start an agent. See [scan details](behavior.md).

Repository scanners can find some problems. Passing them does not prove that there are no bugs, secrets, or security risks.

## Local work-count checks

On December 14, 2026, a Linux x86_64 run with Python 3.13.5 compared the text reader and starter selection with [the earlier source](https://github.com/Belalkf/feed-llm-less/tree/b3912a5d30aa3f145c60bd7f9994e40517de19a0). Tests used made-up inputs and existing tools. Seven paired timing runs changed method order between rounds.

| Synthetic job | Earlier median | New median |
| --- | ---: | ---: |
| Read 2 MiB of 80-byte LF lines | 95.6 ms | 4.0 ms |
| Read 2 MiB of 80-byte CRLF lines | 91.3 ms | 4.7 ms |
| Read one 2 MiB line | 109.3 ms | 3.0 ms |
| Read 2 MiB of only LF bytes | 163.1 ms | 47.5 ms |
| Pick 12 from 100,000 inventory-ordered rows | 268.6 ms | 84.5 ms |

The reader returned the same full result or skip reason in 1,162 cases, including empty files, all short LF/CR combinations, chunk edges, long lines, invalid UTF-8 and NUL bytes. It keeps 64 KiB reads and the same file safety checks. Peak traced Python allocations on the dense LF case rose from about 137 kB to 1.20 MB; the extra space is bounded by the chunk, not the file length. The LF timing ranges were 91.6–98.4 and 3.6–4.6 ms.

The starter test used rows with random line counts and two review actions, sorted by descending line count and path, then selected the first 12 by the existing priority. The old two sorts and the new bounded selection returned identical rows and order. The ranges were 252.4–304.8 and 77.9–157.3 ms; peak traced allocations for selection alone fell from about 15.5 MB to 1.1 kB. A single full sort was also tested (140.3 ms median). The HTML renderer now calls the priority function once per row. The focused measurement and starter tests passed (11 methods). The isolated renderer test used a minimal HTML template; full report, Mac and package checks remain separate. These are local operations, not a measured whole-scan speedup or a token-saving claim.
