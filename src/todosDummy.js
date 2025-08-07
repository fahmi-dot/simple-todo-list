let sampleTodos = [
    {
        id: 1,
        title: "Beli kebutuhan minggu ini",
        category: "belanja",
        status: "todo",
        completed: false,
        time: "2025-08-10 12:00",
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        title: "Buat API e-commerce",
        category: "pribadi",
        status: "in-progress",
        completed: false,
        time: "2025-08-15 12:00",
        createdAt: new Date().toISOString()
    },
    {
        id: 3,
        title: "Buat aplikasi todo list",
        category: "pribadi",
        status: "completed",
        completed: true,
        time: "2025-08-07 23:59",
        createdAt: new Date().toISOString()
    }
];

export const fetchWeatherAPI = () => {
    return new Promise((resolve) => resolve(mockWeatherData));
};

export const loadTodosAPI = () => {
    return new Promise((resolve) => resolve(sampleTodos));
};

export const addTodoAPI = (todoData) => {
    return new Promise((resolve) => {
        const newTodo = {
            ...todoData,
            id: Date.now(),
            createdAt: new Date().toISOString(),
            completed: todoData.status === 'completed'
        };
        sampleTodos = [...sampleTodos, newTodo];
        resolve(newTodo);
    });
};

export const updateTodoAPI = (todoData) => {
    return new Promise((resolve) => {
        sampleTodos = sampleTodos.map(t => t.id === todoData.id ? {
            ...t, ...todoData,
            completed: todoData.status === 'completed'
        } : t);
        resolve(sampleTodos.find(t => t.id === todoData.id));
    });
};

export const deleteTodoAPI = (todoId) => {
    return new Promise((resolve) => {
        sampleTodos = sampleTodos.filter(t => t.id !== todoId);
        resolve({success: true});
    });
};

export const toggleTodoAPI = (todoId) => {
    return new Promise((resolve) => {
        sampleTodos = sampleTodos.map(t => t.id === todoId ? {...t, completed: !t.completed} : t);
        resolve({success: true});
    });
};