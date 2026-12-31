import { Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import { ProgressProvider } from './lib/progress';
import Curriculum from './pages/Curriculum';
import Assessment from './pages/Assessment';
import AssessmentTest from './pages/AssessmentTest';
import Project from './pages/Project';
import WhyGo from './pages/WhyGo';
import Home from './pages/Home';
import Lab from './pages/Lab';
import LessonPage from './pages/Lesson';
import Playground from './pages/Playground';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function NotFound() {
  return (
    <div className="not-found page-width">
      <span className="eyebrow">404 · HALAMAN TIDAK DITEMUKAN</span>
      <h1>Sepertinya kamu<br /><em>tersesat sebentar.</em></h1>
      <p>Halaman yang kamu cari tidak ada. Mari kembali ke jalur belajar.</p>
      <Link to="/" className="button button-primary"><ArrowLeft size={17} /> Kembali ke beranda</Link>
    </div>
  );
}

function LessonRoute() {
  const { lessonId } = useParams();
  return <LessonPage key={lessonId} />;
}

export default function App() {
  return (
    <ProgressProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/kurikulum" element={<Curriculum />} />
          <Route path="/asesmen" element={<Assessment />} />
          <Route path="/asesmen/:moduleId" element={<AssessmentTest />} />
          <Route path="/proyek" element={<Project />} />
          <Route path="/kenapa-go" element={<WhyGo />} />
          <Route path="/belajar/:lessonId" element={<LessonRoute />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ProgressProvider>
  );
}
