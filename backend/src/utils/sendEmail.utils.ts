import Mailgen from "mailgen"; //Generate Email
import nodemailer from "nodemailer"; //Send Email
import { fromEmailId } from "./constants/constants.js";

// Define email options
interface SendEmailOptions {
  toEmailId: string;
  subject: string;
  mailgenContent: Mailgen.Content;
}

// Validate environment variables
const MAILTRAP_HOST = process.env.MAILTRAP_HOST;
const MAILTRAP_PORT = Number(process.env.MAILTRAP_PORT);
const MAILTRAP_USERNAME = process.env.MAILTRAP_USERNAME;
const MAILTRAP_PASSWORD = process.env.MAILTRAP_PASSWORD;

if (!MAILTRAP_HOST || !MAILTRAP_PORT || !MAILTRAP_USERNAME || !MAILTRAP_PASSWORD) {
  throw new Error("Mailtrap environment variables are missing");
}

// Configure Nodemailer transporter for Mailtrap (testing)
const transporter = nodemailer.createTransport({
  host: MAILTRAP_HOST,
  port: MAILTRAP_PORT,
  auth: {
    user: MAILTRAP_USERNAME,
    pass: MAILTRAP_PASSWORD,
  },
});

const sendEmail = async (options: SendEmailOptions): Promise<void> => {
  // Configure Mailgen
  const emailGenerator = new Mailgen({
    theme: "default",
    product: {
      name: "FlowMind AI",
      link: "https://flowmindai.com",
    },
  });

  // Generate HTML and plain-text email content
  const emailHTML = emailGenerator.generate(options.mailgenContent);
  const emailText = emailGenerator.generatePlaintext(options.mailgenContent);

  // Prepare email details
  const emailInfo = {
    from: fromEmailId,
    to: options.toEmailId,
    subject: options.subject,
    text: emailText,
    html: emailHTML,
  };

  // Send email using Nodemailer
  try {
    await transporter.sendMail(emailInfo);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Error while sending email:", error);
    throw error;
  }
};

// Generate email content for email verification
const emailVerificationContent = (userName: string, verificationURL: string): Mailgen.Content => {
  const content: Mailgen.Content = {
    body: {
      name: userName,
      intro: "Welcome to our App! we are excited to have you on board",
      action: {
        instructions: "To verify your email please click on the following button",
        button: {
          color: "#22BC66",
          text: "Verify your Email",
          link: verificationURL,
        },
      },
      outro: "Need help, or have questions? Just reply to this email, we would love to help",
    },
  };
  return content;
};

// Generate email content for password reset
const passwordResetContent = (userName: string, resetURL: string): Mailgen.Content => {
  const content: Mailgen.Content = {
    body: {
      name: userName,
      intro: "We got a request to reset the password of your account",
      action: {
        instructions: "To reset your password click on the following button",
        button: {
          color: "#D29A28",
          text: "Reset your Password",
          link: resetURL,
        },
      },
      outro: "Need help, or have questions? Just reply to this email, we would love to help",
    },
  };
  return content;
};

export { sendEmail, passwordResetContent, emailVerificationContent };
