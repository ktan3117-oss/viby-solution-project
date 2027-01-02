// All server calls are in this one file. Right now they are a DEMO that runs in the
// browser, so you can test the pages without a backend. It is NOT secure.
// Replace each function body with a fetch() to your server. The server must create,
// email, expire and check the OTP. The browser must never know the real code.

export const OTP_LENGTH = 6;
export const RESEND_SECONDS = 30;
export const DEMO_OTP = '123456'; // set to '' when the backend is connected

const OTP_LIFE_MS = 5 * 60 * 1000;
const MAX_TRIES = 5;
let demo = null;

const wait = () => new Promise((resolve) => setTimeout(resolve, 500));

// Server: POST /api/auth/login  (check email + password + role, then email the OTP)
export async function signIn({ email, password, role }) {
  await wait();
  if (!email || !password || !role) throw new Error('Email or password is wrong.');
  demo = null;
  await sendOtp({ email });
}

// Server: POST /api/auth/signup  (check the email is new, store a hashed password, email the OTP)
export async function signUp({ email, password, role }) {
  await wait();
  if (!email || !password || !role) throw new Error('Fill in all the boxes.');
  demo = null;
  await sendOtp({ email });
}

// Server: POST /api/patients or /api/doctors, by details.role  (only for an email the server itself has marked as verified)
export async function saveDetails(details) {
  await wait();
  if (!details.email) throw new Error('Start sign up again.');
}

// Server: POST /api/auth/otp/send
export async function sendOtp({ email }) {
  await wait();
  demo = { email, expires: Date.now() + OTP_LIFE_MS, tries: 0 };
}

// Server: POST /api/auth/otp/verify
export async function verifyOtp({ email, otp, purpose }) {
  await wait();
  // after a page refresh the demo forgets the code it "sent", so start a new one
  if (!demo || demo.email !== email) demo = { email, expires: Date.now() + OTP_LIFE_MS, tries: 0 };
  if (Date.now() > demo.expires) throw new Error('This code has expired. Send a new one.');
  if (demo.tries >= MAX_TRIES) throw new Error('Too many wrong tries. Send a new code.');
  if (otp !== DEMO_OTP) {
    demo.tries += 1;
    const left = MAX_TRIES - demo.tries;
    throw new Error(left ? `Wrong code. ${left} ${left === 1 ? 'try' : 'tries'} left.` : 'Too many wrong tries. Send a new code.');
  }
  demo = null;
  // Server: for a reset, return a random one-time token that expires in a few minutes.
  if (purpose === 'reset') return { resetToken: 'demo-reset-token' };
  // Server: return needsDetails false for a user who has already filled in their details.
  return { needsDetails: purpose === 'signup' };
}

// Server: POST /api/auth/password/forgot
// Always answer the same way, so nobody can find out which emails have an account.
export async function requestPasswordReset({ email, role }) {
  await wait();
  if (!email || !role) throw new Error('Enter your email address.');
  demo = null;
  await sendOtp({ email });
}

// Server: POST /api/auth/password/reset
// Check the token belongs to this email and is unused, then store the new password hashed.
export async function resetPassword({ email, password, resetToken }) {
  await wait();
  if (!email || !password || !resetToken) throw new Error('Start the password reset again.');
}
