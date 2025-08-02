import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const SecurityApi = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/security`, }),
    tagTypes: ["security"],
    endpoints: (builder) => {
        return {
            getSecurity: builder.query({
                query: () => {
                    return {
                        url: "/fetchsecurity",
                        method: "GET"
                    }
                },
                providesTags: ["security"],
                transformResponse: data => data.result
            }),
            securityRegister: builder.mutation({
                query: userData => {
                    return {
                        url: "/securityRegister",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["security"]
            }),
            securityLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/securityLogin",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["security"]
            }),

        }
    }
})

export const { useGetSecurityQuery, useSecurityRegisterMutation, useSecurityLoginMutation } = SecurityApi
