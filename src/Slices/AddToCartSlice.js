import { createSlice } from '@reduxjs/toolkit'

export const AddToCartSlice = createSlice({
  name: 'Cart',
  initialState: {
   cartvalue:[]
  },
  reducers: {
    AddToCart: (state,action) => {
   
//    console.log(state.cartvalue);
//    console.log(action.payload);
   
    let data= state.cartvalue.find(item=>item.title===action.payload.title)
      if(data) {
        data.quanity=data.quanity +1
      }
      else{
         state.cartvalue.push(action.payload)
      }
    },
     incrementaddtocart:(state,action)=>{
console.log(action.payload);
   state.cartvalue.map(item=>{
    if(item.title===action.payload.title) {
        item.quanity+=1
    }
   })
  },
     decrementaddtocart:(state,action)=>{
console.log(action.payload);
   state.cartvalue.map(item=>{
    if(item.title===action.payload.title) {
       if(item.quanity>1) {
         item.quanity-=1
       }
    }
   })
  },
  deleteAddToCart:(state,action)=>{
    //  console.log(state.cartvalue);
    //  console.log(action.payload);
      state.cartvalue.map((item,index)=>{
    if(item.title===action.payload.title) {
    //    console.log(index);
       state.cartvalue.splice(index,1)
       
    }
   })

  }
  }

})

export const { AddToCart,incrementaddtocart,decrementaddtocart,deleteAddToCart  } = AddToCartSlice.actions

export default AddToCartSlice.reducer