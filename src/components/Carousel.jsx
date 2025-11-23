import React, { useState, useEffect } from "react";
import { ArrowBigLeft, ArrowBigRight } from "../icons/icons";

export const Carousel = () => {
  const [imageList, setImageList] = useState([]);
  const [slide, setSlide] = useState(0);

  const nextSlide = () => {
    setSlide(slide === imageList.length - 1 ? 0 : slide + 1);
  };

  const prevSlide = () => {
    setSlide(slide === 0 ? imageList.length - 1 : slide - 1);
  };

  const retrieveImages = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/article/images");
      const data = await response.json();
      console.log("Images:", data);
      setImageList(data?.data);
    } catch (error) {
      console.error("Error retrieving images:", error);
    }
  };

  useEffect(() => {
    retrieveImages();
  }, []);

  return (
    <div className=" flex justify-center items-center relative min-h-screen gap-6">
      <div
        className=" text-[#666666] left-2 cursor-pointer rounded-full border border-[#666666]"
        onClick={() => {
          prevSlide();
        }}
      >
        <ArrowBigLeft size={50} className="p-2" />
      </div>

      <div className=" flex flex-col gap-1.5 justify-center items-center">
        {imageList.map((img, index) => {
          return (
            <img
              key={img?._id}
              src={img?.image_url}
              className={` ${
                index === slide
                  ? " w-[800px] h-[600px] shadow-2xl rounded-sm"
                  : "hidden"
              }`}
            ></img>
          );
        })}

        <div className=" flex fjustify-center items-center gap-1">
          {imageList.map((_, index) => {
            return (
              <span
                key={index}
                className={`border border-[#666666] rounded-full cursor-pointer ${
                  slide === index ? "w-3 h-3" : "w-2 h-2 bg-[#b3b3b3]"
                } `}
                onClick={() => {
                  setSlide(index);
                }}
              ></span>
            );
          })}
        </div>
      </div>

      <div
        className=" text-[#666666] right-2 cursor-pointer rounded-full border border-[#666666]"
        onClick={() => {
          nextSlide();
        }}
      >
        <ArrowBigRight size={50} className="p-2" />
      </div>
    </div>
  );
};
