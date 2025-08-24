require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../model/UserSchema");
const CourseSchema = require("../model/CourseSchema");
const KYCschema = require("../model/KYCschema");
const ConstructionSchema = require("../model/ConstructionSchema");

const seedUsers = async () => {
  try {
    console.log("Connecting to Database...");
    await mongoose.connect("mongodb://localhost:27017/asiaventures");

    console.log("Clearing existing users...");
    await User.deleteMany();
    const users = [
      {
        first_name: "Shagun",
        last_name: "Rana",
        password: bcrypt.hashSync("test12345", 10),
        email: "shagun@gmail.com",
        provider: "local",
        role: "admin",
      },
      {
        first_name: "Diksha",
        last_name: "Muktan",
        password: bcrypt.hashSync("test12345", 10),
        email: "diksha@gmail.com",
        provider: "local",
        role: "admin",
      },
      {
        first_name: "Armita",
        last_name: "Thapa",
        password: bcrypt.hashSync("test12345", 10),
        email: "armita@gmail.com",
        provider: "local",
        verified: false,
        role: "student",
      },
    ];

    await User.insertMany(users);

    console.log("Seeding COmpleted Successfully.");
  } catch (error) {
    console.log("Error during seeding:", error.message);
  } finally {
    console.log("Disconnecting from Databse.");
    await mongoose.disconnect();
  }
};

const seedCourse = async () => {
  try {
    console.log("Connecting to Database...");
    await mongoose.connect("mongodb://localhost:27017/asiaventures");

    console.log("Clearing existing course...");
    await CourseSchema.deleteMany();

    const courses = [
      {
        title: "Web Development Fundamentals",
        slug: "web-development",
        code: "5265",
        language: ["english"],
        overview:
          "Kickstart your journey into web development with hands-on HTML, CSS, and JavaScript projects.",
        description:
          "This beginner-friendly course introduces the essential building blocks of modern websites. You'll learn how to structure pages with HTML, style them using CSS, and add interactivity with JavaScript. By the end, you’ll build and deploy your first website.",
        schedules: [],
        duration: "4 weeks",
        price: 125,
        isCertificateProvided: true,
        benefits:
          "Learn by doing, build real projects, and receive a certificate to boost your resume.",
        syllabus: [
          {
            title: "Introduction to HTML & CSS",
            description:
              "Learn how to structure content with HTML and style it with CSS. Hands-on with forms, layout, and responsiveness.",
          },
          {
            title: "JavaScript Basics",
            description:
              "Understand variables, functions, loops, and DOM manipulation through interactive examples.",
          },
        ],
      },
      {
        title: "Modern Web Design with Flexbox & Grid",
        slug: "modern-web-design",
        code: "2451",
        language: ["english"],
        overview:
          "Master layout systems in CSS to create responsive, elegant websites that work across all devices.",
        description:
          "Learn how to use Flexbox and CSS Grid to build sleek layouts, align content like a boss, and go beyond Bootstrap. Perfect for those who want more control over design.",
        schedules: [],
        duration: "3 weeks",
        price: 99,
        isCertificateProvided: true,
        benefits:
          "Upgrade your UI skills and make your sites look like they came from a premium agency.",
        syllabus: [
          {
            title: "Mastering Flexbox",
            description:
              "Understand Flexbox properties and build fluid, responsive layouts for mobile and desktop.",
          },
          {
            title: "CSS Grid Deep Dive",
            description:
              "Build complex grids and align elements with precision. Includes real-world portfolio project.",
          },
        ],
      },
      {
        title: "Responsive Web Design Bootcamp",
        slug: "responsive-web-design",
        code: "2478",
        language: ["english"],
        overview:
          "Design and develop mobile-first websites that adapt beautifully to all screen sizes.",
        description:
          "This course teaches you the principles of responsive design using media queries, flexible images, and modern CSS techniques. You'll build real-world layouts that adapt seamlessly across devices.",
        schedules: [],
        duration: "2 weeks",
        price: 85,
        isCertificateProvided: false,
        benefits:
          "Ideal for freelancers and developers aiming to deliver fully responsive web experiences.",
        syllabus: [
          {
            title: "Mobile-First Design",
            description:
              "Start from mobile and scale up. Learn how to plan and build mobile-first layouts using CSS best practices.",
          },
          {
            title: "Media Queries & Breakpoints",
            description:
              "Make your designs adapt like a chameleon. Handle typography, images, and layout changes across screen sizes.",
          },
        ],
      },
      {
        title: "Full Stack Crash Course",
        slug: "full-stack-crash-course",
        code: "1234",
        language: ["english"],
        overview:
          "A fast-paced intro to full-stack development with MongoDB, Express, React, and Node.js.",
        description:
          "Go from zero to deploy with this intense but rewarding full-stack bootcamp. You'll build APIs, design user interfaces, connect to databases, and deploy your app to the web.",
        schedules: [],
        duration: "6 weeks",
        price: 199,
        isCertificateProvided: true,
        benefits:
          "Portfolio-ready projects, job-focused training, and full-stack confidence.",
        syllabus: [
          {
            title: "Backend with Node.js & Express",
            description:
              "Build RESTful APIs, handle routing, and connect to MongoDB.",
          },
          {
            title: "Frontend with React",
            description:
              "Create interactive UIs using components, props, state, and React hooks.",
          },
        ],
      },
    ];

    await CourseSchema.insertMany(courses);

    console.log("Completed seeding courses..... !!");
  } catch (error) {
    console.log("Error during seeding:", error.message);
  } finally {
    console.log("Disconnecting from Databse.");
    await mongoose.disconnect();
  }
};

