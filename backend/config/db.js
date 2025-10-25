import mongoose from 'mongoose';

const connectDB = async () => {
    await mongoose.connect('mongodb+srv://amansaini83073:9518019883@cluster0.m61bc3w.mongodb.net/food-del')
    .then(() => console.log('DB connected!'))
    .catch((err) => console.error('DB connection error:', err));
};


export { connectDB };
