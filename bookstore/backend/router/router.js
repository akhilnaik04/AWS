const express = require("express");
const multer = require("multer");
const path = require("path");

const {
    getAllBooks,
    getSingleBookId,
    addNewBook,
    updateNewBook,
    deletebook
} = require("../controller/book-controller");

const router = express.Router();

// ---------------- Multer Setup ----------------
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, "..", "uploads")); // FIXED
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// ---------------- Routes ----------------
router.get("/get", getAllBooks);

// ✔ FIXED
router.get("/get/:id", getSingleBookId);

// ✔ FIXED
router.post("/add", upload.single("image"), addNewBook);

// ✔ FIXED
router.put("/update/:id", upload.single("image"), updateNewBook);

// ✔ FIXED
router.delete("/delete/:id", deletebook);

module.exports = router;
