import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
  editingUser: null,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.data.unshift(action.payload);
    },
    deleteUser: (state, action) => {
      state.data = state.data.filter((item) => item.id !== action.payload);
    },
    setEditingUser: (state, action) => {
      state.editingUser = action.payload;
    },
    editUser: (state, action) => {
      const { id, name, age, email } = action.payload;
      const user = state.data.find((item) => item.id === id);
      if (user) {
        user.name = name;
        user.age = age;
        user.email = email;
      }
      state.editingUser = null;
    },
  },
});

export const { addUser, deleteUser, setEditingUser, editUser } = userSlice.actions;

export default userSlice.reducer;