import express from 'express';
import router from './routes/products.js';
import uploadRouter from './routes/upload.js';

const app = express();


app.use(express.json());    
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));


app.get('/', (req, res) => {
  res.send('Welcome to my backend server!');
});

app.use('/products' , router)
app.use('/uloads' , uploadRouter)


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});