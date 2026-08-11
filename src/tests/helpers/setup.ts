import { Agent } from "http";
import { UserResponse } from "../../models/user";
import supertest from "supertest";

export let token: string;
export let userR: UserResponse;

 const setup =  async(request:ReturnType<typeof supertest> )=>{
    const response = await  request.post('/user').send({
        firstname:"aya",
        lastname:"bashar",
        password: "123"
        });
return {  
    token : response.body.token,
    userR : response.body.user
};

}

export default setup;