import RateCalculationStep from "@/components/onboarding/RateCalculationStep";

export const metadata = {
  title: "Rate Calculation — Craftd Onboarding",
};

export default function RatePage() {
  return (
    <div className="w-full">
      <RateCalculationStep />
    </div>
  );
}
