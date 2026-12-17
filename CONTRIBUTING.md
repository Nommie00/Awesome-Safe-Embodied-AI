# Contributing and editorial review

[Return to the index](README.md)

This is a local preview. Prepare changes locally. Publication is a separate decision.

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

- `id` and `paper` identify a canonical arXiv record. `title` and `authors` follow its reviewed byline. `posted` is the first posting, `added` is local inclusion and `reviewed` dates the snapshot. Use ISO dates. `venue` describes a separately identified publication, conference edition or attributed acceptance. `record` links supporting metadata, including Crossref JSON. With no separate record, consult the paper's comments. A null venue means publication status remains unverified.
- `categories` lists distinct numbers from 1 through 8, primary first. `tags` supplies searchable methods. `summary` explains the contribution. `evidence` identifies the emphasis of this entry, so it need not describe every result.
- `Formal` covers a theorem for a specified model or abstraction. `Statistical` covers an explicit probabilistic claim. Both require `conditions`. `Analysis` highlights theory or numerical analysis without indexing a deployment guarantee. `Empirical` highlights measured behavior. `Survey`, `Perspective` and `Infrastructure` identify reviews, arguments and supporting platforms.
- `simulation` and `hardware` accept true or null. Record `platform` for positive flags. Training in a simulator counts as simulation. Null and absent assets mean unverified, never a claim of absence.
- `assets` maps verified link types to HTTPS URLs. `license` records an identified SPDX code license checked against the linked repository metadata. The current open-source filter recognizes MIT, Apache-2.0 and BSD-3-Clause. Review and extend this set as needed.
- `reading` holds an optional question, problem, method, results, limits and source locator. `resources` contains independent official links with optional paper IDs. Keep source and asset labels aligned with the version described.

## Checks

```sh
python tools/build.py
python tools/build.py --check
python -m unittest discover -s tests
python tools/check_links.py
python tools/check_links.py --external
```

The last command needs internet access. Check that the arXiv metadata comparison passes and inspect the returned titles. Browser checks should cover direct file opening, a nested HTTP path, keyboard navigation, combined filters, empty results, reset, paper details, citation fallback and resource links.

The index does not redistribute articles or grant a project license. Keep all third-party credits and conditions with their sources.
