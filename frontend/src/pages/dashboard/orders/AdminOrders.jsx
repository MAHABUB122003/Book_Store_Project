import React, { useState } from "react";
import {
    useFetchAllOrdersQuery,
    useUpdateOrderStatusMutation,
    useDeleteOrderMutation,
} from "../../../redux/features/orders/ordersApi";
import { getImgUrl } from "../../../utils/getImgUrl";
import Loading from "../../../components/Loading";
import Swal from "sweetalert2";
import { FiTrash2, FiMapPin, FiPhone, FiMail, FiPackage } from "react-icons/fi";

const statusOptions = ["pending", "processing", "shipped", "delivered", "cancelled"];

const statusColors = {
    pending: "bg-amber-100 text-amber-700",
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
};

const AdminOrders = () => {
    const [statusFilter, setStatusFilter] = useState("all");
    const { data: orders = [], isLoading, refetch } = useFetchAllOrdersQuery();
    const [updateOrderStatus] = useUpdateOrderStatusMutation();
    const [deleteOrder] = useDeleteOrderMutation();

    const filteredOrders =
        statusFilter === "all" ? orders : orders.filter((o) => o.status === statusFilter);

    const handleStatusChange = async (id, status) => {
        try {
            await updateOrderStatus({ id, status }).unwrap();
            Swal.fire({
                icon: "success",
                title: "Status Updated",
                text: `Order marked as ${status}.`,
                timer: 1800,
                showConfirmButton: false,
            });
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Delete this order?",
            text: "This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete it!",
        });
        if (result.isConfirmed) {
            try {
                await deleteOrder(id).unwrap();
                Swal.fire({
                    icon: "success",
                    title: "Deleted!",
                    text: "Order deleted successfully.",
                    timer: 1800,
                    showConfirmButton: false,
                });
                refetch();
            } catch (error) {
                console.error(error);
            }
        }
    };

    if (isLoading) return <Loading />;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="font-heading text-2xl font-bold text-secondary">Order Management</h2>
                    <p className="text-sm text-gray-500">{filteredOrders.length} orders</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {["all", ...statusOptions].map((status) => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`px-4 py-2 rounded-full text-sm font-medium capitalize border transition ${
                                statusFilter === status
                                    ? "bg-secondary text-white border-secondary"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-primary"
                            }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {filteredOrders.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-soft py-20 text-center">
                    <span className="grid place-items-center size-16 mx-auto rounded-full bg-gray-100 text-gray-400 mb-4">
                        <FiPackage className="size-8" />
                    </span>
                    <p className="text-gray-500">No orders found.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    {filteredOrders.map((order) => (
                        <div key={order._id} className="bg-white rounded-2xl shadow-soft overflow-hidden">
                            {/* Header */}
                            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-secondary text-white">
                                <div>
                                    <p className="font-semibold text-sm">#{order._id.slice(-8).toUpperCase()}</p>
                                    <p className="text-xs text-gray-400">
                                        {new Date(order.createdAt).toLocaleDateString()} · {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="font-bold text-primary">${order.totalPrice}</span>
                                    <select
                                        value={order.status}
                                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                        className={`rounded-lg px-3 py-1.5 text-sm font-semibold cursor-pointer border-0 focus:ring-2 focus:ring-primary ${statusColors[order.status] || statusColors.pending}`}
                                    >
                                        {statusOptions.map((status) => (
                                            <option key={status} value={status} className="text-gray-700">
                                                {status}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Body */}
                            <div className="p-6">
                                {/* Customer */}
                                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                                    <span className="grid place-items-center size-10 rounded-full bg-primary/10 text-primary font-bold">
                                        {order.name?.charAt(0)?.toUpperCase()}
                                    </span>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-secondary truncate">{order.name}</p>
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                                            <span className="inline-flex items-center gap-1"><FiMail /> {order.email}</span>
                                            <span className="inline-flex items-center gap-1"><FiPhone /> {order.phone}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Address */}
                                <p className="flex items-start gap-2 text-sm text-gray-600 mb-4">
                                    <FiMapPin className="text-primary mt-0.5 shrink-0" />
                                    {order.address?.city}, {order.address?.state}, {order.address?.country} {order.address?.zipcode}
                                </p>

                                {/* Items */}
                                <div className="flex flex-wrap gap-3">
                                    {(order.productIds || []).map((book) => (
                                        <div key={book?._id} className="flex items-center gap-2 bg-cream rounded-lg px-3 py-2">
                                            <img
                                                src={getImgUrl(book?.coverImage)}
                                                alt={book?.title}
                                                className="h-12 w-9 rounded object-cover bg-white"
                                            />
                                            <div className="min-w-0">
                                                <p className="text-xs font-semibold text-secondary line-clamp-1 max-w-[140px]">
                                                    {book?.title}
                                                </p>
                                                <p className="text-xs text-gray-500">${book?.newPrice}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="px-6 py-3 bg-cream/50 border-t border-gray-100 flex justify-end">
                                <button
                                    onClick={() => handleDelete(order._id)}
                                    className="inline-flex items-center gap-1.5 text-sm font-medium text-red-500 hover:text-red-600"
                                >
                                    <FiTrash2 /> Delete Order
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminOrders;
