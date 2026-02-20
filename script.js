const transactionList = document.querySelector('#transaction-list');
const balanceDisplay = document.querySelector('#total-balance');
const incomeDisplay = document.querySelector('#total-income');
const expenseDisplay = document.querySelector('#total-expenses');
const addBtn = document.querySelector('#add-btn');

let transactions = [];

const updateUI = () => {
    transactionList.innerHTML = '';
    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        const isPlus = t.amount > 0;
        const li = document.createElement('li');
        li.classList.add('transaction-item', isPlus ? 'plus' : 'minus');
        
        li.innerHTML = `
            <div>
                <strong>${t.desc}</strong><br>
                <small>R$ ${Math.abs(t.amount).toFixed(2)}</small>
            </div>
            <button class="trash-btn" onclick="removeTransaction(${t.id})">
                <img src="./img/trash.png" alt="Excluir">
            </button>
        `;
        transactionList.appendChild(li);

        if (isPlus) income += t.amount;
        else expense += t.amount;
    });

    const total = income + expense;
    
    // Atualiza valores
    balanceDisplay.innerText = `R$ ${total.toFixed(2)}`;
    incomeDisplay.innerText = `R$ ${income.toFixed(2)}`;
    expenseDisplay.innerText = `R$ ${Math.abs(expense).toFixed(2)}`;

    // Lógica de Cores Dinâmicas
    balanceDisplay.classList.remove('balance-positive', 'balance-negative');
    if (total > 0) balanceDisplay.classList.add('balance-positive');
    else if (total < 0) balanceDisplay.classList.add('balance-negative');
};

const removeTransaction = (id) => {
    transactions = transactions.filter(t => t.id !== id);
    updateUI();
};

addBtn.addEventListener('click', () => {
    const descInput = document.querySelector('#desc');
    const amountInput = document.querySelector('#amount');

    if (descInput.value.trim() === '' || isNaN(parseFloat(amountInput.value))) {
        alert('Por favor, preencha a descrição e o valor! 😊');
        return;
    }

    transactions.push({ 
        id: Date.now(), 
        desc: descInput.value, 
        amount: parseFloat(amountInput.value) 
    });

    updateUI();
    descInput.value = '';
    amountInput.value = '';
    descInput.focus();
});