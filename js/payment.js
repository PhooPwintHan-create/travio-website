
const FORMSPREE_PAYMENT_ENDPOINT = 'https://formspree.io/f/moeqdbze';

// Load booking details, validate payment information, and create a ticket.
document.addEventListener('DOMContentLoaded', function() {
    let generatedOtp = '';

    function money(value) {
        return `${Number(value || 0).toLocaleString('en-US')} MMK`;
    }

    function setCustomerDetails() {
        const session = getSession ? getSession() : null;
        const user = getCurrentUser ? getCurrentUser() : null;
        const nameInput = document.getElementById('cardName');
        const emailInput = document.getElementById('cardEmail');

        if (nameInput && !nameInput.value && user?.name) {
            nameInput.value = user.name;
        }

        if (emailInput && !emailInput.value && session?.email) {
            emailInput.value = session.email;
        }
    }

    // Display the booking saved by the booking page.
    function loadBookingSummary() {
        const bookingData = JSON.parse(localStorage.getItem('Travio_booking') || '{}');
        const summaryEl = document.querySelector('.booking-summary');

        if (summaryEl) {
            if (bookingData.destination) {
                const bookingId = bookingData.bookingId || bookingData.bookingReference || 'N/A';
                const customerName = bookingData.customerName || 'Traveler';
                const packageName = bookingData.packageName || bookingData.destination || 'Tour Package';
                const total = Number(bookingData.total || 0);

                summaryEl.innerHTML = `
                    <h3>Your booking</h3>
                    <div class="item"><span>Booking ID</span><span>${bookingId}</span></div>
                    <div class="item"><span>Package Name</span><span>${packageName}</span></div>
                    <div class="item"><span>Customer Name</span><span>${customerName}</span></div>
                    <div class="item"><span>Destination</span><span>${bookingData.destination}</span></div>
                    <div class="item"><span>Check-in</span><span>${bookingData.checkin}</span></div>
                    <div class="item"><span>Check-out</span><span>${bookingData.checkout}</span></div>
                    <div class="item"><span>Travelers</span><span>${bookingData.travelers}</span></div>
                    <div class="item"><span>Reference</span><span>${bookingData.bookingReference || 'N/A'}</span></div>
                    <div class="item"><span>Total Amount</span><span>${money(total)}</span></div>
                    <div class="total"><span>Amount Due</span><span>${money(total)}</span></div>
                `;
            } else {
                summaryEl.innerHTML = `
                    <h3>No booking found</h3>
                    <p style="color:#64748b; margin-top:0.5rem;">Please complete your booking first.</p>
                    <a href="booking.html" class="btn btn-primary" style="margin-top:1rem;">Go to booking</a>
                `;
            }
        }
    }

    // Update the amount due when the customer switches payment plans.
    function updatePaymentPlan() {
        const bookingData = JSON.parse(localStorage.getItem('Travio_booking') || '{}');
        const total = Number(bookingData.total || 0);
        const planInputs = document.querySelectorAll('input[name="paymentPlan"]');
        const selectedPlan = [...planInputs].find(input => input.checked)?.value || 'full';
        const expiryInput = document.getElementById('expiry');
        const dueNow = selectedPlan === 'half' ? Math.round(total / 2) : total;
        const remaining = Math.max(total - dueNow, 0);

        if (expiryInput) {
            expiryInput.value = dueNow > 0 ? String(dueNow).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '';
        }

        const summaryEl = document.querySelector('.booking-summary');
        if (summaryEl && bookingData.destination) {
            const totalEl = summaryEl.querySelector('.total');
            if (totalEl) totalEl.innerHTML = `<span>Amount Due</span><span>${money(dueNow)}</span>`;

            const itemEls = summaryEl.querySelectorAll('.item');
            if (itemEls.length >= 9) {
                const totalAmount = itemEls[8];
                if (totalAmount) totalAmount.innerHTML = `<span>Total Amount</span><span>${money(total)}</span>`;
            }
        }
    }

    loadBookingSummary();
    setCustomerDetails();
    updatePaymentPlan();

    const paymentForm = document.getElementById('paymentForm');
    const sendOtpBtn = document.getElementById('sendOtpBtn');
    const otpStatus = document.getElementById('otpStatus');

    document.querySelectorAll('input[name="paymentPlan"]').forEach(input => {
        input.addEventListener('change', updatePaymentPlan);
    });

    if (sendOtpBtn) {
        sendOtpBtn.addEventListener('click', function() {
            const phoneInput = document.getElementById('cardNumber');
            const phoneValue = phoneInput?.value?.replace(/\s/g, '') || '';

            if (!/^09\d{9,10}$/.test(phoneValue)) {
                otpStatus.className = 'otp-status error';
                otpStatus.textContent = 'Phone number is invalid. Use format 09XXXXXXXXX.';
                showToast('⚠️ Please enter a valid Myanmar phone number', 'warning');
                return;
            }

            generatedOtp = String(Math.floor(100000 + Math.random() * 900000));
            otpStatus.className = 'otp-status success';
            otpStatus.textContent = `OTP sent to ${phoneInput.value}. Use code: ${generatedOtp}`;
            showToast(`📲 OTP sent to ${phoneInput.value}`, 'success');
        });
    }

    if (paymentForm) {
        const cardInput = document.getElementById('cardNumber');
        if (cardInput) {
            cardInput.addEventListener('input', function(e) {
                let value = this.value.replace(/\D/g, '');
                if (value.length > 11) value = value.slice(0, 11);
                let formatted = '';
                for (let i = 0; i < value.length; i++) {
                    if (i === 3 || i === 6 || i === 9) formatted += ' ';
                    formatted += value[i];
                }
                this.value = formatted.trim();
                if (otpStatus) {
                    otpStatus.className = 'otp-status';
                    otpStatus.textContent = 'OTP not sent yet.';
                }
                generatedOtp = '';
            });
        }

        const expiryInput = document.getElementById('expiry');
        if (expiryInput) {
            expiryInput.addEventListener('input', function(e) {
                let value = this.value.replace(/\D/g, '');
                if (value.length > 8) value = value.slice(0, 8);
                this.value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            });
        }

        const cvcInput = document.getElementById('cvc');
        if (cvcInput) {
            cvcInput.addEventListener('input', function(e) {
                if (this.value.length > 6) this.value = this.value.slice(0, 6);
            });
        }

        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (!isLoggedIn()) {
                showToast('🔐 Please log in to complete payment', 'warning');
                setTimeout(() => window.location.href = 'login.html', 500);
                return;
            }

            const cardName = document.getElementById('cardName')?.value?.trim();
            const cardEmail = document.getElementById('cardEmail')?.value?.trim();
            const cardNumber = document.getElementById('cardNumber')?.value?.trim();
            const expiry = document.getElementById('expiry')?.value?.trim();
            const cvc = document.getElementById('cvc')?.value?.trim();

            if (!cardName || !cardEmail || !cardNumber || !expiry || !cvc) {
                showToast('⚠️ Please fill in all payment details', 'warning');
                return;
            }

            const cleanCard = cardNumber.replace(/\s/g, '');
            if (!/^09\d{9,10}$/.test(cleanCard)) {
                showToast('⚠️ Please enter a valid Myanmar phone number', 'warning');
                return;
            }

            if (!generatedOtp) {
                showToast('📨 Please send the OTP to your phone first', 'warning');
                return;
            }

            if (cvc !== generatedOtp) {
                showToast('⚠️ OTP code is incorrect. Please check your message.', 'error');
                return;
            }

            const cleanAmount = expiry.replace(/,/g, '');
            if (!/^\d+$/.test(cleanAmount) || Number(cleanAmount) <= 0) {
                showToast('⚠️ Please enter a valid amount in MMK', 'warning');
                return;
            }

            const plan = document.querySelector('input[name="paymentPlan"]:checked')?.value || 'full';
            const total = Number(JSON.parse(localStorage.getItem('Travio_booking') || '{}').total || 0);
            const dueNow = plan === 'half' ? Math.round(total / 2) : total;
            if (Number(cleanAmount) !== dueNow) {
                showToast(`⚠️ Amount must be ${dueNow.toLocaleString()} MMK for the selected payment plan`, 'warning');
                return;
            }

            const bookingData = JSON.parse(localStorage.getItem('Travio_booking') || '{}');
            const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.closest('.payment-option')?.querySelector('strong')?.textContent || 'KPay';
            const transactionId = 'TRX-' + Date.now().toString().slice(-8) + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
            const remainingAmount = Math.max(total - dueNow, 0);

            const ticketData = {
                ...bookingData,
                customerName: cardName,
                customerEmail: cardEmail,
                paymentDate: new Date().toISOString(),
                paymentMethod,
                transactionId,
                ticketNumber: 'TK-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
                paymentStatus: 'paid',
                paymentPlan: plan,
                paidAmount: dueNow,
                remainingAmount,
                totalPaid: dueNow
            };

            localStorage.setItem('Travio_ticket', JSON.stringify(ticketData));
            localStorage.setItem('Travio_booking', JSON.stringify({
                ...bookingData,
                customerName: cardName,
                customerEmail: cardEmail,
                paymentStatus: 'paid',
                paymentPlan: plan,
                paidAmount: dueNow,
                remainingAmount
            }));

            const formData = new FormData();
            formData.append('_subject', 'New Travio payment received');
            formData.append('fullName', cardName);
            formData.append('email', cardEmail);
            formData.append('phone', cardNumber);
            formData.append('paymentMethod', paymentMethod);
            formData.append('paymentPlan', plan);
            formData.append('amount', cleanAmount);
            formData.append('transactionId', transactionId);
            formData.append('destination', bookingData.destination || 'N/A');
            formData.append('checkin', bookingData.checkin || 'N/A');
            formData.append('checkout', bookingData.checkout || 'N/A');
            formData.append('travelers', bookingData.travelers || 'N/A');
            formData.append('bookingReference', bookingData.bookingReference || bookingData.bookingId || 'N/A');
            formData.append('total', String(total));
            formData.append('paidAmount', String(dueNow));
            formData.append('remainingAmount', String(remainingAmount));
            formData.append('bookingData', JSON.stringify(bookingData));

            const submitButton = paymentForm.querySelector('button[type="submit"]');
            const originalText = submitButton?.textContent || 'Pay now';
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'Processing...';
            }

            fetch(FORMSPREE_PAYMENT_ENDPOINT, {
                method: 'POST',
                body: formData,
                headers: {
                    Accept: 'application/json'
                }
            }).catch(() => {
                showToast('⚠️ Payment was saved locally, but the Formspree submission failed. Please contact support.', 'warning');
            });

            const successCard = document.getElementById('paymentSuccessCard');
            const transactionValue = document.getElementById('transactionIdValue');
            if (successCard) successCard.classList.remove('hidden');
            if (transactionValue) transactionValue.textContent = transactionId;
            if (paymentForm) paymentForm.style.display = 'none';

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalText;
            }

            showToast('✅ Payment successful! Your booking is confirmed.', 'success');
        });
    }

    const ticketButton = document.getElementById('viewTicketBtn');
    if (ticketButton) {
        ticketButton.addEventListener('click', function() {
            window.location.href = 'ticket.html';
        });
    }

    const generateTicketButton = document.getElementById('generateTicketBtn');
    if (generateTicketButton) {
        generateTicketButton.addEventListener('click', function() {
            window.location.href = 'ticket.html';
        });
    }

    const retryBtn = document.getElementById('retryBooking');
    if (retryBtn) {
        retryBtn.addEventListener('click', function() {
            window.location.href = 'booking.html';
        });
    }
});