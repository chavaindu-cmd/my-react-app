
function Popup(props) {
  return (
    <div className="popup-overlay">

      <div className="popup">

        <button onClick={props.onClose}>X</button>

        <h2>{props.name}</h2>

        <img src={props.screenshot} alt={props.name} />

        <p>{props.description}</p>

        <p><b>Tech used:</b> {props.tech}</p>

        <p><b>What I learned:</b> {props.learned}</p>

        <p><b>My role:</b> {props.role}</p>

        <p><b>Challenges:</b> {props.challenges}</p>

        <a href={props.github} target="_blank" rel="noreferrer">
          View GitHub
        </a>

      </div>

    </div>
  );
}

export default Popup;
