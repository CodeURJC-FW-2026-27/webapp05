import express from 'express';
import { ObjectId } from 'mongodb';
import { moviesCollection, reviewsCollection } from './database.js';
import multer from 'multer';
import path from 'path';

const router = express.Router();
export default router;

const storage = multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => {
        const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, unique + path.extname(file.originalname));
    }
});
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // máx 5 MB
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) cb(null, true);
        else cb(null, false); // ignora archivos que no sean imagen
    }
});

const PAGE_SIZE = 6;

// Renders the full index or, for AJAX requests, only the movie cards of one page
async function renderMovieList(req, res, filter) {
    const isPartial = req.query.partial === 'true';
    const page = isPartial ? Math.max(parseInt(req.query.page) || 1, 1) : 1;

    const movies = await moviesCollection.find(filter)
        .sort({ _id: 1 })
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE)
        .toArray();

    if (isPartial) return res.render('partials/movie_cards', { movies });

    const total = await moviesCollection.countDocuments(filter);
    res.render('index', { movies, totalPages: Math.ceil(total / PAGE_SIZE) });
}

router.get('/', async (req, res) => {
    await renderMovieList(req, res, {});
});

// Search bar
router.get('/search', async (req, res) => {
   const searchTerm = req.query.title || '';
await renderMovieList(req, res, { title: { $regex: escapeRegex(searchTerm), $options: 'i' } });
});

// Filter by genre
router.get('/genre/:genreName', async (req, res) => {
    await renderMovieList(req, res, { genre: req.params.genreName });
});
// Form to create a new movie
router.get('/movie/new', (req, res) => {
    res.render('new-item', {
        movie: {},
        isEdit: false,
        ...buildAgeRatingOptions(),
        ...buildGenreOptions(),
        ...buildPlatformsOptions(),
        action: '/movie',
        actionCancel: '/'
    });
});
router.get('/movie/check-title', async (req, res) => {
    const title = (req.query.title || '').trim();
    const exists = await movieTitleExists(title, parseId(req.query.id));
    res.json({ exists });
});

// Delete movie (Main Entity)
router.post('/movie/:id/delete', async (req, res) => {
const movieId = parseId(req.params.id);
if(!movieId) {
    if (isAjaxRequest(req)) return res.status(400).json({ ok: false, message: 'Invalid ID'});
    return renderError(res, 'Invalid movie ID',  '/', 'Return to main page');
}

const deletedMovie = await moviesCollection.deleteOne({ _id: movieId });
if (deletedMovie.deletedCount === 0) {
    if (isAjaxRequest(req)) return res.status(404).json({ ok: false, message: 'Movie not found' });
    return renderError(res, 'Movie not found', '/', 'Return to main page');
}

await reviewsCollection.deleteMany({ movieId: movieId });
if (isAjaxRequest(req)) return res.json({ ok: true, redirectUrl: '/' });
renderMessage(res, 'Movie deleted succesfully', '/', 'Return to main page');

});

//Edit Movie (Main Entity)
router.get('/movie/:id/edit', async (req, res) => {
    const movieId = parseId(req.params.id);
    const movie = movieId && await moviesCollection.findOne({ _id: movieId });

    if (!movie) return renderError(res, 'Movie not found', '/', 'Return to main page');

    res.render('new-item', {
        movie,
        isEdit: true,
        hasImage: Boolean(movie.frontpage),
        ...buildAgeRatingOptions(movie.ageRating),
        ...buildGenreOptions(movie.genre),
        ...buildPlatformsOptions(movie.platforms),
        action: `/movie/${movie._id}/edit`,
        actionCancel: `/movie/${movie._id}`
    });
});

router.post('/movie', upload.any(), saveMovie);
router.post('/movie/:id/edit', upload.any(), saveMovie);

router.get('/movie/:id/image', async (req, res) => {
    const movieId = parseId(req.params.id);
    const movie = movieId && await moviesCollection.findOne({ _id: movieId });
    if (!movie) return renderError(res, 'Movie not found', '/', 'Return to main page');

    res.download('.' + movie.frontpage);
});



