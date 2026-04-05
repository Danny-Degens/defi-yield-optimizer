// Mock data for strategies
const strategies = [
    {
        id: 1,
        name: "Compound Strategy",
        asset: "ETH",
        yield: 8.5,
        risk: "Medium",
        allocation: 30
    },
    {
        id: 2,
        name: "Aave Strategy",
        asset: "USDC",
        yield: 6.2,
        risk: "Low",
        allocation: 25
    },
    {
        id: 3,
        name: "Curve Strategy",
        asset: "DAI",
        yield: 12.1,
        risk: "High",
        allocation: 20
    },
    {
        id: 4,
        name: "Balancer Strategy",
        asset: "ETH",
        yield: 9.8,
        risk: "Medium",
        allocation: 25
    }
];

// Mock data for portfolio
const portfolio = {
    totalValue: 150000,
    bestYield: 12.1
};

// DOM Elements
const strategiesList = document.getElementById('strategies-list');
const totalValueElement = document.getElementById('total-value');
const bestYieldElement = document.getElementById('best-yield');
const allocationForm = document.getElementById('allocation-form');

// Initialize the app
function init() {
    renderPortfolio();
    renderStrategies();
    setupEventListeners();
}

// Render portfolio summary
function renderPortfolio() {
    totalValueElement.textContent = `$${portfolio.totalValue.toLocaleString()}`;
    bestYieldElement.textContent = `${portfolio.bestYield}%`;
}

// Render strategies
function renderStrategies() {
    strategiesList.innerHTML = '';
    
    strategies.forEach(strategy => {
        const strategyCard = document.createElement('div');
        strategyCard.className = 'strategy-card';
        strategyCard.innerHTML = `
            <h3>${strategy.name}</h3>
            <p><strong>Asset:</strong> ${strategy.asset}</p>
            <p><strong>Yield:</strong> ${strategy.yield}%</p>
            <p><strong>Risk:</strong> ${strategy.risk}</p>
            <p><strong>Allocation:</strong> ${strategy.allocation}%</p>
        `;
        strategiesList.appendChild(strategyCard);
    });
}

// Setup event listeners
function setupEventListeners() {
    allocationForm.addEventListener('submit', handleFormSubmit);
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    const asset = document.getElementById('asset').value;
    const amount = document.getElementById('amount').value;
    
    if (asset && amount) {
        // In a real app, this would interact with smart contracts
        alert(`Optimizing allocation for ${amount} ${asset}...`);
        
        // Reset form
        allocationForm.reset();
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Chart.js integration (mock)
const ctx = document.getElementById('yieldChart').getContext('2d');
const yieldChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Yield Performance',
            data: [5.2, 6.1, 7.3, 8.5, 9.2, 10.1],
            borderColor: '#667eea',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});