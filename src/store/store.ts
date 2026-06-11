import { configureStore } from '@reduxjs/toolkit'
import { loaderSlice } from './Slices/loaderSlice'
import { errorResponseSlice } from './Slices/ErrorResponseSlice'
import { baseApi } from './RTK/apiSlice'
import { successSlice } from './Slices/SuccessSlice'
import { dealSlice } from './Slices/dealSlice'

export const store = configureStore({
    reducer: {
        [baseApi.reducerPath]: baseApi.reducer,
        loaderData: loaderSlice.reducer,
        errorResponse: errorResponseSlice.reducer,
        successModal:successSlice.reducer,
        dealInfo: dealSlice.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(baseApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch
