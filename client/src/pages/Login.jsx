import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import user_icon from '../images/user_icon.png';
import email_icon from '../images/email_icon.png';
import lock_icon from '../images/lock_icon.png';
import '../styles/Login.css';

export default function Login() {
    const navigate = useNavigate();
    const [role, setRole] = useState('student');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        const url = `http://localhost:8080/api/auth/${role}/login`;

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                const user = await response.json();
                localStorage.setItem('user', JSON.stringify(user));
                if (role === 'student') navigate('/student');
                else navigate('/staff');
            } else {
                alert('Invalid Credentials');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Backend error');
        }
    };

    return (
        <>
            <Header />
            <main className="login-container">
                <form onSubmit={handleLogin}>
                    <h1>Wildcats Help Desk</h1>
                    <p>Login to your account</p>
                    <hr />
                    
                    <div className="login-input">
                        <div className="input-label">
                            <img src={user_icon} alt="Role"/>
                            <label>Role</label>
                        </div>
                        <select value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="student">STUDENT</option>
                            <option value="staff">STAFF</option>
                        </select>
                    </div>

                    <div className="login-input">
                        <div className="input-label">
                            <img src={email_icon} alt="Email"/>
                            <label>Email</label>
                        </div>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>

                    <div className="login-input">
                        <div className="input-label">
                            <img src={lock_icon} alt="Password"/>
                            <label>Password</label>
                        </div>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>

                    <div className="login-buttons">
                        <button type="button" className="secondary">Cancel</button>
                        <button type="submit" className="primary">Login</button>
                    </div>
                </form>
            </main>
            <Footer />
        </>
    );
}