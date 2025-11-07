import { Mail, Phone, Facebook, Instagram, Github } from "lucide-react"
import { Button } from "@/components/ui/Ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

 function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center py-16 px-6
                 bg-gradient-to-b from-gray-900 via-purple-950 to-gray-900 text-gray-200"
    >
      {/* Title */}
      <h1
        className="text-4xl md:text-5xl font-extrabold mb-10 
                   bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 
                   bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]
                   tracking-tight text-center"
      >
        Let’s Connect
      </h1>

      {/* Card */}
      <Card
        className="w-full max-w-3xl p-8 backdrop-blur-xl
                   bg-gradient-to-br from-gray-800/60 via-purple-900/50 to-gray-800/60
                   border border-purple-700/40 
                   shadow-[0_0_25px_rgba(168,85,247,0.25)]
                   hover:shadow-[0_0_40px_rgba(168,85,247,0.45)]
                   transition-all duration-500 rounded-2xl"
      >
        <CardHeader className="pb-4">
          <CardTitle
            className="text-2xl font-semibold 
                       bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 
                       bg-clip-text text-transparent"
          >
            Get in Touch
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 text-gray-300">
          <p className="leading-relaxed">
            Have a project in mind, or just want to say hello? I’d love to hear from you.
            You can reach out through any of the channels below.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="text-purple-400" />
              <span>kim.iver17@gmail.com</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="text-cyan-400" />
              <span>+63 915 653 3561</span>
            </div>

            <div className="flex items-center gap-3">
              <Facebook className="text-purple-400" />
              <a
                href="https://www.facebook.com/azmert17"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition-colors"
              >
                facebook.com/azmert17
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Instagram className="text-pink-400" />
              <a
                href="https://www.instagram.com/iver_kim17/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition-colors"
              >
                instagram.com/iver_kim17
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Github className="text-cyan-400" />
              <a
                href="https://github.com/IverKim17"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition-colors"
              >
                github.com/IverKim17
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

export default Contact