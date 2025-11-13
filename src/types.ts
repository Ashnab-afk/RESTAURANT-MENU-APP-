export interface MenuItem {
    id: string;
    name: string;
    description: string;
    course: string;
    price: number;
}

export const AVAILABLE_COURSES = ['Starter', 'Main', 'Dessert', 'Drink'] as const;