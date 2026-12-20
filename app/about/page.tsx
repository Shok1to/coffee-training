import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-950 text-gray-200">
      <header className="bg-black py-6">
        <div className="container mx-auto px-4">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/Shokolatte-small.png"
              alt="Shokolatte Logo"
              className="w-[200px] mt-6 drop-shadow-md"
            />
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <div className="relative h-[40vh] w-full">
          {/* Desktop Image */}
          <img
            src="/about.png"
            alt="Coffee Beans"
            className="hidden md:block h-full w-full object-cover"
          />
          {/* Mobile Image */}
          <img
            src="/about-m.png"
            alt="Coffee Beans Mobile"
            className="block md:hidden h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-4xl font-bold uppercase tracking-wider text-white md:text-5xl">
              ABOUT US
            </h1>
          </div>
        </div>

        {/* Other page content */}
        <div className="container mx-auto px-4 py-12">
          <div className="mb-8 flex items-center gap-2">
            <Link href="/" className="text-amber-400 hover:underline">
              Home
            </Link>
            <span className="text-gray-600">/</span>
            <span className="text-gray-400">About Us</span>
          </div>

          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold text-white">My Story</h2>
              <div className="space-y-4 text-gray-400">
                <p>Shokolatte started in 2016.</p>
                <p>
                  I met my mentor while working as a barista. Without his
                  guidance, I wouldn't be where I am today. I believe that who
                  you learn from shapes your skills and passion more than how
                  long you've been making coffee.
                </p>
                <p>
                  Over the years, I've worked as a café manager, a company
                  barista trainer, and have trained countless baristas. I also
                  traveled to New Zealand to train at La Marzocco, one of the
                  world's leading espresso machine makers.
                </p>
                <p>
                  Great coffee is built on passion, precision, and the right
                  guidance, and I'm excited to share that journey with you.
                </p>
              </div>

              <h3 className="mb-4 mt-8 text-2xl font-bold text-white">
                My Mission
              </h3>
              <p className="mb-8 text-gray-400">
                My mission is simple: to pass on real-world, hands-on skills
                that help you grow with confidence, whether you're just
                starting out or refining your craft.
              </p>
            </div>

            <div className="space-y-8">
              <img
                src="/la_marzocco.jpeg"
                alt="La Marzocco espresso machine on a café counter"
                className="w-full rounded-lg object-cover shadow-lg"
              />
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <Link href="/#training">
              <Button className="bg-amber-400 text-gray-900 hover:bg-amber-500">
                Explore Our Courses
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <footer className="bg-black py-8 text-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-gray-500">
            © 2025 Shokolatte. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
