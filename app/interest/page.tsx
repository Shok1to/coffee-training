import Link from "next/link"

const courses = [
  { id: 1, title: "Barista Training for Café & Restaurant" },
  { id: 2, title: "Latte Art Fun Workshop" },
  { id: 3, title: "Coffee Roasting" },
]

export default async function InterestPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string | string[] }>
}) {
  const { course } = await searchParams
  const selected =
    typeof course === "string"
      ? courses.find((c) => String(c.id) === course)
      : undefined

  const inputClasses =
    "w-full rounded-md border border-gray-700 bg-gray-800 p-3 text-white placeholder-gray-500 focus:border-amber-400 focus:outline-none"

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
        <div className="container mx-auto px-4 py-12">
          <div className="mb-8 flex items-center gap-2">
            <Link href="/" className="text-amber-400 hover:underline">
              Home
            </Link>
            <span className="text-gray-600">/</span>
            <span className="text-gray-400">Training Waitlist</span>
          </div>

          <div className="max-w-2xl">
            <h1 className="mb-6 text-3xl font-bold text-white">
              Join the Training Waitlist
            </h1>
            <p className="mb-4 text-gray-400">
              I'm not running any training right now. If you'd be interested,
              choose a training and leave your email, so I can see how many
              people would like it.
            </p>
            <p className="mb-8 text-gray-400">
              This is not a booking, and there are no dates or prices.
            </p>

            <form
              action="https://formsubmit.co/17812770220e61a4882f4fa4a42fc8e2"
              method="POST"
              className="space-y-6"
            >
              {/* Honeypot: hidden from people, filled in by bots */}
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: "none" }}
              />
              <input
                type="hidden"
                name="_subject"
                value="Training waitlist sign-up"
              />
              <input
                type="hidden"
                name="_next"
                value="https://shokolatte.ca/interest/thank-you"
              />

              <div>
                <label
                  htmlFor="training"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Which training?
                </label>
                <select
                  id="training"
                  name="training"
                  required
                  defaultValue={selected ? selected.title : ""}
                  className={inputClasses}
                >
                  <option value="" disabled>
                    Choose a training
                  </option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                  <option value="Not sure yet, or more than one">
                    Not sure yet, or more than one
                  </option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="email"
                  className={inputClasses}
                  placeholder="Your email"
                />
              </div>
              <p className="text-sm text-gray-400">
                By signing up, you agree that Shokolatte may email you about
                coffee training. To be removed from the list at any time, use
                the{" "}
                <Link href="/#contact" className="text-amber-400 hover:underline">
                  contact form
                </Link>
                . This form is sent through FormSubmit, which keeps submissions
                for 30 days.
              </p>
              <button
                type="submit"
                className="w-full rounded-md bg-amber-400 py-3 px-4 font-semibold text-gray-900 hover:bg-amber-500"
              >
                Join the Waitlist
              </button>
            </form>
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
