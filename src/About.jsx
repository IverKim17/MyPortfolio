import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

 function About() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-950 to-gray-900 text-gray-200 flex flex-col md:flex-row items-start justify-center px-6 py-12 gap-10">

      {/* LEFT SIDE - Profile Section */}
      <div className="md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left">
        <img
          src="/Profile.jfif"
          alt="Profile"
          className="w-44 h-44 rounded-full shadow-[0_0_25px_#6d28d9] border-4 border-purple-600 object-cover mb-6 hover:scale-105 transition-transform duration-300"
        />
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
          Hi, I'm Iver 👋
        </h1>
        <p className="text-gray-300 leading-relaxed max-w-md">
          I'm a computer science student who enjoys building websites and learning how technology works behind the scenes.
        </p>
      </div>

      {/* RIGHT SIDE - About Content */}
      <div className="md:w-2/3 flex flex-col gap-6">

        {/* About Me Card */}
        <div className="bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-purple-700 hover:shadow-[0_0_15px_#9333ea] transition">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-3">
            About Me
          </h2>
          <p className="text-gray-300 leading-relaxed">
            I started learning web development because I was fascinated by how websites are made. 
            Over time, I’ve learned to use different tools and frameworks to turn my ideas into something real. 
            I enjoy designing simple, functional interfaces and always try to make my work better with each project.
          </p>
        </div>

        {/* Skills Card */}
        <div className="bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-purple-700 hover:shadow-[0_0_15px_#9333ea] transition">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-4">
            Skills
          </h2>
          <div className="flex flex-wrap gap-3">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "PHP",
              "MySQL",
              "TailwindCSS",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-gradient-to-r from-purple-800 to-cyan-700 text-gray-100 font-medium rounded-full shadow-sm hover:shadow-[0_0_10px_#22d3ee] transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Education & Goals */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Education */}
          <div className="bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-purple-700 hover:shadow-[0_0_15px_#9333ea] transition">
            <h2 className="text-2xl font-semibold text-cyan-400 mb-3">
              Education
            </h2>
            <p className="text-gray-300 leading-relaxed">
              I’m currently studying Computer Science, where I focus on both front-end and back-end web development. 
              Through hands-on projects, I’ve learned how to write cleaner code and work with databases effectively.
            </p>
          </div>

          {/* Goals */}
          <div className="bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-purple-700 hover:shadow-[0_0_15px_#9333ea] transition">
            <h2 className="text-2xl font-semibold text-cyan-400 mb-3">
              Goals
            </h2>
            <p className="text-gray-300 leading-relaxed">
              My goal is to become a full-stack developer and continue improving through real-world experience. 
              I want to build useful, user-friendly applications and contribute to projects that make an impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About