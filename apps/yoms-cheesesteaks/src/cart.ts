// In-memory cart storage
const carts: Record<string, CartItem[]> = {};

// Subscription callbacks per userID
const subscribers: Record<string, ((cart: CartItem[]) => void)[]> = {};

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  shortDescription: string;
};

// Get the cart for a user
export function getCart(userId: string): CartItem[] {
  return carts[userId] || [];
}

// Add an item to the cart
export function addToCart(userId: string, item: CartItem) {
  const cart = carts[userId] || [];
  const existing = cart.find((i) => i.productId === item.productId);
  if (existing) {
    existing.quantity += item.quantity;
  } else {
    cart.push({ ...item });
  }
  carts[userId] = cart;
  notifySubscribers(userId);
}

// Subscribe to cart changes for a user
export function subscribeToCart(
  userId: string,
  callback: (cart: CartItem[]) => void
) {
  if (!subscribers[userId]) {
    subscribers[userId] = [];
  }
  subscribers[userId].push(callback);
  // Immediately call with current cart
  callback(getCart(userId));
  // Return unsubscribe function
  return () => {
    subscribers[userId] = subscribers[userId].filter((cb) => cb !== callback);
  };
}

// Clear the cart for a user
export function clearCart(userId: string) {
  carts[userId] = [];
  notifySubscribers(userId);
}

// Notify all subscribers of a user's cart
function notifySubscribers(userId: string) {
  if (subscribers[userId]) {
    const cart = getCart(userId);
    subscribers[userId].forEach((cb) => cb(cart));
  }
}
