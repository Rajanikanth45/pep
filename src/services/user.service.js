let users = [];

export const getAll = () => users;

export const create = (data) => {
    const user = {
        id: Date.now().toString(),
        ...data,
    };
    users.push(user);
    return user;
};

export const update = (id, data) => {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) throw new Error("user not found");

    users[index] = { ...users[index], ...data };
    return users[index];
};

export const remove = (id) => {
    users = users.filter((u) => u.id !== id);
};

//this file defines the user service that handles the business logic of the application