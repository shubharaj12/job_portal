import { configureStore } from '@reduxjs/toolkit';
import auth from '../features/authSlice';
import jobs from '../features/jobsSlice';
export const store = configureStore({ reducer: { auth, jobs } });
