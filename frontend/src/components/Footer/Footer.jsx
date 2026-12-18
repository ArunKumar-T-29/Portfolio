import profile from "../../config/profile";

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Gallery", href: "#gallery" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  const hasLinkedIn = Boolean(profile.social?.linkedin);
  const hasGitHub = Boolean(profile.social?.github);

  return (
    <footer className="border-t border-blue-900 bg-blue-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="#home"
              className="text-xl font-bold tracking-tight text-white transition-colors duration-200 hover:text-blue-300"
            >
              {profile.name}
            </a>

            <p className="mt-3 text-sm leading-6 text-blue-200">
              {profile.role}
            </p>

            <p className="mt-3 text-sm leading-6 text-blue-300">
              Building practical and user-focused full-stack web applications.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-sm font-semibold text-white">Quick Links</h2>

            <nav className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 md:grid-cols-2">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-blue-200 transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-blue-900 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm text-blue-300">
              © {currentYear} {profile.name}. All rights reserved.
            </p>

            <p className="text-xs leading-6 text-blue-400">
              Built by Arunkumar T · JavaScript · React.js · Tailwind CSS ·
              Developed with AI-assisted guidance
            </p>
          </div>

          {(hasLinkedIn || hasGitHub) && (
            <div className="flex items-center gap-4">
              {hasLinkedIn && (
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-blue-200 transition-colors duration-200 hover:text-white"
                >
                  LinkedIn
                </a>
              )}

              {hasGitHub && (
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-blue-200 transition-colors duration-200 hover:text-white"
                >
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}

export default Footer;