const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'React Router', 'Git & GitHub', 'Firebase', 'Bootstrap', 'REST APIs']

export default function About() {
  return (
    <>
      <h1>About <span className="gradient-text">Me</span></h1>

      <div className="about">
        {/* Replace this with a photo: <img className="avatar" src="./me.jpg" alt="My photo" /> */}
        <div className="avatar">YN</div>

        <div>
          <p>
            Hi! I'm a student at Gachon University studying web programming. I enjoy turning
            ideas into working websites and I'm currently learning how to build modern
            single page apps with React.
          </p>
          <p>
            Outside of class I like working on team projects, trying new tools, and
            improving my older code. Write two or three sentences about your own interests here.
          </p>
        </div>
      </div>

      <h2>Skills</h2>
      <ul className="skills">
        {skills.map(s => <li key={s}>{s}</li>)}
      </ul>

      <h2>Education</h2>
      <div className="timeline">
        <div className="item">
          <strong>Gachon University</strong>
          <span className="muted">Bachelor's degree · 20XX – present</span>
        </div>
        <div className="item">
          <strong>Web Programming (K0126_002)</strong>
          <span className="muted">HTML, CSS, JavaScript, React, React Router</span>
        </div>
      </div>
    </>
  )
}
