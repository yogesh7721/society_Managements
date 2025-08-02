import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./apis/authApi";
import { societyAdminApi } from "./apis/societyAdminApi";
import { adminApi } from "./apis/adminApi";
import { SecurityApi } from "./apis/securityApi";


const reduxStore = configureStore({
    reducer: {
        [authApi.reducerPath]: authApi.reducer,
        [societyAdminApi.reducerPath]: societyAdminApi.reducer,
        [adminApi.reducerPath]: adminApi.reducer,
        [SecurityApi.reducerPath]: SecurityApi.reducer
    },
    middleware: def => [...def(), authApi.middleware, societyAdminApi.middleware, adminApi.middleware, SecurityApi.middleware],
})

export default reduxStore