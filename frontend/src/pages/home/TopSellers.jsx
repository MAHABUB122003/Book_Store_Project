import React, { useState } from "react";
import { Link } from "react-router-dom";
import BookCard from "../books/BookCard";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// import required modules
import { Pagination, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useFetchAllBooksQuery } from "../../redux/features/books/booksApi";
import { FiArrowRight } from "react-icons/fi";

const categories = ["All", "Business", "Fiction", "Horror", "Adventure", "Technology", "Islamic"];

const TopSellers = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { data: books = [] } = useFetchAllBooksQuery();

  const filteredBooks =
    selectedCategory === "All"
      ? books
      : books.filter((book) => book.category === selectedCategory.toLowerCase());

  return (
    <section className="py-14">
      <div className="max-w-screen-2xl mx-auto container-px">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="section-title">Top Sellers</h2>
            <p className="section-subtitle !mb-0">Hand-picked bestsellers loved by our readers</p>
          </div>
          <Link
            to="/books"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition"
          >
            View All Books <FiArrowRight />
          </Link>
        </div>

        {/* category filter */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition border ${
                selectedCategory === category
                  ? "bg-primary text-secondary border-primary shadow-soft"
                  : "bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-secondary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          navigation={true}
          breakpoints={{
            480: { slidesPerView: 1, spaceBetween: 20 },
            640: { slidesPerView: 2, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 3, spaceBetween: 40 },
            1280: { slidesPerView: 4, spaceBetween: 40 },
          }}
          modules={[Pagination, Navigation]}
          className="mySwiper !overflow-visible"
        >
          {filteredBooks.length > 0 &&
            filteredBooks.slice(0, 10).map((book) => (
              <SwiperSlide key={book._id}>
                <BookCard book={book} />
              </SwiperSlide>
            ))}
          {filteredBooks.length === 0 && (
            <div className="w-full text-center py-16 text-gray-500">
              No books found in this category yet.
            </div>
          )}
        </Swiper>
      </div>
    </section>
  );
};

export default TopSellers;
