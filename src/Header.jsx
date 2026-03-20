
function Title(props) {
  return (
    <h1 id="titre" style={{ color: props.titleColor }}>
      Welcome to {props.pageName}
    </h1>
  );
}

export default function Header(props) {
  return (
    <>
    <section className="Header">
     <Title pageName={props.pageName} titleColor={props.titleColor}/>
    </section>
    </>
  );
}