import { type Page, type Locator } from '@playwright/test';

export type TodoFilter = 'All' | 'Active' | 'Completed';

export class TodoMvcPage {
    private readonly page: Page;
    private readonly newTodoInput: Locator;
    private readonly editTodoInput: Locator;
    private readonly filterLinks: Record<TodoFilter, Locator>;
    readonly heading: Locator;
    readonly todoItems: Locator;
    readonly todoTitles: Locator;
    readonly itemsLeftCounter: Locator;

    constructor(page: Page) {
        this.page = page;
        this.newTodoInput = page.getByRole('textbox', { name: 'New Todo Input' });
        this.editTodoInput = page.getByRole('textbox', { name: 'Edit todo' });
        this.filterLinks = {
            All: page.getByRole('link', { name: 'All', exact: true }),
            Active: page.getByRole('link', { name: 'Active', exact: true }),
            Completed: page.getByRole('link', { name: 'Completed', exact: true }),
        };
        this.heading = page.getByRole('heading', { name: 'todos', exact: true });
        this.todoItems = page.getByTestId('todo-item');
        this.todoTitles = page.getByTestId('todo-item-label');
        this.itemsLeftCounter = page.getByText(/^\d+ items? left!?$/);
    }

    async open(): Promise<void> {
        await this.page.goto('https://todomvc.com/examples/react/dist/');
    }

    async addTodos(...titles: string[]): Promise<void> {
        for (const title of titles) {
            await this.newTodoInput.fill(title);
            await this.newTodoInput.press('Enter');
        }
    }

    async renameTodo(currentTitle: string, newTitle: string): Promise<void> {
        await this.todoTitle(currentTitle).dblclick();
        await this.editTodoInput.fill(newTitle);
        await this.editTodoInput.press('Enter');
    }

    async completeTodo(title: string): Promise<void> {
        await this.todoItem(title).getByRole('checkbox').check();
    }

    async deleteTodo(title: string): Promise<void> {
        const item = this.todoItem(title);
        await item.hover();
        await item.getByRole('button', { name: 'Delete todo' }).click();
    }

    async showTodos(filter: TodoFilter): Promise<void> {
        await this.filterLinks[filter].click();
    }

    private todoTitle(title: string): Locator {
        return this.todoTitles.getByText(title, { exact: true });
    }

    private todoItem(title: string): Locator {
        return this.todoItems.filter({ has: this.todoTitle(title) });
    }
}
