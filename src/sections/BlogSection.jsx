import React from "react";
import { Link } from "react-router-dom";
import BlogCard from "../components/BlogCard";

const blogs = [
  {
    tag: "Lower Back Pain",
    title: "5 Stretches to Ease Lower Back Pain",
    date: "August 12, 2025",
    readTime: 10,
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80",
  },
  {
    tag: "First Physio Session",
    title: "What to Expect at Your First Physio Session",
    date: "August 12, 2025",
    readTime: 10,
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&q=80",
  },
  {
    tag: "Post-Surgery",
    title: "Post-Surgery Rehab: Why Timing Matters",
    date: "August 12, 2025",
    readTime: 10,
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&q=80",
  },
];

export default function BlogSection() {
  return (
    <section className="py-20 bg-[#f0fafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
          <div>
            <span className="text-[#2abfbf] text-xs font-semibold uppercase tracking-widest">
              Blogs
            </span>
            <h2 className="text-4xl font-bold font-heading text-gray-800 mt-1">
              Latest Insights in Physiotherapy
            </h2>
            <p className="text-gray-500 mt-2 max-w-lg">
              Explore expert advice, recovery tips, and wellness guidance to
              support your healing journey beyond the clinic.
            </p>
          </div>
          <Link
            to="/blog"
            className="mt-4 sm:mt-0 inline-flex items-center gap-2 bg-[#2abfbf] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[#1a9999] transition whitespace-nowrap"
          >
            Read all Articles
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {blogs.map((b) => (
            <BlogCard key={b.title} {...b} />
          ))}
        </div>
      </div>
    </section>
  );
}