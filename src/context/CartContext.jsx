import { createContext, useContext, useMemo, useReducer } from "react";

const CartContext = createContext(null);

function lineKey(productId, color, size) {
  return [productId, color || "_", size || "_"].join("|");
}

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const { product, color, size, quantity } = action.payload;
      const key = lineKey(product.id, color, size);
      const existing = state.find((line) => line.key === key);

      if (existing) {
        return state.map((line) =>
          line.key === key
            ? { ...line, quantity: line.quantity + quantity }
            : line
        );
      }

      return [
        ...state,
        {
          key,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          color,
          size,
          quantity,
        },
      ];
    }
    case "UPDATE_QUANTITY": {
      const { key, quantity } = action.payload;
      if (quantity <= 0) {
        return state.filter((line) => line.key !== key);
      }
      return state.map((line) =>
        line.key === key ? { ...line, quantity } : line
      );
    }
    case "REMOVE":
      return state.filter((line) => line.key !== action.payload.key);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(cartReducer, []);

  const value = useMemo(() => {
    const subtotal = lines.reduce(
      (sum, line) => sum + line.price * line.quantity,
      0
    );
    const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);

    return {
      lines,
      itemCount,
      subtotal,
      addToCart: (product, { color, size, quantity = 1 } = {}) =>
        dispatch({ type: "ADD", payload: { product, color, size, quantity } }),
      updateQuantity: (key, quantity) =>
        dispatch({ type: "UPDATE_QUANTITY", payload: { key, quantity } }),
      removeFromCart: (key) => dispatch({ type: "REMOVE", payload: { key } }),
      clearCart: () => dispatch({ type: "CLEAR" }),
    };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
