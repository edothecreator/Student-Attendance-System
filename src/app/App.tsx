import { QueryProvider } from "./providers/QueryProvider";
import { AuthProvider } from "./providers/AuthContext";
import { ToastProvider } from "./providers/ToastProvider";
import { AppRouter } from "./routes/AppRouter";

export function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <AppRouter />
        <ToastProvider />
      </AuthProvider>
    </QueryProvider>
  );
}
