let nextId = 4;
let products = new Map([
    [1, {id : 1, name : 'Notebook', price : 120, stock : 50}],
    [2, { id: 2, name: 'Pen', price: 15, stock: 200 }],
    [3, { id: 3, name: 'scale', price: 12, stock: 12 }],
    [4, { id: 4, name: 'shoe', price: 700, stock: 12 }],
    [5, { id: 5, name: 'pencil', price: 5, stock: 12 }],
    [6, { id: 6, name: 'eraser', price: 3, stock: 12 }],
    [7, { id: 7, name: 'notebook', price: 32, stock: 12 }],
    [8, { id: 8, name: 'tie', price: 60, stock: 12 }],
    [9, { id: 9, name: 'socks', price: 49, stock: 12 }],
    [10, { id: 10, name: 'belt', price: 120, stock: 12 }],
]);

export const productStore = {
    all : () => [...products.values()],
    get : (id) => products.get(id),
    create : (data) => {
        const p = {id : nextId++, ...data};
        return products.set(p.id, p);
    },
    update : (id, data) => {
        const p = products.get(id);
        if(!p) return undefined;
        const updated = {...p, ...data};
        products.set(id, updated);
        return updated;
    },
    remove : (id) => products.delete(id),
}