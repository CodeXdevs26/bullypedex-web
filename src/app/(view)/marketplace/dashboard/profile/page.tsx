import { ProfileForm } from "@/components/account/profile-form";

export const metadata = { title: "Edit Profile · Bully Pedex Marketplace" };

/** Seller profile form inside the dashboard frame (Figma web: "edit profile"). */
export default function Page() {
  return <ProfileForm />;
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
