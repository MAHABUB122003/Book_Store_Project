import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getImgUrl } from "../../utils/getImgUrl";
import Swal from "sweetalert2";
import { useCreateOrderMutation } from "../../redux/features/orders/ordersApi";
import { FiLock } from "react-icons/fi";

const CheckoutPage = () => {
    const cartItems = useSelector(state => state.cart.cartItems);
    const totalPrice = cartItems
        .reduce((acc, item) => acc + item.newPrice * (item.quantity || 1), 0)
        .toFixed(2);
    const { currentUser } = useAuth();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const [createOrder, { isLoading }] = useCreateOrderMutation();
    const navigate = useNavigate();

    const [isChecked, setIsChecked] = useState(false);

    const onSubmit = async (data) => {
        const newOrder = {
            name: data.name,
            email: currentUser?.email,
            address: {
                city: data.city,
                country: data.country,
                state: data.state,
                zipcode: data.zipcode,
            },
            phone: data.phone,
            productIds: cartItems.map(item => item?._id),
            totalPrice: totalPrice,
        };

        try {
            await createOrder(newOrder).unwrap();
            Swal.fire({
                title: "Order Confirmed!",
                text: "Your order has been placed successfully.",
                icon: "success",
                confirmButtonColor: "#F59E0B",
                confirmButtonText: "View My Orders",
            }).then(() => navigate("/orders"));
        } catch (error) {
            console.error("Error placing order", error);
            Swal.fire({
                title: "Failed to place order",
                text: "Something went wrong. Please try again.",
                icon: "error",
                confirmButtonColor: "#F59E0B",
            });
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="max-w-screen-2xl mx-auto container-px py-20 text-center">
                <h2 className="font-heading text-3xl font-bold text-secondary mb-4">Nothing to Checkout</h2>
                <p className="text-gray-500 mb-8">Your cart is empty.</p>
                <Link to="/books" className="btn-primary">Browse Books</Link>
            </div>
        );
    }

    return (
        <div className="max-w-screen-2xl mx-auto container-px py-10">
            <h1 className="section-title">Checkout</h1>
            <p className="section-subtitle !mb-8">Cash on delivery — complete your order details</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Form */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl shadow-soft p-6 sm:p-8">
                        <div className="flex items-center gap-2 mb-2">
                            <h2 className="font-heading text-xl font-bold text-secondary">Shipping Details</h2>
                        </div>
                        <p className="text-sm text-gray-500 mb-6">Please fill out all the fields below.</p>

                        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <label htmlFor="name" className="block text-sm font-semibold text-secondary mb-1.5">Full Name</label>
                                <input
                                    {...register("name", { required: "Full name is required" })}
                                    type="text" id="name"
                                    className="input-field"
                                    placeholder="John Doe"
                                />
                                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                            </div>

                            <div className="sm:col-span-2">
                                <label htmlFor="email" className="block text-sm font-semibold text-secondary mb-1.5">Email Address</label>
                                <input
                                    type="email" id="email"
                                    className="input-field bg-gray-50"
                                    value={currentUser?.email || ""}
                                    readOnly
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label htmlFor="phone" className="block text-sm font-semibold text-secondary mb-1.5">Phone Number</label>
                                <input
                                    {...register("phone", { required: "Phone number is required" })}
                                    type="tel" id="phone"
                                    className="input-field"
                                    placeholder="+1 234 567 890"
                                />
                                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                            </div>

                            <div className="sm:col-span-2">
                                <label htmlFor="city" className="block text-sm font-semibold text-secondary mb-1.5">City</label>
                                <input
                                    {...register("city", { required: "City is required" })}
                                    type="text" id="city"
                                    className="input-field"
                                    placeholder="New York"
                                />
                                {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city.message}</p>}
                            </div>

                            <div>
                                <label htmlFor="state" className="block text-sm font-semibold text-secondary mb-1.5">State / Province</label>
                                <input
                                    {...register("state", { required: "State is required" })}
                                    type="text" id="state"
                                    className="input-field"
                                    placeholder="NY"
                                />
                                {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state.message}</p>}
                            </div>

                            <div>
                                <label htmlFor="zipcode" className="block text-sm font-semibold text-secondary mb-1.5">Zipcode</label>
                                <input
                                    {...register("zipcode", { required: "Zipcode is required" })}
                                    type="text" id="zipcode"
                                    className="input-field"
                                    placeholder="10001"
                                />
                                {errors.zipcode && <p className="text-xs text-red-500 mt-1">{errors.zipcode.message}</p>}
                            </div>

                            <div className="sm:col-span-2">
                                <label htmlFor="country" className="block text-sm font-semibold text-secondary mb-1.5">Country / Region</label>
                                <input
                                    {...register("country", { required: "Country is required" })}
                                    type="text" id="country"
                                    className="input-field"
                                    placeholder="United States"
                                />
                                {errors.country && <p className="text-xs text-red-500 mt-1">{errors.country.message}</p>}
                            </div>

                            <div className="sm:col-span-2 mt-2">
                                <label className="inline-flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        onChange={(e) => setIsChecked(e.target.checked)}
                                        className="size-4 accent-[#F59E0B]"
                                    />
                                    <span className="text-sm text-gray-600">
                                        I agree to the <a href="#" className="text-primary underline">Terms & Conditions</a> and <a href="#" className="text-primary underline">Shipping Policy</a>.
                                    </span>
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={!isChecked || isLoading}
                                className="sm:col-span-2 btn-navy w-full disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <FiLock />
                                {isLoading ? "Placing Order..." : "Place Order"}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Order summary */}
                <div>
                    <div className="bg-white rounded-2xl shadow-soft p-6 sticky top-28">
                        <h3 className="font-heading text-xl font-bold text-secondary mb-5">Your Order</h3>
                        <ul className="space-y-4 mb-6">
                            {cartItems.map((item) => (
                                <li key={item._id} className="flex items-center gap-3">
                                    <div className="relative h-14 w-12 overflow-hidden rounded-lg bg-gray-50 shrink-0">
                                        <img src={getImgUrl(item.coverImage)} alt={item.title} className="h-full w-full object-cover" />
                                        <span className="absolute -top-1 -right-1 grid place-items-center size-5 rounded-full bg-primary text-secondary text-xs font-bold">
                                            {item.quantity || 1}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-secondary truncate">{item.title}</p>
                                        <p className="text-xs text-gray-500">${item.newPrice} each</p>
                                    </div>
                                    <span className="text-sm font-semibold text-secondary">
                                        ${(item.newPrice * (item.quantity || 1)).toFixed(2)}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <div className="border-t border-gray-100 pt-4 space-y-2 text-sm text-gray-600">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span className="font-semibold text-secondary">${totalPrice}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span className="font-semibold text-secondary">Pay on delivery</span>
                            </div>
                            <div className="flex justify-between border-t border-gray-100 pt-3">
                                <span className="font-semibold text-secondary">Total</span>
                                <span className="font-bold text-secondary text-lg">${totalPrice}</span>
                            </div>
                        </div>

                        <p className="mt-4 text-xs text-gray-400 text-center">
                            Payment method: Cash on Delivery
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
