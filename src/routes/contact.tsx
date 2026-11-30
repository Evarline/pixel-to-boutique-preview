import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { PageIntro } from "@/components/brand-site/page-intro";
import { SocialLinks } from "@/components/brand-site/social-links";
import { contact } from "@/data/contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | LIONS LANE" },
      { name: "description", content: "Get in touch with Lions Lane." },
      { property: "og:title", content: "Contact | LIONS LANE" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Contact,
});

const field =
  "w-full border-b border-foreground/25 bg-transparent py-3 text-base outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-foreground";

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true); // demo only: nothing is transmitted
  };

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title={
          <>
            Say <span className="italic text-cognac">hello.</span>
          </>
        }
      />
      <section className="mx-auto grid max-w-content gap-16 px-(--spacing-page) pb-(--spacing-section) md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="eyebrow">Details</h2>
          <ul className="mt-6 space-y-3 text-sm text-foreground/80">
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-cognac">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className="hover:text-cognac">
                {contact.phone}
              </a>
            </li>
            <li>{contact.location}</li>
          </ul>
          <h2 className="eyebrow mt-10">Follow</h2>
          <SocialLinks className="mt-4" />
        </div>
        <div className="md:col-span-7 md:col-start-6">
          {sent ? (
            <p role="status" className="font-display text-4xl leading-tight">
              Thank you. This is a demo form, so your message was not sent.
            </p>
          ) : (
            <form onSubmit={submit} className="space-y-10">
              <div>
                <label htmlFor="c-name" className="eyebrow">
                  Name
                </label>
                <input id="c-name" name="name" required autoComplete="name" className={field} />
              </div>
              <div>
                <label htmlFor="c-email" className="eyebrow">
                  Email
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="c-msg" className="eyebrow">
                  Message
                </label>
                <textarea id="c-msg" name="message" rows={4} required className={field} />
              </div>
              <button
                type="submit"
                className="eyebrow bg-primary px-10 py-5 text-primary-foreground transition-colors hover:bg-cognac"
              >
                Send message
              </button>
              <p className="text-xs text-muted-foreground">
                Demonstration only — submissions are not sent anywhere.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
