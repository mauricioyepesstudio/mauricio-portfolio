"use client";

import { useEffect, useRef, useState } from "react";
import { useTr } from "@/components/i18n/Lang";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { contactSchema as schema } from "@/lib/contact";
import { contactTopics } from "@/lib/services";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const tr = useTr();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "success") successHeadingRef.current?.focus();
  }, [status]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  // Los botones de /services abren /contact?topic=<id>; se preselecciona ese tema.
  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("topic");
    if (topic && contactTopics.some((item) => item.id === topic)) setValue("topic", topic);
  }, [setValue]);

  async function onSubmit(data: FormData) {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      const result: unknown = await res.json();
      if (
        !result ||
        typeof result !== "object" ||
        Array.isArray(result) ||
        !("success" in result) ||
        result.success !== true
      ) {
        throw new Error("Contact delivery was not confirmed");
      }
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-line rounded-2xl p-10 text-center"
      >
        <CheckCircle2 className="mx-auto text-gold" size={40} />
        <h3 ref={successHeadingRef} tabIndex={-1} className="font-serif italic text-2xl text-paper mt-4">
          {tr("Message sent.")}
        </h3>
        <p className="text-bone mt-2">
          {tr("Thank you for reaching out. I'll respond within one business day.")}
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-busy={status === "loading"} className="space-y-8" noValidate>
      <div className="grid sm:grid-cols-2 gap-8">
        <div>
          <label htmlFor="name" className="text-sm text-bone">
            {tr("Name")}
          </label>
          <input
            id="name"
            type="text"
            {...register("name")}
            className="w-full bg-transparent border-b border-line focus:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold py-3 text-paper mt-2 transition-colors"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-xs text-red-400 mt-2">
              {tr(errors.name.message ?? "")}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="text-sm text-bone">
            {tr("Email")}
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="w-full bg-transparent border-b border-line focus:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold py-3 text-paper mt-2 transition-colors"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-red-400 mt-2">
              {tr(errors.email.message ?? "")}
            </p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-8">
        <div>
          <label htmlFor="company" className="text-sm text-bone">
            {tr("Company (optional)")}
          </label>
          <input
            id="company"
            type="text"
            {...register("company")}
            className="w-full bg-transparent border-b border-line focus:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold py-3 text-paper mt-2 transition-colors"
          />
        </div>
        <div>
          <label htmlFor="budget" className="text-sm text-bone">
            {tr("Estimated Budget (optional)")}
          </label>
          <select
            id="budget"
            {...register("budget")}
            className="w-full bg-ink border-b border-line focus:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold py-3 text-paper mt-2 transition-colors"
          >
            <option value="">{tr("Select a range")}</option>
            <option value="<5k">{tr("Under $5,000")}</option>
            <option value="5k-15k">$5,000 – $15,000</option>
            <option value="15k-50k">$15,000 – $50,000</option>
            <option value="50k+">$50,000+</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="text-sm text-bone">
          {tr("What do you need? (optional)")}
        </label>
        <select
          id="topic"
          {...register("topic")}
          className="w-full bg-ink border-b border-line focus:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold py-3 text-paper mt-2 transition-colors"
        >
          <option value="">{tr("Select a topic")}</option>
          {contactTopics.map((topic) => (
            <option key={topic.id} value={topic.id}>{tr(topic.label)}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-sm text-bone">
          {tr("Project Details")}
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          className="w-full bg-transparent border-b border-line focus:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold py-3 text-paper mt-2 transition-colors resize-none"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-red-400 mt-2">
            {tr(errors.message.message ?? "")}
          </p>
        )}
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.p
            role="alert"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-sm text-red-400"
          >
            {tr("Something went wrong. Please email")}{" "}
            <a href="mailto:mauricio@realgroupentertainment.com" className="underline">mauricio@realgroupentertainment.com</a> {tr("directly.")}
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 justify-center bg-paper text-ink px-8 py-4 rounded-full text-sm font-medium tracking-wide hover:bg-gold transition-colors duration-300 disabled:opacity-60"
      >
        {status === "loading" && <Loader2 className="animate-spin" size={16} />}
        {status === "loading" ? tr("Sending...") : tr("Send Message")}
      </button>
    </form>
  );
}
