import crypto from "node:crypto";
import { Router } from "express";
import bcrypt from "bcryptjs";
import {
  AccountStatus,
  LmsAccountStatus,
  MentorApprovalStatus,
  OtpPurpose,
  Role,
} from "@prisma/client";
import {
  activateAccountSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  loginSchema,
  refreshSchema,
  registerSchema,
  resetPasswordSchema,
  sendActivationOtpSchema,
  verifyActivationOtpSchema,
} from "@avigenx/shared";
import { prisma } from "../../config/prisma";
import { env } from "../../config/env";
import { authenticate } from "../../middleware/auth";
import { validateBody } from "../../middleware/validate";
import { authRateLimiter } from "../../middleware/rateLimit";
import {
  BadRequestError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
} from "../../utils/errors";
import {
  evaluateAndApplyEnrollmentRule,
  sendOtpForActivation,
  syncRegistrationSheetStatus,
} from "../../services/registration-pipeline.service";
import { sendEmailNotification } from "../../services/notification.service";
import { isMobileNotificationConfigured } from "../../services/mobile-notification.service";
import {
  generateRandomId,
  hashToken,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt";
import { sendSuccess } from "../../utils/response";

const router = Router();

function setAuthCookies(res: any, accessToken: string, refreshToken: string) {
  const cookieOpts = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: env.isProduction,
    path: "/",
  };
  res.cookie("avigenx_access_token", accessToken, {
    ...cookieOpts,
    maxAge: 15 * 60 * 1000,
  });
  res.cookie("avigenx_refresh_token", refreshToken, {
    ...cookieOpts,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function clearAuthCookies(res: any) {
  res.clearCookie("avigenx_access_token", { path: "/" });
  res.clearCookie("avigenx_refresh_token", { path: "/" });
}

async function issueSessionTokens(params: {
  user: { id: string; email: string; role: Role };
  familyId?: string;
  userAgent?: string;
  ipAddress?: string;
}) {
  const familyId = params.familyId || generateRandomId();
  const jti = generateRandomId();

  const accessToken = signAccessToken({
    sub: params.user.id,
    email: params.user.email,
    role: params.user.role,
  });

  const refreshToken = signRefreshToken({
    sub: params.user.id,
    familyId,
    jti,
  });

  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const record = await prisma.refreshToken.create({
    data: {
      userId: params.user.id,
      tokenHash: hashToken(refreshToken),
      familyId,
      expiresAt,
      userAgent: params.userAgent,
      ipAddress: params.ipAddress,
    },
  });

  return { accessToken, refreshToken, tokenRecordId: record.id };
}

router.post("/register", authRateLimiter, validateBody(registerSchema), async (req, res, next) => {
  try {
    const body = req.body;
    const normalizedEmail = String(body.email || "").trim().toLowerCase();
    const existing = await prisma.user.findFirst({
      where: { email: { equals: normalizedEmail, mode: "insensitive" } },
    });
    if (existing) {
      throw new ConflictError("An account with this email already exists");
    }

    if (body.role === "MENTOR") {
      const settings = await prisma.platformSetting.findUnique({ where: { id: "default" } });
      if (settings && !settings.allowMentorSignup) {
        throw new ForbiddenError("Mentor registration is currently closed by AVGOVA SOLUTIONS PRIVATE LIMITED");
      }
    }

    const passwordHash = await bcrypt.hash(body.password, 12);
    const isMentor = body.role === "MENTOR";

    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        passwordHash,
        fullName: body.fullName,
        phone: body.phone || null,
        role: isMentor ? Role.MENTOR : Role.STUDENT,
        status: isMentor ? AccountStatus.PENDING : AccountStatus.ACTIVE,
        ...(isMentor
          ? {
              mentorProfile: {
                create: {
                  headline: body.headline || null,
                  bio: body.bio || null,
                  expertise: body.expertise || [],
                  experienceYears: body.experienceYears || 0,
                  linkedinUrl: body.linkedinUrl || null,
                  approvalStatus: MentorApprovalStatus.PENDING,
                },
              },
            }
          : {
              studentProfile: {
                create: {},
              },
            }),
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        role: true,
        status: true,
        avatarUrl: true,
        mentorProfile: { select: { approvalStatus: true } },
      },
    });

    const { accessToken, refreshToken } = await issueSessionTokens({
      user,
      userAgent: req.headers["user-agent"],
      ipAddress: req.ip,
    });

    setAuthCookies(res, accessToken, refreshToken);

    return sendSuccess(
      res,
      {
        user: {
          ...user,
          mentorApprovalStatus: user.mentorProfile?.approvalStatus ?? null,
        },
        accessToken,
        refreshToken,
      },
      isMentor
        ? "Mentor application submitted. An AVGOVA administrator will review your profile."
        : "Welcome to AVGOVA LMS!",
      201,
    );
  } catch (err) {
    next(err);
  }
});

