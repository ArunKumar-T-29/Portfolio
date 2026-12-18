import profile from "../../config/profile";

function About() {
  return (
    <section
      id="about"
      className="bg-[#d9edff] px-6 py-24 dark:bg-gray-950"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Introduction */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
            About Me
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 dark:text-white sm:text-4xl">
            From Mathematics to Software Development
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-700 dark:text-gray-400 sm:text-lg">
            {profile.about}
          </p>
        </div>

        {/* Highlight Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Analytical Thinking */}
          <div className="group rounded-2xl border border-blue-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:bg-white hover:shadow-xl hover:shadow-blue-700/15 dark:border-gray-800 dark:bg-gray-900/80 dark:hover:border-blue-700 dark:hover:bg-gray-900 dark:hover:shadow-blue-500/10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition-all duration-300 group-hover:bg-blue-700 group-hover:text-white dark:bg-blue-950 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white">
              <span className="text-xl font-bold">01</span>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 transition-colors duration-300 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
              Analytical Thinking
            </h3>

            <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
              A strong foundation in Mathematics has developed structured
              thinking, logical reasoning, and a problem-solving approach.
            </p>
          </div>

          {/* Leadership & Communication */}
          <div className="group rounded-2xl border border-blue-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:bg-white hover:shadow-xl hover:shadow-blue-700/15 dark:border-gray-800 dark:bg-gray-900/80 dark:hover:border-blue-700 dark:hover:bg-gray-900 dark:hover:shadow-blue-500/10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition-all duration-300 group-hover:bg-blue-700 group-hover:text-white dark:bg-blue-950 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white">
              <span className="text-xl font-bold">02</span>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 transition-colors duration-300 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
              Leadership & Communication
            </h3>

            <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
              Teaching and academic leadership experience strengthened
              communication, mentoring, coordination, and decision-making
              skills.
            </p>
          </div>

          {/* Continuous Learning */}
          <div className="group rounded-2xl border border-blue-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:bg-white hover:shadow-xl hover:shadow-blue-700/15 dark:border-gray-800 dark:bg-gray-900/80 dark:hover:border-blue-700 dark:hover:bg-gray-900 dark:hover:shadow-blue-500/10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition-all duration-300 group-hover:bg-blue-700 group-hover:text-white dark:bg-blue-950 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white">
              <span className="text-xl font-bold">03</span>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 transition-colors duration-300 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
              Continuous Learning
            </h3>

            <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
              Currently focused on building practical full-stack applications
              and continuously improving software development skills.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;