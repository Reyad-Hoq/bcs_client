import { toast } from "sonner";
import { authClient } from "./auth-client";
import { redirect } from "next/navigation";

export const handleSignOut = async () => {
  await authClient.signOut();
  toast.error("আপনি সাইন আউট করেছেন");
  redirect("/");
};
