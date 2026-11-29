
import { useState, useEffect } from "react";

export default function Cart() {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const savedCart = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        setCart(savedCart);
    }, []);

    function updateCart(updatedCart) {
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
        window.dispatchEvent(new Event("cartUpdated"));
    }

    function increaseQuantity(id) {
        const updatedCart = cart.map(item =>
            item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );

        updateCart(updatedCart);
    }

    function decreaseQuantity(id) {
        const updatedCart = cart.map(item =>
            item.id === id
                ? { ...item, quantity: item.quantity - 1 }
                : item
        ).filter(item => item.quantity > 0);

        updateCart(updatedCart);
    }

    function removeProduct(id) {
        const updatedCart = cart.filter(
            item => item.id !== id
        );

        updateCart(updatedCart);
    }

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div className="max-w-5xl mx-auto">

            <h1 className="text-3xl font-bold mb-6">
                Shopping Cart
            </h1>

            {cart.length === 0 ? (
                <div className="bg-white p-10 rounded-lg shadow text-center">
                    <h2 className="text-xl font-semibold mb-3">
                        Your cart is empty
                    </h2>

                    <p className="text-gray-500">
                        Add some products to your cart.
                    </p>
                </div>
            ) : (
                <div className="space-y-5">

                    {cart.map(item => (
                        <div
                            key={item.id}
                            className="bg-white p-5 rounded-lg shadow flex flex-col md:flex-row items-center gap-5"
                        >
                            <img
                                src={item.thumbnail}
                                alt={item.title}
                                className="w-24 h-24 object-contain"
                            />

                            <div className="flex-1">
                                <h2 className="font-semibold text-lg">
                                    {item.title}
                                </h2>

                                <p className="text-blue-600 font-bold">
                                    ${item.price}
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => decreaseQuantity(item.id)}
                                    className="bg-gray-200 px-3 py-1 rounded"
                                >
                                    -
                                </button>

                                <span>{item.quantity}</span>

                                <button
                                    onClick={() => increaseQuantity(item.id)}
                                    className="bg-gray-200 px-3 py-1 rounded"
                                >
                                    +
                                </button>
                            </div>

                            <button
                                onClick={() => removeProduct(item.id)}
                                className="text-red-600 hover:text-red-800"
                            >
                                Remove
                            </button>

                            <p className="font-bold">
                                ${(item.price * item.quantity).toFixed(2)}
                            </p>
                        </div>
                    ))}

                    <div className="bg-white p-6 rounded-lg shadow flex justify-between items-center">
                        <h2 className="text-xl font-bold">
                            Total: ${totalPrice.toFixed(2)}
                        </h2>
                    </div>

                </div>
            )}
        </div>
    );
}
