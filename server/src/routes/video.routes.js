import { Router } from 'express';
import { deleteVideo, getAllVideos, getVideoById, publishAVideo, togglePublishStatus, updateVideo } from "../controllers/video.controller.js"
import { verifyJWT, optionalAuth } from "../middlewares/auth.middleware.js"
import { upload } from "../middlewares/multer.middleware.js"

const router = Router();

router.route("/").get(getAllVideos)
router.route("/publish").post(verifyJWT, upload.fields([
    {
        name: "videoFile",
        maxCount: 1,
    },
    {
        name: "thumbnail",
        maxCount: 1,
    }
]), publishAVideo)
router.route("/:videoId").get(optionalAuth, getVideoById)
router.route("/update/:videoId").patch(verifyJWT, upload.single("thumbnail"), updateVideo);
router.route("/toggle/publish/:videoId").patch(verifyJWT, togglePublishStatus);
router.route("/delete/:videoId").delete(verifyJWT, deleteVideo)

export default router