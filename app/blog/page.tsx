"use client";
import Image from "next/image";
import { useState } from "react";

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleDummyDownload = (title: string) => {
    const content = `%PDF-1.4
1 0 obj <</Type /Catalog /Pages 2 0 R>> endobj
2 0 obj <</Type /Pages /Kids [3 0 R] /Count 1>> endobj
3 0 obj <</Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R>> endobj
4 0 obj <</Length 120>> stream
BT
/F1 20 Tf
50 700 Td
(SkillKwiz Article Download: ${title}) Tj
ET
endstream endobj
xref
0 5
0000000000 65535 f
0000000009 00000 n
0000000058 00000 n
0000000115 00000 n
0000000206 00000 n
trailer <</Size 5 /Root 1 0 R>>
startxref
376
%%EOF`;

    const blob = new Blob([content], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/[^a-zA-Z0-9]/g, "_")}_Article.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-64 bg-[#00418d]" : "w-24 bg-[#c3dfff]"
    }`;

  const blogPosts = [
    {
      img: "/images/blogpage/1.png",
      title: "The Importance of Upskilling in Today's Job Market",
      subtitle: "Why Upskilling Matters in 2025",
    },
    {
      img: "/images/blogpage/2.png",
      title: "How Gamified Learning Enhances Skill Retention",
      subtitle: "The Psychology Behind Gamification",
    },
    {
      img: "/images/blogpage/3.png",
      title: "Soft Skills vs. Hard Skills: What Matters More?",
      subtitle: "The Difference Between Soft and Hard Skills",
    },
  ];
  return (
    <>
      {/* Hero Section */}
      <section className="w-full bg-white pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-4">
              Mastering Knowledge & Growth
            </h2>
            <p className="text-center max-w-3xl mx-auto mb-8 text-slate-600">
              In a world of constant change, continuous learning is the key to success...
            </p>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mb-10">
              {blogPosts.map((_, index) => (
                <div key={index} className={indicatorClasses(index)} />
              ))}
            </div>

            {/* Featured Blog Posts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.map((post, index) => (
                <div
                  key={index}
                  className="flex flex-col group cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="relative mb-4 overflow-hidden rounded-xl shadow-md">
                    <Image
                      src={post.img}
                      alt={post.title}
                      width={380}
                      height={240}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-lg font-bold mb-1 group-hover:text-[#00418d] transition-colors">{post.title}</h3>
                  <button
                    onClick={() => handleDummyDownload(post.subtitle)}
                    className="text-left text-sm text-[#00418d] font-medium hover:underline hover:text-[#002f66] flex items-center gap-1 mt-1 cursor-pointer"
                  >
                    <span>{post.subtitle}</span>
                    <svg className="w-3.5 h-3.5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Blog Post 4 */}
            <div className="flex flex-col h-full group">
              <div className="relative h-60 mb-4 rounded-xl overflow-hidden shadow-md">
                <Image
                  src="/images/blogpage/4.png"
                  alt="Tech skills"
                  width={580}
                  height={240}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold mb-2">
                Top 10 Tech Skills That Can Land You a High-Paying Job
              </h3>
              <button
                onClick={() => handleDummyDownload("Why Tech Skills Are Essential in 2025")}
                className="text-left text-sm text-[#00418d] font-medium hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Why Tech Skills Are Essential in 2025</span>
                <svg className="w-3.5 h-3.5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
            </div>

            {/* Blog Post 5 */}
            <div className="flex flex-col h-full group">
              <div className="relative h-60 mb-4 rounded-xl overflow-hidden shadow-md">
                <Image
                  src="/images/blogpage/5.png"
                  alt="Learning motivation"
                  width={580}
                  height={240}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold mb-2">
                How to Stay Motivated While Learning New Skills
              </h3>
              <button
                onClick={() => handleDummyDownload("Why Motivation Is Key to Skill Development")}
                className="text-left text-sm text-[#00418d] font-medium hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Why Motivation Is Key to Skill Development</span>
                <svg className="w-3.5 h-3.5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
            </div>
          </div>

          {/* Knowledge Articles */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-4">
              Mastering Knowledge & Growth
            </h2>
            <p className="max-w-4xl mb-10 text-slate-600 text-sm">
              Knowledge is the foundation of growth. Embrace new ideas, sharpen
              your skills, and stay inspired with insights that empower you to
              achieve more in both your personal and professional journey.
            </p>

            {/* Knowledge Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: "The Future of Online Learning", subtitle: "Trends to Watch in 2025", img: "/images/blogpage/6.png" },
                { title: "5 Essential Skills to Boost Your Career in 2025", subtitle: "Trends to Watch in 2025", img: "/images/blogpage/7.png" },
                { title: "How Gamification Enhances Learning & Engagement", subtitle: "Trends to Watch in 2025", img: "/images/blogpage/8.png" },
                { title: "5 Essential Skills to Boost Your Career in 2025", subtitle: "Trends to Watch in 2025", img: "/images/blogpage/1.png" },
                { title: "The Power of Microlearning", subtitle: "Trends to Watch in 2025", img: "/images/blogpage/4.png" },
                { title: "Revolutionizing the Way We Learn", subtitle: "Trends to Watch in 2025", img: "/images/blogpage/2.png" },
              ].map((article, i) => (
                <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors group">
                  <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden relative shadow-sm">
                    <Image
                      src={article.img}
                      alt={article.title}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <button
                      onClick={() => handleDummyDownload(article.subtitle)}
                      className="text-xs text-[#00418d] font-semibold hover:underline mb-1 flex items-center gap-1 cursor-pointer"
                    >
                      <span>{article.subtitle}</span>
                      <svg className="w-3 h-3 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </button>
                    <h3 className="text-base font-bold group-hover:text-[#00418d] transition-colors">
                      {article.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
