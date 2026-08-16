import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaBookOpen } from "react-icons/fa6";
import { HiOutlineShoppingCart, HiOutlineUser, HiOutlineHeart } from "react-icons/hi2";
import { IoSearchOutline, IoClose, IoMenu } from "react-icons/io5";
import { FiLogOut, FiPackage, FiGrid } from "react-icons/fi";

import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";

const navigation = [
    { name: "Home", href: "/" },
    { name: "Books", href: "/books" },
    { name: "My Orders", href: "/orders" },
]

const userMenu = [
    { name: "My Dashboard", href: "/user-dashboard", icon: FiGrid },
    { name: "My Orders", href: "/orders", icon: FiPackage },
    { name: "Cart", href: "/cart", icon: HiOutlineShoppingCart },
]

const Navbar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const cartItems = useSelector(state => state.cart.cartItems);
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogOut = async () => {
        await logout();
        setIsDropdownOpen(false);
        setIsMobileOpen(false);
        navigate("/");
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const term = searchTerm.trim();
        navigate(term ? `/books?search=${encodeURIComponent(term)}` : "/books");
        setSearchTerm("");
        setIsMobileOpen(false);
    };

    const cartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

    return (
        <header className="sticky top-0 z-40 bg-secondary/95 backdrop-blur border-b border-secondary-light shadow-lg">
            <nav className="max-w-screen-2xl mx-auto container-px py-4 flex items-center justify-between gap-4">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 shrink-0">
                    <span className="grid place-items-center size-10 rounded-xl bg-primary text-secondary">
                        <FaBookOpen className="size-5" />
                    </span>
                    <span className="text-white font-heading text-2xl font-bold tracking-tight">
                        Read<span className="text-primary">Verse</span>
                    </span>
                </Link>

                {/* Desktop nav links */}
                <ul className="hidden lg:flex items-center gap-1">
                    {navigation.map((item) => (
                        <li key={item.href}>
                            <NavLink
                                to={item.href}
                                end={item.href === "/"}
                                className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg text-sm font-medium transition ${
                                        isActive ? "text-primary" : "text-gray-300 hover:text-white"
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Search */}
                <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative">
                    <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search books, authors, genres..."
                        className="w-full bg-white/10 border border-white/15 text-white placeholder:text-gray-400 pl-10 pr-4 py-2.5 rounded-full focus:outline-none focus:ring-2 focus:ring-primary transition"
                    />
                </form>

                {/* Right icons */}
                <div className="flex items-center gap-2 sm:gap-3">
                    <Link
                        to="/cart"
                        className="relative grid place-items-center size-10 rounded-full bg-primary text-secondary hover:bg-primary-light transition"
                        title="Cart"
                    >
                        <HiOutlineShoppingCart className="size-5" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 grid place-items-center min-w-5 h-5 px-1 rounded-full bg-accent text-white text-xs font-bold">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    <Link
                        to="/cart"
                        className="hidden sm:grid place-items-center size-10 rounded-full bg-white/10 text-gray-300 hover:text-accent hover:bg-white/15 transition"
                        title="Wishlist"
                    >
                        <HiOutlineHeart className="size-5" />
                    </Link>

                    {/* User */}
                    <div className="relative" ref={dropdownRef}>
                        {currentUser ? (
                            <>
                                <button
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    className="flex items-center gap-2"
                                >
                                    {currentUser.photoURL ? (
                                        <img
                                            src={currentUser.photoURL}
                                            alt=""
                                            className="size-10 rounded-full ring-2 ring-primary object-cover"
                                        />
                                    ) : (
                                        <span className="grid place-items-center size-10 rounded-full bg-primary/20 text-primary border border-primary/40">
                                            <HiOutlineUser className="size-5" />
                                        </span>
                                    )}
                                </button>

                                {isDropdownOpen && (
                                    <div className="absolute right-0 mt-3 w-60 bg-white rounded-2xl shadow-card overflow-hidden z-50">
                                        <div className="px-4 py-3 bg-secondary text-white">
                                            <p className="font-semibold text-sm truncate">
                                                {currentUser.displayName || currentUser.email}
                                            </p>
                                            <p className="text-xs text-gray-400 truncate">{currentUser.email}</p>
                                        </div>
                                        <ul className="py-2">
                                            {userMenu.map((item) => (
                                                <li key={item.href}>
                                                    <Link
                                                        to={item.href}
                                                        onClick={() => setIsDropdownOpen(false)}
                                                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-cream hover:text-secondary"
                                                    >
                                                        <item.icon className="size-4 text-primary" />
                                                        {item.name}
                                                    </Link>
                                                </li>
                                            ))}
                                            <li className="border-t border-gray-100 mt-1 pt-1">
                                                <button
                                                    onClick={handleLogOut}
                                                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50"
                                                >
                                                    <FiLogOut className="size-4" />
                                                    Logout
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </>
                        ) : (
                            <Link
                                to="/login"
                                className="grid place-items-center size-10 rounded-full bg-white/10 text-gray-300 hover:bg-primary hover:text-secondary transition"
                                title="Login"
                            >
                                <HiOutlineUser className="size-5" />
                            </Link>
                        )}
                    </div>

                    {/* Mobile menu toggle */}
                    <button
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        className="lg:hidden grid place-items-center size-10 rounded-full bg-white/10 text-white"
                    >
                        {isMobileOpen ? <IoClose className="size-5" /> : <IoMenu className="size-5" />}
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            {isMobileOpen && (
                <div className="lg:hidden border-t border-secondary-light bg-secondary-dark">
                    <div className="container-px py-4 space-y-4">
                        <form onSubmit={handleSearch} className="relative">
                            <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search books..."
                                className="w-full bg-white/10 border border-white/15 text-white placeholder:text-gray-400 pl-10 pr-4 py-2.5 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </form>
                        <ul className="space-y-1">
                            {navigation.map((item) => (
                                <li key={item.href}>
                                    <NavLink
                                        to={item.href}
                                        end={item.href === "/"}
                                        onClick={() => setIsMobileOpen(false)}
                                        className={({ isActive }) =>
                                            `block px-4 py-3 rounded-lg text-sm font-medium ${
                                                isActive ? "bg-primary text-secondary" : "text-gray-300 hover:bg-white/10"
                                            }`
                                        }
                                    >
                                        {item.name}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
