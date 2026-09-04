
// Booking dates and form submission are initialized when the page is ready.
document.addEventListener('DOMContentLoaded', function() {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    const destinationInput = document.getElementById('destination');

    // Used to calculate checkout dates for each destination package.
    const packageDurationMap = {
        'Bagan & Inle': 5,
        'Yangon City': 5,
        'Golden Rock': 3,
        'Yangon & Mandalay': 5,
        'Mandalay City': 5,
        'Inle Lake': 4,
        'Bagan Temples': 4,
        'Mandalay Royal': 3,
        'Ngapali Beach': 4,
        'Mount Popa': 2
    };

    function formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    function getDurationDays(destination) {
        if (!destination) return 3;
        return packageDurationMap[destination] || 3;
    }

    // Checkout is derived from the selected destination and arrival date.
    function syncCheckoutDate() {
        if (!checkinInput || !checkoutInput) return;

        const destination = destinationInput?.value || 'Bagan & Inle';
        let checkinValue = checkinInput.value;
        if (!checkinValue) return;

        if (checkinInput.min && checkinValue < checkinInput.min) {
            checkinValue = checkinInput.min;
            checkinInput.value = checkinValue;
        }

        const durationDays = getDurationDays(destination);
        const checkinDate = new Date(`${checkinValue}T00:00:00`);
        const checkoutDate = new Date(checkinDate);
        checkoutDate.setDate(checkinDate.getDate() + durationDays);

        checkoutInput.value = formatDate(checkoutDate);
    }

    if (checkinInput) {
        const today = new Date();
        checkinInput.min = formatDate(today);
        checkinInput.value = formatDate(today);
        syncCheckoutDate();
    }

    destinationInput?.addEventListener('change', syncCheckoutDate);
    checkinInput?.addEventListener('change', syncCheckoutDate);

    // Pre-fill the form when a package card or search widget links here.
    const params = new URLSearchParams(window.location.search);
    const packageId = params.get('package');
    const location = params.get('location');
    const travelers = params.get('travelers');

    if (packageId) {
        const pkg = window.Travio?.packages?.find(p => p.id == packageId);
        if (pkg) {
            const select = document.getElementById('destination');
            if (select) {
                for (let option of select.options) {
                    if (option.value === pkg.name) {
                        option.selected = true;
                        break;
                    }
                }
            }
        }
    }

    if (location) {
        const select = document.getElementById('destination');
        if (select) {
            for (let option of select.options) {
                if (option.text.includes(location) || option.value.includes(location)) {
                    option.selected = true;
                    break;
                }
            }
        }
    }

    if (travelers) {
        const select = document.getElementById('travelers');
        if (select) {
            for (let option of select.options) {
                if (option.value === travelers) {
                    option.selected = true;
                    break;
                }
            }
        }
    }

    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (!isLoggedIn()) {
                showToast('🔐 Please log in to complete your booking', 'warning');
                setTimeout(() => window.location.href = 'login.html', 500);
                return;
            }

            const destination = document.getElementById('destination')?.value;
            const checkin = document.getElementById('checkin')?.value;
            const checkout = document.getElementById('checkout')?.value;
            const travelers = document.getElementById('travelers')?.value;
            const specialRequests = document.getElementById('specialRequests')?.value || '';

            if (!destination || !checkin || !checkout) {
                showToast('⚠️ Please fill in all required fields', 'warning');
                return;
            }

            if (new Date(checkin) >= new Date(checkout)) {
                showToast('⚠️ Departure must be after arrival', 'warning');
                return;
            }

            const prices = {
                'Bagan & Inle': 1100000,
                'Yangon City': 400000,
                'Golden Rock': 450000,
                'Yangon & Mandalay': 800000,
                'Mandalay City': 400000,
                'Inle Lake': 500000,
                'Bagan Temples': 350000,
                'Mandalay Royal': 300000,
                'Ngapali Beach': 430000,
                'Mount Popa': 270000
            };
            const basePrice = prices[destination] || 890;
            const total = basePrice * parseInt(travelers) + 50;

            const bookingData = {
                destination,
                checkin,
                checkout,
                travelers,
                specialRequests,
                total,
                bookingDate: new Date().toISOString(),
                bookingReference: 'TRM-' + Math.random().toString(36).substring(2, 8).toUpperCase()
            };
            localStorage.setItem('Travio_booking', JSON.stringify(bookingData));

            showToast('✅ Booking saved! Redirecting to payment...', 'success');
            setTimeout(() => window.location.href = 'payment.html', 800);
        });
    }
});