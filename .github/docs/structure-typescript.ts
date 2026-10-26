export type ArticleType = 'article' | 'question' | 'quote';
export type ContentType =
  | 'text'
  | 'markdown'
  | 'embed'
  | 'image'
  | 'code'
  | 'tiptap'
  | 'lexical';

export type EditorType = 'markdown' | 'text' | 'embed' | 'tiptap' | 'lexical';

export interface User {
  userId: string;
  firstName: string;
  lastName: string;
  emailId: string;
  avatarUrl?: string;
  createdAt?: number;
}

export interface OwnershipInfo {
  isOwner: boolean;
  author: User;
  canEdit?: boolean;
  canDelete?: boolean;
}

export interface ContentVersion {
  versionId: string;
  updatedAt: number;
  editor: EditorType;
  content: string;
}

export interface BaseContent {
  contentId: string;
  type: ContentType;
  content: string;
  lastEditedAt?: number;
  history: ContentVersion[];
  show(): void;
  edit(): void;
  serialize(): unknown;
}

export interface TextContent extends BaseContent {
  type: 'text';
}

export interface MarkdownContent extends BaseContent {
  type: 'markdown';
  frontMatter?: Record<string, unknown>;
}

export interface EmbedContent extends BaseContent {
  type: 'embed';
  articleId?: string;
  sourceUrl?: string;
  embedType?: 'youtube' | 'link' | 'internal' | 'custom';
}

export interface ImageContent extends BaseContent {
  type: 'image';
  src: string;
  altText?: string;
  width?: number;
  height?: number;
}

export interface CodeContent extends BaseContent {
  type: 'code';
  language?: string;
  lines?: number;
}

export interface TiptapContent extends BaseContent {
  type: 'tiptap';
  json?: Record<string, unknown>;
}

export interface LexicalContent extends BaseContent {
  type: 'lexical';
  json?: Record<string, unknown>;
}

export type Content =
  | TextContent
  | MarkdownContent
  | EmbedContent
  | ImageContent
  | CodeContent
  | TiptapContent
  | LexicalContent;

export interface ArticleBase {
  articleId: string;
  type: ArticleType;
  title: string;
  slug: string;
  summary?: string;
  tags: string[];
  authors: OwnershipInfo[];
  createdAt: number;
  updatedAt: number;
  structure: Content[];
  display(): void;
  edit(): void;
  download(): void;
}

export interface QuestionArticle extends ArticleBase {
  type: 'question';
}

export interface QuoteArticle extends ArticleBase {
  type: 'quote';
}

export interface StandardArticle extends ArticleBase {
  type: 'article';
}

export type Article = StandardArticle | QuestionArticle | QuoteArticle;

export interface ArticleValidationResult {
  isValid: boolean;
  errors: string[];
}

export function validateArticle(article: Article): ArticleValidationResult {
  const errors: string[] = [];

  if (!article.title.trim()) {
    errors.push('Article title is required.');
  }

  if (!article.slug.trim()) {
    errors.push('Article slug is required.');
  }

  if (!article.authors || article.authors.length === 0) {
    errors.push('At least one author is required.');
  }

  if (!article.structure || article.structure.length === 0) {
    errors.push('Article structure cannot be empty.');
  }

  if (article.type === 'question' && article.structure.length < 2) {
    errors.push('Question articles must include at least two content blocks.');
  }

  if (article.type === 'quote' && article.structure.length !== 1) {
    errors.push('Quote articles must contain exactly one content block.');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
