import "./index.css";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import FileManager from "./pages/file-manager";
import Console from "./pages/console";
import UsersManager from "./pages/users-manager";
import Layout from "./layout";
import Login from "./pages/login";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/file-manager" element={<FileManager />} />
        <Route path="/console" element={<Console />} />
        <Route path="/users-manager" element={<UsersManager />} />
        <Route path="/" element={<Login />} />
      </Routes>
    </Layout>
  );
}

export default App;
