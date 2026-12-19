"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Compass,
  Mail,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { siteConfig } from "../../config/site";

// ========================================
// PLANNER OPTIONS
// ========================================

const destinations = [
  "Tanzania",
  "Bali",
  "Switzerland",
  "Maldives",
  "Nepal",
  "Italy",
  "Kenya",
  "Thailand",
  "Iceland",
  "Multiple Destinations",
  "Somewhere Else",
  "Surprise Me",
];

const travelStyles = [
  "Adventure",
  "Wildlife",
  "Luxury",
  "Culture",
  "Wellness",
  "Nature",
  "Romantic Escape",
  "Family Travel",
];

const durations = [
  "3–5 Days",
  "6–8 Days",
  "9–12 Days",
  "13–15 Days",
  "More than 15 Days",
  "Flexible",
];

const travellerOptions = [
  "Solo Traveller",
  "Couple",
  "Family",
  "Small Group",
  "Large Group",
];

const budgetOptions = [
  "Under ₹1,00,000",
  "₹1,00,000 – ₹2,50,000",
  "₹2,50,000 – ₹5,00,000",
  "₹5,00,000+",
  "Flexible / Open to Suggestions",
];

const steps = [
  {
    number: "01",
    label: "Your Inspiration",
    title: "Where do you dream of going?",
    description:
      "Every extraordinary journey begins somewhere.",
  },
  {
    number: "02",
    label: "Your Preferences",
    title: "Make it truly yours.",
    description:
      "Tell us how you would like to experience the world.",
  },
  {
    number: "03",
    label: "Your Details",
    title: "Let the journey begin.",
    description:
      "Share your details and prepare your personalised enquiry.",
  },
];

// ========================================
// FORM DATA
// ========================================

interface PlannerData {
  destination: string;
  styles: string[];
  duration: string;
  travellers: string;
  travelDate: string;
  budget: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

const initialData: PlannerData = {
  destination: "",
  styles: [],
  duration: "",
  travellers: "",
  travelDate: "",
  budget: "",
  name: "",
  email: "",
  phone: "",
  message: "",
};

const inputClass =
  "w-full border border-ivory/20 bg-transparent px-4 py-4 text-sm text-ivory outline-none transition-colors placeholder:text-ivory/30 focus:border-gold";

const labelClass =
  "mb-3 block text-[10px] font-medium uppercase tracking-[0.18em] text-ivory/70";

// ========================================
// REUSABLE SELECT FIELD
// ========================================

interface SelectFieldProps {
  label: string;
  value: string;
  placeholder: string;
  options: string[];
  onChange: (value: string) => void;
}

function SelectField({
  label,
  value,
  placeholder,
  options,
  onChange,
}: SelectFieldProps) {
  return (
    <label className="block">

      <span className={labelClass}>
        {label}
      </span>

      <div className="relative">

        <select
          value={value}
          onChange={(event) =>
            onChange(event.target.value)
          }
          className={`${inputClass} cursor-pointer appearance-none pr-12`}
        >

          <option
            value=""
            disabled
            className="bg-[#10251f]"
          >
            {placeholder}
          </option>

          {options.map((option) => (

            <option
              key={option}
              value={option}
              className="bg-[#10251f] text-ivory"
            >
              {option}
            </option>

          ))}

        </select>

        <ChevronDown
          size={17}
          strokeWidth={1.4}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gold"
        />

      </div>

    </label>
  );
}

// ========================================
// MAIN TRIP PLANNER
// ========================================

export default function TripPlannerForm() {
  const reduceMotion = useReducedMotion();

  const [step, setStep] = useState(0);

  const [form, setForm] =
    useState<PlannerData>(initialData);

  const [direction, setDirection] =
    useState(1);

  const [error, setError] =
    useState("");

  const [completed, setCompleted] =
    useState(false);

  const [emailLink, setEmailLink] =
    useState("");

  // ======================================
  // UPDATE FORM
  // ======================================

  function updateField<
    K extends keyof PlannerData
  >(
    field: K,
    value: PlannerData[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
  }

  function toggleStyle(style: string) {
    setForm((previous) => ({
      ...previous,

      styles: previous.styles.includes(style)
        ? previous.styles.filter(
            (item) => item !== style
          )
        : [...previous.styles, style],
    }));

    setError("");
  }

  // ======================================
  // STEP VALIDATION
  // ======================================

  function validateStep() {
    if (step === 0) {

      if (!form.destination) {
        setError(
          "Please select your dream destination."
        );

        return false;
      }

      if (form.styles.length === 0) {
        setError(
          "Please select at least one travel style."
        );

        return false;
      }
    }

    if (step === 1) {

      if (!form.duration) {
        setError(
          "Please select your preferred duration."
        );

        return false;
      }

      if (!form.travellers) {
        setError(
          "Please tell us who will be travelling."
        );

        return false;
      }
    }

    if (step === 2) {

      if (!form.name.trim()) {
        setError("Please enter your name.");

        return false;
      }

      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          form.email.trim()
        )
      ) {
        setError(
          "Please enter a valid email address."
        );

        return false;
      }
    }

    return true;
  }

