import ProfilePreviewStep from "@/components/onboarding/ProfilePreviewStep";

export const metadata = {
  title: "Profile Preview — Craftd Onboarding",
};

export default function PreviewPage() {
  return (
    <div className="w-full">
      <ProfilePreviewStep />
    </div>
  );
}
