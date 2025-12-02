import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Register.css';

export default function Register() {
    return (
        <>
            <title>Register - Wildcats Help Desk</title>
            <Header />
            <main className="register-container">
                <div>
                    <h1>User Registration</h1>
                    <p>Please select your role:</p>
                    <hr />
                    <Link to="/register/student">STUDENT</Link>
                    <p>or</p>
                    <Link to="/register/staff">STAFF</Link>
                </div>
            </main>
            <Footer />
        </>
    );
}