import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import useScrollToTop from '../hooks/useScrollToTop'
import MainLayout from '../layouts/MainLayout'
import AboutPage from '../pages/AboutPage'
import ArticleDetailPage from '../pages/ArticleDetailPage'
import ArticlesPage from '../pages/ArticlesPage'
import ContactPage from '../pages/ContactPage'
import GalleryPage from '../pages/GalleryPage'
import HomePage from '../pages/HomePage'
import NotFoundPage from '../pages/NotFoundPage'
import ProjectsPage from '../pages/ProjectsPage'
import SoftwarePage from '../pages/SoftwarePage'
import TestimonialsPage from '../pages/TestimonialsPage'

function ScrollManager() {
  useScrollToTop()
  return null
}

function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="gioi-thieu" element={<AboutPage />} />
          <Route path="bai-viet" element={<ArticlesPage />} />
          <Route path="bai-viet/:slug" element={<ArticleDetailPage />} />
          <Route path="du-an" element={<ProjectsPage />} />
          <Route path="phan-mem" element={<SoftwarePage />} />
          <Route path="thu-vien-anh" element={<GalleryPage />} />
          <Route path="chia-se" element={<TestimonialsPage />} />
          <Route path="lien-he" element={<ContactPage />} />
          <Route path="404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter
