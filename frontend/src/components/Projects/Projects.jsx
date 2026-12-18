import projects from "../../config/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#d9edff] px-6 py-24 dark:bg-gray-950"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
            Projects
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 dark:text-white sm:text-4xl">
            Projects I&apos;ve Built
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-700 dark:text-gray-400 sm:text-lg">
            Practical applications built to strengthen my full-stack
            development experience and solve real-world workflow requirements.
          </p>
        </div>

        {/* Projects */}
        <div className="mt-12 space-y-8">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-blue-200 bg-white/80 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-white hover:shadow-xl hover:shadow-blue-700/15 dark:border-gray-800 dark:bg-gray-900/80 dark:hover:border-blue-700 dark:hover:bg-gray-900 dark:hover:shadow-blue-500/10"
            >
              <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                {/* Project Information */}
                <div className="p-8 sm:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-bold text-gray-950 transition-colors duration-300 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400 sm:text-3xl">
                      {project.title}
                    </h3>

                    {project.featured && (
                      <span className="rounded-full bg-blue-700 px-3 py-1 text-xs font-semibold text-white transition-colors duration-200 group-hover:bg-blue-800 dark:bg-blue-600 dark:group-hover:bg-blue-500">
                        Featured Project
                      </span>
                    )}
                  </div>

                  <p className="mt-5 leading-8 text-gray-600 dark:text-gray-400">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-7">
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-900 dark:text-white">
                      Technologies
                    </h4>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="cursor-default rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-800 hover:shadow-sm dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  {(project.liveUrl || project.githubUrl) && (
                    <div className="mt-8 flex flex-wrap gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-700/25 active:translate-y-0 dark:bg-blue-600 dark:hover:bg-blue-500 dark:hover:shadow-blue-500/20"
                        >
                          Live Project
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center rounded-lg border border-blue-300 bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-800 transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-900 hover:shadow-md active:translate-y-0 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Project Features */}
                <div className="border-t border-blue-100 bg-blue-50/70 p-8 sm:p-10 lg:border-l lg:border-t-0 dark:border-gray-800 dark:bg-gray-950/60">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-blue-800 dark:text-blue-400">
                    Key Features
                  </h4>

                  <ul className="mt-5 space-y-4">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-gray-600 dark:text-gray-400"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-500"
                          aria-hidden="true"
                        />

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;