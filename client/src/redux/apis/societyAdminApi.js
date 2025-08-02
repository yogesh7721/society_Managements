import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const societyAdminApi = createApi({
    reducerPath: "societyAdminApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api`, credentials: "include" }),
    tagTypes: ["societyadmin"],
    endpoints: (builder) => {
        return {
            getAllTenant: builder.query({
                query: () => {
                    return {
                        url: "/societyadmin/getallTenant",
                        method: "GET"
                    }
                },
                providesTags: ["societyadmin"],
                transformResponse: data => data.result
            }),
            getViewTenantProfile: builder.query({
                query: (id) => ({
                    url: `/societyadmin/viewTenantProfile/${id}`,
                    method: "GET",
                }),
                providesTags: ["societyadmin"],
                transformResponse: (response) => response.tenant,
            }),

            getAllNotice: builder.query({
                query: () => {
                    return {
                        url: "/societyadmin/getAllNotice",
                        method: "GET"
                    }
                },
                providesTags: ["societyadmin"],
                transformResponse: data => data.result

            }),
            getAllComplaint: builder.query({
                query: () => {
                    return {
                        url: "/societyadmin/getAllComplaint",
                        method: "GET"
                    }
                },
                providesTags: ["societyadmin"],
                transformResponse: data => data.result

            }),
            getPendingPayment: builder.query({
                query: () => {
                    return {
                        url: "/societyadmin/pendingPayment",
                        method: "GET"
                    }
                },
                providesTags: ["societyadmin"],
                transformResponse: data => data
            }),
            getAllPayment: builder.query({
                query: () => {
                    return {
                        url: "/societyadmin/fetchallPayment",
                        method: "GET"
                    }
                },
                providesTags: ["societyadmin"],
                transformResponse: data => data.result
            }),
            addNotice: builder.mutation({
                query: userData => {
                    return {
                        url: "/societyadmin/createNotice",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["societyadmin"]
            }),
            updateStatus: builder.mutation({
                query: userData => {
                    return {
                        url: `/tenant/updateStatus/${userData.id}`,
                        method: "PUT",
                        body: userData
                    }
                },
                invalidatesTags: ["societyadmin"]
            }),

        }
    }
})

export const {
    useGetViewTenantProfileQuery,
    useLazyGetAllTenantQuery,
    useGetAllNoticeQuery,
    useAddNoticeMutation,
    useGetAllComplaintQuery,
    useGetPendingPaymentQuery,
    // useGetAllPaymentQuery
    useLazyGetAllPaymentQuery,
    useGetAllPaymentQuery,
    useUpdateStatusMutation
} = societyAdminApi
