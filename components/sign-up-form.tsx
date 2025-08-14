"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, UserPlus } from "lucide-react"
import Link from "next/link"
import { signUp } from "@/lib/actions"

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-bold rounded-lg h-[60px] neon-glow transition-all duration-300"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          CREATING ACCOUNT...
        </>
      ) : (
        <>
          <UserPlus className="mr-2 h-5 w-5" />
          REGISTER
        </>
      )}
    </Button>
  )
}

export default function SignUpForm() {
  const [state, formAction] = useActionState(signUp, null)

  return (
    <div className="w-full max-w-md space-y-8">
      <div className="space-y-4 text-center">
        <div className="flex justify-center">
          <div className="p-4 rounded-full bg-accent/10 neon-border">
            <UserPlus className="h-12 w-12 text-accent neon-glow" />
          </div>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground neon-text">JOIN THE VAULT</h1>
        <p className="text-lg text-muted-foreground">Create your account to access premium files</p>
      </div>

      <div className="bg-card/50 backdrop-blur-sm p-8 rounded-xl neon-border">
        <form action={formAction} className="space-y-6">
          {state?.error && (
            <div className="bg-destructive/10 border border-destructive/50 text-destructive px-4 py-3 rounded-lg">
              {state.error}
            </div>
          )}

          {state?.success && (
            <div className="bg-accent/10 border border-accent/50 text-accent px-4 py-3 rounded-lg">{state.success}</div>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-bold text-foreground uppercase tracking-wider">
                Email Address
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="user@cybervault.com"
                required
                className="bg-input border-border text-foreground placeholder:text-muted-foreground h-12 text-lg neon-border focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-bold text-foreground uppercase tracking-wider">
                Password
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                className="bg-input border-border text-foreground h-12 text-lg neon-border focus:ring-primary"
              />
            </div>
          </div>

          <SubmitButton />

          <div className="text-center text-muted-foreground">
            Already have access?{" "}
            <Link href="/auth/login" className="text-primary hover:text-primary/80 font-bold neon-text">
              LOGIN HERE
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
