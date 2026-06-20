import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchPostsStart, 
  fetchPostsSuccess, 
  fetchPostsFailure, 
  completeStartupLoading,
  clearSelectedPost
} from './store/store';
import LoadingScreen from './components/LoadingScreen';
import PostCard from './components/PostCard';
import Pagination from './components/Pagination';
import PostDetailModal from './components/PostDetailModal';

function App() {
  const dispatch = useDispatch();
  const { items, currentPage, apiLoading, startupLoading, error, selectedPost } = useSelector(
    (state) => state.posts
  );

  const fetchPosts = async () => {
    dispatch(fetchPostsStart());
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      const data = await response.json();
      dispatch(fetchPostsSuccess(data));
    } catch (err) {
      dispatch(fetchPostsFailure(err.message));
    }
  };

  useEffect(() => {
    fetchPosts();

    const timer = setTimeout(() => {
      dispatch(completeStartupLoading());
    }, 5000);

    return () => clearTimeout(timer);
  }, [dispatch]);

  if (startupLoading) {
    return <LoadingScreen />;
  }

  const indexOfLastPost = currentPage * 6;
  const indexOfFirstPost = indexOfLastPost - 6;
  const currentPosts = items.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <>
      <header className="app-header">
        <h1 className="app-title">Posts Dashboard</h1>
        <p className="app-subtitle">Browse, view details, and manage user posts</p>
      </header>

      <main style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {apiLoading && items.length === 0 ? (
          <div className="empty-state">
            <h3>Fetching Posts</h3>
            <p>Retrieving data from the API...</p>
            <div className="premium-spinner" style={{ width: '40px', height: '40px', margin: '0 auto' }}>
              <div className="spinner-inner"></div>
              <div className="spinner-outer"></div>
            </div>
          </div>
        ) : error ? (
          <div className="error-state">
            <h3>Error Loading Posts</h3>
            <p>{error}</p>
            <button className="retry-btn" onClick={fetchPosts}>Retry</button>
          </div>
        ) : items.length === 0 ? (
          <div className="empty-state">
            <h3>No Posts Available</h3>
            <p>All posts have been deleted.</p>
            <button className="retry-btn" onClick={fetchPosts}>Reset List</button>
          </div>
        ) : (
          <>
            <div className="posts-grid">
              {currentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
            <Pagination />
          </>
        )}
      </main>

      {selectedPost && (
        <PostDetailModal 
          post={selectedPost} 
          onClose={() => dispatch(clearSelectedPost())} 
        />
      )}
    </>
  );
}

export default App;
