import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DealPayload } from "../../@types/deal";

let initialState: DealPayload = {
    "dealType": "",
    "noOfSharesOffer": '',
    "faceValue": '',
    "bookValue": '',
    "premium": '',
    "minimumLot": '',
    "maximumLot": '',
    "priceBandMin": '',
    "priceBandMax": '',
    "expiryDate": "",
    "specialConditions": [],
    "remarks": "",
    // "companyBankAccount": {
    //     "accountName": "",
    //     "accountNumber": "",
    //     "ifscCode": "",
    //     "bankName": "",
    //     "bankBranch": ""
    // },
    // "approvedFee": '',
    "financialReport": {
        "npmPercent": [],
        "tnw": [],
        "totalIncome": []
    },
    "calculationMethod": {
        "npmPercent": "",
        "tnw": "",
        "totalIncome": ""
    }
}


export const dealSlice = createSlice({
    name: 'deal',
    initialState,
    reducers: {
        setDealInfo: (state, action: PayloadAction<Partial<DealPayload>>) => {
            return {
                ...state,
                ...action.payload
            }
        }
    }
})

export const { setDealInfo } = dealSlice.actions