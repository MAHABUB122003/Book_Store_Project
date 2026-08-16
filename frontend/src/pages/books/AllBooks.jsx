import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { FiSearch, FiFilter, FiX } from "react-icons/fi";
import { useFetchAllBooksQuery } from "../../redux/features/books/booksApi";
import BookCard from "./BookCard";
import Loading from "../../components/Loading";

const categories = ["All", "Business", "Fiction", "Horror", "Adventure", "Technology", "Islamic"];

const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "newest", label: "Newest First" },
    { value: "title", label: "Name: A to Z" },
];

const AllBooks = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { data: books = [], isLoading, isError } = useFetchAllBooksQuery();

    const [search, setSearch] = useState(searchParams.get("search") || "");
    const [category, setCategory] = useState(searchParams.get("category") || "All");
    const [sortBy, setSortBy] = useState("featured");
    const [mobileFilters, setMobileFilters] = useState(false);

    useEffect(() => {
        setSearch(searchParams.get("search") || "");
        setCategory(searchParams.get("category") || "All");
    }, [searchParams]);

    useEffect(() => {
        const params = {};
        if (search.trim()) params.search = search.trim();
        if (category !== "All") params.category = category;
        setSearchParams(params, { replace: true });
    }, [search, category, setSearchParams]);

    const filteredBooks = useMemo(() => {
        let result = [...books];

        if (category !== "All") {
            result = result.filter((book) => book.category === category.toLowerCase());
        }

        const term = search.trim().toLowerCase();
        if (term) {
            result = result.filter(
                (book) =>
                    book.title.toLowerCase().includes(term) ||
                    book.description.toLowerCase().includes(term) ||
                    book.category.toLowerCase().includes(term) ||
                    (book.author || "").toLowerCase().includes(term)
            );
        }

        switch (sortBy) {
            case "price-asc":
                result.sort((a, b) => a.newPrice - b.newPrice);
                break;
            case "price-desc":
                result.sort((a, b) => b.newPrice - a.newPrice);
                break;
            case "newest":
                result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case "title":
                result.sort((a, b) => a.title.localeCompare(b.title));
                break;
            default:
                result.sort((a, b) => Number(b.trending) - Number(a.trending));
        }

        return result;
    }, [books, search, category, sortBy]);

    const clearFilters = () => {
        setSearch("");
        setCategory("All");
        setSortBy("featured");
    };

    if (isLoading) return <Loading />;
    if (isError) return <div className="text-center py-20 text-gray-500">Failed to load books.</div>;

    return (
        <div className="max-w-screen-2xl mx-auto container-px py-10">
            {/* Header */}
            <div className="mb-8">
                <nav className="text-sm text-gray-500 mb-4">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <span className="mx-2">/</span>
                    <span className="text-secondary font-medium">Books</span>
                </nav>
                <h1 className="section-title">Browse All Books</h1>
                <p className="section-subtitle !mb-0">
                    {filteredBooks.length} {filteredBooks.length === 1 ? "book" : "books"} found
                </p>
            </div>

            {/* Search + sort bar */}
            <div className="flex flex-col lg:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by title, author or keyword..."
                        className="input-field !pl-11"
                    />
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setMobileFilters(!mobileFilters)}
                        className="lg:hidden inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-gray-200 bg-white text-secondary font-medium"
                    >
                        <FiFilter /> Filters
                    </button>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="input-field !w-auto cursor-pointer"
                    >
                        {sortOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar filters */}
                <aside className={`${mobileFilters ? "block" : "hidden"} lg:block lg:w-60 shrink-0`}>
                    <div className="bg-white rounded-2xl shadow-soft p-6 sticky top-28">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="font-semibold text-secondary text-lg">Categories</h3>
                            <button
                                onClick={() => setMobileFilters(false)}
                                className="lg:hidden text-gray-500"
                            >
                                <FiX className="size-5" />
                            </button>
                        </div>
                        <ul className="space-y-2">
                            {categories.map((cat) => (
                                <li key={cat}>
                                    <button
                                        onClick={() => setCategory(cat)}
                                        className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                                            category === cat
                                                ? "bg-primary text-secondary"
                                                : "text-gray-600 hover:bg-cream hover:text-secondary"
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        {(search || category !== "All" || sortBy !== "featured") && (
                            <button
                                onClick={clearFilters}
                                className="mt-6 w-full text-center text-sm font-semibold text-accent hover:underline"
                            >
                                Clear all filters
                            </button>
                        )}
                    </div>
                </aside>

                {/* Books grid */}
                <div className="flex-1">
                    {filteredBooks.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredBooks.map((book) => (
                                <BookCard key={book._id} book={book} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-24 bg-white rounded-2xl shadow-soft">
                            <p className="text-5xl mb-4">📚</p>
                            <h3 className="font-heading text-xl font-bold text-secondary mb-2">No Books Found</h3>
                            <p className="text-gray-500 mb-6">Try adjusting your search or filters.</p>
                            <button onClick={clearFilters} className="btn-primary">
                                Reset Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AllBooks;
