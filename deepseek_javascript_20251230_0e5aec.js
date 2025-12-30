// Sample listings data
const listings = [
    {
        id: 1,
        price: "$89,500",
        address: "123 Mountain View, Colorado",
        acres: "20",
        county: "Boulder",
        type: "Residential",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3"
    },
    {
        id: 2,
        price: "$245,000",
        address: "456 Ranch Road, Texas",
        acres: "100",
        county: "Travis",
        type: "Ranch",
        image: "https://images.unsplash.com/photo-1476820865390-c52aeebb9891?ixlib=rb-4.0.3"
    },
    {
        id: 3,
        price: "$150,000",
        address: "789 Lakefront Dr, Florida",
        acres: "5",
        county: "Orange",
        type: "Waterfront",
        image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3"
    },
    {
        id: 4,
        price: "$320,000",
        address: "101 Forest Lane, Oregon",
        acres: "50",
        county: "Lane",
        type: "Timberland",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-4.0.3"
    },
    {
        id: 5,
        price: "$67,000",
        address: "222 Desert Way, Arizona",
        acres: "40",
        county: "Maricopa",
        type: "Desert",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3"
    },
    {
        id: 6,
        price: "$410,000",
        address: "333 Vineyard Rd, California",
        acres: "15",
        county: "Napa",
        type: "Vineyard",
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3"
    }
];

// DOM Elements
const listingsContainer = document.getElementById('listings-container');
const searchTabs = document.querySelectorAll('.tab');
const searchButton = document.querySelector('.btn-search');

// Load listings on page load
document.addEventListener('DOMContentLoaded', function() {
    loadListings(listings);
    setupEventListeners();
});

// Load listings into the grid
function loadListings(listingsArray) {
    listingsContainer.innerHTML = '';
    
    listingsArray.forEach(listing => {
        const listingCard = document.createElement('div');
        listingCard.className = 'listing-card';
        
        listingCard.innerHTML = `
            <div class="listing-image" style="background-image: url('${listing.image}'); background-size: cover; background-position: center;">
                <span class="listing-badge">${listing.type}</span>
            </div>
            <div class="listing-content">
                <div class="listing-price">${listing.price}</div>
                <div class="listing-address">${listing.address}</div>
                <div class="listing-details">
                    <div class="detail">
                        <i class="fas fa-expand-arrows-alt"></i>
                        <span>${listing.acres} acres</span>
                    </div>
                    <div class="detail">
                        <i class="fas fa-map"></i>
                        <span>${listing.county} County</span>
                    </div>
                </div>
                <button class="btn-view" onclick="viewListing(${listing.id})">View Details</button>
            </div>
        `;
        
        listingsContainer.appendChild(listingCard);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Tab switching
    searchTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            searchTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show different content based on tab
            const tabType = this.dataset.tab;
            console.log(`Switched to ${tabType} tab`);
        });
    });
    
    // Search button
    searchButton.addEventListener('click', performSearch);
    
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'white';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
        });
    }
}

// Perform search
function performSearch() {
    const location = document.getElementById('location').value;
    const priceRange = document.getElementById('price-range').value;
    const acreage = document.getElementById('acreage').value;
    
    // Simple filter logic (in a real app, this would call an API)
    let filteredListings = [...listings];
    
    if (location) {
        filteredListings = filteredListings.filter(listing => 
            listing.address.toLowerCase().includes(location.toLowerCase())
        );
    }
    
    if (priceRange) {
        // Simple price filtering (in real app, parse actual prices)
        filteredListings = filteredListings.filter(listing => {
            const price = parseInt(listing.price.replace(/[^0-9]/g, ''));
            
            switch(priceRange) {
                case '0-50000':
                    return price < 50000;
                case '50000-100000':
                    return price >= 50000 && price <= 100000;
                case '100000-250000':
                    return price >= 100000 && price <= 250000;
                case '250000-500000':
                    return price >= 250000 && price <= 500000;
                case '500000+':
                    return price >= 500000;
                default:
                    return true;
            }
        });
    }
    
    if (acreage) {
        filteredListings = filteredListings.filter(listing => {
            const acres = parseInt(listing.acres);
            
            switch(acreage) {
                case '0-5':
                    return acres <= 5;
                case '5-20':
                    return acres > 5 && acres <= 20;
                case '20-100':
                    return acres > 20 && acres <= 100;
                case '100+':
                    return acres > 100;
                default:
                    return true;
            }
        });
    }
    
    loadListings(filteredListings);
    
    // Show search results message
    if (location || priceRange || acreage) {
        alert(`Found ${filteredListings.length} properties matching your search.`);
    }
}

// View listing details
function viewListing(id) {
    const listing = listings.find(l => l.id === id);
    if (listing) {
        alert(`Viewing: ${listing.address}\nPrice: ${listing.price}\nAcres: ${listing.acres}\nType: ${listing.type}\nCounty: ${listing.county} County`);
        // In a real application, this would navigate to a detailed listing page
    }
}

// Form validation (optional enhancement)
function validateSearchForm() {
    const location = document.getElementById('location').value;
    if (!location.trim()) {
        alert('Please enter a location to search.');
        return false;
    }
    return true;
}