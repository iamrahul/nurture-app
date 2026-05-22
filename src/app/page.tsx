import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import LoginForm from "./login-form";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/40 px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center space-y-1">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary mb-3">
            <span className="text-primary-foreground text-lg font-bold">N</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Login to Nurture 360</h1>
          <p className="text-sm text-muted-foreground">
            Enter your phone number to continue
          </p>
        </div>
        <Card className="shadow-sm">
          <CardContent className="pt-6">
            <LoginForm />
          </CardContent>
        </Card>
        <p className="text-center text-xs text-muted-foreground">
          Nurture 360 · Healthcare Platform
        </p>
      </div>
    </div>
  );
}
