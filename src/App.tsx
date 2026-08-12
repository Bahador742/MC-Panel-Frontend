import "./index.css";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import FileManager from "./pages/file-manager";
import Console from "./pages/console";
import UsersManager from "./pages/users-manager";
import Layout from "./layout";
import Login from "./pages/auth";
import AuthGuard from "./lib/auth-guard";
import Editor from "./pages/editor";
import { useMinecraftSocket } from "./hooks/useMinecraft";
import { useMonitoringSocket } from "./hooks/useMonitoring";

function App() {
  useMinecraftSocket();
  useMonitoringSocket();
  
  return (
    <Layout>
      <Routes>
        <Route element={<AuthGuard />}>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/file-manager" element={<FileManager />} />
          <Route path="/console" element={<Console />} />
          <Route path="/users-manager" element={<UsersManager />} />
          <Route path="/editor" element={<Editor />} />
        </Route>
      </Routes>
    </Layout>
  );
}

export default App;
