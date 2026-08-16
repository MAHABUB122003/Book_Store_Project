import React from "react";
import { FiShoppingCart } from "react-icons/fi";
import { getImgUrl } from "../../utils/getImgUrl";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/features/cart/cartSlice";

const BookCard = ({ book }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const discount =
    book?.oldPrice && book?.newPrice
      ? Math.round(((book.oldPrice - book.newPrice) / book.oldPrice) * 100)
      : 0;

  return (
    <div className="group bg-white rounded-2xl shadow-soft hover:shadow-card transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-50">
        <Link to={`/books/${book._id}`} className="block">
          <img
            src={getImgUrl(book?.coverImage)}
            alt={book?.title}
            className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {discount > 0 && (
          <span className="absolute top-3 left-3 badge bg-accent text-white">
            -{discount}%
          </span>
        )}
        {book?.trending && (
          <span className="absolute top-3 right-3 badge bg-secondary text-primary">
            Trending
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">
          {book?.category}
        </p>
        <Link to={`/books/${book._id}`}>
          <h3 className="font-semibold text-secondary leading-snug mb-2 hover:text-primary transition line-clamp-1">
            {book?.title}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2 flex-1">
          {book?.description}
        </p>

        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-lg font-bold text-secondary">${book?.newPrice}</p>
            {book?.oldPrice && (
              <p className="text-xs text-gray-400 line-through">${book?.oldPrice}</p>
            )}
          </div>
          <button
            onClick={() => handleAddToCart(book)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-primary text-secondary text-sm font-semibold hover:bg-secondary hover:text-white transition-all duration-200 cursor-pointer"
          >
            <FiShoppingCart className="size-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
