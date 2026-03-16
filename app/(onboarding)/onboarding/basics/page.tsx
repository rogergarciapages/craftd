"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { ArrowRight, Globe, User, Contact } from "lucide-react";
import { cn } from "@/lib/utils";

const basicsSchema = z.object({
  username: z.string()
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username must be at most 30 characters")
    .regex(/^[a-z0-9-]+$/, "Lowercase, numbers and hyphens only"),
  full_name: z.string().min(2, "Full name is required"),
  country: z.string().min(1, "Please select a country"),
});

type BasicsFormValues = z.infer<typeof basicsSchema>;

const COUNTRIES = [
  { label: "Spain", value: "ES" },
  { label: "United States", value: "US" },
  { label: "United Kingdom", value: "GB" },
  { label: "Germany", value: "DE" },
  { label: "France", value: "FR" },
  { label: "Canada", value: "CA" },
  { label: "Australia", value: "AU" },
  // Add more as needed
];

import { updateBasics } from "@/lib/actions/onboarding";
import { useState } from "react";

export default function BasicsStep() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<BasicsFormValues>({
    resolver: zodResolver(basicsSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: BasicsFormValues) => {
    setIsSubmitting(true);
    try {
      await updateBasics(data);
      router.push("/onboarding/expertise");
    } catch (error) {
      console.error("Failed to save basics:", error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-12 text-center sm:text-left">
        <h2 className="text-step-title mb-4">The basics.</h2>
        <p className="text-paragraph">Your country helps us calibrate your local market rate.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
        <div className="space-y-10">
          {/* Username */}
          <div className="space-y-3">
            <label className="text-field-label flex items-center gap-3">
              <User className="w-7 h-7 text-accent" />
              Username
            </label>
            <div className="relative">
              <input
                {...register("username")}
                placeholder="johndoe"
                className={cn(
                  "w-full bg-surface border-border border px-5 py-5 rounded-2xl outline-none transition-all text-xl font-medium tracking-tight",
                  "focus:ring-2 focus:ring-black/5 focus:border-black",
                  errors.username && "border-red-500 focus:ring-red-400"
                )}
              />
            </div>
            {errors.username && (
              <p className="text-xs font-medium text-red-500">{errors.username.message}</p>
            )}
          </div>

          {/* Full Name */}
          <div className="space-y-3">
            <label className="text-field-label flex items-center gap-3">
              <Contact className="w-7 h-7 text-accent" />
              Full Name
            </label>
            <input
              {...register("full_name")}
              placeholder="John Doe"
              className={cn(
                "w-full bg-surface border-border border px-5 py-5 rounded-2xl outline-none transition-all text-xl font-medium tracking-tight",
                "focus:ring-2 focus:ring-black/5 focus:border-black",
                errors.full_name && "border-red-500 focus:ring-red-400"
              )}
            />
            {errors.full_name && (
              <p className="text-xs font-medium text-red-500">{errors.full_name.message}</p>
            )}
          </div>

          {/* Country */}
          <div className="space-y-3">
            <label className="text-field-label flex items-center gap-3">
              <Globe className="w-7 h-7 text-accent" />
              Country of residence
            </label>
            <select
              {...register("country")}
              className={cn(
                "w-full bg-surface border-border border px-5 py-5 rounded-2xl outline-none transition-all appearance-none text-xl font-medium tracking-tight",
                "focus:ring-2 focus:ring-black/5 focus:border-black",
                errors.country && "border-red-500 focus:ring-red-400"
              )}
            >
              <option value="">Select a country</option>
              {COUNTRIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            {errors.country && (
              <p className="text-xs font-medium text-red-500">{errors.country.message}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={!isValid}
          className={cn(
            "btn-primary w-full py-6 text-xl flex items-center justify-center gap-3 shadow-2xl transition-all tracking-tighter",
            !isValid && "opacity-50 cursor-not-allowed grayscale"
          )}
        >
          Continue
          <ArrowRight className="w-7 h-7" />
        </button>
      </form>
    </div>
  );
}
