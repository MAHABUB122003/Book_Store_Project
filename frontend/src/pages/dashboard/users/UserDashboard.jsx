import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useGetOrderByEmailQuery } from "../../../redux/features/orders/ordersApi";
import { getImgUrl } from "../../../utils/getImgUrl";
import Loading from "../../../components/Loading";
import { FiPackage, FiShoppingBag, FiUser, FiMail, FiArrowRight } from "react-icons/fi";
import { FaBookOpen } from "react-icons/fa6";

const statusColors = {
    pending: "bg-amber-100 text-amber-700",
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
};

const UserDashboard = () => {
    const { currentUser } = useAuth();
    const { data: orders = [], isLoading, isError } = useGetOrderByEmailQuery(currentUser?.email);

    if (isLoading) return <Loading />;
    if (isError) return <div className="text-center py-20 text-gray-500">Error getting orders data</div>;

    const totalSpent = orders.reduce((acc, order) => acc + order.totalPrice, 0).toFixed(2);

    const statCards = [
        { label: "Total Orders", value: orders.length, icon: FiShoppingBag, color: "bg-primary/10 text-primary" },
        { label: "Total Spent", value: `$${totalSpent}`, icon: FiPackage, color: "bg-green-100 text-green-600" },
        { label: "Account", value: "Active", icon: FiUser, color: "bg-blue-100 text-blue-600" },
    ];

    return (
        <div className="max-w-screen-2xl mx-auto container-px py-10">
            {/* Profile header */}
            <div className="bg-secondary text-white rounded-2xl shadow-navy p-8 mb-8 bg-hero-pattern">
                <div className="flex flex-wrap items-center gap-6">
                    {currentUser?.photoURL ? (
                        <img
                            src={currentUser.photoURL}
                            alt={currentUser.displayName}
                            className="size-20 rounded-full ring-4 ring-primary/40 object-cover"
                        />
                    ) : (
                        <span className="grid place-items-center size-20 rounded-full bg-primary text-secondary">
                            <FaBookOpen className="size-9" />
                        </span>
                    )}
                    <div className="flex-1 min-w-0">
                        <h1 className="font-heading text-3xl font-bold">
                            Welcome, {currentUser?.displayName || "Reader"}!
                        </h1>
                        <p className="text-gray-400 mt-1 flex items-center gap-2">
                            <FiMail className="text-primary" /> {currentUser?.email}
                        </p>
                    </div>
                    <Link to="/books" className="btn-primary shrink-0">
                        Continue Shopping <FiArrowRight />
                    </Link>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                {statCards.map((stat) => (
                    <div key={stat.label} className="bg-white rounded-2xl shadow-soft p-6 flex items-center gap-4">
                        <span className={`grid place-items-center size-14 rounded-xl ${stat.color}`}>
                            <stat.icon className="size-7" />
                        </span>
                        <div>
                            <p className="text-2xl font-bold text-secondary">{stat.value}</p>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Orders */}
            <h2 className="font-heading text-2xl font-bold text-secondary mb-6">Your Recent Orders</h2>

            {orders.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl shadow-soft">
                    <span className="grid place-items-center size-16 mx-auto rounded-full bg-primary/10 text-primary mb-4">
                        <FiPackage className="size-8" />
                    </span>
                    <h3 className="font-semibold text-secondary text-lg mb-2">No orders yet</h3>
                    <p className="text-gray-500 mb-6">Start exploring and place your first order!</p>
                    <Link to="/books" className="btn-primary">Browse Books</Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.slice(0, 5).map((order, index) => (
                        <div key={order._id} className="bg-white rounded-2xl shadow-soft p-6">
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                <div className="flex items-center gap-3">
                                    <span className="grid place-items-center size-10 rounded-full bg-secondary text-primary font-bold text-sm">
                                        {index + 1}
                                    </span>
                                    <div>
                                        <p className="font-semibold text-secondary text-sm">
                                            #{order._id.slice(-8).toUpperCase()}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {new Date(order?.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="font-bold text-primary">${order.totalPrice}</span>
                                    <span className={`badge ${statusColors[order.status] || statusColors.pending}`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {(order.productIds || []).slice(0, 3).map((book) => (
                                    <Link
                                        to={`/books/${book?._id}`}
                                        key={book?._id}
                                        className="flex items-center gap-2 bg-cream rounded-lg px-3 py-2 hover:bg-primary/10 transition"
                                    >
                                        <img
                                            src={getImgUrl(book?.coverImage)}
                                            alt={book?.title}
                                            className="h-12 w-9 rounded object-cover bg-white"
                                        />
                                        <span className="text-xs font-medium text-secondary line-clamp-1 max-w-[120px]">
                                            {book?.title}
                                        </span>
                                    </Link>
                                ))}
                                {(order.productIds || []).length > 3 && (
                                    <span className="inline-flex items-center text-xs text-gray-400 px-2">
                                        +{order.productIds.length - 3} more
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                    {orders.length > 5 && (
                        <div className="text-center pt-2">
                            <Link to="/orders" className="text-sm font-semibold text-primary hover:underline">
                                View all orders →
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default UserDashboard;
