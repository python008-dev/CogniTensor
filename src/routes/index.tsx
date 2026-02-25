import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '../store';
import { DashboardLayout, AuthLayout, LandingLayout } from '../layouts';

// Pages
import { LandingPage } from '../pages/Landing';
import { LoginPage } from '../pages/Auth/Login';
import { RegisterPage } from '../pages/Auth/Register';
import { ForgotPasswordPage } from '../pages/Auth/ForgotPassword';
import { RoleSelectorPage } from '../pages/Auth/RoleSelector';
import { NotFoundPage } from '../pages/NotFound';

// Admin Pages
import { 
  AdminDashboard, 
  AdminEmployeesPage, 
  AdminProjectsPage, 
  AdminSkillsPage, 
  AdminReportsPage,
  AdminCertificationsPage,
  AdminSettingsPage
} from '../pages/Admin';

// Manager Pages
import { 
  ManagerDashboard, 
  ManagerProjectDetailsPage, 
  ManagerTeamPage 
} from '../pages/Manager';

// Employee Pages
import { 
  EmployeeDashboard, 
  EmployeeProfilePage, 
  EmployeeSkillsPage, 
  EmployeeFeedbackPage 
} from '../pages/Employee';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export function AppRouter() {
  const { isAuthenticated } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Routes */}
        <Route
          path="/"
          element={
            <LandingLayout>
              <LandingPage />
            </LandingLayout>
          }
        />

        {/* Auth Routes */}
        <Route
          path="/login"
          element={
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          }
        />
        <Route
          path="/register"
          element={
            <AuthLayout>
              <RegisterPage />
            </AuthLayout>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <AuthLayout>
              <ForgotPasswordPage />
            </AuthLayout>
          }
        />
        <Route
          path="/role-selector"
          element={
            <AuthLayout>
              <RoleSelectorPage />
            </AuthLayout>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AdminDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/employees"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AdminEmployeesPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/projects"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AdminProjectsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/skills"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AdminSkillsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AdminReportsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/certifications"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AdminCertificationsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AdminSettingsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Manager Routes */}
        <Route
          path="/manager"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <ManagerDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/projects"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <ManagerDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/projects/:id"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <ManagerProjectDetailsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/team"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <ManagerTeamPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/matches"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <ManagerDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager/create-project"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <ManagerDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Employee Routes */}
        <Route
          path="/employee"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <EmployeeDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/profile"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <EmployeeProfilePage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/skills"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <EmployeeSkillsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/feedback"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <EmployeeFeedbackPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/projects"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <EmployeeDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/certifications"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <EmployeeDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/performance"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <EmployeeDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Catch All */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
