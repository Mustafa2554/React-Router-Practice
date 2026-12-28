const About = () => {
  return (
    <section className="aboutContainer">
      <h1>About</h1>
      <p>
        This is the <strong>About</strong> page I created using react{" "}
      </p>
      <button
        className="link btn"
        onClick={() => alert("You are already in the about page 😜😜")}
      >
        Click Here! To see the About Page
      </button>
    </section>
  );
};

export default About;
