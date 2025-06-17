import { createFileRoute } from "@tanstack/react-router";
import { Cart } from "@/components/cart";
import type { CartItem } from "@/cart";

export const Route = createFileRoute("/")({
  component: App,
  loader: async () => {
    const { docs } = await fetch("http://localhost:3001/api/product").then(
      (res) => res.json()
    );
    return {
      menu: docs.map((doc: any) => ({
        ...doc,
        image: `http://localhost:3001${doc.image.url}`,
      })),
    };
  },
});

function App() {
  const { menu } = Route.useLoaderData();

  function addToCart(item: CartItem) {
    fetch("/api/add-to-cart", {
      method: "POST",
      body: JSON.stringify({
        product: item,
        quantity: 1,
      }),
    });
  }

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto py-8 px-4 flex flex-row gap-8">
        <div className="grid grid-cols-2 gap-8 w-2/3">
          {menu.map((item: CartItem) => (
            <div
              key={item.name}
              className="bg-gray-800 rounded-xl shadow-md overflow-hidden flex flex-col border border-gray-700"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-cover object-center"
              />
              <div className="p-6 flex flex-col flex-1">
                <h2 className="text-xl font-semibold mb-2 text-white">
                  {item.name}
                </h2>
                <p className="text-gray-400 mb-4 flex-1">
                  {item.shortDescription}
                </p>
                <p className="text-lg font-bold text-yellow-500">
                  ${item.price}
                </p>
                <button
                  className="mt-4 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-4 rounded shadow transition-colors"
                  type="button"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="w-1/3 bg-gray-800 rounded-xl shadow-md overflow-hidden p-4 border border-gray-700 h-fit sticky top-24">
          <h2 className="text-2xl font-bold mb-4 text-white">Cart</h2>
          <Cart />
        </div>
      </div>
    </div>
  );
}
