import { configureStore } from "@reduxjs/toolkit";
import langReducer from "./slices/lang";
import temaReducer from "./slices/tema";

export const store = configureStore({
  reducer: {
    lang: langReducer,
    tema: temaReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
