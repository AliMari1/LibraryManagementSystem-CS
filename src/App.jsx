import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Card from './Card.jsx'
import AddBook from './Buttons/AddBook.jsx'
import RemoveBook from './Buttons/RemoveBook.jsx'
import FindBook from './Buttons/FindBook.jsx'
import FindAuthor from './Buttons/FindAuthor.jsx'
import MainPage from './MainPage.jsx'
import LoginSignUp from './login-signup-folder/LoginSignUp.jsx'

function App() {
  return(


    <>
    <Header />
    <Footer />
    <Card />
    <AddBook />
    <RemoveBook />
    <FindBook />
    <FindAuthor />
    <MainPage isLoggedIn={true} userName="Ali" />
    <LoginSignUp />
    </>

  );

}

export default App