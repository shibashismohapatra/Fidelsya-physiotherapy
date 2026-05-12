import React, { useState, useRef } from "react";
import { Star, Upload, Play, X, Quote, CheckCircle, Video } from "lucide-react";

// ─── Sample Text Reviews ──────────────────────────────────────────────────────
const textReviews = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Salt Lake, Kolkata",
    rating: 5,
    date: "March 2025",
    avatar: "PS",
    avatarColor: "bg-purple-500",
    text: "After 3 years of chronic back pain, Dr. Fidelsy's treatment gave me my life back in just 6 sessions. The staff is incredibly caring and professional. Highly recommend!",
    service: "Back Pain Treatment",
    verified: true,
  },
  {
    id: 2,
    name: "Rahul Mukherjee",
    location: "Behala, Kolkata",
    rating: 5,
    date: "February 2025",
    avatar: "RM",
    avatarColor: "bg-blue-500",
    text: "Suffered a knee injury during football. The rehab program here is world-class. Back on the field in 8 weeks! The team tracks every session and explains everything clearly.",
    service: "Sports Injury Rehab",
    verified: true,
  },
  {
    id: 3,
    name: "Anjali Bose",
    location: "New Town, Kolkata",
    rating: 5,
    date: "January 2025",
    avatar: "AB",
    avatarColor: "bg-pink-500",
    text: "Post-knee replacement physiotherapy here was exceptional. Very gentle, patient with elderly patients. My mother (68) regained full mobility in 10 weeks. Truly grateful.",
    service: "Post-Surgery Rehab",
    verified: true,
  },
  {
    id: 4,
    name: "Suresh Patel",
    location: "Park Street, Kolkata",
    rating: 5,
    date: "December 2024",
    avatar: "SP",
    avatarColor: "bg-orange-500",
    text: "Dry needling therapy completely resolved my shoulder stiffness. Was skeptical at first but the results are undeniable. Professional setup, very clean clinic.",
    service: "Dry Needling",
    verified: true,
  },
  {
    id: 5,
    name: "Meera Chatterjee",
    location: "Howrah",
    rating: 5,
    date: "November 2024",
    avatar: "MC",
    avatarColor: "bg-teal-500",
    text: "My father had a stroke and needed intensive physio. The home visits were a blessing. Patient, kind, and results-driven. Cannot thank them enough.",
    service: "Home Visit Session",
    verified: true,
  },
  {
    id: 6,
    name: "Amit Roy",
    location: "Dum Dum, Kolkata",
    rating: 4,
    date: "October 2024",
    avatar: "AR",
    avatarColor: "bg-indigo-500",
    text: "Very good experience overall. Neck pain relief after just 4 sessions. Appointment system could be slightly faster but the treatment quality is top-notch.",
    service: "Neck Pain Relief",
    verified: true,
  },
];

