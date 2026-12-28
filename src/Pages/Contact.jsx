const Contact = () => {
  return (
    <section className="contactContainer">
      <h1>Contact</h1>
      <p>
        This is the <strong>Contact</strong> page I created using react{" "}
      </p>
      <button
        className="link btn"
        onClick={() => alert("You are already in the Contact page 😜😜")}
      >
        Click Here! To see the Contact Page
      </button>
    </section>
  );
};

export default Contact;
