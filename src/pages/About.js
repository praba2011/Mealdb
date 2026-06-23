function About() {
  return (
    <div className="container">

      <h1>About</h1>

      <p>
        This React project uses TheMealDB API
        to display meal details.
      </p>

      <a
        href="https://www.themealdb.com/api.php"
        target="_blank"
        rel="noreferrer"
      >
        API Documentation
      </a>

    </div>
  );
}

export default About;