router.post("/login", authRateLimiter, validateBody(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const user = await prisma.user.findFirst({
      where: { email: { equals: normalizedEmail, mode: "insensitive" } },
      include: {
        mentorProfile: { select: { approvalStatus: true } },
      },
    });

    if (!user || !user.passwordHash) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedError("Invalid email or password");
    }

    if (user.status === AccountStatus.SUSPENDED) {
      throw new ForbiddenError("Your account has been suspended. Contact support@avgovasolutions.com");
    }
    if (user.status === AccountStatus.REJECTED) {
      throw new ForbiddenError("Your account application was not approved.");
    }
    if (user.role === Role.STUDENT && user.status === AccountStatus.PENDING) {
      throw new ForbiddenError(
        "Your student account is pending activation. Please complete activation using the link sent to your email.",
      );
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const { accessToken, refreshToken } = await issueSessionTokens({
      user,
      userAgent: req.headers["user-agent"],
      ipAddress: req.ip,
    });

    setAuthCookies(res, accessToken, refreshToken);

    return sendSuccess(
      res,
      {
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
          status: user.status,
          avatarUrl: user.avatarUrl,
          mustChangePassword: user.mustChangePassword,
          mentorApprovalStatus: user.mentorProfile?.approvalStatus ?? null,
        },
        accessToken,
        refreshToken,
      },
      "Signed in successfully",
    );
  } catch (err) {
    next(err);
  }
});

router.post(
  "/change-password",
  authenticate,
  authRateLimiter,
  validateBody(changePasswordSchema),
  async (req, res, next) => {
    try {
      const { currentPassword, newPassword } = req.body;
      const user = await prisma.user.findUnique({ where: { id: req.user!.id } });
      if (!user) throw new UnauthorizedError("User account no longer exists");

      const valid = await bcrypt.compare(currentPassword, user.passwordHash);
      if (!valid) {
        throw new BadRequestError("Current password is incorrect");
      }

      const passwordHash = await bcrypt.hash(newPassword, 12);
      await prisma.user.update({
        where: { id: user.id },
        data: {
          passwordHash,
          mustChangePassword: false,
          passwordChangedAt: new Date(),
        },
      });

      return sendSuccess(res, { changed: true }, "Password updated successfully");
    } catch (err) {
      next(err);
    }
  },
);

