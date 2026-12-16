let nextId = 4;
let products = new Map([
    [1, {id : 1, name : 'Notebook', price : 120, stock : 50}],
    [2, { id: 2, name: 'Pen', price: 15, stock: 200 }],
    [3, { id: 3, name: 'Backpack', price: 899, stock: 12 }],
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