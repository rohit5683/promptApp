import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import PromptLibrary from './pages/PromptLibrary'
import PromptDetail from './pages/PromptDetail'
import PromptEditorPage from './pages/PromptEditorPage'
import Collections from './pages/Collections'
import AdminDashboard from './pages/AdminDashboard'
import AdminLogin from './pages/AdminLogin'
import { isAdminAuthenticated } from './utils/adminAuth'

function AdminProtectedRoute({ children }) {
  if (!isAdminAuthenticated()) return <Navigate to="/admin/login" replace />
  return children
}

function AdminLoginRoute() {
  if (isAdminAuthenticated()) return <Navigate to="/admin" replace />
  return <AdminLogin />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="library" element={<PromptLibrary />} />
          <Route path="prompts/:id" element={<PromptDetail />} />
          <Route path="editor" element={<AdminProtectedRoute><PromptEditorPage /></AdminProtectedRoute>} />
          <Route path="editor/:id" element={<AdminProtectedRoute><PromptEditorPage /></AdminProtectedRoute>} />
          <Route path="collections" element={<Collections />} />
          <Route path="admin" element={<AdminProtectedRoute><AdminDashboard /></AdminProtectedRoute>} />
          <Route path="admin/login" element={<AdminLoginRoute />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
