import ProductModel, { CreateProduct } from "../models/product";
import supertest from 'supertest';

import app from '../server';
import setup from "./helpers/setup";

const request = supertest(app);
const product = new ProductModel();
let token:string;
beforeAll(async()=>{
 const data  =  await setup(request);
 token = data.token;
})

describe("testing product model", ()=>{

    it("should have an index method",()=>{
        expect(product.index).toBeDefined();
    });

    it("should have an show method",()=>{
        expect(product.show).toBeDefined();
    });

      it("should have an create method",()=>{
        expect(product.create).toBeDefined();
    });

    it("create method should add new product", async()=>{
        const newProduct:CreateProduct = {
            name:"laptop",
            price: 999,
            category:"electronics"
        };

        const created = await product.create(newProduct);
        expect(created.name).toBe("laptop");
        expect(created.price).toEqual(999);

        const viewProduct = await product.show(created.id);
        expect(created.id).toEqual(viewProduct.id);
        
        

    });

    it("index should return list of products", async()=>{
        const result = await product.index();
        expect(result.length).toBeGreaterThan(0);
        });




}

);

describe("product endpoints",()=>{

    it("get all products",async()=>{
        const res = await request.get('/product');
        expect(res.status).toBe(200);
    });

    it("creates a product with token", async()=>{
        const res = await request
            .post('/product')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: "book", price: 10, category: "education" })
        expect(res.status).toBe(201)
    });

    it("creates a product without sending token", async()=>{
        const res = await request
            .post('/product')
            .send({ name: "book", price: 10, category: "education" })
        expect(res.status).toBe(401)
    });

    it("get products by category",async()=>{
        const category = 'electronics'
        const res = await request.get(`/category/product/${category}`);
        expect(res.status).toBe(200);
    });
    
})