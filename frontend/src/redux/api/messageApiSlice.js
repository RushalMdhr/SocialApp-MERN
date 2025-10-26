import { MESSAGE_URL } from "../constants";
import { apiSlice } from "./apiSlice";

export const messageApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllMessagesById: builder.query({
      query: ({ conversation_Id }) => ({
        url: `${MESSAGE_URL}/${conversation_Id}`,
      }),
      providesTags: ["Message"],
    }),

    createMessage: builder.mutation({
      query: ({ data, conversation_Id }) => ({
        url: `${MESSAGE_URL}/${conversation_Id}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Message"],
    }),
  }),
});

export const { useGetAllMessagesByIdQuery, useCreateMessageMutation } =
  messageApiSlice;
