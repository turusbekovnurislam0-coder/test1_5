import "./newFlower.css";
import newFlowerImg from "../../images/3.png";

export default function NewFlower() {
  return (
    <section className="new-flower">

      <div className="new-flower-container">
        <div className="new-flower-image-block">
          <img src={newFlowerImg} alt="Новые артефакты" className="new-flower-image" />
        </div>


      </div>
    </section>
  );
}
