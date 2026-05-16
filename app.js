const specials = [
  {
    name: 'Truffle Lobster Risotto',
    description: 'Creamy Arborio rice with Maine lobster, black truffle, and aged Parmesan.',
    price: '$28',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Charred Wagyu Striploin',
    description: 'Wagyu striploin with charred broccolini, purple potato puree, and red wine jus.',
    price: '$34',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Citrus Burrata Salad',
    description: 'Heirloom tomatoes, burrata, citrus vinaigrette, and toasted hazelnuts.',
    price: '$16',
    image: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80'
  }
];

const menuItems = [
  {
    name: 'Seared Scallops',
    description: 'Herb butter scallops with kale pesto and toasted almond gremolata.',
    price: '$22',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Wild Mushroom Tart',
    description: 'Roasted wild mushrooms, caramelized onion, and truffle crème fraîche.',
    price: '$18',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1512058564366-c9e9f42a795e?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Pan-Roasted Duck Breast',
    description: 'Duck breast with cherry gastrique, baby carrots, and pomme purée.',
    price: '$32',
    category: 'Mains',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Herb-Crusted Salmon',
    description: 'Local salmon filet with lemon beurre blanc and asparagus.',
    price: '$26',
    category: 'Mains',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Dark Chocolate Mousse',
    description: 'Velvety chocolate mousse with hazelnut praline and raspberry coulis.',
    price: '$12',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Lavender Creme Brulee',
    description: 'Silky vanilla crème brûlée with floral lavender and crisp caramelized sugar.',
    price: '$13',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Smoked Old Fashioned',
    description: 'Bourbon, smoked bitters, orange zest, and a house-made cherry.',
    price: '$14',
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Sparkling Elderflower Spritz',
    description: 'Elderflower, prosecco, and a splash of citrus for a refreshing finish.',
    price: '$11',
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1502945015378-1db2c0f28b71?auto=format&fit=crop&w=900&q=80'
  }
];

const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Beverages'];

const menuGrid = document.getElementById('menuGrid');
const categoryTabs = document.getElementById('categoryTabs');
const specialsGrid = document.getElementById('specialsGrid');
const orderButton = document.getElementById('orderButton');
const reservationButton = document.getElementById('reservationButton');
const reservationForm = document.getElementById('reservationForm');

let activeCategory = 'All';

function renderSpecials(items) {
  specialsGrid.innerHTML = items.map(item => `
    <article class="special-card">
      <img src="${item.image}" alt="${item.name}" />
      <div class="card-body">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-meta">
          <span class="price">${item.price}</span>
          <button class="add-btn" onclick="addToOrder('${item.name}')">Add</button>
        </div>
      </div>
    </article>
  `).join('');
}

function renderMenu(items) {
  menuGrid.innerHTML = items.map(item => `
    <article class="menu-card">
      <img src="${item.image}" alt="${item.name}" />
      <div class="card-body">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-meta">
          <span class="price">${item.price}</span>
          <button class="add-btn" onclick="addToOrder('${item.name}')">Add</button>
        </div>
      </div>
    </article>
  `).join('');
}

function renderCategories(list) {
  categoryTabs.innerHTML = list.map(category => `
    <button class="category-button ${category === activeCategory ? 'active' : ''}" data-category="${category}">${category}</button>
  `).join('');

  document.querySelectorAll('.category-button').forEach(button => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.category;
      updateMenu();
    });
  });
}

function updateMenu() {
  const filtered = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  renderCategories(categories);
  renderMenu(filtered);
}

function addToOrder(name) {
  window.alert(`${name} has been added to your order.`);
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

orderButton.addEventListener('click', () => {
  scrollToSection('menuSection');
});

reservationButton.addEventListener('click', () => {
  scrollToSection('reservationSection');
});

reservationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(reservationForm);
  const name = formData.get('name');
  const date = formData.get('date');
  const guests = formData.get('guests');
  window.alert(`Thank you, ${name}! Your reservation request for ${guests} on ${date} has been received.`);
  reservationForm.reset();
});

renderSpecials(specials);
renderCategories(categories);
renderMenu(menuItems);
