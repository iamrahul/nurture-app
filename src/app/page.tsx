import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import LoginForm from "./login-form";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/40 px-4">
      <div className="w-full max-w-sm">
        <Card className="shadow-lg ring-1 ring-border/60">
          <CardHeader className="flex flex-col items-center text-center gap-3 px-8 pt-8 pb-2">
            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary">
              <span className="text-primary-foreground text-xl font-bold tracking-tight">N</span>
            </div>
            <div className="space-y-1">
              <CardTitle className="text-lg font-semibold tracking-tight">
                Login to Nurture 360
              </CardTitle>
              <CardDescription className="text-sm">
                Enter your mobile number to continue
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="px-8 pt-5 pb-8">
            <LoginForm />
          </CardContent>
        </Card>
        <p className="text-center text-xs text-muted-foreground mt-5">
          Nurture 360 · Healthcare Platform
        </p>
      </div>
    </div>
  );
}
