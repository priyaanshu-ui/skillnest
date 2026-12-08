require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Course = require('./models/Course');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await User.deleteMany({}); await Course.deleteMany({});
  await User.create({ name: 'Admin', email: 'admin@skillnest.com', password: 'admin123', role: 'admin' });
  await User.create({ name: 'Test User', email: 'user@skillnest.com', password: 'user123' });
  await Course.insertMany([
    { title: 'Intro to Web Development', description: 'HTML, CSS and JS basics.', instructor: 'Riya Sharma', duration: '4 weeks', price: 499 },
    { title: 'UI/UX Design Basics', description: 'Wireframing and Figma.', instructor: 'Aman Verma', duration: '3 weeks', price: 399 },
    { title: 'Python for Beginners', description: 'Learn Python from scratch.', instructor: 'Neha Singh', duration: '5 weeks', price: 599 },
    { title: 'Data Analysis Workshop', description: 'Excel and SQL basics.', instructor: 'Karan Mehta', duration: '2 weeks', price: 299 },
    { title: 'Intro to React', description: 'Components, props and state.', instructor: 'Sana Khan', duration: '4 weeks', price: 699 },
  ]);
  console.log('Seeded'); process.exit();
})();