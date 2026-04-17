import { test, expect } from "@playwright/test"


let tokenValue,bookingID,url;
url="https://restful-booker.herokuapp.com/"
test.beforeAll("Basic Auth", async ({ request }) => {
  const respToken = await request.post(url+"auth", {
    data: {
      "username": "admin",
      "password": "password123"
    }
  })
  expect(respToken.json().token).not.toBeNull()
  tokenValue = (await respToken.json()).token;
})


test("API testing POST longer data",async ({request})=>{
   const resp = await request.post(url+"booking",{headers:{"Content-Type":"application/json"},data:{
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
expect(respbody.bookingid).not.toBeNull()
 bookingID=respbody.bookingid
})

test("Authentication of Put Call using basic auth", async ({ request }) => {
  const respPut = await request.put(url+"booking/"+bookingID, {
    headers: {
      Cookie: "token=" + tokenValue
    },
    data: {
      "firstname": "WishInfinite",
      "lastname": "Brown",
      "totalprice": 112,
      "depositpaid": true,
      "bookingdates": {
        "checkin": "2027-01-01",
        "checkout": "2027-02-01"
      },
      "additionalneeds": "Breakfast"
    }
  });
 console.log(await respPut.json())
  expect(respPut.status()).toBe(200);
})
test("Authentication of Delete Call using basic auth", async ({ request }) => {
  const respDelete = await request.delete(url+"booking/"+bookingID, {
    headers: {
      Cookie: "token=" + tokenValue 
    }
  })
  console.log(respDelete.status())
  expect(respDelete.status()).toBe(201);
})