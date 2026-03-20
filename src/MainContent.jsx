import MainUsermanagement from "./MainUsermanagement";

export default function MainContent(props) {
    if(props.pageName==='Home'){
        return (<MainUsermanagement/>);
    }
    else if(props.pageName==='About'){
        return (
        <>
        <div style={{ backgroundColor: 'lightblue', padding: '1rem' }}>
          <div>
            <h2>About Us</h2>
          </div>
        </div>      
        </>
    );

    }
    else return (
        <div style={{ backgroundColor: 'lightgray', padding: '1rem' }}>
          hello {props.pageName}
        </div>
      )
}
