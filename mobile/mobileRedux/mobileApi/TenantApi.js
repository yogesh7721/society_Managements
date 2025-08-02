import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const TenantApi = createApi({
    reducerPath: "TenantApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${process.env.EXPO_PUBLIC_BACKEND_URL}/api/tenant`,
        // baseUrl: 'http://10.56.214.112:5000/api/tenant',
        credentials: 'include'
    }),
    tagTypes: ["tenant", "societyadmin"],
    endpoints: (builder) => {
        return {
            TenantLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/tenantLogin",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["tenant"]
            }),
            TenantComplaint: builder.mutation({
                query: userData => {
                    return {
                        url: "/createComplain",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["tenant"]
            }),
            TenantLogout: builder.mutation({
                query: userData => {
                    return {
                        url: "/tenantLogout",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["tenant"]
            }),
            getTenantSelfComplaint: builder.query({
                query: userData => {
                    return {
                        url: "/fetchSelfComplaint",
                        method: "GET",
                        body: userData
                    }
                },
                invalidatesTags: ["tenant"]
            }),

            getTenantProfile: builder.query({
                query: userData => {
                    return {
                        url: "/tenantProfile",
                        method: "GET",
                        body: userData
                    }
                },
                invalidatesTags: ["tenant"],
                transformResponse: data => data.result
            }),


            getAllNotice: builder.query({
                query: () => {
                    return {
                        url: "/getallNotice",
                        method: "GET"
                    }
                },
                providesTags: ["societyadmin"],
                transformResponse: data => data.result
            }),
        }
    }
})

export const {
    useTenantLoginMutation,
    useGetAllNoticeQuery,
    useTenantLogoutMutation,
    useTenantComplaintMutation,
    useGetTenantSelfComplaintQuery,
    useLazyGetTenantSelfComplaintQuery,
    useGetTenantProfileQuery
} = TenantApi

