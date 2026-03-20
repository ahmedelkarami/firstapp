// Importing necessary libraries and components
// GLOBAL VARAIBLES
// globalthis definition
// END OF GLOBAL VARIABLES
import './App.css';
import GlobalApp from './GlobalApp';

import Footer from './Footer';

// App is the top-level component that renders the main GlobalApp container.
function App() {

  return (
    <div className="App">
      {/* Header section */}
      <GlobalApp />
      {/* Main content area */}
      
      

      {/* Footer section */}  
      {/* <Footer /> */}
    </div>
  );
}

export default App;
