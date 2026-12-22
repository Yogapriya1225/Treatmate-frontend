import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import ExploreFood from './pages/ExploreFood';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateTreat from './pages/CreateTreat';
import JoinGroup from './pages/JoinGroup';
import GroupDashboard from './pages/GroupDashboard';
import Recommendations from './pages/Recommendations';
import Checkout from './pages/Checkout';
import MyPlans from './pages/MyPlans';
import Profile from './pages/Profile';
import DemoAnalytics from './pages/DemoAnalytics';
import NotFound from './pages/NotFound';

const App = () => {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <div className="flex min-h-screen flex-col bg-white">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<ExploreFood />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/create-treat"
                  element={
                    <ProtectedRoute>
                      <CreateTreat />
                    </ProtectedRoute>
                  }
                />
                <Route path="/join/:inviteCode" element={<JoinGroup />} />
                <Route path="/group/:groupId" element={<GroupDashboard />} />
                <Route path="/group/:groupId/recommendations" element={<Recommendations />} />
                <Route path="/checkout/:groupId" element={<Checkout />} />
                <Route
                  path="/my-plans"
                  element={
                    <ProtectedRoute>
                      <MyPlans />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route path="/analytics" element={<DemoAnalytics />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
};

export default App;
