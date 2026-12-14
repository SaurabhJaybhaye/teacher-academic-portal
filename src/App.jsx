import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import LabManuals from './pages/LabManuals'
import Lectures from './pages/Lectures'
import Notes from './pages/Notes'
import NotFound from './pages/NotFound'
import Projects from './pages/Projects'
import Syllabus from './pages/Syllabus'

/**
 * Root application router for all 6 CS Teacher Academic Portal modules.
 */
export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/syllabus" element={<Syllabus />} />
          <Route path="/labs" element={<LabManuals />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/lectures" element={<Lectures />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
