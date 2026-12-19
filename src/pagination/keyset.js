// keyset pagination
export const pageOf = (list, { limit, after }) => {
    let start = 0;
    if(after){
        const id = after;
        start = list.findIndex(p => p.id > id);
        if(start === -1) start = list.length;
    }
    const slicedProducts = list.slice(start, start + limit + 1); // fetch one extra 
    const hasMore = slicedProducts.length > limit;
    const data = slicedProducts.slice(0, limit);

    let nextCursor = null;
    if(hasMore){
        nextCursor = slicedProducts.at(-1).id;
    }

    return { data, limit, hasMore, nextCursor }
}