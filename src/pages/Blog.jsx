import React from "react";
import BlogCard from "../components/BlogCard";

const allBlogs = [
  { tag: "Lower Back Pain", title: "5 Stretches to Ease Lower Back Pain", date: "August 12, 2025", readTime: 10, image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80" },
  { tag: "First Physio Session", title: "What to Expect at Your First Physio Session", date: "August 12, 2025", readTime: 10, image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&q=80" },
  { tag: "Post-Surgery", title: "Post-Surgery Rehab: Why Timing Matters", date: "August 12, 2025", readTime: 10, image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&q=80" },
  { tag: "Sports Injury", title: "ACL Recovery: A Complete Guide for Athletes", date: "August 5, 2025", readTime: 12, image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&q=80" },
  { tag: "Wellness", title: "Daily Habits to Keep Your Spine Healthy", date: "July 28, 2025", readTime: 8, image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&q=80" },
  { tag: "Geriatric", title: "Physiotherapy Benefits for Seniors Over 60", date: "July 20, 2025", readTime: 9, image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&q=80" },
];

export default function Blog() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-[#f0fafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#2abfbf] text-xs font-semibold uppercase tracking-widest">Blogs</span>
          <h1 className="text-5xl font-bold font-heading text-gray-800 mt-2">Latest Insights in Physiotherapy</h1>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">Explore expert advice, recovery tips, and wellness guidance to support your healing journey beyond the clinic.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allBlogs.map((b) => (
            <BlogCard key={b.title} {...b} />
          ))}
        </div>
      </div>
    </div>
  );
}