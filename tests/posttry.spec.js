import { test, expect } from '@playwright/test';
const testdata=JSON.parse((JSON.stringify(require('../testdata.json'))))
test("API testing POST",async ({request})=>{
   const resp = await request.post("https://restful-booker.herokuapp.com/auth",{headers:{"Content-Type":"application/json"},data:testdata.auth})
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