import { createSlice } from "@reduxjs/toolkit"


let initialState = {
    message: '',
    open: false
}

export const errorResponseSlice = createSlice({
    name: 'errorResponseSlice',
    initialState,
    reducers: {
        setMessage: (state, action) => {
            state.message = action.payload.message
            state.open = action.payload.open
        },
    }

})

export const { setMessage } = errorResponseSlice.actions