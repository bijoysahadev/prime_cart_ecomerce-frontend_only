import { configureStore } from '@reduxjs/toolkit'
import BreadCrumbSlice from '../src/Slices/BreadCrumbSlice'
import AddToCart from '../src/Slices/AddToCartSlice'
export const store = configureStore({
  reducer: {
    BreadCrumbSlice:BreadCrumbSlice,
    AddToCart:AddToCart
  }
}) 