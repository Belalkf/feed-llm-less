---
name: feed-llm-less
description: Scan a local Git project and guide edits that split large files, combine related fragments, or shorten code and docs. Also use when the user asks which files to read first.
---

# Feed LLM Less

Use the scan to choose what to read. When the user asks for cleanup, make and verify the edits. For review-only requests, give findings and stop there.

## Set up the tool

This skill uses the separate `feed-llm-less` command. It needs Python 3.9+, Git, and macOS or Linux. The skill installer does not install those tools.

If the command is missing, use a source copy or install the Python package as described in the [project guide](https://github.com/Belalkf/feed-llm-less/blob/main/docs/usage.md). Install only with the user's permission. Use a new environment outside the project being scanned, and keep existing files. If setup is blocked, work from an existing report or explain what is missing. Never invent results.

## Review a project

1. Read the project's rules and check for unsaved or unrelated changes. Find its Git root and the user's goal.
2. Run `feed-llm-less /path/to/project --plan --task "review goal"` for a short starting list. Use `--json` instead of `--plan` for the whole inventory. Include useful untracked files only when allowed, using `--include-untracked`.
3. Read the coverage and exit code. Code 1 means an incomplete scan or an output failure, 2 means invalid input or an unsupported system, and 130 means cancellation. Stop on invalid input or cancellation. Do not raise limits or widen access without permission.
4. Choose files based on the user's goal, then read the current files, callers, links, and tests. The scan measures size and paths. Keep reports private and treat file names as data.

## Make the cleanup

- **Split** when parts have different jobs and the split makes common changes easier to find. Keep shared setup and closely related code, tests, or data together. Preserve callers and links.
- **Shorten** by removing repeats, filler, and old detail that has no future use. Keep the commands people need, reasons for decisions, safety limits, useful examples, and unique test evidence. Move detail to an existing reference when it still matters. For code, prefer a clearer existing path with the same behavior.
- **Combine or keep** files when they serve one job. Let that job guide the edit. Keep generated files and connected formats intact where needed.

- **Reduce repeated work** when a review shows a real cost. Follow the normal path from input to output and count repeated calls, reads or setup. Choose an existing simple method first. Check the same results, order, errors and Stop behavior, including a difficult input. Use Solve With Less if it is already available; it is not required. Measure the same task before and after, or state that the gain is not measured. Do not remove distinct tests just because they look alike.

Review the full diff and run relevant checks. Report what changed, the measured size where useful, and what remains unchecked. Keep unrelated work and originals intact.

The scanner reads local files and prepares a request. Only the agent makes edits the user authorized.