router.post(
  "/forgot-password",
  authRateLimiter,
  validateBody(forgotPasswordSchema),
  async (req, res, next) => {
    try {
      const { email } = req.body;
      const user = await prisma.user.findUnique({ where: { email } });

      // Always return success to prevent account enumeration.
      if (user && user.status === AccountStatus.ACTIVE) {
        const rawToken = crypto.randomBytes(32).toString("hex");
        await prisma.passwordResetToken.create({
          data: {
            userId: user.id,
            tokenHash: sha256Hex(rawToken),
            expiresAt: new Date(Date.now() + 60 * 60 * 1000),
          },
        });
        const resetUrl = `${env.webUrl.replace(/\/$/, "")}/reset-password?token=${rawToken}`;
        const emailResult = await sendEmailNotification({
          to: user.email,
          recipientName: user.fullName,
          subject: "Reset your AVGOVA LMS password",
          heading: "Password Reset Requested",
          body: `Hi ${user.fullName},<br/><br/>We received a request to reset the password for your AVGOVA LMS account (<strong>${user.email}</strong>).<br/><br/>Click the button below to choose a new password. This link is valid for <strong>1 hour</strong>.<br/><br/>If you did not request this, you can safely ignore this email — your password will remain unchanged.`,
          ctaLabel: "Reset Password",
          ctaUrl: resetUrl,
        });
        if (!emailResult.sent) {
          console.error(
            `[forgot-password] email not sent for user ${user.id}: provider=${emailResult.provider} reason=${emailResult.reason ?? "unknown"}`,
          );
        }
      }

      return sendSuccess(
        res,
        { sent: true },
        "If an account exists for this email, a password reset link has been sent.",
      );
    } catch (err) {
      next(err);
    }
  },
);

router.post(
  "/reset-password",
  authRateLimiter,
  validateBody(resetPasswordSchema),
  async (req, res, next) => {
    try {
      const { token, password } = req.body;
      const record = await prisma.passwordResetToken.findUnique({
        where: { tokenHash: sha256Hex(token) },
      });
      if (!record || record.usedAt || record.expiresAt < new Date()) {
        throw new BadRequestError("Invalid or expired password reset link");
      }

      const passwordHash = await bcrypt.hash(password, 12);
      await prisma.$transaction([
        prisma.user.update({
          where: { id: record.userId },
          data: {
            passwordHash,
            mustChangePassword: false,
            passwordChangedAt: new Date(),
          },
        }),
        prisma.passwordResetToken.update({
          where: { id: record.id },
          data: { usedAt: new Date() },
        }),
        prisma.refreshToken.deleteMany({ where: { userId: record.userId } }),
      ]);

      return sendSuccess(res, { reset: true }, "Password has been reset. Please sign in.");
    } catch (err) {
      next(err);
    }
  },
);

