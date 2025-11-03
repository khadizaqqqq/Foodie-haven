import express from 'express';
import { addFoodToCart, getCart, removeFoodFromCart } from '../cart/cartController';
import { profileInfo } from '../auth/auth.controller';
import { createOrder, getOrdersForUser, updateOrderPayment, addFoodReview, getFoodReviews } from '../order/orderController';
import { OtpService } from '../otp/otp.service';
import { sendConfirmationEmail } from '../order/orderEmailController';

const router = express.Router();

router.post('/add-to-cart', addFoodToCart);
router.get("/cart/list/:email", getCart);

// Remove a food item from the user's cart
router.delete("/cart/remove/:foodId/:email",removeFoodFromCart);

router.get('/profile/:email',  profileInfo )

// order
router.post('/order/create',  createOrder )
router.post('/order/update-payment',  updateOrderPayment )

router.get('/order/list/:email',  getOrdersForUser )

// Review routes
router.post('/review/add', addFoodReview);
router.get('/review/list/:foodId', getFoodReviews);


router.post('/order/send-confirmation-email', sendConfirmationEmail);
// OTP send route
router.post('/otp/send', async (req, res) => {
    try {
      const { email } = req.body;
      if (!email) return res.status(400).json({ success: false, message: 'Email required' });
      await OtpService.generateOtp(email);
      res.json({ success: true, message: 'OTP sent to email' });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  });
  
  // OTP verify route
  router.post('/otp/verify', async (req, res) => {
    try {
      const { email, otp } = req.body;
      if (!email || !otp) return res.status(400).json({ success: false, message: 'Email and OTP required' });
      await OtpService.verifyOtp(email, otp);
      res.json({ success: true, message: 'OTP verified' });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  });
  

export const UserRoute = router;