import Hero from '../../components/Hero/Hero';
import About from '../../components/About/About';
import Projects from '../../components/Projects/Projects';
import Experience from '../../components/Experience/Experience';
import Skills from '../../components/Skills/Skills';
import Services from '../../components/Services/Services';
import Contact from '../../components/Contact/Contact';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../data/blogData';

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Projects />
      <About />
      <Experience />
      <Skills />
      <section className="section-block">
        <div className="shell">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="eyebrow-line" />From the blog</p><h2 className="section-title">Engineering notes</h2></div>
            <Link to="/blog" className="text-link">All articles</Link>
          </div>
          <div className="note-list">
            {blogPosts.map((post) => <Link key={post.slug} to={`/blog/${post.slug}`}><span className="note-category">{post.category}</span><h3>{post.title}</h3><span className="note-read">Read article</span></Link>)}
          </div>
        </div>
      </section>
      <Contact />
    </main>
  );
}
