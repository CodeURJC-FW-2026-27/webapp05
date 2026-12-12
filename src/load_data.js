import fs from 'node:fs/promises';
import { moviesCollection, reviewsCollection } from './database.js';

// Inserts the sample data only if the database is empty
export async function loadData() {
    if (await moviesCollection.countDocuments() > 0) return;

    await fs.cp('./data/images', './uploads', { recursive: true });
    const movies = JSON.parse(await fs.readFile('./data/movies.json', 'utf-8'));

    for (const { reviews = [], ...movie } of movies) {
        const { insertedId } = await moviesCollection.insertOne({ ...movie, createdAt: new Date() });

        for (const review of reviews) {
            await reviewsCollection.insertOne({ ...review, movieId: insertedId, createdAt: new Date() });
        }
    }
}