import React from "react";
import Slider from "react-slick";

const HomeBanner = () => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows:true,
    autoplay:true
  };

  return (
    <div className="homeBannerSection">
      <Slider {...settings}>
        <div className="item">
          <img
            src="https://sslimages.shoppersstop.com/sys-master/root/h1e/h9b/32374912352286/Static-Web---2024-04--01-new-hp-page.jpg"
            className="w-100"
            alt="Banner 1"
          />
        </div>

        <div className="item">
          <img
            src="https://cmsimages.shoppersstop.com/Casio_Fossil_and_more_web_c83cf532f8/Casio_Fossil_and_more_web_c83cf532f8.png"
            className="w-100"
            alt="Banner 2"
          />
        </div>

        <div className="item">
          <img
            src="https://cmsimages.shoppersstop.com/viktor_and_rolf_Banner_Web_b8eee7331b/viktor_and_rolf_Banner_Web_b8eee7331b.jpg"
            className="w-100"
            alt="Banner 3"
          />
        </div>

        <div className="item">
          <img
            src="https://cmsimages.shoppersstop.com/Homestop_web_33327bdc97/Homestop_web_33327bdc97.png"
            className="w-100"
            alt="Banner 4"
          />
        </div>
      </Slider>
    </div>
  );
};

export default HomeBanner;
