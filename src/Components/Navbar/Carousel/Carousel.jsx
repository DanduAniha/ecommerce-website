import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Carousel() {
  const settings = {
    className: "",
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    autoplay: true,
    speed: 200
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div>
            <img src="/shopping.jpg" alt="" height={'400px'} width={'100%'} style={{objectfit:'cover',objectposition:'center'}}/>
          
        </div>
        <div>
            <img src="/Couple_Shopping.jpg" alt="" height={'400px'} width={'100%'} style={{objectfit:'cover',objectposition:'center'}}/>
          
        </div>
        
      </Slider>
    </div>
  );
}

export default Carousel;
