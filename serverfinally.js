const express = require('express')
const app = express();
const db = require('./db'); // import the database connection from db.js

const bodyParser = require('body-parser');
app.use(bodyParser.json());

const Person = require('./models/persons'); // import the person model from models/persons.js
// const MenuItem = require('./menu');

app.get('/', function (req, res) {
  res.send('Hello you')
})

// app.get('/tann', (req, res) => {
//     var customized_idli = {
//     name: 'rava idli',
//     size: '10 cm diameter',
//     is_sambhar: true,
//     is_chutney: false
// }
//     res.send(customized_idli);
// })

// post route to add a new perosn
// app.post('/person', async (req, res) => {
//   try {
//     const data = req.body; // get the data from the request body which is saved by body-parser middleware

//     // create a new perosn document using the mongoose model
//     const newPerson = new Person(data);

//     // save the new perosn document to the database
//     const response = await newPerson.save()
//     console.log('data saved');
//     res.status(200).json(response);

//   }
//   catch (err) {
//     console.log(err);
//     res.status(500).json({error: 'internal server error'});
//   }
// })

// app.get('/person/:workType',async(req, res)=>{
//   try{
//   const workType = req.params.workType;
//   if(workType == 'chef' || workType == 'manager' || workType == 'waiter'){
//     const response = await Person.find({work : workType})
//     console.log('response fetched');
//     res.status(200).json(response);

//   }else{
//     res.status(404).json({error : "invalid work type"})
//   }
// }catch(err){
//     console.log(err);
//     res.status(500).json({error: 'internal server error'});
//   }
// })

// app.get('/person', async (req, res) => {
//     try {
//         const data = await Person.find();
//         console.log('data fetched');
//         res.status(200).json(data);

//     } catch (err) {
//         console.log(err);
//         res.status(500).json({ error: 'internal server error' });
//     }
// });

// import the router files for person
const personRoutes = require('./routes/personroutes');
app.use('/person',personRoutes); // using the router

// import the router files for menu
const menuRoutes = require('./routes/menuroutes');
app.use('/menu',menuRoutes); // using the router


app.listen(3000, ()=>{
    console.log("i love you 3000"); // to check if it is alive or not
})