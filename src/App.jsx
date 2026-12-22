import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import LoadingFallback from './components/LoadingFallback.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Subjects = lazy(() => import('./pages/Subjects.jsx'));
const SubjectDetails = lazy(() => import('./pages/SubjectDetails.jsx'));
const TopicLearning = lazy(() => import('./pages/TopicLearning.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

export default function App() {
  return (
    <Suspense fallback={<LoadingFallback label="Loading page..." />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/subjects/:subjectId" element={<SubjectDetails />} />
          <Route
            path="/subjects/:subjectId/topics/:topicId"
            element={<TopicLearning />}
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
