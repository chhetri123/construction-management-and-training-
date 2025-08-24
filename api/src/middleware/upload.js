const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: path.join(__dirname, "../uploads/"),
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const thumbnailStorage = multer.diskStorage({
  destination: path.join(__dirname, "../uploads/thumbnail"),
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const jobStorage = multer.diskStorage({
  destination: path.join(__dirname, "../uploads/jobs"),
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const applicantCVStorage = multer.diskStorage({
  destination: path.join(__dirname, "../uploads/cv"),
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const quotaStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "../uploads/quota");
    require("fs").mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `quota-${file.originalname}-${uniqueSuffix}${ext}`);
  },
});

const homePageStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "../uploads/homepage");
    require("fs").mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `home-${file.originalname}-${uniqueSuffix}${ext}`);
  },
});

const aboutStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "../uploads/about");
    require("fs").mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `about-${file.originalname}-${uniqueSuffix}${ext}`);
  },
});

const galleryStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "../uploads/gallery");
    require("fs").mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `gallery-${file.originalname}-${uniqueSuffix}${ext}`);
  },
});

const testimonialStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "../uploads/testimonial");
    require("fs").mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `testimonial-${file.originalname}-${uniqueSuffix}${ext}`);
  },
});

const newsStorage=multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "../uploads/news");
    require("fs").mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `news-${file.originalname}-${uniqueSuffix}${ext}`);
  },
});

const constructionHomeStorage=multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "../uploads/constructionHome");
    require("fs").mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `constructionHome-${file.originalname}-${uniqueSuffix}${ext}`);
  },
});

const constructionOfferStorage=multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "../uploads/constructionOffer");
    require("fs").mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `constructionOffer-${file.originalname}-${uniqueSuffix}${ext}`);
  },
});

const constructionProjectStorage=multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "../uploads/constructionProject");
    require("fs").mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `constructionProject-${file.originalname}-${uniqueSuffix}${ext}`);
  },
});

const constructionTestimonialStorage=multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "../uploads/constructionTestimonial");
    require("fs").mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `constructionTestimonial-${file.originalname}-${uniqueSuffix}${ext}`);
  },
});



const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // optional 5MB max
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|pdf/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only image/pdf files allowed"));
    }
  },
});

const thumbnailUpload = multer({
  storage: thumbnailStorage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only image files allowed for thumbnails"));
    }
  },
}).single("thumbnail_img");

const jobUpload = multer({
  storage: jobStorage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only image files allowed for thumbnails"));
    }
  },
}).single("image");

const cvUpload = multer({
  storage: applicantCVStorage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|pdf/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only image files allowed for thumbnails"));
    }
  },
}).single("cv");

const quotaUpload = multer({
  storage: quotaStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|pdf/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF, JPEG, and PNG files are allowed"));
    }
  },
});

const homePageUpload = multer({
  storage: homePageStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG and PNG files are allowed"));
    }
  },
}).fields([
  { name: "aboutImage", maxCount: 1 },
  { name: "bannerImages", maxCount: 10 },
  { name: "clients", maxCount: 10 },
]);

const aboutPageUpload = multer({
  storage: aboutStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      console.error(
        `File rejected: ${file.originalname} (Invalid type: ${mime})`
      );
      cb(new Error("Only JPEG and PNG files are allowed"));
    }
  },
}).fields([
  { name: "aboutImage", maxCount: 1 },
  { name: "bannerImages", maxCount: 10 },
]);

const galleryUpload = multer({
  storage: galleryStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG, and PNG files are allowed"));
    }
  },
});

const testimonialUpload = multer({
  storage: testimonialStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG, and PNG files are allowed"));
    }
  },
}).single("testimonial_img");

const newsUpload = multer({
  storage: newsStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG, and PNG files are allowed"));
    }
  },
}).single("news_image");


const constructionHomeUpload = multer({
  storage: constructionHomeStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG, and PNG files are allowed"));
    }
  },
}).single("constructionHome_image");

const constructionOfferUpload = multer({
  storage: constructionOfferStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG and PNG files are allowed"));
    }
  },
}).fields([{name:"constructionOffer_image", maxCount:20}]);


const constructionProjectUpload = multer({
  storage: constructionProjectStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG, and PNG files are allowed"));
    }
  },
}).fields([{name:"constructionProject_image", maxCount:20}]);

const constructionTestimonialUpload = multer({
  storage: constructionTestimonialStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png/;
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (allowed.test(ext) && allowed.test(mime)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPEG, and PNG files are allowed"));
    }
  },
}).single("constructionTestimonial_image");

module.exports = {
  upload: upload.fields([
    { name: "passport_doc", maxCount: 1 },
    { name: "passport_profile", maxCount: 1 },
    { name: "proof_address_doc", maxCount: 1 },
    { name: "additional_documents", maxCount: 5 },
  ]),
  current: upload.fields([
    { name: "image", maxCount: 1 },
    { name: "citizenship_passport", maxCount: 4 },
    { name: "construction_work_registration", maxCount: 1 },
    { name: "safety_card", maxCount: 1 },
    { name: "trade_card", maxCount: 1 },
    { name: "skills_certificates", maxCount: 4 },
  ]),
  potential: upload.fields([
    { name: "image", maxCount: 1 },
    { name: "construction_work_registration", maxCount: 1 },
    { name: "safety_card", maxCount: 1 },
    { name: "trade_card", maxCount: 1 },
  ]),
  quotaUpload: quotaUpload.fields([{ name: "documents", maxCount: 5 }]),
  homePageUpload,
  aboutPageUpload,
  galleryUpload: galleryUpload.fields([
    {
      name: "titleImage",
      maxCount: 1,
    },
    {
      name: "training",
      maxCount: 20,
    },
    { name: "construction", maxCount: 20 },
  ]),
  testimonialUpload,
  thumbnailUpload,
  jobUpload,
  cvUpload,
  newsUpload,
  constructionHomeUpload,
  constructionOfferUpload,
  constructionProjectUpload,
  constructionTestimonialUpload
};
