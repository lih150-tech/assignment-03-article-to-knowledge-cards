# Practice log

Date: 2026-11-27
Machine: Windows, Microsoft Edge, local file execution
Student: Li Hongbo

## 1. Source acquisition

- Downloaded `https://github.com/QIANwinner/article-to-knowledge-cards/archive/refs/tags/v1.1.1.zip`.
- Resolved the tag through the GitHub API: tag `v1.1.1` points to commit
  `9f72326e35f3cc7ad3b09190cfd5ed8c11e8b7bf`.
- Copied the upstream `src/` directory and `LICENSE` into
  `source/article-to-knowledge-cards-1.1.1/` without editing the engine.
- Computed the SHA-256 of `card-engine.js`:
  `F1D43FBB978ABE4F7DD9B72E6139FC625FA66E48BB00D01C1AA496881A14417E`.

## 2. Local runner

- Added `A03_LiHongbo_Practice.html` in the same directory as the engine.
- The runner loads the engine with `<script src="card-engine.js"></script>`.
  This keeps the upstream file unchanged and avoids a bundler or package install.
- The page contains the 710-character sample, a code block showing the call,
  a **Run example** button, a status line, the JSON output panel, and a local
  download button.
- Opened the HTML directly in Edge (`file:///...`). No local HTTP server was
  needed, so the localhost setup step was removed from the procedure.

## 3. Execution

- The page reported `710 characters` and `Ready`.
- Clicked **Run example**.
- `Engine.generate(input.value)` returned:
  - `cards`: 3
  - `candidates`: 9
  - `rejected`: 6
  - `missingExplanations`: 1
  - `coreKnowledge`: the three statements shown in the screenshot.
- The status changed to `Completed`; the download button became enabled.
- The captured page is `screenshots/screenshot-2-execution.png`.

## 4. Original GUI comparison

- Opened the upstream `index.html` from the same `src/` directory.
- Pasted the same 710-character sample; the counter showed `710 字符`.
- Clicked **生成卡片**.
- The GUI showed `3 张卡片` and the same three core statements.
- Card 2 showed `原文未提供` for the plain explanation, matching the
  `missingExplanations: 1` count in the JSON.
- The captured page is `screenshots/screenshot-3-output.png`.

## 5. Observations

- The `Shade on sidewalks` section is not represented by a card. Its two
  sentences are rejected as having no accepted rule signal, even though the
  section contains a real point about shade and cooling.
- Card 1 begins with `This causes ...`. The card is traceable to the source, but
  it is not standalone: a reader who sees only the card does not know what
  `This` refers to.
- The rule engine is deterministic. Running the same input twice produces the
  same counts and the same core statements.
- Direct file execution is sufficient for this practice. A local server would
  add a failure point without changing the engine behavior.

## 6. Verification

`node verify.js` recomputes the engine hash and asserts the expected counts.
The command exits with code 0 and prints:

`Verification passed: source hash and expected output match.`

## 7. Google Colab cross-check

- Opened `colab/Assignment_03_Colab.ipynb` from the public repository in
  Google Colab and ran all cells.
- The notebook cloned the repository into `/content` and installed Node.js
  18.4.0 from the `nodejs-bin` wheel, so no `apt-get` step was needed.
- It then ran the same `verify.js`. The output was identical:
  `cards: 3`, `candidates: 9`, `rejected: 6`, `missingExplanations: 1`.
- Colab printed `Verification passed: source hash and expected output match.`
- Captured evidence: `screenshots/screenshot-4-colab.png`. The local Edge
  screenshots remain the primary evidence in the Word report.
