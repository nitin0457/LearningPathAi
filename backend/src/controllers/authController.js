import User from '../models/User.js';
import { signToken } from '../utils/token.js';
import { getFirebaseAdminAuth } from '../config/firebaseAdmin.js';

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    emailVerified: user.emailVerified,
    authProvider: user.authProvider,
  };
}

export async function firebaseAuth(req, res) {
  try {
    const adminAuth = getFirebaseAdminAuth();

    if (!adminAuth) {
      return res.status(503).json({
        message:
          'Firebase server authentication is not configured.',
      });
    }

    const idToken = String(req.body?.idToken || '').trim();

    if (!idToken) {
      return res.status(400).json({
        message: 'Firebase ID token is required',
      });
    }

    // ---------------------------------
    // VERIFY FIREBASE TOKEN
    // ---------------------------------

    const decoded = await adminAuth.verifyIdToken(idToken);

    const email = String(decoded.email || '')
      .trim()
      .toLowerCase();

    if (!email) {
      return res.status(401).json({
        message: 'Firebase account email is unavailable',
      });
    }

    // ---------------------------------
    // DETERMINE PROVIDER
    // ---------------------------------

    const firebaseProvider =
      decoded.firebase?.sign_in_provider || '';

    const provider =
      firebaseProvider === 'google.com' ||
      firebaseProvider === 'google'
        ? 'google'
        : 'email';

    // ---------------------------------
    // EMAIL VERIFICATION
    // ---------------------------------

    if (
      provider === 'email' &&
      decoded.email_verified !== true &&
      !req.body?.syncOnly
    ) {
      return res.status(403).json({
        message: 'Please verify your email before logging in.',
        requiresVerification: true,
        email,
      });
    }

    // ---------------------------------
    // ALWAYS GENERATE VALID NAME
    // ---------------------------------

    const nameFromRequest = String(
      req.body?.name || ''
    ).trim();

    const nameFromFirebase = String(
      decoded.name || ''
    ).trim();

    const nameFromEmail = email
      .split('@')[0]
      .trim();

    const finalName =
      nameFromRequest ||
      nameFromFirebase ||
      nameFromEmail ||
      'User';

    console.log('Firebase user data:', {
      uid: decoded.uid,
      email,
      provider,
      firebaseName: decoded.name,
      requestName: req.body?.name,
      finalName,
    });

    // ---------------------------------
    // FIND EXISTING USER
    // ---------------------------------

    let user = await User.findOne({
      $or: [
        { firebaseUid: decoded.uid },
        { email },
      ],
    });

    // ---------------------------------
    // CREATE USER
    // ---------------------------------

    if (!user) {
      console.log(
        'Creating new user:',
        email,
        finalName
      );

      user = new User({
        name: finalName,
        email,
        firebaseUid: decoded.uid,

        googleId:
          provider === 'google'
            ? decoded.firebase?.identities?.[
                'google.com'
              ]?.[0] || null
            : null,

        authProvider: provider,

        emailVerified:
          decoded.email_verified === true,
      });

      await user.save();

      console.log(
        'User created successfully:',
        user._id
      );
    }

    // ---------------------------------
    // UPDATE EXISTING USER
    // ---------------------------------

    else {
      console.log(
        'Existing user found:',
        user._id,
        'name:',
        user.name
      );

      user.firebaseUid = decoded.uid;

      if (provider === 'google') {
        user.googleId =
          decoded.firebase?.identities?.[
            'google.com'
          ]?.[0] || user.googleId;
      }

      // Always repair missing/empty name
      if (
        !user.name ||
        !String(user.name).trim()
      ) {
        user.name = finalName;
      }

      // If frontend provides name, use it
      if (nameFromRequest) {
        user.name = nameFromRequest;
      }

      // Final safety check
      if (
        !user.name ||
        !String(user.name).trim()
      ) {
        user.name = 'User';
      }

      user.authProvider = provider;

      user.emailVerified =
        decoded.email_verified === true;

      await user.save();

      console.log(
        'User updated successfully:',
        user._id,
        user.name
      );
    }

    // ---------------------------------
    // RETURN APPLICATION JWT
    // ---------------------------------

    return res.json({
      token: signToken(user._id),
      user: publicUser(user),
    });

  } catch (e) {
    console.error(
      'Firebase auth error:',
      e
    );

    return res.status(401).json({
      message:
        'Firebase authentication failed. Please try again.',
    });
  }
}

// ---------------------------------
// LEGACY ENDPOINTS
// ---------------------------------

export async function register(req, res) {
  return res.status(410).json({
    message:
      'Email registration is handled by Firebase Authentication. Please use the updated client.',
  });
}

export async function login(req, res) {
  return res.status(410).json({
    message:
      'Email login is handled by Firebase Authentication. Please use the updated client.',
  });
}

export async function verifyEmail(req, res) {
  return res.status(410).json({
    message:
      'Email verification is handled by Firebase Authentication.',
  });
}

export async function resendVerification(req, res) {
  return res.status(410).json({
    message:
      'Email verification is handled by Firebase Authentication.',
  });
}

export async function googleAuth(req, res) {
  return res.status(410).json({
    message:
      'Google authentication is handled by Firebase Authentication.',
  });
}