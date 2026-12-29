import { configureStore } from '@reduxjs/toolkit'
import BreadCrumbSlice from '../src/Slices/BreadCrumbSlice'
export const store = configureStore({
  reducer: {
    BreadCrumbSlice:BreadCrumbSlice
  }
}) 