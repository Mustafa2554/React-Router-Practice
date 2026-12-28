import React from "react";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <section>
      <img
        src="https://imgs.search.brave.com/HorsIrIBJhSLDBMct4HXGBmt4ynCmkT_8oisLuk59Dk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTI5/NTY4OTY5OS92ZWN0/b3IvcHJpbnQuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPW82/VnpIdlZld2M0Sm5E/WkFBZU9NQWpsOHc2/WDZjTGUwTTRxbC1m/bERLZFU9"
        alt="404 error image"
        style={{ marginTop: 50 }}
      />

      <button>
        <Link to="/" className="link btn">
          Go to homepage
        </Link>
      </button>
    </section>
  );
};

export default NotFound;
