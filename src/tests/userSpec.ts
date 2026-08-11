import supertest from "supertest";
import UserModel, { CreateUser, UserResponse } from "../models/user";
import app from "../server";
import setup from "./helpers/setup";

const user = new UserModel();

const request =  supertest(app);
let token:string;
let userR:UserResponse;
describe("user model", ()=>{

    beforeAll(async()=>{
    const data = await setup(request);
    token = data.token;
    userR = data.userR;

})

    it("should have an index method",()=>{
        expect(user.index).toBeDefined();
    });

    it("should have an show method",()=>{
        expect(user.show).toBeDefined();
    });

      it("should have an create method",()=>{
        expect(user.create).toBeDefined();
    });

    it("create method should add new user", async()=>{
        const newUser:CreateUser = {
            firstname:"aya",
            lastname:"bashar",
            password:"123"
        };

        const created = await user.create(newUser);
        expect(created.firstname).toBe("aya");
        expect(created.lastname).toBe("bashar");

        const viewUser = await user.show(created.id);
        expect(created.id).toEqual(viewUser.id);

        
        

    });

    it("index should return list of users", async()=>{
        const result = await user.index();
        expect(result.length).toBeGreaterThan(0);
        });

   

    



});


describe("user endpoints",()=>{
    it("get all users", async()=>{
        const res = await request.get("/user").set('Authorization', `Bearer ${token}`);
        expect(res.status).toBe(200);

    });

    it("view specific user", async()=>{
        const res = await request.get(`/user/${Number(userR.id)}`).set('Authorization', `Bearer ${token}`);
        expect(res.status).toBe(200);

    });

    it("add new user", async()=>{
        const res = await request.post("/user").send({firstname:"aya", lastname:"bashar", password:"123"});
        expect(res.status).toBe(201);
        expect(res.body.token).toBeDefined();
    });

    it("update user password", async()=>{
        const res = await request.patch(`/update/user/${userR.id}`).send({password:"aseel123"}).set('Authorization', `Bearer ${token}`);
        expect(res.status).toBe(200);
        expect(res.body).toEqual(userR);
    });

    

    it("delete specific user", async()=>{
        const res = await request.delete(`/delete/user/${userR.id}`).set('Authorization', `Bearer ${token}`);
        expect(res.status).toBe(200);
        expect(res.body).toEqual(userR);
    });

});