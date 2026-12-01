import { Router } from 'express';
import { addCommentToTweet, addCommentToVideo, deleteTweetComment, deleteVideoComment, getTweetComments, getVideoComments, updateTweetComment, updateVideoComment } from "../controllers/comment.controller.js"
import { verifyJWT } from "../middlewares/auth.middleware.js"

const router = Router();

router.route("/video/:videoId").get(getVideoComments);
router.route("/add/video/:videoId").post(verifyJWT, addCommentToVideo);
router.route("/update/video/:commentId").patch(verifyJWT, updateVideoComment);
router.route("/delete/video/:commentId").delete(verifyJWT, deleteVideoComment)
router.route("/tweet/:tweetId").get(getTweetComments);
router.route("/add/tweet/:tweetId").post(verifyJWT, addCommentToTweet);
router.route("/update/tweet/:commentId").patch(verifyJWT, updateTweetComment);
router.route("/delete/tweet/:commentId").delete(verifyJWT, deleteTweetComment)

export default router