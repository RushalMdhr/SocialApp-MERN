import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "../constants";

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  credentials: "include",
});

const customBaseQuery = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result?.error) {
    const status = result.error.status;
    
    // Only redirect on 401 (Unauthorized)
    if (status === 404) {
      setTimeout(() => {
        window.location.href = "/error";
      }, 2600);
    }
    
    // You can add more specific error handling here
  }

  return result;
};

export const apiSlice = createApi({
  baseQuery: customBaseQuery,
  tagTypes: ["tests"],
  endpoints: () => ({}),
});
