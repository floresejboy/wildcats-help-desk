import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllTickets, resolveTicket } from '../api/tickets'; 
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/StaffDashboard.css';

export default function StaffDashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [tickets, setTickets] = useState([]);

    useEffect(() => {
        const loggedInUser = JSON.parse(localStorage.getItem('user'));
        if (!loggedInUser) {
            navigate('/login');
            return;
        }
        setUser(loggedInUser);
        fetchData();
    }, [navigate]);

    const fetchData = async () => {
        const data = await getAllTickets();
        setTickets(data);
    };

    const handleResolve = async (id) => {
        if(window.confirm('Mark this ticket as resolved?')) {
            const success = await resolveTicket(id);
            if (success) fetchData(); // Refresh list
        }
    };

    return (
        <>
            <title>Staff Dashboard - Wildcats Help Desk</title>
            <Header userRole="staff"/>
            <main className="staffdashboard-container">
                <h1>Welcome, {user?.name}</h1>
                
                <h2>Pending Tickets</h2>
                <table className="borrows-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Student</th>
                            <th>Category</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tickets.map(ticket => (
                            <tr key={ticket.id}>
                                <td>{ticket.createdDate}</td>
                                <td>{ticket.student?.name}</td>
                                <td>{ticket.category}</td>
                                <td>{ticket.description}</td>
                                <td style={{ 
                                    color: ticket.status === 'RESOLVED' ? 'green' : '#F7C301', 
                                    fontWeight: '600' 
                                }}>
                                    {ticket.status}
                                </td>
                                <td>
                                    {ticket.status !== 'RESOLVED' && (
                                        <button onClick={() => handleResolve(ticket.id)}>
                                            RESOLVE
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </main>
            <Footer/>
        </>
    );
}