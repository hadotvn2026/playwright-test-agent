import { test, expect } from '../../fixtures/e2e/todomvc.fixture';
import { type TodoMvcPage, type TodoFilter } from '../../pages/todo-mvc.page';

type ExpectedLists = Record<TodoFilter, string[]>;

async function expectTodosPerFilter(todoMvcPage: TodoMvcPage, expected: ExpectedLists): Promise<void> {
    for (const filter of ['All', 'Active', 'Completed'] as const) {
        await test.step(`${filter} tab shows ${expected[filter].length} todo(s)`, async () => {
            await todoMvcPage.showTodos(filter);
            await expect(todoMvcPage.todoTitles).toHaveText(expected[filter]);
        });
    }
}

test.beforeEach(async ({ todoMvcPage }) => {
    await todoMvcPage.open();
});

test('TodoMVC page loads with an empty todo list', async ({ todoMvcPage }) => {
    await expect(todoMvcPage.heading).toBeVisible();
    await expect(todoMvcPage.todoItems).toHaveCount(0);
    await expect(todoMvcPage.itemsLeftCounter).toBeHidden();
});

test('creating todos adds them to the list as active items', async ({ todoMvcPage }) => {
    await todoMvcPage.addTodos('Buy milk', 'Walk the dog');

    await expect(todoMvcPage.itemsLeftCounter).toHaveText('2 items left!');
    await expectTodosPerFilter(todoMvcPage, {
        All: ['Buy milk', 'Walk the dog'],
        Active: ['Buy milk', 'Walk the dog'],
        Completed: [],
    });
});

test('renaming a todo replaces its title and keeps it active', async ({ todoMvcPage }) => {
    await todoMvcPage.addTodos('Buy milk', 'Walk the dog');

    await todoMvcPage.renameTodo('Buy milk', 'Buy oat milk');

    await expect(todoMvcPage.itemsLeftCounter).toHaveText('2 items left!');
    await expectTodosPerFilter(todoMvcPage, {
        All: ['Buy oat milk', 'Walk the dog'],
        Active: ['Buy oat milk', 'Walk the dog'],
        Completed: [],
    });
});

test('completing a todo moves it from active to completed', async ({ todoMvcPage }) => {
    await todoMvcPage.addTodos('Buy milk', 'Walk the dog');

    await todoMvcPage.completeTodo('Buy milk');

    await expect(todoMvcPage.itemsLeftCounter).toHaveText('1 item left!');
    await expectTodosPerFilter(todoMvcPage, {
        All: ['Buy milk', 'Walk the dog'],
        Active: ['Walk the dog'],
        Completed: ['Buy milk'],
    });
});

test('deleting a todo removes it from every tab', async ({ todoMvcPage }) => {
    await todoMvcPage.addTodos('Buy milk', 'Walk the dog');

    await todoMvcPage.deleteTodo('Buy milk');

    await expect(todoMvcPage.itemsLeftCounter).toHaveText('1 item left!');
    await expectTodosPerFilter(todoMvcPage, {
        All: ['Walk the dog'],
        Active: ['Walk the dog'],
        Completed: [],
    });
});
