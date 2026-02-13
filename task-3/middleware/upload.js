import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const baseName = path.basename(file.originalname, ext);
        cb(null, `${Date.now()}-${baseName}${ext}`);
    }
  });
  
  export const upload = multer({ 
    storage , 
    limits: {
        fileSize: 2 * 1024 * 1024 
      }
   });

   export const uploads = multer({ 
    storage , 
    limits: {
        fileSize: 5 * 1024 * 1024 
      }
   });