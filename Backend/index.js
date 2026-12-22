const express = require("express");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());


const users = [];


app.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ message: "Email ar password din" });
    }
    if (users.find((u) => u.email === email)) {
      return res.status(409).json({ message: "Ei email age theke ache" });
    }


    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ email, password: hashedPassword });

    res.status(201).json({ message: "Register successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ message: "Email ar password din" });
    }

    const user = users.find((u) => u.email === email);
    const isMatch = user && (await bcrypt.compare(password, user.password));

    if (!isMatch) {
      return res.status(401).json({ message: "Email ba password vul" });
    }

    res.json({ message: "Login successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

app.listen(3000, () => console.log("Server cholche: http://localhost:3000"));