import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Contact.css';

export default function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message sent! We will get back to you shortly.");
    };

    return (
        <>
            <Header />
            <main className="contact-container">
                <div className="contact-card">
                    <h1>Contact Us</h1>
                    <p>Have questions? We'd love to hear from you.</p>
                    
                    <div className="contact-info">
                        <p><strong>Email:</strong> helpdesk@citu.edu.ph</p>
                        <p><strong>Phone:</strong> (032) 261-7741</p>
                        <p><strong>Office:</strong> CCS Department, Main Building</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Name</label>
                            <input type="text" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea rows="5" placeholder="How can we help?" required></textarea>
                        </div>
                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </main>
            <Footer />
        </>
    );
}