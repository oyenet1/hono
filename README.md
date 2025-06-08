# Wakalor

To install dependencies:

```sh
bun install
```

To run:

```sh
bun run dev
```

Open http://localhost:3000

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```properties
DATABASE_URL="mysql://root:@localhost:3306/test"
DB_CONNECTION="mysql"
DB_HOST=""
DB_PORT=3306
DB_DATABASE="myroomstatus"
DB_USERNAME=""
DB_PASSWORD=""

APP_NAME="Wakalor"
PORT=3003
JWT_SECRET="Wakalor"
REDIS_URL=redis://redis:6379
# REDIS_HOST="127.0.0.1"
REDIS_PORT=6379
REDIS_PASSWORD=""

# Email Configuration
MAIL_DRIVER=""
SMTP_HOST=""
SMTP_PORT=465
SMTP_SECURE=true
EMAIL_FROM=""
SMTP_USER=""
SMTP_PASSWORD=""
APP_URL=""

# OAuth Configuration
GOOGLE_CLIENT_ID=your_google_client_id
FB_APP_ID=your_facebook_app_id
FB_APP_SECRET=your_facebook_app_secret
APPLE_CLIENT_ID=your_apple_service_id

# Cloudinary Configuration
CLOUDINARY_URL=
CLOUDINARY_UPLOAD_PRESET=
CLOUDINARY_NOTIFICATION_URL=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```
