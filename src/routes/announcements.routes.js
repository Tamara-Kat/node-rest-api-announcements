import { Router } from 'express';
import * as controller from '../controllers/announcements.controller.js';
import * as validator from '../validators/announcements.validators.js';

const router = Router();

router.get('/', validator.getAnnouncementsValidator, controller.getAnnouncements);
router.get('/:id', validator.idParamValidator, controller.getAnnouncementById);
router.post('/', validator.createAnnouncementValidator, controller.createAnnouncement);
router.patch('/:id', validator.updateAnnouncementValidator, controller.updateAnnouncement);
router.delete('/:id', validator.idParamValidator, controller.deleteAnnouncement);

export default router;