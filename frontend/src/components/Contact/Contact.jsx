import { useState } from "react";
import toast from "react-hot-toast";

import profile from "../../config/profile";
import sendContactMessage from "../../services/contactService";
import contactSchema from "../../utils/contactSchema";

function Contact() {
  const hasEmail = Boolean(profile.email);
  const hasPhone = Boolean(profile.phone);
  const hasLinkedIn = Boolean(profile.social?.linkedin);
  const hasGitHub = Boolean(profile.social?.github);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationResult = contactSchema.safeParse(formData);

    if (!validationResult.success) {
      const fieldErrors = validationResult.error.flatten().fieldErrors;

      setErrors({
        name: fieldErrors.name?.[0] || "",
        email: fieldErrors.email?.[0] || "",
        message: fieldErrors.message?.[0] || "",
      });

      const firstError =
        fieldErrors.name?.[0] ||
        fieldErrors.email?.[0] ||
        fieldErrors.message?.[0] ||
        "Please correct the highlighted fields.";

      toast.error(firstError);

      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      await sendContactMessage(validationResult.data);

      toast.success("Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        "Unable to send your message. Please try again later.";

      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#cfe8ff] px-6 py-24 dark:bg-gray-950"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
            Contact
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 dark:text-white sm:text-4xl">
            Let&apos;s Connect
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-700 dark:text-gray-400 sm:text-lg">
            Have a project, opportunity, or simply want to connect? Feel free
            to reach out.
          </p>
        </div>

        {/* Contact Content */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Contact Information */}
          <div className="group rounded-2xl border border-blue-200 bg-white/80 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:bg-white hover:shadow-xl hover:shadow-blue-700/15 dark:border-gray-800 dark:bg-gray-900/80 dark:hover:border-blue-700 dark:hover:bg-gray-900 dark:hover:shadow-blue-500/10 sm:p-10">
            <h3 className="text-xl font-bold text-gray-950 transition-colors duration-300 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
              Contact Information
            </h3>

            <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
              You can connect with me through the available contact channels
              below.
            </p>

            <div className="mt-8 space-y-5">
              {hasEmail && (
                <a
                  href={`mailto:${profile.email}`}
                  className="group/contact block rounded-xl border border-blue-200 bg-blue-50/60 p-4 transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-100 hover:shadow-sm dark:border-blue-900 dark:bg-blue-950/40 dark:hover:border-blue-700 dark:hover:bg-blue-900/50"
                >
                  <p className="text-sm font-semibold text-gray-900 transition-colors duration-200 group-hover/contact:text-blue-700 dark:text-white dark:group-hover/contact:text-blue-400">
                    Email
                  </p>

                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {profile.email}
                  </p>
                </a>
              )}

              {hasPhone && (
                <a
                  href={`tel:${profile.phone}`}
                  className="group/contact block rounded-xl border border-blue-200 bg-blue-50/60 p-4 transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-100 hover:shadow-sm dark:border-blue-900 dark:bg-blue-950/40 dark:hover:border-blue-700 dark:hover:bg-blue-900/50"
                >
                  <p className="text-sm font-semibold text-gray-900 transition-colors duration-200 group-hover/contact:text-blue-700 dark:text-white dark:group-hover/contact:text-blue-400">
                    Phone
                  </p>

                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {profile.phone}
                  </p>
                </a>
              )}

              {profile.location && (
                <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-900 dark:bg-blue-950/40">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    Location
                  </p>

                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {profile.location}
                  </p>
                </div>
              )}

              {(hasLinkedIn || hasGitHub) && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {hasLinkedIn && (
                    <a
                      href={profile.social.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-lg border border-blue-300 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-800 transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-900 hover:shadow-md active:translate-y-0 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200"
                    >
                      LinkedIn
                    </a>
                  )}

                  {hasGitHub && (
                    <a
                      href={profile.social.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-lg border border-blue-300 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-800 transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-100 hover:text-blue-900 hover:shadow-md active:translate-y-0 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:border-blue-700 dark:hover:bg-blue-900/70 dark:hover:text-blue-200"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="group rounded-2xl border border-blue-200 bg-white/80 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:bg-white hover:shadow-xl hover:shadow-blue-700/15 dark:border-gray-800 dark:bg-gray-900/80 dark:hover:border-blue-700 dark:hover:bg-gray-900 dark:hover:shadow-blue-500/10 sm:p-10">
            <h3 className="text-xl font-bold text-gray-950 transition-colors duration-300 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
              Send a Message
            </h3>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-5"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  disabled={isSubmitting}
                  className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:ring-2 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500 ${
                    errors.name
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100 dark:border-red-500 dark:focus:ring-red-900"
                      : "border-blue-200 focus:border-blue-500 focus:ring-blue-200 dark:border-gray-700 dark:focus:border-blue-600 dark:focus:ring-blue-900"
                  }`}
                />

                {errors.name && (
                  <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  disabled={isSubmitting}
                  className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:ring-2 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500 ${
                    errors.email
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100 dark:border-red-500 dark:focus:ring-red-900"
                      : "border-blue-200 focus:border-blue-500 focus:ring-blue-200 dark:border-gray-700 dark:focus:border-blue-600 dark:focus:ring-blue-900"
                  }`}
                />

                {errors.email && (
                  <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  disabled={isSubmitting}
                  className={`w-full resize-none rounded-lg border bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:ring-2 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500 ${
                    errors.message
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100 dark:border-red-500 dark:focus:ring-red-900"
                      : "border-blue-200 focus:border-blue-500 focus:ring-blue-200 dark:border-gray-700 dark:focus:border-blue-600 dark:focus:ring-blue-900"
                  }`}
                />

                {errors.message && (
                  <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-700/25 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 dark:hover:shadow-blue-500/20"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;