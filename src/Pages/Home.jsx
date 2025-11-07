import CardSlider from "@/components/ui/CardSlider"

 function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="flex items-center justify-center h-screen bg-gradient-to-b from-[#0f172a] via-[#1e1b4b] to-[#312e81] text-center">
        <div className="p-8">
          <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(139,92,246,0.6)] leading-snug">
            Welcome! <br className="hidden md:block" /> This is My Portfolio
          </h1>

          <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto">
            Explore my projects, designs, and creative journey below.
          </p>
        </div>
      </div>

      {/* Projects Section */}
      <section className="bg-gradient-to-b from-[#312e81] to-[#0f172a] py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-12">
          Featured Projects
        </h2>
        <CardSlider />
      </section>
    </>
  )
}

export default Home
