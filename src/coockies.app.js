import express from "express";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json())
app.use(cookieParser())

app.get("/user/:name", async (req,res) => {
    const {name} = req.params;

    res.status(200).cookie("user", name, {
        // expires : new Date(Date.now() + 60 * 60 * 1000),
        maxAge: 60 * 1000 * 1000,                                          // maxAge overpowers expires
        // secure: true,                                               // goes to https not http
        sameSite: "lax",                                           // lax : same domain se req aaye to access krega, eg. some malicious website get kr skta but post ni, like that.
                                                                    // none : kisi dusre domain se access kr skte, 
                                                                    // strict : if server and client are both on same domain, they can access cookie.
        httpOnly: true,                                             // cookie will work only with http requests, it will not work with the browser website console.
        // path: "/user",
        signed: false                                               
    }).json({
        message : "cookie set"
    })

})

app.get("/user", async (req,res) => {
    const {user} = req.cookies;

    res.json({name : user})
})


app.listen(7788, () => {
    console.log("Server Started")
})