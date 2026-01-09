const  express = require("express");
const  cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const  con = mysql.createConnection({
          "host":"sql12.freesqldatabase.com",
          "user" : "sql12813865",
          "password" : "UwSg5hJ6Yw",
         "database" : "sql12813865"
     });

app.post("/dl", (req, res) =>{
                let sql = "insert into dailylog values(?,?,?)";
                let data = [req.body.date, req.body.title, req.body.note];
                con.query(sql,data,(error,response) =>{
                              if(error)                   res.send(error);
                              else                        res.send(response);
              });
});

app.get("/gl", (req,res) =>{
              let sql = "select date, title,note as text from dailylog";
              con.query(sql,(error,response) =>{
                               if(error)                    res.send(error);
                               else                          res.send(response);
               });
});

app.delete("/rl",(req, res) =>{
              let sql = "delete from dailylog where date = ?";
             let data = [req.body.d];
             con.query(sql,data,(error,response) =>{
                          if(error)                  res.send(error);
                          else                       res.send(response);
          });
});

app.put("/el", (req, res) =>{
            let data = [req.body.note,req.body.title,req.body.date];
            let sql = "update dailylog set note = ?, title = ? where  date = ?";
            con.query(sql,data,(error, response) => {
                       if(error)                   res.send(error);
                       else                        res.send(response);
          });
});

app.listen(9000, () => { console.log("ready @ 9000"); } );

