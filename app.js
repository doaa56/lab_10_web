
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const express=require('express')
const mongoose=require('mongoose')
//const routes=require('./Routers')
//app.use('/users',routes)


//const {bookSchema}=require('./models/ProtectShema')
const Book = require('./models/ProtectShema');
const app=express()

const cors = require('cors');
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));

app.use(express.json())

const databaseConnect=async()=>{
    try{
        if (!MONGO_URI) {
            console.log('MONGO_URI is not set, starting without a database');
            return;
        }
        await mongoose.connect(MONGO_URI)
        console.log('Database connected')
    }
    catch(err){
        console.log(err)
    }

}

databaseConnect()


app.get('/', (req, res) => {
    res.json({ message: 'Books API is running', endpoints: ['/api/health', '/books'] });
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'not connected' });
});


app.get('/books', async (req,res,next)=>{
    try{
        const books= await Book.find()
        res.json(books)
    }
    catch(err){
        next(err)
    }
});

app.get('/books/:id', async (req,res,next)=>{
    try{
        const book= await Book.findById(req.params.id)
        if (!book) return res.status(404).json({ message: 'Book not found' });
        res.json(book)
    }
    catch(err){
        next(err)
    }
});

//After Express parses it, req.body contains a JavaScript object.
app.use(express.json());

app.post('/books', async (req,res,next)=>{
    try{
        const newBook= await Book.create(req.body);
        res.status(201).json(newBook);
    }
    catch(err){
        next(err);
    }
});

// PARTIAL UPDATE document (PATCH)
app.patch('/books/:id', async (req, res, next) => {
  try {
    const updated = await Book.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Book not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

app.delete('/books/:id', async (req, res, next) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }
        res.json({ message: 'Book deleted successfully' });
    } catch (err) {
        next(err);
    }
});




if (require.main === module) {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server is running on port ${PORT}`);
    });
}
module.exports = app;