import { MenuItem } from './types';
import { menuManager } from './menuData';

export class UIComponents {
    static applyStyles(): void {
        const style = document.createElement('style');
        style.textContent = `
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                max-width: 800px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f5f5f5;
                line-height: 1.6;
            }

            .nav-container {
                display: flex;
                justify-content: center;
                gap: 15px;
                margin-bottom: 30px;
                flex-wrap: wrap;
            }

            .nav-button {
                padding: 12px 24px;
                background-color: #4CAF50;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-size: 16px;
                font-weight: 600;
                transition: all 0.3s ease;
                min-width: 150px;
            }

            .nav-button:hover {
                background-color: #45a049;
                transform: translateY(-2px);
                box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            }

            .form-container {
                background: white;
                padding: 30px;
                border-radius: 12px;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                margin-bottom: 20px;
            }

            .form-group {
                margin-bottom: 20px;
            }

            .form-group label {
                display: block;
                margin-bottom: 8px;
                font-weight: 600;
                color: #333;
                font-size: 14px;
            }

            .form-group input, 
            .form-group select, 
            .form-group textarea {
                width: 100%;
                padding: 12px;
                border: 2px solid #e1e1e1;
                border-radius: 8px;
                font-size: 16px;
                transition: border-color 0.3s ease;
            }

            .form-group input:focus, 
            .form-group select:focus, 
            .form-group textarea:focus {
                outline: none;
                border-color: #4CAF50;
            }

            .form-group textarea {
                height: 100px;
                resize: vertical;
                font-family: inherit;
            }

            .submit-button {
                width: 100%;
                padding: 15px;
                background-color: #2196F3;
                color: white;
                border: none;
                border-radius: 8px;
                font-size: 18px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .submit-button:hover {
                background-color: #0b7dda;
                transform: translateY(-2px);
            }

            .menu-item-card {
                background: white;
                border-radius: 12px;
                padding: 20px;
                margin-bottom: 20px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                border-left: 5px solid #4CAF50;
                animation: fadeIn 0.5s ease-in;
                position: relative;
            }

            @keyframes fadeIn {
                from { 
                    opacity: 0; 
                    transform: translateY(20px); 
                }
                to { 
                    opacity: 1; 
                    transform: translateY(0); 
                }
            }

            .course-header {
                color: #2c3e50;
                border-bottom: 3px solid #4CAF50;
                padding-bottom: 10px;
                margin: 30px 0 20px 0;
                font-size: 24px;
            }

            .stats-container {
                background: white;
                padding: 25px;
                border-radius: 12px;
                margin-bottom: 30px;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                border: 2px solid #e1e1e1;
            }

            .stats-container h2 {
                color: #2c3e50;
                margin-bottom: 15px;
                border-bottom: 2px solid #4CAF50;
                padding-bottom: 10px;
            }

            .stats-list {
                list-style: none;
                margin-top: 15px;
            }

            .stats-list li {
                padding: 8px 0;
                border-bottom: 1px solid #ecf0f1;
                display: flex;
                justify-content: space-between;
            }

            .stats-list li:last-child {
                border-bottom: none;
            }

            .filter-controls {
                background: white;
                padding: 20px;
                border-radius: 12px;
                margin-bottom: 20px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }

            .remove-btn {
                background-color: #e74c3c;
                color: white;
                border: none;
                padding: 8px 16px;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 600;
                transition: all 0.3s ease;
                position: absolute;
                top: 20px;
                right: 20px;
            }

            .remove-btn:hover {
                background-color: #c0392b;
                transform: scale(1.05);
            }

            .menu-item-content h4 {
                color: #2c3e50;
                margin-bottom: 10px;
                font-size: 20px;
            }

            .menu-item-content p {
                color: #7f8c8d;
                margin-bottom: 8px;
            }

            .price {
                color: #27ae60;
                font-weight: bold;
                font-size: 18px;
            }

            .empty-state {
                text-align: center;
                padding: 40px;
                color: #7f8c8d;
                background: white;
                border-radius: 12px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }

            .empty-state h3 {
                margin-bottom: 10px;
                color: #2c3e50;
            }
        `;
        document.head.appendChild(style);
    }

