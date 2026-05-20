<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/72c4f719-0227-4df4-bfa6-57f0ca5f8c8f

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Authentication & Roles

The application uses a role-based access control (RBAC) system with two roles: `admin` and `user`.

- **Admin**: Has access to the Dashboard, Applications, and Repayments.
- **User**: Has access only to Applications.

### Mock Accounts

You can use the following mock accounts to test the application:

| Role | Email | Password |
| :--- | :--- | :--- |
| **admin** | `admin@lend2friend.eco` | `123456` |
| **user** | `jdoe@gmail.com` | `123456` |
| **user** | `francisk@gmail.com` | `123456` |

## Features Added

### Personal Verification Page (Step 1)
The application portal now includes a comprehensive, responsive **Personal Verification Form** as part of Step 1 in the multi-step verification process.

- **Responsive Layout**: Designed to be completely mobile-friendly with flexible grids.
- **Frontend Validation**: Robust inline validation ensures that:
  - Required fields are filled out.
  - Email addresses use a valid format.
  - Phone numbers are validated (allowing country code selectors, including +972 IL).
- **Secure Data Handling**: Form values are tied closely to React state to ensure data sanitization before submission.
- **Document Upload integration**: The existing drag-and-drop document uploader works alongside the form to associate identification documents securely with the verification session.
