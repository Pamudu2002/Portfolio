import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { fadeIn } from "../../variants";
import Circles from "../../components/Circles";
import Head from "next/head";

// Modal Component
const ArticleModal = ({ article, isOpen, onClose }) => {
  // Trap focus inside modal when open for accessibility
  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      modalRef.current?.focus();

      // Close on escape key
      const handleEscape = (e) => {
        if (e.key === "Escape") onClose();
      };

      window.addEventListener("keydown", handleEscape);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleEscape);
      };
    }
  }, [isOpen, onClose]);

  // Click outside to close
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm "
          onClick={handleBackdropClick}
        >
          <motion.div
            ref={modalRef}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-auto bg-gradient-to-b from-[#1e2024] to-[#111214] rounded-2xl shadow-2xl border border-white/10 scrollbar-thin scrollbar-thumb-yellow-400 scrollbar-track-transparent scrollbar-thumb-rounded-full scrollbar-track-rounded-full scrollbar-corner-rounded-full"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image header */}
            <div className="relative h-[200px] w-full">
              <Image
                src={article.image}
                alt={article.title}
                layout="fill"
                objectFit="cover"
                className="rounded-t-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e2024] via-black/50 to-transparent"></div>

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 bg-black/40 hover:bg-yellow-400 text-white hover:text-black w-8 h-8 rounded-full flex items-center justify-center transition-all"
                aria-label="Close modal"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center mb-4">
                <span className="bg-yellow-400 text-black text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {article.category}
                </span>
                <span className="text-white/50 text-xs ml-3">
                  {article.date}
                </span>
              </div>

              <h3 className="text-2xl font-bold mb-4 text-white">
                {article.title}
              </h3>

              <div className="prose prose-sm prose-invert max-w-none">
                <p className="text-white/70 leading-relaxed mb-6 text-start md:text-justify">
                  {article.description.map((para, index) => (
                    <p key={index} className="mb-2">
                      {para}
                    </p>
                  ))}
                </p>

                {/* Additional content */}
                <div className="bg-white/5 rounded-lg p-4 mb-6 border-l-4 border-yellow-400">
                  <h4 className="text-sm font-medium text-yellow-400 mb-2">
                    Skills
                  </h4>
                  <ul className="list-disc list-inside text-sm space-y-1 text-white/70">
                    {article.skills.map((skill, index) => (
                      <li key={index} className="flex items-center">
                        <svg
                          className="w-3 h-3 text-yellow-400 mr-2"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                        </svg>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Visit link button */}
              {article.category === "Development & Engineering" && (
                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-3 px-6 rounded-lg transition-all mt-4"
                >
                  View Resources
                  <svg
                    className="ml-2 w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Article card component
const ArticleCard = ({ article, index, onViewMore }) => {
  return (
    <motion.div
      variants={fadeIn("up", 0.2 + index * 0.1)}
      initial="hidden"
      animate="show"
      exit="hidden"
      className="bg-black/20 rounded-xl overflow-hidden group h-full flex flex-col"
    >
      {/* Image container with overlay */}
      <div className="relative h-[200px] overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          layout="fill"
          objectFit="cover"
          className="group-hover:scale-110 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <span className="text-yellow-400 text-sm font-medium uppercase tracking-wider mb-2">
          {article.category}
        </span>
        <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-400 transition-colors">
          {article.title}
        </h3>
        <div className="flex justify-between items-center">
          <span className="text-xs text-white/50">{article.date}</span>
          <button
            onClick={() => onViewMore(article)}
            className="text-yellow-400 text-sm font-medium group-hover:underline inline-flex items-center"
          >
            View More
            <svg
              className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Articles component
const Projects = () => {
  // Reference for carousel
  const mobileCarouselRef = useRef(null);
  const desktopCarouselRef = useRef(null);

  // State variables
  const [activeCategory, setActiveCategory] = useState("All");
  const [mobileCurrentIndex, setMobileCurrentIndex] = useState(0);
  const [desktopCurrentIndex, setDesktopCurrentIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Check if we're on desktop (large screens)
  useEffect(() => {
    function checkIfDesktop() {
      setIsDesktop(window.innerWidth >= 1024);
    }

    // Initial check
    checkIfDesktop();

    // Add event listener for window resize
    window.addEventListener("resize", checkIfDesktop);

    // Cleanup
    return () => window.removeEventListener("resize", checkIfDesktop);
  }, []);

  // Categories for filtering
  const categories = ["All", "Development & Engineering", "Creative & Media"];

  // Dummy article data
  const articlesData = [
    {
      id: 1,
      title: "HireLanka - Vehicle Booking System",
      description: [
        "HireLanka is a modern vehicle booking platform built to simplify and enhance the way people rent and reserve vehicles across Sri Lanka 🇱🇰. A clean and responsive user interface allows travelers to easily browse vehicles, compare rates, and make bookings in just a few clicks.",
        "From everyday rides 🚙 to luxury travel 🚐, HireLanka ensures smooth and secure transportation solutions. The system also includes real-time availability updates, secure payment integration 💳, and a powerful admin dashboard for effective fleet and booking management.",
        "✨ Key Features:",
        "🔍 Easy vehicle search & booking",
        "⏱️ Real-time availability tracking",
        "🔐 Secure payment integration",
        "🛠️ Admin panel for fleet & booking management",
        "📱 Fully responsive for mobile & desktop",
      ],
      category: "Development & Engineering",
      image: "/Projects/hirelanka.png",
      date: "Feb 2025 - Apr 2025",
      link: "https://hirelanka.com/",
      skills: ["React.js", "Node.js", "Tailwind CSS", "Express.js", "MongoDB"],
    },
    {
      id: 2,
      title: "Spirit11 - Fantasy Cricket League",
      description: [
        "Spirit11 is an interactive fantasy cricket web application designed to elevate the thrill of cricket tournaments by allowing users to build their dream teams and compete with others based on real match performances. Built with sports enthusiasts in mind, Spirit11 brings the excitement of strategic team building and live competition right to your screen! 🖥️📱",
        "The platform allows users to register, create fantasy teams from real university players 🧢, earn points based on actual match stats 📊, and climb up the leaderboard to win exciting rewards 🏆.",
        "🚀 This project was developed within 36 hours during the MoraSpirit Hackathon 2024 and was selected as one of the Top 10 finalists from dozens of submissions! 💡🔥",
        "✨ Key Features:",
        "🧑‍💻 User registration & login",
        "🧢 Create and manage fantasy cricket teams",
        "📈 Real-time points calculation based on live match data",
        "🏅 Dynamic leaderboard & reward system",
        "🎮 Smooth, responsive, and engaging UI",
      ],
      category: "Development & Engineering",
      image: "/Projects/spiritx.png",
      date: "Mar 2025 - Mar 2025",
      link: "https://github.com/SGeesan/SpiritX_Codemasters_2",
      skills: ["React.js", "Node.js", "Tailwind CSS", "Express.js", "MongoDB"],
    },
    {
      id: 3,
      title: "Single Vendor E commerce Platform",
      description: [
        "Our Semester 3 project was a Single Vendor E-Commerce Platform designed and developed using MySQL and SQL, focusing on practical application of advanced database concepts. This project replicates the core functionalities of a real-world online store 🛍️, including product listings, user management, order processing, and transaction handling.",
        "We designed a robust relational database architecture to ensure efficient data handling, integrity, and scalability. Through well-structured SQL queries, procedures, and triggers, the system supported seamless customer interactions and back-end operations.",
        "💡 This project helped us gain hands-on experience in ER modeling, SQL optimization, and database-driven application development — essential skills for real-world software engineering.",
        "✨ Key Features:",
        "📦 Product & inventory management",
        "🧑‍💻 User account registration and login",
        "🛒 Cart and order management",
        "💳 Transaction handling",
        "📊 Admin functionalities for inventory and orders",
      ],
      category: "Development & Engineering",
      image: "/Projects/ecommerce.jpeg",
      date: "Jul 2024 - Oct 2024",
      link: "https://github.com/kavienanj/single_vendor_ecommerce",
      skills: ["Next.js", "Node.js", "XAMPP", "SQL", "MySQL"],
    },
    {
      id: 4,
      title: "MoraSpirit Cricket Fiesta' 24",
      description: [
        "As Co-Chairperson of the Moraspirit Cricket Fiesta 2024, held on September 14th and 15th, I had the privilege of co-leading an exhilarating cricket tournament that featured 36 teams—20 from the university category and 16 from the open category. Powered by Cool Planet, this event was the largest softball cricketing competition at the University of Moratuwa.",
        "A brilliant marketing plan was instrumental in attracting these teams, effectively promoting the event through various channels to ensure a diverse and competitive lineup. With seamless coordination and teamwork, the event showcased two days of thrilling matches, bringing together players from diverse backgrounds. Our focus on detailed planning and efficient logistics ensured a smooth experience for all participants and attendees, creating an exciting atmosphere that promoted sportsmanship and competition. The entire Moraspirit team played a vital role in making this event a reality, showcasing exceptional teamwork and dedication. This event was a remarkable achievement in my leadership journey, and I am proud to have been part of such an impactful tournament.",
      ],
      category: "Creative & Media",
      image: "/Projects/mspcr.jpeg",
      date: "Jul 2024 - Sep 2024",
      link: "/",
      skills: [
        "Cricket",
        "Event Management",
        "Marketing Strategy ",
        "Strategic Planning",
      ],
    },
    {
      id: 5,
      title: "MoraSpirit Food Carnival",
      description: [
        "As Co-Chairperson of the MoraSpirit Food Festival on August 21st, 2024, I had the incredible opportunity to co-lead a large-scale event that attracted over 4000 university students. The festival was a vibrant celebration of food, culture, and community, featuring a variety of food stalls, live performances, and interactive activities. With over 20 vendors and an amazing turnout, the event exceeded expectations and became a standout moment on the university calendar.",
        "In my role, I collaborated closely with the Pillar Head, Assistant Pillar Head, and Chief Strategic Officer, ensuring smooth communication and coordination across all aspects of the event. From vendor management to logistical arrangements, every detail was meticulously planned, allowing us to deliver a well-organized and enjoyable experience. The energy and excitement on the day of the festival were a testament to our team’s dedication, and I’m incredibly proud of the positive feedback we received from both attendees and participants.",
        "This experience was not just a highlight in my leadership journey but also a perfect example of what can be achieved through teamwork and careful execution.",
      ],
      category: "Creative & Media",
      image: "/Projects/foodcarnival.jpeg",
      date: "Apr 2024 - Aug 2024",
      link: "/",
      skills: [
        "Project Management",
        "Marketing Strategy",
        "Strategic Planning",
      ],
    },
    {
      id: 6,
      title: "Team Divinus - SLIOT Challenge 2024",
      description: [
        "Our project is a smart street lighting solution designed to reduce energy consumption by automatically turning on street lights only when a vehicle is approaching. 🌃🚗",
        "Built using IoT-based sensing and automation techniques, the system detects the presence of vehicles using sensors and instantly triggers the corresponding street lights ahead of the vehicle's path. This intelligent lighting method not only saves power 🔋 but also ensures road safety by providing timely illumination. 🌟",
        "🚀 This project was developed as part of the SLIoT Challenge 2024 and was proudly selected as a Semi-Finalist 🏅, recognized for its innovation and impact in promoting sustainable smart city solutions. 🌱🏙️",
        "✨ Key Features:",
        "🚗 Vehicle detection using IR/ultrasonic sensors",
        "💡 Automatic light control based on motion",
        "⚡ Energy-efficient and cost-effective",
        "🌍 Promotes sustainable smart city practices",
        "📟 Microcontroller-based implementation",
      ],
      category: "Development & Engineering",
      image: "/Projects/sliot.png",
      date: "Dec 2023 - Feb 2024",
      link: "/",
      skills: ["C/C++ (Arduino IDE)", "Python", "ESP32 Cam"],
    },
    {
      id: 7,
      title: "Epilogue' 23",
      description: [
        "I had the privilege of serving as the Logistics Leader for Epilogue'23, a groundbreaking musical event that took place on July 29th, 2023, at the University of Moratuwa. This event attracted an audience of over 3500 people and redefined the scale of musical extravaganzas in our university’s history. I was responsible for overseeing the entire logistics operation, ensuring seamless coordination between teams and managing the event's intricate details. Epilogue'23 stands as one of the most memorable musical nights, and I’m proud to have played a key role in making it a huge success.",
      ],
      category: "Creative & Media",
      image: "/Projects/epilogue.jpeg",
      date: "May 2023 - Jul 2023",
      link: "/",
      skills: [
        "Project Management",
        "Crowd Control",
        "Logistics Management",
        "Budget Management",
        "Negotiation",
      ],
    },
  ];

  // Handle view more click
  const handleViewMore = (article) => {
    setSelectedArticle(article);
    setIsModalOpen(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedArticle(null), 300); // Clear after animation
  };

  // Filter articles based on active category
  const filteredArticles =
    activeCategory === "All"
      ? articlesData
      : articlesData.filter((article) => article.category === activeCategory);

  // Items to show per slide
  const itemsPerSlide = {
    md: 2, // For tablet
    lg: 3, // For desktop
  };

  // Calculate total slides based on screen size
  const totalDesktopSlides = Math.ceil(
    filteredArticles.length / (isDesktop ? itemsPerSlide.lg : itemsPerSlide.md)
  );

  // Mobile carousel navigation
  const scrollMobileLeft = () => {
    if (mobileCarouselRef.current) {
      const itemWidth = mobileCarouselRef.current.offsetWidth;
      mobileCarouselRef.current.scrollBy({
        left: -itemWidth,
        behavior: "smooth",
      });
      setMobileCurrentIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const scrollMobileRight = () => {
    if (mobileCarouselRef.current && filteredArticles.length > 0) {
      const itemWidth = mobileCarouselRef.current.offsetWidth;
      mobileCarouselRef.current.scrollBy({
        left: itemWidth,
        behavior: "smooth",
      });
      setMobileCurrentIndex((prev) =>
        Math.min(filteredArticles.length - 1, prev + 1)
      );
    }
  };

  // Desktop carousel navigation
  const scrollDesktopLeft = () => {
    if (desktopCarouselRef.current) {
      const itemWidth = desktopCarouselRef.current.offsetWidth;
      desktopCarouselRef.current.scrollBy({
        left: -itemWidth,
        behavior: "smooth",
      });
      setDesktopCurrentIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const scrollDesktopRight = () => {
    if (desktopCarouselRef.current && totalDesktopSlides > 0) {
      const itemWidth = desktopCarouselRef.current.offsetWidth;
      desktopCarouselRef.current.scrollBy({
        left: itemWidth,
        behavior: "smooth",
      });
      setDesktopCurrentIndex((prev) =>
        Math.min(totalDesktopSlides - 1, prev + 1)
      );
    }
  };

  // Chunk articles for slides based on screen size
  const getSlides = () => {
    const result = [];
    const itemsPerChunk = isDesktop ? itemsPerSlide.lg : itemsPerSlide.md;

    for (let i = 0; i < filteredArticles.length; i += itemsPerChunk) {
      result.push(filteredArticles.slice(i, i + itemsPerChunk));
    }
    return result;
  };

  const slides = getSlides();

  return (
    <>
      <Head>
        <title>Project Gallery</title>
        <meta
          name="description"
          content="Welcome to my portfolio website, where creativity meets technology. Explore my projects and discover how I can help you bring your ideas to life."
        />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </Head>
      <div className="bg-primary/30 min-h-screen py-32 lg:py-10">
        <Circles />

        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            variants={fadeIn("down", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="text-center mb-12"
          >
            <h1 className="h2 mb-4">
              Project <span className="text-yellow-400">Gallery</span>
            </h1>
            <p className="max-w-xl mx-auto text-white/70">
              A showcase of what I build—where ideas turn into real-world
              solutions and creativity meets code.
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            variants={fadeIn("up", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveCategory(category);
                  setMobileCurrentIndex(0);
                  setDesktopCurrentIndex(0);
                }}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  activeCategory === category
                    ? "bg-yellow-400 text-black font-medium"
                    : "bg-white/10 text-white/70 hover:bg-white/20"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Mobile View (show individual articles) */}
          <div className="md:hidden relative">
            {filteredArticles.length > 0 && (
              <>
                <div
                  className="overflow-x-scroll no-scrollbar snap-x snap-mandatory"
                  ref={mobileCarouselRef}
                >
                  <div className="flex">
                    {filteredArticles.map((article, index) => (
                      <div
                        key={article.id}
                        className="w-full flex-shrink-0 snap-center px-2"
                      >
                        <ArticleCard
                          article={article}
                          index={index}
                          onViewMore={handleViewMore}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Navigation buttons */}
                <div className="flex justify-between mt-6 mb-10">
                  <button
                    onClick={scrollMobileLeft}
                    disabled={mobileCurrentIndex === 0}
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      mobileCurrentIndex === 0
                        ? "bg-white/10 text-white/30"
                        : "bg-white/20 text-white hover:bg-yellow-400 hover:text-black"
                    } transition-all`}
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>

                  {/* Pagination dots */}
                  <div className="flex items-center space-x-2">
                    {filteredArticles.map((_, index) => (
                      <span
                        key={index}
                        className={`w-2 h-2 rounded-full ${
                          mobileCurrentIndex === index
                            ? "bg-yellow-400"
                            : "bg-white/30"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={scrollMobileRight}
                    disabled={
                      mobileCurrentIndex === filteredArticles.length - 1
                    }
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      mobileCurrentIndex === filteredArticles.length - 1
                        ? "bg-white/10 text-white/30"
                        : "bg-white/20 text-white hover:bg-yellow-400 hover:text-black"
                    } transition-all`}
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Desktop & Tablet Carousel View (md+ screens) */}
          <div className="hidden md:block relative lg:px-10 xl:px-20">
            {filteredArticles.length > 0 && (
              <>
                <div
                  className="overflow-x-scroll snap-x snap-mandatory scrollbar-none hover:scrollbar-thin scrollbar-thumb-yellow-400 scrollbar-track-transparent scrollbar-thumb-rounded-full scrollbar-track-rounded-full scrollbar-corner-rounded-full"
                  ref={desktopCarouselRef}
                >
                  <div className="flex">
                    {slides.map((slide, slideIndex) => (
                      <div
                        key={slideIndex}
                        className="w-full flex-shrink-0 snap-center px-2"
                      >
                        <div
                          className={`grid ${
                            isDesktop ? "lg:grid-cols-3" : "md:grid-cols-2"
                          } gap-6`}
                        >
                          {slide.map((article, articleIndex) => (
                            <ArticleCard
                              key={article.id}
                              article={article}
                              index={
                                slideIndex *
                                  (isDesktop
                                    ? itemsPerSlide.lg
                                    : itemsPerSlide.md) +
                                articleIndex
                              }
                              onViewMore={handleViewMore}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Navigation buttons */}
                <div className="flex justify-between mt-8">
                  <button
                    onClick={scrollDesktopLeft}
                    disabled={desktopCurrentIndex === 0}
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      desktopCurrentIndex === 0
                        ? "bg-white/10 text-white/30"
                        : "bg-white/20 text-white hover:bg-yellow-400 hover:text-black"
                    } transition-all`}
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>

                  {/* Pagination dots */}
                  <div className="flex items-center space-x-2">
                    {slides.map((_, index) => (
                      <span
                        key={index}
                        className={`w-2 h-2 rounded-full ${
                          desktopCurrentIndex === index
                            ? "bg-yellow-400"
                            : "bg-white/30"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={scrollDesktopRight}
                    disabled={desktopCurrentIndex === totalDesktopSlides - 1}
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      desktopCurrentIndex === totalDesktopSlides - 1
                        ? "bg-white/10 text-white/30"
                        : "bg-white/20 text-white hover:bg-yellow-400 hover:text-black"
                    } transition-all`}
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Empty State */}
          {filteredArticles.length === 0 && (
            <motion.div
              variants={fadeIn("up", 0.3)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="text-center py-12"
            >
              <p className="text-white/70">
                No articles found in this category.
              </p>
            </motion.div>
          )}

          {/* Modal Component */}
          {selectedArticle && (
            <ArticleModal
              article={selectedArticle}
              isOpen={isModalOpen}
              onClose={handleCloseModal}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default Projects;
