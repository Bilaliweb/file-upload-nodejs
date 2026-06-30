const express = require('express');
const path = require('path');
const multer = require('multer');
const app = express();
const port = 8000;

// Setting up templating engine
app.set('view engine', 'ejs')
// Setting up the folder supporting ejs files
app.set('views', path.resolve('./views'))
// Handler for parsing form data as we are not using json format data
app.use(express.urlencoded({ extended: false }))
// Multer instance
const upload = multer({ dest: 'uploadedFiles/' })

// Home route
app.get('/', (req, res) => {
    return res.render('home')
})

/**
 * POST Route for upload request
 * Using 'single' function from upload instance as only single file upload would be allowed
*/
app.post('/upload', upload.single('profileImage'), (req, res) => {
    console.log("Req body: ", req.body);
    console.log("Req File: ", req.file);
    
    // Redirecting to the home route after successful upload
    return res.redirect('/')
})

// Listening to the port
app.listen(port, () => {
    console.log("Server is running on port: ", port);
    
})