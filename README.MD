

**gmail-placement-telegram-notifier**

---

### 📁 Folder Structure

```
gmail-placement-telegram-notifier/
├── Code.gs
└── README.md
```

---

### 📄 `Code.gs`

(Your given script goes here as-is — you can just paste it into this file.)

---

### 🧾 `README.md`

Here’s a detailed README for your repo:

---

````markdown
# 📬 Gmail Placement Telegram Notifier

This Google Apps Script automatically forwards new **placement-related emails** from Gmail to a **Telegram channel or group**, ensuring you never miss important opportunities.

---

## 🚀 Features
- Automatically detects new Gmail emails labeled `placement`
- Sends formatted Telegram notifications (via Bot API)
- Prevents duplicate forwards using a `ForwardedToTelegram` label
- Efficiently filters only new (recent) and unforwarded emails
- Includes helper functions for testing and resetting labels

---

## ⚙️ Setup Instructions

### 1. Create a Telegram Bot
1. Open Telegram and search for **@BotFather**
2. Send `/newbot` and follow instructions
3. Copy the **Bot Token** (example: `123456789:ABCDefGhiJKLmnopQRS`)
4. Add the bot to your Telegram **channel or group**
5. Get the **chat ID** using:
   - https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates

---

### 2. Create a Google Apps Script
1. Go to [https://script.google.com/](https://script.google.com/)
2. Create a **new project**
3. Paste the contents of `Code.gs` into the editor
4. Replace the following placeholders in the code:
   ```js
   var telegramUrl = "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/sendMessage";
   var chatId = "<YOUR_CHAT_ID>";
````

5. Click **Deploy → New Deployment → Add Trigger**
6. Set it to:

   * Function: `checkPlacementMails`
   * Event: **Time-driven**
   * Frequency: Every 10 minutes (recommended)

---

### 🏷️ Gmail Labels Used

| Label Name            | Purpose                                      |
| --------------------- | -------------------------------------------- |
| `placement`           | Emails to monitor for forwarding             |
| `ForwardedToTelegram` | Added after successful Telegram notification |

> If these labels don’t exist, the script will automatically create them.

---

### 🧪 Testing

You can manually test it by running:

```js
testPlacementCheck();
```

Check the **Execution Logs** in Google Apps Script for output.

---

### 🔄 Resetting Forwarded Emails

To re-test previously forwarded emails, run:

```js
resetForwardedLabels();
```

This removes the `ForwardedToTelegram` label from the last 50 threads.

---

### 🛡️ Permissions Required

When running for the first time, Google will ask for the following permissions:

* Read Gmail messages and labels
* Send HTTP requests (to Telegram)
* Manage Gmail labels

---

### 📸 Example Telegram Notification

```
🚨 NEW PLACEMENT EMAIL! 🚨

📩 From: placement@company.com

📌 Subject: New Internship Drive - Google

🕒 Received: 19 Oct 2025, 10:32 AM

📝 Content:
We are excited to announce that Google is hiring...
```

---

### 🧑‍💻 Author

**Vedant Singh**
📍 PES University
💻 Developer & AI/ML Enthusiast

---

### 🪪 License

This project is licensed under the **MIT License** — free to use and modify.

---

### ⭐ Support

If you found this helpful, consider giving this repo a ⭐ on GitHub!

```

---

Would you like me to **generate the actual GitHub repository with this structure** (so you can directly push it via a `.zip` file or `git clone`)?  
If yes, I can bundle it as a ready-to-upload `.zip`.
```
