// Dealer Portal Logic

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mock Multi-Tenant Data ---
    const allDealerData = {
        d1: {
            name: "Balaji Agencies",
            stats: { ordersToday: 428, pendingDeliveries: 85, activeRiders: 12, revenueToday: '₹85,600', newConnections: 14 },
            inventory: { full: 1240, empty: 450, transit: 300, forecast: 'High demand expected in 3 days (Festival)' },
            revenueBreakdown: { upi: '₹62,400', cash: '₹23,200', total: '₹85,600' },
            color: "10b981",
            ekycRequests: [
                { name: "Srinivas R.", aadhar: "XXXX-XXXX-4821", status: "pending", time: "2 hrs ago" },
                { name: "Lakshmi K.", aadhar: "XXXX-XXXX-9022", status: "pending", time: "4 hrs ago" }
            ],
            recentOrders: [
                { id: '#ORD-9021', customer: 'Srinivas R.', area: 'Madhapur', status: 'processing', time: '10 mins ago' },
                { id: '#ORD-9020', customer: 'Lakshmi K.', area: 'Jubilee Hills', status: 'routed', time: '45 mins ago' }
            ],
            fleet: [
                { id: 'R-01', name: 'Suresh N.', status: 'On Route', location: 'Madhapur', payload: '14/20' },
                { id: 'R-02', name: 'Ramesh K.', status: 'Returning', location: 'Jubilee Hills', payload: '0/20' }
            ]
        },
        d2: {
            name: "Metro Gas Services",
            stats: { ordersToday: 850, pendingDeliveries: 210, activeRiders: 24, revenueToday: '₹1,70,000', newConnections: 35 },
            inventory: { full: 3000, empty: 800, transit: 500, forecast: 'Stable demand for the week' },
            revenueBreakdown: { upi: '₹1,20,000', cash: '₹50,000', total: '₹1,70,000' },
            color: "f97316",
            ekycRequests: [
                { name: "Rahul T.", aadhar: "XXXX-XXXX-1122", status: "pending", time: "1 hr ago" }
            ],
            recentOrders: [
                { id: '#MGS-101', customer: 'Amit P.', area: 'Banjara Hills', status: 'delivered', time: '5 mins ago' },
                { id: '#MGS-102', customer: 'Neha S.', area: 'Panjagutta', status: 'processing', time: '12 mins ago' },
                { id: '#MGS-103', customer: 'Vikram B.', area: 'Ameerpet', status: 'routed', time: '20 mins ago' }
            ],
            fleet: [
                { id: 'M-12', name: 'Kiran D.', status: 'On Route', location: 'Banjara Hills', payload: '5/30' },
                { id: 'M-14', name: 'Venkat P.', status: 'Loading', location: 'Warehouse', payload: '30/30' }
            ]
        },
        d3: {
            name: "Sri Sai Gas",
            stats: { ordersToday: 120, pendingDeliveries: 15, activeRiders: 4, revenueToday: '₹24,000', newConnections: 2 },
            inventory: { full: 400, empty: 150, transit: 50, forecast: 'Low stock warning in 5 days' },
            revenueBreakdown: { upi: '₹18,000', cash: '₹6,000', total: '₹24,000' },
            color: "3b82f6",
            ekycRequests: [],
            recentOrders: [
                { id: '#SSG-045', customer: 'Pooja J.', area: 'Kukatpally', status: 'delivered', time: '1 hour ago' }
            ],
            fleet: [
                { id: 'S-01', name: 'Arjun M.', status: 'On Route', location: 'Kukatpally', payload: '8/15' }
            ]
        }
    };

    let currentDealerId = 'd1';
    let dealerData = allDealerData[currentDealerId];

    // Global function to switch dealer
    window.switchDealer = function(dealerId) {
        currentDealerId = dealerId;
        dealerData = allDealerData[dealerId];
        
        // Update Side Profile
        document.getElementById('dealer-name-display').innerText = dealerData.name;
        document.getElementById('dealer-avatar').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(dealerData.name)}&background=${dealerData.color}&color=fff&rounded=true`;
        
        // Re-render views
        renderViews();
    };

    // --- Modal Logic ---
    window.openManualOrderModal = function() {
        document.getElementById('manual-order-modal').classList.add('active');
    };
    
    window.closeManualOrderModal = function() {
        document.getElementById('manual-order-modal').classList.remove('active');
    };
    
    window.submitManualOrder = function() {
        const name = document.getElementById('mo-name').value;
        const area = document.getElementById('mo-area').value;
        const type = document.getElementById('mo-type').value;
        
        if (!name || !area) {
            alert("Please enter customer name and area.");
            return;
        }
        
        // Generate mock ID based on dealer
        const prefix = dealerData.name.substring(0, 3).toUpperCase();
        const id = '#' + prefix + '-' + Math.floor(Math.random() * 900 + 100);
        
        // Update Data State
        dealerData.recentOrders.unshift({
            id: id, customer: name, area: area, status: 'processing', time: 'Just now'
        });
        dealerData.stats.ordersToday++;
        dealerData.stats.pendingDeliveries++;
        dealerData.inventory.full--;
        
        if (type === 'New') {
            dealerData.stats.newConnections++;
        }
        
        // Reset Modal
        document.getElementById('mo-name').value = '';
        document.getElementById('mo-area').value = '';
        closeManualOrderModal();
        
        // Update UI
        renderViews();
        alert("Manual Order Created Successfully!");
    };

    // --- View Templates ---
    const getViews = () => ({
        overview: `
            <div class="view active" id="view-overview">
                <div class="section-header">
                    <h2>Dealer Command Center</h2>
                    <button class="btn btn-primary" onclick="openManualOrderModal()"><i class="ph ph-plus"></i> Manual Order</button>
                </div>
                
                <div class="dashboard-grid">
                    <div class="glass-card stat-card">
                        <div class="stat-icon blue"><i class="ph ph-receipt"></i></div>
                        <div class="stat-details">
                            <h3>${dealerData.stats.ordersToday}</h3>
                            <p>Orders Today</p>
                        </div>
                    </div>
                    <div class="glass-card stat-card">
                        <div class="stat-icon orange"><i class="ph ph-truck"></i></div>
                        <div class="stat-details">
                            <h3>${dealerData.stats.pendingDeliveries}</h3>
                            <p>Pending Deliveries</p>
                        </div>
                    </div>
                    <div class="glass-card stat-card">
                        <div class="stat-icon green"><i class="ph ph-users"></i></div>
                        <div class="stat-details">
                            <h3>${dealerData.stats.activeRiders}</h3>
                            <p>Active Riders</p>
                        </div>
                    </div>
                    <div class="glass-card stat-card">
                        <div class="stat-icon red"><i class="ph ph-currency-inr"></i></div>
                        <div class="stat-details">
                            <h3>${dealerData.stats.revenueToday}</h3>
                            <p>Revenue Collected</p>
                        </div>
                    </div>
                    <div class="glass-card stat-card">
                        <div class="stat-icon" style="background: rgba(139, 92, 246, 0.15); color: #8b5cf6;"><i class="ph ph-user-plus"></i></div>
                        <div class="stat-details">
                            <h3 style="color: #8b5cf6;">${dealerData.stats.newConnections}</h3>
                            <p>New Connections</p>
                        </div>
                    </div>
                    <div class="glass-card stat-card" style="grid-column: span 3;">
                        <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                            <div>
                                <p style="color:var(--text-muted); font-size: 0.85rem; margin-bottom: 4px;">Stock vs Bookings</p>
                                <div style="display:flex; gap: 20px; align-items:baseline;">
                                    <h3 style="color: var(--accent);"><i class="ph ph-cylinder"></i> ${dealerData.inventory.full} <span style="font-size:0.8rem; font-weight:400; color:var(--text-muted);">Available</span></h3>
                                    <h3 style="color: var(--warning);"><i class="ph ph-receipt"></i> ${dealerData.stats.pendingDeliveries} <span style="font-size:0.8rem; font-weight:400; color:var(--text-muted);">Booked</span></h3>
                                </div>
                            </div>
                            <div style="width: 200px; height: 8px; background: rgba(0,0,0,0.3); border-radius: 4px; overflow:hidden; display:flex;">
                                <div style="width: ${Math.min(100, (dealerData.stats.pendingDeliveries / dealerData.inventory.full) * 100)}%; background: var(--warning);"></div>
                                <div style="flex:1; background: var(--accent);"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="content-grid">
                    <!-- Orders Table -->
                    <div class="glass-card">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                            <h3>Recent Orders</h3>
                            <button class="btn btn-outline" style="padding: 4px 8px; font-size:0.8rem;">View All</button>
                        </div>
                        <table class="glass-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Area</th>
                                    <th>Status</th>
                                    <th>Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${dealerData.recentOrders.map(order => `
                                    <tr>
                                        <td style="font-family: monospace;">${order.id}</td>
                                        <td>${order.customer}</td>
                                        <td>${order.area}</td>
                                        <td><span class="badge ${order.status}">${order.status.toUpperCase()}</span></td>
                                        <td style="color:var(--text-muted); font-size:0.85rem;">${order.time}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>

                    <!-- AI Insights -->
                    <div class="glass-card">
                        <h3><i class="ph ph-sparkle text-accent"></i> GasMitra AI Insights</h3>
                        <div style="margin-top:20px;">
                            <div style="background: rgba(249, 115, 22, 0.1); border-left: 3px solid var(--primary); padding: 12px; margin-bottom: 16px; border-radius:4px;">
                                <h4 style="margin-bottom:4px; font-size:0.9rem;">Route Optimization Alert</h4>
                                <p style="font-size:0.85rem; color:var(--text-muted);">Clustering deliveries for ${dealerData.name} will save 12km.</p>
                                <button class="btn btn-primary" style="margin-top:8px; padding:4px 12px; font-size:0.8rem;">Apply Route</button>
                            </div>
                            <div style="background: rgba(59, 130, 246, 0.1); border-left: 3px solid var(--secondary); padding: 12px; margin-bottom: 16px; border-radius:4px;">
                                <h4 style="margin-bottom:4px; font-size:0.9rem;">Inventory Forecast</h4>
                                <p style="font-size:0.85rem; color:var(--text-muted);">${dealerData.inventory.forecast}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `,
        dispatch: `
            <div class="view" id="view-dispatch">
                <h2>Fleet & Dispatch Mapping</h2>
                <div class="content-grid" style="margin-top:24px;">
                    <div class="glass-card" style="height: 500px; display:flex; align-items:center; justify-content:center; background: rgba(0,0,0,0.2);">
                        <div style="text-align:center; color: var(--text-muted);">
                            <i class="ph ph-map-trifold" style="font-size: 4rem; color: var(--secondary); margin-bottom: 16px;"></i>
                            <p>Live Map Integration Loading...</p>
                            <p style="font-size:0.85rem; margin-top:8px;">(Visualizing ${dealerData.stats.activeRiders} active riders for ${dealerData.name})</p>
                        </div>
                    </div>
                    <div class="glass-card" style="height: 500px; overflow-y:auto;">
                        <h3 style="margin-bottom:16px;">Active Fleet (${dealerData.fleet.length} Drivers)</h3>
                        <div style="display:flex; flex-direction:column; gap:12px;">
                            ${dealerData.fleet.map(rider => `
                                <div style="padding: 12px; background: rgba(255,255,255,0.05); border-radius: var(--radius-sm); border: 1px solid var(--glass-border);">
                                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                                        <strong>${rider.name} <span style="color:var(--text-muted); font-size:0.8rem; font-weight:normal;">(${rider.id})</span></strong>
                                        <span class="badge ${rider.status === 'On Route' ? 'routed' : 'processing'}">${rider.status}</span>
                                    </div>
                                    <p style="font-size:0.85rem; color:var(--text-muted);"><i class="ph ph-map-pin"></i> ${rider.location}</p>
                                    <p style="font-size:0.85rem; color:var(--text-muted);"><i class="ph ph-cylinder"></i> Payload: ${rider.payload} Cylinders</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `,
        inventory: `
            <div class="view" id="view-inventory">
                <h2>Inventory AI Management</h2>
                <div class="dashboard-grid" style="margin-top:24px;">
                    <div class="glass-card">
                        <p style="color:var(--text-muted);">Full Cylinders (Stock)</p>
                        <h2 style="font-size: 2.5rem; color: var(--accent); margin-top:8px;">${dealerData.inventory.full}</h2>
                    </div>
                    <div class="glass-card">
                        <p style="color:var(--text-muted);">Empty Cylinders</p>
                        <h2 style="font-size: 2.5rem; color: var(--warning); margin-top:8px;">${dealerData.inventory.empty}</h2>
                    </div>
                    <div class="glass-card">
                        <p style="color:var(--text-muted);">In Transit (Riders)</p>
                        <h2 style="font-size: 2.5rem; color: var(--secondary); margin-top:8px;">${dealerData.inventory.transit}</h2>
                    </div>
                </div>
            </div>
        `,
        ekyc: `
            <div class="view" id="view-ekyc">
                <h2>eKYC Verification Requests</h2>
                <div class="glass-card" style="margin-top: 24px;">
                    ${dealerData.ekycRequests.length === 0 ? '<p style="color:var(--text-muted);">No pending eKYC requests.</p>' : `
                    <table class="glass-table">
                        <thead>
                            <tr>
                                <th>Customer Name</th>
                                <th>Aadhaar Snippet</th>
                                <th>Submitted</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dealerData.ekycRequests.map(req => `
                                <tr>
                                    <td>${req.name}</td>
                                    <td style="font-family: monospace;">${req.aadhar}</td>
                                    <td>${req.time}</td>
                                    <td>
                                        <button class="btn btn-primary" style="padding: 4px 12px; font-size: 0.8rem;" onclick="alert('eKYC Approved for ${req.name}')">Approve</button>
                                        <button class="btn btn-outline" style="padding: 4px 12px; font-size: 0.8rem; color: var(--danger); border-color: rgba(239, 68, 68, 0.3);" onclick="alert('eKYC Rejected for ${req.name}')">Reject</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    `}
                </div>
            </div>
        `,
        revenue: `
            <div class="view" id="view-revenue">
                <h2>Revenue & Reconciliation</h2>
                <div class="glass-card" style="margin-top:24px; max-width: 600px;">
                    <h3 style="margin-bottom: 16px;">Today's Collections for ${dealerData.name}</h3>
                    <div style="display:flex; justify-content:space-between; padding: 12px 0; border-bottom: 1px solid var(--glass-border);">
                        <span>UPI / Digital</span>
                        <span style="font-weight:600; color:var(--accent);">${dealerData.revenueBreakdown.upi}</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; padding: 12px 0; border-bottom: 1px solid var(--glass-border);">
                        <span>Cash (To be collected from riders)</span>
                        <span style="font-weight:600; color:var(--warning);">${dealerData.revenueBreakdown.cash}</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; padding: 16px 0 0; font-size:1.2rem;">
                        <strong>Total Revenue</strong>
                        <strong>${dealerData.revenueBreakdown.total}</strong>
                    </div>
                </div>
            </div>
        `
    });

    const mainContainer = document.getElementById('dealer-content');
    
    function renderViews() {
        const activeNav = document.querySelector('.nav-btn.active').getAttribute('data-view');
        mainContainer.innerHTML = Object.values(getViews()).join('');
        
        // Restore active class
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(`view-${activeNav}`).classList.add('active');
    }
    
    // Initial Render
    renderViews();

    // --- Navigation Logic ---
    const navButtons = document.querySelectorAll('.nav-btn');
    const allViews = document.querySelectorAll('.view');

    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            navButtons.forEach(b => b.classList.remove('active'));
            allViews.forEach(v => {
                v.classList.remove('active');
                void v.offsetWidth; // Reflow
            });
            
            const targetBtn = e.currentTarget;
            targetBtn.classList.add('active');
            
            const viewId = targetBtn.getAttribute('data-view');
            const targetView = document.getElementById(`view-${viewId}`);
            if(targetView) {
                targetView.classList.add('active');
            }
        });
    });
});