async function saveMovie(req, res) {
    const isEdit = Boolean(req.params.id);
    const movieId = isEdit ? parseId(req.params.id) : null;
    if (isEdit && !movieId) {
        if (isAjaxRequest(req)) return res.status(400).json({ ok: false, message: 'Invalid movie ID.' });
        return renderError(res, 'Invalid movie ID', '/', 'Return to main page');
    }

    const errors = await validateMovie(req.body, movieId);
    if (errors.length > 0) {
        if (isAjaxRequest(req)) return res.status(400).json({ ok: false, message: errors.join(', ') });
        return renderError(res, errors.join(', '), isEdit ? `/movie/${req.params.id}/edit` : '/movie/new', 'Go back');
    }

    const movie = movieId && await moviesCollection.findOne({ _id: movieId });
    const theMovie = {
        title: req.body.movieTitle ? req.body.movieTitle.trim() : '',
        year: req.body.movieYear ? req.body.movieYear.trim() : '',
        ageRating: req.body.ageRating || '',
        genre: req.body.genre || '',
        synopsis: req.body.synopsis ? req.body.synopsis.trim() : '',
        platforms: Array.isArray(req.body.platforms) ? req.body.platforms.join(', ') : (req.body.platforms || ''),
        duration: req.body.duration ? req.body.duration.trim() : '',
        director: req.body.director ? req.body.director.trim() : '',
        cast: req.body.cast ? req.body.cast.trim() : '',
       frontpage: (req.files && req.files.length > 0) ? `/uploads/${req.files[0].filename}` : (req.body.removeImage === 'true' ? '' : (movie ? movie.frontpage : ''))
    };

    let targetMovieId = movieId;
    if (isEdit) {
        await moviesCollection.updateOne({ _id: movieId }, { $set: theMovie });
    } else {
        const result = await moviesCollection.insertOne({ ...theMovie, createdAt: new Date() });
        targetMovieId = result.insertedId;
    }

    const redirectUrl = `/movie/${targetMovieId}`;
    if (isAjaxRequest(req)) return res.json({ ok: true, redirectUrl });

    renderMessage(res, isEdit ? 'Movie updated' : 'Movie created', redirectUrl, 'Go back to movie page');
}



// 3. Route to view details of a specific movie by its ID
router.get('/movie/:id', async (req, res) => {
    const movieId = parseId(req.params.id);
    const movie = movieId && await moviesCollection.findOne({ _id: movieId });
    if (!movie) return renderError(res, 'Movie not found', '/', 'Go back to home');
    
    res.render('secondarypage', { 
        movie, 
        reviews: await getReviewsForMovie(movie._id), 
        review: {}, 
        ...buildRatingOptions() 
    });   
});
// AJAX endpoint used by the review form to check a title before sending
router.get('/movie/:movieId/review/check-title', async (req, res) => {
    const movieId = parseId(req.params.movieId);
    const title = (req.query.title || '').trim();
    if (!movieId || !title) return res.json({ exists: false });
    res.json({ exists: await reviewTitleExists(movieId, title, parseId(req.query.id)) });
});
// Edit review form
router.get('/movie/:movieId/review/:reviewId/edit', async (req, res) => {
    const movie = await loadMovie(req, res);
    if (!movie) return;
    const review = await reviewsCollection.findOne({ _id: parseId(req.params.reviewId), movieId: movie._id });
    if (!review) {
        return renderError(res, 'Review not found', `/movie/${movie._id}`, 'Go back to movie page');
    } 
    res.render('review_form', { 
        movie, 
        review, 
        ...buildRatingOptions(review.rating), 
        action: `/movie/${movie._id}/review/${review._id}` 
    });
});
// checks if is a AJAX request
function isAjaxRequest(req) {
    return req.get('X-Requested-With') === 'XMLHttpRequest' ||
        (req.get('Accept') || '').includes('application/json');
}
// Create and update review (supports AJAX and standard requests)
async function saveReview(req, res) {
    try {
        const movieId = parseId(req.params.movieId);
        const movie = movieId && await moviesCollection.findOne({ _id: movieId });
        if (!movie) {
            if (isAjaxRequest(req)) {
                return res.status(404).json({ ok: false, message: 'Movie not found' });
            }
            return renderError(res, 'Movie not found', '/', 'Go back to home');
        }

        const isEdit = Boolean(req.params.reviewId);
        const reviewId = isEdit ? parseId(req.params.reviewId) : null;
        if (isEdit && !reviewId) {
            if (isAjaxRequest(req)) {
                return res.status(400).json({ ok: false, message: 'Invalid review ID' });
            }
            return renderError(res, 'Invalid review ID', `/movie/${movie._id}`, 'Go back to movie page');
        }

        const backUrl = isEdit
            ? `/movie/${movie._id}/review/${req.params.reviewId}/edit`
            : `/movie/${movie._id}`;

        const errors = await validatereview(req.body, movie._id, reviewId);
        if (errors.length > 0) {
            if (isAjaxRequest(req)) {
                return res.status(400).json({
                    ok: false,
                    message: errors.join(', '),
                    errors
                });
            }
            return renderError(res, errors.join(', '), backUrl, 'Go back');
        }

        const data = {
            author: (req.body.author || '').trim(),
            title: (req.body.title || '').trim(),
            rating: Number(req.body.rating),
            text: (req.body.text || '').trim()
        };

        if (isEdit) {
            await reviewsCollection.updateOne(
                { _id: reviewId, movieId: movie._id },
                { $set: data }
            );
            const updatedReview = await reviewsCollection.findOne({ _id: reviewId, movieId: movie._id });
            if (isAjaxRequest(req)) {
                return res.json({
                    ok: true,
                    review: { ...updatedReview, stars: '★'.repeat(updatedReview.rating) }
                });
            }
        } else {
            const result = await reviewsCollection.insertOne({
                ...data,
                movieId: movie._id,
                createdAt: new Date()
            });
            const createdReview = await reviewsCollection.findOne({ _id: result.insertedId });
            if (isAjaxRequest(req)) {
                return res.status(201).json({
                    ok: true,
                    review: { ...createdReview, stars: '★'.repeat(createdReview.rating) }
                });
            }
        }

        renderMessage(res, isEdit ? 'Review updated' : 'Review created', `/movie/${movie._id}`, 'Go back to movie page');
    } catch (error) {
        console.error('Error saving review:', error);
        if (isAjaxRequest(req)) {
            return res.status(500).json({ ok: false, message: 'Server error while saving review' });
        }
        return renderError(res, 'Error saving review', `/movie/${req.params.movieId}`, 'Go back');
    }
}

