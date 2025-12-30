import { create } from 'zustand';

export const useUserStore = create((set) => ({
  users: [],
  loading: false,
  getUsers: async () => {
    set({ loading: true });
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json();
    set({ users: data, loading: false });
  },
  deleteUser: (id) => set((state) => ({
    users: state.users.filter((user) => user.id !== id)
  }))
}));