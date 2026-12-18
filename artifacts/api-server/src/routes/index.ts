import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import adminPortalRouter from "./admin-portal";
import shortLinksRouter from "./short-links";
import landingLeadRouter from "./landing-lead";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(adminPortalRouter);
router.use(shortLinksRouter);
router.use(landingLeadRouter);

export default router;
