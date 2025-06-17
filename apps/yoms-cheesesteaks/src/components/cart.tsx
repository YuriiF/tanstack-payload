import { useEffect, useState } from "react";
import type { CartItem } from "@/cart";

export function Cart() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const eventSource = new EventSource("/api/cart");
    eventSource.onmessage = (event) => {
      setCart(JSON.parse(event.data));
    };
    return () => eventSource.close();
  }, []);

  const handleClearCart = async () => {
    const response = await fetch("/api/clear-cart", {
      method: "POST",
    });
    if (response.ok) {
      setCart([]);
    } else {
      console.error("Failed to clear cart");
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <ul className="divide-y divide-gray-700">
        {cart.map((item) => {
          return (
            <li key={item.productId} className="flex items-center gap-4 py-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded"
              />
              <div className="flex-1">
                <div className="font-semibold text-white">{item.name}</div>
                <div className="text-gray-400 text-sm">
                  {item.shortDescription}
                </div>
                <div className="text-yellow-500 font-bold">
                  ${item.price} x {item.quantity}
                </div>
              </div>
              <div className="font-bold text-lg text-white">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between mt-4">
        <div className="text-xl font-bold text-white">
          Total: $
          {cart
            .reduce((sum, item) => {
              return sum + item.price * item.quantity;
            }, 0)
            .toFixed(2)}
        </div>
        <button
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-6 rounded shadow transition-colors text-lg"
          type="button"
        >
          Checkout
        </button>
      </div>
      <button
        className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded shadow transition-colors text-lg"
        type="button"
        onClick={handleClearCart}
      >
        Clear Cart
      </button>
    </div>
  );
}
