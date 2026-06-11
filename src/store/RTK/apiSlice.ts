import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


const BASE_URL = import.meta.env.VITE_BASEURL;



const baseQuery = fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
        const token = localStorage.getItem('Access_C');
        const tempToken = sessionStorage.getItem('S_T');
        if (tempToken) {
            headers.set("authorization", `Bearer ${tempToken}`);
        }
        if (token) {
            headers.set("authorization", `Bearer ${token}`);
        }
        return headers;
    },
});




export const customBaseQuery: typeof baseQuery = async (args, api, extraOptions) => {
    const result: any = await baseQuery(args, api, extraOptions);


    if (result?.error?.data?.message === "Session expired. Please log in again." || result?.error?.data?.message === 'Token has expired') {
        let token = localStorage.getItem('Access_C')
        if (token) {
            localStorage.removeItem('Access_C')
            window.location.reload()
        }
    }

    return result;
};


export const baseApi = createApi({
    reducerPath: "api",
    baseQuery: customBaseQuery,
    tagTypes: [
        'refetchUserData',
        'refetchMyProfileData',
        'refetchManageUsers',
        'refetchAchievements',
        'refetchPosts',
        'refetchDeals',
        'refetchHighlights',
        'refetchProfessionals'
    ],
    endpoints: () => ({}),
});




