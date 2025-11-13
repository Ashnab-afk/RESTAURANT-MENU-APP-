import { MenuItem, AVAILABLE_COURSES } from './types';

class MenuManager {
    private menuItems: MenuItem[] = [];

    addMenuItem(item: Omit<MenuItem, 'id'>): void {
        const newItem: MenuItem = {
            ...item,
            id: Math.random().toString(36).substr(2, 9)
        };
        this.menuItems.push(newItem);
    }

    removeMenuItem(id: string): void {
        this.menuItems = this.menuItems.filter(item => item.id !== id);
    }

    getMenuItems(course?: string): MenuItem[] {
        if (course && course !== 'All') {
            return this.menuItems.filter(item => item.course === course);
        }
        return [...this.menuItems];
    }

    getTotalMenuItems(): number {
        return this.menuItems.length;
    }

    getAveragePriceByCourse(): Record<string, number> {
        const courseStats: Record<string, { total: number; count: number }> = {};

        AVAILABLE_COURSES.forEach(course => {
            courseStats[course] = { total: 0, count: 0 };
        });

        this.menuItems.forEach(item => {
            if (courseStats[item.course]) {
                courseStats[item.course].total += item.price;
                courseStats[item.course].count++;
            }
        });

        const averages: Record<string, number> = {};
        AVAILABLE_COURSES.forEach(course => {
            const stats = courseStats[course];
            averages[course] = stats.count > 0 ? Number((stats.total / stats.count).toFixed(2)) : 0;
        });

        return averages;
    }

    getAllCourses(): readonly string[] {
        return AVAILABLE_COURSES;
    }
}

export const menuManager = new MenuManager();