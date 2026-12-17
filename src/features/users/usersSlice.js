import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [
    { id: "1", name: "Rahul Sharma", email: "rahul@example.com" },
    { id: "2", name: "Priya Patel", email: "priya@example.com" },
    { id: "3", name: "Amit Verma", email: "amit@example.com" },
  ],
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    // CREATE 
    createUser: (state, action) => {
        state.list.push(action.payload);
    },

    // UPDATE
    updateUser: (state, action) => {
        state.list = state.list.map(user => user.id === action.payload.id ? action.payload : user);
        
        // const userIndex = state.list.findIndex(user => user.id === action.payload.id);
        // if (userIndex !== -1) {
        //     state.list[userIndex] = action.payload;
        // }
    },

    // DELETE
    deleteUser : (state, action) => {
        state.list = state.list.filter(user => user.id !== action.payload);
    },
  },
});
export const { createUser, updateUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
