import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase";
import ClientNavbar from "../components/ClientNavbar";

import logoImg from "../assets/images/logo.png";
import posterImg from "../assets/images/poster.png";
import uiuxImg from "../assets/images/uiux.png";
import thumbnailImg from "../assets/images/thumbnail.png";
import webdevImg from "../assets/images/webdev.png";
import reelImg from "../assets/images/reel.png";
import videoImg from "../assets/images/video.png";
import photoImg from "../assets/images/photo.png";

const defaultServices = [
  {
    title: "Logo Design",
    desc: "Unique and premium logos for brands and businesses.",
    price: "₹499",
    image: logoImg,
  },
  {
    title: "Poster Design",
    desc: "Creative posters for events, ads and social media.",
    price: "₹399",
    image: posterImg,
  },
  {
    title: "UI/UX Design",
    desc: "Modern app and website UI designs.",
    price: "₹999",
    image: uiuxImg,
  },
  {
    title: "Thumbnail Design",
    desc: "Eye-catching YouTube and social media thumbnails.",
    price: "₹299",
    image: thumbnailImg,
  },
  {
    title: "Web Development",
    desc: "Responsive websites for businesses and portfolios.",
    price: "₹2999",
    image: webdevImg,
  },
  {
    title: "Reel Editing",
    desc: "Trendy Instagram reel edits with captions and effects.",
    price: "₹499",
    image: reelImg,
  },
  {
    title: "Video Editing",
    desc: "Professional video editing for creators and businesses.",
    price: "₹999",
    image: videoImg,
  },
  {
    title: "Photo Editing",
    desc: "High-quality photo retouching and editing.",
    price: "₹299",
    image: photoImg,
  },
];

function Services() {
  const [customServices, setCustomServices] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "services"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        image: doc.data().imageUrl || "",
      }));

      setCustomServices(list);
    });

    return () => unsubscribe();
  }, []);

  const allServices = [...customServices, ...defaultServices];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <ClientNavbar />

      <section className="px-5 md:px-8 py-12 md:py-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold">My Services</h1>

          <p className="text-slate-400 mt-4 text-sm md:text-base">
            Choose a service and submit your project requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {allServices.map((service, index) => (
            <div
              key={service.id || `${service.title}-${index}`}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-4 hover:-translate-y-2 transition-all overflow-hidden"
            >
              {service.image ? (
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-44 object-cover rounded-xl mb-5"
                />
              ) : (
                <div className="w-full h-44 bg-slate-800 rounded-xl mb-5 flex items-center justify-center text-slate-400">
                  No Image
                </div>
              )}

              <div className="p-2">
                <h2 className="text-xl md:text-2xl font-bold">
                  {service.title}
                </h2>

                <p className="text-slate-400 mt-3 min-h-[70px] text-sm md:text-base">
                  {service.desc}
                </p>

                <p className="text-blue-400 font-bold text-lg md:text-xl mt-4">
                  Starting {service.price}
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    to={`/portfolio/${encodeURIComponent(service.title)}`}
                    className="text-center bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg"
                  >
                    View Projects
                  </Link>

                  <Link
                    to={`/order?service=${encodeURIComponent(service.title)}`}
                    className="text-center bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
                  >
                    Order Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Services;