  // ======================================
  // STEP NAVIGATION
  // ======================================

  function nextStep() {
    if (!validateStep()) return;

    setDirection(1);

    setError("");

    setStep((previous) =>
      Math.min(previous + 1, 2)
    );
  }

  function previousStep() {
    setDirection(-1);

    setError("");

    setStep((previous) =>
      Math.max(previous - 1, 0)
    );
  }

  // ======================================
  // PREPARE EMAIL ENQUIRY
  // ======================================

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (step < 2) {
      nextStep();
      return;
    }

    if (!validateStep()) return;

    const recipient =
      siteConfig.contact.email;

    if (!recipient?.trim()) {
      setError(
        "The enquiry email address has not been configured."
      );

      return;
    }

    const subject = encodeURIComponent(
      `Bespoke Journey Enquiry — ${form.destination}`
    );

    const body = encodeURIComponent(
      [
        "Hello Terra & Trails,",
        "",
        "I would like to plan a personalised journey.",
        "",
        "TRAVEL PREFERENCES",
        "------------------------------",
        `Destination: ${form.destination}`,
        `Travel Styles: ${form.styles.join(", ")}`,
        `Duration: ${form.duration}`,
        `Travellers: ${form.travellers}`,
        `Travel Month: ${form.travelDate || "Flexible"}`,
        `Budget Per Person: ${form.budget || "Flexible"}`,
        "",
        "CONTACT DETAILS",
        "------------------------------",
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone || "Not provided"}`,
        "",
        "ADDITIONAL REQUIREMENTS",
        "------------------------------",
        form.message || "None specified",
        "",
        "I look forward to discussing my journey.",
      ].join("\n")
    );

    setEmailLink(
      `mailto:${recipient}?subject=${subject}&body=${body}`
    );

    setCompleted(true);
  }

  function resetPlanner() {
    setForm(initialData);
    setStep(0);
    setDirection(1);
    setError("");
    setEmailLink("");
    setCompleted(false);
  }

  // ======================================
  // COMPLETED STATE
  // ======================================

  if (completed) {
    return (

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex min-h-[560px] flex-col items-center justify-center px-6 py-12 text-center"
      >

        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/50 bg-gold/5">

          <Check
            size={35}
            strokeWidth={1.2}
            className="text-gold"
          />

        </div>

        <p className="mt-8 text-[10px] uppercase tracking-[0.25em] text-gold">

          Your next chapter

        </p>

        <h3 className="mt-5 font-serif text-5xl leading-none text-ivory">

          Your journey

          <span className="block italic text-gold">

            begins here.

          </span>

        </h3>

        <p className="mt-6 max-w-sm font-serif text-xl italic leading-relaxed text-ivory/65">

          Thank you, {form.name}. Your personalised
          enquiry for {form.destination} is ready.

        </p>

        <a
          href={emailLink}
          className="mt-9 inline-flex items-center justify-center gap-5 border border-gold bg-gold px-7 py-5 text-xs font-semibold uppercase tracking-widest text-dark transition-colors hover:bg-transparent hover:text-gold"
        >

          <Mail size={17} />

          Open Email & Send

          <ArrowUpRight size={17} />

        </a>

        <p className="mt-4 max-w-xs text-xs leading-relaxed text-ivory/45">

          Your enquiry has not been sent yet.
          Open your email application and send
          the prepared message.

        </p>

        <button
          type="button"
          onClick={resetPlanner}
          className="mt-8 cursor-pointer border-b border-gold/30 pb-2 text-xs uppercase tracking-wider text-gold"
        >

          Plan Another Journey

        </button>

      </motion.div>

    );
  }

  // ======================================
  // MAIN FORM
  // ======================================

  return (

    <div className="w-full">

      {/* Planner Header */}

      <div className="flex items-center justify-between gap-5">

        <p className="text-[10px] uppercase tracking-[0.2em] text-gold">

          The Bespoke Experience

        </p>

        <Compass
          size={30}
          strokeWidth={0.8}
          className="text-gold/70"
        />

      </div>

      {/* Step Progress */}

      <div className="mt-8">

        <div className="mb-4 flex items-center justify-between gap-4">

          <span className="text-[10px] uppercase tracking-[0.18em] text-ivory/60">

            {steps[step].label}

          </span>

          <span className="font-mono text-xs text-gold">

            {steps[step].number} / 03

          </span>

        </div>

        <div className="grid grid-cols-3 gap-2">

          {steps.map((item, index) => (

            <div
              key={item.number}
              className="h-[2px] overflow-hidden bg-ivory/10"
            >

              <motion.div
                initial={false}
                animate={{
                  width:
                    index <= step
                      ? "100%"
                      : "0%",
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                }}
                className="h-full bg-gold"
              />

            </div>

          ))}

        </div>

      </div>

      {/* Form */}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-9"
      >

        <AnimatePresence
          mode="wait"
          initial={false}
        >

          <motion.div
            key={step}
            initial={{
              opacity: 0,
              x: reduceMotion
                ? 0
                : direction * 20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: reduceMotion
                ? 0
                : direction * -20,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.3,
            }}
          >

            <h3 className="font-serif text-4xl leading-none text-ivory md:text-5xl">

              {steps[step].title}

            </h3>

            <p className="mt-4 font-serif text-lg italic leading-relaxed text-ivory/60">

              {steps[step].description}

            </p>

            {/* ==================================
                STEP 1 — INSPIRATION
            ================================== */}

            {step === 0 && (

              <div className="mt-8 space-y-8">

                <SelectField
                  label="Your dream destination"
                  value={form.destination}
                  placeholder="Select a destination"
                  options={destinations}
                  onChange={(value) =>
                    updateField(
                      "destination",
                      value
                    )
                  }
                />

                <fieldset>

                  <legend className={labelClass}>

                    What inspires you?

                  </legend>

                  <p className="mb-4 text-xs text-ivory/40">

                    Select one or more travel styles.

                  </p>

                  <div className="flex flex-wrap gap-2">

                    {travelStyles.map((style) => {

                      const selected =
                        form.styles.includes(style);

                      return (

                        <button
                          key={style}
                          type="button"
                          aria-pressed={selected}
                          onClick={() =>
                            toggleStyle(style)
                          }
                          className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-3 text-xs transition-all duration-300 ${
                            selected
                              ? "border-gold bg-gold text-dark"
                              : "border-ivory/20 text-ivory/70 hover:border-gold hover:text-gold"
                          }`}
                        >

