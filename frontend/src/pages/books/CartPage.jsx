import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getImgUrl } from "../../utils/getImgUrl";
import {
    clearCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
} from "../../redux/features/cart/cartSlice";
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa6";

const CartPage = () => {
    const cartItems = useSelector(state => state.cart.cartItems);
    const dispatch = useDispatch();

    const totalPrice = cartItems
        .reduce((acc, item) => acc + item.newPrice * (item.quantity || 1), 0)
        .toFixed(2);

    const shipping = cartItems.length > 0 ? (parseFloat(totalPrice) > 50 ? 0 : 4.99).toFixed(2) : "0.00";
    const grandTotal = (parseFloat(totalPrice) + parseFloat(shipping)).toFixed(2);

    const handleRemoveFromCart = (product) => {
        dispatch(removeFromCart(product));
    };

    const handleClearCart = () => {
        dispatch(clearCart());
    };

    if (cartItems.length === 0) {
        return (
            <div className="max-w-screen-2xl mx-auto container-px py-20 text-center">
                <span className="grid place-items-center size-20 mx-auto rounded-full bg-primary/10 text-primary mb-6">
                    <FiShoppingBag className="size-9" />
                </span>
                <h2 className="font-heading text-3xl font-bold text-secondary mb-3">Your Cart is Empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added any books yet.</p>
                <Link to="/books" className="btn-primary">
                    Start Shopping <FaArrowRight />
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-screen-2xl mx-auto container-px py-10">
            <h1 className="section-title">Shopping Cart</h1>
            <p className="section-subtitle !mb-8">{cartItems.length} {cartItems.length === 1 ? "item" : "items"} in your cart</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart items */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                            <span className="font-semibold text-secondary">Cart Items</span>
                            <button
                                onClick={handleClearCart}
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-red-500 hover:text-red-600"
                            >
                                <FiTrash2 /> Clear Cart
                            </button>
                        </div>

                        <ul className="divide-y divide-gray-100">
                            {cartItems.map((product) => (
                                <li key={product?._id} className="flex gap-4 p-4 sm:p-6">
                                    <div className="h-28 w-20 sm:h-36 sm:w-28 flex-shrink-0 overflow-hidden rounded-xl bg-gray-50">
                                        <img
                                            alt={product?.title}
                                            src={getImgUrl(product?.coverImage)}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                    <div className="flex flex-1 flex-col">
                                        <div className="flex justify-between gap-2">
                                            <div>
                                                <p className="text-xs font-semibold text-primary uppercase tracking-wide">
                                                    {product?.category}
                                                </p>
                                                <Link to={`/books/${product?._id}`} className="font-semibold text-secondary hover:text-primary transition">
                                                    {product?.title}
                                                </Link>
                                            </div>
                                            <p className="font-bold text-secondary">${(product?.newPrice * (product?.quantity || 1)).toFixed(2)}</p>
                                        </div>

                                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                                            {/* Quantity */}
                                            <div className="inline-flex items-center rounded-full border border-gray-200">
                                                <button
                                                    onClick={() => dispatch(decreaseQuantity(product._id))}
                                                    className="grid place-items-center size-8 text-gray-500 hover:text-secondary"
                                                >
                                                    <FiMinus className="size-3.5" />
                                                </button>
                                                <span className="w-8 text-center text-sm font-semibold text-secondary">
                                                    {product?.quantity || 1}
                                                </span>
                                                <button
                                                    onClick={() => dispatch(increaseQuantity(product._id))}
                                                    className="grid place-items-center size-8 text-gray-500 hover:text-secondary"
                                                >
                                                    <FiPlus className="size-3.5" />
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => handleRemoveFromCart(product)}
                                                className="inline-flex items-center gap-1 text-sm font-medium text-red-500 hover:text-red-600"
                                            >
                                                <FiTrash2 /> Remove
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Summary */}
                <div>
                    <div className="bg-white rounded-2xl shadow-soft p-6 sticky top-28">
                        <h3 className="font-heading text-xl font-bold text-secondary mb-5">Order Summary</h3>
                        <div className="space-y-3 text-sm text-gray-600 mb-5">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span className="font-semibold text-secondary">${totalPrice}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span className="font-semibold text-secondary">
                                    {shipping === "0.00" ? "Free" : `$${shipping}`}
                                </span>
                            </div>
                            {parseFloat(totalPrice) < 50 && parseFloat(totalPrice) > 0 && (
                                <p className="text-xs text-primary-dark bg-primary/10 rounded-lg px-3 py-2">
                                    Add ${(50 - parseFloat(totalPrice)).toFixed(2)} more for free shipping!
                                </p>
                            )}
                            <div className="flex justify-between border-t border-gray-100 pt-3 text-base">
                                <span className="font-semibold text-secondary">Total</span>
                                <span className="font-bold text-secondary text-lg">${grandTotal}</span>
                            </div>
                        </div>

                        <Link to="/checkout" className="btn-primary w-full">
                            Proceed to Checkout <FaArrowRight />
                        </Link>

                        <Link
                            to="/books"
                            className="mt-3 flex items-center justify-center gap-1 text-sm font-medium text-gray-500 hover:text-primary transition"
                        >
                            Continue Shopping →
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