router.post('/movie/:movieId/review', saveReview);
router.post('/movie/:movieId/review/:reviewId', saveReview);

// Delete review (supports AJAX and standard requests)
router.post('/movie/:movieId/review/:reviewId/delete', async (req, res) => {
    try {
        const movieId = parseId(req.params.movieId);
        const movie = movieId && await moviesCollection.findOne({ _id: movieId });
        if (!movie) {
            if (isAjaxRequest(req)) {
                return res.status(404).json({ ok: false, message: 'Movie not found' });
            }
            return renderError(res, 'Movie not found', '/', 'Go back to home');
        }

        const reviewId = parseId(req.params.reviewId);
        if (!reviewId) {
            if (isAjaxRequest(req)) {
                return res.status(400).json({ ok: false, message: 'Invalid review ID' });
            }
            return renderError(res, 'Invalid review ID', `/movie/${movie._id}`, 'Go back to movie page');
        }

        const deleted = await reviewsCollection.deleteOne({ _id: reviewId, movieId: movie._id });
        if (isAjaxRequest(req)) {
            if (deleted.deletedCount === 0) {
                return res.status(404).json({ ok: false, message: 'Review not found' });
            }
            return res.json({ ok: true, reviewId: req.params.reviewId });
        }

        renderMessage(res, 'Review deleted', `/movie/${movie._id}`, 'Go back to movie page');
    } catch (error) {
        console.error('Error deleting review:', error);
        if (isAjaxRequest(req)) {
            return res.status(500).json({ ok: false, message: 'Server error while deleting review' });
        }
        return renderError(res, 'Error deleting review', `/movie/${req.params.movieId}`, 'Go back');
    }
});

//helper functions
function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function movieTitleExists(title, excludedId) {
    const filter = { title: { $regex: `^${escapeRegex(title)}$`, $options: 'i' } };
    if (excludedId) filter._id = { $ne: excludedId };
    return Boolean(await moviesCollection.findOne(filter));
}
async function reviewTitleExists(movieId, title, excludedId) {
    const filter = { movieId, title };
    if (excludedId) filter._id = { $ne: excludedId };
    return Boolean(await reviewsCollection.findOne(filter));
}

function parseId(id) {
return ObjectId.isValid(id) ? new ObjectId(id) : null;

} 
function renderMessage(res, text, link, linkText) {
res.render('message', { text, link, linkText });

} 
function renderError(res, message, backUrl, backText) {
res.status(400).render('error', { message, backUrl, backText });

} 

