import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import PromptLibrary from './pages/PromptLibrary'
import PromptDetail from './pages/PromptDetail'
import PromptEditorPage from './pages/PromptEditorPage'
import Collections from './pages/Collections'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="library" element={<PromptLibrary />} />
          <Route path="prompts/:id" element={<PromptDetail />} />
          <Route path="editor" element={<PromptEditorPage />} />
          <Route path="editor/:id" element={<PromptEditorPage />} />
          <Route path="collections" element={<Collections />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
