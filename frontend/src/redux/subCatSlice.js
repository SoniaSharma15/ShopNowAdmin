import { createSlice } from "@reduxjs/toolkit";

const subCatSlice=createSlice({
    name:"subcategory",
    initialState:{
 allSubCategory:[]
    },
    reducers:{
        setAllSubCategory:(state,action)=>{
            state.allSubCategory=action.payload
        }
    }
})
export const {setAllSubCategory}=subCatSlice.actions;
export default subCatSlice.reducer;