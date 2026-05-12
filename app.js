const express = require("express");
const app = express();
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.listen(8080, () => { console.log("Server is listening at port 8080") });


// 1. FIRST MIDDLEWARE
app.use((req, res, next) => {
    console.log("hi,I am 1rst Middleware which will execute after requsest recieved and begore sending response for every path if path is not specified")

    next();
});
// in above case browser will only loading because we havenot send any response..we can send response through specific method using next() or middleware

//4. CREATE UTILITY MIDDLEWARE - LOGGER

app.use((req, res, next) => {
    req.time = Date.now();
    console.log("utility middleware")
    console.log("method ", req.method);
    console.log("URL ", req.url);
    console.log("Params ", req.params);
    console.log("Query ", req.query);
    console.log("Path ", req.path);
    // console.log("Headers",req.headers);
    console.log("Time", req.time);
    next();
});

app.get("/", (req, res) => {
    console.log("home page response")
    res.render("home.ejs")
});


// 2. MIDDLEWARE FOR SPECIFIC PATH
app.use("/about", (req, res, next) => {
    console.log("2nd Middleware")
    res.send("I run only for about Page...Welcome To about Page")
});

//5. API TOKEN AS QUERY STRING(written after ?)
app.use("/api", (req, res, next) => {
    let { token } = req.query;
    if (token == "admin") {
        res.send("Access Granted");

    }
    res.send("Acceess Denied");
})


// 3. BUILT-IN MIDDLEWARES
app.use(express.urlencoded({ extended: true }));//to read url data-form data
app.use(express.json());//used to read json data from request body

