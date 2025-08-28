const router = require("express").Router();
const multer = require("multer");
const { body, param, query } = require("express-validator");
const isAdmin = require("../middleware/adminAuth");
const { runValidation } = require("../middleware/validate");
const C = require("../controllers/adminMenu.controller");

const cloudinary = require("../config/cloudinary");
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.use(isAdmin);

// Upload image only
router.post("/upload", upload.single("file"), async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: "No file provided" });

  const stream = cloudinary.uploader.upload_stream({ folder: "menu_images" }, (error, result) => {
    if (error) return res.status(500).json({ success: false, message: "Upload failed" });
    res.json({ success: true, data: { url: result.secure_url, public_id: result.public_id } });
  });
  stream.end(req.file.buffer);
});

// List menu
router.get(
  "/restaurant/:id",
  [param("id").isMongoId(), query("page").optional().isInt({ min: 1 }), query("limit").optional().isInt({ min: 1, max: 100 })],
  runValidation,
  C.listByRestaurant
);

// CRUD Menu Items
router.post(
  "/restaurant/:id",
  upload.single("file"), // multer before validation
  [
    param("id").isMongoId(),
    body("name").isString().notEmpty(),
    body("price").isFloat({ min: 0 }),
    body("category").optional().isString(),
    body("veg").optional().isBoolean(),
    body("available").optional().isBoolean(),
    body("description").optional().isString(),
    body("imageUrl").optional().isString()
  ],
  runValidation,
  C.create
);

router.put("/:itemId", upload.single("file"), [param("itemId").isMongoId()], runValidation, C.update);
router.patch("/:itemId/toggle", [param("itemId").isMongoId()], runValidation, C.toggleAvailability);
router.delete("/:itemId", [param("itemId").isMongoId()], runValidation, C.remove);

module.exports = router;
