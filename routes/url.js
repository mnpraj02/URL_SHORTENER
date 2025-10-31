const express = require('express');
const {handlegeneratShortUrl, handleanalytics} = require('../controllers/url');
const router = express.Router();

router.post("/", handlegeneratShortUrl);

router.get("/analytics/:shortID", handleanalytics);

module.exports = router;