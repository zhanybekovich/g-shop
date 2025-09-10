import { create } from "zustand";

export const useCartStore = create((set, get) => ({
  items: [],

  addItem: (item) => {
    set((state) => {
      const exists = state.items.find((i) => i.id === item.id);

      if (exists) {
        return {
          items: state.items.map((i) =>
            i.id === item.id
              ? { ...i, quantity: i.quantity + 1 } // всегда +1 при добавлении
              : i
          ),
        };
      }

      return { items: [...state.items, { ...item, quantity: 1 }] };
    });
  },

  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    })),

  clearCart: () => set({ items: [] }),

  totalQty: () => get().items.reduce((sum, item) => sum + item.quantity, 0),

  totalPrice: () =>
    get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
}));
