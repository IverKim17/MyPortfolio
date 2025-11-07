import { useRef } from "react"
import { useNavigate } from "react-router-dom"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/Ui/dialog"
import { Button } from "@/components/ui/Ui/button"

 function CardSlider() {
  const sliderRef = useRef(null)
  const navigate = useNavigate()

  const handleScroll = (direction) => {
    if (!sliderRef.current) return
    const distance = 300
    sliderRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    })
  }

  const cards = [
    {
      title: "Coffee Shop",
      description: "Basic HTML & CSS",
      image: "/Coffee_Shop.png",
      projectLink: "/projects#coffee",
      details:
        "This project showcases a clean and minimal coffee menu featuring a variety of coffee products. It focuses on clear presentation, layout balance, and visual appeal to make the design simple and inviting.",
    },
    {
      title: "Lyrics Video",
      description: "Basic HTML & CSS",
      image: "/Video.png",
      projectLink: "/projects#lyrics",
      details:
        "This lyric video project displays a song with real-time synced lyrics, emphasizing basic video editing, rhythm synchronization, and text timing to create a cohesive and engaging viewing experience.",
    },
    {
      title: "Full Website",
      description: "Basic HTML & CSS",
      image: "/1st_Project.png",
      projectLink: "/projects#website",
      details:
        "This project represents my first complete website build, combining multiple sections into one cohesive design. It taught me how to organize pages, manage navigation, and apply responsive design effectively.",
    },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto mt-12 px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(168,85,247,0.6)]">
        My Projects
      </h2>

      <div className="relative">
        {/* Scroll Arrows */}
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-gradient-to-r from-cyan-400 to-purple-500 text-white shadow-lg p-2 rounded-full z-10 hover:scale-110 transition"
        >
          ‹
        </button>
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg p-2 rounded-full z-10 hover:scale-110 transition"
        >
          ›
        </button>

        {/* Scrollable Cards */}
        <div
          ref={sliderRef}
          className="flex overflow-x-auto space-x-6 scrollbar-hide scroll-smooth py-6"
        >
          {cards.map((card, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <div className="min-w-[260px] bg-gradient-to-b from-[#1e1b4b]/80 to-[#0f172a]/80 backdrop-blur-lg border border-purple-700/30 rounded-2xl shadow-[0_0_20px_rgba(139,92,246,0.2)] hover:shadow-[0_0_25px_rgba(139,92,246,0.4)] transition-transform hover:scale-[1.05] cursor-pointer duration-300">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-48 object-cover rounded-t-2xl"
                  />
                  <div className="p-4">
                    <h3 className="text-xl font-semibold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                      {card.title}
                    </h3>
                    <p className="text-gray-300 text-sm">{card.description}</p>
                  </div>
                </div>
              </DialogTrigger>

              <DialogContent className="sm:max-w-md bg-[#0f172a] border border-purple-600/40 text-gray-100">
                <DialogHeader>
                  <DialogTitle className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent text-2xl">
                    {card.title}
                  </DialogTitle>
                  <DialogDescription className="text-gray-300">
                    {card.details}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-4">
                  <img
                    src={card.image}
                    alt={`${card.title} preview`}
                    className="w-full h-60 object-cover rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                  />
                </div>

                <div className="flex justify-end mt-4">
                  <Button
                    asChild
                    className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:opacity-90 transition"
                  >
                    <a href={card.projectLink}>More</a>
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CardSlider