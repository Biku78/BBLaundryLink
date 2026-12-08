import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  tagTypes: ["Homepage"],
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL || "/api/",
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getHomepage: builder.query({ query: () => "homepage", providesTags: ["Homepage"] }),
    publishHomepage: builder.mutation({
      query: ({ design, version }) => ({ url: "admin/homepage", method: "PUT", body: { design, version } }),
      invalidatesTags: (result) => result ? ["Homepage"] : [],
    }),
    getPartners: builder.query({ query: () => "partners" }),
    getHealth: builder.query({
      query: () => "health",
    }),
    register: builder.mutation({
      query: (details) => ({ url: "register", method: "POST", body: details }),
    }),
    login: builder.mutation({
      query: (credentials) => ({
        url: "login",
        method: "POST",
        body: credentials,
      }),
    }),
  }),
});

export const { useGetHomepageQuery, usePublishHomepageMutation, useGetPartnersQuery, useGetHealthQuery, useLoginMutation, useRegisterMutation } = api;
