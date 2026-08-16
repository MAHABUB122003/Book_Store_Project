import React, { useMemo, useState } from "react";
import { useDeleteBookMutation, useFetchAllBooksQuery } from "../../../redux/features/books/booksApi";
import { Link } from "react-router-dom";
import { getImgUrl } from "../../../utils/getImgUrl";
import { FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";
import Swal from "sweetalert2";
import Loading from "../../../components/Loading";

const ManageBooks = () => {
    const [search, setSearch] = useState("");
    const { data: books = [], isLoading, refetch } = useFetchAllBooksQuery();
    const [deleteBook, { isLoading: deleting }] = useDeleteBookMutation();

    const filteredBooks = useMemo(() => {
        const term = search.trim().toLowerCase();
        if (!term) return books;
        return books.filter(
            (book) =>
                book.title.toLowerCase().includes(term) ||
                book.category.toLowerCase().includes(term)
        );
    }, [books, search]);

    const handleDeleteBook = async (id, title) => {
        const result = await Swal.fire({
            title: "Delete this book?",
            text: `"${title}" will be permanently removed.`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete it!",
        });
        if (result.isConfirmed) {
            try {
                await deleteBook(id).unwrap();
                Swal.fire({
                    icon: "success",
                    title: "Deleted!",
                    text: "Book deleted successfully.",
                    timer: 2000,
                    showConfirmButton: false,
                });
                refetch();
            } catch (error) {
                console.error("Failed to delete book:", error);
                Swal.fire({
                    icon: "error",
                    title: "Failed",
                    text: "Failed to delete book. Please try again.",
                });
            }
        }
    };

    if (isLoading) return <Loading />;

    return (
        <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 border-b border-gray-100">
                <div>
                    <h2 className="font-heading text-xl font-bold text-secondary">All Books</h2>
                    <p className="text-sm text-gray-500">{filteredBooks.length} books in inventory</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search books..."
                            className="input-field !py-2.5 !pl-10 !w-56"
                        />
                    </div>
                    <Link to="/dashboard/add-new-book" className="btn-primary !py-2.5 !px-4 text-sm shrink-0">
                        + Add Book
                    </Link>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-cream text-left text-xs uppercase tracking-wide text-gray-500">
                            <th className="px-6 py-3 font-semibold">#</th>
                            <th className="px-6 py-3 font-semibold">Book</th>
                            <th className="px-6 py-3 font-semibold">Category</th>
                            <th className="px-6 py-3 font-semibold">Price</th>
                            <th className="px-6 py-3 font-semibold">Trending</th>
                            <th className="px-6 py-3 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredBooks.map((book, index) => (
                            <tr key={book._id} className="hover:bg-cream/50 transition">
                                <td className="px-6 py-4 text-gray-500 font-medium">{index + 1}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={getImgUrl(book.coverImage)}
                                            alt={book.title}
                                            className="h-14 w-10 rounded-lg object-cover shrink-0 bg-gray-50"
                                        />
                                        <div className="min-w-0">
                                            <p className="font-semibold text-secondary truncate max-w-[200px]">{book.title}</p>
                                            <p className="text-xs text-gray-400">{book._id.slice(-8)}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="badge bg-primary/10 text-primary-dark capitalize">{book.category}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="font-bold text-secondary">${book.newPrice}</span>
                                    {book.oldPrice && (
                                        <span className="text-xs text-gray-400 line-through ml-1">${book.oldPrice}</span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    {book.trending ? (
                                        <span className="badge bg-green-100 text-green-700">Yes</span>
                                    ) : (
                                        <span className="badge bg-gray-100 text-gray-500">No</span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-end gap-2">
                                        <Link
                                            to={`/dashboard/edit-book/${book._id}`}
                                            className="grid place-items-center size-9 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                                            title="Edit"
                                        >
                                            <FiEdit2 className="size-4" />
                                        </Link>
                                        <button
                                            onClick={() => handleDeleteBook(book._id, book.title)}
                                            disabled={deleting}
                                            className="grid place-items-center size-9 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition"
                                            title="Delete"
                                        >
                                            <FiTrash2 className="size-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filteredBooks.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-6 py-16 text-center text-gray-400">
                                    No books found. {search && "Try a different search."}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageBooks;
