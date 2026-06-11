import { useEffect } from "react";
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from "../../store/store";



export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()

export const useUnloadWarning = (shouldWarn = true) => {
  useEffect(() => {
    const handleBeforeUnload = (e:any) => {
      if (!shouldWarn) return;

      e.preventDefault(); 
      e.returnValue = ""; 
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [shouldWarn]);
};

 
