import { Link, useParams } from 'react-router-dom';
import { FiClock, FiBookOpen } from 'react-icons/fi';
import { blogPosts, readingMinutes } from '../../data/blogData';
import './blog.css';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return <main className="shell journal"><h1>Article not found</h1><Link className="text-link" to="/blog">Browse the blog</Link></main>;

  return (
    <main className="shell journal reading-page">
      <Link className="journal-read" to="/blog"><FiBookOpen />All articles</Link>
      <article>
        <header>
          <div className="article-meta"><span>{post.category}</span><span><FiClock />{readingMinutes(post)} min read</span></div>
          <h1>{post.title}</h1>
          <p className="article-byline">By Quadri Kobiowu</p>
        </header>
        <p className="article-lead">{post.introduction}</p>
        {post.sections.map((section) => <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.example && <figure className="article-example"><figcaption>{section.example.label}</figcaption><pre><code>{section.example.text}</code></pre></figure>}
        </section>)}
        <aside className="article-reference"><h2>Further reading</h2><a href={post.reference.url} className="text-link" target="_blank" rel="noreferrer">{post.reference.title}</a></aside>
      </article>
      <Link className="button button-dark" to="/blog">Back to the blog</Link>
    </main>
  );
}
