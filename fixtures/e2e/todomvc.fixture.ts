import { test as base } from '@playwright/test';
import { TodoMvcPage } from '../../pages/todo-mvc.page';

type TodoMvcFixtures = {
    todoMvcPage: TodoMvcPage,
}

export const test = base.extend<TodoMvcFixtures>({
    todoMvcPage: async ({ page }, use) => {
        await use(new TodoMvcPage(page));
    },
});

export { expect } from '@playwright/test';
