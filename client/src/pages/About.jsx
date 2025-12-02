import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/About.css';

export default function About() {
    return (
        <>
            <Header />
            <main className="about-container">
                <div className="about-content">
                    <h1>About Wildcats Help Desk</h1>
                    <div className="separator-line"></div>
                    
                    <section>
                        <h2>Our Mission</h2>
                        <p>
                            The Wildcats Help Desk is dedicated to providing streamlined support for the 
                            Cebu Institute of Technology - University community. We aim to bridge the gap 
                            between students and administration by ensuring every campus issue—from IT 
                            glitches to facility repairs—is heard, tracked, and resolved efficiently.
                        </p>
                    </section>

                    <section>
                        <h2>Why We Exist</h2>
                        <p>
                            Previously, reporting issues required physical forms and office visits. 
                            With Wildcats CLAW, we have digitized this process to save time and 
                            increase transparency. Our goal is a better, more responsive campus environment for everyone.
                        </p>
                    </section>
                </div>
            </main>
            <Footer />
        </>
    );
}