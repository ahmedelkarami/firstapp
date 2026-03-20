// GlobalAppButton.jsx
// A reusable button component used by GlobalApp for navigation.

export default function GlobalAppButton(props) {
  return (
    <button onClick={props.onClick} type="button">
      {props.text}
    </button>
  );
}
