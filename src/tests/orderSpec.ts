import supertest from "supertest";
import OrderModel from "../models/order";
import { UserResponse } from "../models/user";
import setup from "./helpers/setup";
import app from "../server";

const order = new OrderModel();
let token:string;
let userR:UserResponse;
const request =  supertest(app);


 beforeAll(async()=>{
    const data = await setup(request);
    token = data.token;
    userR = data.userR;

})

describe("testing order model",()=>{



    it("should have a current order by user method",()=>{
        expect(order.currentOrderByUser).toBeDefined();
    });





});

describe("order endpoints", ()=>{
    
        it("get current orders for specific user", async()=>{
        const res = await request.get(`/order/${userR.id}`)
            .set('Authorization', `Bearer ${token}`);
            
        expect(res.status).toBe(200);
        expect(res.body).toEqual([]);
    });

        it("get completed orders for specific user", async()=>{
        const res = await request.get(`/order/completed/${userR.id}`)
            .set('Authorization', `Bearer ${token}`);
            
        expect(res.status).toBe(200);
        expect(res.body).toEqual([]);
    });
})