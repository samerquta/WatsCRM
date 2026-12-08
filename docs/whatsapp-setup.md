# WhatsApp Business API setup

WatsCRM connects directly to the official **Meta WhatsApp Cloud API**.

## 1. Create a Meta App

1. Open [Meta for Developers](https://developers.facebook.com/) and create a **Business** app.
2. Add the **WhatsApp** product to the app.
3. Under **App Settings → Basic**, copy:
   - **App Secret** → set as `META_APP_SECRET` in your environment. Every inbound webhook POST is verified with HMAC-SHA256 using this secret.
   - **App ID** → set as `META_APP_ID` (optional, required if you submit message templates with an image header).

## 2. Generate a permanent System User access token

Temporary tokens from the WhatsApp API Setup page expire after 24 hours. For production, create a permanent token:

1. Open **Meta Business Settings → Users → System Users**.
2. Create an Admin System User (or reuse an existing one).
3. Click **Add Assets → WhatsApp Accounts**, select your WhatsApp Business Account (WABA), and grant full control.
4. Click **Generate New Token**, select your Meta App, and grant:
   - `whatsapp_business_management`
   - `whatsapp_business_messaging`
5. Copy the generated token.

## 3. Collect your WhatsApp IDs

In **Meta App Dashboard → WhatsApp → API Setup**, copy:

- **Phone Number ID** (numeric ID — not the `+1...` phone number itself)
- **WhatsApp Business Account ID (WABA ID)** (numeric ID)

For production numbers, also ensure you know the 6-digit **Two-Step Verification PIN** configured in **WhatsApp Manager → Phone numbers → Two-step verification**.

## 4. Save credentials in WatsCRM

1. Sign in to WatsCRM as an `owner` or `admin`.
2. Open **Settings → WhatsApp connection**.
3. Enter:
   - **Phone Number ID**
   - **WhatsApp Business Account ID (WABA ID)**
   - **Permanent Access Token** (stored AES-256-GCM encrypted using `ENCRYPTION_KEY`)
   - **Webhook Verify Token** (any random secret string you choose)
   - **Two-Step Verification PIN** (required for production numbers so WatsCRM can call `POST /{phone_number_id}/register`; leave blank for Meta test numbers)
4. Click **Save Configuration**.

On save, WatsCRM validates the IDs, verifies the phone number belongs to the WABA, registers the number (when a PIN is provided), and subscribes the WABA to your Meta App.

## 5. Configure the Meta Webhook

1. In **Meta App Dashboard → WhatsApp → Configuration**, click **Edit** under **Webhook**.
2. Set:
   - **Callback URL:** `https://<your-domain>/api/whatsapp/webhook`
   - **Verify token:** the exact same verify token you saved in WatsCRM
3. Click **Verify and save**.
4. Under **Webhook fields**, subscribe to:
   - `messages` (required for inbound messages and delivery/read receipts)
   - `message_template_status_update`, `message_template_quality_update`, and `template_category_update` (recommended so template approvals and quality changes sync automatically)

## 6. Verify everything works

In **Settings → WhatsApp connection**:

- Click **Test API Connection** to verify token validity and WABA app subscription.
- Click **Verify with Meta** for a detailed breakdown (`phone_metadata_ok`, `waba_subscribed_to_app`, `locally_marked_registered`).
- Send a WhatsApp message to your connected number and confirm it appears in **Inbox**.

## Related guides

- [WhatsApp connection troubleshooting](./whatsapp-connection-troubleshooting.md) — exact explanations for Meta error codes and trace IDs
- [Multi-WABA deployments](./multi-waba.md) — connecting multiple WhatsApp Business Accounts on one deployment