const seedTutorStudent = async () => {
  try {
    console.log("Connecting to Database...");
    await mongoose.connect("mongodb://localhost:27017/asiaventures");

    console.log("Clearing existing students/tutors...");
    await User.deleteMany();

    const users = [
      // Student
      {
        full_name: "Privik Thapa",
        phone_code: "+977",
        phone_no: "9868976541",
        language: "english",
        email: "privik@gmail.com",
        gender: "female",
        residential_status: "non-resident",
        current_address: {
          country: "Nepal",
          state: "Lalitpur",
          street_address: "Karyabinayak",
        },
        hongkong_id: "220918",
        passport_number: "1020879",
        permanent_address: {
          country: "Nepal",
          state: "Kohalpur",
          street_address: "Aadarsh Nagar",
        },
        role: "student",
      },

      // Tutor
      {
        full_name: "Lukas Thapa",
        phone_code: "+977",
        phone_no: "9841234567",
        language: "english",
        email: "lukas@gmail.com",
        gender: "male",
        residential_status: "resident",
        current_address: {
          country: "Hong Kong",
          state: "Kowloon",
          street_address: "Tsim Sha Tsui",
        },
        hongkong_id: "198512",
        passport_number: "NP987654",
        permanent_address: {
          country: "Nepal",
          state: "Pokhara",
          street_address: "Lakeside Road",
        },
        role: "tutor",
        bio: "Passionate tutor helping students build strong foundations and real-world skills.",
      },
    ];

    await User.insertMany(users);

    console.log("Completed seeding tutors/students..... !!");
  } catch (error) {
    console.log("Error during seeding:", error.message);
  } finally {
    console.log("Disconnecting from Databse.");
    await mongoose.disconnect();
  }
};

