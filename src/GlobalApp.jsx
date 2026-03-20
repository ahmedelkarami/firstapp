// GlobalApp.jsx
// Main app container that renders the header and navigation buttons.

import { useState } from 'react';
import Header from './Header';
import GlobalAppButton from './GlobalAppButton';
import MainContent from './MainContent';

const pageColors = { Home: 'red', About: 'green', Contact: 'blue' };

export default function GlobalApp() {
  const [pageName, setPageName] = useState('Home');
  const [titleColor, setTitleColor] = useState(pageColors.Home);

  const handleChangePage = (newPage) => {
    setPageName(newPage);
    setTitleColor(pageColors[newPage] ?? 'black');
  };

  return (
    <div style={{  color: 'white' }}>
      <Header pageName={pageName} titleColor={titleColor} />

      <div style={{ marginTop: 16 }}>
        {Object.keys(pageColors).map((page) => (
          <GlobalAppButton
            key={page}
            text={`Go to ${page}`}
            onClick={() => handleChangePage(page)}
          />
        ))}
      </div>
      <MainContent pageName={pageName}/>
    </div>
  );
}
