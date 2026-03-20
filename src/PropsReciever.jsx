// i'll use This component to explain how to use props :

export default function PropsReciever(props) {

const name = props.name;

  return (
    <div>
      <h1>Hello, {name}!</h1>
    </div>
  );  

}