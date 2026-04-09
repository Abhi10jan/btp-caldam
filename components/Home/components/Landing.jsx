"use client";

import React from "react";
import { BiSolidNavigation } from "react-icons/bi";
import { FaCalendar, FaArrowRight } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";
import BackgroundImage from "@/public/image2.png";
import TextContraction from "./TextContraction";
import Link from "next/link";
import { RiArrowRightUpFill } from "react-icons/ri";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function Landing() {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden bg-cover bg-center"
      
    >
      {/* Overlay - Strong for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/70 backdrop-blur-sm" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/50" />

      <AnimatePresence>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-20 sm:px-10 md:px-12 lg:px-20"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 ring-1 ring-inset ring-blue-200">
              <span className="mr-2 h-2 w-2 rounded-full bg-blue-600"></span>
              Featured Conference 2025
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.div variants={itemVariants} className="mb-8 max-w-4xl text-center">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              11<sup className="text-4xl sm:text-5xl md:text-5xl">th</sup> Annual International Conference on Algorithms and Discrete Applied Mathematics
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.div variants={itemVariants} className="mb-10 max-w-3xl text-center">
            <h2 className="text-lg font-semibold text-gray-700 sm:text-xl md:text-2xl">
              CALDAM 2025
            </h2>
            <p className="mt-2 text-base text-gray-600 md:text-lg">
              Excellence in Algorithms & Discrete Mathematics
            </p>
          </motion.div>

          {/* Metadata - Location & Date */}
          <motion.div
            variants={itemVariants}
            className="mb-12 flex max-w-3xl flex-col gap-6 sm:flex-row sm:gap-8 sm:justify-center text-center"
          >
            {/* Location */}
            <div className="flex flex-col items-center space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                <BiSolidNavigation className="text-lg text-blue-700" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Location
              </p>
              <p className="text-sm font-medium text-gray-900">
                The LNM Institue Of Technology
              </p>
              <p className="text-xs text-gray-600">
                Coimbatore, Tamil Nadu, India
              </p>
            </div>

            {/* Divider */}
            <div className="hidden h-16 w-px bg-gray-300 sm:block"></div>

            {/* Date */}
            <div className="flex flex-col items-center space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100">
                <FaCalendar className="text-base text-orange-600" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Date
              </p>
              <p className="text-sm font-medium text-gray-900">
                13–15 February 2025
              </p>
              <p className="text-xs text-gray-600">
                3 Days of Excellence
              </p>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div
            variants={itemVariants}
            className="mb-12 max-w-3xl text-center"
          >
            <p className="text-base leading-relaxed text-gray-700 md:text-lg">
              The International Conference on Algorithms and Discrete Applied Mathematics (CALDAM), held under the aegis of the{" "}
              <span className="font-semibold text-blue-700">
                Association for Computer Science and Discrete Mathematics (ACSDM)
              </span>
              , is intended to bring together researchers working in the areas of Algorithms and Applied Discrete Mathematics and provide a high-quality forum for the dissemination and discussion of research results.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-3 sm:flex-row sm:gap-4"
          >
            {/* Primary CTA */}
            <Link href={"/call-for-papers"}>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center space-x-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-3 text-base sm:text-lg font-semibold text-white shadow-lg transition-all hover:shadow-xl"
              >
                <span>Call for Papers</span>
                <FaArrowRight className="h-4 w-4" />
              </motion.button>
            </Link>

            {/* Secondary CTA */}
            <Link href={"/conference-schedule"}>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgb(243, 244, 246)" }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center space-x-2 rounded-lg border-2 border-gray-400 px-8 py-3 text-base sm:text-lg font-semibold text-gray-900 transition-all hover:border-gray-500 hover:bg-gray-50"
              >
                <span>View Program</span>
                <FaArrowRight className="h-4 w-4" />
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid grid-cols-3 gap-4 border-t border-gray-300 pt-12 sm:gap-8"
          >
            <div className="space-y-1 text-center">
              <p className="text-2xl font-bold text-blue-700 sm:text-3xl">1000+</p>
              <p className="text-xs text-gray-600 sm:text-sm font-medium">Researchers</p>
            </div>
            <div className="space-y-1 text-center">
              <p className="text-2xl font-bold text-blue-700 sm:text-3xl">11</p>
              <p className="text-xs text-gray-600 sm:text-sm font-medium">Years</p>
            </div>
            <div className="space-y-1 text-center">
              <p className="text-2xl font-bold text-blue-700 sm:text-3xl">50+</p>
              <p className="text-xs text-gray-600 sm:text-sm font-medium">Nations</p>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default Landing;
