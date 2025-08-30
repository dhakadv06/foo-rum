import { useState, useEffect, useCallback } from 'react';
import { PostData, CreatePostData, PostFilters, PostState } from '../types';
import PostsService from '../services/postsService';
import { useToast } from '../contexts/ToastContext';
import { SUCCESS_MESSAGES, ERROR_MESSAGES, PAGINATION } from '../lib/constants';

export const usePosts = (initialFilters: PostFilters = {}) => {
  const [state, setState] = useState<PostState>({
    posts: [],
    isLoading: false,
    error: null,
    hasMore: false
  });

  const [filters, setFilters] = useState<PostFilters>({
    limit: PAGINATION.DEFAULT_LIMIT,
    offset: 0,
    ...initialFilters
  });

  const { showToast } = useToast();
  const postsService = PostsService.getInstance();

  const loadPosts = useCallback(async (reset = false) => {
    if (reset) {
      setFilters(prev => ({ ...prev, offset: 0 }));
      return;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const result = await postsService.getPosts(filters);
      
      setState(prev => ({
        posts: filters.offset === 0 ? result.data : [...prev.posts, ...result.data],
        isLoading: false,
        error: null,
        hasMore: result.hasMore
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.GENERIC_ERROR;
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }));
      showToast(errorMessage, 'error');
    }
  }, [filters, showToast, postsService]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const createPost = useCallback(async (postData: CreatePostData) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const newPost = await postsService.createPost(postData);
      
      setState(prev => ({
        ...prev,
        posts: [newPost, ...prev.posts],
        isLoading: false
      }));

      showToast(SUCCESS_MESSAGES.POST_CREATED, 'success');
      return { success: true, post: newPost };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.GENERIC_ERROR;
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }));
      showToast(errorMessage, 'error');
      return { success: false, error: errorMessage };
    }
  }, [showToast, postsService]);

  const updatePost = useCallback(async (id: string, updates: Partial<PostData>) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const updatedPost = await postsService.updatePost(id, updates);
      
      setState(prev => ({
        ...prev,
        posts: prev.posts.map(post => 
          post.id === id ? updatedPost : post
        ),
        isLoading: false
      }));

      showToast('Post updated successfully!', 'success');
      return { success: true, post: updatedPost };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.GENERIC_ERROR;
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }));
      showToast(errorMessage, 'error');
      return { success: false, error: errorMessage };
    }
  }, [showToast, postsService]);

  const deletePost = useCallback(async (id: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      await postsService.deletePost(id);
      
      setState(prev => ({
        ...prev,
        posts: prev.posts.filter(post => post.id !== id),
        isLoading: false
      }));

      showToast(SUCCESS_MESSAGES.POST_DELETED, 'success');
      return { success: true };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.GENERIC_ERROR;
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }));
      showToast(errorMessage, 'error');
      return { success: false, error: errorMessage };
    }
  }, [showToast, postsService]);

  const loadMore = useCallback(() => {
    if (state.hasMore && !state.isLoading) {
      setFilters(prev => ({
        ...prev,
        offset: (prev.offset || 0) + (prev.limit || PAGINATION.DEFAULT_LIMIT)
      }));
    }
  }, [state.hasMore, state.isLoading]);

  const refresh = useCallback(() => {
    setFilters(prev => ({ ...prev, offset: 0 }));
  }, []);

  const searchPosts = useCallback(async (query: string) => {
    if (!query.trim()) {
      refresh();
      return;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const results = await postsService.searchPosts(query);
      
      setState(prev => ({
        ...prev,
        posts: results,
        isLoading: false,
        hasMore: false
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.GENERIC_ERROR;
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }));
      showToast(errorMessage, 'error');
    }
  }, [refresh, showToast, postsService]);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    filters,
    setFilters,
    createPost,
    updatePost,
    deletePost,
    loadMore,
    refresh,
    searchPosts,
    clearError
  };
};
