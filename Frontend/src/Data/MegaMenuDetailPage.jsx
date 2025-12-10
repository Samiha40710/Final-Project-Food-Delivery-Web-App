import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaStar } from "react-icons/fa";
import allMegaItems from "../Data/allMegaItems";

const MegaMenuDetailPage = () => {
  const { name } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [item, setItem] = useState(location.state?.item || null);
  const [loading, setLoading] = useState(!item);
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    const fetchItem = async () => {
      try {
        let foundItem = null;

        const res = await axios.get("http://localhost:3000/api/menu-items");
        const backendItems = res.data || [];

        foundItem = backendItems.find(
          i => i.name.toLowerCase() === decodeURIComponent(name).toLowerCase()
        );

        if (!foundItem) {
          foundItem = allMegaItems.find(
            i => i.name.toLowerCase() === decodeURIComponent(name).toLowerCase()
          );
        }

        if (foundItem) {
          setItem(foundItem);
          const firstImage = (foundItem.images && foundItem.images.length > 0)
            ? foundItem.images[0]
            : foundItem.img || "https://via.placeholder.com/400";
          setMainImage(firstImage);
        }

        setLoading(false);
      } catch (err) {
        console.error(err);
        const foundItem = allMegaItems.find(
          i => i.name.toLowerCase() === decodeURIComponent(name).toLowerCase()
        );

        if (foundItem) {
          setItem(foundItem);
          const firstImage = (foundItem.images && foundItem.images.length > 0)
            ? foundItem.images[0]
            : foundItem.img || "https://via.placeholder.com/400";
          setMainImage(firstImage);
        }

        setLoading(false);
      }
    };

    if (!item) fetchItem();
    else {
      const firstImage = (item.images && item.images.length > 0)
        ? item.images[0]
        : item.img || "https://via.placeholder.com/400";
      setMainImage(firstImage);
    }
  }, [name, item]);

  if (loading) return <h1 className="text-center text-3xl mt-20">Loading...</h1>;
  if (!item) return <h1 className="text-center text-3xl mt-20">Item Not Found</h1>;

  const galleryImages =
    (item.images && item.images.length > 0)
      ? item.images
      : [item.img || "https://via.placeholder.com/400"];

  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row gap-12 px-6 lg:px-16 py-10 bg-white mt-22">
      <div className="w-full lg:w-1/2">
        <img
          src={mainImage}
          alt={item.name}
          className="w-full h-[400px] object-cover rounded-2xl shadow-md transition-transform duration-300 hover:scale-105"
        />
        <div className="flex gap-4 mt-6 flex-wrap">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              onClick={() => setMainImage(img)}
              className={`w-24 h-24 rounded-xl overflow-hidden cursor-pointer border-2 transition-all duration-200 ${
                mainImage === img
                  ? "border-orange-500 shadow-lg"
                  : "border-gray-300 hover:shadow-md"
              }`}
            >
              <img
                src={img}
                alt={`${item.name}-${index}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex flex-col gap-6">
        <div className="flex justify-between items-start">
          <h1 className="text-4xl font-bold text-gray-800">{item.name}</h1>
          <p className="text-3xl font-semibold text-orange-500">Rs {item.price || 0}</p>
        </div>

        <p className="text-gray-500 text-sm">by Healthy Feast Corner</p>

        <div className="flex items-center gap-2 mt-2">
          {Array(5)
            .fill()
            .map((_, i) => (
              <FaStar key={i} className="text-yellow-400" />
            ))}
          <span className="text-gray-500 text-sm ml-2">231 Reviews</span>
        </div>

        <p className="text-gray-700 text-lg mt-4 leading-8">
          Indulge in our freshly prepared <strong className="text-orange-500">{item.name}</strong>, crafted with the finest 
          ingredients to bring out the most delicious flavors. Perfect for lunch, dinner, or a 
          quick snack, this dish promises a satisfying experience with every bite. Served hot 
          and ready to delight your taste buds, it’s a treat that you’ll love again and again.
        </p>

        <button
          onClick={() => navigate("/ordernow", { state: { selectedItem: item } })}
          className="bg-orange-500 hover:bg-orange-600 text-white w-full py-3 rounded-xl mt-4 text-lg font-semibold cursor-pointer transition-colors duration-300"
        >
          Order Now
        </button>
      </div>
    </div>
  );
};

export default MegaMenuDetailPage;
