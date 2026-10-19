import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("cart");

        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    function addToCart(product) {

        setCart(prevCart => {

            const existingProduct = prevCart.find(
                item => item.id === product.id
            );

            if (existingProduct) {

                return prevCart.map(item =>
                    item.id === product.id
                        ? {
                            ...item,
                            quantity: item.quantity + 1
                        }
                        : item
                );

            }

            return [
                ...prevCart,
                {
                    ...product,
                    quantity: 1
                }
            ];

        });

    }
    
    function increaseQuantity(id) {

        setCart(prevCart =>
            prevCart.map(item =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            )
        );
    }

    function decreaseQuantity(id) {
        setCart(prevCart =>
            prevCart.map(item =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity - 1
                    }
                    : item
            )
            .filter(item => item.quantity > 0)
        );
    }

    function removeFromCart(id) {

        setCart(prevCart =>
            prevCart.filter(item => item.id !== id)
        );

    }
    function getCartTotal() {
        return cart.reduce((total, item) => {
            return total + item.price * item.quantity;
        }, 0);
    }


    return (
        <CartContext.Provider
            value={{
                cart,
                setCart,
                addToCart,
                increaseQuantity,
                decreaseQuantity,
                removeFromCart,
                getCartTotal
            }}
        >
            {children}
        </CartContext.Provider>
    );
}


export function useCart() {
    return useContext(CartContext);
}