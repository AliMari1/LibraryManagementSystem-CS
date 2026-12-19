
import { useState } from 'react';
import './Styles.css';
import Login from './Components/Login';
import NavBar from './Components/NavBar';
import Dashboard from './pages/Dashboard';

function App() {
    const [user, setUser] = useState(null);

    return (
        <div className="min-h-screen flex flex-col">

            {/* Navigation Bar */}
            <NavBar />

            {/* Main Content */}
            <main className="flex-1 bg-gradient-to-br from-violet-700 via-purple-500 to-cyan-400 flex items-center justify-center">

                {!user ? (
                    <Login onLoginSuccess={setUser} />
                ) : (
                    <Dashboard />
                )}

            </main>


        </div>
    );
}

export default App;
