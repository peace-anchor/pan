export type MediaType = "none" | "image" | "youtube";

export interface NewsPost {
  id: string;

  title: string;
  body: string;
  author: string;
  category: string;       // category name (read display)
  categoryId?: number;    // category id (used for writes)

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
  category: number;       // send ID to backend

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
  categoryId: string;     // stored as string (select value), converted to number on submit

  featured: boolean;

  mediaType: MediaType;
  mediaUrl: string;
  imageBase64: string;
}

export interface CategoryPayload {
  id: number;
  name: string;
}

export interface NewsContextValue {
  posts: NewsPost[];
  categories: CategoryPayload[];
  isLoading: boolean;
  categoriesLoading: boolean;
  fetchPosts: () => Promise<void>;
  fetchCategories: () => Promise<void>;
  createPost: (data: CreateNewsPayload) => Promise<void>;
  updatePost: (id: string, data: UpdateNewsPayload) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
  createCategory: (name: string) => Promise<void>;
  updateCategory: (id: number, name: string) => Promise<void>;
  deleteCategory: (id: number) => Promise<CategoryDeleteResult>;
}

export interface CategoryDeleteResult {
  ok: boolean;
  error?: string;
}