import React from "react";
import { FiShoppingCart, FiCheckCircle } from "react-icons/fi";
import { FaBookOpen, FaStar } from "react-icons/fa6";
import { useParams, Link } from "react-router-dom";
import { getImgUrl } from "../../utils/getImgUrl";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/features/cart/cartSlice";
import { useFetchAllBooksQuery, useFetchBookByIdQuery } from "../../redux/features/books/booksApi";
import Loading from "../../components/Loading";

const SingleBook = () => {
    const { id } = useParams();
    const { data: book, isLoading, isError } = useFetchBookByIdQuery(id);
    const { data: allBooks = [] } = useFetchAllBooksQuery();
    const dispatch = useDispatch();

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
    };

    if (isLoading) return <Loading />;
    if (isError) return <div className="text-center py-20 text-gray-500">Error loading book details.</div>;

    const relatedBooks = allBooks
        .filter((b) => b._id !== book._id && b.category === book.category)
        .slice(0, 4);

    const discount = book?.oldPrice && book?.newPrice
        ? Math.round(((book.oldPrice - book.newPrice) / book.oldPrice) * 100)
        : 0;

    return (
        <div className="max-w-screen-2xl mx-auto container-px py-10">
            {/* Breadcrumb */}
            <nav className="text-sm text-gray-500 mb-8">
                <Link to="/" className="hover:text-primary">Home</Link>
                <span className="mx-2">/</span>
                <Link to="/books" className="hover:text-primary">Books</Link>
                <span className="mx-2">/</span>
                <span className="text-secondary font-medium line-clamp-1">{book.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
                {/* Image */}
                <div className="flex justify-center">
                    <div className="relative max-w-md w-full">
                        <div className="absolute inset-0 bg-primary/10 rounded-3xl rotate-3" />
                        <img
                            src={getImgUrl(book.coverImage)}
                            alt={book.title}
                            className="relative w-full rounded-3xl shadow-card object-cover"
                        />
                        {discount > 0 && (
                            <span className="absolute top-4 left-4 badge bg-accent text-white !text-sm !px-4 !py-1.5">
                                SAVE {discount}%
                            </span>
                        )}
                    </div>
                </div>

                {/* Details */}
                <div>
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <span className="badge bg-primary/10 text-primary-dark capitalize">{book?.category}</span>
                        {book?.trending && <span className="badge bg-secondary text-primary">Trending</span>}
                        <span className="flex items-center gap-1 text-sm text-gray-500">
                            <FaStar className="text-primary" /> 4.8 (124 reviews)
                        </span>
                    </div>

                    <h1 className="font-heading text-3xl sm:text-4xl font-bold text-secondary mb-4">
                        {book.title}
                    </h1>

                    <p className="text-sm text-gray-500 mb-6">
                        By <span className="text-secondary font-medium">{book.author || "ReadVerse Publishing"}</span> · Published{" "}
                        {new Date(book?.createdAt).toLocaleDateString()}
                    </p>

                    <div className="flex items-center gap-4 mb-6">
                        <p className="text-3xl font-bold text-secondary">${book?.newPrice}</p>
                        {book?.oldPrice && (
                            <p className="text-lg text-gray-400 line-through">${book?.oldPrice}</p>
                        )}
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-8">
                        {book.description}
                    </p>

                    <div className="flex flex-wrap gap-4 mb-8">
                        <button
                            onClick={() => handleAddToCart(book)}
                            className="btn-primary"
                        >
                            <FiShoppingCart className="size-5" />
                            Add to Cart
                        </button>
                        <Link to="/checkout" className="btn-outline">
                            Buy Now
                        </Link>
                    </div>

                    {/* Key points */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gray-200 pt-6">
                        <div className="flex items-center gap-3">
                            <span className="grid place-items-center size-10 rounded-full bg-primary/10 text-primary">
                                <FaBookOpen className="size-5" />
                            </span>
                            <div>
                                <p className="font-semibold text-secondary text-sm">Paperback</p>
                                <p className="text-xs text-gray-500">352 pages</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="grid place-items-center size-10 rounded-full bg-primary/10 text-primary">
                                <FiCheckCircle className="size-5" />
                            </span>
                            <div>
                                <p className="font-semibold text-secondary text-sm">In Stock</p>
                                <p className="text-xs text-gray-500">Ready to ship</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="grid place-items-center size-10 rounded-full bg-primary/10 text-primary">
                                <FaStar className="size-5" />
                            </span>
                            <div>
                                <p className="font-semibold text-secondary text-sm">4.8 Rating</p>
                                <p className="text-xs text-gray-500">124 reviews</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Related books */}
            {relatedBooks.length > 0 && (
                <section className="border-t border-gray-200 pt-10">
                    <h2 className="section-title !text-2xl mb-8">You Might Also Like</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {relatedBooks.map((related) => (
                            <Link
                                to={`/books/${related._id}`}
                                key={related._id}
                                className="group bg-white rounded-2xl shadow-soft hover:shadow-card transition-all overflow-hidden"
                            >
                                <div className="overflow-hidden bg-gray-50">
                                    <img
                                        src={getImgUrl(related.coverImage)}
                                        alt={related.title}
                                        className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-4">
                                    <h4 className="font-semibold text-secondary line-clamp-1 group-hover:text-primary transition mb-2">
                                        {related.title}
                                    </h4>
                                    <p className="font-bold text-primary">${related.newPrice}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default SingleBook;
