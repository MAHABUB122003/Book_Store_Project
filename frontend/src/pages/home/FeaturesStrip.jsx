import React from "react";
import { FiTruck, FiShield, FiRefreshCw, FiHeadphones } from "react-icons/fi";

const features = [
  { icon: FiTruck, title: "Free Delivery", desc: "On all orders over $50" },
  { icon: FiShield, title: "Secure Payment", desc: "100% protected checkout" },
  { icon: FiRefreshCw, title: "Easy Returns", desc: "30-day money back guarantee" },
  { icon: FiHeadphones, title: "24/7 Support", desc: "We're always here to help" },
];

const FeaturesStrip = () => {
  return (
    <section className="bg-white border-y border-gray-100">
      <div className="max-w-screen-2xl mx-auto container-px py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => (
          <div key={feature.title} className="flex items-center gap-4">
            <span className="grid place-items-center size-12 rounded-full bg-primary/10 text-primary shrink-0">
              <feature.icon className="size-6" />
            </span>
            <div>
              <h4 className="font-semibold text-secondary text-sm sm:text-base">{feature.title}</h4>
              <p className="text-xs sm:text-sm text-gray-500">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesStrip;
