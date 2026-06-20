import { configureStore, createSlice } from '@reduxjs/toolkit';

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],
    currentPage: 1,
    apiLoading: false,
    startupLoading: true,
    error: null,
    selectedPost: null,
  },
  reducers: {
    fetchPostsStart: (state) => {
      state.apiLoading = true;
      state.error = null;
    },
    fetchPostsSuccess: (state, action) => {
      state.apiLoading = false;
      state.items = action.payload;
    },
    fetchPostsFailure: (state, action) => {
      state.apiLoading = false;
      state.error = action.payload;
    },
    deletePost: (state, action) => {
      state.items = state.items.filter(post => post.id !== action.payload);
      const totalPages = Math.ceil(state.items.length / 6);
      if (state.currentPage > totalPages && totalPages > 0) {
        state.currentPage = totalPages;
      }
      if (state.selectedPost && state.selectedPost.id === action.payload) {
        state.selectedPost = null;
      }
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    completeStartupLoading: (state) => {
      state.startupLoading = false;
    },
    setSelectedPost: (state, action) => {
      state.selectedPost = action.payload;
    },
    clearSelectedPost: (state) => {
      state.selectedPost = null;
    }
  }
});

export const {
  fetchPostsStart,
  fetchPostsSuccess,
  fetchPostsFailure,
  deletePost,
  setCurrentPage,
  completeStartupLoading,
  setSelectedPost,
  clearSelectedPost
} = postsSlice.actions;

export const store = configureStore({
  reducer: {
    posts: postsSlice.reducer
  }
});
