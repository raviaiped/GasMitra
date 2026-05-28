// App Logic for GasMitra AI MVP

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Data Models (Mock) ---
    const appData = {
        user: { name: 'Ravi Kumar', balance: '₹450.00' },
        selectedDealer: null,
        availableDealers: [
            { id: 'd1', name: 'Balaji Agencies', distance: '1.2 km', rating: 4.8 },
            { id: 'd2', name: 'Metro Gas Services', distance: '2.5 km', rating: 4.5 },
            { id: 'd3', name: 'Sri Sai Gas', distance: '3.1 km', rating: 4.2 }
        ],
        gasStatus: {
            daysLeft: 4,
            percentRemaining: 15,
            nextRecommendedDate: '28 May 2026'
        },
        delivery: {
            isActive: true,
            rider: 'Suresh N.',
            rating: 4.8,
            eta: '25 mins',
            vehicleId: 'AP 09 CB 1234'
        },
        usageData: [
            { month: 'Jan', value: 80 },
            { month: 'Feb', value: 65 },
            { month: 'Mar', value: 90 },
            { month: 'Apr', value: 75 },
            { month: 'May', value: 40 }
        ]
    };

    // --- View Templates ---
    const views = {
        /* dealerSelect removed permanently for review
        dealerSelect: `...`,
        */
        /* login removed for review
        login: `...`,
        */
        dashboard: `
            <div class="view active" id="view-dashboard">
                <div style="margin-bottom: 16px; display:flex; align-items:center; gap:8px;">
                    <i class="ph ph-storefront" style="color:var(--primary); font-size: 1.2rem;"></i>
                    <span style="color:var(--text-muted); font-size: 0.9rem;">Mapped to: </span>
                    <strong id="dashboard-dealer-name" style="font-size: 0.9rem; color: var(--secondary);">Balaji Agencies</strong>
                </div>
                <div class="glass-card status-widget">
                    <div class="status-content">
                        <div class="status-label">Your Gas Status</div>
                        <div class="status-value">${appData.gasStatus.daysLeft} Days</div>
                        <div class="status-subtext">Estimated time to empty</div>
                    </div>
                </div>

                <div class="action-buttons">
                    <button class="btn btn-primary" onclick="alert('Booking Refill Initiated!')">
                        <i class="ph ph-gas-pump"></i> Book Refill
                    </button>
                    <button class="btn btn-danger" onclick="alert('Emergency SOS Triggered!')">
                        <i class="ph ph-warning-circle"></i> Emergency
                    </button>
                </div>

                <h3 class="section-title"><i class="ph ph-calendar-check"></i> Recommendations</h3>
                <div class="glass-card info-card">
                    <div class="info-icon"><i class="ph ph-calendar-plus"></i></div>
                    <div class="info-details">
                        <h4>Next Booking Date</h4>
                        <p>${appData.gasStatus.nextRecommendedDate}</p>
                    </div>
                </div>

                <div class="glass-card info-card" style="margin-top: 16px; cursor:pointer;" onclick="document.querySelector('[data-view=tracking]').click()">
                    <div class="info-icon" style="background: rgba(16, 185, 129, 0.1); color: var(--accent);"><i class="ph ph-truck"></i></div>
                    <div class="info-details">
                        <h4>Active Delivery</h4>
                        <p>Arriving in ${appData.delivery.eta}</p>
                    </div>
                    <i class="ph ph-caret-right" style="margin-left:auto; color: var(--text-muted)"></i>
                </div>
            </div>
        `,
        prediction: `
            <div class="view" id="view-prediction">
                <h3 class="section-title"><i class="ph ph-brain"></i> AI Consumption Analysis</h3>
                <div class="glass-card">
                    <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 20px;">Monthly Gas Usage (kg equivalent)</p>
                    <div class="chart-container">
                        ${appData.usageData.map((d, i) => `
                            <div class="bar ${i === appData.usageData.length - 1 ? 'active' : ''}" style="height: ${d.value}%;">
                                <span>${d.month}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="ai-insight">
                    <h4 style="margin-bottom: 8px; display:flex; align-items:center; gap:6px;">
                        <i class="ph ph-sparkle" style="color:var(--primary)"></i> GasMitra Insight
                    </h4>
                    <p>We detected higher usage this month likely due to recent festivals. Based on this pattern, your cylinder will deplete <strong>2 days earlier</strong> than your historical average.</p>
                </div>
            </div>
        `,
        tracking: `
            <div class="view" id="view-tracking">
                <h3 class="section-title"><i class="ph ph-map-pin-line"></i> Live Tracking</h3>
                <div class="map-mockup">
                    <div class="delivery-path"></div>
                    <div class="delivery-rider"><i class="ph ph-moped"></i></div>
                    <div class="map-pin"><i class="ph ph-map-pin-fill"></i></div>
                </div>
                
                <div class="glass-card rider-info">
                    <div class="rider-avatar">
                        <i class="ph ph-user"></i>
                    </div>
                    <div class="rider-details">
                        <h4>${appData.delivery.rider}</h4>
                        <p>⭐ ${appData.delivery.rating} • ${appData.delivery.vehicleId}</p>
                        <p style="color: var(--accent); font-weight: 600; margin-top:4px;">ETA: ${appData.delivery.eta}</p>
                    </div>
                    <div class="rider-actions">
                        <button class="icon-btn" onclick="alert('Calling rider...')"><i class="ph ph-phone"></i></button>
                        <button class="icon-btn" onclick="alert('Opening chat...')"><i class="ph ph-chat-circle-dots"></i></button>
                    </div>
                </div>
                
                <div class="glass-card" style="margin-top: 16px; text-align:center;">
                    <p style="color: var(--text-muted); font-size:0.85rem; margin-bottom:10px;">Provide this OTP to the delivery partner</p>
                    <h2 style="letter-spacing: 5px; font-family: var(--font-heading);">4 8 2 1</h2>
                </div>
            </div>
        `,
        book: `
             <div class="view" id="view-book">
                <h3 class="section-title" style="justify-content:center; margin-bottom: 30px;"><i class="ph ph-microphone-stage"></i> Voice Booking</h3>
                
                <div class="glass-card" style="text-align:center; padding: 40px 20px;">
                    <div class="center-btn-inner" style="margin: 0 auto 30px; width:100px; height:100px; animation: pulse 2s infinite;">
                        <i class="ph ph-microphone" style="font-size: 3rem;"></i>
                    </div>
                    <h2 style="margin-bottom: 10px;">Tap to Speak</h2>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">"నా గ్యాస్ బుక్ చేయి"</p>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-top:5px;">"मेरा गैस बुक करो"</p>
                </div>
                
                <style>
                    @keyframes pulse {
                        0% { box-shadow: 0 0 0 0 rgba(249, 115, 22, 0.7); }
                        70% { box-shadow: 0 0 0 20px rgba(249, 115, 22, 0); }
                        100% { box-shadow: 0 0 0 0 rgba(249, 115, 22, 0); }
                    }
                </style>
            </div>
        `,
        settings: `
            <div class="view" id="view-settings">
                <h3 class="section-title"><i class="ph ph-user-circle"></i> Profile & Settings</h3>
                <div class="glass-card" style="display:flex; align-items:center; gap: 16px; margin-bottom:24px;">
                    <img src="https://ui-avatars.com/api/?name=Ravi+Kumar&background=3b82f6&color=fff&rounded=true" alt="User Profile" style="width:60px; height:60px; border-radius:50%;">
                    <div>
                        <h2>${appData.user.name}</h2>
                        <p style="color:var(--text-muted);">+91 98765 43210</p>
                    </div>
                </div>
                
                <div class="glass-card">
                    <div class="info-card" style="border-bottom: 1px solid var(--glass-border); padding-bottom: 16px; margin-bottom: 16px;">
                        <div class="info-icon" style="background: rgba(249, 115, 22, 0.1); color: var(--primary);"><i class="ph ph-wallet"></i></div>
                        <div class="info-details">
                            <h4>GasMitra Wallet</h4>
                            <p style="color: var(--text-main); font-weight:600;">${appData.user.balance}</p>
                        </div>
                        <button class="btn btn-primary" style="padding: 8px 16px; font-size:0.8rem; height:auto; margin-left:auto;">Add</button>
                    </div>
                    
                    <div style="display:flex; flex-direction:column; gap:16px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;">
                            <span style="display:flex; align-items:center; gap:8px;"><i class="ph ph-map-pin"></i> Manage Addresses</span>
                            <i class="ph ph-caret-right" style="color:var(--text-muted)"></i>
                        </div>
                        <div style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;">
                            <span style="display:flex; align-items:center; gap:8px;"><i class="ph ph-clock-counter-clockwise"></i> Order History</span>
                            <i class="ph ph-caret-right" style="color:var(--text-muted)"></i>
                        </div>
                        <div style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;">
                            <span style="display:flex; align-items:center; gap:8px;"><i class="ph ph-translate"></i> App Language</span>
                            <i class="ph ph-caret-right" style="color:var(--text-muted)"></i>
                        </div>
                    </div>
                </div>
            </div>
        `,
        ekyc: `
            <div class="view" id="view-ekyc">
                <h3 class="section-title"><i class="ph ph-fingerprint"></i> Aadhaar eKYC</h3>
                
                <div class="glass-card" style="margin-bottom: 24px; text-align:center;">
                    <div style="background: rgba(16, 185, 129, 0.1); width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; color: var(--accent);">
                        <i class="ph ph-shield-check" style="font-size: 2rem;"></i>
                    </div>
                    <h4 style="margin-bottom: 8px;">Customer Verification</h4>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Complete your KYC to ensure uninterrupted gas subsidy and priority deliveries.</p>
                </div>

                <div class="glass-card">
                    <label style="display:block; font-size: 0.85rem; color: var(--text-muted); margin-bottom: 8px;">12-Digit Aadhaar Number</label>
                    <input type="text" placeholder="XXXX - XXXX - XXXX" maxlength="14" style="width: 100%; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); padding: 12px; border-radius: var(--radius-sm); color: var(--text-main); font-family: var(--font-body); font-size: 1rem; margin-bottom: 16px; outline:none;" />
                    
                    <div style="display: flex; gap: 12px; margin-bottom: 20px;">
                        <input type="checkbox" id="consent" style="width: 18px; height: 18px; accent-color: var(--primary); margin-top:2px;">
                        <label for="consent" style="font-size: 0.8rem; color: var(--text-muted); line-height: 1.4;">I consent to GasMitra AI authenticating my identity with UIDAI for domestic LPG KYC purposes.</label>
                    </div>

                    <button class="btn btn-primary" style="width: 100%; display: flex; justify-content: center;" onclick="alert('OTP sent to Aadhaar registered mobile number!')">
                        Send OTP
                    </button>
                </div>
            </div>
        `
    };

    const mainContainer = document.getElementById('app-content');
    
    // Inject all views
    mainContainer.innerHTML = Object.values(views).join('');

    // Initially hide header and footer for login screen
    const appHeader = document.querySelector('.app-header');
    const bottomNav = document.querySelector('.bottom-nav');
    
    // Hide header/footer on dealer select screen
    // appHeader.style.display = 'none';
    // bottomNav.style.display = 'none';

    // Dealer Selection Function
    window.selectDealer = function(dealerName) {
        appData.selectedDealer = dealerName;
        document.getElementById('dashboard-dealer-name').innerText = dealerName;
        
        // Show shell
        appHeader.style.display = 'flex';
        bottomNav.style.display = 'flex';
        
        // Switch to dashboard
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById('view-dashboard').classList.add('active');
    };

    // Global login function
    window.performLogin = function() {
        alert("OTP sent to +91 9876543210");
        const otp = prompt("Enter 4-digit OTP (Hint: type 1234):", "");
        if (otp === "1234") {
            // Show shell
            appHeader.style.display = 'flex';
            bottomNav.style.display = 'flex';
            // Switch to dashboard
            document.querySelector('[data-view="dashboard"]').click();
        } else {
            alert("Invalid OTP! Please try again.");
        }
    };

    // --- Navigation Logic ---
    const navButtons = document.querySelectorAll('.nav-btn');
    const allViews = document.querySelectorAll('.view');

    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all buttons and views
            navButtons.forEach(b => b.classList.remove('active'));
            allViews.forEach(v => {
                v.classList.remove('active');
                // Force reflow to restart animation
                void v.offsetWidth; 
            });
            
            // Add active class to clicked button
            const targetBtn = e.currentTarget;
            targetBtn.classList.add('active');
            
            // Show corresponding view
            const viewId = targetBtn.getAttribute('data-view');
            const targetView = document.getElementById(`view-${viewId}`);
            if(targetView) {
                targetView.classList.add('active');
            }
        });
    });
});
