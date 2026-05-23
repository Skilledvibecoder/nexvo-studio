import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  collection,
  addDoc,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "../firebase";
import { toast } from "react-toastify";
import ClientNavbar from "../components/ClientNavbar";

import logoImg from "../assets/images/logo.png";
import posterImg from "../assets/images/poster.png";
import uiuxImg from "../assets/images/uiux.png";
import thumbnailImg from "../assets/images/thumbnail.png";
import webdevImg from "../assets/images/webdev.png";
import reelImg from "../assets/images/reel.png";
import videoImg from "../assets/images/video.png";
import photoImg from "../assets/images/photo.png";

const projects = [
  {
    service: "Logo Design",
    title: "Luxury Brand Logo",
    client: "A2Z Creations",
    image: logoImg,
    desc: "Premium black and gold luxury brand logo design.",
    rating: "5.0",
  },
  {
    service: "Poster Design",
    title: "Business Promo Poster",
    client: "Kumar Textiles",
    image: posterImg,
    desc: "Creative promotional poster for textile business.",
    rating: "4.9",
  },
  {
    service: "UI/UX Design",
    title: "Mobile App UI Design",
    client: "Foodie App",
    image: uiuxImg,
    desc: "Modern and clean mobile app interface design.",
    rating: "5.0",
  },
  {
    service: "Thumbnail Design",
    title: "YouTube Thumbnail Pack",
    client: "Tech Tamil",
    image: thumbnailImg,
    desc: "High click-through YouTube thumbnail design pack.",
    rating: "4.8",
  },
  {
    service: "Web Development",
    title: "Business Portfolio Website",
    client: "SR Digital",
    image: webdevImg,
    desc: "Responsive business portfolio website development.",
    rating: "5.0",
  },
  {
    service: "Reel Editing",
    title: "Instagram Reel Edit",
    client: "Creator Zone",
    image: reelImg,
    desc: "Trendy reel edit with captions and smooth transitions.",
    rating: "4.9",
  },
  {
    service: "Video Editing",
    title: "Promo Video Editing",
    client: "Brand Studio",
    image: videoImg,
    desc: "Professional promo video editing for brand marketing.",
    rating: "5.0",
  },
  {
    service: "Photo Editing",
    title: "Product Photo Retouching",
    client: "ShopKart",
    image: photoImg,
    desc: "Clean product retouching and color correction.",
    rating: "4.9",
  },
];

function Portfolio() {
  const { serviceName } = useParams();
  const decodedService = decodeURIComponent(serviceName);

  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({
    clientName: "",
    projectTitle: "",
    feedback: "",
    rating: "5",
    image: "",
  });

  const filteredProjects = projects.filter(
    (project) => project.service === decodedService
  );

  useEffect(() => {
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const reviewList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setReviews(
        reviewList.filter((review) => review.service === decodedService)
      );
    });

    return () => unsubscribe();
  }, [decodedService]);

  const handleChange = (e) => {
    setReviewForm({
      ...reviewForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 700000) {
      toast.error("Image size 700KB kulla irukkanum");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setReviewForm({
        ...reviewForm,
        image: reader.result,
      });
    };

    reader.readAsDataURL(file);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "reviews"), {
        service: decodedService,
        clientName: reviewForm.clientName,
        projectTitle: reviewForm.projectTitle,
        feedback: reviewForm.feedback,
        rating: reviewForm.rating,
        image: reviewForm.image,
        createdAt: new Date(),
      });

      toast.success("Review added successfully ⭐");

      setReviewForm({
        clientName: "",
        projectTitle: "",
        feedback: "",
        rating: "5",
        image: "",
      });
    } catch (error) {
      console.log(error);
      toast.error("Failed to add review");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <ClientNavbar />

      <section className="px-5 md:px-8 py-10 md:py-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold">
            {decodedService} Projects
          </h1>

          <p className="text-slate-400 mt-4 text-sm md:text-base">
            Project images, client details, descriptions and ratings.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover rounded-xl mb-5"
              />

              <h2 className="text-xl md:text-2xl font-bold">
                {project.title}
              </h2>

              <p className="text-slate-400 mt-2">
                Client: {project.client}
              </p>

              <p className="text-slate-300 mt-3">
                {project.desc}
              </p>

              <p className="text-yellow-400 mt-3">
                {"⭐".repeat(Math.round(Number(project.rating)))}{" "}
                {project.rating}/5
              </p>

              <Link
                to={`/order?service=${encodeURIComponent(project.service)}`}
                className="block mt-5 text-center bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
              >
                Order Similar Project
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6">
            <h2 className="text-2xl md:text-3xl font-bold mb-5">
              Client Project Reviews
            </h2>

            {reviews.length === 0 ? (
              <p className="text-slate-400">No client reviews yet.</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-slate-800 rounded-xl p-4 border border-slate-700"
                  >
                    {review.image && (
                      <img
                        src={review.image}
                        alt={review.projectTitle}
                        className="w-full h-48 object-cover rounded-xl mb-4"
                      />
                    )}

                    <h3 className="text-lg md:text-xl font-bold">
                      {review.projectTitle}
                    </h3>

                    <p className="text-slate-400 mt-1">
                      Client: {review.clientName}
                    </p>

                    <p className="text-yellow-400 mt-2">
                      {"⭐".repeat(Number(review.rating))} {review.rating}/5
                    </p>

                    <p className="text-slate-300 mt-3">
                      “{review.feedback}”
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6">
            <h2 className="text-2xl md:text-3xl font-bold mb-5">
              Add Project Review
            </h2>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <input
                type="text"
                name="clientName"
                placeholder="Client Name"
                value={reviewForm.clientName}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-slate-800 outline-none"
                required
              />

              <input
                type="text"
                name="projectTitle"
                placeholder="Project Title"
                value={reviewForm.projectTitle}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-slate-800 outline-none"
                required
              />

              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full p-3 rounded-lg bg-slate-800 outline-none"
              />

              {reviewForm.image && (
                <img
                  src={reviewForm.image}
                  alt="Preview"
                  className="w-full h-40 object-cover rounded-xl"
                />
              )}

              <select
                name="rating"
                value={reviewForm.rating}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-slate-800 outline-none"
              >
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>

              <textarea
                name="feedback"
                rows="5"
                placeholder="Write client feedback..."
                value={reviewForm.feedback}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-slate-800 outline-none"
                required
              ></textarea>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Portfolio;