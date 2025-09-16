import { Router } from 'express';
import { addListing,
    getAllListings,
    getListingById,
    updateListingById,
    updateListingImageById,
    deleteListingById,
    getMyListings,
    searchListings} from '../controllers/listings.controller.js';
import { upload } from '../middlewares/multer.middlewares.js';
import protect from '../middlewares/auth.middlewares.js';


const router = Router();

router.get('/', (req, res) => {
    res.status(200).json("Everything is FINE here too!!!");
})

router.route("/add").post(protect ,
    upload.fields(
        [
            {
                name: "imageName",
                maxCount: 1,
            }
        ]
    ),
    addListing);
router.get('/show', getAllListings);
router.get('/show/:id', getListingById);
router.put('/update/:id', updateListingById);

router.route("/update/image/:id").post(
    upload.fields(
        [
            {
                name: "imageName",
                maxCount: 1,
            }
        ]
    ),
    updateListingImageById);


router.delete('/delete/:id', deleteListingById);


router.get('/my', protect, getMyListings);
router.get('/search', searchListings);
  


export default router;