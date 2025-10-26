import { CONVO_URL } from "../constants";
import { apiSlice } from "./apiSlice";

export const conversationApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllConversations: builder.query({
      query: () => ({
        url: `${CONVO_URL}`,
      }),
    }),
  }),
});

export const { useGetAllConversationsQuery } = conversationApiSlice;
