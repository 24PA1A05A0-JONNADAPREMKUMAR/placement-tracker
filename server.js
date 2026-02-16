const express = require("express");
const session = require("express-session");
const path = require("path");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const appRoutes = require("./routes/appRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true
}));

app.use(express.static("views"));


// Routes
app.use("/", authRoutes);
app.use("/app", appRoutes);

const PORT = process.env.PORT || 3000;




app.get("/", (req,res)=>{
  res.sendFile(path.join(__dirname,"views","login.html"));
});

app.get("/signupPage",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","signup.html"));
});

app.get("/dashboardPage",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","dashboard.html"));
});

app.get("/addPage",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","addApplication.html"));
});


app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
