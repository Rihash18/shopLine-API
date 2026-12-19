import {Router} from "express";
import {badRequest, notFound} from '../errors.js'
import { productStore } from "../store.js";
import { validateSchema } from "../middleware/validate.js";
import {createProductBody, idParams, listProductQuery, updateProductBody} from "../schema/products.js";
import { pageOf } from "../pagination/keyset.js";

export const productRouter = Router();

// Query parameter : GET /products/maxPrice=1000&sort=price
productRouter.get('/', validateSchema({ query : listProductQuery}), (req, res) => {
    const { page, limit } = req.valid.query;

    let list = productStore.all();

    const maxPrice = req.valid.query.maxPrice;
    const sort = req.valid.query.sort;

    if(maxPrice !== undefined) list = list.filter(p => p.price <= maxPrice);
    if(sort !== undefined) list = [...list].sort((a, b) => (sort === 'price') ? a.price - b.price : a.name.localeCompare(b.name));

    const after = req.valid.query.after ?? undefined;
    console.log(`\nafter : ${after}\n`);

    res.status(200).json(pageOf(list, { limit, after }))
});


// path parameter : GET /products/:id 
productRouter.get('/:id', validateSchema({ params : idParams}), (req, res) => {
    const product = productStore.get(req.valid.params.id);
    if(!product){
        throw badRequest('Product not Found');
    }
    res.status(200).json(product);
})

// POST /products/
productRouter.post('/', validateSchema({body : createProductBody}), (req, res) => {
    const { name, price, stock } = req.valid.body ?? {};
    const data = {
        name : name,
        price : price,
        stock : stock
    }
    productStore.create(data);
    res.status(201).json(data);
})

// PATCH /products/
productRouter.patch('/:id',validateSchema({params : idParams, body : updateProductBody}) , (req, res) => {
    const product = productStore.update(req.valid.params.id, req.valid.body ?? {});
    if(!product){
        throw notFound('product');
    }
    res.status(200).json(product);
})

// DELETE /products/:id
productRouter.delete('/:id', validateSchema({params : idParams}), (req, res) => {
    productStore.remove(req.valid.params.id);
    res.status(204).end();
})
