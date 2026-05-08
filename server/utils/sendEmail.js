import nodemailer from 'nodemailer';

/**
 * Create nodemailer transporter
 */
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

/**
 * Send email utility
 * @param {object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.html - Email HTML content
 */
export const sendEmail = async ({ to, subject, html }) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `Nexcart <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent to ${to}`);
  } catch (error) {
    console.error(`❌ Email send failed: ${error.message}`);
    throw new Error('Failed to send email');
  }
};

/**
 * Send welcome email to new user
 */
export const sendWelcomeEmail = async (user) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">Welcome to Nexcart! 🎉</h2>
      <p>Hi ${user.name},</p>
      <p>Thank you for joining Nexcart, your trusted multi-vendor marketplace.</p>
      <p>You can now browse thousands of products from verified sellers and enjoy a seamless shopping experience.</p>
      <p>Happy shopping!</p>
      <hr style="border: 1px solid #E5E7EB; margin: 20px 0;">
      <p style="color: #6B7280; font-size: 12px;">
        If you have any questions, feel free to contact our support team.
      </p>
    </div>
  `;

  await sendEmail({
    to: user.email,
    subject: 'Welcome to Nexcart!',
    html,
  });
};

/**
 * Send order confirmation email to buyer
 */
export const sendOrderConfirmationEmail = async (order, user) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">Order Confirmation</h2>
      <p>Hi ${user.name},</p>
      <p>Thank you for your order! Your order has been confirmed.</p>
      <div style="background: #F3F4F6; padding: 15px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Order ID:</strong> ${order._id}</p>
        <p><strong>Total Amount:</strong> $${order.totalAmount.toFixed(2)}</p>
        <p><strong>Payment Status:</strong> ${order.paymentStatus}</p>
        <p><strong>Order Status:</strong> ${order.status}</p>
      </div>
      <p>You can track your order status in your account dashboard.</p>
      <p>Thank you for shopping with Nexcart!</p>
    </div>
  `;

  await sendEmail({
    to: user.email,
    subject: `Order Confirmation - ${order._id}`,
    html,
  });
};

/**
 * Send new order notification to seller
 */
export const sendNewOrderNotificationToSeller = async (seller, order, items) => {
  const itemsList = items
    .map(
      (item) =>
        `<li>${item.product.name} - Quantity: ${item.quantity} - $${item.price.toFixed(2)}</li>`
    )
    .join('');

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">New Order Received! 🎉</h2>
      <p>Hi ${seller.name},</p>
      <p>You have received a new order:</p>
      <div style="background: #F3F4F6; padding: 15px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Order ID:</strong> ${order._id}</p>
        <p><strong>Items:</strong></p>
        <ul>${itemsList}</ul>
      </div>
      <p>Please log in to your seller dashboard to manage this order.</p>
    </div>
  `;

  await sendEmail({
    to: seller.email,
    subject: `New Order - ${order._id}`,
    html,
  });
};

/**
 * Send seller approval email
 */
export const sendSellerApprovalEmail = async (seller) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #10B981;">Seller Application Approved! ✅</h2>
      <p>Hi ${seller.name},</p>
      <p>Congratulations! Your seller application has been approved.</p>
      <p>You can now start listing your products and selling on Nexcart.</p>
      <p>Log in to your seller dashboard to get started.</p>
      <p>Welcome to the Nexcart seller community!</p>
    </div>
  `;

  await sendEmail({
    to: seller.email,
    subject: 'Seller Application Approved - Nexcart',
    html,
  });
};

/**
 * Send seller rejection email
 */
export const sendSellerRejectionEmail = async (seller, reason = '') => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #EF4444;">Seller Application Update</h2>
      <p>Hi ${seller.name},</p>
      <p>Thank you for your interest in becoming a seller on Nexcart.</p>
      <p>Unfortunately, we are unable to approve your application at this time.</p>
      ${reason ? `<p><strong>Reason:</strong> ${reason}</p>` : ''}
      <p>If you have any questions, please contact our support team.</p>
    </div>
  `;

  await sendEmail({
    to: seller.email,
    subject: 'Seller Application Status - Nexcart',
    html,
  });
};
