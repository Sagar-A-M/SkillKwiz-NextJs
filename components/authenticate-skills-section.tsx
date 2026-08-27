import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8">
          {/* Left Pair: Image 1 & Image 2 */}
          <div className="flex items-center gap-4 w-full lg:w-[36%] justify-center">
            {/* Image Card 1 - Inverted left (-35deg) */}
            <div className="w-1/2 h-[260px] md:h-[340px] relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 transform -rotate-[35deg] hover:rotate-0 hover:scale-110 transition-all duration-500 ease-out hover:z-30 cursor-pointer group">
              <Image
                src="/images/homepage/futurism-perspective-digital-nomads-lifestyle 1.png"
                alt="Skill assessment preview 1"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Image Card 2 - Inverted right (+12deg) */}
            <div className="w-1/2 h-[260px] md:h-[340px] relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 transform rotate-[12deg] hover:rotate-0 hover:scale-110 transition-all duration-500 ease-out hover:z-30 cursor-pointer group">
              <Image
                src="/images/homepage/skills_5.png"
                alt="Skill assessment preview 2"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Center Content Box */}
          <div className="w-full lg:w-[28%] text-center my-6 lg:my-0 px-3 z-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#00418d] mb-4 leading-tight">
              Authenticate Skills,
              <br />
              <span className="text-[#f73e5d]">Simplify Hiring</span>
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right Pair: Image 3 & Image 4 */}
          <div className="flex items-center gap-4 w-full lg:w-[36%] justify-center">
            {/* Image Card 3 - Leaning left (-22deg) */}
            <div className="w-1/2 h-[260px] md:h-[340px] relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 transform -rotate-[22deg] hover:rotate-0 hover:scale-110 transition-all duration-500 ease-out hover:z-30 cursor-pointer group">
              <Image
                src="/images/homepage/skills_6.png"
                alt="Skill assessment preview 3"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Image Card 4 - Tilted right (+18deg) */}
            <div className="w-1/2 h-[260px] md:h-[340px] relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 transform rotate-[18deg] hover:rotate-0 hover:scale-110 transition-all duration-500 ease-out hover:z-30 cursor-pointer group">
              <Image
                src="/images/homepage/Girl.png"
                alt="Skill assessment preview 4"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
