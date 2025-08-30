export interface PostData {
  id: string;
  profileImageUrl: string;
  username: string;
  timestamp: string;
  mood: string;
  text: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePostData {
  text: string;
  mood?: string;
}

export interface PostState {
  posts: PostData[];
  isLoading: boolean;
  error: string | null;
  hasMore: boolean;
}

export interface PostFilters {
  limit?: number;
  offset?: number;
  username?: string;
}
