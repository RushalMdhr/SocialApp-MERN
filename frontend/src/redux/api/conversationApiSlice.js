import { CONVO_URL } from "../constants";
import { apiSlice } from "./apiSlice";

export const conversationApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createConversation : builder.mutation({
      query : (data)=>({
        url : `${CONVO_URL}`,
        method : 'POST',
        body : data
      })
    }),

    getAllConversations: builder.query({
      query: () => ({
        url: `${CONVO_URL}`,
      }),
    }),
  }),
});

export const { useGetAllConversationsQuery,useCreateConversationMutation } = conversationApiSlice;
