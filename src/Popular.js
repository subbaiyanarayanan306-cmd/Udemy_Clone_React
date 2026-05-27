import c1 from "./Images/C-1.jpg";
import c2 from "./Images/C-2.jpg";
import c3 from "./Images/C-3.jpg";
import c4 from "./Images/C-4.jpg";

function Popular() {
  return (
    <div className="popular">

      <h1 className="Popular__title">Most Popular</h1>

      <p className="popular__subtitle">
        Pick Up the Best Fit
      </p>

      <div className="popular__container">

        {/* CARD-1 */}

        <div className="course-card">
          <img src={c1} alt="" />

          <h3>2023 Python Data Visaulization MasterClass</h3>

          <p>Col Steele</p>

          <p>4.9 ⭐⭐⭐⭐</p>

          <p>
            449 <del>999</del>
          </p>
        </div>

        {/* CARD-2 */}

        <div className="course-card">
          <img src={c2} alt="" />

          <h3>Web Development BootCamp 2023</h3>

          <p>Col Steele</p>

          <p>3.9 ⭐⭐⭐</p>

          <p>
            449 <del>999</del>
          </p>
        </div>

        {/* CARD-3 */}

        <div className="course-card">
          <img src={c3} alt="" />

          <h3>Basic to Advance Programming With Emc</h3>

          <p>Col Steele</p>

          <p>4.9 ⭐⭐⭐⭐</p>

          <p>
            449 <del>999</del>
          </p>
        </div>

        {/* CARD-4 */}

        <div className="course-card">
          <img src={c4} alt="" />

          <h3>Master UI/UX Designing with Figma</h3>

          <p>Col Steele</p>

          <p>4.9 ⭐⭐⭐⭐</p>

          <p>
            449 <del>999</del>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Popular;