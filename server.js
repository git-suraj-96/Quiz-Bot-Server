require('dotenv').config();
const express = require('express');
const app = express();
const logger = require('morgan');
const cors = require('cors');
// const errorHandler = require('./middlewares/errorhandler.middleware');
const errorHandler = require('./middlewares/errorhandler.middleware');



// Middlwares
app.use(express.json());
app.use(logger('dev'));
app.use(cors());


// Routes
const queryRoutes = require('./routes/query.routes');
app.use('/api', queryRoutes);

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log("Server is running on port: ", PORT);
})