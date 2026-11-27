# Assignment 03 - Article to Knowledge Cards

Repository: <https://github.com/lih150-tech/assignment-03-article-to-knowledge-cards>

Hands-on practice for running a real JavaScript example locally: the unchanged
rule engine from **QIANwinner/article-to-knowledge-cards v1.1.1** is loaded by a
small local HTML runner, executed on a 710-character article, and then repeated
in the original GUI to compare outputs.

## Run in Google Colab

Open the notebook directly:

<https://colab.research.google.com/github/lih150-tech/assignment-03-article-to-knowledge-cards/blob/main/colab/Assignment_03_Colab.ipynb>

It clones this repository, checks the engine hash, runs `verify.js`, and displays
the same screenshots and JSON summary. The notebook is a reproducibility check;
the assignment's primary evidence remains the local Edge run.

## What is included

| Path | Purpose |
|---|---|
| `source/article-to-knowledge-cards-1.1.1/src/A03_LiHongbo_Practice.html` | Local runner used in the practice. It calls `Engine.generate` and prints the actual JSON summary. |
| `source/article-to-knowledge-cards-1.1.1/src/card-engine.js` | Upstream v1.1.1 engine, copied without modification. |
| `source/article-to-knowledge-cards-1.1.1/src/index.html` | Original upstream GUI, used for the second run. |
| `source/article-to-knowledge-cards-1.1.1/src/sample-street-trees.md` | The 710-character input article. |
| `screenshots/screenshot-1-environment.png` | Local project open in the browser, sample loaded, runner ready. |
| `screenshots/screenshot-2-execution.png` | `Engine.generate` executed; JSON summary and `Completed` status visible. |
| `screenshots/screenshot-3-output.png` | Original GUI showing three generated cards and the `原文未提供` flag. |
| `screenshots/screenshot-4-colab.png` | Google Colab run: Node.js 18.4.0 installed with `nodejs-bin`; `verify.js` passes. |
| `colab/Assignment_03_Colab.ipynb` | Colab notebook that clones the repository and repeats the verification. |
| `verify.js` | Recomputes the engine SHA-256 and asserts the expected output counts. |
| `docs/practice-log.md` | Step-by-step record of what was done and what was observed. |

## Source provenance

- Repository: <https://github.com/QIANwinner/article-to-knowledge-cards>
- Tag: `v1.1.1`
- Commit: `9f72326e35f3cc7ad3b09190cfd5ed8c11e8b7bf`
- License: MIT (upstream `LICENSE` is kept in
  `source/article-to-knowledge-cards-1.1.1/LICENSE`)
- `card-engine.js` SHA-256:
  `F1D43FBB978ABE4F7DD9B72E6139FC625FA66E48BB00D01C1AA496881A14417E`

The engine file is byte-for-byte the file from the tag. The HTML runner is the
only added executable layer.

## Reproduce the run

1. Open
   `source/article-to-knowledge-cards-1.1.1/src/A03_LiHongbo_Practice.html`
   directly in Microsoft Edge. No local server or package installation is
   required.
2. Confirm the page shows `710 characters` and the sample text.
3. Click **Run example**. The status changes from `Ready` to `Completed`.
4. Read the JSON summary on the right, or click **Download run result**.
5. To repeat in the original interface, open
   `source/article-to-knowledge-cards-1.1.1/src/index.html`, paste the sample,
   and click **生成卡片**.

Command-line verification:

```powershell
node verify.js
```

Expected output:

```json
{
  "cards": 3,
  "candidates": 9,
  "rejected": 6,
  "missingExplanations": 1,
  "coreKnowledge": [
    "This causes some rainwater to arrive at the soil later.",
    "Interception is a temporary delay in the movement of rainwater.",
    "Tree roots require enough soil space to spread and obtain water."
  ]
}
```

`verify.js` also prints `Verification passed: source hash and expected output match.`

## Repository status

The repository is public and MIT-licensed:

<https://github.com/lih150-tech/assignment-03-article-to-knowledge-cards>

To update it after changes:

```powershell
git add -A
git commit -m "Update practice notes"
git push
```

## What the practice shows

- The engine is deterministic and runs entirely on the CPU in the browser.
- Nine candidates produce three cards; six are rejected by the rule filter.
- The `Shade on sidewalks` section is dropped even though it contains a
  substantive point. Its sentences have no rule signal accepted by the engine.
- One card begins with `This`, so the card is not fully standalone. The engine
  exposes this as a missing-explanation / context problem rather than hiding it.
- The original GUI and the local runner produce the same three core statements.

## License

The upstream engine and GUI are MIT-licensed; see
`source/article-to-knowledge-cards-1.1.1/LICENSE`. The local runner, verification
script, screenshots, and documentation in this repository are also released
under the MIT License; see `LICENSE`.

## AI tool use

The upstream source was downloaded from GitHub, the runner and verification
script were drafted with AI assistance, and the screenshots were captured from
the actual local run. The same notebook was also executed in Google Colab.
The student reviewed the output and is responsible for the submitted report.
