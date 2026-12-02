import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Card from './Card.jsx'
import AddBookButton from './AddBookButton.jsx';
import { useState } from 'react';


function App () {

  // Array of books
  const [names, setNames] = useState([]);

  function handleAddBook() {
    setNames([...names, "new name"]);
  }
  

  return(
    <>
      <Header/>
      <Footer/>
      <Card/>
      <AddBookButton onAddBook={handleAddBook} />
    </>
  );
}

export default App