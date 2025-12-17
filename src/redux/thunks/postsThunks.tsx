import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const getAllPosts = createAsyncThunk(
  'posts/getAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('https://dummyjson.com/posts', {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      return response.data.posts;
    } catch (error) {
      console.log('Error fetching posts:', error);

      return rejectWithValue(error.response || error.message || error);
    }
  },
);
