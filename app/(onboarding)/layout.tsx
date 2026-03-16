import OnboardingProgressBar from "@/components/onboarding/ProgressBar";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <OnboardingProgressBar />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
