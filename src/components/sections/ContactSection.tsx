"use client";

import { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, GitBranch, Mail, Send } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PORTFOLIO_IDENTITY } from "@/data/profile";

type FieldName = "name" | "email" | "message";

const COLLABORATION_OPTIONS = [
  "Remote Engineering Role",
  "AI / Automation Workflow",
  "Technical Docs / EdTech",
  "Private Demo Request",
] as const;

function validateField(field: FieldName, value: string): string {
  const trimmed = value.trim();
  if (field === "name") {
    if (!trimmed) return "Please enter your name.";
    if (trimmed.length < 2) return "Enter at least 2 characters for your name.";
    return "";
  }
  if (field === "email") {
    if (!trimmed) return "Please enter your reply email address.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      return "Enter an email address in the format you@example.com.";
    }
    return "";
  }
  if (!trimmed) return "Please describe your scope, timeline, or question.";
  if (trimmed.length < 15) {
    return "Add a brief note (at least 15 characters) so I know how to help.";
  }
  return "";
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(COLLABORATION_OPTIONS[0]);
  const [message, setMessage] = useState("");

  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [submittedAttempt, setSubmittedAttempt] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [draftMailto, setDraftMailto] = useState<string | null>(null);
  const [draftCopied, setDraftCopied] = useState(false);

  const errorSummaryRef = useRef<HTMLDivElement | null>(null);
  const successRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const errors: Record<FieldName, string> = {
    name: validateField("name", name),
    email: validateField("email", email),
    message: validateField("message", message),
  };

  const showError: Record<FieldName, boolean> = {
    name: (touched.name || submittedAttempt) && Boolean(errors.name),
    email: (touched.email || submittedAttempt) && Boolean(errors.email),
    message: (touched.message || submittedAttempt) && Boolean(errors.message),
  };

  const activeErrorItems = (["name", "email", "message"] as FieldName[])
    .filter((key) => showError[key])
    .map((key) => ({
      field: key,
      id: `inquiry-${key}`,
      message: errors[key],
    }));

  function handleBlur(field: FieldName) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const value = field === "name" ? name : field === "email" ? email : message;
    const err = validateField(field, value);
    if (err) {
      setLiveAnnouncement(`${field}: ${err}`);
    } else {
      setLiveAnnouncement("");
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedAttempt(true);
    setDraftCopied(false);

    const invalidFields = (["name", "email", "message"] as FieldName[]).filter(
      (field) => Boolean(errors[field]),
    );

    if (invalidFields.length > 0) {
      setDraftMailto(null);
      if (invalidFields.length === 1) {
        const target = invalidFields[0];
        const refMap = {
          name: nameRef,
          email: emailRef,
          message: messageRef,
        };
        refMap[target].current?.focus();
        setLiveAnnouncement(`Form error: ${errors[target]}`);
      } else {
        setLiveAnnouncement(
          `${invalidFields.length} fields need attention. Focus moved to the error summary.`,
        );
        window.setTimeout(() => {
          errorSummaryRef.current?.focus();
        }, 0);
      }
      return;
    }

    const subject = `[devp4nda Portfolio] ${topic} — ${name.trim()}`;
    const body = [
      `Name: ${name.trim()}`,
      `Reply Email: ${email.trim()}`,
      `Topic: ${topic}`,
      "",
      message.trim(),
    ].join("\n");

    const href = `mailto:${PORTFOLIO_IDENTITY.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setDraftMailto(href);
    setLiveAnnouncement(
      "Message draft prepared. Choose Open email app or Copy message below.",
    );
    window.setTimeout(() => {
      successRef.current?.focus();
    }, 0);
  }

  async function handleCopyFormattedDraft() {
    const text = `To: ${PORTFOLIO_IDENTITY.email}\nSubject: [devp4nda Portfolio] ${topic} — ${name.trim()}\n\nName: ${name.trim()}\nReply Email: ${email.trim()}\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setDraftCopied(true);
      setLiveAnnouncement("Formatted inquiry message copied to clipboard.");
    } catch {
      setLiveAnnouncement(
        `Clipboard unavailable. Send directly to ${PORTFOLIO_IDENTITY.email}.`,
      );
    }
  }

  function handleReset() {
    setName("");
    setEmail("");
    setTopic(COLLABORATION_OPTIONS[0]);
    setMessage("");
    setTouched({ name: false, email: false, message: false });
    setSubmittedAttempt(false);
    setDraftMailto(null);
    setDraftCopied(false);
    setLiveAnnouncement("Inquiry form reset.");
    nameRef.current?.focus();
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeader
          id="contact-heading"
          index="SEC. 06 — AVAILABILITY & CONTACT"
          title="Get in touch"
          lead={PORTFOLIO_IDENTITY.availability}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-5 lg:col-span-5">
            <div
              className="border p-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <p
                className="mb-2 font-mono text-xs font-semibold tracking-wider uppercase"
                style={{ color: "var(--accent-ink)" }}
              >
                Primary Contact
              </p>
              <p
                className="mb-4 break-all font-mono text-base font-semibold"
                style={{ color: "var(--ink-primary)" }}
              >
                {PORTFOLIO_IDENTITY.email}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <a
                  href={`mailto:${PORTFOLIO_IDENTITY.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 px-4 py-2 text-sm font-semibold transition-colors"
                  style={{
                    backgroundColor: "var(--accent-solid)",
                    color: "var(--accent-on-solid)",
                  }}
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Email directly</span>
                </a>
                <CopyEmailButton email={PORTFOLIO_IDENTITY.email} />
              </div>
            </div>

            <div
              className="border p-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <p
                className="mb-2 font-mono text-xs font-semibold tracking-wider uppercase"
                style={{ color: "var(--accent-ink)" }}
              >
                GitHub & Private Walkthroughs
              </p>
              <a
                href={PORTFOLIO_IDENTITY.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mb-3 inline-flex min-h-[44px] items-center gap-2 font-mono text-sm font-semibold hover:underline"
                style={{ color: "var(--ink-primary)" }}
              >
                <GitBranch className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>github.com/{PORTFOLIO_IDENTITY.githubHandle}</span>
              </a>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                Flagship source code and the PhotoGrade 9:16 demo video are private by default. Request access or a scoped code walkthrough for hiring or technical evaluation.
              </p>
            </div>
          </div>

          {/* Accessible Inquiry Composer */}
          <div
            className="border p-6 sm:p-8 lg:col-span-7"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
            }}
          >
            <h3
              id="contact-form-heading"
              className="mb-1 text-xl font-semibold"
              style={{ color: "var(--ink-primary)" }}
            >
              Compose an inquiry draft
            </h3>
            <p className="mb-6 text-sm" style={{ color: "var(--ink-secondary)" }}>
              No hidden server tracking—validating your details locally builds a clean email draft ready for your mail client or clipboard.
            </p>

            {/* Single polite live region for screen-reader announcements */}
            <div aria-live="polite" className="visually-hidden">
              {liveAnnouncement}
            </div>

            {submittedAttempt && activeErrorItems.length > 1 ? (
              <div
                ref={errorSummaryRef}
                tabIndex={-1}
                role="region"
                aria-labelledby="error-summary-title"
                className="mb-6 border p-4"
                style={{
                  backgroundColor: "var(--danger-bg)",
                  borderColor: "var(--danger-border)",
                  color: "var(--danger-ink)",
                }}
              >
                <h4
                  id="error-summary-title"
                  className="mb-2 flex items-center gap-2 text-sm font-semibold"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Please fix the following before preparing your draft:</span>
                </h4>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {activeErrorItems.map((item) => (
                    <li key={item.field}>
                      <a href={`#${item.id}`} className="underline">
                        {item.message}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {draftMailto ? (
              <div
                ref={successRef}
                tabIndex={-1}
                role="status"
                className="mb-6 border p-5"
                style={{
                  backgroundColor: "var(--success-bg)",
                  borderColor: "var(--success-border)",
                  color: "var(--ink-primary)",
                }}
              >
                <p
                  className="mb-2 flex items-center gap-2 text-sm font-semibold"
                  style={{ color: "var(--success-ink)" }}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Inquiry draft ready to send</span>
                </p>
                <p className="mb-4 text-sm" style={{ color: "var(--ink-secondary)" }}>
                  Open your default email client with the pre-filled message, or copy the formatted draft to send manually to{" "}
                  <span className="font-mono">{PORTFOLIO_IDENTITY.email}</span>.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={draftMailto}
                    className="inline-flex min-h-[44px] items-center gap-2 px-4 py-2 text-sm font-semibold"
                    style={{
                      backgroundColor: "var(--accent-solid)",
                      color: "var(--accent-on-solid)",
                    }}
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Open draft in email app</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyFormattedDraft}
                    className="inline-flex min-h-[44px] cursor-pointer items-center border px-4 py-2 text-sm font-medium"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-strong)",
                      color: "var(--ink-primary)",
                    }}
                  >
                    {draftCopied ? "Draft copied" : "Copy formatted draft"}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] cursor-pointer items-center border px-4 py-2 text-sm font-medium"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--ink-secondary)",
                    }}
                  >
                    Reset form
                  </button>
                </div>
              </div>
            ) : null}

            <form
              noValidate
              onSubmit={handleSubmit}
              aria-labelledby="contact-form-heading"
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="mb-1 block text-sm font-medium"
                  style={{ color: "var(--ink-primary)" }}
                >
                  Your name <span aria-hidden="true">*</span>
                </label>
                <span
                  id="inquiry-name-hint"
                  className="mb-2 block text-xs"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Your name or organization contact.
                </span>
                <input
                  ref={nameRef}
                  id="inquiry-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => handleBlur("name")}
                  aria-invalid={showError.name ? "true" : "false"}
                  aria-describedby={
                    showError.name
                      ? "inquiry-name-hint inquiry-name-error"
                      : "inquiry-name-hint"
                  }
                  placeholder="Alex Rivera"
                  className="field-control w-full px-3.5 py-2.5"
                />
                {showError.name ? (
                  <p
                    id="inquiry-name-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium"
                    style={{ color: "var(--danger-ink)" }}
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="mb-1 block text-sm font-medium"
                  style={{ color: "var(--ink-primary)" }}
                >
                  Reply email <span aria-hidden="true">*</span>
                </label>
                <span
                  id="inquiry-email-hint"
                  className="mb-2 block text-xs"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Format: you@example.com
                </span>
                <input
                  ref={emailRef}
                  id="inquiry-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => handleBlur("email")}
                  aria-invalid={showError.email ? "true" : "false"}
                  aria-describedby={
                    showError.email
                      ? "inquiry-email-hint inquiry-email-error"
                      : "inquiry-email-hint"
                  }
                  placeholder="you@example.com"
                  className="field-control w-full px-3.5 py-2.5"
                />
                {showError.email ? (
                  <p
                    id="inquiry-email-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium"
                    style={{ color: "var(--danger-ink)" }}
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                ) : null}
              </div>

              <fieldset>
                <legend
                  className="mb-2 text-sm font-medium"
                  style={{ color: "var(--ink-primary)" }}
                >
                  Collaboration type
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {COLLABORATION_OPTIONS.map((option) => {
                    const checked = topic === option;
                    return (
                      <label
                        key={option}
                        className="flex min-h-[48px] cursor-pointer items-center gap-3 border px-3.5 py-2 text-sm transition-colors"
                        style={{
                          backgroundColor: checked
                            ? "var(--accent-soft)"
                            : "var(--bg-canvas)",
                          borderColor: checked
                            ? "var(--accent-ink)"
                            : "var(--border-subtle)",
                          color: "var(--ink-primary)",
                        }}
                      >
                        <input
                          type="radio"
                          name="topic"
                          value={option}
                          checked={checked}
                          onChange={() => setTopic(option)}
                          className="h-4 w-4 shrink-0"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="mb-1 block text-sm font-medium"
                  style={{ color: "var(--ink-primary)" }}
                >
                  Scope, timeline, or question <span aria-hidden="true">*</span>
                </label>
                <span
                  id="inquiry-message-hint"
                  className="mb-2 block text-xs"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Share deliverables, remote/async fit, or which private plate or PhotoGrade walkthrough you want to review.
                </span>
                <textarea
                  ref={messageRef}
                  id="inquiry-message"
                  name="message"
                  required
                  minLength={15}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => handleBlur("message")}
                  aria-invalid={showError.message ? "true" : "false"}
                  aria-describedby={
                    showError.message
                      ? "inquiry-message-hint inquiry-message-error"
                      : "inquiry-message-hint"
                  }
                  placeholder="Tell me about the role, workflow problem, or private walkthrough request..."
                  className="field-control w-full resize-y px-3.5 py-3"
                />
                {showError.message ? (
                  <p
                    id="inquiry-message-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium"
                    style={{ color: "var(--danger-ink)" }}
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 px-6 py-3 text-sm font-semibold transition-colors"
                style={{
                  backgroundColor: "var(--accent-solid)",
                  color: "var(--accent-on-solid)",
                }}
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Prepare email inquiry</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
