import multer from 'multer';

const storage = multer.memoryStorage();

// Create the Multer upload middleware
const upload = multer({ storage: storage });

export { upload };