const Home = () => {
  return (
    <section className="homeContainer">
      <h1>Home</h1>
      <p>
        This is the <strong>Home</strong> page I created using react{" "}
      </p>
      <button
        className="link btn"
        onClick={() => alert("You are already in the Home page 😜😜")}
      >
        Click Here! To see the Home Page
      </button>
    </section>
  );
};

export default Home;
