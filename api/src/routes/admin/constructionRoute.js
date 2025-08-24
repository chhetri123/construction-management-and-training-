const express= require('express');
const  {addWorker, currentFiles, potentialFiles, getAllWorkers, workerDetails, updateWorker, deleteWorker}  = require('../../controllers/constructionController');
const validate  = require('../../middleware/validate');
const { currentValidation, potentialValidation } = require('../../validations/constructionValidation');
const { auth } = require('../../middleware/authMiddleware');
const authorize = require('../../middleware/authorize');
const constructionRoute = express.Router();

function dynamicValidation(req, res, next) {
  const { type } = req.params;

  if (type === 'potential') {
    return validate(potentialValidation)(req, res, next);
  } else if (type === 'current') {
    return validate(currentValidation)(req, res, next);
  } else {
    return res.status(400).json({ message: 'Invalid worker type' });
  }
}

constructionRoute.post('/worker/:type',auth, authorize("admin"), dynamicValidation, addWorker);

constructionRoute.post("/currentFiles", auth, authorize("admin"), currentFiles);

constructionRoute.post("/potentialFiles", auth, authorize("admin"), potentialFiles);

constructionRoute.get("/workers/:type", getAllWorkers)

constructionRoute.get("/worker/:id", workerDetails)

constructionRoute.put("/worker/:id",updateWorker);
constructionRoute.delete("/worker/:id", auth, authorize("admin"), deleteWorker);

module.exports = constructionRoute;