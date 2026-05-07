// State Management
let transactions = JSON.parse(localStorage.getItem('expenses')) || [];
let expenseChartInstance = null;

// DOM Elements
const totalBalanceEl = document.getElementById('totalBalance');
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpenseEl = document.getElementById('totalExpense');
const transactionListEl = document.getElementById('transactionList');
const emptyStateEl = document.getElementById('emptyState');
const addTransactionForm = document.getElementById('addTransactionForm');
const categorySelect = document.getElementById('category');
const typeRadios = document.getElementsByName('type');

// Format currency
const formatMoney = (amount) => {
    return 'RM ' + Math.abs(amount).toFixed(2);
};

// Format Date
const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-MY', options);
};

// Handle Radio Selection for Categories
typeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        const type = e.target.value;
        const salaryOption = Array.from(categorySelect.options).find(opt => opt.value === 'Salary');
        
        if (type === 'income') {
            salaryOption.style.display = 'block';
            categorySelect.value = 'Salary';
        } else {
            salaryOption.style.display = 'none';
            if (categorySelect.value === 'Salary') {
                categorySelect.value = 'Food';
            }
        }
    });
});

// Calculate and Update Balances
const updateDashboard = () => {
    const amounts = transactions.map(t => t.type === 'income' ? parseFloat(t.amount) : -parseFloat(t.amount));
    
    const total = amounts.reduce((acc, item) => acc + item, 0);
    const income = amounts.filter(item => item > 0).reduce((acc, item) => acc + item, 0);
    const expense = amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1;

    totalBalanceEl.textContent = formatMoney(total);
    totalIncomeEl.textContent = formatMoney(income);
    totalExpenseEl.textContent = formatMoney(expense);

    updateChart();
};

// Update Chart
const updateChart = () => {
    const expenses = transactions.filter(t => t.type === 'expense');
    
    const categoryTotals = {};
    expenses.forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + parseFloat(t.amount);
    });

    const categories = Object.keys(categoryTotals);
    const amounts = Object.values(categoryTotals);

    const ctx = document.getElementById('expenseChart').getContext('2d');

    if (expenseChartInstance) {
        expenseChartInstance.destroy();
    }

    if (categories.length === 0) {
        // Show empty chart
        expenseChartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['No Expenses Yet'],
                datasets: [{ data: [1], backgroundColor: ['#E5E7EB'] }]
            },
            options: { cutout: '70%', plugins: { legend: { position: 'right' } } }
        });
        return;
    }

    expenseChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categories,
            datasets: [{
                data: amounts,
                backgroundColor: [
                    '#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: { position: 'right', labels: { usePointStyle: true, padding: 20 } }
            }
        }
    });
};

// Render Transactions Table
const renderTransactions = () => {
    transactionListEl.innerHTML = '';
    
    if (transactions.length === 0) {
        emptyStateEl.classList.remove('hidden');
        document.querySelector('.table-container').classList.add('hidden');
    } else {
        emptyStateEl.classList.add('hidden');
        document.querySelector('.table-container').classList.remove('hidden');
        
        // Sort by newest first
        const sorted = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

        sorted.forEach(t => {
            const tr = document.createElement('tr');
            
            const isIncome = t.type === 'income';
            const amountClass = isIncome ? 'text-success' : 'text-danger';
            const sign = isIncome ? '+' : '-';

            tr.innerHTML = `
                <td>${formatDate(t.date)}</td>
                <td>${t.description || '-'}</td>
                <td><span class="category-badge">${t.category}</span></td>
                <td class="${amountClass}">${sign} ${formatMoney(t.amount)}</td>
                <td>
                    <button class="btn-delete" onclick="deleteTransaction('${t.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            transactionListEl.appendChild(tr);
        });
    }
};

// Add Transaction
addTransactionForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const type = document.querySelector('input[name="type"]:checked').value;
    const amount = document.getElementById('amount').value;
    const category = document.getElementById('category').value;
    const description = document.getElementById('description').value;

    const transaction = {
        id: Date.now().toString(),
        type,
        amount: parseFloat(amount),
        category,
        description,
        date: new Date().toISOString()
    };

    transactions.push(transaction);
    updateLocalStorage();
    
    // Reset Form
    addTransactionForm.reset();
    document.getElementById('typeExpense').checked = true;
    
    init(); // Re-render everything
});

// Delete Transaction
window.deleteTransaction = (id) => {
    if(confirm('Are you sure you want to delete this transaction?')) {
        transactions = transactions.filter(t => t.id !== id);
        updateLocalStorage();
        init();
    }
};

// Clear All
document.getElementById('clearAllBtn').addEventListener('click', () => {
    if(transactions.length > 0 && confirm('Are you sure you want to delete ALL transactions? This cannot be undone.')) {
        transactions = [];
        updateLocalStorage();
        init();
    }
});

function updateLocalStorage() {
    localStorage.setItem('expenses', JSON.stringify(transactions));
}

function init() {
    updateDashboard();
    renderTransactions();
}

// Start App
init();
