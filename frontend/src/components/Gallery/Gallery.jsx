import gallery from "../../config/gallery";

function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-[#cfe8ff] px-6 py-24 dark:bg-gray-950"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
            Gallery
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 dark:text-white sm:text-4xl">
            Moments Along the Journey
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-700 dark:text-gray-400 sm:text-lg">
            A collection of meaningful moments, experiences, and milestones
            from my professional and personal journey.
          </p>
        </div>

        {/* Gallery Cards */}
        {gallery.length > 0 && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-blue-200 bg-white/80 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:bg-white hover:shadow-xl hover:shadow-blue-700/15 dark:border-gray-800 dark:bg-gray-900/80 dark:hover:border-blue-700 dark:hover:bg-gray-900 dark:hover:shadow-blue-500/10"
              >
                {/* Photo */}
                <div className="aspect-[4/3] overflow-hidden bg-blue-50 dark:bg-gray-950">
                  <img
                    src={item.photo}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-950 transition-colors duration-300 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                    {item.title}
                  </h3>

                  {item.description && (
                    <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>
                  )}

                  {/* Optional Metadata */}
                  {(item.date || item.location || item.category) && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.date && (
                        <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 transition-all duration-200 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-800 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200">
                          {item.date}
                        </span>
                      )}

                      {item.location && (
                        <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 transition-all duration-200 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-800 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200">
                          {item.location}
                        </span>
                      )}

                      {item.category && (
                        <span className="rounded-full border border-blue-300 bg-blue-100 px-3 py-1.5 text-xs font-semibold text-blue-800 transition-all duration-200 hover:border-blue-500 hover:bg-blue-200 hover:text-blue-900 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200">
                          {item.category}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Gallery;