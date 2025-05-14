import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";
import Circles from "../../components/Circles";
import Bulb from "../../components/Bulb";
import Head from "next/head";

// Article card component
const ArticleCard = ({ article, index }) => {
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
        {/* <p className="text-white/70 mb-4 text-sm flex-1">
          {article.description}
        </p> */}
        <div className="flex justify-between items-center">
          <span className="text-xs text-white/50">{article.date}</span>
          <Link href={article.link} legacyBehavior>
            <a className="text-yellow-400 text-sm font-medium group-hover:underline inline-flex items-center">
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
            </a>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

// Articles component
const Articles = () => {
  // Reference for carousel
  const mobileCarouselRef = useRef(null);
  const desktopCarouselRef = useRef(null);

  // State variables
  const [activeCategory, setActiveCategory] = useState("All");
  const [mobileCurrentIndex, setMobileCurrentIndex] = useState(0);
  const [desktopCurrentIndex, setDesktopCurrentIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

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
  const categories = ["All", "C++", "Data Structures"];

  // Dummy article data
  const articlesData = [
    {
      id: 1,
      title: "Introduction to C++ (Part I)",
      description:
        "Learn the fundamentals of C++ programming language including syntax, variables, and basic control structures.",
      category: "C++",
      image: "/Articles/article1.png",
      date: "May 18, 2024",
      link: "https://edpsychohub.blogspot.com/2024/05/introduction-to-c-part-i.html",
    },
    {
      id: 2,
      title: "Introduction to C++ (Part II)",
      description:
        "Understand how to implement classes, inheritance, polymorphism, and encapsulation in C++ applications.",
      category: "C++",
      image: "/Articles/article2.png",
      date: "May 18, 2024",
      link: "https://edpsychohub.blogspot.com/2024/05/introduction-to-c-part-ii.html",
    },
    {
      id: 3,
      title: "Introduction to C++ (Part III)",
      description:
        "Explore the Standard Template Library (STL) and its powerful collection of containers and algorithms.",
      category: "C++",
      image: "/Articles/article3.png",
      date: "May 19, 2024",
      link: "https://edpsychohub.blogspot.com/2024/05/introduction-to-c-part-iii.html",
    },
    {
      id: 4,
      title: "Arrays",
      description:
        "A deep dive into array and linked list implementations, with performance comparisons and use cases.",
      category: "Data Structures",
      image: "/Articles/article4.png",
      date: "May 20, 2024",
      link: "https://edpsychohub.blogspot.com/2024/05/arrays.html",
    },
    {
      id: 5,
      title: "Linked Lists",
      description:
        "Learn how to implement and traverse tree and graph data structures efficiently in your applications.",
      category: "Data Structures",
      image: "/Articles/article5.png",
      date: "May 20, 2024",
      link: "https://edpsychohub.blogspot.com/2024/05/linked-list.html",
    },
    {
      id: 6,
      title: "Stack and Queue",
      description:
        "Master various sorting and searching algorithms and understand their time and space complexity.",
      category: "Data Structures",
      image: "/Articles/article6.png",
      date: "May 20, 2024",
      link: "https://edpsychohub.blogspot.com/2024/05/stack-and-queue.html",
    },
    {
      id: 7,
      title: "Tree Data Structure",
      description:
        "Master various sorting and searching algorithms and understand their time and space complexity.",
      category: "Data Structures",
      image: "/Articles/article7.png",
      date: "May 21, 2024",
      link: "https://edpsychohub.blogspot.com/2024/05/tree-data-structure.html",
    },
    {
      id: 8,
      title: "Binary Tree",
      description:
        "Master various sorting and searching algorithms and understand their time and space complexity.",
      category: "Data Structures",
      image: "/Articles/article8.png",
      date: "May 24, 2024",
      link: "https://edpsychohub.blogspot.com/2024/05/binary-tree.html",
    },
    {
      id: 9,
      title: "Binary Search Tree (BST)",
      description:
        "Master various sorting and searching algorithms and understand their time and space complexity.",
      category: "Data Structures",
      image: "/Articles/article9.png",
      date: "May 26, 2024",
      link: "https://edpsychohub.blogspot.com/2024/05/binary-search-tree-bst.html",
    },
  ];

  // Filter articles based on active category
  const filteredArticles =
    activeCategory === "All"
      ? articlesData
      : articlesData.filter((article) => article.category === activeCategory);

  // Items to show per slide
  const itemsPerSlide = {
    md: 2, // For tablet
    lg: 3, // For desktop (changed from 2 to 3)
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
        <title>Beyond the Brackets</title>
        <meta
          name="description"
          content="Welcome to my portfolio website, where creativity meets technology. Explore my projects and discover how I can help you bring your ideas to life."
        />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </Head>
      <div className="bg-primary/30 min-h-screen py-32 lg:py-10">
        <Bulb />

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
              Beyond the <span className="text-yellow-400">Brackets</span>
            </h1>
            <p className="max-w-xl mx-auto text-white/70">
              More than just lines of code—this is where ideas, stories, and
              perspectives come to life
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
                        <ArticleCard article={article} index={index} />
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
                  className="overflow-x-scroll snap-x snap-mandatory scrollbar-none hover:scrollbar-thin scrollbar-thumb-yellow-400 scrollbar-track-transparent scrollbar-thumb-rounded-full scrollbar-track-rounded-full scrollbar-corner-rounded-full "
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
        </div>
      </div>
    </>
  );
};

export default Articles;
