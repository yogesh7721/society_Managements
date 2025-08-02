import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const adminApi = createApi({
    reducerPath: "adminApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/admin`, credentials: "include" }),
    tagTypes: ["admin"],
    endpoints: (builder) => {
        return {
            getAllTenant: builder.query({
                query: () => {
                    return {
                        url: "/getallTenant",
                        method: "GET"
                    }
                },
                providesTags: ["admin"],
                transformResponse: data => data.result

            }),
            getAllNotice: builder.query({
                query: () => {
                    return {
                        url: "/getAllNotice",
                        method: "GET"
                    }
                },
                providesTags: ["societyadmin"],
                transformResponse: data => data.result

            }),

        }
    }
})

export const { useGetAllTenantQuery, useGetAllNoticeQuery, useAddUserMutation } = adminApi
