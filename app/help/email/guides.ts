// Own-wording setup guides for the Email Hosting product (WHMCS product 114).
// Linked from the client-area service page "Need help?" box.

export const SETTINGS = {
  imapHost: "imap.stackmail.com",
  imapPort: "993",
  imapSecurity: "SSL/TLS",
  smtpHost: "smtp.stackmail.com",
  smtpPort: "587",
  smtpSecurity: "STARTTLS",
};

export type Guide = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  steps: string[];
  tips: string[];
  showSettings: boolean;
};

export const GUIDES: Guide[] = [
  {
    slug: "outlook",
    title: "Set up your email in Outlook",
    short: "Add your Webhosting NZ mailbox to Outlook on Windows or Mac.",
    intro:
      "Outlook can usually find the settings by itself. If it asks for them, or the automatic setup fails, use the manual steps below.",
    steps: [
      "Open Outlook and choose File, then Add Account (on a Mac: Outlook menu, Settings, Accounts, then the + button).",
      "Type your full email address, for example you@yourdomain.co.nz, and click Connect.",
      "If Outlook finds the account, enter your mailbox password and you are done. If it asks which type of account you have, choose IMAP.",
      "If it does not find the account, choose the advanced or manual option instead, then pick IMAP.",
      "Enter the incoming and outgoing server details from the table on this page. Your username is always your full email address.",
      "Enter your mailbox password, click Connect, and wait for Outlook to run its test. Your folders appear in a minute or two.",
      "Send yourself a test message to check that sending works, then reply from another address to check receiving.",
    ],
    tips: [
      "If Outlook keeps asking for a password, the password is probably mistyped. You can set a new one any time from the Mailboxes tab in your client area.",
      "Outlook may suggest POP. Choose IMAP so your mail stays in sync across your phone, laptop and webmail.",
    ],
    showSettings: true,
  },
  {
    slug: "iphone",
    title: "Set up your email on an iPhone or iPad",
    short: "Add your mailbox to the Mail app on iOS.",
    intro:
      "This takes about two minutes. Have your email address and mailbox password ready, and make sure you are on Wi-Fi or mobile data.",
    steps: [
      "Open Settings, then Mail, then Accounts, then Add Account.",
      "Tap Other, then Add Mail Account.",
      "Fill in your name, your full email address, your mailbox password and a description (for example Work). Tap Next.",
      "Make sure IMAP is selected at the top of the next screen.",
      "Under Incoming Mail Server, enter the host name, your full email address as the user name, and your password.",
      "Under Outgoing Mail Server, enter the outgoing host name, your full email address as the user name, and your password. The values are in the table on this page.",
      "Tap Next. Your iPhone checks the settings, then asks what to sync. Leave Mail switched on and tap Save.",
      "Open the Mail app and send yourself a message to confirm everything works.",
    ],
    tips: [
      "If the iPhone says it cannot verify the server, check that the user name is your full address and not just the part before the @.",
      "To change the account later, go to Settings, Mail, Accounts, tap the account, then tap the account name at the top.",
    ],
    showSettings: true,
  },
  {
    slug: "thunderbird",
    title: "Set up your email in Thunderbird",
    short: "Add your mailbox to Mozilla Thunderbird.",
    intro:
      "Thunderbird is free and works the same on Windows, Mac and Linux. You need your email address and mailbox password.",
    steps: [
      "Open Thunderbird. On first launch the account wizard appears. Otherwise open the menu and choose Account Settings, then Account Actions, then Add Mail Account.",
      "Enter your name, your full email address and your mailbox password.",
      "Click Configure manually, so that you control the settings instead of relying on a guess.",
      "Set the incoming server to IMAP with the host name, port and security from the table on this page.",
      "Set the outgoing server with the outgoing host name, port and security from the same table.",
      "Set the authentication method to Normal password for both, and use your full email address as the user name.",
      "Click Re-test. When the settings are confirmed, click Done.",
      "Thunderbird downloads your folders. Send a test message to yourself to check that all is well.",
    ],
    tips: [
      "If Thunderbird offers an account name like you@yourdomain.co.nz as an automatic suggestion, it is fine to accept it and then check the values against the table.",
      "Add more mailboxes the same way. Each one has its own password.",
    ],
    showSettings: true,
  },
  {
    slug: "moving-your-old-email",
    title: "Move your old email to Webhosting NZ",
    short: "Bring your existing messages across without losing anything.",
    intro:
      "You can move your old mail yourself with any email app that supports IMAP. The idea is simple: connect your old mailbox and your new mailbox side by side, copy the folders across, then point your domain at the new service.",
    steps: [
      "Create the mailboxes you need first, in the Mailboxes tab of your client area. Use the same addresses you have today.",
      "Do not change your domain's mail records yet. While they are unchanged, new mail keeps arriving at your old provider.",
      "Add both your old mailbox and your new Webhosting NZ mailbox to one email app, such as Thunderbird or Outlook, as IMAP accounts. Use the Outlook or Thunderbird guide for the new one.",
      "In the app, select the folders of your old mailbox (Inbox, Sent, Archive and any others) and copy or drag them into the matching folders of the new mailbox. Big mailboxes take a while, so leave the app open until it finishes.",
      "Check a few older messages in the new mailbox to confirm they arrived complete, with attachments.",
      "Now change your domain's MX record to the value shown in the Email app setup tab of your client area. Mail starts arriving at the new service within a few hours, though some networks take longer.",
      "For the first few days, open your old mailbox now and then to catch anything that was sent before the change took effect, and copy it across.",
      "When you are happy, you can cancel the old service.",
    ],
    tips: [
      "If you manage your domain's DNS at Webhosting NZ and you are not sure how to change the MX record, open a support ticket and we will do it for you.",
      "Send a test message from a different address just after the change, to prove that new mail reaches the new mailbox.",
      "Keep the old service until you have checked that nothing is missing.",
    ],
    showSettings: false,
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}
