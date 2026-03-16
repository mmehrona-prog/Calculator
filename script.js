function addRow(){
    const container=document.getElementById('ingredients-container');
    constrow=document.createElement('div');
    row.className = 'ingredient-row';

    row.innerHTML= `
    <input type="text" class="name-input" placeholder="Название">
        <input type="number" class="price-input" placeholder="Цена за ед." min="0" step="0.01">
        <input type="number" class="qty-input" placeholder="Кол-во" min="0" step="0.01">
        <button class="delete-btn" onclick="removeRow(this)">✕</button>
    `;
    container.appendChild(row);
}
function removeRow(button){
    const row = button.parentElement;
    row.remove();
    calculateTotal();
}
function calculateTotal(){
   const prices = document.querySelectorAll('.price-input');
    const quantities = document.querySelectorAll('.qty-input');
    let total = 0;

    for (let i = 0; i < prices.length; i++) {
        const price = parseFloat(prices[i].value) || 0;
        const qty = parseFloat(quantities[i].value) || 0;
        total += price * qty;
    }
    document.getElementById('total-cost').textContent=total.toFixed(2); 
}