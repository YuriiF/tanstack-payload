import { createServerFileRoute } from "@tanstack/react-start/server";
import { getCart, subscribeToCart } from "@/cart";

export const ServerRoute = createServerFileRoute("/api/cart").methods({
  GET: async ({ request }) => {
    const userId = "123";
    if (!userId) {
      console.error("Unauthorized");
      return new Response("Unauthorized", { status: 401 });
    }
    console.log("Authorized", userId);
    const stream = new ReadableStream({
      start(controller) {
        setInterval(() => {
          controller.enqueue(`event: ping\n\n`);
        }, 1000);
        const unsubscribe = subscribeToCart(userId, (cart) => {
          controller.enqueue(`data: ${JSON.stringify(cart)}\n\n`);
        });
        const cart = getCart(userId);
        controller.enqueue(`data: ${JSON.stringify(cart)}\n\n`);
        return () => unsubscribe();
      },
    });
    return new Response(stream, {
      headers: { "Content-Type": "text/event-stream" },
    });
  },
});
