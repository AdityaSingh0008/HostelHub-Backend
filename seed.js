require("dotenv").config();
const dns = require("dns");

// Apply DNS fallback for local machine DNS resolving issues
try {
  const servers = dns.getServers();
  if (servers.includes("127.0.0.1") || servers.length === 0) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  }
} catch (e) {
  // Ignore
}

const mongoose = require("mongoose");
const User = require("./models/User");
const Room = require("./models/Room");
const Fee = require("./models/Fee");
const Complaint = require("./models/Complaint");
const Visitor = require("./models/Visitor");
const Announcement = require("./models/Announcement");

const seedDatabase = async () => {
  try {
    console.log("Connecting to database...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB.");

    // Clear existing data
    console.log("Clearing existing data...");
    await User.deleteMany({});
    await Room.deleteMany({});
    await Fee.deleteMany({});
    await Complaint.deleteMany({});
    await Visitor.deleteMany({});
    await Announcement.deleteMany({});

    console.log("Seeding Rooms...");
    const rooms = await Room.create([
      { roomNumber: "101", block: "A", floor: 1, roomType: "Double", capacity: 2, occupiedBeds: 2, monthlyFee: 5000, status: "Full" },
      { roomNumber: "102", block: "A", floor: 1, roomType: "Single", capacity: 1, occupiedBeds: 1, monthlyFee: 8000, status: "Full" },
      { roomNumber: "103", block: "A", floor: 1, roomType: "Double", capacity: 2, occupiedBeds: 1, monthlyFee: 5000, status: "Partially Occupied" },
      { roomNumber: "201", block: "B", floor: 2, roomType: "Triple", capacity: 3, occupiedBeds: 1, monthlyFee: 4000, status: "Partially Occupied" },
      { roomNumber: "202", block: "B", floor: 2, roomType: "Dorm", capacity: 4, occupiedBeds: 0, monthlyFee: 3000, status: "Available" },
    ]);

    console.log("Seeding Users...");
    // Seed Admins
    const admin1 = await User.create({
      name: "Son Admin",
      email: "son@gmail.com",
      password: "123456",
      phone: "9876543210",
      role: "admin",
    });

    const admin2 = await User.create({
      name: "Aditya Singh",
      email: "admin@hostelhub.com",
      password: "admin123",
      phone: "9876543211",
      role: "admin",
    });

    // Seed Students
    const student1 = await User.create({
      name: "Jane Doe",
      email: "jane@gmail.com",
      password: "student123",
      phone: "8888888888",
      role: "student",
      studentId: "STU001",
      course: "Computer Science",
      year: 2,
      room: rooms[0]._id, // 101
      bedNumber: "A",
      feeStatus: "PAID",
    });

    const student2 = await User.create({
      name: "John Smith",
      email: "john@gmail.com",
      password: "student123",
      phone: "7777777777",
      role: "student",
      studentId: "STU002",
      course: "Electrical Engineering",
      year: 1,
      room: rooms[0]._id, // 101
      bedNumber: "B",
      feeStatus: "PENDING",
    });

    const student3 = await User.create({
      name: "Alice Johnson",
      email: "alice@gmail.com",
      password: "student123",
      phone: "6666666666",
      role: "student",
      studentId: "STU003",
      course: "Mechanical Engineering",
      year: 3,
      room: rooms[1]._id, // 102
      bedNumber: "A",
      feeStatus: "OVERDUE",
    });

    const student4 = await User.create({
      name: "Bob Brown",
      email: "bob@gmail.com",
      password: "student123",
      phone: "5555555555",
      role: "student",
      studentId: "STU004",
      course: "Civil Engineering",
      year: 4,
      room: rooms[2]._id, // 103
      bedNumber: "A",
      feeStatus: "PENDING",
    });

    console.log("Seeding Fees...");
    await Fee.create([
      { student: student1._id, monthlyFee: 5000, amountPaid: 5000, dueDate: new Date(Date.now() + 7 * 24 * 3600 * 1000), status: "PAID", month: "August 2026" },
      { student: student2._id, monthlyFee: 5000, amountPaid: 0, dueDate: new Date(Date.now() + 5 * 24 * 3600 * 1000), status: "PENDING", month: "August 2026" },
      { student: student3._id, monthlyFee: 8000, amountPaid: 0, dueDate: new Date(Date.now() - 3 * 24 * 3600 * 1000), status: "OVERDUE", month: "July 2026" },
      { student: student4._id, monthlyFee: 5000, amountPaid: 0, dueDate: new Date(Date.now() + 10 * 24 * 3600 * 1000), status: "PENDING", month: "August 2026" },
    ]);

    console.log("Seeding Complaints...");
    await Complaint.create([
      { student: student1._id, category: "WiFi", title: "Slow Internet", description: "The WiFi speed in Block A Room 101 is extremely slow.", priority: "Low", status: "Pending" },
      { student: student2._id, category: "Plumbing", title: "Tap Leaking", description: "The bathroom washbasin tap is continuously leaking.", priority: "Medium", status: "Assigned", assignedTo: admin2._id },
      { student: student3._id, category: "Electricity", title: "Fan not working", description: "The ceiling fan is making a rattling noise and runs very slowly.", priority: "High", status: "In Progress", assignedTo: admin2._id },
    ]);

    console.log("Seeding Visitors...");
    await Visitor.create([
      { student: student1._id, visitorName: "Richard Doe", relationship: "Father", phone: "9999999999", visitDate: new Date(), expectedTime: "10:00 AM", status: "Checked In" },
      { student: student2._id, visitorName: "Mary Smith", relationship: "Mother", phone: "8888888887", visitDate: new Date(Date.now() + 24 * 3600 * 1000), expectedTime: "02:30 PM", status: "Expected" },
    ]);

    console.log("Seeding Announcements...");
    await Announcement.create([
      { title: "Hostel Maintenance Check", message: "There will be a routine electrical maintenance check this Friday from 10:00 AM to 02:00 PM.", audience: "All Students", postedBy: admin2._id },
      { title: "Mess Timing Updates", message: "Please note that breakfast timings have been shifted to 07:30 AM - 09:30 AM.", audience: "All Students", postedBy: admin2._id },
    ]);

    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

seedDatabase();
