# Admin Setup Guide

## Important: First User Setup

The first user to register in ClientIQ will automatically become the **admin** with full access to the dashboard.

### Steps to Create Admin Account

1. **Navigate to Login Page**
   - Go to `/login` in your browser
   - Or click on any admin-protected route (you'll be redirected to login)

2. **Sign Up**
   - Click "Don't have an account? Sign up"
   - Enter a username (letters, digits, and underscores only)
   - Enter a secure password
   - Click "Sign Up"

3. **Automatic Admin Assignment**
   - The system will automatically assign the "admin" role to the first user
   - You will be logged in immediately
   - You'll be redirected to the admin dashboard

4. **Access Dashboard**
   - After login, you can access the dashboard at `/admin`
   - View all client submissions
   - See AI-generated PRDs
   - Monitor submission statistics

### Admin Capabilities

As an admin, you can:
- ✅ View all client submissions
- ✅ Access detailed submission information
- ✅ Read AI-generated project requirements documents
- ✅ See submission statistics and trends
- ✅ Filter and search submissions (pagination included)

### Security Notes

- **Username Format**: Only letters, numbers, and underscores allowed
- **Email Verification**: Disabled for faster setup (username + password only)
- **Session Management**: Secure session handling via Supabase Auth
- **Password Reset**: Available through standard Supabase auth flows

### Subsequent Users

Any users who register after the first user will have the "user" role by default. In this version of ClientIQ, only the admin role has dashboard access. The "user" role is reserved for future features.

### Troubleshooting

**Problem**: Can't access admin dashboard after signup
- **Solution**: Make sure you were the first user to register. Check the database `profiles` table to verify your role is set to "admin"

**Problem**: Forgot admin password
- **Solution**: Use Supabase Auth password reset functionality or create a new admin user via Supabase dashboard

**Problem**: Need to change admin user
- **Solution**: Update the `role` field in the `profiles` table via Supabase dashboard

## Next Steps

After setting up your admin account:

1. **Configure OpenAI API Key** (Required for AI features)
   - Get your key from https://platform.openai.com/api-keys
   - Add it to Supabase secrets as `OPENAI_API_KEY`

2. **Test the Client Form**
   - Visit the landing page
   - Complete a test submission
   - Verify it appears in your admin dashboard

3. **Review AI-Generated PRD**
   - Check the quality of the AI-generated PRD
   - Adjust prompts in Edge Functions if needed

4. **Set Up Email Service** (Optional, for production)
   - Choose an email provider (Resend, SendGrid, etc.)
   - Update Edge Functions with email service API calls
   - Test email notifications

## Support

For technical issues or questions, refer to the main README.md file or check the Supabase logs for error details.
