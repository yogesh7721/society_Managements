import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const authApi = createApi({
    reducerPath: "authApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/auth`, credentials: "include" }),
    tagTypes: ["auth", "societyadmin"],
    endpoints: (builder) => {
        return {
            getUsers: builder.query({
                query: () => {
                    return {
                        url: "/apiEndPoint",
                        method: "GET"
                    }
                },
                providesTags: ["auth"]
            }),
            adminRegister: builder.mutation({
                query: userData => {
                    return {
                        url: "/adminRegister",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),
            adminLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/adminLogin",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),
            adminLogout: builder.mutation({
                query: userData => {
                    return {
                        url: "/adminLogout",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"],
                transformResponse: data => {
                    localStorage.removeItem("admin")
                    return data.result
                }
            }),
            SocietyadminRegister: builder.mutation({
                query: userData => {
                    return {
                        url: "/societyadminRegister",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),
            SocietyadminLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/societyadminLogin",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),
            SocietyadminLogout: builder.mutation({
                query: userData => {
                    return {
                        url: "/societyAdminLogout",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"],
                transformResponse: data => {
                    localStorage.removeItem("societyadmin")
                    return data.result
                }
            }),
            TenantRegister: builder.mutation({
                query: userData => {
                    return {
                        url: "/tenantRegister",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),
            TenantLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/tenantLogin",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),
            TenantUpdate: builder.mutation({
                query: ({ id, userData }) => {
                    console.log(id);

                    return {
                        url: `/tenantUpdate/${id}`,
                        method: "PUT",
                        body: userData,
                    }
                },
                invalidatesTags: ["societyadmin"],
            }),
            TenantLogout: builder.mutation({
                query: userData => {
                    return {
                        url: "/tenantLogout",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),


        }
    }
})

export const {
    useGetUsersQuery,
    useAdminRegisterMutation,
    useAdminLoginMutation,
    useAdminLogoutMutation,
    useSocietyadminRegisterMutation,
    useSocietyadminLoginMutation,
    useSocietyadminLogoutMutation,
    useTenantRegisterMutation,
    useTenantLoginMutation,
    useTenantLogoutMutation,
    useTenantUpdateMutation
} = authApi
