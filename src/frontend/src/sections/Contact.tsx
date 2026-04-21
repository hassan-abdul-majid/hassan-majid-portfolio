import { type FormEvent, useState } from "react";
import { Button } from "../components/Button";
import { SectionWrapper } from "../components/SectionWrapper";
import { useLanguage } from "../context/LanguageContext";

const GitHubIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
    aria-hidden="true"
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const TwitterIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const EmailIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className="w-5 h-5"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
    />
  </svg>
);

const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    className="w-6 h-6"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const socials = [
  {
    icon: <GitHubIcon />,
    label: "GitHub",
    href: "https://github.com/hassanmajid",
    handle: "github.com/hassanmajid",
    color: "var(--color-glow,#38bdf8)",
  },
  {
    icon: <LinkedInIcon />,
    label: "LinkedIn",
    href: "https://linkedin.com/in/hassanmajid",
    handle: "linkedin.com/in/hassanmajid",
    color: "var(--color-glow,#38bdf8)",
  },
  {
    icon: <TwitterIcon />,
    label: "Twitter / X",
    href: "https://twitter.com/hassanmajid",
    handle: "@hassanmajid",
    color: "var(--color-glow,#38bdf8)",
  },
  {
    icon: <EmailIcon />,
    label: "Email",
    href: "mailto:hassan@example.com",
    handle: "hassan@example.com",
    color: "var(--color-accent,#22c55e)",
  },
];

export default function Contact() {
  const { t } = useLanguage();

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <SectionWrapper
      id="contact"
      className="bg-[#0a0f1e] relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 left-0 w-80 h-80 bg-[var(--color-accent,#22c55e)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[var(--color-glow,#38bdf8)]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block text-[var(--color-accent,#22c55e)] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Contact
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#e2e8f0] mb-4">
            {t("contact.title")}
          </h2>
          <p className="text-[#94a3b8] text-lg max-w-2xl mx-auto">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Form */}
          <div data-aos="fade-right">
            {submitted ? (
              <output
                data-ocid="contact.success_state"
                className="h-full flex flex-col items-center justify-center gap-4 p-10 rounded-2xl border border-[var(--color-accent,#22c55e)]/30 bg-[var(--color-accent,#22c55e)]/5 backdrop-blur-xl text-center"
                aria-live="polite"
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-[var(--color-accent,#22c55e)]/20 text-[var(--color-accent,#22c55e)]">
                  <CheckIcon />
                </div>
                <h3 className="text-2xl font-display font-bold text-[#e2e8f0]">
                  Message Sent!
                </h3>
                <p className="text-[#94a3b8]">{t("contact.success_msg")}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", message: "" });
                  }}
                  className="mt-2 text-sm text-[var(--color-glow,#38bdf8)] hover:underline transition-smooth"
                  data-ocid="contact.secondary_button"
                >
                  Send another message
                </button>
              </output>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5 p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
                data-ocid="contact.form"
                aria-label="Contact form"
              >
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-[#94a3b8]"
                  >
                    {t("contact.name_label")}{" "}
                    <span className="text-[var(--color-accent,#22c55e)]">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    aria-required="true"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    placeholder="Hassan Majid"
                    data-ocid="contact.input"
                    className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-[#e2e8f0] placeholder:text-[#475569]
                               focus:outline-none focus:border-[var(--color-accent,#22c55e)]/50 focus:ring-1 focus:ring-[var(--color-accent,#22c55e)]/30
                               transition-all duration-300 text-sm"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-medium text-[#94a3b8]"
                  >
                    {t("contact.email_label")}{" "}
                    <span className="text-[var(--color-accent,#22c55e)]">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    aria-required="true"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    data-ocid="contact.input"
                    className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-[#e2e8f0] placeholder:text-[#475569]
                               focus:outline-none focus:border-[var(--color-accent,#22c55e)]/50 focus:ring-1 focus:ring-[var(--color-accent,#22c55e)]/30
                               transition-all duration-300 text-sm"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-[#94a3b8]"
                  >
                    {t("contact.message_label")}{" "}
                    <span className="text-[var(--color-accent,#22c55e)]">
                      *
                    </span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    aria-required="true"
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    placeholder="Tell me about your project..."
                    data-ocid="contact.textarea"
                    className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-[#e2e8f0] placeholder:text-[#475569]
                               focus:outline-none focus:border-[var(--color-accent,#22c55e)]/50 focus:ring-1 focus:ring-[var(--color-accent,#22c55e)]/30
                               transition-all duration-300 text-sm resize-none"
                  />
                </div>

                {/* Submit */}
                <Button
                  variant="primary"
                  ariaLabel={t("contact.submit")}
                  disabled={
                    loading || !form.name || !form.email || !form.message
                  }
                  onClick={() => {}}
                  className="w-full justify-center"
                  data-ocid="contact.submit_button"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg
                        className="animate-spin w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Sending…
                    </span>
                  ) : (
                    t("contact.submit")
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Social Links */}
          <div data-aos="fade-left" className="flex flex-col gap-5">
            <div className="p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl h-full flex flex-col gap-6">
              <div>
                <h3 className="text-xl font-display font-bold text-[#e2e8f0] mb-1">
                  {t("footer.connect")}
                </h3>
                <p className="text-[#64748b] text-sm">
                  Follow along or reach out directly on any platform.
                </p>
              </div>

              <div
                className="flex flex-col gap-3"
                data-ocid="contact.social.list"
              >
                {socials.map((s, i) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={`${s.label}: ${s.handle}`}
                    data-ocid={`contact.social.item.${i + 1}`}
                    className="group flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5
                               hover:border-white/20 hover:bg-white/10 transition-all duration-300"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                      style={{
                        backgroundColor: `${s.color}18`,
                        color: s.color,
                      }}
                    >
                      {s.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#e2e8f0]">
                        {s.label}
                      </p>
                      <p className="text-xs text-[#64748b] truncate">
                        {s.handle}
                      </p>
                    </div>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      className="w-4 h-4 ms-auto text-[#334155] group-hover:text-[#94a3b8] transition-colors duration-300 flex-shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 8h10M9 4l4 4-4 4"
                      />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