router.post("/refresh", validateBody(refreshSchema), async (req, res, next) => {
  try {
    const rawRefresh = req.body.refreshToken || req.cookies?.avigenx_refresh_token;
    if (!rawRefresh) {
      throw new UnauthorizedError("Refresh token missing");
    }

    let decoded;
    try {
      decoded = verifyRefreshToken(rawRefresh);
    } catch {
      throw new UnauthorizedError("Invalid or expired refresh token");
    }

    const tokenHash = hashToken(rawRefresh);
    const existing = await prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            fullName: true,
            role: true,
            status: true,
            avatarUrl: true,
            mustChangePassword: true,
            mentorProfile: { select: { approvalStatus: true } },
          },
        },
      },
    });

    if (!existing) {
      throw new UnauthorizedError("Refresh token not recognized");
    }

    // Reuse detection: revoke entire token family if already revoked
    if (existing.revokedAt) {
      await prisma.refreshToken.updateMany({
        where: { familyId: existing.familyId, revokedAt: null },
        data: { revokedAt: new Date() },
      });
      clearAuthCookies(res);
      throw new UnauthorizedError("Refresh token reuse detected; all sessions in family revoked");
    }

    if (existing.expiresAt < new Date()) {
      throw new UnauthorizedError("Refresh token expired");
    }

    if (existing.user.status === AccountStatus.SUSPENDED) {
      throw new ForbiddenError("Account suspended");
    }
    if (existing.user.status === AccountStatus.REJECTED) {
      throw new ForbiddenError("Account application was not approved");
    }
    if (existing.user.role === Role.STUDENT && existing.user.status === AccountStatus.PENDING) {
      throw new ForbiddenError("Student account is pending activation");
    }

    const nextTokens = await issueSessionTokens({
      user: existing.user,
      familyId: decoded.familyId,
      userAgent: req.headers["user-agent"],
      ipAddress: req.ip,
    });

    await prisma.refreshToken.update({
      where: { id: existing.id },
      data: {
        revokedAt: new Date(),
        replacedById: nextTokens.tokenRecordId,
      },
    });

    setAuthCookies(res, nextTokens.accessToken, nextTokens.refreshToken);

    return sendSuccess(res, {
      accessToken: nextTokens.accessToken,
      refreshToken: nextTokens.refreshToken,
      user: {
        id: existing.user.id,
        email: existing.user.email,
        fullName: existing.user.fullName,
        role: existing.user.role,
        status: existing.user.status,
        avatarUrl: existing.user.avatarUrl,
        mustChangePassword: existing.user.mustChangePassword,
        mentorApprovalStatus: existing.user.mentorProfile?.approvalStatus ?? null,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.post("/logout", async (req, res, next) => {
  try {
    const rawRefresh = req.body?.refreshToken || req.cookies?.avigenx_refresh_token;
    if (rawRefresh && typeof rawRefresh === "string") {
      await prisma.refreshToken.updateMany({
        where: { tokenHash: hashToken(rawRefresh), revokedAt: null },
        data: { revokedAt: new Date() },
      });
    }
    clearAuthCookies(res);
    return sendSuccess(res, { loggedOut: true }, "Logged out successfully");
  } catch (err) {
    next(err);
  }
});

// ============================================================================
// STUDENT ACCOUNT ACTIVATION & OTP VERIFICATION
// ============================================================================

function sha256Hex(v: string): string {
  return crypto.createHash("sha256").update(v).digest("hex");
}

function maskEmail(email: string): string {
  const [user, domain] = email.split("@");
  if (!user || !domain) return email;
  const visible = user.slice(0, Math.min(2, user.length));
  return `${visible}${"*".repeat(Math.max(2, user.length - visible.length))}@${domain}`;
}

function maskPhone(phone?: string | null): string | null {
  if (!phone) return null;
  if (phone.length <= 4) return "****";
  return `${"*".repeat(phone.length - 4)}${phone.slice(-4)}`;
}

router.get("/activation/:token", async (req, res, next) => {
  try {
    const rawToken = String(req.params.token || "").trim();
    if (!rawToken) throw new BadRequestError("Activation token is required");

    const record = await prisma.accountActivationToken.findUnique({
      where: { tokenHash: sha256Hex(rawToken) },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            fullName: true,
            studentCode: true,
            phone: true,
            status: true,
            emailVerifiedAt: true,
            phoneVerifiedAt: true,
          },
        },
        registration: {
          select: {
            id: true,
            studentCode: true,
            courseName: true,
            courseDuration: true,
            mobileNumber: true,
          },
        },
      },
    });

    if (!record) {
      throw new NotFoundError("Invalid activation link");
    }
    if (record.usedAt) {
      throw new BadRequestError("This activation link has already been used. Please sign in.");
    }
    if (record.expiresAt < new Date()) {
      throw new BadRequestError("This activation link has expired. Contact AVGOVA Support to resend.");
    }

    const mobileConfig = isMobileNotificationConfigured();
    const phone = record.registration?.mobileNumber || record.user.phone;

    return sendSuccess(res, {
      fullName: record.user.fullName,
      email: record.user.email,
      maskedEmail: maskEmail(record.user.email),
      maskedPhone: maskPhone(phone),
      hasMobile: Boolean(phone),
      mobileOtpAvailable: Boolean(phone && mobileConfig.configured),
      requireEmailOtp: env.requireEmailOtpOnActivation,
      requireMobileOtp: Boolean(
        env.requireMobileOtpOnActivation && phone && mobileConfig.configured,
      ),
      studentCode: record.user.studentCode || record.registration?.studentCode || null,
      courseName: record.registration?.courseName || null,
      courseDuration: record.registration?.courseDuration || null,
      expiresAt: record.expiresAt,
    });
  } catch (err) {
    next(err);
  }
});

