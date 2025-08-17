import { createSlice } from "@reduxjs/toolkit";

const catSlice =createSlice({
    name:"category",
    initialState:{
        allCategory:[],
    },
    reducers:{
          setAllCategory:(state,action)=>{
           state.allCategory=action.payload;
        }
    }
})
export const {setAllCategory}=catSlice.actions;
export default catSlice.reducer;