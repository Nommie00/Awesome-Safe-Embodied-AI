# Contributing and editorial review

[Return to the index](README.md)

Please open a focused pull request with source links and a short explanation of the change. Run the local checks below before submitting.

## Scope

Include public research that connects a hazard, failure or safety requirement to a robot, an embodied agent or a control method directly relevant to deployment. Prefer work with a clear test or claim. For security-related studies, describe defensive lessons at a high level and omit operational attack details.

## Review a paper

1. Open the paper and check the entire byline, title and first submission date. Compare DOI records or proceedings against the actual version. A conference submission alone does not establish acceptance.
2. Search the catalog by arXiv ID, DOI, normalized title and authors. Merge preprint and published versions of the same contribution. For overlapping follow-ups, identify what changed before counting a separate study.
3. Summarize the mechanism in original prose. Pick one primary area and add related areas only where the paper makes a relevant contribution. A benchmark counts once as a paper. Its software or data can also appear in the independent resource directory.
4. Trace each positive flag to the linked paper or project. A hardware photo alone is insufficient. Check the experiment, platform and metric. For reading notes, provide a table, figure or section locator, the comparator when relevant and an explicit limitation.
5. Inspect repositories for author attribution, actual implementation and license. Verify model and dataset links independently. An implementation license applies only to its stated scope. Hosting an artifact does not settle reuse rights.
6. Rebuild, run the checks below, review the diff and inspect both narrow and wide layouts. Resolve redirects, browser challenges and changed metadata manually before marking a link verified.

## Data contract

Edit [data/catalog.json](data/catalog.json). Generated Markdown and the standalone HTML are outputs. The current schema covers papers with an arXiv record. Extend the parser, citation renderer and tests before adding DOI-only sources.

- `id` and `paper` identify a canonical arXiv record. `title` and `authors` follow its reviewed byline. `posted` is the first posting, `added` is local inclusion and `reviewed` dates the snapshot. Use ISO dates. `venue` describes a publication, conference edition or attributed acceptance. `record` links the DOI resolver, proceedings or another human-readable source. With no separate record, consult the paper's comments. A null venue means publication status remains unverified.
- `publication` is null until a publication record is verified. Transcribe its title, ordered authors, container, year, type and available issue, pages, series and bare DOI separately. The edition year can differ from the proceedings publication year. Keep the authors of each version with that version. The Published filter includes only these records.
- `methods` may include multiple approaches. `task` and `system` describe the primary task and platform family, with a null family when unresolved. Preserve other platforms under `platform`. Check bilingual `aliases` against search results. Test both abbreviations and full phrases and avoid matches inside names.
- `categories` lists distinct numbers from 1 through 8, primary first. `tags` supplies searchable methods. `summary` explains the contribution. `evidence` identifies the emphasis of this entry, so it need not describe every result.
- `Formal` covers a theorem for a specified model or abstraction. `Statistical` covers an explicit probabilistic claim. Both require `conditions`. `Analysis` highlights theory or numerical analysis without indexing a deployment guarantee. `Empirical` highlights measured behavior. `Survey`, `Perspective` and `Infrastructure` identify reviews, arguments and supporting platforms.
- `simulation` and `hardware` accept true or null. Record `platform` for positive flags. Training in a simulator counts as simulation. Null and absent assets mean unverified, never a claim of absence.
- `assets` maps verified link types to HTTPS URLs. `license` records an identified code license checked against the linked repository metadata. The current open-source filter recognizes MIT, Apache-2.0, BSD-3-Clause and GPL-3.0. Check upstream details before reuse.
- `locator` identifies the evidence in the linked paper. Use precise sections, figures or named experiments wherever possible. `reading` holds an optional question, problem, method, results and limits. `resources` contains independent official links with optional paper IDs. Keep source and asset labels aligned with the version described.
- `stage` identifies the primary intervention or research focus. The action filter groups action filtering and controller takeover. Keep detection, training and benchmark evaluation separate. Use `limit` for a short caveat on a paper without a full reading note.
- In `paths`, specify a filter query and two or three distinct example IDs that actually match it. The website and both reading guides use these examples. Check the example pair in the browser after changing tags.
- For a version check, pin the full text and record `revision.version`, `revision.date`, `versionCheck.checked`, a source-specific note and any OpenReview forum. Keep the date of the first arXiv submission and use the reviewed byline. A submission, public article or rejection record cannot supply an accepted venue.

