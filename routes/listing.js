const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const{isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const ListingController = require("../controllers/listings.js");
const multer = require("multer");
const {storage} = require("../cloudconfig.js");
const upload = multer({storage});

router
    .route("/")
    .get(wrapAsync(ListingController.index))
    .post(isLoggedIn, upload.single("listing[image]"), validateListing, wrapAsync(ListingController.createListing));


//new route
router.get("/new", isLoggedIn, ListingController.renderNewForm);

//show route
router.get("/:id", wrapAsync(ListingController.showListing));




//edit route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(ListingController.editRenderForm));

//update route
router.put("/:id",isLoggedIn, isOwner,upload.single("listing[image]"), validateListing, wrapAsync(ListingController.updateListing));

router.delete("/:id", isLoggedIn, isOwner, wrapAsync(ListingController.deleteListing));

module.exports = router;