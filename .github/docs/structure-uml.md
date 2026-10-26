# UML reference model

```mermaid
classDiagram
    class User {
        +string userId
        +string firstName
        +string lastName
        +string emailId
        +string avatarUrl?
        +number createdAt?
    }

    class OwnershipInfo {
        +boolean isOwner
        +User author
        +boolean canEdit?
        +boolean canDelete?
    }

    class ContentVersion {
        +string versionId
        +number updatedAt
        +string editor
        +string content
    }

    class Content {
        +string contentId
        +string type
        +string content
        +number lastEditedAt?
        +ContentVersion[] history
        +show()
        +edit()
        +serialize()
    }

    class TextContent {
        +string type = "text"
        +show()
        +edit()
    }

    class MarkdownContent {
        +string type = "markdown"
        +Record~string, unknown~ frontMatter?
        +show()
        +edit()
    }

    class EmbedContent {
        +string type = "embed"
        +string articleId?
        +string sourceUrl?
        +string embedType?
        +show()
        +edit()
    }

    class ImageContent {
        +string type = "image"
        +string src
        +string altText?
        +number width?
        +number height?
        +show()
        +edit()
    }

    class CodeContent {
        +string type = "code"
        +string language?
        +number lines?
        +show()
        +edit()
    }

    class TiptapContent {
        +string type = "tiptap"
        +Record~string, unknown~ json?
        +show()
        +edit()
    }

    class LexicalContent {
        +string type = "lexical"
        +Record~string, unknown~ json?
        +show()
        +edit()
    }

    class Article {
        +string articleId
        +ArticleType type
        +string title
        +string slug
        +string summary?
        +string[] tags
        +OwnershipInfo[] authors
        +number createdAt
        +number updatedAt
        +Content[] structure
        +display()
        +edit()
        +download()
    }

    class Question {
        +ArticleType type = "question"
        +display()
        +edit()
        +download()
    }

    class Quote {
        +ArticleType type = "quote"
        +display()
        +edit()
        +download()
    }

    User --> OwnershipInfo
    OwnershipInfo --> Article
    Content --> ContentVersion
    Content <|-- TextContent
    Content <|-- MarkdownContent
    Content <|-- EmbedContent
    Content <|-- ImageContent
    Content <|-- CodeContent
    Content <|-- TiptapContent
    Content <|-- LexicalContent
    Article --> Content
    Article <|-- Question
    Article <|-- Quote
```

## Article type constraints

- `Article`: unrestricted mixed content blocks.
- `Question`: expected to contain at least two content blocks; usually `structure[0]` is the prompt and `structure[1]` is the answer.
- `Quote`: expected to contain exactly one content block.

## Validation notes

- `title` and `slug` are required.
- `authors` must include at least one valid author.
- `structure` must not be empty for published content.
- `Content.type` must be one of: `text`, `markdown`, `embed`, `image`, `code`, `tiptap`, `lexical`.
- `history` should be append-only and represent revision snapshots.
