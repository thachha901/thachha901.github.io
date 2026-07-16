import { markdownify } from "@lib/utils/textConverter";
import React, { useState } from "react";
import { FaFilePdf, FaAward, FaGraduationCap, FaCheckCircle, FaCalendarAlt, FaCertificate, FaImage, FaChevronLeft, FaChevronRight, FaExternalLinkAlt } from "react-icons/fa";
import ImageFallback from "./components/ImageFallback";

const Preview = ({ data }) => {
  const { frontmatter } = data;
  const { title, publications, achievements } = frontmatter;
  const [activeTab, setActiveTab] = useState("publications");
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  // Helper to highlight author name
  const renderAuthors = (authors) => {
    const targets = ["Pham Ngoc Thach Ha", "Thach-Ha Ngoc Pham"];
    let html = authors;
    targets.forEach((target) => {
      if (html.includes(target)) {
        html = html.replace(target, `<strong>${target}</strong>`);
      }
    });
    return <p className="text-sm text-text dark:text-darkmode-light" dangerouslySetInnerHTML={{ __html: html }} />;
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % publications.length);
  };

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + publications.length) % publications.length);
  };

  return (
    <section className="section lg:mt-16">
      <div className="container">
        {/* Page Title */}
        <div className="text-center mb-12">
          {markdownify(title, "h1", "h1 text-center lg:text-[50px] mb-4")}
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center space-x-8 border-b border-border dark:border-darkmode-border mb-16">
          <button
            onClick={() => setActiveTab("publications")}
            className={`pb-4 text-lg font-bold transition-all duration-300 ${
              activeTab === "publications"
                ? "text-primary border-b-2 border-primary"
                : "text-text dark:text-darkmode-light hover:text-primary opacity-70"
            }`}
          >
            Publications
          </button>
          <button
            onClick={() => setActiveTab("achievements")}
            className={`pb-4 text-lg font-bold transition-all duration-300 ${
              activeTab === "achievements"
                ? "text-primary border-b-2 border-primary"
                : "text-text dark:text-darkmode-light hover:text-primary opacity-70"
            }`}
          >
            Achievements & Education
          </button>
        </div>

        {/* Tab Content */}
        <div>
          {/* PUBLICATIONS TAB (Sliding Carousel) */}
          {activeTab === "publications" && (
            <div className="relative max-w-5xl mx-auto px-4 sm:px-12">
              {/* Carousel Outer Container */}
              <div className="relative overflow-hidden rounded-xl border border-border p-6 sm:p-10 bg-body shadow-md dark:border-darkmode-border dark:bg-darkmode-body hover:shadow-lg transition-shadow duration-300 min-h-[500px]">
                {publications.map((pub, index) => (
                  <div
                    key={"pub-" + index}
                    className={`transition-all duration-500 ease-in-out ${
                      index === activeSlide
                        ? "opacity-100 translate-x-0 relative block"
                        : "opacity-0 absolute pointer-events-none translate-x-10 hidden"
                    }`}
                  >
                    <div className="row items-center">
                      {/* Details Column */}
                      <div className="lg:col-7 mb-8 lg:mb-0">
                        <span className="bg-primary/10 text-primary font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                          Publication #{index + 1}
                        </span>
                        <h3 className="h3 text-dark dark:text-white mb-3 leading-snug">
                          {pub.title}
                        </h3>
                        <div className="mb-2">
                          {renderAuthors(pub.authors)}
                        </div>
                        <span className="inline-block text-primary font-bold italic mb-6 text-sm">
                          {pub.venue}
                        </span>
                        
                        {/* Highlights */}
                        <ul className="space-y-3 mb-8">
                          {pub.highlights.map((highlight, hIndex) => (
                            <li key={"hl-" + hIndex} className="flex items-start text-sm">
                              <FaCheckCircle className="text-primary mt-1 mr-3 flex-shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Action Buttons Group */}
                        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-3 sm:space-y-0">
                          {pub.link && (
                            <a
                              href={pub.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-primary inline-flex items-center justify-center space-x-2 px-6 py-3"
                            >
                              <FaExternalLinkAlt />
                              <span>View Publisher's Site</span>
                            </a>
                          )}
                          {pub.pdf && (
                            <a
                              href={pub.pdf}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-outline-primary inline-flex items-center justify-center space-x-2 px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-white transition"
                            >
                              <FaFilePdf />
                              <span>View Full PDF</span>
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Pipeline Image Column */}
                      <div className="lg:col-5 text-center">
                        <div 
                          className="relative group cursor-pointer overflow-hidden rounded-lg border border-border dark:border-darkmode-border shadow-sm inline-block max-w-full"
                          onClick={() => setSelectedImage(pub.pipeline)}
                        >
                          <ImageFallback
                            src={pub.pipeline}
                            alt={`${pub.title} Pipeline`}
                            width={480}
                            height={360}
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                            <span className="text-white text-sm font-bold flex items-center">
                              <FaImage className="mr-2" /> Click to Expand Pipeline
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Slider Controls */}
              {publications.length > 1 && (
                <>
                  {/* Left Arrow */}
                  <button
                    onClick={handlePrevSlide}
                    className="absolute left-[-20px] sm:left-[-10px] top-1/2 -translate-y-1/2 bg-primary text-white p-3.5 rounded-full hover:bg-primary/95 shadow-md hover:scale-105 active:scale-95 transition z-20 flex items-center justify-center"
                    aria-label="Previous publication"
                  >
                    <FaChevronLeft className="text-sm sm:text-base" />
                  </button>

                  {/* Right Arrow */}
                  <button
                    onClick={handleNextSlide}
                    className="absolute right-[-20px] sm:right-[-10px] top-1/2 -translate-y-1/2 bg-primary text-white p-3.5 rounded-full hover:bg-primary/95 shadow-md hover:scale-105 active:scale-95 transition z-20 flex items-center justify-center"
                    aria-label="Next publication"
                  >
                    <FaChevronRight className="text-sm sm:text-base" />
                  </button>

                  {/* Dot Indicators */}
                  <div className="flex justify-center space-x-2 mt-8">
                    {publications.map((_, index) => (
                      <button
                        key={"dot-" + index}
                        onClick={() => setActiveSlide(index)}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                          index === activeSlide
                            ? "w-8 bg-primary"
                            : "w-2.5 bg-border dark:bg-darkmode-border hover:bg-primary/50"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      ></button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ACHIEVEMENTS TAB */}
          {activeTab === "achievements" && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {achievements.map((group, gIdx) => (
                <div
                  key={"group-" + gIdx}
                  className="rounded-lg border border-border p-6 bg-body shadow-sm dark:border-darkmode-border dark:bg-darkmode-body hover:shadow-md transition-shadow duration-300"
                >
                  <h3 className="h4 text-dark dark:text-white border-b border-border dark:border-darkmode-border pb-3 mb-6 flex items-center">
                    {group.title === "Formal Education" && <FaGraduationCap className="text-primary mr-3 text-2xl" />}
                    {group.title === "Awards & Honours" && <FaAward className="text-primary mr-3 text-2xl" />}
                    {group.title === "Certifications" && <FaCertificate className="text-primary mr-3 text-2xl" />}
                    <span>{group.title}</span>
                  </h3>
                  
                  <div className="space-y-6">
                    {group.items.map((item, itemIdx) => (
                      <div key={"item-" + itemIdx} className="border-b border-border dark:border-darkmode-border last:border-b-0 pb-4 last:pb-0">
                        <h4 className="h5 text-dark dark:text-white mb-1 leading-snug">
                          {item.title}
                        </h4>
                        <div className="flex justify-between items-center text-xs text-text dark:text-darkmode-light opacity-80 mb-2 font-semibold">
                          <span>{item.institution}</span>
                          <span className="flex items-center">
                            <FaCalendarAlt className="mr-1" /> {item.period}
                          </span>
                        </div>
                        <p className="text-sm">
                          {item.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal to Expand Pipeline Image */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 transition-all duration-300"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-5xl w-full max-h-[90vh] bg-darkmode-body p-2 rounded-lg overflow-auto">
              <button
                className="absolute right-4 top-4 z-[101] text-white bg-black/60 hover:bg-black/80 h-10 w-10 rounded-full text-lg font-bold flex items-center justify-center transition"
                onClick={() => setSelectedImage(null)}
              >
                &times;
              </button>
              <ImageFallback
                src={selectedImage}
                alt="Expanded Pipeline"
                width={1600}
                height={1200}
                className="object-contain w-full h-auto rounded"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Preview;