    static createNavigation(onScreenChange: (screen: string) => void): HTMLDivElement {
        const navContainer = document.createElement('div');
        navContainer.className = 'nav-container';
        
        const screens = [
            { name: '🏠 Home', id: 'home' },
            { name: '➕ Add Item', id: 'add' },
            { name: '🔍 Filter', id: 'filter' }
        ];

        screens.forEach(screen => {
            const button = document.createElement('button');
            button.className = 'nav-button';
            button.textContent = screen.name;
            button.onclick = () => onScreenChange(screen.id);
            navContainer.appendChild(button);
        });

        return navContainer;
    }

    static createHomeScreen(onRemoveItem: (id: string) => void): HTMLDivElement {
        const container = document.createElement('div');
        
        // Stats section
        const totalItems = menuManager.getTotalMenuItems();
        const averages = menuManager.getAveragePriceByCourse();
        
        const statsContainer = document.createElement('div');
        statsContainer.className = 'stats-container';
        statsContainer.innerHTML = `
            <h2>📊 Menu Overview</h2>
            <p><strong>Total Menu Items:</strong> ${totalItems}</p>
            <h3>💰 Average Prices</h3>
        `;

        const statsList = document.createElement('ul');
        statsList.className = 'stats-list';
        
        menuManager.getAllCourses().forEach(course => {
            if (averages[course] > 0) {
                const li = document.createElement('li');
                li.innerHTML = `<span>${course}:</span> <strong>$${averages[course].toFixed(2)}</strong>`;
                statsList.appendChild(li);
            }
        });

        if (statsList.children.length === 0) {
            const li = document.createElement('li');
            li.textContent = 'No items added yet';
            li.style.color = '#7f8c8d';
            li.style.fontStyle = 'italic';
            statsList.appendChild(li);
        }

        statsContainer.appendChild(statsList);
        container.appendChild(statsContainer);

        // Menu items by course
        const items = menuManager.getMenuItems();
        const itemsByCourse: Record<string, MenuItem[]> = {};

        items.forEach(item => {
            if (!itemsByCourse[item.course]) {
                itemsByCourse[item.course] = [];
            }
            itemsByCourse[item.course].push(item);
        });

        menuManager.getAllCourses().forEach(course => {
            if (itemsByCourse[course] && itemsByCourse[course].length > 0) {
                const courseHeader = document.createElement('h3');
                courseHeader.className = 'course-header';
                courseHeader.textContent = `${course}s (${itemsByCourse[course].length})`;
                container.appendChild(courseHeader);

                itemsByCourse[course].forEach(item => {
                    const card = document.createElement('div');
                    card.className = 'menu-item-card';
                    
                    const removeBtn = document.createElement('button');
                    removeBtn.className = 'remove-btn';
                    removeBtn.textContent = '🗑️ Remove';
                    removeBtn.onclick = () => onRemoveItem(item.id);
                    
                    const content = document.createElement('div');
                    content.className = 'menu-item-content';
                    content.innerHTML = `
                        <h4>${item.name}</h4>
                        <p>${item.description}</p>
                        <p><strong>Course:</strong> ${item.course}</p>
                        <p class="price">$${item.price.toFixed(2)}</p>
                    `;
                    
                    card.appendChild(removeBtn);
                    card.appendChild(content);
                    container.appendChild(card);
                });
            }
        });

        if (items.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            emptyState.innerHTML = `
                <h3>📝 No Menu Items Yet</h3>
                <p>Get started by adding your first menu item!</p>
            `;
            container.appendChild(emptyState);
        }

        return container;
    }

