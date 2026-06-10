import express from "express"
import { protectRoute } from "../middlewares/authMiddleware.js"
import { getFriends, searchQuery, addFriend, getUnreadMessages } from "../controllers/messageController.js"

const router = express.Router()

// router.post("/messages", protectRoute, chatMessage)
router.post("/messages/search", protectRoute, searchQuery)
router.post("/messages/getFriends", protectRoute, getFriends)
router.post("/messages/unread", protectRoute, getUnreadMessages)
// router.post("/messages/getChat", protectRoute, getChat)
router.post("/addFriend", protectRoute, addFriend)

export default router