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

// Storage Configurations
// We need complete control for file storage on server disk
const storage = multer.diskStorage({
    /**
     * 'destination' is used to determine within which folder the uploaded files should be stored. This can also be given as a string (e.g. '/tmp/uploads'). 
     * If no 'destination' is given, the operating system's default directory for temporary files is used.
      
     Note: You are responsible for creating the directory when providing 'destination' as a function. When passing a string, multer will make sure that the directory is created for you.
     */
    // destination: 'fileStorage/files',
    destination: function(req, file, cb) {
        // We can modify the path as per our custom needs.
        // Like 'fileStorage/files/[user.id]' so files will get stored as per user
        return cb(null, 'fileStorage/files')
    },

    /**
     * 'filename' is used to determine what the file should be named inside the folder. If no 'filename' is given, each file will be given a random name that doesn't include any file extension.
      
     Note: Multer will not append any file extension for you, your function should return a 'filename' complete with a file extension.
     */
    filename: function(req, file, cb) {
        // We can set the file name as per our needs.
        // We can also set the file name as 'user.id - file.originalname' etc
        return cb(null, `${Date.now()} - ${file.originalname}`)
    }
})

// Multer instance
// Now we don't need it cuz we are using DiskStorage for proper storing the files
// const upload = multer({ dest: 'uploadedFiles/' })
const upload = multer({ storage: storage })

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