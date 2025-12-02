import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/News.css';

export default function News() {
    const newsItems = [
        {
            id: 1,
            date: "Dec 01, 2023",
            title: "System Maintenance Scheduled",
            content: "The Wildcats Help Desk will undergo scheduled maintenance on Saturday from 10 PM to 2 AM."
        },
        {
            id: 2,
            date: "Nov 28, 2023",
            title: "New Feature: Ticket Tracking",
            content: "Students can now see real-time updates on their ticket status directly from the dashboard."
        },
        {
            id: 3,
            date: "Nov 15, 2023",
            title: "Welcome to Wildcats Help Desk!",
            content: "We are excited to launch the new centralized support system for CIT-U students and staff."
        }
    ];

    return (
        <>
            <Header />
            <main className="news-container">
                <h1>Latest Announcements</h1>
                <div className="news-grid">
                    {newsItems.map(item => (
                        <div key={item.id} className="news-card">
                            <span className="news-date">{item.date}</span>
                            <h3>{item.title}</h3>
                            <p>{item.content}</p>
                            <button>Read More</button>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </>
    );
}