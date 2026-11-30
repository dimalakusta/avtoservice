import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
	destination: (req, file, cd) => {
		cd(null, 'public/images/employees');
	},
	filename: (req, file, cd) => {
		cd(null, file.fieldname + '_' + Date.now() + path.extname(file.originalname));
	},
});

export const uploadStorage = multer({ storage });
