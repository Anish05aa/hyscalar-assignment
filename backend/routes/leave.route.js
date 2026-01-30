import express from "express";
import { leaveApply, getMyLeaves, getPendingLeaves, approveLeave, rejectLeave, getEmployeeLeaveBalance, getMyLeaveBalance,getLeaveCalendar } from "../controllers/leave.controller.js";
import { isAuthenticated, isManager } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/apply", isAuthenticated, leaveApply);
router.get("/my", isAuthenticated, getMyLeaves);
router.get("/pending", isAuthenticated, isManager, getPendingLeaves);
router.put("/approve/:leave_id", isAuthenticated, isManager, approveLeave);
router.put("/reject/:leave_id", isAuthenticated, isManager, rejectLeave);
router.get("/balance/me", isAuthenticated, getMyLeaveBalance);
router.get("/balance/:employeeId", isAuthenticated, isManager, getEmployeeLeaveBalance);
router.get(
    "/calendar",
    isAuthenticated,
    isManager,
    getLeaveCalendar
);

export default router;
