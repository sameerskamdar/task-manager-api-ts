import express from "express";
import connectdb from "./config/db-connection.js";
import User from "./models/user.model.js"

const app = express();
connectdb();

const port = process.env.PORT || 3000;

app.use(express.json());

app.post("/users", async (req, res) => {
    try {
        const user = new User(
            req.body
        )
        const resp = await user.save()
        res.send(resp);
    } catch (err) {
        res.status(400);
        res.send(err);
    }

});

app.listen(port, () => {
    console.log(`Server is up on port ${port}`);
});