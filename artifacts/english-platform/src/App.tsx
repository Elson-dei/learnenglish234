import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Quiz from "@/pages/quiz";
import FootballQuiz from "@/pages/football";
import Chat from "@/pages/chat";
import Certificate from "@/pages/certificate";
import ToeflSimulation from "@/pages/toefl";
import Grammar from "@/pages/grammar";
import BookPage from "@/pages/book";
import Cinema from "@/pages/cinema";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/quiz/:level" component={Quiz} />
      <Route path="/football" component={FootballQuiz} />
      <Route path="/chat" component={Chat} />
      <Route path="/toefl" component={ToeflSimulation} />
      <Route path="/grammar" component={Grammar} />
      <Route path="/book" component={BookPage} />
      <Route path="/cinema" component={Cinema} />
      <Route path="/certificate/:type" component={Certificate} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
