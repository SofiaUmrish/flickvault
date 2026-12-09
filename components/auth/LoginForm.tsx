
"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, LockKeyhole, Eye, EyeOff, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function LoginForm() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const router = useRouter();

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
    
        setError("");
    
        if (!email.trim() || !password) {
            setError("Please fill in all fields");
            return;
        }
    
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Please enter a valid email address");
            return;
        }
    
        setIsLoading(true);
    
        try {
    
            const response = await fetch("/api/auth/login",{

                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body:  JSON.stringify({
                    email: email.trim().toLowerCase(),
                    password,
                })
            })

            const result = await response.json();

            if(!response.ok){

                setError(result.message || "Login failed");
                return;
            }

            router.push("/account");
            router.refresh();
    
        } catch (error) {
    
            console.error("Login error:", error);
            setError("Something went wrong. Please try again later.");
    
        } finally {
    
            setIsLoading(false);
    
        }
    };
    
    return (

        <form onSubmit={handleSubmit} className="space-y-5">

            {error && (
                <p className="text-sm text-accent text-center">
                    {error}
                </p>
            )}

            <div className="space-y-2">
                <label
                htmlFor="email"
                className="text-sm font-medium text-foreground"
                >
                Email address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 transition-colors focus-within:border-accent">
                <Mail size={19} className="shrink-0 text-muted" />

                <input
                    id="email"
                    name="email"
                    value = {email}
                    onChange={(event) => setEmail(event.target.value)}
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
                />
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between">
                <label
                    htmlFor="password"
                    className="text-sm font-medium text-foreground"
                >
                    Password
                </label>

                <button
                    type="button"
                    className="text-xs font-medium text-accent transition-colors hover:text-accent/80"
                >
                    Forgot password?
                </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 transition-colors focus-within:border-accent">
                <LockKeyhole size={19} className="shrink-0 text-muted" />

                <input
                    id="password"
                    name="password"
                    value = {password}
                    onChange={(event) => setPassword(event.target.value)}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
                />

                <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-muted transition-colors hover:text-foreground"
                >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
                </div>
            </div>

            <div className="flex justify-center">
                <Button type="submit" disabled={isLoading}>
                    <span>{isLoading ? "Signing in..." : "Sign In"}</span>
                    {!isLoading && <ArrowRight size={18} />}
                </Button>
            </div>

        </form>
    );
}
