const PRODUCT_API = 'http://localhost:5000';
const DEALER_API = 'http://localhost:5001';

async function loadProducts() {
    const res = await fetch(`${PRODUCT_API}/api/products`);
    const products = await res.json();
    const select = document.getElementById('productSelect');
    products.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = `${p.name} (${p.year} - ${p.category})`;
        select.appendChild(opt);
    });
}

async function loadDealers(productId) {
    const res = await fetch(`${DEALER_API}/api/dealers/${productId}`);
    const dealers = await res.json();
    const tbody = document.getElementById('dealerList');
    tbody.innerHTML = '';
    dealers.forEach(d => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><input type="checkbox" class="dealer-check" value="${d.id}" onchange="showPrices()"></td>
            <td>${d.name}</td>
            <td>${d.location}</td>
            <td>${d.rating} ⭐</td>
            <td>$${d.price.toLocaleString()}</td>
        `;
        tbody.appendChild(tr);
    });
    document.getElementById('dealerSection').style.display = 'block';
    document.getElementById('priceSection').style.display = 'none';
}

function showPrices() {
    const checked = document.querySelectorAll('.dealer-check:checked');
    const tbody = document.getElementById('dealerList');
    const rows = tbody.querySelectorAll('tr');
    const priceDetails = document.getElementById('priceDetails');
    priceDetails.innerHTML = '';

    checked.forEach(cb => {
        rows.forEach(row => {
            const rowCheckbox = row.querySelector('input[type="checkbox"]');
            if (rowCheckbox && rowCheckbox.value === cb.value) {
                const cells = row.querySelectorAll('td');
                const name = cells[1].textContent;
                const location = cells[2].textContent;
                const rating = cells[3].textContent;
                const price = cells[4].textContent;
                priceDetails.innerHTML += `
                    <div class="price-card">
                        <h3>${name}</h3>
                        <p>Location: ${location} | Rating: ${rating}</p>
                        <p class="price-amount">${price}</p>
                    </div>
                `;
            }
        });
    });

    document.getElementById('priceSection').style.display = checked.length > 0 ? 'block' : 'none';
}

document.getElementById('productSelect').addEventListener('change', (e) => {
    if (e.target.value) {
        loadDealers(e.target.value);
    } else {
        document.getElementById('dealerSection').style.display = 'none';
        document.getElementById('priceSection').style.display = 'none';
    }
});

loadProducts();
