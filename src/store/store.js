import { configureStore } from '@reduxjs/toolkit'
import authSlice from './authSlice'
import { persistStore, persistReducer } from 'redux-persist'
// import storage from 'redux-persist/lib/storage'

const storage = {
  getItem: key => {
    try {
      const value = localStorage.getItem(key)
      return value ? Promise.resolve(JSON.parse(value)) : Promise.resolve(null)
    } catch (error) {
      return Promise.reject(error)
    }
  },
  setItem: (key, item) => {
    try {
      localStorage.setItem(key, JSON.stringify(item))
      return Promise.resolve()
    } catch (error) {
      return Promise.reject(error)
    }
  },
  removeItem: key => {
    try {
      localStorage.removeItem(key)
      return Promise.resolve()
    } catch (error) {
      return Promise.reject(error)
    }
  }
}

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth'] // Only reducers key name
}

const persistedReducer = persistReducer(persistConfig, authSlice)

const store = configureStore({
  reducer: {
    auth: persistedReducer // 'auth' key is important
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE']
      }
    })
})

export const persistor = persistStore(store)
window.store = store
export default store
