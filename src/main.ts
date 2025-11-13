import { UIComponents } from './uiComponents.js';
import { menuManager } from './menuData.js';
import { MenuItem } from './types.js';

class RestaurantApp {
    private screenContainer: HTMLDivElement;

    constructor() {
        this.screenContainer = document.createElement('div');
        this.screenContainer.id = 'screen-container';
    }

    initialize(): void {
        // Apply global styles
        UIComponents.applyStyles();

        // Create main app container
        const appContainer = document.createElement('div');
        appContainer.id = 'app';

        // Create and add navigation
        const navigation = UIComponents.createNavigation((screen: string) => {
            this.showScreen(screen);
        });
        appContainer.appendChild(navigation);

        // Add screen container
        appContainer.appendChild(this.screenContainer);

        // Add everything to body
        document.body.appendChild(appContainer);

        // Show home screen by default
        this.showScreen('home');
    }

    showScreen(screenName: string): void {
        this.screenContainer.innerHTML = '';

        switch (screenName) {
            case 'home':
                const homeScreen = UIComponents.createHomeScreen((id: string) => {
                    menuManager.removeMenuItem(id);
                    this.showScreen('home');
                });
                this.screenContainer.appendChild(homeScreen);
                break;

            case 'add':
                const addScreen = UIComponents.createAddItemScreen((item: Omit<MenuItem, 'id'>) => {
                    menuManager.addMenuItem(item);
                    this.showScreen('home');
                });
                this.screenContainer.appendChild(addScreen);
                break;

            case 'filter':
                const filterScreen = UIComponents.createFilterScreen();
                this.screenContainer.appendChild(filterScreen);
                break;
        }
    }
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new RestaurantApp();
    app.initialize();
});