router.post(
  "/otp/send",
  authRateLimiter,
  validateBody(sendActivationOtpSchema),
  async (req, res, next) => {
    try {
      const result = await sendOtpForActivation({
        rawToken: req.body.token,
        channel: req.body.channel,
      });
      return sendSuccess(
        res,
        result,
        result.sent
          ? `${req.body.channel} OTP sent successfully`
          : result.reason || "OTP delivery unavailable",
      );
    } catch (err: any) {
      if (err instanceof Error && err.message.includes("Invalid or expired")) {
        return next(new BadRequestError(err.message));
      }
      if (err instanceof Error && err.message.includes("No mobile number")) {
        return next(new BadRequestError(err.message));
      }
      next(err);
    }
  },
);

router.post(
  "/otp/verify",
  authRateLimiter,
  validateBody(verifyActivationOtpSchema),
  async (req, res, next) => {
    try {
      const tokenRecord = await prisma.accountActivationToken.findUnique({
        where: { tokenHash: sha256Hex(req.body.token) },
        include: { user: true },
      });
      if (!tokenRecord || tokenRecord.usedAt || tokenRecord.expiresAt < new Date()) {
        throw new BadRequestError("Invalid or expired activation token");
      }

      const purpose =
        req.body.channel === "EMAIL"
          ? OtpPurpose.EMAIL_ACTIVATION
          : OtpPurpose.MOBILE_ACTIVATION;

      const latestOtp = await prisma.otpVerification.findFirst({
        where: {
          userId: tokenRecord.userId,
          purpose,
          verifiedAt: null,
          expiresAt: { gte: new Date() },
        },
        orderBy: { createdAt: "desc" },
      });

      if (!latestOtp) {
        throw new BadRequestError("No active OTP found. Please request a new OTP.");
      }
      if (latestOtp.attempts >= 5) {
        throw new BadRequestError("Maximum OTP attempts exceeded. Request a new OTP.");
      }

      if (latestOtp.codeHash !== sha256Hex(req.body.otp)) {
        await prisma.otpVerification.update({
          where: { id: latestOtp.id },
          data: { attempts: latestOtp.attempts + 1 },
        });
        throw new BadRequestError("Incorrect OTP code");
      }

      await prisma.otpVerification.update({
        where: { id: latestOtp.id },
        data: { verifiedAt: new Date() },
      });

      return sendSuccess(res, { verified: true, channel: req.body.channel }, "OTP verified");
    } catch (err) {
      next(err);
    }
  },
);