// ─── Sample Video Reviews ─────────────────────────────────────────────────────
const sampleVideos = [
  {
    id: 1,
    name: "Riya Das",
    service: "Back Pain Recovery",
    thumbnail: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80",
    duration: "1:24",
    description: "Recovered from 2 years of chronic back pain",
  },
  {
    id: 2,
    name: "Karthik Nair",
    service: "Sports Injury Rehab",
    thumbnail: "https://images.unsplash.com/photo-1546961342-ea5f62d9e6f1?w=300&q=80",
    duration: "2:03",
    description: "Back to playing cricket in 6 weeks",
  },
  {
    id: 3,
    name: "Sunita Jha",
    service: "Post-Surgery Recovery",
    thumbnail: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&q=80",
    duration: "1:47",
    description: "Hip replacement recovery journey",
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={14}
          className={i <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [uploadedVideos, setUploadedVideos] = useState([]);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadForm, setUploadForm] = useState({ name: "", service: "", description: "" });
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("video/")) {
      setSelectedFile(file);
    } else {
      alert("Please select a valid video file (MP4, MOV, etc.)");
    }
  };

  const handleUpload = () => {
    if (!selectedFile || !uploadForm.name || !uploadForm.service) {
      alert("Please fill in your name, service, and select a video.");
      return;
    }
    const videoURL = URL.createObjectURL(selectedFile);
    const newVideo = {
      id: Date.now(),
      name: uploadForm.name,
      service: uploadForm.service,
      description: uploadForm.description,
      videoURL,
      isLocal: true,
    };
    setUploadedVideos((prev) => [newVideo, ...prev]);
    setUploadSuccess(true);
    setShowUploadForm(false);
    setUploadForm({ name: "", service: "", description: "" });
    setSelectedFile(null);
    setTimeout(() => setUploadSuccess(false), 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f4fbfb] to-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Page Header ────────────────────────────────── */}
        <div className="text-center mb-14">
          <span className="text-[#2abfbf] text-xs font-semibold uppercase tracking-widest">
            Patient Stories
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold font-heading text-gray-800 mt-3 mb-4">
            What Our Patients Say
          </h1>
          <p className="text-gray-500 text-base max-w-2xl mx-auto">
            Real stories from real patients. Their experiences give you the confidence to take the first step toward recovery.
          </p>

          {/* Overall Rating */}
          <div className="mt-6 inline-flex items-center gap-4 bg-white rounded-2xl px-6 py-4 shadow-md border border-gray-100">
            <div className="text-center">
              <p className="text-4xl font-bold text-gray-800">4.9</p>
              <div className="flex justify-center mt-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-1">Overall Rating</p>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div className="text-center">
              <p className="text-4xl font-bold text-gray-800">500+</p>
              <p className="text-xs text-gray-400 mt-1">Happy Patients</p>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div className="text-center">
              <p className="text-4xl font-bold text-gray-800">98%</p>
              <p className="text-xs text-gray-400 mt-1">Would Recommend</p>
            </div>
          </div>
        </div>

        {/* ── Upload Success Banner ──────────────────────── */}
        {uploadSuccess && (
          <div className="mb-6 flex items-center gap-3 bg-green-50 border border-green-200 text-green-800 px-5 py-4 rounded-2xl shadow-sm">
            <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
            <p className="text-sm font-medium">
              Thank you! Your video review has been uploaded. It helps future patients gain confidence in their recovery journey.
            </p>
          </div>
        )}

        {/* ── VIDEO REVIEWS SECTION ─────────────────────── */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold font-heading text-gray-800">Video Testimonials</h2>
              <p className="text-gray-500 text-sm mt-1">Watch real patients share their recovery journeys</p>
            </div>
            <button
              onClick={() => setShowUploadForm(true)}
              className="inline-flex items-center gap-2 bg-[#2abfbf] hover:bg-[#1a9999] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <Video size={16} />
              Share Your Story
            </button>
          </div>

          {/* Upload Form */}
          {showUploadForm && (
            <div className="mb-8 bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-[#2abfbf] to-[#1a9999] px-6 py-4 flex items-center justify-between">
                <div>
                  <h3 className="text-white font-bold">Upload Your Video Review</h3>
                  <p className="text-white/70 text-sm">Help future patients by sharing your story</p>
                </div>
                <button onClick={() => setShowUploadForm(false)} className="text-white/80 hover:text-white">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name *</label>
                  <input
                    type="text"
                    placeholder="e.g., Priya Sharma"
                    value={uploadForm.name}
                    onChange={(e) => setUploadForm({ ...uploadForm, name: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2abfbf]/40 focus:border-[#2abfbf] transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Treatment / Service *</label>
                  <select
                    value={uploadForm.service}
                    onChange={(e) => setUploadForm({ ...uploadForm, service: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2abfbf]/40 focus:border-[#2abfbf] transition bg-white"
                  >
                    <option value="">Select service...</option>
                    <option>Back & Neck Pain</option>
                    <option>Sports Injury Rehab</option>
                    <option>Post-Surgery Recovery</option>
                    <option>Dry Needling Therapy</option>
                    <option>Geriatric Physiotherapy</option>
                    <option>Knee / Joint Pain</option>
                    <option>Home Visit Session</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Brief Description (optional)</label>
                  <input
                    type="text"
                    placeholder="e.g., Recovered from 3 months of knee pain"
                    value={uploadForm.description}
                    onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2abfbf]/40 focus:border-[#2abfbf] transition"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Upload Video *</label>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-[#2abfbf]/40 hover:border-[#2abfbf] bg-[#f4fbfb] hover:bg-[#e8f8f8] rounded-2xl px-6 py-8 text-center cursor-pointer transition-all duration-200"
                  >
                    <Upload size={28} className="text-[#2abfbf] mx-auto mb-2" />
                    <p className="text-sm text-gray-600 font-medium">
                      {selectedFile ? selectedFile.name : "Click to choose a video"}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">MP4, MOV, WebM — Max 100MB</p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 flex justify-end gap-3">
                  <button
                    onClick={() => setShowUploadForm(false)}
                    className="px-5 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleUpload}
                    className="px-6 py-2.5 rounded-xl bg-[#2abfbf] hover:bg-[#1a9999] text-white text-sm font-semibold transition shadow-md"
                  >
                    Upload Video
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Video Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Uploaded local videos */}
            {uploadedVideos.map((v) => (
              <div key={v.id} className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300">
                <div className="relative bg-gray-900 aspect-video">
                  <video
                    src={v.videoURL}
                    controls
                    className="w-full h-full object-cover"
                    poster=""
                  />
                  <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full font-semibold">
                    New
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-semibold text-gray-800 text-sm">{v.name}</p>
                  <p className="text-[#2abfbf] text-xs font-medium">{v.service}</p>
                  {v.description && <p className="text-gray-500 text-xs mt-1">{v.description}</p>}
                </div>
              </div>
            ))}

            {/* Sample videos (placeholder thumbnails with play overlay) */}
            {sampleVideos.map((v) => (
              <div key={v.id} className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 group">
                <div className="relative aspect-video overflow-hidden cursor-pointer">
                  <img
                    src={v.thumbnail}
                    alt={v.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all flex items-center justify-center">
                    <div className="w-14 h-14 bg-white/90 group-hover:bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300">
                      <Play size={22} className="text-[#2abfbf] ml-1" fill="currentColor" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded-md">
                    {v.duration}
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-semibold text-gray-800 text-sm">{v.name}</p>
                  <p className="text-[#2abfbf] text-xs font-medium">{v.service}</p>
                  <p className="text-gray-500 text-xs mt-1">{v.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── TEXT REVIEWS SECTION ──────────────────────── */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold font-heading text-gray-800">Written Reviews</h2>
            <p className="text-gray-500 text-sm mt-1">From our verified patients</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {textReviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300 hover:-translate-y-0.5 flex flex-col"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${review.avatarColor} rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                      {review.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="font-semibold text-gray-800 text-sm">{review.name}</p>
                        {review.verified && (
                          <CheckCircle size={13} className="text-[#2abfbf]" fill="currentColor" />
                        )}
                      </div>
                      <p className="text-xs text-gray-400">{review.location}</p>
                    </div>
                  </div>
                  <Quote size={18} className="text-[#2abfbf]/30 flex-shrink-0 mt-1" />
                </div>

                {/* Stars */}
                <StarRating rating={review.rating} />

                {/* Text */}
                <p className="text-gray-600 text-sm leading-relaxed mt-3 flex-1">
                  "{review.text}"
                </p>

                {/* Footer */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs bg-[#e8f8f8] text-[#1a9999] px-3 py-1 rounded-full font-medium">
                    {review.service}
                  </span>
                  <span className="text-xs text-gray-400">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA to Book ──────────────────────────────── */}
        <div className="mt-16 text-center bg-gradient-to-r from-[#2abfbf] to-[#1a9999] rounded-3xl p-10 text-white">
          <h2 className="text-2xl font-bold mb-3">Ready to Start Your Recovery?</h2>
          <p className="text-white/80 mb-6">Join 10,000+ patients who have transformed their lives with us.</p>
          <a
            href={`https://wa.me/916372569846?text=${encodeURIComponent("Hello! I saw your patient reviews and would like to book an appointment. Please share your available slots.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#1a9999] hover:bg-gray-50 font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg hover:-translate-y-0.5"
          >
            <svg viewBox="0 0 32 32" fill="currentColor" width="20" height="20">
              <path d="M16.003 2C8.28 2 2 8.28 2 16.003c0 2.478.651 4.797 1.784 6.817L2 30l7.41-1.746A13.93 13.93 0 0016.003 30C23.72 30 30 23.72 30 16.003 30 8.28 23.72 2 16.003 2zm0 25.452a11.41 11.41 0 01-5.816-1.594l-.416-.247-4.397 1.036 1.065-4.272-.272-.44A11.42 11.42 0 014.55 16.003c0-6.32 5.133-11.452 11.453-11.452S27.45 9.683 27.45 16.003 22.323 27.452 16.003 27.452zm6.273-8.57c-.344-.172-2.03-1.002-2.344-1.115-.314-.113-.543-.172-.772.172-.23.344-.886 1.115-1.086 1.344-.2.23-.4.258-.744.086-.344-.172-1.452-.535-2.765-1.706-1.022-.912-1.713-2.038-1.913-2.382-.2-.344-.021-.53.15-.702.155-.154.344-.4.516-.6.172-.2.23-.344.344-.572.114-.23.057-.43-.029-.602-.086-.172-.772-1.86-1.058-2.548-.279-.67-.562-.58-.772-.59l-.657-.01c-.23 0-.6.085-.915.43-.314.343-1.2 1.172-1.2 2.858s1.229 3.315 1.4 3.544c.172.23 2.42 3.695 5.865 5.18.82.354 1.46.565 1.96.723.823.261 1.572.224 2.164.136.66-.099 2.03-.83 2.315-1.633.286-.802.286-1.49.2-1.633-.085-.143-.314-.23-.657-.4z" />
            </svg>
            Book Appointment on WhatsApp
          </a>
        </div>

      </div>
    </div>
  );
}