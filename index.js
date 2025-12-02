import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/send", (req, res) => {
    const {fname, lname} = req.query;
    console.log(`Agent's user information retrieval: ${fname, lname}`);

    const f_name = "John";
    const l_name = "Doe";
    const message = "Hi, Matthew. My name is John Doe, I would like for you to build me a mobile application for my business.";

    res.json({f_name, l_name, message});
});

app.listen(port, () =>{
    console.log(`Listening on port: ${port}`);
})