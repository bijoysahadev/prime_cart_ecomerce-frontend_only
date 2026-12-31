import { createSlice } from '@reduxjs/toolkit'




const loadCartFromStorage = () => {
  try {
    const saved = localStorage.getItem('addtocart')
    if (!saved) return []
    const parsed = JSON.parse(saved)
    // Guard against old/corrupted data like the { type, payload } action object
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}
const saveCartToStorage = (cart) => {
  try {
    localStorage.setItem('addtocart', JSON.stringify(cart))
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
export const AddToCartSlice = createSlice({
  name: 'Cart',
  initialState: {
   cartvalue:loadCartFromStorage()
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
         saveCartToStorage(state.cartvalue)
      }
    },
     incrementaddtocart:(state,action)=>{
console.log(action.payload);
   state.cartvalue.map(item=>{
    if(item.title===action.payload.title) {
        item.quanity+=1
    }
   })
   saveCartToStorage(state.cartvalue)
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
   saveCartToStorage(state.cartvalue)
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
saveCartToStorage(state.cartvalue)
  }
  }

})

export const { AddToCart,incrementaddtocart,decrementaddtocart,deleteAddToCart  } = AddToCartSlice.actions

export default AddToCartSlice.reducer