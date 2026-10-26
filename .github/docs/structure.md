# Article structure

This document describes the model in
[`structure-typescript.ts`](./structure-typescript.ts). It is a TypeScript
interface and union-type model, not a set of runtime classes with inheritance.
The interfaces describe expected data and capabilities; they do not implement
those capabilities.

## Enumerated values

| Enum | Values | Meaning |
| --- | --- | --- |
| `ArticleType` | `article`, `question`, `quote` | Identifies the semantic kind of article |
| `ContentType` | `text`, `markdown`, `embed`, `image`, `code`, `tiptap`, `lexical` | Determines the content block's rendering functionality |
| `EmbedType` | `youtube`, `link`, `internal`, `custom` | Further describes an embed |

There is no separate `EditorType`. A content item's `ContentType` determines
its rendering and editing functionality and remains fixed for that item and
its versions. To change the content type, delete the item and add a new one
with the desired type; do not change the type on an existing item.

## Articles

An `Article` is a discriminated union of `StandardArticle`, `QuestionArticle`,
and `QuoteArticle`. All three share the `ArticleBase` fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `articleId` | `string` | Yes | Article identifier |
| `type` | `ArticleType` | Yes | Article kind; selects the union member |
| `title` | `string` | Yes | Article title |
| `slug` | `string` | Yes | URL-friendly identifier |
| `summary` | `string` | No | Short description |
| `tags` | `string[]` | Yes | Article tags |
| `authors` | `OwnershipInfo[]` | Yes | Author and ownership details |
| `createdAt` | `number` | Yes | Creation timestamp |
| `updatedAt` | `number` | Yes | Last-update timestamp |
| `structure` | `Content[]` | Yes | Ordered content blocks |

`ArticleBase` also declares `display()`, `edit()`, and `download()` methods.
These are interface requirements, not implementations, and are not fields in
the serialized JSON example below.

The union member fixes the `type` value:

| Article type | TypeScript member |
| --- | --- |
| `article` | `StandardArticle` |
| `question` | `QuestionArticle` |
| `quote` | `QuoteArticle` |

## Authors and ownership

Each author entry is an `OwnershipInfo` object. It has required `isOwner`
(`boolean`) and `author` (`User`) fields, with optional `canEdit` and
`canDelete` booleans. A `User` requires `userId`, `firstName`, `lastName`, and
`emailId`; `avatarUrl` and numeric `createdAt` are optional.

## Content blocks

Every `Content` variant extends `BaseContent` and is distinguished by its
`type` field. The common fields are:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contentId` | `string` | Yes | Content-block identifier |
| `type` | `ContentType` | Yes | Discriminant selecting the content variant |
| `content` | `string` | Yes | String content |
| `lastEditedAt` | `number` | No | Last-edited timestamp |
| `history` | `ContentVersion[]` | Yes | Content version history |

`BaseContent` also declares `show()`, `edit()`, and `serialize()` methods.
As with the article methods, the interface does not implement them and they
are not JSON data fields.

Each `ContentVersion` requires `versionId` (`string`), `updatedAt` (`number`),
and `content` (`string`). It does not have a separate editor field; versions
belong to the content item whose `ContentType` determines how they are edited
and rendered.

| `ContentType` | Functionality | Variant | Additional fields |
| --- | --- | --- | --- |
| `text` | Renders plain text | `TextContent` | None |
| `markdown` | Renders a Markdown file | `MarkdownContent` | Optional `frontMatter: Record<string, unknown>` |
| `embed` | Renders another article within the current article | `EmbedContent` | Optional `articleId: string` and `sourceUrl: string` |
| `image` | Renders an image | `ImageContent` | Required `src: string`; optional `altText: string`, `width: number`, and `height: number` |
| `code` | Renders a code block | `CodeContent` | Optional `language: string` and `lines: number` |
| `tiptap` | Renders a Tiptap document | `TiptapContent` | Optional `json: Record<string, unknown>` |
| `lexical` | Renders a Lexical document | `LexicalContent` | Optional `json: Record<string, unknown>` |

## Validation rules

`validateArticle` currently checks that:

- `title` and `slug` are not blank.
- At least one author is present.
- `structure` is not empty.
- A `question` has at least two content blocks.
- A `quote` has exactly one content block.

The question rule does not enforce that the first block is a question and the
second is an answer, nor does it prohibit additional blocks. The `article`
type has no type-specific block-count rule. These rules are implemented by
the validator, not by the TypeScript types alone.

## Serialized data example

This example shows the data fields from the TypeScript model. Interface
methods are omitted because they are behavior, not serializable data.

```json
{
  "articleId": "example-article",
  "type": "article",
  "title": "Example Article",
  "slug": "example-article",
  "summary": "A brief example.",
  "tags": ["example", "markdown"],
  "authors": [
    {
      "isOwner": true,
      "author": {
        "userId": "user-1",
        "firstName": "Ada",
        "lastName": "Lovelace",
        "emailId": "ada@example.com"
      },
      "canEdit": true,
      "canDelete": true
    }
  ],
  "createdAt": 1735689600000,
  "updatedAt": 1735776000000,
  "structure": [
    {
      "contentId": "content-1",
      "type": "markdown",
      "content": "# Example Article\n\nMarkdown body.",
      "history": [],
      "frontMatter": {
        "title": "Example Article"
      }
    }
  ]
}
```

The model uses `articleId`, `structure`, and numeric timestamps. An API may
use a different payload shape, field names, or timestamp representation.
Treat the API schema and backend as authoritative for API requests and
responses; do not assume this TypeScript example is an API payload.
