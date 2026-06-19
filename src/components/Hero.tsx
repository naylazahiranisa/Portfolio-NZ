"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const roles = ["UI/UX Designer", "Software Engineer", "Graphic Designer"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentRole.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
          if (charIndex + 1 === currentRole.length) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setText(currentRole.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
          if (charIndex - 1 === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex, roles]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6"
    >
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12 md:gap-20">
        {/* Content */}
        <div className="flex-1 text-center md:text-left animate-slide-in-left">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
            Welcome to my portfolio
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            I&apos;m a{" "}
            <span className="gradient-text typing-cursor">{text}</span>
          </h1>
          <p className="text-gray-500 text-lg mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
            A passionate creative crafting digital experiences through design
            and code. Turning ideas into functional, visually appealing
            solutions.
          </p>
          <div className="flex gap-4 justify-center md:justify-start">
            <a
              href="#about"
              className="px-8 py-3.5 bg-primary text-white rounded-full font-medium hover:bg-primary-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5"
            >
              Get Started
            </a>
            <a
              href="/Nayla Zahiranisa-Resume.pdf"
              target="_blank"
              className="px-8 py-3.5 border-2 border-gray-200 text-gray-700 rounded-full font-medium hover:border-primary hover:text-primary transition-all duration-300 hover:-translate-y-0.5"
            >
              View CV
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="flex-1 flex justify-center animate-slide-in-right">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl scale-110" />
            <Image
              src="/foto1.png"
              alt="Nayla Zahiranisa"
              width={350}
              height={350}
              className="relative rounded-full object-cover shadow-2xl border-4 border-white"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
