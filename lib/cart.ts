export interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    options?: Record<string, string>;
}

const CART_KEY = "bugatti_cart_v1";

export const addToCart = (item: CartItem) => {
    if (typeof window === "undefined") return;
    try {
        const current = getCart();
        const existingIndex = current.findIndex((i) => i.id === item.id);
        if (existingIndex > -1) {
            current[existingIndex].quantity += item.quantity;
        } else {
            current.push(item);
        }
        localStorage.setItem(CART_KEY, JSON.stringify(current));
        window.dispatchEvent(new Event("cart-updated"));
    } catch (error) {
        console.error("Cart error", error);
    }
};

export const getCart = (): CartItem[] => {
    if (typeof window === "undefined") return [];
    try {
        const stored = localStorage.getItem(CART_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
};
