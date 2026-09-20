import express from 'express';
import multer from 'multer';
import crypto from 'node:crypto';
import path from 'node:path';
import { supabase } from './lib/supabase.js';
import {
  requireAuth,
  type AuthenticatedRequest,
} from './middleware/auth.js';

const router = express.Router();

const BUCKET_NAME = 'lifeos-media';

// Keep uploaded files in memory.
// They are immediately sent to Supabase Storage.
const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    // 100 MB maximum.
    fileSize: 100 * 1024 * 1024,
  },

  fileFilter: (_req, file, callback) => {
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'video/mp4',
      'video/webm',
      'video/quicktime',
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      return callback(
        new Error(
          'Unsupported file type. Use JPG, PNG, WEBP, GIF, MP4, WEBM, or MOV.',
        ),
      );
    }

    callback(null, true);
  },
});

/**
 * POST /api/media/upload
 *
 * Form fields:
 * - file: uploaded image/video
 * - mediaType: profile | command-center
 */
router.post(
  '/upload',
  requireAuth,
  upload.single('file'),
  async (
    req: AuthenticatedRequest,
    res,
  ) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          error: 'No file was uploaded.',
        });
      }

      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({
          error: 'Authentication required.',
        });
      }

      const mediaType =
        typeof req.body.mediaType === 'string'
          ? req.body.mediaType
          : '';

      if (
        mediaType !== 'profile' &&
        mediaType !== 'command-center'
      ) {
        return res.status(400).json({
          error:
            'mediaType must be profile or command-center.',
        });
      }

      const extension =
        path.extname(
          req.file.originalname,
        ) || getExtensionFromMime(
          req.file.mimetype,
        );

      const safeExtension =
        extension.toLowerCase();

      const fileId =
        crypto.randomUUID();

      const filePath =
        `${userId}/${mediaType}/${fileId}${safeExtension}`;

      const {
        error: uploadError,
      } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(
          filePath,
          req.file.buffer,
          {
            contentType:
              req.file.mimetype,
            upsert: false,
          },
        );

      if (uploadError) {
        console.error(
          'Supabase upload error:',
          uploadError,
        );

        return res.status(500).json({
          error:
            uploadError.message,
        });
      }

      const {
        data: publicUrlData,
      } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(filePath);

      return res.status(201).json({
        success: true,
        mediaType,
        path: filePath,
        url: publicUrlData.publicUrl,
        contentType:
          req.file.mimetype,
        size: req.file.size,
      });
    } catch (error) {
      console.error(
        'Media upload error:',
        error,
      );

      return res.status(500).json({
        error:
          error instanceof Error
            ? error.message
            : 'Media upload failed.',
      });
    }
  },
);

function getExtensionFromMime(
  mimeType: string,
): string {
  const extensions: Record<
    string,
    string
  > = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'image/gif': '.gif',
    'video/mp4': '.mp4',
    'video/webm': '.webm',
    'video/quicktime': '.mov',
  };

  return (
    extensions[mimeType] ??
    ''
  );
}

export default router;
