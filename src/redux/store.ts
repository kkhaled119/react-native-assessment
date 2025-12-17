import { configureStore } from '@reduxjs/toolkit';
import postsReducer from './Slices/postsSlice';

export const store = configureStore({
  reducer: {
    posts: postsReducer,
  },
});
