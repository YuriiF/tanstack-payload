import { createServerFileRoute } from "@tanstack/react-start/server";
import { json } from "@tanstack/react-start";

import { clearCart } from "@/cart";

export const ServerRoute = createServerFileRoute("/api/clear-cart").methods({
  POST: async ({ request }) => {
    const userId = "123";
    if (!userId) {
      return json({ message: "Unauthorized" }, { status: 401 });
    }
    clearCart(userId);
    return json({ message: "Cart cleared" });
  },
});
