const { faker, tr } = require("@faker-js/faker");
const mysql = require("mysql2");
const express = require("express");
const app = express();
const path = require("path");
let port = 8080;
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "delta_app",
  password: "H@rsh@d703730",
});
let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};
//let q="insert into user(id,username,email,passwaord) values ?";
//let user=[["123b","123_userb","abc@gmail.comb","abcb"],["123c","123_userc","abc@gmail.comc","abcc"]];
/*let data=[];
for(let i=0;i<100;i++){
  data.push(getRandomUser());
}
try{
    connection.query(q,[data],(err,result)=>{
        if (err) throw err;
  // console.log(result);
})
}catch(err){
  console.log(err);
}
connection.end();*/
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.listen("8080", () => {
  console.log(`Server is listning at ${port}`);
});
//home route
app.get("/", (req, res) => {
  let q = "select count(*) from user";
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      // console.log(result);
      res.render("home.ejs", { data: result[0]["count(*)"] });
    });
  } catch (err) {
    console.log(err);
    res.send("Error in db");
  }
});
//show users
app.get("/users", (req, res) => {
  let q = "select * from user";
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      res.render("users.ejs", { data: result });
    });
  } catch (err) {
    console.log(err);
    res.send("Error in db");
  }
});
app.get("/users/:id/edit", (req, res) => {
  const { id } = req.params;
  let q = `select * from user where id='${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      // console.log(result);
      res.render("edit.ejs", { user: result[0] });
    });
  } catch (err) {
    console.log(err);
    res.send("Error in db");
  }
});
app.patch("/users/:id", (req, res) => {
  const { id } = req.params;
  let { password: newPassword, username: newUser } = req.body;
  let q = `select * from user where id='${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      if (newPassword != user.passwaord) {
        res.send("Password do not match");
      } else {
        let q2 = `update user set username='${newUser}' where id='${id}'`;
        connection.query(q2, (err, result) => {
          if (err) throw err;
          res.redirect("/users");
        });
      }
    });
  } catch (err) {
    console.log(err);
    res.send("Error in db");
  }
});
app.get("/users/new", (req, res) => {
  res.render("add.ejs");
});
app.post("/users", (req, res) => {
  const { username, email, password } = req.body;
  const id = faker.string.uuid(); // generate unique id

  let q =
    "INSERT INTO user (id, username, email, passwaord) VALUES (?, ?, ?, ?)";
  connection.query(q, [id, username, email, password], (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Error adding user");
    }
    res.redirect("/users"); // redirect to users list after adding
  });
});
