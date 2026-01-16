import { Routes, Route } from "react-router-dom";
import Login from '../src/Login/Login.jsx'
import Dashboard from './Dashboard/Dashboard.jsx'
import { UserProvider } from "./Context/UserContext.js";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./Context/AuthContext.js";
import PersistentLogin from './PersistentLogin.js';
import ProtectedRoute from "./ProtectedRoute.js";
import { AbilityProvider } from "./Context/AbilityContext.js";

function App() {
  const queryClient = new QueryClient()
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <UserProvider>
          <AbilityProvider>
            <Toaster position="top-center" />
            <Routes>
              <Route path="/" element={<Login />} />
              <Route element={<PersistentLogin />}>
                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                </Route>
              </Route>
            </Routes>
          </AbilityProvider>
        </UserProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
export default App