const KYCfield = async () => {
  try {
    console.log("Connecting to Database...");
    await mongoose.connect("mongodb://localhost:27017/asiaventures");

    console.log("Clearing existing users...");
    await KYCschema.deleteMany();

    const students = [
      {
        legal_name: "Privik Thapa",
        birth_date: "2022-01-02",
        birth_place: "Kohalpur",
        gender: "male",
        nationality: "Nepali",
        marital_status: "single",
        residential_status: "non-resident",
        permanent_addressHK: "HK",
        hongkong_id: "220918",
        passport_number: "1020879",
        permanent_address_home: {
          country: "Nepal",
          state: "Kohalpur",
          street_address: "Aadarsh Nagar",
        },
        role: "student",
      },
      {
        legal_name: "Anita Giri",
        birth_date: "2001-08-12",
        birth_place: "Butwal",
        gender: "female",
        nationality: "Nepali",
        marital_status: "single",
        residential_status: "resident",
        permanent_addressHK: "Yuen Long",
        hongkong_id: "201134",
        passport_number: "1020888",
        permanent_address_home: {
          country: "Nepal",
          state: "Rupandehi",
          street_address: "Sukhanagar",
        },
        status: "verified",
        role: "student",
      },
      {
        legal_name: "Rohit Maharjan",
        birth_date: "2000-03-22",
        birth_place: "Lalitpur",
        gender: "male",
        nationality: "Nepali",
        marital_status: "single",
        residential_status: "resident",
        permanent_addressHK: "Sha Tin",
        hongkong_id: "208899",
        passport_number: "1034567",
        permanent_address_home: {
          country: "Nepal",
          state: "Lalitpur",
          street_address: "Pulchowk",
        },
        status: "pending",
        role: "student",
      },
      {
        legal_name: "Sabina Lama",
        birth_date: "1999-11-09",
        birth_place: "Kathmandu",
        gender: "female",
        nationality: "Nepali",
        marital_status: "single",
        residential_status: "non-resident",
        permanent_addressHK: "Central HK",
        hongkong_id: "210567",
        passport_number: "1098765",
        permanent_address_home: {
          country: "Nepal",
          state: "Kathmandu",
          street_address: "Chabahil",
        },
        status: "verified",
        role: "student",
      },
    ];

    await KYCschema.insertMany(students);

    console.log("Seeding COmpleted Successfully.");
  } catch (error) {
    console.log("Error during seeding:", error.message);
  } finally {
    console.log("Disconnecting from Databse.");
    await mongoose.disconnect();
  }
};