router.post(
  "/activate",
  authRateLimiter,
  validateBody(activateAccountSchema),
  async (req, res, next) => {
    try {
      const { token, password, emailOtp, mobileOtp } = req.body;
      const tokenRecord = await prisma.accountActivationToken.findUnique({
        where: { tokenHash: sha256Hex(token) },
        include: {
          user: { include: { mentorProfile: { select: { approvalStatus: true } } } },
          registration: true,
        },
      });

      if (!tokenRecord) {
        throw new NotFoundError("Invalid activation token");
      }
      if (tokenRecord.usedAt) {
        throw new BadRequestError("This account has already been activated. Please sign in.");
      }
      if (tokenRecord.expiresAt < new Date()) {
        throw new BadRequestError("Activation token has expired.");
      }

      // Verify Email OTP if required
      if (env.requireEmailOtpOnActivation) {
        const alreadyVerified = await prisma.otpVerification.findFirst({
          where: {
            userId: tokenRecord.userId,
            purpose: OtpPurpose.EMAIL_ACTIVATION,
            verifiedAt: { not: null },
            expiresAt: { gte: new Date(Date.now() - 30 * 60 * 1000) },
          },
          orderBy: { verifiedAt: "desc" },
        });

        if (!alreadyVerified) {
          if (!emailOtp) {
            throw new BadRequestError("6-digit Email OTP is required to activate your account.");
          }
          const latestEmailOtp = await prisma.otpVerification.findFirst({
            where: {
              userId: tokenRecord.userId,
              purpose: OtpPurpose.EMAIL_ACTIVATION,
              verifiedAt: null,
              expiresAt: { gte: new Date() },
            },
            orderBy: { createdAt: "desc" },
          });
          if (!latestEmailOtp) {
            throw new BadRequestError("Email OTP expired. Please request a new OTP.");
          }
          if (latestEmailOtp.attempts >= 5) {
            throw new BadRequestError("Maximum email OTP attempts exceeded. Request a new OTP.");
          }
          if (latestEmailOtp.codeHash !== sha256Hex(emailOtp)) {
            await prisma.otpVerification.update({
              where: { id: latestEmailOtp.id },
              data: { attempts: latestEmailOtp.attempts + 1 },
            });
            throw new BadRequestError("Invalid Email OTP.");
          }
          await prisma.otpVerification.update({
            where: { id: latestEmailOtp.id },
            data: { verifiedAt: new Date() },
          });
        }
      }

      // Verify Mobile OTP if configured and required
      const mobileConfig = isMobileNotificationConfigured();
      const phone = tokenRecord.registration?.mobileNumber || tokenRecord.user.phone;
      let mobileVerified = false;
      if (env.requireMobileOtpOnActivation && phone && mobileConfig.configured) {
        const verifiedMob = await prisma.otpVerification.findFirst({
          where: {
            userId: tokenRecord.userId,
            purpose: OtpPurpose.MOBILE_ACTIVATION,
            verifiedAt: { not: null },
            expiresAt: { gte: new Date(Date.now() - 30 * 60 * 1000) },
          },
        });
        if (!verifiedMob) {
          if (!mobileOtp) {
            throw new BadRequestError("6-digit Mobile OTP is required.");
          }
          const latestMobOtp = await prisma.otpVerification.findFirst({
            where: {
              userId: tokenRecord.userId,
              purpose: OtpPurpose.MOBILE_ACTIVATION,
              verifiedAt: null,
              expiresAt: { gte: new Date() },
            },
            orderBy: { createdAt: "desc" },
          });
          if (!latestMobOtp || latestMobOtp.codeHash !== sha256Hex(mobileOtp)) {
            throw new BadRequestError("Invalid or expired Mobile OTP.");
          }
          await prisma.otpVerification.update({
            where: { id: latestMobOtp.id },
            data: { verifiedAt: new Date() },
          });
        }
        mobileVerified = true;
      }

      const passwordHash = await bcrypt.hash(password, 12);

      const updatedUser = await prisma.user.update({
        where: { id: tokenRecord.userId },
        data: {
          passwordHash,
          status: AccountStatus.ACTIVE,
          mustChangePassword: false,
          passwordChangedAt: new Date(),
          emailVerifiedAt: new Date(),
          ...(mobileVerified ? { phoneVerifiedAt: new Date() } : {}),
        },
        select: {
          id: true,
          email: true,
          fullName: true,
          studentCode: true,
          role: true,
          status: true,
          avatarUrl: true,
          mustChangePassword: true,
          mentorProfile: { select: { approvalStatus: true } },
        },
      });

      await prisma.accountActivationToken.update({
        where: { id: tokenRecord.id },
        data: { usedAt: new Date() },
      });

      if (tokenRecord.registrationId) {
        await prisma.studentRegistration.update({
          where: { id: tokenRecord.registrationId },
          data: { lmsAccountStatus: LmsAccountStatus.ACTIVE },
        });
        await evaluateAndApplyEnrollmentRule(tokenRecord.registrationId).catch(() => undefined);
        await syncRegistrationSheetStatus(tokenRecord.registrationId).catch(() => undefined);
      }

      const { accessToken, refreshToken } = await issueSessionTokens({
        user: updatedUser,
        userAgent: req.headers["user-agent"],
        ipAddress: req.ip,
      });

      setAuthCookies(res, accessToken, refreshToken);

      return sendSuccess(
        res,
        {
          user: {
            ...updatedUser,
            mentorApprovalStatus: updatedUser.mentorProfile?.approvalStatus ?? null,
          },
          accessToken,
          refreshToken,
        },
        "LMS account activated successfully! Welcome to AVGOVA SOLUTIONS PRIVATE LIMITED.",
      );
    } catch (err) {
      next(err);
    }
  },
);

export default router;
