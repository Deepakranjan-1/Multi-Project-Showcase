document.addEventListener('DOMContentLoaded', () => {

    // ======================================================
    // =============   GLOBAL SPA NAVIGATION   ==============
    // ======================================================
    const navLinks = document.querySelectorAll('.nav-link');
    const pageSections = document.querySelectorAll('.page-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');

            // Update active link
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            link.classList.add('active');

            // Show target page, hide others
            pageSections.forEach(section => {
                if (section.id === targetId) {
                    section.classList.add('active');
                } else {
                    section.classList.remove('active');
                }
            });
        });
    });


    // ======================================================
    // ==============   1. PORTFOLIO LOGIC   ================
    // ======================================================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.hidden-scroll');
    hiddenElements.forEach((el) => observer.observe(el));


    // ======================================================
    // ===============   2. TO-DO APP LOGIC   ===============
    // ======================================================
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');

    // Load tasks from localStorage
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    const renderTasks = () => {
        todoList.innerHTML = '';
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.textContent = task.text;
            li.dataset.id = task.id;
            if (task.completed) {
                li.classList.add('completed');
            }

            // Task completion toggle
            li.addEventListener('click', () => {
                task.completed = !task.completed;
                saveTasks();
                renderTasks();
            });
            
            // Delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'X';
            deleteBtn.className = 'delete-btn';
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // prevent li click event from firing
                li.classList.add('deleting');
                li.addEventListener('animationend', () => {
                    tasks = tasks.filter(t => t.id !== task.id);
                    saveTasks();
                    renderTasks();
                });
            });
            
            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });
    };

    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text) {
            tasks.push({ id: Date.now(), text, completed: false });
            saveTasks();
            renderTasks();
            todoInput.value = '';
        }
    });

    renderTasks();


    // ======================================================
    // =============   3. PRODUCT STORE LOGIC   =============
    // ======================================================
    const products = [
        { id: 1, name: "Gaming Headset", category: "Electronics", price: 150, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcR9paSvEABz5-PZokSTrfiJp-IuqlSOKFo9pU-1C-zRcOREh8yuMZqnFgR0rnS2T9Ab6FkQpZR3VqgIgiNWFIZ9EoPKtXv7YZGxnUDHn3U" },
        { id: 2, name: "Gaming Chair", category: "Furniture", price: 350, img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRo0QWvzPSMgsdgzUgEoz_TvJeQ7zq2Ob7ap6UlgjIV60xxrReJCajj4CPlmqIQ7MLbDVc9TnEpsJrjblQcHFHFV-RK0xGa3go8qwJ-vuOvziiuGbHq0Azc" },
        { id: 3, name: "Mechanical Keyboard", category: "Electronics", price: 120, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTAHooP0Ej-Z_VXNImjwwL2T_nlB1Xn6BX8K4818n-w4oaCi5Ay3vdA23JT4nbn8SRDdb3WFWE90q4mOeZclMApgXgbrwWpeo-FFCe4_c4" },
        { id: 4, name: "Graphic T-Shirt", category: "Apparel", price: 25, img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSG4jKBcb7DNNbDcH9oC7Iv8duqHNaTNQa5Drbgj1QNH6nlNGo6EonjZ5SzHRoSL1njVCTgOKNkjdxwRJ9iiSYAgU8_kYPxVPHSrdUvuqa8" },
        { id: 5, name: "Standing Desk", category: "Furniture", price: 400, img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTw83rcSCgH1xhk7BTKfZTxDYBWWksgJGB7NGiryqvMExKdsaVw6rsMqOhGq2QMgk53IgdKp6ph6RuZtXiRpmCaQLkLvViLbwRgEqPgT3-5" },
        { id: 6, name: "Noise-Cancelling Headphones", category: "Electronics", price: 250, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSs5e_ZqYI1BOd31NXNztRHj3AUEAPX5VFLqzV4lr8Ydo1MO2DNP79YOx_WhcqJkJJiI4sZ5pO2V1-9ESAZPO8rLVTjjlHCIXCkal3zZAmgyZ3l5iLGsy2EbQ" },
        { id: 7, name: "Designer Hoodie", category: "Apparel", price: 80, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS8Rc_1rXkWBtDadHasMdKIKgP5mk9YuYwOb0h1S3NqXaUtpTi6lgJ22MygYjrcf22A1z08cJdDEyNRAMRvQo6kvg6kgRQDV-1FeiCAL5hjwg5zZS-gpA" },
        { id: 8, name: "4K Monitor", category: "Electronics", price: 300, img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTlt-66aX6G7bHE8dIsyUUVKxahmwWnJfMYwIQ0BduYo1XzywFcjz6sZpM0-YKyFfb6ylojllQ3lzlUoLR0qGrOVVgPY6hcP_62kiJCPvo2nOZMZqFdtIgi" },
    ];

    const productGrid = document.getElementById('product-grid');
    const cardTemplate = document.getElementById('product-card-template');
    const searchBar = document.getElementById('search-bar');
    const categoryFilter = document.getElementById('category-filter');
    const priceSort = document.getElementById('price-sort');

    const renderProducts = () => {
        let filteredProducts = [...products];
        const searchTerm = searchBar.value.toLowerCase();
        const category = categoryFilter.value;
        const sortOrder = priceSort.value;

        // Filter by search term
        if (searchTerm) {
            filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(searchTerm));
        }

        // Filter by category
        if (category !== 'all') {
            filteredProducts = filteredProducts.filter(p => p.category === category);
        }

        // Sort by price
        if (sortOrder === 'asc') {
            filteredProducts.sort((a, b) => a.price - b.price);
        } else if (sortOrder === 'desc') {
            filteredProducts.sort((a, b) => b.price - a.price);
        }
        
        productGrid.innerHTML = '';
        if (filteredProducts.length === 0) {
            productGrid.innerHTML = `<p>No products found matching your criteria.</p>`;
            return;
        }

        filteredProducts.forEach(product => {
            const card = cardTemplate.content.cloneNode(true);
            card.querySelector('.product-image').src = product.img;
            card.querySelector('.product-name').textContent = product.name;
            card.querySelector('.product-category').textContent = product.category;
            card.querySelector('.product-price').textContent = `$${product.price}`;
            productGrid.appendChild(card);
        });
    };
    
    // Event listeners for filters
    searchBar.addEventListener('input', renderProducts);
    categoryFilter.addEventListener('change', renderProducts);
    priceSort.addEventListener('change', renderProducts);

    // Initial render for products
    renderProducts();
});