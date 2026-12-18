import experience from "../../config/experience";

function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#d9edff] px-6 py-24 dark:bg-gray-950"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
            Experience
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 dark:text-white sm:text-4xl">
            Professional Experience
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-700 dark:text-gray-400 sm:text-lg">
            Experience in teaching, academic leadership, mentoring, and
            organizational coordination that shaped my approach to
            problem-solving and continuous learning.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative mt-12">
          {/* Timeline Line */}
          <div
            className="absolute left-3 top-2 hidden h-[calc(100%-0.5rem)] w-px bg-blue-200 sm:block dark:bg-blue-900"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {experience.map((item) => (
              <article
                key={item.id}
                className="relative sm:pl-12"
              >
                {/* Timeline Marker */}
                <span
                  className="absolute left-0 top-2 hidden h-7 w-7 rounded-full border-4 border-[#d9edff] bg-blue-700 shadow-sm sm:block dark:border-gray-950 dark:bg-blue-600"
                  aria-hidden="true"
                />

                <div className="group rounded-2xl border border-blue-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:bg-white hover:shadow-xl hover:shadow-blue-700/15 dark:border-gray-800 dark:bg-gray-900/80 dark:hover:border-blue-700 dark:hover:bg-gray-900 dark:hover:shadow-blue-500/10">
                  {/* Header */}
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-950 transition-colors duration-300 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400 sm:text-2xl">
                        {item.role}
                      </h3>

                      <p className="mt-2 text-base font-semibold text-gray-700 dark:text-gray-300">
                        {item.organization}
                      </p>
                    </div>

                    <div className="shrink-0 lg:text-right">
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-200">
                        {item.startDate} — {item.endDate}
                      </p>

                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
                        {item.duration}
                      </p>
                    </div>
                  </div>

                  {/* Meta Information */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-800 hover:shadow-sm dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200">
                      {item.employmentType}
                    </span>

                    <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-800 hover:shadow-sm dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200">
                      {item.workMode}
                    </span>

                    <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-800 hover:shadow-sm dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200">
                      {item.location}
                    </span>
                  </div>

                  {/* Responsibilities */}
                  <ul className="mt-6 space-y-4">
                    {item.responsibilities.map((responsibility) => (
                      <li
                        key={responsibility}
                        className="flex items-start gap-3 text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base"
                      >
                        <span
                          className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-500"
                          aria-hidden="true"
                        />

                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;