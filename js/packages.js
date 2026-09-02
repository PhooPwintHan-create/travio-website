// ============================================================
// Travio - Packages Page JavaScript
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    const params = new URLSearchParams(window.location.search);
    const destFilter = params.get('destination');
    let currentFilter = 'all';
    const allPackages = window.Travio?.packages || [];

    if (destFilter) {
        const pkg = allPackages.find(p =>
            p.name.toLowerCase().includes(destFilter.toLowerCase()) ||
            p.location.toLowerCase().includes(destFilter.toLowerCase())
        );
        if (pkg) currentFilter = pkg.category;
    }

    const packageDetails = {
        1: {
            duration: '5 Days / 4 Nights',
            description: 'Explore the ancient temples of Bagan and the peaceful beauty of Inle Lake. This package combines Myanmar culture, history and nature.',
            itinerary: 'Day 1: Arrive in Bagan and settle in. Enjoy a relaxed evening with a short city introduction and local dinner. Day 2: Watch the sunrise over the temples and visit the most famous pagodas and sacred sites. Day 3: Travel to Inle Lake and enjoy a scenic journey through the countryside. Day 4: Take a boat tour across the lake, visit floating gardens, and explore traditional villages and local markets. Day 5: Enjoy a final morning by the water before departure.',
            includes: 'Hotel accommodation, transportation, sightseeing, tour guide and selected meals.'
        },
        2: {
            duration: '3 Days / 2 Nights',
            description: 'Visit the famous Golden Rock and enjoy the beautiful mountain scenery of Mon State.',
            itinerary: 'Day 1: Travel to Kyaiktiyo and check in to your hotel. Relax and enjoy the cool mountain air and peaceful surroundings. Day 2: Visit the sacred Golden Rock, admire the panoramic views, and explore nearby village life and scenic viewpoints. Day 3: Enjoy a gentle morning before heading back, carrying home a memorable spiritual and natural experience.',
            includes: 'Hotel accommodation, transportation, sightseeing, tour guide and selected meals.'
        },
        3: {
            duration: '5 Days / 4 Nights',
            description: 'Experience the highlights of Yangon and Mandalay, two of Myanmar’s most important cities.',
            itinerary: 'Day 1: Arrive in Yangon and enjoy a relaxed evening in the city. Day 2: Explore Yangon’s historic landmarks, colonial streets, and local culture. Day 3: Travel to Mandalay and take in the energy of the city. Day 4: Visit Mandalay Palace, Mandalay Hill, and key cultural sites. Day 5: Enjoy a final morning before return and departure.',
            includes: 'Hotel accommodation, transportation, sightseeing, tour guide and selected meals.'
        },
        4: {
            duration: '4 Days / 3 Nights',
            description: 'Discover the natural beauty of Inle Lake and the traditional lifestyle of the local communities.',
            itinerary: 'Day 1: Arrive in Inle and settle into your peaceful lakeside stay. Day 2: Take a scenic boat ride across the lake and visit floating gardens, stilt villages, and local markets. Day 3: Explore the cultural side of the region with temple visits and a deeper look into local traditions. Day 4: Enjoy a calm morning by the lake before departure.',
            includes: 'Hotel accommodation, boat trip, transportation, sightseeing, tour guide and selected meals.'
        },
        5: {
            duration: '4 Days / 3 Nights',
            description: 'Explore the magnificent temples and historical sites of ancient Bagan.',
            itinerary: 'Day 1: Arrive in Bagan and enjoy a gentle introduction to the ancient city. Day 2: Watch sunrise over the plains and visit the most iconic pagodas and temples. Day 3: Discover hidden temples, local villages, and scenic viewpoints across the region. Day 4: Spend a relaxed final morning before departure with one last glimpse of the temple-filled landscape.',
            includes: 'Hotel accommodation, transportation, sightseeing, tour guide and selected meals.'
        },
        6: {
            duration: '3 Days / 2 Nights',
            description: 'Discover the royal history and cultural heritage of Mandalay.',
            itinerary: 'Day 1: Arrive in Mandalay and enjoy a city tour with a relaxed evening in the heart of the region. Day 2: Visit Mandalay Palace, famous monasteries, and the historic streets that reflect the city’s rich heritage. Day 3: Explore Mandalay Hill and local markets before heading back with memorable cultural impressions.',
            includes: 'Hotel accommodation, transportation, sightseeing and tour guide.'
        },
        7: {
            duration: '4 Days / 3 Nights',
            description: 'Relax at beautiful Ngapali Beach and enjoy Myanmar’s tropical coastal scenery.',
            itinerary: 'Day 1: Arrive at Ngapali Beach and settle into your resort for a restful start. Day 2: Enjoy the sandy shoreline, beachside activities, and a scenic coastal walk. Day 3: Visit local villages and nearby viewpoints for a taste of local life and beautiful ocean views. Day 4: Spend a slow final day by the sea before departure.',
            includes: 'Hotel accommodation, transportation, sightseeing and selected meals.'
        },
        8: {
            duration: '2 Days / 1 Night',
            description: 'Visit Mount Popa and enjoy spectacular mountain scenery near Bagan.',
            itinerary: 'Day 1: Travel to Mount Popa and enjoy the breathtaking views from the mountain. Explore the temple area and take in the peaceful atmosphere of the region. Day 2: Visit a local village and continue to discover the beauty of the surrounding landscape before returning.',
            includes: 'Hotel accommodation, transportation, sightseeing and tour guide.'
        }
    };

    function renderPackagesWithFilter(filter) {
        const grid = document.getElementById('packagesGrid');
        if (!grid) return;

        let filtered = allPackages;
        if (filter !== 'all') {
            filtered = allPackages.filter(p => p.category === filter);
        }

        if (filtered.length === 0) {
            grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:2rem; color:#64748b;">No packages found for this category.</p>`;
            return;
        }

        grid.innerHTML = filtered.map(pkg => `
            <div class="package-card" data-id="${pkg.id}">
                <div class="image">
                    <img src="${pkg.image}" alt="${pkg.name}" loading="lazy">
                </div>
                <div class="body">
                    <h3>${pkg.name}</h3>
                    <p class="location"><i class="fas fa-map-pin"></i> ${pkg.location}</p>
                    <p class="price">MMK ${pkg.price} <small>/ person</small></p>
                    <div class="footer">
                        <span class="badge">${pkg.category}</span>
                        <div class="package-actions">
                            <button type="button" class="btn btn-outline btn-sm info-btn" data-id="${pkg.id}">Information</button>
                            <a href="booking.html?package=${pkg.id}" class="btn btn-primary btn-sm">Book now</a>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        document.querySelectorAll('.info-btn').forEach(button => {
            button.addEventListener('click', function () {
                const id = this.dataset.id;
                const pkg = allPackages.find(p => String(p.id) === String(id));
                if (pkg) showPackageInformation(pkg);
            });
        });
    }

    function showPackageInformation(pkg) {
        const oldModal = document.getElementById('packageInfoModal');
        if (oldModal) oldModal.remove();

        const detail = packageDetails[pkg.id] || {
            duration: 'Please contact us for details.',
            description: 'Discover this amazing travel package with Travio.',
            itinerary: 'Please contact us for the complete itinerary.',
            includes: 'Please contact us for package inclusions.'
        };

        const modal = document.createElement('div');
        modal.id = 'packageInfoModal';
        modal.innerHTML = `
            <div class="package-modal-overlay">
                <div class="package-modal">
                    <button type="button" class="package-modal-close" id="closePackageModal" aria-label="Close">
                        <i class="fas fa-times"></i>
                    </button>

                    <div class="package-modal-image">
                        <img src="${pkg.image}" alt="${pkg.name}">
                    </div>

                    <h2>${pkg.name}</h2>
                    <p class="modal-location"><i class="fas fa-map-marker-alt"></i> ${pkg.location}</p>
                    <p class="modal-price">MMK ${pkg.price} <small>/ person</small></p>

                    <div class="modal-section">
                        <h4><i class="fas fa-info-circle"></i> About this package</h4>
                        <p>${detail.description}</p>
                    </div>

                    <div class="modal-section">
                        <h4><i class="fas fa-calendar-alt"></i> Duration</h4>
                        <p>${detail.duration}</p>
                    </div>

                    <div class="modal-section">
                        <h4><i class="fas fa-route"></i> Itinerary</h4>
                        <p>${detail.itinerary}</p>
                    </div>

                    <div class="modal-section">
                        <h4><i class="fas fa-check-circle"></i> Package includes</h4>
                        <p>${detail.includes}</p>
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn btn-outline" id="closePackageModal2">Close</button>
                        <a href="booking.html?package=${pkg.id}" class="btn btn-primary">Book now</a>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const closeBtn = document.getElementById('closePackageModal');
        const closeBtn2 = document.getElementById('closePackageModal2');
        closeBtn?.addEventListener('click', () => modal.remove());
        closeBtn2?.addEventListener('click', () => modal.remove());

        modal.querySelector('.package-modal-overlay')?.addEventListener('click', function (e) {
            if (e.target === this) modal.remove();
        });
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            renderPackagesWithFilter(currentFilter);
            if (typeof showToast === 'function') {
                showToast(`📍 Showing: ${this.textContent} packages`, 'info');
            }
        });
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.filter === currentFilter) {
            btn.classList.add('active');
        }
    });

    renderPackagesWithFilter(currentFilter);
});