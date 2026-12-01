const dropdown = document.getElementById('categoryDropdown');
const toggleBtn = document.getElementById('searchToggle');
const input = document.getElementById('categoryInput');
const list = document.getElementById('dropdownList');
const listItems = list.querySelectorAll('li');
const clearBtn = document.getElementById('clearSearch');
const cards = document.querySelectorAll('.card');

function openSearch() {
    dropdown.classList.add('expanded');
    list.classList.add('show');
    input.focus();
}

//  Expand when clicking the magnifying glass icon
toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!dropdown.classList.contains('expanded')) {
        openSearch();
    } else {
        input.focus();
        list.classList.add('show');
    }
});

//  Open dropdown when input is focused
input.addEventListener('focus', () => {
    dropdown.classList.add('expanded');
    list.classList.add('show');
});

//  Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
        list.classList.remove('show');
        if (input.value.trim() === '') {
            dropdown.classList.remove('expanded');
        }
    }
});

//  Filter cards
function filterCards(filterText) {
    const query = filterText.trim().toLowerCase();
    clearBtn.style.display = query ? 'inline-block' : 'none';

    cards.forEach(card => {
        const cardTitle = card.querySelector('h3').textContent.trim().toLowerCase();
        if (query === '' || query === 'all categories' || query === 'all' || cardTitle.includes(query)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

//  Live search as you type
input.addEventListener('input', () => {
    const query = input.value.toLowerCase();
    list.classList.add('show');

    listItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? 'block' : 'none';
    });

    filterCards(query);
});

//  Select an item from the dropdown
listItems.forEach(item => {
    item.addEventListener('click', () => {
        const value = item.getAttribute('data-value');
        if (value === 'all') {
            input.value = '';
            filterCards('');
            dropdown.classList.remove('expanded');
        } else {
            input.value = item.textContent;
            filterCards(value);
        }
        list.classList.remove('show');
    });
});

//  Reset with the ✕ button
clearBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    input.value = '';
    listItems.forEach(item => item.style.display = 'block');
    filterCards('');
    list.classList.remove('show');
    dropdown.classList.remove('expanded');
});
