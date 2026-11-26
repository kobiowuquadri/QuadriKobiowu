import './App.css';
import { useLayoutEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home/Home';
import Success from './components/Contact/Success';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import BirthdayProvider from './components/Birthday/BirthdayProvider';
import ProjectDetails from './pages/ProjectDetails/ProjectDetails';
import ProjectsPage from './pages/Projects/ProjectsPage';
import BlogPage from './pages/Blog/BlogPage';
import BlogPostPage from './pages/Blog/BlogPostPage';
import { blogPosts } from './data/blogData';
import { projects } from './data/projectsData';

function RouteEffects() {
  const { pathname, hash, key } = useLocation();
  useLayoutEffect(() => {
    const anchor = hash && document.getElementById(hash.slice(1));
    if (anchor) anchor.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  useLayoutEffect(() => {
    const slug = pathname.split('/').pop();
    let title = 'Software Engineer';
    if (pathname === '/projects') title = 'Projects';
    if (pathname.startsWith('/project/')) title = projects.find((project) => project.id === slug)?.title || 'Project not found';
    if (pathname === '/blog') title = 'Engineering Blog';
    if (pathname.startsWith('/blog/')) title = blogPosts.find((post) => post.slug === slug)?.title || 'Article not found';
    document.title = `${title} · Quadri Kobiowu`;
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BirthdayProvider>
      <div className="portfolio">
        <RouteEffects />
        <a className="skip-link" href="#page-content">Skip to content</a>
        <Header />
        <div id="page-content" tabIndex="-1">
          <Routes>
            <Route index element={<Home />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/project/:id" element={<ProjectDetails />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/success" element={<Success />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BirthdayProvider>
  );
}
