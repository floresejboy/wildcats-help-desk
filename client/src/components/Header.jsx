import { useNavigate, Link } from 'react-router-dom';
import logo from '../images/citu_logo.png';
import '../styles/Header.css';

export default function Header({ userRole }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };

    const homeLink = userRole ? `/${userRole}` : '/';

    return (
        <header className="header-container">
            {/* Logo */}
            <Link to={homeLink}> <img src={logo} alt="CIT-U Logo"/> </Link>
            
            {/* Title Text */}
            <Link to={homeLink} className="site-name">
                <h1> Wildcats Help Desk </h1>
                <h2> Campus Issue Tracking System </h2>
            </Link>

            {/* Navigation Links - ONLY SHOW IF NOT LOGGED IN */}
            {!userRole && (
                <nav>
                    <ul>
                        <li> <Link to="/"> Home </Link> </li>
                        <li> <Link to="/about"> About </Link> </li>
                        <li> <Link to="/contact"> Contact </Link> </li>
                        <li> <Link to="/news"> News </Link> </li>
                    </ul>
                </nav>
            )}

            {/* Auth Buttons */}
            <div className="auth-buttons">
                {userRole ? (
                    // If logged in, show Logout
                    <button onClick={handleLogout}> Logout </button>
                ) : (
                    // If not logged in, show Login & Register
                    <>
                        <Link to="/login"> Login </Link>
                        <Link to="/register"> Register </Link>
                    </>
                )}
            </div>
        </header>
    );
}