import { FiFileText } from 'react-icons/fi';
import myCV from '../../assets/QUADRI_ KOBIOWU_ CV.pdf';
import profileImage from '../../assets/devquat01-profile.jpg';

export default function About() {
  return (
    <section id="about" className="section-block">
      <div className="shell about-layout">
        <img className="about-portrait" src={profileImage} alt="Quadri Kobiowu" width="280" height="280" loading="lazy" />
        <h2 className="section-title">About me</h2>
        <div className="about-profile">
          <p>I’m a software engineer based in Nigeria. My work spans backend engineering, web and mobile development, and mentoring young developers.</p>
          <p>I founded <a className="founder-link" href="https://www.uigist.com/" target="_blank" rel="noreferrer">UI Gist</a>, a campus platform for University of Ibadan students, and <a className="founder-link" href="https://www.sabiiq.com/" target="_blank" rel="noreferrer">SabiIQ</a>, an exam preparation platform for Nigerian students.</p>
          <p>I like working on questions with consequences. What happens if a payment request arrives twice? Who can read a customer’s data? How does the team know a worker has stopped?</p>
          <a className="button button-dark" href={myCV} target="_blank" rel="noreferrer"><FiFileText />View résumé</a>
        </div>
      </div>
    </section>
  );
}
