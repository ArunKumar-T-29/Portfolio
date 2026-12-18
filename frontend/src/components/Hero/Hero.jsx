import profile from "../../config/profile";

function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center bg-[#cfe8ff] px-6 pt-24 dark:bg-gray-950"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 py-16 lg:grid-cols-2 lg:gap-20">
        {/* Hero Image */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="w-full max-w-sm">
            <div className="overflow-hidden rounded-2xl border border-blue-200 bg-white/70 p-1 shadow-sm dark:border-gray-700 dark:bg-gray-900">
              <img
                src={profile.heroImage}
                alt={`${profile.name} professional portrait`}
                className="aspect-[4/5] w-full rounded-xl object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="order-2 max-w-3xl lg:order-1">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
            Hello, I&apos;m
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-gray-950 dark:text-white sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-gray-700 dark:text-gray-300 sm:text-3xl">
            {profile.role}
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 dark:text-gray-400 sm:text-lg">
            {profile.shortBio}
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-700/25 active:translate-y-0 dark:bg-blue-600 dark:hover:bg-blue-500 dark:hover:shadow-blue-500/20"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-700/25 active:translate-y-0 dark:bg-blue-600 dark:hover:bg-blue-500 dark:hover:shadow-blue-500/20"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;