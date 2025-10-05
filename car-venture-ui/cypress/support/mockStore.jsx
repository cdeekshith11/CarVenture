// mockStore.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../../src/appstate/appslicer/authSlice';

export const createMockStore = (preloadedState = {}) => {
  return configureStore({
    reducer: {
      auth: authReducer,
    },
    preloadedState: {
      auth: {
        isAuthenticated: false,
        role: null,
        error: null,
        ...preloadedState.auth,
      },
    },
  });
};
