import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaQuoteLeft } from "react-icons/fa6";
import { FiBookOpen } from "react-icons/fi";

import bannerImg from "../../assets/banner.png"

const Banner = () => {
  return (
    <section className="relative overflow-hidden bg-secondary bg-hero-pattern text-white">
      <div className="max-w-screen-2xl mx-auto container-px py-16 lg:py-20 flex flex-col lg:flex-row items-center gap-12">
        {/* Text */}
        <div className="lg:w-1/2 animate-fade-up">
          <span className="badge bg-primary/15 text-primary border border-primary/30 mb-6">
            <FiBookOpen className="size-4" /> New Releases This Week
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Find Your Next <span className="text-primary italic">Favourite</span> Story
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed mb-4 max-w-xl">
            It's time to update your reading list with some of the latest and greatest
            releases in the literary world.
          </p>
          <div className="flex items-center gap-3 mb-8 text-gray-400">
            <FaQuoteLeft className="text-primary" />
            <p className="italic text-sm">
              "A reader lives a thousand lives before he dies."
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/books" className="btn-primary">
              Explore Books <FaArrowRight className="size-4" />
            </Link>
            <Link to="/books?category=fiction" className="btn-outline !text-white !border-white/40 hover:!bg-white hover:!text-secondary">
              Browse Fiction
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-10 pt-8 border-t border-white/10">
            <div>
              <p className="font-heading text-3xl font-bold text-primary">10k+</p>
              <p className="text-sm text-gray-400">Books Available</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-bold text-primary">5k+</p>
              <p className="text-sm text-gray-400">Happy Readers</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-bold text-primary">50+</p>
              <p className="text-sm text-gray-400">Categories</p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="lg:w-1/2 flex items-center justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-75" />
            <img
              src={bannerImg}
              alt="New book releases"
              className="relative rounded-2xl shadow-navy object-cover max-w-md lg:max-w-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
