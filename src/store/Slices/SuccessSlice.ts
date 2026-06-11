import { createSlice } from "@reduxjs/toolkit"


let initialState = {
    message: '',
    open: false
}

export const successSlice = createSlice({
    name: 'successSlice',
    initialState,
    reducers: {
        setSuccessMessage: (state, action) => {
            state.message = action.payload.message
            state.open = action.payload.open
        },
    }

})

export const { setSuccessMessage } = successSlice.actions