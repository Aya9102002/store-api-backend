import supertest from "supertest";
import app from "../server";


const request = supertest(app);

describe("dashboard endpoints",()=>{

    it("should return top five products",async()=>{
        const response = await request.get("/top-products");
        expect(response.status).toBe(200);

    });

});