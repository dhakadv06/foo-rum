export interface PostData {
  profileImageUrl: string;
  username: string;
  timestamp: string;
  mood: string;
  text: string;
}

// Post data array
export const postsData: PostData[] = [
  {
    profileImageUrl: "/profiles/Rectangle 10.jpg",
    username: "Theresa Webb",
    timestamp: "5 mins ago",
    mood: "🥴",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  },
  {
    profileImageUrl: "/profiles/Rectangle 14.jpg",
    username: "John Doe",
    timestamp: "8 mins ago",
    mood: "🤞",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  },
  {
    profileImageUrl: "/profiles/Rectangle 18.jpg",
    username: "Jane Smith",
    timestamp: "15 mins ago",
    mood: "💀",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  }
];

// Function to add a new post
export const addPost = (text: string): PostData => {
  const newPost: PostData = {
    profileImageUrl: "/profiles/vivekkumar.jpg",
    username: "Vivekkumar Dhakad",
    timestamp: "Just now",
    mood: "😍",
    text: text
  };
  
  postsData.unshift(newPost); // Add to the beginning of the array
  return newPost;
};

// Function to get all posts
export const getAllPosts = (): PostData[] => {
  return [...postsData];
};
