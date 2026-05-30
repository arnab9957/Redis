import express from 'express';
import Redis from 'ioredis';
import mongoose from 'mongoose';

const app = express();


const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');


app.get('/redis', async (req, res) => {
    const reply = await redis.ping();
    res.json({ message: `Redis replied with: ${reply}` });
});

app.get('/mongo', async (req, res) => {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/radis_mongo';
    if (mongoose.connection.readyState !== 1) {
        await mongoose.connect(mongoUri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
    }
    res.json({ message: 'Connected to MongoDB successfully!' });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});