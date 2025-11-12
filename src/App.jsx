import { Routes, Route } from "react-router-dom";
import Login from './Login.jsx'
import Dashboard from './Dashboard.jsx'
import { UserProvider } from "./Context/UserContext.js";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

function App() {
  const queryClient = new QueryClient()
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </UserProvider>
    </QueryClientProvider>

  );
}
export default App