import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useNavigate } from "react-router-dom";

// Swiper Styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const blogs = [
  {
    id: 1,
    title: "Jamdani: Weaving Threads of Heritage",
    excerpt:
      "The magic of Jamdani lies in its intricate hand-loomed patterns, a UNESCO heritage...",
    image: "/jamdaniblog.jpg", // Use the Jamdani image here
    slug: "jamdani-tradition",
    category: "Textile",
  },
  {
    id: 2,
    title: "The Art of Nakshi Kantha",
    excerpt:
      "Every stitch tells a story of rural Bengal's soul and artistic expression...",
    image: "/nakhshikhata.jpg", // Use the colorful needlework image here
    slug: "nakshi-kantha",
    category: "Handicraft",
  },
  {
    id: 3,
    title: "Clay Pottery: Soul of the Soil",
    excerpt:
      "Exploring the ancient craft of Bangladeshi potters and their earthy creations...",
    image: "/clayblog.jpg", // Use the clay pottery image here
    slug: "clay-pottery",
    category: "Craft",
  },
  {
    id: 4,
    title: "Traditional Wellness Secrets",
    excerpt:
      "Natural remedies and wellness practices passed down through generations...",
    image: "/wellnessblog.jpg", // Use the herbal/wellness image here
    slug: "wellness-secrets",
    category: "Wellness",
  },
];

const BlogItem = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full max-w-[1200px] mx-auto px-4 py-16">
      {/* Header Section */}
      <h2 className="text-[25px]"> From Blog </h2>
      <div className="flex flex-col items-center mb-12">
        <h2 className="text-4xl font-serif text-[#006a4e] mb-3">
          Our Tradition
        </h2>
        <div className="flex items-center gap-2">
          <div className="w-12 h-[2px] bg-red-600"></div>
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-gray-500">
            ShilpoKotha Blog
          </span>
          <div className="w-12 h-[2px] bg-red-600"></div>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={25}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="blog-swiper pb-14"
      >
        {blogs.map((blog) => (
          <SwiperSlide key={blog.id}>
            <div
              className="bg-white group cursor-pointer border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 rounded-lg overflow-hidden flex flex-col h-full"
              onClick={() => navigate(`/blog/${blog.slug}`)}
            >
              {/* Image with Category Badge */}
              <div className="relative h-[240px] w-full overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  /* 'object-cover' ensures the image fills the 240px area without stretching */
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              {/* Text Area */}
              <div className="p-6 flex flex-col h-[200px]">
                {" "}
                {/* Fixed height for the text area */}
                <h3 className="text-xl font-serif text-gray-900 mb-2 leading-tight h-[56px] line-clamp-2">
                  {blog.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-auto line-clamp-3">
                  {blog.excerpt}
                </p>
                <div className="mt-4 flex items-center text-[#006a4e] font-bold text-xs uppercase tracking-widest">
                  <span>Read Article</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 ml-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Global CSS for Swiper Arrows (Add to your index.css or style tag) */}
      <style jsx>{`
        .blog-swiper .swiper-button-next,
        .blog-swiper .swiper-button-prev {
          color: #006a4e;
          transform: scale(0.7);
        }
        .blog-swiper .swiper-pagination-bullet-active {
          background: #006a4e;
        }
      `}</style>
    </section>
  );
};

export default BlogItem;