//Loads movie from database and renders error if not found
async function loadMovie(req, res) {
const movieId = parseId(req.params.movieId);
const movie = movieId && await moviesCollection.findOne({ _id: movieId });
if (!movie) renderError(res, 'Movie not found', '/', 'Go back to home');
return movie;
}

//Validates review data and returns an array of error messages
async function validatereview(data, movieId, reviewId) {
const errors = [];
const author = (data.author || '').trim();
const title = (data.title || '').trim();
const rating = Number(data.rating);
const text = (data.text || '').trim();
if (!author) errors.push('Author is required');
if (!title){
errors.push('Title is required');
} else if (title.length > 100) {
errors.push('Title is too long (max 100 characters)');
} else if (await reviewTitleExists(movieId, title, reviewId)) {
errors.push('Title must be unique for this movie');
}
if (!data.rating || !Number.isInteger(rating) || rating < 1 || rating > 5) {
errors.push('Rating must be an integer between 1 and 5');
}
if (text.length < 10 || text.length > 500){
errors.push('Text must be between 10 and 500 characters');
} 
return errors;
}

//Builds an object with rating options for the review form
function buildRatingOptions(selected) {
const options = [1,2,3,4,5].map(value => ({
value,
label: `${value} star${value > 1 ? 's' : ''}`,
selected: value === selected
}));
return { options, noRating: !selected };
}


//Builds an object with age rating options for the movie form
function buildAgeRatingOptions(selected) {
    const options = ["General audiences","Parental guidance","PG-13","Restricted", "NC-17"  ].map(value => ({
        value,
        label: `${value}`,
        selected: value === selected
    }));
    return { options, noAgeRating: !selected };
}

//Builds an object with genre options for the movie form
function buildGenreOptions(selected) {
    const genreOptions = ["Action","Comedy","Romance","Sci-fi", "Terror"  ].map(value => ({
        value,
        label: `${value}`,
        selectedGenre: value === selected
    }));
    return { genreOptions, noGenre: !selected };
}

//Builds an object with genre options for the movie form
function buildPlatformsOptions(selected) {
    let aSelected = selected ? selected.split(", "):[];

    const platformsOptions = ["Netflix","HBO","Prime Video","Disney+", "Movistar+", "Max", "Paramount+"].map(value => ({
        value,
        label: `${value}`,
        selectedPlatform: aSelected.includes(value)
    }));
    return { platformsOptions, noPlatforms: !selected };
}

//Returns the reviews of a movie with a "stars" string ready for the template
async function getReviewsForMovie(movieId){
const list = await reviewsCollection.find({movieId}).toArray();
return list.map(review => ({...review, stars: '★'.repeat(review.rating)}));
} 
async function validateMovie(data, movieId) {
    const errors = [];
    const title = (data.movieTitle || '').trim();
    const synopsis = (data.synopsis || '').trim();
    const director = (data.director || '').trim();
    const cast = (data.cast || '').trim();
    const duration = Number(data.duration);
    const year = (data.movieYear || '').trim();

    if (!title) {
    errors.push('Title is required');
} else if (title.length > 100) {
    errors.push('Title is too long (max 100 characters)');
} else if (!/^\p{Lu}/u.test(title)) {
    errors.push('Title must start with a capital letter');
} else if (await movieTitleExists(title, movieId)) {
    errors.push('A movie with this title already exists');
}
    if (!/^\d{4}-\d{2}-\d{2}$/.test(year) || isNaN(Date.parse(year))) {
        errors.push('Year must be a valid date');
    } else {
        const y = Number(year.slice(0, 4));
        if (y < 1888 || y > 2100) errors.push('Year must be between 1888 and 2100');
    }

    if (!data.ageRating) errors.push('Age rating is required');
    if (!data.genre) errors.push('Genre is required');

    if (synopsis.length < 10 || synopsis.length > 1000) {
        errors.push('Synopsis must be between 10 and 1000 characters');
    }

    if (!Number.isInteger(duration) || duration < 1 || duration > 600) {
        errors.push('Duration must be a whole number between 1 and 600 minutes');
    }

    if (!director) errors.push('Director is required');
    else if (director.length > 100) errors.push('Director is too long (max 100 characters)');

    if (!cast) errors.push('Cast is required');
    else if (cast.length > 500) errors.push('Cast is too long (max 500 characters)');

    return errors;
}