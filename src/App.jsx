import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Pages & Layout Imports
import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/dashboard/Dashboard';
import CreateQuiz from './pages/quiz/CreateQuiz';
import AIGenQuiz from './pages/quiz/AIGenQuiz';
import AttemptQuiz from './pages/quiz/AttemptQuiz';
import Result from './pages/quiz/Result';
import AdminManage from './pages/admin/AdminManage';

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected Dashboard Routes */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/quiz/create" element={<CreateQuiz />} />
          <Route path="/quiz/ai-gen" element={<AIGenQuiz />} />
          <Route path="/quiz/attempt/:id" element={<AttemptQuiz />} />
          <Route path="/quiz/result/:id" element={<Result />} />
          <Route path="/admin" element={<AdminManage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
