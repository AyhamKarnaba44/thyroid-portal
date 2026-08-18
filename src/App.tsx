import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/context/ToastContext";

import { PublicLayout } from "@/components/layout/PublicLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";

import { HomePage } from "@/pages/HomePage";
import { DiseasesListPage } from "@/pages/DiseasesListPage";
import { DiseaseDetailPage } from "@/pages/DiseaseDetailPage";
import { SymptomsListPage } from "@/pages/SymptomsListPage";
import { SymptomDetailPage } from "@/pages/SymptomDetailPage";
import { ArticlesListPage } from "@/pages/ArticlesListPage";
import { ArticleDetailPage } from "@/pages/ArticleDetailPage";
import { FAQPage } from "@/pages/FAQPage";
import { AboutPage } from "@/pages/AboutPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PlaceholderPage } from "@/pages/PlaceholderPage";

import { AdminLoginPage } from "@/pages/admin/AdminLoginPage";
const AdminDashboardHomePage = lazy(() =>
  import("@/pages/admin/AdminDashboardHomePage").then((m) => ({ default: m.AdminDashboardHomePage }))
);
import { AdminArticlesPage } from "@/pages/admin/AdminArticlesPage";
import { AdminDiseasesPage } from "@/pages/admin/AdminDiseasesPage";
import { AdminSymptomsPage } from "@/pages/admin/AdminSymptomsPage";
import { AdminCategoriesPage } from "@/pages/admin/AdminCategoriesPage";
import { AdminAuthorsPage } from "@/pages/admin/AdminAuthorsPage";
import { lazy, Suspense } from "react";
import { AdminFAQPage } from "@/pages/admin/AdminFAQPage";
import { AdminMediaPage } from "@/pages/admin/AdminMediaPage";
import { AdminUsersPage } from "@/pages/admin/AdminUsersPage";
import { AdminSettingsPage } from "@/pages/admin/AdminSettingsPage";

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            {/* Public site */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/diseases" element={<DiseasesListPage />} />
              <Route path="/diseases/:slug" element={<DiseaseDetailPage />} />
              <Route path="/symptoms" element={<SymptomsListPage />} />
              <Route path="/symptoms/:slug" element={<SymptomDetailPage />} />
              <Route path="/articles" element={<ArticlesListPage />} />
              <Route path="/articles/:slug" element={<ArticleDetailPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route
                path="/privacy"
                element={<PlaceholderPage title="سياسة الخصوصية" description="سيتم إضافة محتوى سياسة الخصوصية قريباً." />}
              />
              <Route
                path="/terms"
                element={<PlaceholderPage title="شروط الاستخدام" description="سيتم إضافة محتوى شروط الاستخدام قريباً." />}
              />
              <Route
                path="/disclaimer"
                element={
                  <PlaceholderPage
                    title="إخلاء المسؤولية"
                    description="المحتوى المقدم في منصة درقية لأغراض تعليمية فقط ولا يغني عن استشارة الطبيب المختص."
                  />
                }
              />
              <Route
                path="/policy"
                element={<PlaceholderPage title="سياسة المحتوى" description="نلتزم بمراجعة كل محتوى طبي مع مختصين قبل النشر." />}
              />
              <Route
                path="/contact"
                element={<PlaceholderPage title="اتصل بنا" description="للتواصل معنا يرجى إرسال بريد إلكتروني إلى فريق درقية." />}
              />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* Admin */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route
                index
                element={
                  <Suspense fallback={<div className="p-6 text-body-md text-on-surface-variant">جاري التحميل...</div>}>
                    <AdminDashboardHomePage />
                  </Suspense>
                }
              />
              <Route path="articles" element={<AdminArticlesPage />} />
              <Route path="diseases" element={<AdminDiseasesPage />} />
              <Route path="symptoms" element={<AdminSymptomsPage />} />
              <Route path="categories" element={<AdminCategoriesPage />} />
              <Route path="authors" element={<AdminAuthorsPage />} />
              <Route path="faq" element={<AdminFAQPage />} />
              <Route path="media" element={<AdminMediaPage />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
