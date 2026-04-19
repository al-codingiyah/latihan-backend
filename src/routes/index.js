import { Router } from 'express';
import notes from '../services/notes/routes/index.js';

const router = Router();

router.use('/', notes);

export default router;

// import { Router } from 'express';
// import notes from '../services/notes/notes.js'; // Tanpa kurung kurawal

// const router = Router();

// // JANGAN gunakan router.use('/', notes); karena notes itu ARRAY.
// // Gunakan router.get untuk mengambil data dari array tersebut.
// router.get('/notes', (req, res) => {
//   res.json(notes);
// });

// export default router;
