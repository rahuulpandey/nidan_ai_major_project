import { useEffect, useRef } from "react";
import { ClerkProvider, SignIn, SignUp, Show, useClerk } from "@clerk/react";
import { Switch, Route, useLocation, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import NotFound from "@/pages/not-found";
import { Dashboard } from "@/pages/dashboard";
import { Chat } from "@/pages/chat";
import { Analyze } from "@/pages/analyze";
import { Reports } from "@/pages/reports";
import { Doctors } from "@/pages/doctors";
import { News } from "@/pages/news"; 
import { Settings } from "@/pages/settings";
import { Layout } from "@/components/layout";
import LandingPage from "./pages/LandingPage.tsx";




const queryClient = new QueryClient();

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
const clerkProxyUrl = import.meta.env.PROD ? (import.meta.env.VITE_CLERK_PROXY_URL || "/api/__clerk") : undefined;
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || "/"
    : path;
}

if (!clerkPubKey) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY in .env file");
}

function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50/50 px-4 dark:bg-zinc-950/50">
      <div className="w-full max-w-md">
        <SignIn 
          routing="path" 
          path={`${basePath}/sign-in`} 
          signUpUrl={`${basePath}/sign-up`}
          // afterSignInUrl={`${basePath}/Dashboard`}
          fallbackRedirectUrl={`${basePath}/Dashboard`}
        />
      </div>
    </div>
  );
}

function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50/50 p-4 dark:bg-zinc-950/50">
      <div className="w-full max-w-md">
        <SignUp 
          routing="path" 
          path={`${basePath}/sign-up`} 
          signInUrl={`${basePath}/sign-in`}
          // afterSignUpUrl={`${basePath}/chat`}
          fallbackRedirectUrl={`${basePath}/chat`}
        />
      </div>
    </div>
  );
}

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  return (
    <>
      <Show when="signed-in">
        <Layout>
          <Component />
        </Layout>
      </Show>
      <Show when="signed-out">
        <Redirect to="/sign-in" />
      </Show>
    </>
  );
}

function ClerkQueryClientCacheInvalidator() {
  const { user } = useClerk();
  const queryClient = useQueryClient();
  const prevUserIdRef = useRef<string | null>(null);

  useEffect(() => {
    const currentUserId = user?.id ?? null;
    
    // Clear cache if user changed (including logout and new login)
    if (prevUserIdRef.current !== null && prevUserIdRef.current !== currentUserId) {
      console.log('Clearing cache - user changed from', prevUserIdRef.current, 'to', currentUserId);
      queryClient.clear();
    }
    
    prevUserIdRef.current = currentUserId;
  }, [user?.id, queryClient]);

  return null;
}

function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();

  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <QueryClientProvider client={queryClient}>
        <ClerkQueryClientCacheInvalidator />
        <TooltipProvider>
          <Switch>
            <Route path="/sign-in/*?" component={SignInPage} />
            <Route path="/sign-up/*?" component={SignUpPage} />
            
            <Route path="/" component={LandingPage} />
            <Route path="/dashboard" component={() => <ProtectedRoute component={Dashboard} />} />
            <Route path="/chat" component={() => <ProtectedRoute component={Chat} />} />
            <Route path="/analyze" component={() => <ProtectedRoute component={Analyze} />} />
            <Route path="/reports" component={() => <ProtectedRoute component={Reports} />} />
            <Route path="/doctors" component={() => <ProtectedRoute component={Doctors} />} />
            <Route path="/news" component={() => <ProtectedRoute component={News} />} />
            <Route path="/settings" component={() => <ProtectedRoute component={Settings} />} />
            
            
            <Route component={NotFound} />
          </Switch>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}

function App() {
  return (
    <WouterRouter base={basePath}>
      <ClerkProviderWithRoutes />
    </WouterRouter>
  );
}

export default App;
