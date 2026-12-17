import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const CONTACT_EMAIL = "cherryreddy1th@gmail.com";

const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").min(2, "Name must be at least 2 characters"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  message: z.string().trim().min(1, "Message is required").min(10, "Message must be at least 10 characters"),
});

type SubmissionState =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "success" }
  | { status: "error"; message: string };

export default function Contact() {
  const [submissionState, setSubmissionState] = useState<SubmissionState>({ status: "idle" });
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const submissionInFlight = useRef(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (submissionInFlight.current) return;

    submissionInFlight.current = true;
    setSubmissionState({ status: "sending" });

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim();
      if (!accessKey) {
        setSubmissionState({
          status: "error",
          message: "Email delivery is not configured on this site. Please email directly.",
        });
        return;
      }

      const name = values.name.trim();
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 15_000);
      let responseStatus: number | null = null;

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            name,
            email: values.email.trim(),
            message: values.message.trim(),
            subject: `Portfolio Inquiry from ${name}`,
            from_name: "Portfolio Contact Form",
            botcheck: "",
          }),
          signal: controller.signal,
        });
        responseStatus = response.status;

        const data: unknown = await response.json();
        const succeeded =
          typeof data === "object" &&
          data !== null &&
          "success" in data &&
          data.success === true;

        if (!response.ok || !succeeded) {
          console.error("[Contact] Web3Forms submission rejected", {
            status: response.status,
            body: data,
          });
          setSubmissionState({
            status: "error",
            message: "Could not send email right now. Please try again or email directly.",
          });
          return;
        }

        form.reset({ name: "", email: "", message: "" });
        setSubmissionState({ status: "success" });
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("[Contact] Web3Forms request failed", {
            status: responseStatus,
            error,
          });
        }
        setSubmissionState({
          status: "error",
          message: controller.signal.aborted
            ? "The request timed out. Please try again or email directly."
            : "Could not send email right now. Please try again or email directly.",
        });
      } finally {
        window.clearTimeout(timeoutId);
      }
    } finally {
      submissionInFlight.current = false;
    }
  };

  const clearForm = () => {
    form.reset({ name: "", email: "", message: "" });
    setSubmissionState({ status: "idle" });
  };

  const clearSubmissionNotice = () => {
    setSubmissionState({ status: "idle" });
  };

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable.");
      }

      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };

  const isBusy = form.formState.isSubmitting || submissionState.status === "sending";

  return (
    <section id="contact" data-nav-theme="vermilion" className="contact-section bg-[#FF4D2D] text-[#111111] py-24 md:py-32">
      <div className="editorial-container">
        <p className="editorial-kicker mb-12">09 / Contact</p>
        <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-12">
          <div>
            <h2 className="text-[clamp(2.5rem,5vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em]">
              Start a conversation.
            </h2>
            <div className="mt-8 space-y-3 text-sm">
              <a className="serif-italic block" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <a className="serif-italic block" href="https://github.com/SJSharath" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="serif-italic block" href="https://www.linkedin.com/in/sharath-chandra-reddy-b4231a2a8/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>

          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6"
            noValidate
            aria-busy={isBusy}
          >
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
              className="sr-only"
            />
            <div>
              <label htmlFor="name" className="block editorial-kicker mb-2">Name</label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                required
                disabled={isBusy}
                {...form.register("name", { onChange: clearSubmissionNotice })}
                className="w-full border-0 border-b border-[#111111]/60 bg-transparent py-3 text-lg outline-none focus:border-[#111111] disabled:opacity-60"
                aria-invalid={Boolean(form.formState.errors.name)}
                aria-describedby={form.formState.errors.name ? "contact-name-error" : undefined}
              />
              {form.formState.errors.name && (
                <p id="contact-name-error" role="alert" className="mt-2 text-sm">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="email" className="block editorial-kicker mb-2">Email</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                disabled={isBusy}
                {...form.register("email", { onChange: clearSubmissionNotice })}
                className="w-full border-0 border-b border-[#111111]/60 bg-transparent py-3 text-lg outline-none focus:border-[#111111] disabled:opacity-60"
                aria-invalid={Boolean(form.formState.errors.email)}
                aria-describedby={form.formState.errors.email ? "contact-email-error" : undefined}
              />
              {form.formState.errors.email && (
                <p id="contact-email-error" role="alert" className="mt-2 text-sm">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="message" className="block editorial-kicker mb-2">Message</label>
              <textarea
                id="message"
                rows={5}
                autoComplete="off"
                required
                disabled={isBusy}
                {...form.register("message", { onChange: clearSubmissionNotice })}
                className="w-full resize-none border-0 border-b border-[#111111]/60 bg-transparent py-3 text-lg outline-none focus:border-[#111111] disabled:opacity-60"
                aria-invalid={Boolean(form.formState.errors.message)}
                aria-describedby={form.formState.errors.message ? "contact-message-error" : undefined}
              />
              {form.formState.errors.message && (
                <p id="contact-message-error" role="alert" className="mt-2 text-sm">
                  {form.formState.errors.message.message}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-3">
              <button
                type="submit"
                disabled={isBusy}
                className="serif-italic underline underline-offset-[5px] decoration-[1.5px] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submissionState.status === "sending" ? "Sending..." : "Validate & Send Message"}
              </button>
              <button
                type="button"
                onClick={clearForm}
                disabled={isBusy}
                className="serif-italic underline underline-offset-[5px] decoration-[1.5px] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Clear form
              </button>
            </div>
            {submissionState.status === "sending" && (
              <p role="status" aria-live="polite" className="text-sm">Sending message...</p>
            )}
            {(submissionState.status === "success" || submissionState.status === "error") && (
              <div role="status" aria-live="polite" className="border-t border-[#111111]/40 pt-5 text-sm">
                {submissionState.status === "success" ? (
                  <>
                    <p>It is validated and email is sent.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmissionState({ status: "idle" });
                        form.setFocus("name");
                      }}
                      className="serif-italic mt-2 underline underline-offset-[5px] decoration-[1.5px]"
                    >
                      Send another message
                    </button>
                  </>
                ) : (
                  <>
                    <p>{submissionState.message}</p>
                    <a className="serif-italic mt-2 inline-block" href={`mailto:${CONTACT_EMAIL}`}>
                      Email me directly
                    </a>
                  </>
                )}
              </div>
            )}
            <p className="border-t border-[#111111]/40 pt-4 text-sm">
              Prefer email?{" "}
              <a className="serif-italic" href={`mailto:${CONTACT_EMAIL}`}>
                Write to me directly
              </a>
              {" · "}
              <button
                type="button"
                onClick={copyEmail}
                className="serif-italic underline underline-offset-[5px] decoration-[1.5px]"
              >
                {copyState === "copied" ? "Copied!" : "Copy email"}
              </button>
            </p>
            {copyState === "error" && (
              <p role="status" aria-live="polite" className="text-sm">
                Copy is unavailable in this browser. Use the email link instead.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
