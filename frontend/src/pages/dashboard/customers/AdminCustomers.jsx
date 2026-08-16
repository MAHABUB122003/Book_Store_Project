import React, { useMemo, useState } from "react";
import {
    useFetchAllCustomersQuery,
    useDeleteCustomerMutation,
} from "../../../redux/features/users/usersApi";
import Loading from "../../../components/Loading";
import Swal from "sweetalert2";
import { FiSearch, FiTrash2, FiUsers } from "react-icons/fi";

const AdminCustomers = () => {
    const [search, setSearch] = useState("");
    const { data: customers = [], isLoading, refetch } = useFetchAllCustomersQuery();
    const [deleteCustomer] = useDeleteCustomerMutation();

    const filteredCustomers = useMemo(() => {
        const term = search.trim().toLowerCase();
        if (!term) return customers;
        return customers.filter(
            (c) =>
                (c.name || "").toLowerCase().includes(term) ||
                (c.email || "").toLowerCase().includes(term)
        );
    }, [customers, search]);

    const handleDelete = async (id, name) => {
        const result = await Swal.fire({
            title: "Remove this customer?",
            text: `"${name}" will be removed from your customer list.`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, remove!",
        });
        if (result.isConfirmed) {
            try {
                await deleteCustomer(id).unwrap();
                Swal.fire({
                    icon: "success",
                    title: "Removed!",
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
        <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 border-b border-gray-100">
                <div>
                    <h2 className="font-heading text-xl font-bold text-secondary">Customers</h2>
                    <p className="text-sm text-gray-500">{filteredCustomers.length} registered customers</p>
                </div>
                <div className="relative">
                    <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search customers..."
                        className="input-field !py-2.5 !pl-10 !w-60"
                    />
                </div>
            </div>

            {/* Customers grid */}
            {filteredCustomers.length === 0 ? (
                <div className="py-20 text-center">
                    <span className="grid place-items-center size-16 mx-auto rounded-full bg-gray-100 text-gray-400 mb-4">
                        <FiUsers className="size-8" />
                    </span>
                    <p className="text-gray-500">No customers found.</p>
                </div>
            ) : (
                <ul className="divide-y divide-gray-100">
                    {filteredCustomers.map((customer) => (
                        <li key={customer._id} className="flex flex-wrap items-center gap-4 px-6 py-4 hover:bg-cream/50 transition">
                            {customer.photo ? (
                                <img
                                    src={customer.photo}
                                    alt={customer.name}
                                    className="size-12 rounded-full object-cover ring-2 ring-primary/30"
                                />
                            ) : (
                                <span className="grid place-items-center size-12 rounded-full bg-primary/10 text-primary font-bold text-lg">
                                    {customer.name?.charAt(0)?.toUpperCase() || "U"}
                                </span>
                            )}

                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-secondary truncate">
                                    {customer.name || "Unknown Customer"}
                                </p>
                                <p className="text-sm text-gray-500 truncate">{customer.email}</p>
                            </div>

                            <div className="hidden sm:block text-sm text-gray-400">
                                Joined {new Date(customer.createdAt).toLocaleDateString()}
                            </div>

                            <button
                                onClick={() => handleDelete(customer._id, customer.name)}
                                className="grid place-items-center size-9 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition"
                                title="Remove customer"
                            >
                                <FiTrash2 className="size-4" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default AdminCustomers;
