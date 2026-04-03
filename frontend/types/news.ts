export type MediaType = "none" | "image" | "youtube";

export interface NewsPost {
  id: string;

  title: string;
  body: string;
  author: string;
  category: string;

  featured: boolean;

  mediaType: MediaType;
  mediaUrl: string;
  imageBase64?: string;

  publishedAt: string;
  updatedAt: string;
}

export interface CreateNewsPayload {
  title: string;
  body: string;
  author: string;
  category: string;

  featured: boolean;

  mediaType: MediaType;
  mediaUrl?: string;
  imageBase64?: string;
}

export type UpdateNewsPayload = Partial<CreateNewsPayload>;

export interface NewsFormState {
  title: string;
  body: string;
  author: string;
  category: string;

  featured: boolean;

  mediaType: MediaType;
  mediaUrl: string;
  imageBase64: string;
}

export interface NewsContextValue {
  posts: NewsPost[];
  isLoading: boolean;
  fetchPosts: () => Promise<void>;
  createPost: (data: Omit<NewsPost, "id" | "publishedAt" | "updatedAt">) => Promise<void>;
  updatePost: (id: string, data: Partial<Omit<NewsPost, "id" | "publishedAt">>) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
}