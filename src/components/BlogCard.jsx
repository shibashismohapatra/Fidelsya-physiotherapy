import React from "react";

export default function BlogCard({ tag, title, date, image, readTime }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition group">
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 right-3 bg-[#2abfbf] text-white text-xs px-2 py-1 rounded-full">
          {readTime} min read
        </span>
      </div>
      <div className="p-5">
        <span className="text-[#2abfbf] text-xs font-semibold uppercase tracking-wide">
          {tag}
        </span>
        <h3 className="text-gray-800 font-semibold text-base mt-1 mb-2 leading-snug">
          {title}
        </h3>
        <p className="text-gray-400 text-xs">Published on {date}</p>
      </div>
    </div>
  );
}