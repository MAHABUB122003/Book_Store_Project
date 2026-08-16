import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBookOpen } from "react-icons/fa6";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";
import Swal from "sweetalert2";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setEmail("");
    Swal.fire({
      icon: "success",
      title: "Subscribed!",
      text: "Welcome to the ReadVerse community. Stay tuned for great reads.",
      timer: 2500,
      showConfirmButton: false,
    });
  };

  return (
    <footer className="bg-secondary-dark text-gray-300">
      {/* Top */}
      <div className="max-w-screen-2xl mx-auto container-px py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <span className="grid place-items-center size-10 rounded-xl bg-primary text-secondary">
              <FaBookOpen className="size-5" />
            </span>
            <span className="text-white font-heading text-2xl font-bold">
              Read<span className="text-primary">Verse</span>
            </span>
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed mb-4">
            Your premium destination for discovering new stories. From timeless
            classics to the hottest new releases — find your next favourite book.
          </p>
          <div className="flex gap-3">
            <a href="#" className="grid place-items-center size-9 rounded-full bg-white/10 hover:bg-primary hover:text-secondary transition" aria-label="Facebook">
              <FaFacebookF className="size-4" />
            </a>
            <a href="#" className="grid place-items-center size-9 rounded-full bg-white/10 hover:bg-primary hover:text-secondary transition" aria-label="Twitter">
              <FaTwitter className="size-4" />
            </a>
            <a href="#" className="grid place-items-center size-9 rounded-full bg-white/10 hover:bg-primary hover:text-secondary transition" aria-label="Instagram">
              <FaInstagram className="size-4" />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-primary transition">Home</Link></li>
            <li><Link to="/books" className="hover:text-primary transition">Browse Books</Link></li>
            <li><Link to="/cart" className="hover:text-primary transition">Cart</Link></li>
            <li><Link to="/orders" className="hover:text-primary transition">My Orders</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-lg">Categories</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/books?category=business" className="hover:text-primary transition">Business</Link></li>
            <li><Link to="/books?category=technology" className="hover:text-primary transition">Technology</Link></li>
            <li><Link to="/books?category=fiction" className="hover:text-primary transition">Fiction</Link></li>
            <li><Link to="/books?category=adventure" className="hover:text-primary transition">Adventure</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-lg">Newsletter</h4>
          <p className="text-sm text-gray-400 mb-4">
            Subscribe to get the latest releases and exclusive offers straight to
            your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="flex">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="w-full px-4 py-3 rounded-l-lg bg-white/10 border border-white/15 text-white placeholder:text-gray-500 focus:outline-none focus:border-primary"
            />
            <button className="bg-primary px-5 py-3 rounded-r-lg text-secondary font-semibold hover:bg-primary-dark hover:text-white transition shrink-0">
              Join
            </button>
          </form>
          <div className="mt-6 space-y-2 text-sm text-gray-400">
            <p className="flex items-center gap-2"><FiMail className="text-primary" /> hello@readverse.com</p>
            <p className="flex items-center gap-2"><FiPhone className="text-primary" /> +1 (555) 123-4567</p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-screen-2xl mx-auto container-px py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} ReadVerse. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition">Terms of Service</a>
            <a href="#" className="hover:text-primary transition">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
