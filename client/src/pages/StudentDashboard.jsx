import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Dashboard.css';

export default function StudentDashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [tickets, setTickets] = useState([]);
    const [category, setCategory] = useState('IT');
    const [description, setDescription] = useState('');

    useEffect(() => {
        const loggedInUser = JSON.parse(localStorage.getItem('user'));
        if (!loggedInUser) { navigate('/'); return; }
        setUser(loggedInUser);
        fetchTickets(loggedInUser.email);
    }, [navigate]);

    const fetchTickets = async (email) => {
        const res = await fetch(`http://localhost:8080/api/tickets/my-tickets?email=${email}`);
        if (res.ok) setTickets(await res.json());
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await fetch(`http://localhost:8080/api/tickets/create?email=${user.email}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ category, description })
        });
        setDescription('');
        fetchTickets(user.email);
    };

    return (
        <>
            <title>Dashboard - Help Desk</title>
            <Header userRole="student" />
            <main className="dashboard-container">
                <h1>Welcome, {user?.name}</h1>

                <h2>Report an Issue</h2>
                <form className="ticket-form" onSubmit={handleSubmit}>
                    <select value={category} onChange={e => setCategory(e.target.value)}>
                        <option value="IT">IT / Wifi</option>
                        <option value="Facility">Facility</option>
                        <option value="Grades">Academic</option>
                    </select>
                    <input 
                        type="text" 
                        placeholder="Describe the issue..." 
                        value={description} 
                        onChange={e => setDescription(e.target.value)} 
                        style={{ flex: 1 }} 
                        required
                    />
                    <button type="submit">Submit Ticket</button>
                </form>

                <h2>My Tickets</h2>
                <table className="tickets-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Category</th>
                            <th>Description</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tickets.map(ticket => (
                            <tr key={ticket.id}>
                                <td>{ticket.createdDate}</td>
                                <td>{ticket.category}</td>
                                <td>{ticket.description}</td>
                                <td style={{ color: ticket.status === 'RESOLVED' ? 'green' : 'gold', fontWeight: '600' }}>
                                    {ticket.status}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </main>
            <Footer />
        </>
    );
}