import { useState, type FormEvent } from "react";
import "./Footer.scss";

interface FormState {
  name: string;
  email: string;
  message: string;
  botcheck: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  message: "",
  botcheck: "",
};

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // حماية بسيطة ضد البوتات
    if (form.botcheck) return;

    if (!form.name.trim() || !form.email.trim()) return;

    // هنا تقدر تربطه بـ Formspree / EmailJS / API الخاص بيك
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <footer id="footer" className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          {/* العمود الأيسر */}
          <div className="site-footer__info">
            <h3 className="site-footer__heading">
              Got a Project?
              <br />
              Let's Talk!
            </h3>

            <p className="site-footer__copy">
              Available for freelance projects and full-stack web engineering
              roles using React, TypeScript, and .NET Core.
            </p>

            <a
              href="mailto:khaledbahr213@gmail.com"
              className="site-footer__email"
            >
              <span>khaledbahr213@gmail.com</span>
              <span aria-hidden="true">→</span>
            </a>

            <div className="site-footer__socials" aria-label="Social links">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn social-btn--github"
                aria-label="GitHub"
              >
                GH
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn social-btn--linkedin"
                aria-label="LinkedIn"
              >
                IN
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn social-btn--x"
                aria-label="X"
              >
                X
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn social-btn--instagram"
                aria-label="Instagram"
              >
                IG
              </a>
            </div>
          </div>

          {/* العمود الأيمن: فورم تقدير المشروع */}
          <div className="site-footer__form-col">
            <h3 className="site-footer__heading">Estimate your Project?</h3>

            {submitted ? (
              <div className="site-footer__success" role="status">
                Thanks! Your inquiry has been noted. You can also email me
                directly at <strong>khaledbahr213@gmail.com</strong>.
              </div>
            ) : (
              <form
                className="estimate-form"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="estimate-form__group">
                  <label htmlFor="enquiry-name">What is Your Name:</label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                  />
                </div>

                <div className="estimate-form__group">
                  <label htmlFor="enquiry-email">
                    Your Email Address Please:
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                </div>

                <div className="estimate-form__group">
                  <label htmlFor="enquiry-message">
                    Tell more about your Project:
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                  />
                </div>

                {/* حقل مخفي لتقليل سبام البوتات */}
                <input
                  type="text"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  className="estimate-form__honeypot"
                  value={form.botcheck}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, botcheck: e.target.value }))
                  }
                />

                <button
                  type="submit"
                  className="estimate-form__submit"
                  aria-label="Send project enquiry"
                >
                  →
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {currentYear} All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
