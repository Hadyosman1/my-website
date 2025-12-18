"use client";

import { signOut } from "@/lib/auth-client";
import { Button, ButtonProps } from "./ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { LogOutIcon } from "lucide-react";

const SignOutButton = ({ buttonProps }: { buttonProps?: ButtonProps }) => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut();
      router.refresh();
      toast.success("Signed out successfully");
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Failed to sign out");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      {...buttonProps}
      className={buttonProps?.className ?? ""}
      disabled={loading}
      onClick={handleSignOut}
    >
      <LogOutIcon />
      {loading ? "Signing Out..." : "Sign Out"}
    </Button>
  );
};

export default SignOutButton;
