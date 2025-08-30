import { PostData, CreatePostData, PostFilters, PaginatedResponse } from '../types';
import { generateId } from '../lib/utils';
import { PAGINATION } from '../lib/constants';

class PostsService {
  private static instance: PostsService;
  private posts: PostData[] = [];

  private constructor() {
    this.initializePosts();
  }

  public static getInstance(): PostsService {
    if (!PostsService.instance) {
      PostsService.instance = new PostsService();
    }
    return PostsService.instance;
  }

  private initializePosts(): void {
    this.posts = [
      {
        id: '1',
        profileImageUrl: "/profiles/Rectangle 10.jpg",
        username: "Theresa Webb",
        timestamp: "5 mins ago",
        mood: "🥴",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        createdAt: new Date(Date.now() - 5 * 60 * 1000),
        updatedAt: new Date(Date.now() - 5 * 60 * 1000)
      },
      {
        id: '2',
        profileImageUrl: "/profiles/Rectangle 14.jpg",
        username: "John Doe",
        timestamp: "8 mins ago",
        mood: "🤞",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        createdAt: new Date(Date.now() - 8 * 60 * 1000),
        updatedAt: new Date(Date.now() - 8 * 60 * 1000)
      },
      {
        id: '3',
        profileImageUrl: "/profiles/Rectangle 18.jpg",
        username: "Jane Smith",
        timestamp: "15 mins ago",
        mood: "💀",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        createdAt: new Date(Date.now() - 15 * 60 * 1000),
        updatedAt: new Date(Date.now() - 15 * 60 * 1000)
      }
    ];
  }

  public async getPosts(filters: PostFilters = {}): Promise<PaginatedResponse<PostData>> {
    try {
      const { limit = PAGINATION.DEFAULT_LIMIT, offset = 0, username } = filters;
      
      let filteredPosts = [...this.posts];
      
      if (username) {
        filteredPosts = filteredPosts.filter(post => 
          post.username.toLowerCase().includes(username.toLowerCase())
        );
      }
      
      filteredPosts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      
      const paginatedPosts = filteredPosts.slice(offset, offset + limit);
      
      return {
        data: paginatedPosts,
        total: filteredPosts.length,
        page: Math.floor(offset / limit) + 1,
        limit,
        hasMore: offset + limit < filteredPosts.length
      };
    } catch (error) {
      console.error('Get posts error:', error);
      throw new Error('Failed to fetch posts');
    }
  }

  public async createPost(postData: CreatePostData): Promise<PostData> {
    try {
      const newPost: PostData = {
        id: generateId(),
        profileImageUrl: "/profiles/vivekkumar.jpg",
        username: "Vivekkumar Dhakad",
        timestamp: "Just now",
        mood: postData.mood || "😍",
        text: postData.text,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      this.posts.unshift(newPost);
      
      return newPost;
    } catch (error) {
      console.error('Create post error:', error);
      throw new Error('Failed to create post');
    }
  }

  public async updatePost(id: string, updates: Partial<PostData>): Promise<PostData> {
    try {
      const postIndex = this.posts.findIndex(post => post.id === id);
      
      if (postIndex === -1) {
        throw new Error('Post not found');
      }

      const updatedPost = {
        ...this.posts[postIndex],
        ...updates,
        updatedAt: new Date()
      };

      this.posts[postIndex] = updatedPost;
      
      return updatedPost;
    } catch (error) {
      console.error('Update post error:', error);
      throw new Error('Failed to update post');
    }
  }

  public async deletePost(id: string): Promise<boolean> {
    try {
      const postIndex = this.posts.findIndex(post => post.id === id);
      
      if (postIndex === -1) {
        throw new Error('Post not found');
      }

      this.posts.splice(postIndex, 1);
      
      return true;
    } catch (error) {
      console.error('Delete post error:', error);
      throw new Error('Failed to delete post');
    }
  }

  public async getPostById(id: string): Promise<PostData | null> {
    try {
      const post = this.posts.find(post => post.id === id);
      return post || null;
    } catch (error) {
      console.error('Get post by ID error:', error);
      throw new Error('Failed to fetch post');
    }
  }

  public async searchPosts(query: string): Promise<PostData[]> {
    try {
      if (!query.trim()) {
        return [];
      }

      const searchTerm = query.toLowerCase();
      return this.posts.filter(post => 
        post.text.toLowerCase().includes(searchTerm) ||
        post.username.toLowerCase().includes(searchTerm)
      );
    } catch (error) {
      console.error('Search posts error:', error);
      throw new Error('Failed to search posts');
    }
  }
}

export default PostsService;
