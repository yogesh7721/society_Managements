import { configureStore } from "@reduxjs/toolkit";
import { TenantApi } from "./mobileApi/TenantApi";


const reduxStore = configureStore({
    reducer: {
        [TenantApi.reducerPath]: TenantApi.reducer,
    },
    middleware: def => [...def(), TenantApi.middleware]
})

export default reduxStore