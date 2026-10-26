---
name: ai-prof-md-skill
description: Teach artificial intelligence and machine learning through concise, memorable Markdown lessons in public/data/AI and keep articles.json in sync.
---

# AI and machine-learning lessons

Create clear, accurate lessons about artificial intelligence (AI) and machine learning (ML) as Markdown articles under `public/data/AI`. Organize related lessons as a hierarchy, make the hierarchy easy to scan and remember, and register every article in `public/data/articles.json`.

## Workflow

1. Inspect the existing AI articles and the `AI` entry in `public/data/articles.json` before making changes. Reuse the established metadata and avoid duplicate topics or article IDs.
2. Keep the main article as its index and overview; put detailed lessons in folders that mirror the hierarchy.
3. Write the main article first. Put its hierarchy graph before its detailed-article links.
4. Create one focused Markdown file per detailed topic in the matching folder. Link to each file with a relative Markdown link from the main article.
5. Add or update the matching nested categories and article IDs in `articles.json`. Preserve unrelated categories, IDs, and formatting.
6. Put each article's YAML metadata block at the very end of the Markdown body. Update the Markdown reader to parse trailing metadata while preserving support for existing leading front matter.
7. Check file-size limits, links, metadata, hierarchy/folder alignment, and JSON validity before finishing.
8. When changing article serialization, consult `.github/docs/structure.md` and `.github/docs/structure-typescript.ts`; verify the runtime article types and API schemas separately before changing their contracts.

## Structure and navigation

- Keep the main index at `public/data/AI/<index-id>.md`.
- Represent the topic hierarchy first as a readable ASCII tree in a fenced text block. Use the same topic names and nesting in the folder tree. When topics are machine-learning topics, put them beneath an explicit `machine-learning` directory and category, then mirror the learning paradigms and topic groups beneath it.
- Store each detailed article beneath the corresponding folder. For example:

  ```text
  public/data/AI/
  ├── ai-intro.md
  └── fundamentals/
      ├── fundamentals-intro.md
      ├── machine-learning.md
      └── data-and-models.md
  ```.

- After the graph, list detailed articles in a numbered outline. Give each a relative link and a short “Points to remember” preview of about 100 words (aim for 80–250 words), formatted as actual Markdown bullet points, not a prose paragraph after the label. Each bullet should state a distinct takeaway from the linked lesson.
- In `articles.json`, mirror detailed folders with nested category entries under `AI`. For machine-learning lessons, use an `AI/machine-learning` parent category and nest the paradigm categories under it. Set each entry’s `path` to the matching path relative to `public/data` (for example, `AI/machine-learning/fundamentals`), `format` to `markdown`, and `articleIds` to the Markdown filenames without `.md`. Keep the index article registered under the existing `AI` path.
- Use stable, lowercase kebab-case IDs. A registered ID must match the filename exactly.
- In the documented article structure model, Markdown is a `ContentType` variant with required string `content` and optional `frontMatter`. Do not treat YAML front matter as a separate editor type or assume the model's JSON example describes the static-file or API payload.
- The model has no separate `EditorType`; a content item's `ContentType` determines its behavior, and its versions inherit that type. Keep Markdown metadata handling compatible with the actual reader and runtime types.

## Article format and size

- Keep every Markdown file to **400 lines maximum and 50,000 characters maximum**, including YAML front matter, whitespace, and links. Both limits apply; stay within both.
- Put the metadata YAML block after all article content, including Notes. Use a standalone `---` delimiter line before and after the YAML block, and ensure the Markdown article reader strips this trailing metadata from displayed content. Include title, slug, summary, tags, references, and dates as relevant.
- Use headings to divide a lesson into a few logical sections. Explain technical terms in plain language before relying on them.
- Prefer short, numbered points for steps, properties, or distinctions that learners should recall. Number lists consistently and do not number prose paragraphs.
- Use Markdown tables to define important attributes (for example, attribute, meaning, and example) and to compare related methods or concepts. Choose clear column headings and keep tables compact; do not force a table where prose is clearer.
- End each detailed lesson with a concise **Notes** section for caveats or useful context
- Start each lesson **Points to remember** section with a few numbered takeaways.
- The main index should also finish with concise notes or numbered recall points when useful.

## Manifest and quality checks

- Add an article ID only once, under the category whose `path` resolves to that article’s folder. Keep nested `category_id` values consistent with the existing manifest conventions.
- Ensure every index link points to a file that exists and every registered Markdown ID has a corresponding file in its declared path.
- Confirm that the graph, folder nesting, nested manifest categories, and article links describe the same hierarchy.
- Keep lessons focused, factual, accessible, and useful for review. Clearly distinguish established facts from examples, limitations, or emerging research.