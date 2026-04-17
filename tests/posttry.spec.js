import { test, expect } from '@playwright/test';

test("API testing POST",async ({request})=>{
   const resp = await request.post("https://restful-booker.herokuapp.com/auth",{headers:{"Content-Type":"application/json"},data:{
    "username" : "admin",
    "password" : "password123"
}})
const respbody=await resp.json()
console.log(respbody)
expect(respbody.token).not.toBeNull()
})


test("API testing POST longer data",async ({request})=>{
   const resp = await request.post("https://restful-booker.herokuapp.com/booking",{headers:{"Content-Type":"application/json"},data:{
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2027-01-01",
        "checkout" : "2027-02-01"
    },
    "additionalneeds" : "Breakfast"
}})
const respbody=await resp.json()
console.log(respbody)
expect(respbody.bookingid).not.toBeNull()
})