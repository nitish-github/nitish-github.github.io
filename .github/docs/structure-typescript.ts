export enum ArticleType {
  Article = 'article',
  Question = 'question',
  Quote = 'quote',
}

export enum ContentType {
  Text = 'text',
  Markdown = 'markdown',
  Embed = 'embed',
  Image = 'image',
  Code = 'code',
  Tiptap = 'tiptap',
  Lexical = 'lexical',
}

export enum EmbedType {
  YouTube = 'youtube',
  Link = 'link',
  Internal = 'internal',
  Custom = 'custom',
}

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
  type: ContentType.Text;
}

export interface MarkdownContent extends BaseContent {
  type: ContentType.Markdown;
  frontMatter?: Record<string, unknown>;
}

export interface EmbedContent extends BaseContent {
  type: ContentType.Embed;
  articleId?: string;
  sourceUrl?: string;
}

export interface ImageContent extends BaseContent {
  type: ContentType.Image;
  src: string;
  altText?: string;
  width?: number;
  height?: number;
}

export interface CodeContent extends BaseContent {
  type: ContentType.Code;
  language?: string;
  lines?: number;
}

export interface TiptapContent extends BaseContent {
  type: ContentType.Tiptap;
  json?: Record<string, unknown>;
}

export interface LexicalContent extends BaseContent {
  type: ContentType.Lexical;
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
  type: ArticleType.Question;
}

export interface QuoteArticle extends ArticleBase {
  type: ArticleType.Quote;
}

export interface StandardArticle extends ArticleBase {
  type: ArticleType.Article;
}

export type Article = StandardArticle | QuestionArticle | QuoteArticle;

export interface ArticleValidationResult {
  isValid: boolean;
  errors: string[];
}
