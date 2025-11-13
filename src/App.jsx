
import { useState } from 'react';
import { ShowSelection } from './components/ShowSelection';
import { ShowDetails } from './components/ShowDetails';
import showsData from './shows/data';

function App() {
  const [selectedShow, setSelectedShow] = useState(null);

  return (
    <div className="app">
      <header>
        <h1>React TV</h1>
        <ShowSelection 
          shows={showsData} 
          setSelectedShow={setSelectedShow} 
        />
      </header>
      <main>
        <ShowDetails show={selectedShow} />
      </main>
    </div>
  );
}

export default App;