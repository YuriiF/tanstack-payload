import { createServerFileRoute } from "@tanstack/react-start/server";
import { json } from "@tanstack/react-start";

import { addToCart } from "@/cart";

export const ServerRoute = createServerFileRoute("/api/add-to-cart").methods({
  POST: async ({ request }) => {
    const userId = "123";
    if (!userId) {
      console.error("Unauthorized");
      return new Response("Unauthorized", { status: 401 });
    }
    const { product, quantity } = await request.json();
    addToCart(userId, {
      ...product,
      quantity,
    });
    return json({ message: "Added to cart" });
  },
});
