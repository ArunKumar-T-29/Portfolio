import education from "../../config/education";

function Education() {
  return (
    <section
      id="education"
      className="bg-[#cfe8ff] px-6 py-24 dark:bg-gray-950"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
            Education
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 dark:text-white sm:text-4xl">
            Academic Background
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-700 dark:text-gray-400 sm:text-lg">
            Academic qualifications in Mathematics and Education that provide
            the foundation for my analytical thinking, communication, and
            problem-solving approach.
          </p>
        </div>

        {/* Education List */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {education.map((item) => (
            <article
              key={item.id}
              className="group rounded-2xl border border-blue-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:bg-white hover:shadow-xl hover:shadow-blue-700/15 dark:border-gray-800 dark:bg-gray-900/80 dark:hover:border-blue-700 dark:hover:bg-gray-900 dark:hover:shadow-blue-500/10 sm:p-8"
            >
              {/* Degree & Year */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-950 transition-colors duration-300 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400 sm:text-2xl">
                    {item.degree}
                  </h3>

                  <p className="mt-2 font-semibold text-gray-700 dark:text-gray-300">
                    {item.institution}
                  </p>
                </div>

                <span className="w-fit shrink-0 rounded-full bg-blue-700 px-3 py-1.5 text-sm font-semibold text-white transition-all duration-200 group-hover:bg-blue-800 dark:bg-blue-600 dark:group-hover:bg-blue-500">
                  {item.year}
                </span>
              </div>

              {/* University / Board */}
              <div className="mt-5">
                <p className="text-sm font-medium text-blue-800 dark:text-blue-400">
                  University / Board
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-700 dark:text-gray-400">
                  {item.university}
                </p>
              </div>

              {/* Details */}
              <div className="mt-5 flex flex-wrap gap-3">
                <span className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-800 hover:shadow-sm dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200">
                  {item.location}
                </span>

                {item.mode && (
                  <span className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-800 hover:shadow-sm dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200">
                    {item.mode}
                  </span>
                )}

                <span className="rounded-lg border border-blue-300 bg-blue-100 px-3 py-2 text-sm font-semibold text-blue-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-200 hover:text-blue-900 hover:shadow-sm dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200">
                  {item.percentage}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;