const seedWorkers = async () => {
  try {
    console.log("Connecting to Database...");
    await mongoose.connect("mongodb://localhost:27017/asiaventures");

    console.log("Clearing existing workers...");
    await User.deleteMany();

    const workers = [
      // ✅ Current Worker: Aarati Gurung
      {
        _id: "6839383773a3e28fe2d667c7",

        full_name: "Aarati Gurung",
        email: "aaratig@example.com",
        birth_date: "1992-04-25",
        gender: "female",
        bm_code: "BM789456",
        image:
          "https://images.unsplash.com/photo-1607746882042-944635dfe10e?crop=faces&fit=crop&h=400&w=400",
        home_number: "014567890",
        emergency_number: "9801234567",
        current_address: {
          country: "Hong Kong",
          state: "Kowloon",
          street: "123 Nathan Road",
        },

        worker_role: "Housemaid",
        experience_years: 5,
        language: "Nepali, Hindi, English",
        skills_certificates: [],
        prefferred_work_type: "full-time",
        hongkong_id_number: "HK987654(3)",
        passport_number: "PP7654321",
        citizenship_passport: [],
        type: "current",
        createdAt: "2025-05-30T04:46:47.146Z",
        updatedAt: "2025-05-30T04:46:47.146Z",
        __v: 0,
      },

      // ✅ Current Worker: John Smith
      {
        _id: "68393bfe272c8c6151f56e88",
        full_name: "John Smith",
        email: "john.smith@example.com",
        birth_date: "1990-04-25",
        gender: "male",
        image:
          "https://images.unsplash.com/photo-1607746882042-944635dfe10e?crop=faces&fit=crop&h=400&w=400",
        bm_code: "BM998877",
        home_number: "23456789",
        emergency_number: "98765432",
        current_address: {
          country: "Hong Kong",
          state: "Kowloon",
          street: "123 Nathan Road",
        },

        worker_role: "Plumber",
        experience_years: 4,
        language: "English",
        skills_certificates: [],
        prefferred_work_type: "full-time",
        hongkong_id_number: "A123456(3)",
        passport_number: "P98765432",
        citizenship_passport: [],
        type: "current",
        createdAt: "2025-05-30T05:02:54.317Z",
        updatedAt: "2025-05-30T05:02:54.317Z",
        __v: 0,
      },

      // 🌱 Potential Worker: Maya Tamang
      {
        _id: "683999aa73a3e28fe2d66999",
        full_name: "Maya Tamang",
        email: "maya.tamang@example.com",
        birth_date: "1995-12-15",
        gender: "female",
        bm_code: "BM445566",
        image:
          "https://images.unsplash.com/photo-1607746882042-944635dfe10e?crop=faces&fit=crop&h=400&w=400",
        home_number: "015555666",
        emergency_number: "9811122233",
        current_address: {
          country: "Hong Kong",
          state: "Kowloon",
          street: "123 Nathan Road",
        },
        permanent_address: {
          country: "Hong Kong",
          state: "Kowloon",
          street: "123 Nathan Road",
        },
        worker_role: "Caregiver",
        experience_years: 2,
        language: "Nepali, English",
        skills_certificates: ["CPR", "First Aid"],
        prefferred_work_type: "part-time",
        hongkong_id_number: "HK445566(2)",
        passport_number: "PP44556677",
        citizenship_passport: [],
        type: "potential",
        createdAt: "2025-05-30T06:10:00.000Z",
        updatedAt: "2025-05-30T06:10:00.000Z",
        __v: 0,
      },

      // 🌱 Potential Worker: Ramesh Shrestha
      {
        _id: "683999bb73a3e28fe2d66111",
        full_name: "Ramesh Shrestha",
        email: "ramesh.shrestha@example.com",
        birth_date: "1988-03-10",
        gender: "male",
        image:
          "https://images.unsplash.com/photo-1607746882042-944635dfe10e?crop=faces&fit=crop&h=400&w=400",
        bm_code: "BM112233",
        home_number: "016666777",
        emergency_number: "9822233344",
        current_address: {
          country: "Hong Kong",
          state: "Kowloon",
          street: "123 Nathan Road",
        },
        permanent_address: {
          country: "Hong Kong",
          state: "Kowloon",
          street: "123 Nathan Road",
        },
        worker_role: "Electrician",
        experience_years: 6,
        language: "Nepali, Hindi",
        skills_certificates: ["Electrical Safety Training"],
        prefferred_work_type: "full-time",
        hongkong_id_number: "HK998877(9)",
        passport_number: "PP99887766",
        citizenship_passport: [],
        type: "potential",
        createdAt: "2025-05-30T06:15:00.000Z",
        updatedAt: "2025-05-30T06:15:00.000Z",
        __v: 0,
      },

      // ✅ Current Worker: Sita Lama
      {
        _id: "683999cc73a3e28fe2d66222",
        full_name: "Sita Lama",
        email: "sita.lama@example.com",
        birth_date: "1991-09-22",
        gender: "female",
        bm_code: "BM334455",
        image:
          "https://images.unsplash.com/photo-1607746882042-944635dfe10e?crop=faces&fit=crop&h=400&w=400",
        home_number: "017777888",
        emergency_number: "9833344455",
        current_address: {
          country: "Hong Kong",
          state: "Kowloon",
          street: "123 Nathan Road",
        },
        worker_role: "Nanny",
        experience_years: 3,
        language: "Nepali, English",
        skills_certificates: ["Childcare Level 1"],
        prefferred_work_type: "part-time",
        hongkong_id_number: "HK334455(4)",
        passport_number: "PP33445522",
        citizenship_passport: [],
        type: "current",
        createdAt: "2025-05-30T06:20:00.000Z",
        updatedAt: "2025-05-30T06:20:00.000Z",
        __v: 0,
      },

      // ✅ Current Worker: Dinesh Rai
      {
        _id: "683999dd73a3e28fe2d66333",
        full_name: "Dinesh Rai",
        email: "dinesh.rai@example.com",
        birth_date: "1985-07-05",
        gender: "male",
        bm_code: "BM667788",
        image:
          "https://images.unsplash.com/photo-1607746882042-944635dfe10e?crop=faces&fit=crop&h=400&w=400",
        home_number: "018888999",
        emergency_number: "9844455566",
        current_address: {
          country: "Hong Kong",
          state: "Kowloon",
          street: "123 Nathan Road",
        },
        worker_role: "Driver",
        experience_years: 8,
        language: "Nepali, Hindi, English",
        skills_certificates: ["Defensive Driving Course"],
        prefferred_work_type: "full-time",
        hongkong_id_number: "HK667788(5)",
        passport_number: "PP66778899",
        citizenship_passport: [],
        type: "current",
        createdAt: "2025-05-30T06:25:00.000Z",
        updatedAt: "2025-05-30T06:25:00.000Z",
        __v: 0,
      },
    ];

    await ConstructionSchema.insertMany(workers);
    console.log("Completed seeding workers..... !!");
  } catch (error) {
    console.log("Error during seeding:", error.message);
  }
};

// seedUsers();
// seedCourse()
// seedTutorStudent()
// KYCfield()

seedWorkers();
