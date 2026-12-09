
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import Button from "@/components/ui/Button";

export default function LogoutButton() {

    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleLogout = async () => {
        setIsLoading(true);

        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
            });

            if (!response.ok) {
                throw new Error("Logout failed");
            }

            router.replace("/login");
            router.refresh();

        } catch (error) {

            console.error("Logout error:", error);
            setIsLoading(false);

        }
    };

    return (
        <Button
            variant="ghost"
            onClick={handleLogout}
            disabled={isLoading}
        >
            <LogOut size={18} />
            {isLoading ? "Logging out..." : "Log Out"}
        </Button>
    );
}
