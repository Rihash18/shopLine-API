import { z } from 'zod'
import { AppError } from '../errors.js';

export const validateSchema = (schema) =>  (req, res, next) => {
    let valid = {};
    for(const part of ['body', 'params', 'query']){
        if(!schema[part]) continue;

        // returns {success : true, data } -> no error. otherwise { success : false, error }
        let result = schema[part].safeParse(req[part]);
        console.log(`\nresult : ${result.data.id}\n`)

        if(!result.success){
            throw new AppError(422, 'Validation failed', result.error.issues.map(
                (i) => ({
                    field : [part, ...i.path].join('.'),
                    message : i.message
                })
            ))
        }

        valid[part] = result.data;
        req.valid = valid;
    }
    next();
}