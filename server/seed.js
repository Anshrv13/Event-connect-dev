import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/userModel.js";
import Event from "./models/eventModel.js";
import EventFeedback from "./models/eventFeedbackModel.js";
import EmployeePerformance from "./models/employeePerformanceModel.js";
import HireEmployee from "./models/hireEmployeeModel.js";
import Contact from "./models/contactModel.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/eventProject";

const seedDatabase = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI);
    console.log("Connected successfully!");

    console.log("Clearing existing database collections...");
    await User.deleteMany({});
    await Event.deleteMany({});
    await EventFeedback.deleteMany({});
    await EmployeePerformance.deleteMany({});
    await HireEmployee.deleteMany({});
    await Contact.deleteMany({});
    console.log("Cleared collections successfully.");

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("password123", salt);

    // ──────────────── 10 USERS ────────────────
    console.log("Creating 10 demo users...");
    const usersData = [
      {
        name: "Admin User",
        email: "admin@eventconnect.com",
        phno: "1111111111",
        password: hashedPassword,
        role: "admin",
        location: "Mumbai",
        experience: 5,
        rating: 5,
        isActive: true
      },
      {
        name: "Ansh Viroja",
        email: "ansh@gmail.com",
        phno: "9876543210",
        password: hashedPassword,
        role: "event manager",
        location: "Anand",
        experience: 3,
        rating: 5,
        isActive: true
      },
      {
        name: "Dhruv Patel",
        email: "dhruv@gmail.com",
        phno: "9876543211",
        password: hashedPassword,
        role: "event manager",
        location: "Ahmedabad",
        experience: 2,
        rating: 4,
        isActive: true
      },
      {
        name: "Vasu Patel",
        email: "vasu@gmail.com",
        phno: "9876543212",
        password: hashedPassword,
        role: "hospitality",
        location: "Vadodara",
        experience: 1,
        rating: 4,
        isActive: true
      },
      {
        name: "Karan Shah",
        email: "karan@gmail.com",
        phno: "9876543213",
        password: hashedPassword,
        role: "production volunteers",
        location: "Anand",
        experience: 2,
        rating: 4,
        isActive: true
      },
      {
        name: "Priya Sharma",
        email: "priya@gmail.com",
        phno: "9876543214",
        password: hashedPassword,
        role: "event co-ordinator",
        location: "Mumbai",
        experience: 3,
        rating: 5,
        isActive: true
      },
      {
        name: "Rohan Mehta",
        email: "rohan@gmail.com",
        phno: "9876543215",
        password: hashedPassword,
        role: "logistics volunteer",
        location: "Surat",
        experience: 1,
        rating: 3,
        isActive: true
      },
      {
        name: "Neha Desai",
        email: "neha@gmail.com",
        phno: "9876543216",
        password: hashedPassword,
        role: "fnb co-ordinater",
        location: "Ahmedabad",
        experience: 2,
        rating: 4,
        isActive: true
      },
      {
        name: "Arjun Reddy",
        email: "arjun@gmail.com",
        phno: "9876543217",
        password: hashedPassword,
        role: "production head",
        location: "Vadodara",
        experience: 4,
        rating: 5,
        isActive: true
      },
      {
        name: "Simran Kaur",
        email: "simran@gmail.com",
        phno: "9876543218",
        password: hashedPassword,
        role: "hospitality",
        location: "Rajkot",
        experience: 1,
        rating: 4,
        isActive: true
      }
    ];

    const createdUsers = await User.insertMany(usersData);
    console.log(`Created ${createdUsers.length} users.`);

    const admin = createdUsers.find(u => u.email === "admin@eventconnect.com");
    const ansh = createdUsers.find(u => u.email === "ansh@gmail.com");
    const dhruv = createdUsers.find(u => u.email === "dhruv@gmail.com");
    const vasu = createdUsers.find(u => u.email === "vasu@gmail.com");
    const karan = createdUsers.find(u => u.email === "karan@gmail.com");
    const priya = createdUsers.find(u => u.email === "priya@gmail.com");
    const rohan = createdUsers.find(u => u.email === "rohan@gmail.com");
    const neha = createdUsers.find(u => u.email === "neha@gmail.com");
    const arjun = createdUsers.find(u => u.email === "arjun@gmail.com");
    const simran = createdUsers.find(u => u.email === "simran@gmail.com");

    // ──────────────── 10 EVENTS (5 upcoming + 5 past) ────────────────
    console.log("Creating 10 demo events...");
    const today = new Date();

    const eventsData = [
      // ═══ 5 UPCOMING EVENTS ═══
      {
        title: "Ahmedabad Food & Culture Festival",
        description: "A grand celebration of Gujarati cuisine, street food stalls, cultural performances, and cooking workshops in the heart of Ahmedabad.",
        type: "Food Festival",
        location: "Ahmedabad",
        host: ansh._id,
        totalDays: 3,
        workHours: 8,
        payRate: 22,
        startDate: new Date(today.getTime() + 7 * 86400000),
        endDate: new Date(today.getTime() + 10 * 86400000),
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600",
        roles: [
          { role: "hospitality", selected: null, applicants: [{ status: "pending", applicant: vasu._id, appliedAt: new Date() }] },
          { role: "fnb co-ordinater", selected: null, applicants: [{ status: "pending", applicant: neha._id, appliedAt: new Date() }] },
          { role: "production volunteers", selected: null, applicants: [] }
        ]
      },
      {
        title: "Vadodara Tech Innovation Summit",
        description: "Annual tech conference featuring AI demos, startup pitches, hackathons, and networking sessions with industry leaders.",
        type: "Tech Conference",
        location: "Vadodara",
        host: dhruv._id,
        totalDays: 2,
        workHours: 10,
        payRate: 30,
        startDate: new Date(today.getTime() + 14 * 86400000),
        endDate: new Date(today.getTime() + 16 * 86400000),
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600",
        roles: [
          { role: "production head", selected: null, applicants: [{ status: "pending", applicant: arjun._id, appliedAt: new Date() }] },
          { role: "logistics volunteer", selected: null, applicants: [{ status: "pending", applicant: rohan._id, appliedAt: new Date() }] },
          { role: "event co-ordinator", selected: null, applicants: [] }
        ]
      },
      {
        title: "Mumbai Indie Music Fest",
        description: "Three-day outdoor indie music festival featuring bands from across India, food trucks, and art installations.",
        type: "Music Festival",
        location: "Mumbai",
        host: ansh._id,
        totalDays: 3,
        workHours: 12,
        payRate: 25,
        startDate: new Date(today.getTime() + 21 * 86400000),
        endDate: new Date(today.getTime() + 24 * 86400000),
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600",
        roles: [
          { role: "production volunteers", selected: null, applicants: [{ status: "pending", applicant: karan._id, appliedAt: new Date() }] },
          { role: "hospitality", selected: null, applicants: [{ status: "pending", applicant: simran._id, appliedAt: new Date() }] },
          { role: "logistics head", selected: null, applicants: [] }
        ]
      },
      {
        title: "Surat Diamond Expo 2026",
        description: "International diamond and jewellery exhibition showcasing the finest cuts, designs, and craftsmanship from Surat's diamond industry.",
        type: "Exhibition",
        location: "Surat",
        host: dhruv._id,
        totalDays: 4,
        workHours: 8,
        payRate: 35,
        startDate: new Date(today.getTime() + 30 * 86400000),
        endDate: new Date(today.getTime() + 34 * 86400000),
        image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600",
        roles: [
          { role: "hospitality", selected: null, applicants: [] },
          { role: "event co-ordinator", selected: null, applicants: [{ status: "pending", applicant: priya._id, appliedAt: new Date() }] }
        ]
      },
      {
        title: "Rajkot Marathon & Fitness Carnival",
        description: "Annual city marathon followed by a fitness carnival with yoga sessions, nutrition workshops, and athletic competitions.",
        type: "Sports",
        location: "Rajkot",
        host: ansh._id,
        totalDays: 1,
        workHours: 6,
        payRate: 18,
        startDate: new Date(today.getTime() + 45 * 86400000),
        endDate: new Date(today.getTime() + 46 * 86400000),
        image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=600",
        roles: [
          { role: "logistics volunteer", selected: null, applicants: [] },
          { role: "hospitality", selected: null, applicants: [] }
        ]
      },
      // ═══ 5 PAST EVENTS ═══
      {
        title: "Anand Heritage Walk & Photo Exhibition",
        description: "A curated heritage walking tour through Anand's historical landmarks followed by a photography exhibition showcasing local culture.",
        type: "Cultural",
        location: "Anand",
        host: ansh._id,
        totalDays: 1,
        workHours: 5,
        payRate: 12,
        startDate: new Date(today.getTime() - 30 * 86400000),
        endDate: new Date(today.getTime() - 29 * 86400000),
        image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600",
        roles: [
          { role: "hospitality", selected: vasu._id, applicants: [{ status: "accepted", applicant: vasu._id, appliedAt: new Date(today.getTime() - 35 * 86400000) }] },
          { role: "production volunteers", selected: karan._id, applicants: [{ status: "accepted", applicant: karan._id, appliedAt: new Date(today.getTime() - 35 * 86400000) }] }
        ]
      },
      {
        title: "Ahmedabad Startup Weekend",
        description: "54-hour hackathon-style event where aspiring entrepreneurs pitched, prototyped, and launched startup ideas.",
        type: "Tech Conference",
        location: "Ahmedabad",
        host: dhruv._id,
        totalDays: 3,
        workHours: 10,
        payRate: 28,
        startDate: new Date(today.getTime() - 45 * 86400000),
        endDate: new Date(today.getTime() - 42 * 86400000),
        image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600",
        roles: [
          { role: "event co-ordinator", selected: priya._id, applicants: [{ status: "accepted", applicant: priya._id, appliedAt: new Date(today.getTime() - 50 * 86400000) }] },
          { role: "logistics volunteer", selected: rohan._id, applicants: [{ status: "accepted", applicant: rohan._id, appliedAt: new Date(today.getTime() - 50 * 86400000) }] }
        ]
      },
      {
        title: "Vadodara Navratri Garba Night",
        description: "Nine nights of traditional Garba and Dandiya celebrations with live folk bands, costume contests, and authentic Gujarati food.",
        type: "Cultural Festival",
        location: "Vadodara",
        host: ansh._id,
        totalDays: 9,
        workHours: 6,
        payRate: 20,
        startDate: new Date(today.getTime() - 60 * 86400000),
        endDate: new Date(today.getTime() - 51 * 86400000),
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600",
        roles: [
          { role: "hospitality", selected: simran._id, applicants: [{ status: "accepted", applicant: simran._id, appliedAt: new Date(today.getTime() - 65 * 86400000) }] },
          { role: "fnb co-ordinater", selected: neha._id, applicants: [{ status: "accepted", applicant: neha._id, appliedAt: new Date(today.getTime() - 65 * 86400000) }] },
          { role: "production head", selected: arjun._id, applicants: [{ status: "accepted", applicant: arjun._id, appliedAt: new Date(today.getTime() - 65 * 86400000) }] }
        ]
      },
      {
        title: "Mumbai Corporate Awards Night",
        description: "Annual black-tie awards ceremony recognizing the top corporate leaders and business innovators in Maharashtra.",
        type: "Corporate",
        location: "Mumbai",
        host: dhruv._id,
        totalDays: 1,
        workHours: 8,
        payRate: 40,
        startDate: new Date(today.getTime() - 20 * 86400000),
        endDate: new Date(today.getTime() - 19 * 86400000),
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600",
        roles: [
          { role: "hospitality", selected: vasu._id, applicants: [{ status: "accepted", applicant: vasu._id, appliedAt: new Date(today.getTime() - 25 * 86400000) }] },
          { role: "event co-ordinator", selected: priya._id, applicants: [{ status: "accepted", applicant: priya._id, appliedAt: new Date(today.getTime() - 25 * 86400000) }] }
        ]
      },
      {
        title: "Surat Textile Trade Fair",
        description: "India's largest textile sourcing trade fair featuring 200+ exhibitors showcasing fabrics, machinery, and dyeing innovations.",
        type: "Trade Fair",
        location: "Surat",
        host: ansh._id,
        totalDays: 5,
        workHours: 9,
        payRate: 24,
        startDate: new Date(today.getTime() - 75 * 86400000),
        endDate: new Date(today.getTime() - 70 * 86400000),
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600",
        roles: [
          { role: "logistics volunteer", selected: rohan._id, applicants: [{ status: "accepted", applicant: rohan._id, appliedAt: new Date(today.getTime() - 80 * 86400000) }] },
          { role: "production volunteers", selected: karan._id, applicants: [{ status: "accepted", applicant: karan._id, appliedAt: new Date(today.getTime() - 80 * 86400000) }] },
          { role: "hospitality", selected: simran._id, applicants: [{ status: "accepted", applicant: simran._id, appliedAt: new Date(today.getTime() - 80 * 86400000) }] }
        ]
      }
    ];

    const createdEvents = await Event.insertMany(eventsData);
    console.log(`Created ${createdEvents.length} events.`);

    // References for related data
    const heritageWalk = createdEvents.find(e => e.title.toLowerCase().includes("heritage"));
    const startupWeekend = createdEvents.find(e => e.title.toLowerCase().includes("startup"));
    const garba = createdEvents.find(e => e.title.toLowerCase().includes("navratri"));
    const awards = createdEvents.find(e => e.title.toLowerCase().includes("corporate"));
    const textileFair = createdEvents.find(e => e.title.toLowerCase().includes("textile"));

    // ──────────────── EVENT FEEDBACK ────────────────
    console.log("Creating event feedback...");
    const feedbackData = [
      { eventID: heritageWalk._id, userID: vasu._id, rating: 5, comments: "Beautifully organized heritage walk! Learned so much about Anand's history." },
      { eventID: heritageWalk._id, userID: karan._id, rating: 4, comments: "Great event, loved the photo exhibition section." },
      { eventID: startupWeekend._id, userID: priya._id, rating: 5, comments: "Incredible energy! Met amazing founders and the mentors were top-notch." },
      { eventID: startupWeekend._id, userID: rohan._id, rating: 4, comments: "Well organized logistics. Smooth registration and good food arrangements." },
      { eventID: garba._id, userID: simran._id, rating: 5, comments: "Best Navratri event I have ever attended! The folk bands were phenomenal." },
      { eventID: garba._id, userID: neha._id, rating: 5, comments: "Food quality was outstanding. Authentic Gujarati dishes perfectly served." },
      { eventID: awards._id, userID: vasu._id, rating: 4, comments: "Very professional event. Great hospitality management experience." },
      { eventID: textileFair._id, userID: rohan._id, rating: 4, comments: "Massive scale event. Logistics were challenging but we managed well." }
    ];
    await EventFeedback.insertMany(feedbackData);
    console.log("Feedback data inserted.");

    // ──────────────── EMPLOYEE PERFORMANCE ────────────────
    console.log("Creating employee performance reviews...");
    const performanceData = [
      { employeeID: vasu._id, eventID: heritageWalk._id, rating: 5, feedback: "Vasu handled guest reception flawlessly. Very professional and courteous." },
      { employeeID: karan._id, eventID: heritageWalk._id, rating: 4, feedback: "Karan was proactive with stage setup and equipment management." },
      { employeeID: priya._id, eventID: startupWeekend._id, rating: 5, feedback: "Priya coordinated the entire 3-day event seamlessly. Outstanding leadership." },
      { employeeID: rohan._id, eventID: startupWeekend._id, rating: 4, feedback: "Rohan managed transportation and venue logistics efficiently." },
      { employeeID: simran._id, eventID: garba._id, rating: 5, feedback: "Simran's hospitality management was top-tier. Guests were very happy." },
      { employeeID: neha._id, eventID: garba._id, rating: 5, feedback: "Neha's food coordination was excellent. Zero complaints from 500+ guests." },
      { employeeID: arjun._id, eventID: garba._id, rating: 5, feedback: "Arjun directed the entire production setup with precision and professionalism." },
      { employeeID: vasu._id, eventID: awards._id, rating: 4, feedback: "Good performance at the corporate event. Handled VIP guests well." }
    ];
    await EmployeePerformance.insertMany(performanceData);
    console.log("Employee performance reviews inserted.");

    // ──────────────── HIRED EMPLOYEES ────────────────
    console.log("Creating hired employee records...");
    const hiredData = [
      { employerID: ansh._id, employeeID: vasu._id, eventID: heritageWalk._id, role: "hospitality", status: "inactive", hiredDate: new Date(today.getTime() - 32 * 86400000) },
      { employerID: ansh._id, employeeID: karan._id, eventID: heritageWalk._id, role: "production volunteers", status: "inactive", hiredDate: new Date(today.getTime() - 32 * 86400000) },
      { employerID: dhruv._id, employeeID: priya._id, eventID: startupWeekend._id, role: "event co-ordinator", status: "inactive", hiredDate: new Date(today.getTime() - 47 * 86400000) },
      { employerID: dhruv._id, employeeID: rohan._id, eventID: startupWeekend._id, role: "logistics volunteer", status: "inactive", hiredDate: new Date(today.getTime() - 47 * 86400000) },
      { employerID: ansh._id, employeeID: simran._id, eventID: garba._id, role: "hospitality", status: "inactive", hiredDate: new Date(today.getTime() - 62 * 86400000) },
      { employerID: ansh._id, employeeID: neha._id, eventID: garba._id, role: "fnb co-ordinater", status: "inactive", hiredDate: new Date(today.getTime() - 62 * 86400000) },
      { employerID: ansh._id, employeeID: arjun._id, eventID: garba._id, role: "production head", status: "inactive", hiredDate: new Date(today.getTime() - 62 * 86400000) },
      { employerID: dhruv._id, employeeID: vasu._id, eventID: awards._id, role: "hospitality", status: "inactive", hiredDate: new Date(today.getTime() - 22 * 86400000) }
    ];
    await HireEmployee.insertMany(hiredData);
    console.log("Hired records inserted.");

    // ──────────────── CONTACT US ────────────────
    console.log("Creating Contact Us messages...");
    const contactData = [
      { name: "Rajiv Mehta", email: "rajiv.mehta@outlook.com", message: "We are organizing a national cricket tournament in Rajkot. Can EventConnect handle the entire event management? Please share a quote.", status: "pending" },
      { name: "Sneha Sharma", email: "sneha.sharma@yahoo.com", message: "I had a query regarding payment timelines for event coordinators. My last payment is still pending from the Ahmedabad Startup Weekend.", status: "pending" },
      { name: "Amit Joshi", email: "amit.joshi@gmail.com", message: "Interested in listing our venue on EventConnect for corporate events. How can we register as a venue partner?", status: "pending" }
    ];
    await Contact.insertMany(contactData);
    console.log("Contact entries inserted.");

    // ──────────────── ADD FRIEND CONNECTIONS ────────────────
    console.log("Setting up friend connections for messaging...");
    // Connect event managers with their accepted applicants
    await User.findByIdAndUpdate(ansh._id, { $addToSet: { friends: { $each: [vasu._id, karan._id, simran._id, neha._id, arjun._id, admin._id] } } });
    await User.findByIdAndUpdate(dhruv._id, { $addToSet: { friends: { $each: [priya._id, rohan._id, vasu._id, admin._id] } } });
    await User.findByIdAndUpdate(vasu._id, { $addToSet: { friends: { $each: [ansh._id, dhruv._id, admin._id] } } });
    await User.findByIdAndUpdate(karan._id, { $addToSet: { friends: { $each: [ansh._id, admin._id] } } });
    await User.findByIdAndUpdate(priya._id, { $addToSet: { friends: { $each: [dhruv._id, admin._id] } } });
    await User.findByIdAndUpdate(rohan._id, { $addToSet: { friends: { $each: [dhruv._id, admin._id] } } });
    await User.findByIdAndUpdate(neha._id, { $addToSet: { friends: { $each: [ansh._id, admin._id] } } });
    await User.findByIdAndUpdate(arjun._id, { $addToSet: { friends: { $each: [ansh._id, admin._id] } } });
    await User.findByIdAndUpdate(simran._id, { $addToSet: { friends: { $each: [ansh._id, admin._id] } } });
    await User.findByIdAndUpdate(admin._id, { $addToSet: { friends: { $each: [ansh._id, dhruv._id, vasu._id, karan._id, priya._id, rohan._id, neha._id, arjun._id, simran._id] } } });
    console.log("Friend connections established.");

    console.log("\n════════════════════════════════════════");
    console.log("  DATABASE SEEDED SUCCESSFULLY!");
    console.log("════════════════════════════════════════");
    console.log("\nLogin Credentials (all passwords: password123):");
    console.log("  Admin:   admin@eventconnect.com");
    console.log("  Manager: ansh@gmail.com / dhruv@gmail.com");
    console.log("  Staff:   vasu@gmail.com / karan@gmail.com / priya@gmail.com");
    console.log("           rohan@gmail.com / neha@gmail.com / arjun@gmail.com");
    console.log("           simran@gmail.com");
    console.log("\n  Events: 5 upcoming + 5 past (completed)");
    console.log("════════════════════════════════════════\n");

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database: ", error);
    mongoose.connection.close();
    process.exit(1);
  }
};

seedDatabase();