    static createAddItemScreen(onAddItem: (item: Omit<MenuItem, 'id'>) => void): HTMLDivElement {
        const container = document.createElement('div');
        container.className = 'form-container';
        
        const title = document.createElement('h2');
        title.textContent = '➕ Add New Menu Item';
        container.appendChild(title);

        const form = document.createElement('form');
        
        // Dish Name
        const nameGroup = document.createElement('div');
        nameGroup.className = 'form-group';
        nameGroup.innerHTML = `
            <label for="dish-name">🍽️ Dish Name</label>
            <input type="text" id="dish-name" required placeholder="Enter dish name">
        `;
        form.appendChild(nameGroup);

        // Description
        const descGroup = document.createElement('div');
        descGroup.className = 'form-group';
        descGroup.innerHTML = `
            <label for="description">📝 Description</label>
            <textarea id="description" required placeholder="Describe the dish"></textarea>
        `;
        form.appendChild(descGroup);

        // Course
        const courseGroup = document.createElement('div');
        courseGroup.className = 'form-group';
        courseGroup.innerHTML = `
            <label for="course">📂 Course</label>
            <select id="course" required>
                <option value="">Select a course</option>
            </select>
        `;
        const courseSelect = courseGroup.querySelector('select')!;
        menuManager.getAllCourses().forEach(course => {
            const option = document.createElement('option');
            option.value = course;
            option.textContent = course;
            courseSelect.appendChild(option);
        });
        form.appendChild(courseGroup);

        // Price
        const priceGroup = document.createElement('div');
        priceGroup.className = 'form-group';
        priceGroup.innerHTML = `
            <label for="price">💰 Price ($)</label>
            <input type="number" id="price" step="0.01" min="0" required placeholder="0.00">
        `;
        form.appendChild(priceGroup);

        // Submit Button
        const submitBtn = document.createElement('button');
        submitBtn.type = 'submit';
        submitBtn.className = 'submit-button';
        submitBtn.textContent = 'Add to Menu';
        form.appendChild(submitBtn);

        form.onsubmit = (event: Event) => {
            event.preventDefault();
            
            const nameInput = document.getElementById('dish-name') as HTMLInputElement;
            const descInput = document.getElementById('description') as HTMLTextAreaElement;
            const courseSelect = document.getElementById('course') as HTMLSelectElement;
            const priceInput = document.getElementById('price') as HTMLInputElement;

            const newItem = {
                name: nameInput.value.trim(),
                description: descInput.value.trim(),
                course: courseSelect.value,
                price: parseFloat(priceInput.value)
            };

            if (newItem.name && newItem.description && newItem.course && !isNaN(newItem.price)) {
                onAddItem(newItem);
                form.reset();
            }
        };

        container.appendChild(form);
        return container;
    }

    static createFilterScreen(): HTMLDivElement {
        const container = document.createElement('div');
        
        const title = document.createElement('h2');
        title.textContent = '🔍 Filter Menu by Course';
        container.appendChild(title);

        const filterControls = document.createElement('div');
        filterControls.className = 'filter-controls';
        filterControls.innerHTML = `
            <label for="course-filter"><strong>Select Course:</strong></label>
            <select id="course-filter">
                <option value="All">All Courses</option>
            </select>
        `;

        const courseSelect = filterControls.querySelector('select')!;
        menuManager.getAllCourses().forEach(course => {
            const option = document.createElement('option');
            option.value = course;
            option.textContent = course;
            courseSelect.appendChild(option);
        });

        courseSelect.onchange = () => {
            this.updateFilterResults(courseSelect.value);
        };

        container.appendChild(filterControls);

        const resultsContainer = document.createElement('div');
        resultsContainer.id = 'filter-results';
        container.appendChild(resultsContainer);

        this.updateFilterResults('All');

        return container;
    }

    static updateFilterResults(course: string): void {
        const resultsContainer = document.getElementById('filter-results');
        if (!resultsContainer) return;

        const filteredItems = menuManager.getMenuItems(course);
        
        if (filteredItems.length === 0) {
            resultsContainer.innerHTML = `
                <div class="empty-state">
                    <h3>🔍 No Items Found</h3>
                    <p>No menu items found for the selected course.</p>
                </div>
            `;
            return;
        }

        let itemsHtml = '';
        filteredItems.forEach(item => {
            itemsHtml += `
                <div class="menu-item-card">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                    <p><strong>Course:</strong> ${item.course}</p>
                    <p class="price">$${item.price.toFixed(2)}</p>
                </div>
            `;
        });
        resultsContainer.innerHTML = itemsHtml;
    }
}