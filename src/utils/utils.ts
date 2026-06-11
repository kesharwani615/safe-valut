import { setMessage } from "../store/Slices/ErrorResponseSlice";
import { startLoader, stopLoader } from "../store/Slices/loaderSlice";
import { setSuccessMessage } from "../store/Slices/SuccessSlice";
import { store } from "../store/store";

// to get params value by key
export function useParamsValue(type: string) {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const toValue = urlParams.get(type);
    return toValue
}

export const loader = {
    start: () => store.dispatch(startLoader()),
    stop: () => store.dispatch(stopLoader())
}

export const toast = {
    success: (message: string) => store.dispatch(setSuccessMessage({ open: true, message: message }))
}

export function errorResponse(err: any) {
    if (typeof err === 'object' && err && 'data' in err) {
        let res = (err as { data?: { message?: string } }).data?.message || 'Oops! Something went wrong'
        store.dispatch(setMessage({ message: res, open: true }))
    }
}

export const formatWithCommas = (value: any) => {
    if (value === undefined || value === null || value === '') return '-'

    return Number(value).toLocaleString()
}

export const getYoutubeEmbedUrl = (url: string) => {
    if (!url) return "";

    try {
        const parsedUrl = new URL(url);

        // youtu.be short link
        if (parsedUrl.hostname === "youtu.be") {
            const videoId = parsedUrl.pathname.slice(1);
            return `https://www.youtube.com/embed/${videoId}`;
        }

        // youtube.com link
        if (parsedUrl.hostname.includes("youtube.com")) {
            const videoId = parsedUrl.searchParams.get("v");
            if (videoId) {
                return `https://www.youtube.com/embed/${videoId}`;
            }
        }

        return "";
    } catch {
        return "";
    }
};
