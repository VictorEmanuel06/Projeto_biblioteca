const express = require("express");
const router = express.Router();

const { listarLivros } = require("../controllers/livrosController");

router.get("/", listarLivros);

module.exports = router;