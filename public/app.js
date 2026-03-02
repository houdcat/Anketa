const labels = {
    pc: "PC",
    ps: "PlayStation",
    xbox: "Xbox",
    switch: "Nintendo Switch"
};

async function fetchResults() {
    const res = await fetch('/api/results');
    const data = await res.json();
    renderResults(data);
}

function renderResults(data) {
    const list = document.getElementById('results-list');
    list.innerHTML = '';
    for (const [key, value] of Object.entries(data)) {
        const li = document.createElement('li');
        li.innerHTML = `<span>${labels[key]}</span> <strong>${value} hlasů</strong>`;
        list.appendChild(li);
    }
}

async function submitVote() {
    const selected = document.querySelector('input[name="platform"]:checked');
    const errorEl = document.getElementById('vote-error');
    
    if (!selected) {
        errorEl.textContent = 'Prosím, vyber jednu z možností.';
        return;
    }
    errorEl.textContent = '';

    const res = await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ option: selected.value })
    });

    if (res.ok) {
        const data = await res.json();
        renderResults(data.results);
        document.getElementById('voting-section').classList.add('hidden');
        document.getElementById('results-section').classList.remove('hidden');
    }
}

async function showResultsOnly() {
    await fetchResults();
    document.getElementById('voting-section').classList.add('hidden');
    document.getElementById('results-section').classList.remove('hidden');
}

function showVoting() {
    document.getElementById('results-section').classList.add('hidden');
    document.getElementById('voting-section').classList.remove('hidden');
    
    // Vyčistíme výběr
    const selected = document.querySelector('input[name="platform"]:checked');
    if(selected) selected.checked = false;
    document.getElementById('admin-message').textContent = '';
}

async function resetVotes() {
    const token = document.getElementById('reset-token').value;
    const msgEl = document.getElementById('admin-message');
    
    const res = await fetch('/api/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
    });

    const data = await res.json();
    
    if (res.ok) {
        msgEl.style.color = 'green';
        msgEl.textContent = data.message;
        renderResults(data.results);
        document.getElementById('reset-token').value = '';
    } else {
        msgEl.style.color = 'red';
        msgEl.textContent = data.error;
    }
}