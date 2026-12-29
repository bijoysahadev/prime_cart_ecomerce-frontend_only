import { createSlice } from '@reduxjs/toolkit'

export const counterSlice = createSlice({
  name: 'BreadCrumb',
  initialState: {
    // value: 0,
    currentValue:"",
    previousValue:""
  },
  reducers: {
    addBreadCrumb: (state,action) => {
     
      // console.log(state.currentValue);
      // console.log(state.previousValue);
      // console.log(action.payload);
      state.previousValue=state.currentValue
      state.currentValue=action.payload
      
    },
   
  }
})

export const { addBreadCrumb } = counterSlice.actions

export default counterSlice.reducer