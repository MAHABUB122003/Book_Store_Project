import React from "react";
import { Link } from "react-router-dom";
import { useGetOrderByEmailQuery } from "../../redux/features/orders/ordersApi";
import { useAuth } from "../../context/AuthContext";
import { getImgUrl } from "../../utils/getImgUrl";
import Loading from "../../components/Loading";
import { FiPackage, FiMapPin } from "react-icons/fi";

const statusStyles = {
    pending: "bg-amber-100 text-amber-700",
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
};

const OrderPage = () => {
    const { currentUser } = useAuth();
    const { data: orders = [], isLoading, isError } = useGetOrderByEmailQuery(currentUser?.email);

    if (isLoading) return <Loading />;
    if (isError) return <div className="text-center py-20 text-gray-500">Error getting orders data</div>;

    return (
        <div className="max-w-screen-2xl mx-auto container-px py-10">
            <h1 className="section-title">My Orders</h1>
            <p className="section-subtitle !mb-8">Track your purchases and delivery status</p>

            {orders.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl shadow-soft">
                    <span className="grid place-items-center size-20 mx-auto rounded-full bg-primary/10 text-primary mb-6">
                        <FiPackage className="size-9" />
                    </span>
                    <h3 className="font-heading text-xl font-bold text-secondary mb-2">No Orders Yet</h3>
                    <p className="text-gray-500 mb-6">When you place an order it will show up here.</p>
                    <Link to="/books" className="btn-primary">Browse Books</Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order, index) => (
                        <div key={order._id} className="bg-white rounded-2xl shadow-soft overflow-hidden">
                            {/* Order header */}
                            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-secondary text-white">
                                <div className="flex items-center gap-4">
                                    <span className="grid place-items-center size-9 rounded-full bg-primary text-secondary font-bold text-sm">
                                        {index + 1}
                                    </span>
                                    <div>
                                        <p className="font-semibold text-sm">
                                            Order #{order._id.slice(-8).toUpperCase()}
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            {new Date(order?.createdAt).toLocaleDateString()} · {new Date(order?.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-bold text-primary">${order.totalPrice}</span>
                                    <span className={`badge ${statusStyles[order.status] || statusStyles.pending}`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>

                            {/* Order body */}
                            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Items */}
                                <div className="lg:col-span-2">
                                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                                        Items ({order.productIds?.length || 0})
                                    </h4>
                                    <ul className="space-y-3">
                                        {(order.productIds || []).map((book) => (
                                            <li key={book?._id} className="flex items-center gap-4">
                                                <div className="h-16 w-12 rounded-lg bg-gray-50 overflow-hidden shrink-0">
                                                    <img
                                                        src={getImgUrl(book?.coverImage)}
                                                        alt={book?.title}
                                                        className="h-full w-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <Link to={`/books/${book?._id}`} className="text-sm font-medium text-secondary hover:text-primary transition line-clamp-1">
                                                        {book?.title || "Unknown book"}
                                                    </Link>
                                                    <p className="text-xs text-gray-500 capitalize">{book?.category}</p>
                                                </div>
                                                <span className="text-sm font-semibold text-secondary">${book?.newPrice}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Delivery info */}
                                <div className="bg-cream rounded-xl p-4">
                                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                                        Delivery Details
                                    </h4>
                                    <div className="space-y-2 text-sm text-gray-600">
                                        <p className="font-medium text-secondary">{order.name}</p>
                                        <p>{order.email}</p>
                                        <p>{order.phone}</p>
                                        <p className="flex items-start gap-2 pt-2">
                                            <FiMapPin className="text-primary mt-0.5 shrink-0" />
                                            <span>
                                                {order.address?.city}, {order.address?.state}, {order.address?.country} {order.address?.zipcode}
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderPage;
