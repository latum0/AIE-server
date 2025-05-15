// config/passport.js
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

// A dummy User model replacement.
// In a real application, you would use a database model here.
const users = []; // This is just for demonstration; replace with your DB logic.

// Configure the Google Strategy
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      // The callback URL should match the one in your Google API Console.
      callbackURL: "/api/auth/google/callback",
    },
    // Verify callback function
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Here, you would look up the user in your database.
        // For demo purposes, we'll check the dummy array.
        let user = users.find((user) => user.googleId === profile.id);

        if (!user) {
          // Create a new user if one doesn't exist
          user = {
            id: users.length + 1,
            googleId: profile.id,
            displayName: profile.displayName,
            email: profile.emails[0].value, // Make sure to request the "email" scope.
          };
          users.push(user);
        }
        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

// Serialize the user to store only the user id in session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize the user based on the id stored in session
passport.deserializeUser((id, done) => {
  // Find the user from our dummy array.
  // Replace this with a query to your database.
  const user = users.find((user) => user.id === id);
  done(null, user);
});

export default passport;
