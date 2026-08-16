import React from "react";
import Banner from "./Banner";
import TopSellers from "./TopSellers";
import Recommened from "./Recommened";
import News from "./News";
import FeaturesStrip from "./FeaturesStrip";

const Home = () => {
  return (
    <>
      <Banner />
      <FeaturesStrip />
      <TopSellers />
      <Recommened />
      <News />
    </>
  );
};

export default Home;
