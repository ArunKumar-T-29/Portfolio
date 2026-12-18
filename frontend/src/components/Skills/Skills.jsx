import skills from "../../config/skills";

const skillCategories = [
  {
    key: "frontend",
    title: "Frontend Development",
    description: "Building responsive and user-friendly interfaces.",
  },
  {
    key: "backend",
    title: "Backend Development",
    description: "Developing APIs and server-side application logic.",
  },
  {
    key: "database",
    title: "Database",
    description: "Working with document databases and data modeling.",
  },
  {
    key: "authentication",
    title: "Authentication & Security",
    description: "Implementing authentication and password security.",
  },
  {
    key: "tools",
    title: "Tools & Workflow",
    description:
      "Development tools used for building and maintaining projects.",
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#cfe8ff] px-6 py-24 dark:bg-gray-950"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
            Skills
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 dark:text-white sm:text-4xl">
            Technologies I Work With
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-700 dark:text-gray-400 sm:text-lg">
            A practical technology stack focused on building modern,
            maintainable full-stack web applications.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const categorySkills = skills[category.key] || [];

            return (
              <div
                key={category.key}
                className="group rounded-2xl border border-blue-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:bg-white hover:shadow-xl hover:shadow-blue-700/15 dark:border-gray-800 dark:bg-gray-900/80 dark:hover:border-blue-700 dark:hover:bg-gray-900 dark:hover:shadow-blue-500/10"
              >
                {/* Category Accent */}

                <h3 className="text-lg font-semibold text-gray-900 transition-colors duration-300 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {category.description}
                </p>

                {/* Technology Pills */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <span
                      key={skill}
                      className="cursor-default rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-800 hover:shadow-sm dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;