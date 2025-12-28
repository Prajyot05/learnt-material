const router = require('express').Router();

router.get("/hello", (req, res) => {
    res.json({
        message: "Hello",
    });
})

module.exports = router;