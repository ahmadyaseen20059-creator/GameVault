export const SESSION_COOKIE_NAME = "gamevault.sid";

const isProduction = process.env.NODE_ENV === "production";

// Used both when creating the cookie and when clearing it on logout
export const sessionCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax"
};
