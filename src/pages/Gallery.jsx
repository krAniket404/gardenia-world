import React, { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { CloseOutlined } from "@ant-design/icons";
import img_1 from "../assets/gallery/1.jpeg";
import img_2 from "../assets/gallery/2.jpeg";
import img_3 from "../assets/gallery/3.jpeg";
import img_4 from "../assets/gallery/4.jpeg";
import img_5 from "../assets/gallery/5.jpeg";
import img_6 from "../assets/gallery/6.jpeg";
import img_7 from "../assets/gallery/7.jpeg";
import img_8 from "../assets/gallery/8.jpeg";
import img_9 from "../assets/gallery/9.jpeg";
import img_10 from "../assets/gallery/10.jpeg";
import Button from "../components/Button";

const IMAGES = [
  {
    id: 1,
    src: img_1,
    alt: "Image 1",
  },
  {
    id: 2,
    src: img_2,
    alt: "Image 2",
  },
  {
    id: 3,
    src: img_3,
    alt: "Image 3",
  },
  {
    id: 4,
    src: img_4,
    alt: "Image 4",
  },
  {
    id: 5,
    src: img_5,
    alt: "Image 5",
  },
  {
    id: 6,
    src: img_6,
    alt: "Image 6",
  },
  {
    id: 7,
    src: img_7,
    alt: "Image 7",
  },
  {
    id: 8,
    src: img_8,
    alt: "Image 8",
  },
  {
    id: 9,
    src: img_9,
    alt: "Image 9",
  },
  {
    id: 10,
    src: img_10,
    alt: "Image 10",
  },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [photos, setPhotos] = useState([]);
  useEffect(() => {
    const fetchPhotos = async () => {
      const response = await fetch("/api/photos");

      if (!response.ok) {
        throw new Error("Failed to fetch photos");
      }

      return response.json();
    };

    fetchPhotos().then((r) => {
      r.forEach((photo, i) => {
        setPhotos((prev) => [...prev, { src: photo.image, id: i+11}])
      })
    }).catch(console.error);
  }, []);

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handleCloseModal = (e) => {
    if (e.target.tagName !== "IMG") {
      setSelectedImage(null);
    }
  };

  return (
    <>
      <main className="container mx-auto px-10 md:px-8 flex gap-20 flex-col mt-40 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {IMAGES.map((image) => (
            <div key={image.id} className="w-full h-auto">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                onClick={() => handleImageClick(image)}
              />
            </div>
          ))}
          {photos.map((image) => (
            <div key={image.id} className="w-full h-auto">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                onClick={() => handleImageClick(image)}
              />
            </div>
          ))}
        </div>
        <div className="w-full flex justify-center">
          <Button variant="primary" onClick={() => window.open("https://www.google.com/maps/place/Gardenia+World+School/@25.5872392,85.1573166,3a,85.5y,90t/data=!3m8!1e2!3m6!1sCIABIhCsPLIERcnm2H-yj5XnK2SL!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FALf8eb52APslKbUzxgj8Al4q2mIUUDqCq-WpVfxMio52zYfBbgqjEQiVdMkucSm6ITHnxNQ3EmbA3KtOGygsz6XwCgc2tkip-CEY4VoE5zkXrlanwPBqmaXMaKzF3AncrLJTJ3tLrXVC0L-c14tU%3Dw529-h298-k-no!7i1280!8i720!4m9!3m8!1s0x39ed59c445a630af:0xb950d4b368e2aa4d!8m2!3d25.5872392!4d85.1573166!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11yggr4s1n?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D", "_blank")}>View more</Button>
        </div>
      </main>
      <AnimatePresence>
        {selectedImage && (
          <Motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/75 z-[100] top-0 left-0 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
          >
            <Motion.div
              className="relative max-w-[90%] md:max-w-[75%] lg:max-w-[60%] max-h-[80%] md:h-[75%] lg:max-h-[60%]"
              initial={{ opacity: 0, y: -100, rotateX: -60 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -100, rotateX: -25 }}
            >
              <button
                className="absolute top-[-50px] right-0 md:right-[-50px] p-2 font-bold text-white text-2xl bg-red-500 rounded-full"
                onClick={() => setSelectedImage(null)}
              >
                <div className="w-6 h-6 flex justify-center items-center">
                  <CloseOutlined />
                </div>
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-full object-cover"
              />
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;
