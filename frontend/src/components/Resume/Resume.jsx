import profile from "../../config/profile";

function Resume() {
  const hasResume = Boolean(profile.resume);

  return (
    <section
      id="resume"
      className="bg-[#d9edff] px-6 py-24 dark:bg-gray-950"
    >
      <div className="mx-auto max-w-4xl">
        <div className="group rounded-2xl border border-blue-200 bg-white/80 p-8 text-center shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-white hover:shadow-xl hover:shadow-blue-700/15 dark:border-gray-800 dark:bg-gray-900/80 dark:hover:border-blue-700 dark:hover:bg-gray-900 dark:hover:shadow-blue-500/10 sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
            Resume
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 dark:text-white sm:text-4xl">
            Want to know more about my background?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-700 dark:text-gray-400 sm:text-lg">
            View my resume for a concise overview of my education,
            professional experience, technical skills, and projects.
          </p>

          {hasResume ? (
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-700/25 active:translate-y-0 dark:bg-blue-600 dark:hover:bg-blue-500 dark:hover:shadow-blue-500/20"
              >
                View Resume
              </a>

              <a
                href={profile.resume}
                download
                className="inline-flex items-center justify-center rounded-lg border border-blue-300 bg-blue-50 px-6 py-3 text-sm font-semibold text-blue-800 transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-900 hover:shadow-md active:translate-y-0 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200"
              >
                Download Resume
              </a>
            </div>
          ) : (
            <p className="mt-8 text-sm text-gray-600 dark:text-gray-500">
              Resume will be available here soon.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Resume;