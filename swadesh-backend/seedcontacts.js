require('dotenv').config();
const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    name:    { type: String, required: true, trim: true },
    email:   { type: String, required: true, lowercase: true, match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'] },
    subject: { type: String, default: 'General Inquiry' },
    message: { type: String, required: true },
    status:  { type: String, enum: ['Unread', 'Read', 'Replied'], default: 'Unread' },
  },
  { timestamps: true }
);

const Contact = mongoose.model('Contact', contactSchema);

const CONTACTS_RAW = [
  { name: 'Aarav Sharma',    email: 'aarav.sharma@gmail.com',    subject: 'Order Not Delivered',         message: 'My order #SWD123456 was supposed to arrive 2 hours ago but I have received nothing.',          status: 'Replied' },
  { name: 'Priya Mehta',     email: 'priya.mehta@gmail.com',     subject: 'Wrong Items in Order',        message: 'I ordered a Smash Burger but received Pad Thai instead. Kindly look into this.',              status: 'Read'    },
  { name: 'Rohan Nair',      email: 'rohan.nair@outlook.com',    subject: 'Promo Code Not Applied',      message: 'I used promo code SAVE10 at checkout but the discount was not reflected in my final bill.',   status: 'Unread'  },
  { name: 'Sneha Reddy',     email: 'sneha.reddy@yahoo.com',     subject: 'Payment Deducted but Cancelled', message: 'My UPI payment of Rs 620 was deducted but my order shows as Cancelled.',                 status: 'Replied' },
  { name: 'Karan Joshi',     email: 'karan.joshi@gmail.com',     subject: 'App Login Issue',             message: 'I am unable to log in. It keeps saying incorrect password even after resetting.',            status: 'Read'    },
  { name: 'Meera Patel',     email: 'meera.patel@gmail.com',     subject: 'General Inquiry',             message: 'Do you have vegetarian-only restaurant options available in Bandra?',                        status: 'Unread'  },
  { name: 'Arjun Verma',     email: 'arjun.verma@hotmail.com',   subject: 'Delivery Partner Was Rude',  message: 'The delivery executive was very unprofessional. I would like to file a complaint.',           status: 'Unread'  },
  { name: 'Divya Iyer',      email: 'divya.iyer@gmail.com',      subject: 'Request for GST Invoice',    message: 'I need a GST invoice for my order placed on 15th July. Order ID: SWD789012.',                status: 'Replied' },
  { name: 'Vikram Singh',    email: 'vikram.singh@gmail.com',    subject: 'Food Quality Complaint',     message: 'The Biryani from Paradise arrived cold and the rice was undercooked. Very disappointing.',    status: 'Read'    },
  { name: 'Ananya Kulkarni', email: 'ananya.kulkarni@gmail.com', subject: 'Suggest a Feature',          message: 'It would be great if you could add a schedule order feature for planning meals in advance.',  status: 'Unread'  },
  { name: 'Rahul Bose',      email: 'rahul.bose@gmail.com',      subject: 'Account Deletion Request',   message: 'I would like to permanently delete my account and all associated data.',                      status: 'Unread'  },
  { name: 'Nisha Kapoor',    email: 'nisha.kapoor@gmail.com',    subject: 'Referral Bonus Not Credited',message: 'I referred my friend using my referral code but the bonus was never credited to my wallet.',  status: 'Replied' },
  { name: 'Siddharth Rao',   email: 'siddharth.rao@outlook.com', subject: 'Partnership Inquiry',        message: 'I run a cloud kitchen in Koramangala and would like to list my restaurant on Swad.',         status: 'Read'    },
  { name: 'Pooja Desai',     email: 'pooja.desai@yahoo.com',     subject: 'General Inquiry',            message: 'What are your customer support working hours? I tried calling but no one picked up.',         status: 'Unread'  },
  { name: 'Amit Gupta',      email: 'amit.gupta@gmail.com',      subject: 'Order Tracking Not Updating',message: 'My order has been showing Preparing for the last 90 minutes. Tracking is not updating.',     status: 'Unread'  },
];

async function seed() {
  const MONGO_URI = process.env.MONGO_URI;
  if (!MONGO_URI) { console.error('Set MONGO_URI in .env'); process.exit(1); }
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');
  await Contact.deleteMany({});
  console.log('Cleared existing contacts');
  const inserted = await Contact.insertMany(CONTACTS_RAW);
  console.log('Inserted ' + inserted.length + ' contacts');
  console.log('Unread: ' + inserted.filter(c => c.status === 'Unread').length);
  console.log('Read: '   + inserted.filter(c => c.status === 'Read').length);
  console.log('Replied: '+ inserted.filter(c => c.status === 'Replied').length);
  await mongoose.disconnect();
}

seed().catch(err => { console.error('Seed error:', err); process.exit(1); });
