import { MongoClient } from 'mongodb';

const client = new MongoClient('mongodb://localhost:27017');
const db = client.db('cinema');

export const moviesCollection = db.collection('movies');
export const reviewsCollection = db.collection('reviews');