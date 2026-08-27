import Link from "next/link";

export default function WhyChooseSection() {
  return (
    <section className="py-12 text-white relative overflow-hidden bg-[#001845]">
      {/* Background graphic */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <img
          src="/images/homepage/home_globe.gif"
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Why Choose{" "}
            <span className="text-white">
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>{" "}
            ?
          </h2>
          <p className="max-w-2xl mx-auto text-sm md:text-base text-gray-200">
            Discover our unique value propositions designed to enhance your recruitment strategy.
            Experience the difference SkillKwiz can make in your organization.
          </p>
        </div>

        {/* Card container with clean responsive flex & rotation */}
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 md:gap-8 my-8 px-4">
          {/* Skill Library Card - Tilted Left */}
          <div className="flex-1 bg-white rounded-2xl p-6 text-slate-800 shadow-xl border border-blue-100 transform md:-rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 overflow-hidden shadow-inner">
              <img
                src="/images/homepage/books.gif"
                alt="Books animation"
                className="w-12 h-12 object-contain"
              />
            </div>
            <h3 className="text-[#00418d] text-xl font-bold mb-3">
              Skill Library
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Access our extensive library of skill assessments covering
              technical, professional, and soft skills for comprehensive
              candidate evaluation.
            </p>
          </div>

          {/* Secure Testing Card - Center Elevated */}
          <div className="flex-1 bg-white rounded-2xl p-6 text-slate-800 shadow-2xl border-2 border-[#00418d] transform md:-translate-y-3 hover:scale-105 transition-all duration-300 flex flex-col items-center text-center z-10">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 overflow-hidden shadow-inner">
              <img
                src="/images/homepage/guard.gif"
                alt="Guard animation"
                className="w-12 h-12 object-contain"
              />
            </div>
            <h3 className="text-[#00418d] text-xl font-bold mb-3">
              Secure Testing
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our testing is done in secure content-aware environments.
              Candidates are authenticated through multiple identification
              layers including biometric verification such as facial
              recognition, security numbers, which are then periodically
              validated throughout the test.
            </p>
          </div>

          {/* Flexible Pricing Card - Tilted Right */}
          <div className="flex-1 bg-white rounded-2xl p-6 text-slate-800 shadow-xl border border-blue-100 transform md:rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 overflow-hidden shadow-inner">
              <img
                src="/images/homepage/dollar.gif"
                alt="Dollar animation"
                className="w-12 h-12 object-contain"
              />
            </div>
            <h3 className="text-[#00418d] text-xl font-bold mb-3">
              Flexible Pricing
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our pricing model is designed to scale with your needs. Pay only
              for what you use with our credit-based system. Larger
              organizations can benefit from our Enterprise plan with unlimited
              testing and custom features.
            </p>
          </div>
        </div>

        <div className="text-center mt-12 relative z-20">
          <h3 className="text-2xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-xl mx-auto mb-6 text-sm text-gray-200">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-slate-900 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-yellow-400 transition-all cursor-pointer"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
