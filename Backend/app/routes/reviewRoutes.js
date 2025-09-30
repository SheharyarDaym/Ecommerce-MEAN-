let { addReview } = require("../controllers/reviewController")

const express = require("express")
const router = express.Router()

router.post("/add", addReview)

module.exports = router