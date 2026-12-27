import { Router, RequestHandler } from 'express';
import { requireAuth } from '../auth/auth.middleware';
import { requireAdmin } from '../admin/admin.middleware';
import { uploadDocument, uploadMiddleware, getDocumentStatus, listDocuments } from './ingestion.controller';

const router = Router();
// The knowledge base is shared by every user, so only admins may add to it
router.use(requireAuth as RequestHandler);
router.use(requireAdmin as RequestHandler);

router.post('/upload', uploadMiddleware, uploadDocument);
router.get('/', listDocuments);
router.get('/:id/status', getDocumentStatus);

export { router as ingestionRouter };
