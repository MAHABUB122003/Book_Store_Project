import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Loading from "../../components/Loading";
import getBaseUrl from "../../utils/baseURL";
import RevenueChart from "./RevenueChart";
import { FiBookOpen, FiDollarSign, FiTrendingUp, FiShoppingBag, FiUsers, FiArrowRight } from "react-icons/fi";

const Dashboard = () => {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState({
        totalBooks: 0,
        totalSales: 0,
        trendingBooks: 0,
        totalOrders: 0,
        totalCustomers: 0,
        monthlySales: [],
        orderStatusBreakdown: [],
        recentOrders: [],
        recentCustomers: [],
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`${getBaseUrl()}/api/admin`, {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`,
                        'Content-Type': 'application/json',
                    },
                });
                setData(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error:', error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <Loading />;

    const stats = [
        { label: "Total Books", value: data?.totalBooks ?? 0, icon: FiBookOpen, color: "bg-primary/10 text-primary" },
        { label: "Total Sales", value: `$${data?.totalSales ?? 0}`, icon: FiDollarSign, color: "bg-green-100 text-green-600" },
        { label: "Total Orders", value: data?.totalOrders ?? 0, icon: FiShoppingBag, color: "bg-blue-100 text-blue-600" },
        { label: "Total Customers", value: data?.totalCustomers ?? 0, icon: FiUsers, color: "bg-purple-100 text-purple-600" },
    ];

    const statusColors = {
        pending: "bg-amber-100 text-amber-700",
        processing: "bg-blue-100 text-blue-700",
        shipped: "bg-purple-100 text-purple-700",
        delivered: "bg-green-100 text-green-700",
        cancelled: "bg-red-100 text-red-700",
    };

    return (
        <div className="space-y-6">
            {/* Greeting */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="font-heading text-2xl font-bold text-secondary">Welcome back, Admin 👋</h2>
                    <p className="text-sm text-gray-500">Here's what's happening with your store today.</p>
                </div>
                <div className="flex gap-3">
                    <Link to="/dashboard/manage-books" className="btn-outline !py-2 !px-4 text-sm">
                        Manage Books
                    </Link>
                    <Link to="/dashboard/add-new-book" className="btn-primary !py-2 !px-4 text-sm">
                        + Add New Book
                    </Link>
                </div>
            </div>

            {/* Stats cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-white rounded-2xl shadow-soft p-6 flex items-center gap-4">
                        <span className={`grid place-items-center size-14 rounded-xl shrink-0 ${stat.color}`}>
                            <stat.icon className="size-7" />
                        </span>
                        <div>
                            <p className="text-2xl font-bold text-secondary">{stat.value}</p>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </section>

            {/* Chart + recent orders */}
            <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Revenue chart */}
                <div className="xl:col-span-2 bg-white rounded-2xl shadow-soft p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-heading text-lg font-bold text-secondary">Monthly Revenue</h3>
                            <p className="text-sm text-gray-500">Sales overview across the year</p>
                        </div>
                        <span className="badge bg-green-100 text-green-700">
                            <FiTrendingUp className="size-4" /> Growing
                        </span>
                    </div>
                    <RevenueChart monthlySales={data?.monthlySales || []} />
                </div>

                {/* Recent orders */}
                <div className="bg-white rounded-2xl shadow-soft p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-heading text-lg font-bold text-secondary">Recent Orders</h3>
                        <Link to="/dashboard/orders" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                            View All <FiArrowRight />
                        </Link>
                    </div>
                    <ul className="space-y-4">
                        {(data?.recentOrders || []).slice(0, 5).map((order) => (
                            <li key={order._id} className="flex items-center gap-3">
                                <span className="grid place-items-center size-10 rounded-full bg-gray-100 text-gray-500 font-bold text-xs">
                                    {order.name?.charAt(0)?.toUpperCase()}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-secondary truncate">{order.name}</p>
                                    <p className="text-xs text-gray-500">#{order._id.slice(-8).toUpperCase()}</p>
                                </div>
                                <div className="text-right shrink-0">
                                    <p className="text-sm font-bold text-secondary">${order.totalPrice}</p>
                                    <span className={`badge !text-[10px] ${statusColors[order.status] || statusColors.pending}`}>
                                        {order.status}
                                    </span>
                                </div>
                            </li>
                        ))}
                        {(data?.recentOrders || []).length === 0 && (
                            <li className="text-center py-10 text-gray-400 text-sm">No orders yet</li>
                        )}
                    </ul>
                </div>
            </section>

            {/* Recent customers + trending */}
            <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Recent customers */}
                <div className="bg-white rounded-2xl shadow-soft p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-heading text-lg font-bold text-secondary">New Customers</h3>
                        <Link to="/dashboard/customers" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                            View All <FiArrowRight />
                        </Link>
                    </div>
                    <ul className="space-y-4">
                        {(data?.recentCustomers || []).slice(0, 5).map((customer) => (
                            <li key={customer._id} className="flex items-center gap-3">
                                {customer.photo ? (
                                    <img src={customer.photo} alt="" className="size-10 rounded-full object-cover" />
                                ) : (
                                    <span className="grid place-items-center size-10 rounded-full bg-primary/10 text-primary font-bold text-sm">
                                        {customer.name?.charAt(0)?.toUpperCase() || "U"}
                                    </span>
                                )}
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-secondary truncate">{customer.name || "Unknown"}</p>
                                    <p className="text-xs text-gray-500 truncate">{customer.email}</p>
                                </div>
                            </li>
                        ))}
                        {(data?.recentCustomers || []).length === 0 && (
                            <li className="text-center py-10 text-gray-400 text-sm">No customers yet</li>
                        )}
                    </ul>
                </div>

                {/* Order status breakdown */}
                <div className="xl:col-span-2 bg-white rounded-2xl shadow-soft p-6">
                    <h3 className="font-heading text-lg font-bold text-secondary mb-6">Order Status Overview</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {["pending", "processing", "shipped", "delivered", "cancelled"].map((status) => {
                            const count = (data?.orderStatusBreakdown || []).find((s) => s._id === status)?.count || 0;
                            const total = data?.totalOrders || 1;
                            const pct = Math.round((count / total) * 100);
                            return (
                                <div key={status} className="rounded-xl border border-gray-100 p-4">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className={`badge ${statusColors[status]}`}>{status}</span>
                                        <span className="font-bold text-secondary">{count}</span>
                                    </div>
                                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                                        <div
                                            className="h-full rounded-full bg-primary"
                                            style={{ width: `${pct}%` }}
                                        />
                                    </div>
                                    <p className="text-xs text-gray-400 mt-2">{pct}% of orders</p>
                                </div>
                            );
                        })}
                    </div>

                    {/* Trending books */}
                    <div className="mt-8 border-t border-gray-100 pt-6">
                        <div className="flex items-center gap-2 mb-4">
                            <FiTrendingUp className="text-primary" />
                            <h4 className="font-semibold text-secondary">Trending Books in Store</h4>
                            <span className="badge bg-primary/10 text-primary">{data?.trendingBooks ?? 0} trending</span>
                        </div>
                        <p className="text-sm text-gray-500">
                            Highlight books with the <span className="font-semibold text-secondary">Trending</span> badge
                            to feature them on the homepage and drive more sales.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
