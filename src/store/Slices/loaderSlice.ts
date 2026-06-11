import { createSlice } from "@reduxjs/toolkit"


let initialState: boolean = false

export const loaderSlice = createSlice({
    name: 'loaderSlice',
    initialState,
    reducers: {
        startLoader: () => true,
        stopLoader: () => false
    }

})

export const { startLoader, stopLoader } = loaderSlice.actions