import { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from '../src/lib/prisma.js';
import { authenticateToken, optionalAuthenticate, AuthenticatedRequest } from '../src/lib/auth/middleware.js';
import { createBookingSessionSchema, updateBookingSessionSchema, submitBookingSessionSchema, bookingSessionFilterSchema } from '../src/lib/validation/schemas.js';
import { setCorsHeaders, handleOptionsRequest } from '../src/lib/cors.js';
import { sendError, sendSuccess } from '../src/lib/errors.js';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  const origin = req.headers.origin;

  if (req.method === 'OPTIONS') {
    handleOptionsRequest(res, origin);
    return;
  }

  setCorsHeaders(res, origin);

  const { id, action } = req.query;

  if (req.method === 'GET' && !id) {
    authenticateToken(req as AuthenticatedRequest, res, () => {
      handleGetSessions(req as AuthenticatedRequest, res);
    });
  } else if (req.method === 'POST' && !id && !action) {
    optionalAuthenticate(req as AuthenticatedRequest, res, () => {
      handleCreateSession(req as AuthenticatedRequest, res);
    });
  } else if (req.method === 'GET' && id) {
    optionalAuthenticate(req as AuthenticatedRequest, res, () => {
      handleGetSession(id as string, req as AuthenticatedRequest, res);
    });
  } else if (req.method === 'PUT' && id) {
    optionalAuthenticate(req as AuthenticatedRequest, res, () => {
      handleUpdateSession(id as string, req as AuthenticatedRequest, res);
    });
  } else if (req.method === 'POST' && action === 'submit' && id) {
    optionalAuthenticate(req as AuthenticatedRequest, res, () => {
      handleSubmitSession(id as string, req as AuthenticatedRequest, res);
    });
  } else {
    sendError(res, 405, 'Method not allowed', 'METHOD_NOT_ALLOWED');
  }
}

