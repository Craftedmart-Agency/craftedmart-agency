"use client";

import { useState, useEffect } from "react";
import Button from "./shared/Button";
import Link from "next/link";

interface AccordionItem {
  title: string;
  content: string;
}

interface FormValidationData {
  fullName: string;
  companyName: string;
  email: string;
  whatsapp: string;
  service: string | null;
  budget: string | null;
  deadline: string | null;
  description: string;
  hasDesign: string | null;
}

// ফেক / ডিসপোজাবল ইমেইল প্রোভাইডারের লিস্ট
const DISPOSABLE_EMAIL_DOMAINS = [
  "tempmail.com",
  "guerrillamail.com",
  "10minutemail.com",
  "mailinator.com",
  "yopmail.com",
  "trashmail.com",
];

export default function ContactSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [hasAlreadySubmitted, setHasAlreadySubmitted] = useState<boolean>(false);

  // পেজ লোড হলে LocalStorage চেক করবে
  useEffect(() => {
    const isSubmitted = localStorage.getItem("form_submitted");
    if (isSubmitted) {
      setHasAlreadySubmitted(true);
    }
  }, []);

  const steps: AccordionItem[] = [
    {
      title: "What kind of development services does Craftedmart Agency offer?",
      content:
        "At Craftedmart Agency, We develop any platform you want to build. From designing custom websites to CMS-based sites, Our Website Developer in Bangladesh can help you to develop any of these websites that will be responsible and functional. For website development, we use popular frameworks like Next.js, Laravel, and Node.js.",
    },
    {
      title: "How secure will my website be?",
      content:
        "We know that every website needs to be protected and we build websites with strong protection. Our security process includes SSL certification, secure coding, and regular updates to the website for any vulnerabilities.",
    },
    {
      title: "Can you help improve my website's SEO?",
      content:
        "Yes, Our developers will help you improve your SEO ranking with their expertise. As the best of one Website Development Company in Chittagong, we are professional at this part.",
    },
    {
      title: "Will I be able to update my website myself?",
      content:
        "Yes, you can update your website by yourself. Craftedmart Agency develop dynamic websites with the user-friendly framework and customizable websites so that you can change or update your website contents, images, or more without having any technical skills.",
    },
    {
      title: "How long will it take to build my website?",
      content:
        "The timeline depends on the complexity of your project. A basic website usually takes 1–2 weeks, while larger custom platforms may take 1–3 months.",
    },
    {
      title: "Will my website work on mobile devices?",
      content:
        "Absolutely. All websites developed by Craftedmart Agency are fully responsive, meaning they look and function perfectly on desktops, tablets, and mobile devices.",
    },
  ];

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // ফর্ম ভ্যালিডেশন চেক
  const validateForm = (data: FormValidationData) => {
    const newErrors: { [key: string]: string } = {};

    const fullName = data.fullName.trim();
    const email = data.email.trim();
    const whatsapp = data.whatsapp.trim();
    const description = data.description.trim();

    // ১. নাম পরীক্ষা (কমপক্ষে ৩ অক্ষর)
    if (fullName.length < 3) {
      newErrors.fullName =
        "Please enter your valid full name (at least 3 characters).";
    }

    // ২. ইমেইল পরীক্ষা ও ফেক ইমেইল ডোমেইন ফিল্টার
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    } else {
      const domain = email.split("@")[1]?.toLowerCase();
      if (DISPOSABLE_EMAIL_DOMAINS.includes(domain)) {
        newErrors.email = "Temporary/Disposable emails are not allowed.";
      }
    }

    // ৩. হোয়াটসঅ্যাপ/ফোন নম্বর পরীক্ষা
    const phoneCleaned = whatsapp.replace(/[\s\-\(\)]/g, "");
    const phoneRegex = /^(\+?\d{1,4})?\d{8,14}$/;
    if (
      !phoneCleaned ||
      !phoneRegex.test(phoneCleaned) ||
      phoneCleaned.length < 10
    ) {
      newErrors.whatsapp =
        "Enter a valid WhatsApp/Phone number with country code.";
    }

    // ৪. সার্ভিস নির্বাচন
    if (!data.service) {
      newErrors.service = "Please select a service.";
    }

    // ৫. বাজেট নির্বাচন
    if (!data.budget) {
      newErrors.budget = "Please select your budget package.";
    }

    // ৬. ডেডলাইন নির্বাচন
    if (!data.deadline) {
      newErrors.deadline = "Please select a project timeline.";
    }

    // ৭. ডিসক্রিপশন (কমপক্ষে ১৫ অক্ষর)
    if (description.length < 15) {
      newErrors.description =
        "Please describe your project briefly (at least 15 characters).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    const formData = new FormData(e.currentTarget);

    // Anti-Spam Honeypot Check
    const botWebsiteField = formData.get("website_url_hp");
    if (botWebsiteField) {
      setStatus("success");
      return;
    }

    const data: FormValidationData = {
      fullName: (formData.get("fullName") as string | null)?.trim() ?? "",
      companyName: (formData.get("companyName") as string | null)?.trim() ?? "",
      email: (formData.get("email") as string | null)?.trim() ?? "",
      whatsapp: (formData.get("whatsapp") as string | null)?.trim() ?? "",
      service: (formData.get("service") as string | null)?.trim() ?? null,
      budget: (formData.get("budget") as string | null)?.trim() ?? null,
      deadline: (formData.get("deadline") as string | null)?.trim() ?? null,
      description: (formData.get("description") as string | null)?.trim() ?? "",
      hasDesign: (formData.get("hasDesign") as string | null)?.trim() ?? null,
    };

    if (!validateForm(data)) {
      return;
    }

    setStatus("sending");

    try {
      // ১. কনসাল্টিং বা লিড সেভ করার এপিআই কল
      const response = await fetch("/api/consulting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        // সাবমিট সফল হলে LocalStorage-এ সেট
        // localStorage.setItem("form_submitted", "true");

        if (typeof window !== "undefined") {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: "lead_form_submitted",
            service: data.service,
            budget: data.budget,
          });
        }

        // ২. Facebook CAPI এ ইভেন্ট পাঠানো
        await fetch("/api/fb-conversion", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            eventName: "Lead",
            userData: {
              email: data.email,
              phone: data.whatsapp,
            },
          }),
        }).catch((err) => console.log("CAPI error:", err));

        setStatus("success");
        setHasAlreadySubmitted(true);
        (e.target as HTMLFormElement).reset();
      } else {
        const errorRes = await response.json().catch(() => null);
        if (errorRes?.error) {
          setErrors({ form: errorRes.error });
        }
        setStatus("error");
      }
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus("error");
    }
  };

  return (
    <section
      id="contactme"
      className="bg-black text-white py-16 px-6 md:px-16 max-w-7xl mx-auto"
    >
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left Side */}
        <div>
          <h2 className="text-3xl font-bold mb-4 relative">
            <span className="opacity-10 block text-5xl md:text-6xl absolute -top-6 left-0 select-none uppercase">
              CONTACT
            </span>
            <span className="relative z-10">Contact</span>
          </h2>
          <p className="text-gray-400 mb-6 mt-8 text-sm">
            We are happy to answer any questions you may have and help you
            determine which of our services best fit your needs.
          </p>

          <div className="mb-8 flex justify-start">
            <Link
              href="tel:+8801633317934"
              className="inline-block border border-teal-400 text-teal-400 font-semibold px-3 md:px-6 py-3 rounded hover:bg-teal-400 hover:text-black transition"
            >
              Call Us Now: +880 1633317934
            </Link>
          </div>

          <div className="divide-y divide-gray-800 border-t border-b border-gray-800">
            {steps.map((step, i) => (
              <div key={i} className="py-3">
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between pr-5 text-left"
                >
                  <span
                    className={`font-semibold transition-colors ${
                      openIndex === i ? "text-teal-300" : "text-teal-400"
                    }`}
                  >
                    {step.title}
                  </span>
                  <span className="text-teal-400 text-xl">
                    {openIndex === i ? "−" : "+"}
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    openIndex === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-gray-400 mt-2 text-xs leading-relaxed">
                      {step.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full max-w-[720px] rounded-[28px] border border-fuchsia-400/20 bg-[linear-gradient(135deg,rgba(17,24,39,0.98),rgba(88,28,135,0.95),rgba(15,23,42,0.98))] p-4 backdrop-blur-xl sm:p-8 md:max-w-none">
          <div className="mb-6 rounded-2xl border border-fuchsia-400/30 bg-[linear-gradient(90deg,rgba(244,114,182,0.18),rgba(45,212,191,0.18),rgba(96,165,250,0.18))] px-4 py-3 text-center">
            <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-white/90">
              আপনার <span className="text-cyan-300">ওয়েবসাইট</span> প্রজেক্টের
              প্রাথমিক বুকিং সম্পন্ন{" "}
              {status === "success" || hasAlreadySubmitted
                ? "হয়েছে!"
                : "করুন!"}
            </h3>
          </div>

          {status === "success" || hasAlreadySubmitted ? (
            <div className="flex min-h-[540px] items-center justify-center rounded-[24px] border border-cyan-400/25 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.22),_transparent_55%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.2),_transparent_40%),linear-gradient(135deg,rgba(15,23,42,0.98),rgba(2,6,23,0.95),rgba(88,28,135,0.95))] p-8 text-center shadow-[0_0_50px_rgba(45,212,191,0.16)]">
              <div className="max-w-md">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-teal-400/15 text-3xl shadow-lg shadow-teal-400/20 text-teal-400">
                  ✓
                </div>
                <h4 className="mb-3 text-2xl font-semibold text-white">
                  ধন্যবাদ!
                </h4>
                <p className="text-sm leading-7 text-gray-300">
                  আপনার তথ্যগুলো আমরা পেয়েছি। আমাদের একজন প্রতিনিধি শীঘ্রই
                  আপনার সাথে যোগাযোগ করবেন।
                </p>
              </div>
            </div>
          ) : (
            <form className="space-y-4 text-sm" onSubmit={handleSubmit}>
              {/* Honeypot field */}
              <input
                type="text"
                name="website_url_hp"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    পূর্ণ নাম *
                  </label>
                  <input
                    name="fullName"
                    required
                    placeholder="আপনার পূর্ণ নাম"
                    className={`border ${
                      errors.fullName ? "border-red-500" : "border-cyan-400/30"
                    } bg-slate-950/70 p-3 rounded-xl text-sm w-full text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 active:border-amber-300 focus:shadow-[0_0_0_3px_rgba(251,191,36,0.2)] [&:-webkit-autofill]:border-amber-300 [&:-webkit-autofill]:bg-slate-950/80 [&:-webkit-autofill]:text-white [&:-webkit-autofill]:shadow-[0_0_0_30px_rgba(2,6,23,0.95)_inset] [color-scheme:dark]`}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    কোম্পানির নাম
                  </label>
                  <input
                    name="companyName"
                    placeholder="আপনার কোম্পানি লিমিটেড"
                    className="border border-cyan-400/30 bg-slate-950/70 p-3 rounded-xl text-sm w-full text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 active:border-amber-300 [color-scheme:dark]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    ইমেইল *
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="example@mail.com"
                    className={`border ${
                      errors.email ? "border-red-500" : "border-cyan-400/30"
                    } bg-slate-950/70 p-3 rounded-xl text-sm w-full text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 active:border-amber-300 focus:shadow-[0_0_0_3px_rgba(251,191,36,0.2)] [&:-webkit-autofill]:border-amber-300 [&:-webkit-autofill]:bg-slate-950/80 [&:-webkit-autofill]:text-white [&:-webkit-autofill]:shadow-[0_0_0_30px_rgba(2,6,23,0.95)_inset] [color-scheme:dark]`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    হোয়াটসঅ্যাপ নাম্বার *
                  </label>
                  <input
                    name="whatsapp"
                    type="tel"
                    required
                    placeholder="+880 1XXXXXXXXX"
                    className={`border ${
                      errors.whatsapp ? "border-red-500" : "border-cyan-400/30"
                    } bg-slate-950/70 p-3 rounded-xl text-sm w-full text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 active:border-amber-300 focus:shadow-[0_0_0_3px_rgba(251,191,36,0.2)] [&:-webkit-autofill]:border-amber-300 [&:-webkit-autofill]:bg-slate-950/80 [&:-webkit-autofill]:text-white [&:-webkit-autofill]:shadow-[0_0_0_30px_rgba(2,6,23,0.95)_inset] [color-scheme:dark]`}
                  />
                  {errors.whatsapp && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.whatsapp}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  আপনি কোন সেবা চান? *
                </label>
                <select
                  name="service"
                  required
                  className={`border ${
                    errors.service ? "border-red-500" : "border-cyan-400/30"
                  } bg-slate-950/70 p-3 rounded-xl text-sm w-full text-white focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 active:border-amber-300 focus:shadow-[0_0_0_3px_rgba(251,191,36,0.2)] cursor-pointer [color-scheme:dark]`}
                >
                  <option
                    value="Website Design"
                    className="bg-black text-white/90"
                  >
                    ইউআই/ইউএক্স ডিজাইন
                  </option>
                  <option
                    value="Web Development"
                    className="bg-black text-white/90"
                  >
                    ওয়েব ডেভেলপমেন্ট
                  </option>
                  <option value="E-commerce" className="bg-black text-white/90">
                    ই-কমার্স ডেভেলপমেন্ট
                  </option>
                  <option value="Landing Page" className="bg-black text-white/90">
                    ল্যান্ডিং পেজ
                  </option>
                  <option
                    value="Custom Web App"
                    className="bg-black text-white/90"
                  >
                    কাস্টম ওয়েব অ্যাপ
                  </option>
                  <option
                    value="Website Redesign"
                    className="bg-black text-white/90"
                  >
                    ওয়েবসাইট রিডিজাইন
                  </option>
                </select>
                {errors.service && (
                  <p className="text-red-500 text-xs mt-1">{errors.service}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Estimated Budget Select */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    আনুমানিক বাজেট *
                  </label>
                  <select
                    name="budget"
                    required
                    className={`border ${
                      errors.budget ? "border-red-500" : "border-cyan-400/30"
                    } bg-slate-950/70 p-3 rounded-xl text-sm w-full text-white focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 active:border-amber-300 focus:shadow-[0_0_0_3px_rgba(251,191,36,0.2)] cursor-pointer [color-scheme:dark]`}
                  >
                    <option
                      value="Starter Web Package (7000 - 15000 BDT)"
                      className="bg-black text-white/90"
                    >
                      স্টার্টার ওয়েব প্যাকেজ (7000 - 15000 BDT)
                    </option>
                    <option
                      value="Growth Package (15000 - 30000 BDT)"
                      className="bg-black text-white/90"
                    >
                      গ্রোথ প্যাকেজ (15000 - 30000 BDT)
                    </option>
                    <option
                      value="Premium Package (30000 - 50000 BDT)"
                      className="bg-black text-white/90"
                    >
                      প্রিমিয়াম প্যাকেজ (30000 - 50000 BDT)
                    </option>
                    <option
                      value="Custom Quote"
                      className="bg-black text-white/90"
                    >
                      কাস্টম কোট
                    </option>
                  </select>
                  {errors.budget && (
                    <p className="text-red-500 text-xs mt-1">{errors.budget}</p>
                  )}
                </div>

                {/* Project Deadline Select */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    প্রজেক্ট ডেডলাইন *
                  </label>
                  <select
                    name="deadline"
                    required
                    className={`border ${
                      errors.deadline ? "border-red-500" : "border-cyan-400/30"
                    } bg-slate-950/70 p-3 rounded-xl text-sm w-full text-white focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 active:border-amber-300 focus:shadow-[0_0_0_3px_rgba(251,191,36,0.2)] cursor-pointer [color-scheme:dark]`}
                  >
                    <option
                      value="1 Week"
                      className="bg-black text-white/90"
                    >
                      ১ সপ্তাহ
                    </option>
                    <option
                      value="2 Weeks"
                      className="bg-black text-white/90"
                    >
                      ২ সপ্তাহ
                    </option>
                    <option
                      value="Custom Timeline"
                      className="bg-black text-white/90"
                    >
                      কাস্টম টাইমলাইন
                    </option>
                  </select>
                  {errors.deadline && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.deadline}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  আপনার আগে থেকেই ডিজাইন আছে?
                </label>
                <div className="flex gap-6 mt-2 text-gray-300">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasDesign"
                      value="Yes"
                      className="accent-teal-400"
                    />
                    হ্যাঁ
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasDesign"
                      value="No"
                      defaultChecked
                      className="accent-teal-400"
                    />
                    না
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  প্রজেক্টের সংক্ষিপ্ত বর্ণনা *
                </label>
                <textarea
                  name="description"
                  rows={4}
                  required
                  placeholder="আপনার প্রজেক্টের লক্ষ্য এবং প্রয়োজনীয়তা সম্পর্কে আরও বলুন..."
                  className={`border ${
                    errors.description ? "border-red-500" : "border-cyan-400/30"
                  } bg-slate-950/70 p-3 rounded-xl text-sm w-full text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 active:border-amber-300 focus:shadow-[0_0_0_3px_rgba(251,191,36,0.2)] [&:-webkit-autofill]:border-amber-300 [&:-webkit-autofill]:bg-slate-950/80 [&:-webkit-autofill]:text-white [&:-webkit-autofill]:shadow-[0_0_0_30px_rgba(2,6,23,0.95)_inset] [color-scheme:dark] resize-none`}
                />
                {errors.description && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.description}
                  </p>
                )}
              </div>

              <div className="flex flex-col items-center gap-4 pt-2">
                <Button
                  text={status === "sending" ? "Sending..." : "Confirm"}
                  disabled={status === "sending"}
                />

                {errors.form && (
                  <p className="text-red-400 text-sm text-center">
                    {errors.form}
                  </p>
                )}

                {status === "error" && !errors.form && (
                  <p className="text-red-400 text-sm text-center">
                    বার্তা পাঠাতে ব্যর্থ। অনুগ্রহ করে আবার চেষ্টা করুন।
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}