import { useNavigate } from 'react-router-dom'; 
import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import user_icon from '../images/user_icon.png';
import lock_icon from '../images/lock_icon.png';
import '../styles/RegisterRole.css';

export default function RegisterStudent() {
    const navigate = useNavigate();
    const [confirm, setConfirm] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== confirm) {
            alert('Passwords do not match');
            return;
        }

        if (window.confirm('Proceed with registration?')) {
            try {
                const response = await fetch('http://localhost:8080/api/auth/student/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    alert('Registration successful! Please login.');
                    navigate('/login');
                } else {
                    alert('Registration failed. Email might be taken.');
                }
            } catch (error) {
                console.error(error);
                alert('Backend error');
            }
        }
    };

    return (
        <>
            <title>Student Register - Help Desk</title>
            <Header />
            <main className="registerrole-container">
                <form onSubmit={handleSubmit}>
                    <h1>Student Registration</h1>
                    <p>Enter your details</p>
                    <hr />
                    
                    <div className="register-section">
                        <div className="rs-header">
                            <img src={user_icon} alt="User icon"/>
                            <h2>Personal Information</h2>
                        </div>
                        <div className="register-input">
                            <label>Full Name</label>
                            <input 
                                name="name"
                                type="text" 
                                placeholder="Juan Dela Cruz" 
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="register-section">
                        <div className="rs-header">
                            <img src={lock_icon} alt="Lock icon"/>
                            <h2>Login Credentials</h2>
                        </div>
                        <div className="register-input">
                            <label>Email</label>
                            <input 
                                name="email"
                                type="email" 
                                placeholder="juan@example.com"
                                value={formData.email} 
                                onChange={handleChange} 
                                required
                            />
                        </div>
                        <div className="register-input">
                            <label>Password</label>
                            <input 
                                name="password"
                                type="password" 
                                value={formData.password} 
                                onChange={handleChange} 
                                required
                            />
                        </div>
                        <div className="register-input">
                            <label>Confirm</label>
                            <input 
                                type="password" 
                                value={confirm} 
                                onChange={(e) => setConfirm(e.target.value)} 
                                required
                            />
                        </div>
                    </div>

                    <div className="register-buttons">
                        <button type="button" onClick={() => navigate('/register')}>Back</button>
                        <button type="submit">Register</button>
                    </div>
                </form>
            </main>
            <Footer />
        </>
    );
}