import { redirect } from "next/navigation";
import { authClient } from "../auth-client";

export const useSession = () => {
  return authClient.useSession();
};

export const getSession = () => {
  return authClient.getSession();
};

export const handleSignOut = async () => {
    await authClient.signOut();
    redirect("/");
  };