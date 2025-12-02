// GET: Fetch all tickets for the staff dashboard
export const getAllTickets = async () => {
    try {
        const response = await fetch('http://localhost:8080/api/tickets/all');
        if (!response.ok) {
            throw new Error('Failed to fetch tickets');
        }
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
};

// PUT: Mark a ticket as resolved
export const resolveTicket = async (id) => {
    try {
        const response = await fetch(`http://localhost:8080/api/tickets/resolve/${id}`, {
            method: 'PUT'
        });
        
        if (response.ok) {
            alert('Ticket Resolved!');
            return true;
        } else {
            throw new Error('Failed to update ticket status');
        }
    } catch (error) {
        alert(error.message);
        return false;
    }
};