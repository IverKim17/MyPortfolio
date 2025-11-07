import { useEffect } from "react"
import { useLocation } from "react-router-dom"

 function Projects() {
  const location = useLocation()

  useEffect(() => {
    const scrollToSection = () => {
      if (!location.hash) return
      const section = document.querySelector(location.hash)
      if (section) section.scrollIntoView({ behavior: "smooth" })
    }

    scrollToSection()
    const timeout = setTimeout(scrollToSection, 200)
    return () => clearTimeout(timeout)
  }, [location])

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-950 to-gray-900 text-gray-200 px-6 pb-20">
      {/* --- Coffee Menu --- */}
      <section
        id="coffee"
        className="flex flex-col items-center min-h-screen py-20 border-b border-purple-700/40"
      >
        <h1 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
          ☕ Coffee Menu
        </h1>

        <div className="flex flex-wrap justify-center gap-6 mb-6">
          {["public/Coffee_Shop.png", "/Coffee_Menu_1.png", "/Coffee_Menu_2.png"].map(
            (src, i) => (
              <img
                key={i}
                src={src}
                alt="Coffee Menu"
                className="rounded-2xl shadow-[0_0_20px_rgba(139,92,246,0.4)] border border-purple-700/40 w-full sm:w-80 lg:w-96 hover:scale-105 transition"
              />
            )
          )}
        </div>

        <p className="text-gray-300 text-lg max-w-3xl text-left leading-relaxed">
          This project presents a visually designed coffee menu that highlights
          different coffee products using a clean and simple layout. It focuses
          on readability, consistent spacing, and product presentation to make
          the interface easy to navigate. Through this project, I practiced
          layout alignment, typography, and image composition, which helped
          improve my sense of design and page balance.
        </p>

        <a
          href="https://github.com/IverKim17/CoffeShop"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 text-cyan-400 hover:text-purple-400 font-semibold underline transition"
        >
          View on GitHub
        </a>
      </section>

      {/* --- Lyric Video --- */}
      <section
        id="lyrics"
        className="flex flex-col items-center min-h-screen py-20 border-b border-purple-700/40"
      >
        <h1 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
          🎵 Lyric Video
        </h1>

        <div className="flex flex-wrap justify-center gap-6 mb-6">
          {["/Video.png", "/Lyrics.png"].map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Lyric Video"
              className="rounded-2xl shadow-[0_0_20px_rgba(139,92,246,0.4)] border border-purple-700/40 w-full sm:w-80 lg:w-96 hover:scale-105 transition"
            />
          ))}
        </div>

        <p className="text-gray-300 text-lg max-w-3xl text-left leading-relaxed">
          This project features a lyric video that displays song lyrics in sync
          with the music. It focuses on basic video editing and text animation,
          ensuring smooth transitions that match the song’s rhythm. Through this
          project, I learned the importance of synchronization, visual
          storytelling, and combining text with media to create engaging digital
          content.
        </p>

        <a
          href="https://github.com/IverKim17/MyMusicVideo"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 text-cyan-400 hover:text-purple-400 font-semibold underline transition"
        >
          View on GitHub
        </a>
      </section>

      {/* --- Full Website --- */}
      <section
        id="website"
        className="flex flex-col items-center min-h-screen py-20"
      >
        <h1 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
          💻 My First Website
        </h1>

        <div className="flex flex-wrap justify-center gap-6 mb-6">
          {[
            "/1st_Project.png",
            "/Project_Login.png",
            "/Project_Profile.png",
          ].map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Website"
              className="rounded-2xl shadow-[0_0_20px_rgba(139,92,246,0.4)] border border-purple-700/40 w-full sm:w-80 lg:w-96 hover:scale-105 transition"
            />
          ))}
        </div>

        <p className="text-gray-300 text-lg max-w-3xl text-left leading-relaxed">
          This website was my first major web project, designed to explore
          layout structure, navigation, and responsiveness. It includes multiple
          pages such as Home, Profile, and Login — each built to create a
          cohesive and user-friendly experience. Working on this helped me gain
          confidence in HTML and CSS fundamentals, as well as the ability to
          organize multiple pages into one consistent design. To view the full
          site and explore all features, visit my GitHub repository below.
        </p>

        <a
          href="https://github.com/IverKim17/Full-Website"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 text-cyan-400 hover:text-purple-400 font-semibold underline transition"
        >
          View on GitHub
        </a>
      </section>
    </div>
  )
}

export default Projects