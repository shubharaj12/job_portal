import { createSlice } from '@reduxjs/toolkit';
const jobsSlice = createSlice({name:'jobs',initialState:{items:[],loading:false},reducers:{setJobs:(s,a)=>{s.items=a.payload;},setLoading:(s,a)=>{s.loading=a.payload;}}});
export const { setJobs, setLoading } = jobsSlice.actions;
export default jobsSlice.reducer;
