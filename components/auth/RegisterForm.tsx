"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Mail, LockKeyhole, Eye, EyeOff, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";


export default function RegisterForm() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [confirmPassword, setConfirmPassword] = useState("");
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState("");

    const [isLoading, setIsLoading] = useState(false);

    const router = useRouter();

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
      
        setError("");
      
        if (!name.trim() || !email.trim() || !password || !confirmPassword) {
          setError("Please fill in all fields");
          return;
        }

        if (name.trim().length < 2 || name.trim().length > 50) {
            setError("Name must be between 2 and 50 characters");
            return;
        }
        
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Please enter a valid email address");
            return;
        }
      
        if (password !== confirmPassword) {
          setError("Passwords do not match");
          return;
        }

        if (password.length < 8 || password.length > 72) {
            setError("Password must be between 8 and 72 characters");
            return;
        }
      
        console.log("Registration form is valid");

        setIsLoading(true);

        try{
            const response = await fetch("/api/auth/register",{
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim().toLowerCase(),
                    password,
                })
            })

            const result = await response.json();

            if(!response.ok){

                setError(result.message || "Registration failed");
                return;

            }

            router.push("/account");
            router.refresh();

        }catch (error) {

            console.error("Registration error:", error);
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
            htmlFor="name"
            className="text-sm font-medium text-foreground"
            >
            Full name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 transition-colors focus-within:border-accent">
                <User size={19} className="shrink-0 text-muted" />

                <input
                    id="name"
                    name="name"
                    value={name}
                    onChange={(event)=>{setName(event.target.value)}}
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
                />
            </div>
        </div>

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
                    value={email}
                    onChange={(event)=>{setEmail(event.target.value)}}
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
                />
            </div>
        </div>

        <div className="space-y-2">
            <label
            htmlFor="password"
            className="text-sm font-medium text-foreground"
            >
            Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 transition-colors focus-within:border-accent">
            <LockKeyhole size={19} className="shrink-0 text-muted" />

            <input
                id="password"
                name="password"
                value={password}
                onChange={(event)=>{setPassword(event.target.value)}}
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                autoComplete="new-password"
                className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
            />

            <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="text-muted transition-colors hover:text-foreground"
                onClick={() => setShowPassword(prev=>!prev)}
            >
                {showPassword ? <EyeOff /> : <Eye />}
            </button>
            </div>
        </div>

        <div className="space-y-2">
            <label
            htmlFor="confirmPassword"
            className="text-sm font-medium text-foreground"
            >
            Confirm password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 transition-colors focus-within:border-accent">
            <LockKeyhole size={19} className="shrink-0 text-muted" />

            <input
                id="confirmPassword"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(event)=>{setConfirmPassword(event.target.value)}}
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Repeat your password"
                autoComplete="new-password"
                className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
            />

            <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="text-muted transition-colors hover:text-foreground"
                onClick={() => setShowConfirmPassword(prev=>!prev)}
            >
                {showConfirmPassword ? <EyeOff /> : <Eye />}
            </button>

            </div>
        </div>

        <div className="flex justify-center pt-1">
            <Button type="submit" disabled={isLoading}>
                <span>{isLoading ? "Creating account..." : "Create Account"}</span>
                {!isLoading && <ArrowRight size={18} />}
            </Button>
        </div>

    </form>
  );
}