                          {selected && (
                            <Check size={13} />
                          )}

                          {style}

                        </button>

                      );

                    })}

                  </div>

                </fieldset>

              </div>

            )}

            {/* ==================================
                STEP 2 — PREFERENCES
            ================================== */}

            {step === 1 && (

              <div className="mt-8 space-y-6">

                <SelectField
                  label="Preferred journey duration"
                  value={form.duration}
                  placeholder="Select duration"
                  options={durations}
                  onChange={(value) =>
                    updateField("duration", value)
                  }
                />

                <SelectField
                  label="Who is travelling?"
                  value={form.travellers}
                  placeholder="Select travellers"
                  options={travellerOptions}
                  onChange={(value) =>
                    updateField("travellers", value)
                  }
                />

                <label className="block">

                  <span className={labelClass}>

                    Preferred travel month (optional)

                  </span>

                  <input
                    type="month"
                    value={form.travelDate}
                    onChange={(event) =>
                      updateField(
                        "travelDate",
                        event.target.value
                      )
                    }
                    className={`${inputClass} scheme-dark`}
                  />

                </label>

                <SelectField
                  label="Estimated budget per person (optional)"
                  value={form.budget}
                  placeholder="Select budget"
                  options={budgetOptions}
                  onChange={(value) =>
                    updateField("budget", value)
                  }
                />

              </div>

            )}

            {/* ==================================
                STEP 3 — CONTACT DETAILS
            ================================== */}

            {step === 2 && (

              <div className="mt-8 space-y-6">

                <label className="block">

                  <span className={labelClass}>

                    Full Name

                  </span>

                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(event) =>
                      updateField(
                        "name",
                        event.target.value
                      )
                    }
                    className={inputClass}
                  />

                </label>

                <label className="block">

                  <span className={labelClass}>

                    Email Address

                  </span>

                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="Your email address"
                    value={form.email}
                    onChange={(event) =>
                      updateField(
                        "email",
                        event.target.value
                      )
                    }
                    className={inputClass}
                  />

                </label>

                <label className="block">

                  <span className={labelClass}>

                    Phone Number (optional)

                  </span>

                  <input
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91"
                    value={form.phone}
                    onChange={(event) =>
                      updateField(
                        "phone",
                        event.target.value
                      )
                    }
                    className={inputClass}
                  />

                </label>

                <label className="block">

                  <span className={labelClass}>

                    Anything else we should know?

                  </span>

                  <textarea
                    rows={4}
                    value={form.message}
                    placeholder="Special occasions, interests, preferences or anything that would make this journey yours..."
                    onChange={(event) =>
                      updateField(
                        "message",
                        event.target.value
                      )
                    }
                    className={`${inputClass} resize-y`}
                  />

                </label>

              </div>

            )}

          </motion.div>

        </AnimatePresence>

        {/* Validation Message */}

        {error && (

          <p
            role="alert"
            className="mt-5 border-l-2 border-[#e9a69a] pl-3 text-xs leading-relaxed text-[#e9a69a]"
          >

            {error}

          </p>

        )}

        {/* Form Navigation */}

        <div className="mt-9 flex items-center gap-4">

          {step > 0 && (

            <button
              type="button"
              onClick={previousStep}
              aria-label="Previous step"
              className="flex h-[56px] w-[56px] shrink-0 cursor-pointer items-center justify-center border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-dark"
            >

              <ArrowLeft
                size={20}
                strokeWidth={1.4}
              />

            </button>

          )}

          <button
            type="submit"
            className="group flex min-h-[56px] flex-1 cursor-pointer items-center justify-between gap-4 border border-gold bg-gold px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-dark transition-all duration-300 hover:bg-transparent hover:text-gold sm:px-7"
          >

            {step === 2
              ? "Prepare My Enquiry"
              : "Continue Your Journey"}

            <ArrowRight
              size={19}
              strokeWidth={1.4}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            />

          </button>

        </div>

        <p className="mt-5 text-center text-[10px] leading-relaxed tracking-wide text-ivory/35">

          No commitments. Just the beginning of
          something extraordinary.

        </p>

      </form>

    </div>

  );
}