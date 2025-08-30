import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { PostData, CreatePostData, PostFilters, PostState } from '../types';
import PostsService from '../services/postsService';

interface PostsStore extends PostState {
  // Actions
  createPost: (postData: CreatePostData) => Promise<{ success: boolean; post?: PostData; error?: string }>;
  updatePost: (id: string, updates: Partial<PostData>) => Promise<{ success: boolean; post?: PostData; error?: string }>;
  deletePost: (id: string) => Promise<{ success: boolean; error?: string }>;
  loadPosts: (filters?: PostFilters) => Promise<void>;
  loadMore: () => Promise<void>;
  refresh: () => Promise<void>;
  searchPosts: (query: string) => Promise<void>;
  clearError: () => void;
  setFilters: (filters: PostFilters) => void;
}

export const usePostsStore = create<PostsStore>()(
  devtools(
    (set, get) => ({
      // Initial state
      posts: [],
      isLoading: false,
      error: null,
      hasMore: false,

      // Actions
      createPost: async (postData: CreatePostData) => {
        set({ isLoading: true, error: null });
        
        try {
          const postsService = PostsService.getInstance();
          const newPost = await postsService.createPost(postData);
          
          set(state => ({
            posts: [newPost, ...state.posts],
            isLoading: false
          }));
          
          return { success: true, post: newPost };
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to create post';
          set({
            isLoading: false,
            error: errorMessage
          });
          return { success: false, error: errorMessage };
        }
      },

      updatePost: async (id: string, updates: Partial<PostData>) => {
        set({ isLoading: true, error: null });
        
        try {
          const postsService = PostsService.getInstance();
          const updatedPost = await postsService.updatePost(id, updates);
          
          set(state => ({
            posts: state.posts.map(post => 
              post.id === id ? updatedPost : post
            ),
            isLoading: false
          }));
          
          return { success: true, post: updatedPost };
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to update post';
          set({
            isLoading: false,
            error: errorMessage
          });
          return { success: false, error: errorMessage };
        }
      },

      deletePost: async (id: string) => {
        set({ isLoading: true, error: null });
        
        try {
          const postsService = PostsService.getInstance();
          await postsService.deletePost(id);
          
          set(state => ({
            posts: state.posts.filter(post => post.id !== id),
            isLoading: false
          }));
          
          return { success: true };
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to delete post';
          set({
            isLoading: false,
            error: errorMessage
          });
          return { success: false, error: errorMessage };
        }
      },

      loadPosts: async (filters: PostFilters = {}) => {
        set({ isLoading: true, error: null });
        
        try {
          const postsService = PostsService.getInstance();
          const result = await postsService.getPosts(filters);
          
          set({
            posts: result.data,
            isLoading: false,
            error: null,
            hasMore: result.hasMore
          });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to load posts';
          set({
            isLoading: false,
            error: errorMessage
          });
        }
      },

      loadMore: async () => {
        const { hasMore, isLoading, posts } = get();
        if (!hasMore || isLoading) return;

        set({ isLoading: true, error: null });
        
        try {
          const postsService = PostsService.getInstance();
          const result = await postsService.getPosts({
            limit: 10,
            offset: posts.length
          });
          
          set(state => ({
            posts: [...state.posts, ...result.data],
            isLoading: false,
            hasMore: result.hasMore
          }));
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to load more posts';
          set({
            isLoading: false,
            error: errorMessage
          });
        }
      },

      refresh: async () => {
        const { posts } = get();
        await get().loadPosts({ limit: posts.length });
      },

      searchPosts: async (query: string) => {
        if (!query.trim()) {
          get().refresh();
          return;
        }

        set({ isLoading: true, error: null });
        
        try {
          const postsService = PostsService.getInstance();
          const results = await postsService.searchPosts(query);
          
          set({
            posts: results,
            isLoading: false,
            hasMore: false // Search results don't support pagination
          });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to search posts';
          set({
            isLoading: false,
            error: errorMessage
          });
        }
      },

      clearError: () => {
        set({ error: null });
      },

      setFilters: () => {
        // This will trigger a reload in the component using the store
        set({ error: null });
      }
    }),
    {
      name: 'posts-store'
    }
  )
);
