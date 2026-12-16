import './Styles.css';
import Login from './Components/Login';
import NavBar from './Components/NavBar';

function App() {
    return (
        <div className="min-h-screen flex flex-col">

            {/* Navigation Bar */}
            <NavBar />

            {/* Login Background */}
            <main className="flex-1 bg-gradient-to-br from-violet-700 via-purple-500 to-cyan-400 flex items-center justify-center">

                <Login />

            </main>

        </div>
    );
}

export default App;