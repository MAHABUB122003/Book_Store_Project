import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

import news1 from "../../assets/news/news-1.png";
import news2 from "../../assets/news/news-2.png";
import news3 from "../../assets/news/news-3.png";
import news4 from "../../assets/news/news-4.png";
import { FaArrowRight, FaCalendarAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const news = [
    {
        "id": 1,
        "title": "Global Climate Summit Calls for Urgent Action",
        "description": "World leaders gather at the Global Climate Summit to discuss urgent strategies to combat climate change, focusing on reducing carbon emissions and fostering renewable energy solutions.",
        "image": news1,
        "date": "Aug 12, 2026",
    },
    {
        "id": 2,
        "title": "Breakthrough in AI Technology Announced",
        "description": "A major breakthrough in artificial intelligence has been announced by researchers, with new advancements promising to revolutionize industries from healthcare to finance.",
        "image": news2,
        "date": "Aug 09, 2026",
    },
    {
        "id": 3,
        "title": "New Space Mission Aims to Explore Distant Galaxies",
        "description": "NASA has unveiled plans for a new space mission that will aim to explore distant galaxies, with hopes of uncovering insights into the origins of the universe.",
        "image": news3,
        "date": "Aug 05, 2026",
    },
    {
        "id": 4,
        "title": "Stock Markets Reach Record Highs Amid Economic Recovery",
        "description": "Global stock markets have reached record highs as signs of economic recovery continue to emerge following the challenges posed by the global pandemic.",
        "image": news4,
        "date": "Jul 28, 2026",
    },
];

const News = () => {
  return (
    <section className="py-14">
      <div className="max-w-screen-2xl mx-auto container-px">
        <h2 className="section-title">Latest News</h2>
        <p className="section-subtitle">Stay in the loop with the world of books and beyond</p>

        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          navigation={true}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 2, spaceBetween: 40 },
          }}
          modules={[Pagination, Navigation, Autoplay]}
          className="mySwiper !overflow-visible"
        >
          {news.map((item) => (
            <SwiperSlide key={item.id}>
              <article className="group bg-white rounded-2xl shadow-soft overflow-hidden hover:shadow-card transition-all duration-300 flex flex-col sm:flex-row items-center gap-0 sm:gap-6 h-full">
                <div className="w-full sm:w-2/5 overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-44 sm:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                    <FaCalendarAlt className="text-primary" />
                    {item.date}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-secondary mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">
                    {item.description}
                  </p>
                  <Link
                    to="/books"
                    className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition"
                  >
                    Read More <FaArrowRight className="size-3 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default News;
