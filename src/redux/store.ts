import { configureStore } from "@reduxjs/toolkit";
import {apiData} from "@/api/apiData"
import { setupListeners } from "@reduxjs/toolkit/query";


export const store = configureStore({
    reducer:{
        [apiData.reducerPath]:apiData.reducer,
    },
    middleware: (getDefualtMiddleware) =>(
        getDefualtMiddleware().concat(apiData.middleware),
    ),

});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
setupListeners(store.dispatch);



// export const store = configureStore({
//     reducer:{
//         [jobApi.reducerPath]: jobApi.reducer,
//     },
//     middleware: (getDefaultMiddleware) =>
//         getDefaultMiddleware().concat(jobApi.middleware),
// });

// // setupListeners(store.dispatch);