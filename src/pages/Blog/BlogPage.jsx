import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiBookOpen, FiClock } from 'react-icons/fi';
import { blogPosts, readingMinutes } from '../../data/blogData';
import './blog.css';

const categories = ['All articles', ...new Set(blogPosts.map((post) => post.category))];

export default function BlogPage() {
  const [category, setCategory] = useState(categories[0]);
  const posts = category === categories[0] ? blogPosts : blogPosts.filter((post) => post.category === category);
  return (
    <main className="shell journal">
      <p className="eyebrow"><span className="eyebrow-line" />Blog</p>
      <h1>Engineering notes<span>.</span></h1>
      <p className="journal-intro">Field notes on building software, operating Linux services, and keeping AI-enabled platforms secure.</p>
      <div className="journal-filters" role="group" aria-label="Filter articles by topic">
        {categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <div className="journal-entries" aria-live="polite">
        {posts.map((post) => <article key={post.slug}>
          <div className="article-meta"><span>{post.category}</span><span><FiClock />{readingMinutes(post)} min read</span></div>
          <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
          <p>{post.summary}</p>
          <Link className="journal-read" to={`/blog/${post.slug}`} aria-label={`Read article: ${post.title}`}><FiBookOpen />Read article</Link>
        </article>)}
      </div>
    </main>
  );
}
