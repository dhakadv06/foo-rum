"use client";

import Header from "./components/common/Header";
import { useState, useRef, useCallback, useEffect } from "react";
import TopToolbar from "./components/feed/composer/TopToolbar";
import MainTextArea, { MainTextAreaRef } from "./components/feed/composer/MainTextArea";
import BottomToolbar from "./components/feed/composer/BottomToolbar";
import PillContainer from './components/common/PillContainer';
import Post from "./components/feed/Post";
import { usePosts } from "./hooks/usePosts";
import { useToast } from "./contexts/ToastContext";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";

// Full Page Mobile Component
const MobilePage = () => (
  <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
    <div className="max-w-md mx-auto">
      {/* Header for mobile */}
      <PillContainer>
        <div className="my-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Foo-rum</h1>
          </div>

        {/* Main mobile message */}
        <div className="p-8">
          <div className="text-6xl mb-10">💻🎯</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Desktop-Only Implementation</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            This coding challenge focuses on desktop features due to time constraints.
          </p>
        </div>
      </PillContainer>
    </div>
  </div>
);

export default function Home() {
  const { showToast } = useToast();
  const { posts, createPost, isLoading, error, clearError } = usePosts();
  const [isMobile, setIsMobile] = useState(false);

  const [activeFormat, setActiveFormat] = useState<string | null>(null);
  const [activeListFormat, setActiveListFormat] = useState<string | null>(null);
  const [isQuotesActive, setIsQuotesActive] = useState(false);
  const [isScriptActive, setIsScriptActive] = useState(false);
  const [indicatorPosition, setIndicatorPosition] = useState(0);
  const [listIndicatorPosition, setListIndicatorPosition] = useState(0);
  const [quotesScriptIndicatorPosition, setQuotesScriptIndicatorPosition] = useState(0);
  const [isSwitching, setIsSwitching] = useState(false);
  const [isListSwitching, setIsListSwitching] = useState(false);

  const textAreaRef = useRef<MainTextAreaRef>(null);

  const handleFormatClick = (format: string) => {
    showToast("Function not implemented", 'info', 2000);
    setActiveFormat(activeFormat === format ? null : format);
    setIndicatorPosition(format === 'bold' ? 0 : format === 'italic' ? 30 : 60);
    setIsSwitching(true);
    setTimeout(() => setIsSwitching(false), 300);
  };

  const handleListFormatClick = (format: string) => {
    showToast("Function not implemented", 'info', 2000);
    setActiveListFormat(activeListFormat === format ? null : format);
    setListIndicatorPosition(format === 'ordered' ? 0 : 30);
    setIsListSwitching(true);
    setTimeout(() => setIsListSwitching(false), 300);
  };

  const handleQuotesClick = () => {
    showToast("Function not implemented", 'info', 2000);
    setIsQuotesActive(!isQuotesActive);
    setIsScriptActive(false);
    setQuotesScriptIndicatorPosition(0);
  };

  const handleScriptClick = () => {
    showToast("Function not implemented", 'info', 2000);
    setIsScriptActive(!isScriptActive);
    setIsQuotesActive(false);
    setQuotesScriptIndicatorPosition(30);
  };

  const handleTrashClick = () => {
    showToast("Function not implemented", 'info', 2000);
  };

  const handlePostCreated = useCallback(async () => {
    try {
      const text = textAreaRef.current?.getText() || '';
      if (text.trim()) {
        const result = await createPost({ text: text.trim() });
        if (result.success) {
          // Post created successfully
        }
      }
    } catch (error) {
      console.error('Failed to create post:', error);
    }
  }, [createPost]);

  const handleErrorDismiss = () => {
    clearError();
  };

  // Mobile detection and redirection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // md breakpoint
    };

    checkMobile(); // Set initial value
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Redirect mobile users to full mobile page
  if (isMobile) {
    return <MobilePage />;
  }

  return (
    <ErrorBoundary>
      <Header showLogin={true} />
      <div className="my-10 mx-2 space-y-4.5">

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="text-red-500 mr-2">⚠️</div>
                <p className="text-red-700">{error}</p>
              </div>
              <button
                onClick={handleErrorDismiss}
                className="text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        <PillContainer className="mb-6.5">
          <TopToolbar
            activeFormat={activeFormat}
            activeListFormat={activeListFormat}
            isQuotesActive={isQuotesActive}
            isScriptActive={isScriptActive}
            indicatorPosition={indicatorPosition}
            listIndicatorPosition={listIndicatorPosition}
            quotesScriptIndicatorPosition={quotesScriptIndicatorPosition}
            isSwitching={isSwitching}
            isListSwitching={isListSwitching}
            handleFormatClick={handleFormatClick}
            handleListFormatClick={handleListFormatClick}
            handleQuotesClick={handleQuotesClick}
            handleScriptClick={handleScriptClick}
            handleTrashClick={handleTrashClick}
          />

          <MainTextArea ref={textAreaRef} onPostCreated={handlePostCreated} />

          <BottomToolbar textAreaRef={textAreaRef as React.RefObject<MainTextAreaRef>} onPostCreated={handlePostCreated} />
        </PillContainer>

        {isLoading && posts.length === 0 && (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}

        {posts.map((post: { id?: string; profileImageUrl: string; username: string; timestamp: string; mood: string; text: string }, index: number) => (
          <Post
            key={post.id || index}
            profileImageUrl={post.profileImageUrl}
            username={post.username}
            timestamp={post.timestamp}
            mood={post.mood}
            text={post.text}
          />
        ))}

        {!isLoading && posts.length === 0 && !error && (
          <div className="text-center py-12 text-gray-500">
            <p>No posts yet. Be the first to share something!</p>
          </div>
        )}

      </div>
    </ErrorBoundary>
  );
}
