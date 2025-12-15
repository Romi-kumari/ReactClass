import { configureStore } from '@reduxjs/toolkit'
import todoReducer from './ReduxToDoList/TODoSlice'

export const store2 = configureStore({
  reducer: {
    todoReducer
  }
})
