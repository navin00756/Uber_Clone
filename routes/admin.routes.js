const router = require("express").Router();
const adminCtrl = require("../controllers/admin.controller");
const { authGuard, adminOnly } = require("../middlewares/auth.middleware");

// 🔐 Protect all admin routes
router.use(authGuard);
router.use(adminOnly);

// 👑 ADMIN ENDPOINTS
router.get("/users", adminCtrl.getAllUsers);
router.get("/riders", adminCtrl.getRiders);
router.get("/drivers", adminCtrl.getDrivers);

module.exports = router;