## Research synthesis

Edit the bilingual material under `synthesis` in the catalog. Keep the eight subject areas independent of intervention groups. Each stage maps to exactly one group. The evidence matrix counts each paper once, with hardware as an overlapping flag. A zero describes this collection only.

For each case, select three distinct papers with reading notes in first-posting order. Check each statement against its locator. Explain what the studies leave unresolved, propose a comparison with controls and denominators, and state an outcome that would weaken the interpretation. Label any invented numerical example explicitly. Do not infer influence, priority or a field-wide research gap from chronology.

Add an English and Chinese `audit` question to every record with both a conditional guarantee and hardware evidence. Ask how to test a premise without implying the original paper did or did not measure it. Run [synthesis checks](tests/synthesis.js) in a fresh preview after the existing browser suites.

## Research planner

Keep the planner offline. Use catalog identifiers for suggested sources and label the grasping exercise as hypothetical. Task and method filters come from the catalog. Spell out the evidence proxies in the [worksheet](guide/planner.md). Preserve the distinction between a reader's proposed study and an author's findings.

Run the optional [planner browser test](tests/planner_browser.py) with Python Playwright and its Chromium installed. It opens the standalone file and a temporary loopback preview. Pass a new output directory to save demonstration files. The test checks the existing browser suites, paper selection, manual edits, Markdown downloads, JSON round trips and rejection of malformed drafts.

## Checks

```sh
python tools/build.py
python tools/build.py --check
python -m unittest discover -s tests
python tools/check_links.py
python tools/check_links.py --external
```

The last command needs internet access. Check that the arXiv metadata comparison passes and inspect the returned titles. Browser checks should cover direct file opening, a nested HTTP path, keyboard navigation, combined filters, empty results, reset, paper details, citation fallback and resource links.

The audit returns a nonzero exit status for any URL without a direct page check. METADATA indicates a Crossref DOI match or an OpenReview forum and title match when the landing page could not be confirmed. Investigate UNVERIFIED entries manually. Check for generic homepages or browser challenges even among successful responses.

For navigation tests, open a paper from a filtered list, reload, then use Back and Forward. The share action on a local file copies only a fragment such as `#papers?paper=2403.02751`. On HTTP it copies a complete URL under the current base path. A shared paper link omits the search query.

Run [the browser checks](tests/browser.js) and then [comparison checks](tests/comparison.js) in the developer console of a fresh local preview. They exercise the map, filters, search, pagination, each detail dialog, resource types, citation text, comparison selection and history. Repeat at desktop and mobile widths for both file and nested HTTP URLs. Clipboard tests replace the interface temporarily to exercise success and denial without changing the system clipboard. Verify refresh separately.

### Updating benchmarks

Edit the benchmarks array in data/catalog.json. Keep keys and names stable for shared links and saved plans. Link the project and the primary results separately. Use Leaderboard for an official board, Archive for an older challenge and Study results for a paper or project comparison. Keep the review date distinct from any source update date. Leave the table date null when unavailable.

For each excerpt, match every row to the cited source. State the split, units, metric direction and any differences in inputs or trial counts. Keep simulation and hardware results in separate tables. Describe the comparison limits in both languages. Run the offline checks above and the browser suite with python tests/planner_browser.py using Playwright and Chromium.

See [Fork development](FORKING.md) for permission to extend the code in your own fork. The daily feed runs without an LLM. Keep model integrations in independent forks. Third-party material remains subject to its original terms.
