import React, { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { FaBookOpen } from "react-icons/fa6";
import { FiHome, FiGrid, FiPlusCircle, FiPackage, FiUsers, FiLogOut, FiMenu, FiX, FiBookmark } from "react-icons/fi";

const navItems = [
    { to: "/dashboard", label: "Dashboard", icon: FiHome, end: true },
    { to: "/dashboard/manage-books", label: "Manage Books", icon: FiGrid },
    { to: "/dashboard/add-new-book", label: "Add New Book", icon: FiPlusCircle },
    { to: "/dashboard/orders", label: "Orders", icon: FiPackage },
    { to: "/dashboard/customers", label: "Customers", icon: FiUsers },
];

const DashboardLayout = () => {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate("/");
    };

    const sidebarContent = (
        <div className="flex flex-col h-full">
            {/* Brand */}
            <Link to="/" className="flex items-center gap-2 px-6 h-20 border-b border-secondary-light shrink-0">
                <span className="grid place-items-center size-10 rounded-xl bg-primary text-secondary">
                    <FaBookOpen className="size-5" />
                </span>
                <div>
                    <p className="text-white font-heading text-lg font-bold leading-tight">
                        Read<span className="text-primary">Verse</span>
                    </p>
                    <p className="text-xs text-gray-400">Admin Panel</p>
                </div>
            </Link>

            {/* Nav */}
            <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
                <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    Menu
                </p>
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                                isActive
                                    ? "bg-primary text-secondary shadow-soft"
                                    : "text-gray-400 hover:bg-white/10 hover:text-white"
                            }`
                        }
                    >
                        <item.icon className="size-5" />
                        {item.label}
                    </NavLink>
                ))}

                <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-6 mb-3">
                    Store
                </p>
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition text-gray-400 hover:bg-white/10 hover:text-white`
                    }
                >
                    <FiBookmark className="size-5" />
                    View Store
                </NavLink>
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-secondary-light">
                <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition"
                >
                    <FiLogOut className="size-5" />
                    Logout
                </button>
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Desktop sidebar */}
            <aside className="hidden lg:block w-72 shrink-0 bg-secondary-dark text-white sticky top-0 h-screen overflow-hidden">
                {sidebarContent}
            </aside>

            {/* Mobile sidebar */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
                    <aside className="absolute left-0 top-0 bottom-0 w-72 bg-secondary-dark text-white overflow-y-auto">
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="absolute top-5 right-4 text-gray-400 hover:text-white"
                        >
                            <FiX className="size-6" />
                        </button>
                        {sidebarContent}
                    </aside>
                </div>
            )}

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="flex items-center gap-4 h-20 px-4 sm:px-8 bg-white border-b border-gray-200 sticky top-0 z-30">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="lg:hidden grid place-items-center size-10 rounded-xl hover:bg-gray-100 text-secondary"
                    >
                        <FiMenu className="size-5" />
                    </button>

                    <div className="hidden sm:block">
                        <h1 className="font-heading text-xl font-bold text-secondary">Admin Dashboard</h1>
                        <p className="text-xs text-gray-500">Book Store Management</p>
                    </div>

                    <div className="ml-auto flex items-center gap-3">
                        <Link
                            to="/"
                            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:border-primary hover:text-secondary transition"
                        >
                            <FiBookmark className="size-4" />
                            View Store
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 text-red-500 text-sm font-medium hover:bg-red-100 transition"
                        >
                            <FiLogOut className="size-4" />
                            <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </header>

                {/* Content */}
                <main className="p-4 sm:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
