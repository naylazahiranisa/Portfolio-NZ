import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
            Get to know me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          {/* Photo */}
          <div className="flex-1 flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/10 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform duration-500" />
              <Image
                src="/foto4.png"
                alt="About Nayla"
                width={320}
                height={320}
                className="relative rounded-2xl object-cover shadow-xl border-4 border-white group-hover:shadow-2xl transition-shadow duration-500"
              />
            </div>
          </div>

          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              Information Systems & Technology Student
            </h3>
            <p className="text-gray-500 leading-relaxed mb-6">
              I&apos;m Nayla Zahiranisa, an Information Systems and Technology
              student focused on UI/UX design, software engineering, and
              graphic design. I&apos;m passionate about creating digital
              solutions that are both functional and visually appealing.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              This portfolio showcases my journey and work in the creative tech
              field. Every project represents a step forward in my quest to
              bridge the gap between technology and design.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="#projects"
                className="px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-full font-medium hover:border-primary hover:text-primary transition-all duration-300"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
