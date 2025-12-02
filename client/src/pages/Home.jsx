import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero from '../images/laptop_hero.jpg'; 
import process from '../images/borrow_process.png'; 
import '../styles/Home.css';

export default function Home() {
    return (
        <>
            <Header />
            <main className="home-container">
                <img src={hero} alt="Campus Support Team" />
                <div className="get-started-overlay">
                    <h3>WE ARE HERE TO HELP!</h3>
                    <p>
                        Experiencing issues with campus facilities or IT? <br/>
                        Submit a ticket and our staff will resolve it. <br/>
                        Create an account now to get started!
                    </p>
                    <Link to="/register">Submit a Ticket</Link>
                </div>
                <div className="borrow-process">
                    <h3>HOW IT WORKS</h3>
                    <img src={process} alt="Help Desk Process" />
                </div>
            </main>
            <Footer />
        </>
    );
}