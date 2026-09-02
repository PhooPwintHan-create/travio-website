// ============================================================
// Travio - Ticket Page JavaScript
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    const container = document.getElementById('ticketContainer');
    const ticketData = JSON.parse(localStorage.getItem('Travio_ticket') || '{}');

    if (!ticketData.destination) {
        container.innerHTML = `
            <div class="ticket-header">
                <h2><i class="fas fa-ticket-alt"></i> No Ticket Found</h2>
                <p style="color:#64748b;">You haven't confirmed any booking yet.</p>
            </div>
            <div style="text-align:center; padding: 2rem 0;">
                <a href="booking.html" class="btn btn-primary">Start your booking</a>
                <a href="index.html" class="btn btn-outline" style="margin-left:0.5rem;">Back to home</a>
            </div>
        `;
        return;
    }

    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/A';
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    const paidAmount = Number(ticketData.paidAmount ?? ticketData.totalPaid ?? ticketData.total ?? 0);
    const remainingAmount = Number(ticketData.remainingAmount ?? Math.max((Number(ticketData.total || 0) - paidAmount), 0));
    const paymentPlanLabel = ticketData.paymentPlan === 'half' ? 'Half pay' : 'Full payment';

    container.innerHTML = `
        <div class="ticket-header">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
                <div>
                    <h2><i class="fas fa-ticket-alt"></i> Booking Confirmed</h2>
                    <p style="color:#64748b;">Thank you for choosing Travio</p>
                </div>
                <span class="ticket-status confirmed">✓ CONFIRMED</span>
            </div>
        </div>

        <div class="ticket-details">
            <div class="field">
                <label>Ticket Number</label>
                <div class="value">${ticketData.ticketNumber || 'N/A'}</div>
            </div>
            <div class="field">
                <label>Booking Reference</label>
                <div class="value">${ticketData.bookingReference || 'N/A'}</div>
            </div>
            <div class="field">
                <label>Destination</label>
                <div class="value">${ticketData.destination}</div>
            </div>
            <div class="field">
                <label>Travelers</label>
                <div class="value">${ticketData.travelers || 1}</div>
            </div>
            <div class="field">
                <label>Check-in</label>
                <div class="value">${formatDate(ticketData.checkin)}</div>
            </div>
            <div class="field">
                <label>Check-out</label>
                <div class="value">${formatDate(ticketData.checkout)}</div>
            </div>
            <div class="field">
                <label>Payment Method</label>
                <div class="value">${ticketData.paymentMethod || 'N/A'}</div>
            </div>
            <div class="field">
                <label>Payment Plan</label>
                <div class="value">${paymentPlanLabel}</div>
            </div>
            <div class="field">
                <label>Paid Now</label>
                <div class="value" style="color:#1e3a5f; font-size:1.3rem;">${paidAmount.toLocaleString('en-US')} MMK</div>
            </div>
            <div class="field">
                <label>Remaining Due</label>
                <div class="value">${remainingAmount.toLocaleString('en-US')} MMK</div>
            </div>
            ${ticketData.specialRequests ? `
            <div class="field" style="grid-column:1/-1;">
                <label>Special Requests</label>
                <div class="value">${ticketData.specialRequests}</div>
            </div>
            ` : ''}
            <div class="field" style="grid-column:1/-1;">
                <label>Booking Date</label>
                <div class="value">${formatDate(ticketData.bookingDate)}</div>
            </div>
        </div>

        <div class="ticket-footer">
            <p style="color:#64748b; font-size:0.9rem;">
                <i class="fas fa-envelope"></i> A confirmation email has been sent to your registered email.
            </p>
            <div style="margin-top:1rem; display:flex; gap:0.8rem; justify-content:center; flex-wrap:wrap;">
                <button onclick="window.print()" class="btn btn-outline">
                    <i class="fas fa-print"></i> Print Ticket
                </button>
                <a href="index.html" class="btn btn-primary">
                    <i class="fas fa-home"></i> Back to Home
                </a>
                <button onclick="localStorage.removeItem('Travio_ticket'); location.reload();" class="btn btn-outline">
                    <i class="fas fa-trash"></i> Clear Ticket
                </button>
            </div>
        </div>
    `;
});