async function handleGetSessions(req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const query = bookingSessionFilterSchema.parse(req.query);
    const status = query.status;

    const where: any = { userId: req.user!.userId };
    if (status === 'active') {
      where.isCompleted = false;
    } else if (status === 'completed') {
      where.isCompleted = true;
    }

    const sessions = await prisma.bookingSession.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        answers: true,
        multiSelectGroups: true,
      },
    });

    sendSuccess(res, {
      sessions: sessions.map((s) => ({
        ...s,
        createdAt: s.createdAt.toISOString(),
        updatedAt: s.updatedAt.toISOString(),
        answers: s.answers.map((a) => ({
          ...a,
          createdAt: a.createdAt.toISOString(),
          updatedAt: a.updatedAt.toISOString(),
        })),
        multiSelectGroups: s.multiSelectGroups.map((m) => ({
          ...m,
          createdAt: m.createdAt.toISOString(),
          updatedAt: m.updatedAt.toISOString(),
        })),
      })),
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid query parameters', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Get sessions error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleCreateSession(req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const body = createBookingSessionSchema.parse(req.body);
    const session = await prisma.bookingSession.create({
      data: {
        mode: body.mode || 'booking',
        selectedBriefType: body.selectedBriefType,
        userId: req.user?.userId || null,
      },
      select: {
        id: true,
        currentStep: true,
        totalSteps: true,
        mode: true,
        userId: true,
        createdAt: true,
      },
    });

    sendSuccess(
      res,
      { session: { ...session, createdAt: session.createdAt.toISOString() } },
      201
    );
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid input', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Create session error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleGetSession(id: string, req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const session = await prisma.bookingSession.findUnique({
      where: { id },
      include: {
        answers: true,
        multiSelectGroups: true,
      },
    });

    if (!session) {
      sendError(res, 404, 'Session not found', 'NOT_FOUND');
      return;
    }

    if (req.user && session.userId && session.userId !== req.user.userId) {
      sendError(res, 403, 'You do not have permission to access this session', 'FORBIDDEN');
      return;
    }

    sendSuccess(res, {
      session: {
        ...session,
        createdAt: session.createdAt.toISOString(),
        updatedAt: session.updatedAt.toISOString(),
        answers: session.answers.map((a) => ({
          ...a,
          createdAt: a.createdAt.toISOString(),
          updatedAt: a.updatedAt.toISOString(),
        })),
        multiSelectGroups: session.multiSelectGroups.map((m) => ({
          ...m,
          createdAt: m.createdAt.toISOString(),
          updatedAt: m.updatedAt.toISOString(),
        })),
      },
    });
  } catch (error) {
    console.error('Get session error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleUpdateSession(id: string, req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const session = await prisma.bookingSession.findUnique({
      where: { id },
      select: { userId: true },
    });

    if (!session) {
      sendError(res, 404, 'Session not found', 'NOT_FOUND');
      return;
    }

    if (req.user && session.userId && session.userId !== req.user.userId) {
      sendError(res, 403, 'You do not have permission to update this session', 'FORBIDDEN');
      return;
    }

    const body = updateBookingSessionSchema.parse(req.body);
    const updateData: any = {};
    if (body.currentStep !== undefined) {
      updateData.currentStep = body.currentStep;
    }

    await prisma.bookingSession.update({
      where: { id },
      data: updateData,
    });

    if (body.answers) {
      for (const answer of body.answers) {
        await prisma.bookingAnswer.upsert({
          where: {
            sessionId_questionKey: {
              sessionId: id,
              questionKey: answer.questionKey,
            },
          },
          update: { value: answer.value },
          create: {
            sessionId: id,
            questionKey: answer.questionKey,
            value: answer.value,
          },
        });
      }
    }

    if (body.multiSelectGroups) {
      for (const group of body.multiSelectGroups) {
        await prisma.bookingMultiSelect.upsert({
          where: {
            sessionId_groupKey: {
              sessionId: id,
              groupKey: group.groupKey,
            },
          },
          update: { values: group.values },
          create: {
            sessionId: id,
            groupKey: group.groupKey,
            values: group.values,
          },
        });
      }
    }

    const finalSession = await prisma.bookingSession.findUnique({
      where: { id },
      include: {
        answers: true,
        multiSelectGroups: true,
      },
    });

    sendSuccess(
      res,
      {
        session: finalSession ? {
          ...finalSession,
          createdAt: finalSession.createdAt.toISOString(),
          updatedAt: finalSession.updatedAt.toISOString(),
          answers: finalSession.answers.map((a) => ({
            ...a,
            createdAt: a.createdAt.toISOString(),
            updatedAt: a.updatedAt.toISOString(),
          })),
          multiSelectGroups: finalSession.multiSelectGroups.map((m) => ({
            ...m,
            createdAt: m.createdAt.toISOString(),
            updatedAt: m.updatedAt.toISOString(),
          })),
        } : null,
      },
      200,
      'Session updated successfully'
    );
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid input', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Update session error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}

async function handleSubmitSession(id: string, req: AuthenticatedRequest, res: VercelResponse) {
  try {
    const session = await prisma.bookingSession.findUnique({
      where: { id },
      include: {
        answers: true,
        multiSelectGroups: true,
      },
    });

    if (!session) {
      sendError(res, 404, 'Session not found', 'NOT_FOUND');
      return;
    }

    if (session.isCompleted) {
      sendError(res, 409, 'Session already submitted', 'ALREADY_SUBMITTED');
      return;
    }

    if (req.user && session.userId && session.userId !== req.user.userId) {
      sendError(res, 403, 'You do not have permission to submit this session', 'FORBIDDEN');
      return;
    }

    const body = submitBookingSessionSchema.parse(req.body);
    const updatedSession = await prisma.bookingSession.update({
      where: { id },
      data: { isCompleted: true },
    });

    const submission = await prisma.briefSubmission.create({
      data: {
        briefType: session.selectedBriefType || 'unknown',
        sessionId: id,
        answers: body.finalAnswers as any,
        userInfo: req.user
          ? {
              userId: req.user.userId,
              email: req.user.email,
            }
          : null,
      },
    });

    sendSuccess(
      res,
      {
        submission: {
          ...submission,
          createdAt: submission.createdAt.toISOString(),
          updatedAt: submission.updatedAt.toISOString(),
        },
        session: {
          ...updatedSession,
          createdAt: updatedSession.createdAt.toISOString(),
          updatedAt: updatedSession.updatedAt.toISOString(),
        },
      },
      200,
      'Booking submitted successfully'
    );
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      sendError(res, 400, 'Invalid input', 'VALIDATION_ERROR', error);
      return;
    }
    console.error('Submit session error:', error);
    sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
  }
}
