import { hashPassword } from "../utils/hashing.js";
import { connectDB } from "../config/db.js";

import User from "../models/User.js";
import Course from "../models/Course.js";
import Schedule from "../models/Schedule.js";
import Enrollment from "../models/Enrollment.js";
import KYC from "../models/KYC.js";

const seed = async () => {
  try {
    await connectDB();
    console.log("Connected to MongoDB");

    await User.deleteMany({});
    await Course.deleteMany({});
    await Schedule.deleteMany({});
    await Enrollment.deleteMany({});
    await KYC.deleteMany({});

    const adminPassword = await hashPassword("Admin@123");
    const admin = await User.create({
      first_name: "Admin",
      last_name: "User",
      email: "admin@asiaventures.com",
      password: adminPassword,
      phone_code: "+852",
      phone_no: "12345678",
      provider: "local",
      role: "admin",
      kyc_verified: false,
    });

    // Tutors
    const tutors = await User.insertMany([
      {
        first_name: "Tutor",
        last_name: "One",
        email: "tutor1@example.com",
        password: await hashPassword("Tutor@123"),
        phone_code: "+852",
        phone_no: "12345678",
        provider: "local",
        role: "tutor",
      },
      {
        first_name: "Tutor",
        last_name: "Two",
        email: "tutor2@example.com",
        password: await hashPassword("Tutor@123"),
        phone_code: "+852",
        phone_no: "87654321",
        provider: "local",
        role: "tutor",
      },
    ]);

    console.log(`${tutors.length} tutors created`);

    const students = await User.insertMany([
      {
        first_name: "test",
        last_name: "Wong",
        email: "test@test.com",
        password: await hashPassword("test@123"),
        phone_code: "+852",
        phone_no: "56789012",
        provider: "local",
        role: "student",
        kyc_verified: false,
      },
      {
        first_name: "Sarah",
        last_name: "Chen",
        email: "sarah@example.com",
        password: await hashPassword("Student@123"),
        phone_code: "+852",
        phone_no: "67890123",
        provider: "local",
        role: "student",
        kyc_verified: false,
      },
      {
        first_name: "Mike",
        last_name: "Taylor",
        email: "mike@example.com",
        password: await hashPassword("Student@123"),
        phone_code: "+852",
        phone_no: "78901234",
        provider: "local",
        role: "student",
        kyc_verified: false,
      },
      {
        first_name: "Jessica",
        last_name: "Lee",
        email: "jessica@example.com",
        password: await hashPassword("Student@123"),
        phone_code: "+852",
        phone_no: "89012345",
        provider: "local",
        role: "student",
        kyc_verified: false,
      },
    ]);

    const courses = await Course.insertMany([
      {
        title: "Introduction to Hong Kong Business Culture",
        slug: "introduction-to-hong-kong-business-culture",
        code: "HK101",
        language: ["english"],
        overview:
          "Gain a foundational understanding of how to succeed in Hong Kong’s unique business environment. This course covers essential etiquette, cultural expectations, and interpersonal communication styles that influence daily business practices. Whether you’re relocating, expanding a business, or managing international teams, this course equips you to operate with cultural intelligence in one of Asia’s most dynamic commercial hubs.",
        description:
          "This course offers foundational knowledge of Hong Kong's business environment, emphasizing key customs, etiquette, and the cultural nuances that shape corporate practices.",
        duration: "4 weeks",
        thumbnail_img:
          "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20",
        price: 2500,
        isCertificateProvided: true,
        benefits:
          "Build trust and credibility with Hong Kong partners and clients; avoid cultural missteps in formal and informal business settings; enhance your effectiveness in cross-cultural teams; improve first impressions and long-term relationship building.",
        status: "active",
        syllabus: [
          {
            title: "Introduction to Hong Kong",
            topics: [
              "Overview of Hong Kong history, geography, and economic development",
              "Hong Kong's role in global finance and trade",
              "Cultural influences on modern business behavior",
            ],
          },
          {
            title: "Business Etiquette Essentials",
            topics: [
              "Proper business card exchange and professional greetings",
              "Meeting etiquette and communication styles",
              "Understanding hierarchy and respect in business settings",
            ],
          },
          {
            title: "Social & Dining Etiquette",
            topics: [
              "Hosting and attending business meals",
              "Appropriate conversation topics and taboos",
              "Table manners and dining protocols",
            ],
          },
          {
            title: "Gifting and Festivals",
            topics: [
              "Gift-giving traditions and taboos",
              "Business holidays and their significance",
              "Cultural symbolism and timing",
            ],
          },
        ],
      },
      {
        title: "Advanced Hong Kong Business Communication",
        slug: "advanced-hong-kong-business-communication",
        code: "HK201",
        language: ["english"],
        overview:
          "Take your communication skills to the next level in Hong Kong’s high-context corporate environment. This course explores professional interaction strategies—both spoken and written—that are vital for leaders, managers, and negotiators. You’ll master how to express ideas diplomatically, maintain face, and interpret subtle cues for better understanding and influence.",
        description:
          "This course delves into advanced verbal and non-verbal communication techniques tailored for Hong Kong's unique business context. Learn how to navigate conflict, build rapport, and influence stakeholders.",
        duration: "5 weeks",
        thumbnail_img:
          "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7",
        price: 3200,
        isCertificateProvided: true,
        benefits:
          "Communicate confidently in meetings, emails, and negotiations; understand indirect messaging and read between the lines; avoid common pitfalls that hinder collaboration; gain strategies for persuasive and culturally sensitive communication.",
        status: "active",
        syllabus: [
          {
            title: "High-Context Communication",
            topics: [
              "Understanding indirect communication in Hong Kong",
              "Reading between the lines: silence, gestures, and context",
            ],
          },
          {
            title: "Business Presentations and Public Speaking",
            topics: [
              "Structuring presentations for local audiences",
              "Language nuances and terminology to avoid",
              "Audience engagement and Q&A tips",
            ],
          },
          {
            title: "Negotiation and Conflict Management",
            topics: [
              "Strategies for win-win negotiations",
              "Maintaining face and avoiding confrontation",
              "Dealing with disagreements diplomatically",
            ],
          },
          {
            title: "Corporate Writing and Emails",
            topics: [
              "Tone, structure, and clarity in email communication",
              "Avoiding miscommunication and offense",
              "Formal vs informal writing etiquette",
            ],
          },
        ],
      },
      {
        title: "Navigating Hong Kong’s Business Landscape",
        slug: "navigating-hong-kongs-business-landscape",
        code: "HK301",
        language: ["english"],
        overview:
          "Deepen your understanding of Hong Kong's regulatory, financial, and strategic business framework. This course is designed for entrepreneurs, investors, and executives seeking to enter or expand in the Hong Kong market. Learn how to work within legal boundaries, identify opportunities, and align your business with regional priorities and international standards.",
        description:
          "This advanced course equips learners with a strong grasp of the business ecosystem in Hong Kong, including regulatory frameworks, market trends, and key industries.",
        duration: "6 weeks",
        thumbnail_img:
          "https://images.unsplash.com/photo-1747985323857-5c1c16b2ac47",
        price: 3800,
        isCertificateProvided: true,
        benefits:
          "Identify growth opportunities within Hong Kong’s key industries; understand company setup, tax, and compliance fundamentals; navigate government incentives, trade policies, and regulations; connect with the right networks to accelerate business development.",
        status: "active",
        syllabus: [
          {
            title: "Economic Overview",
            topics: [
              "Major industries and key players",
              "Trends in fintech, real estate, and logistics",
              "Impact of regional developments (e.g. Greater Bay Area)",
            ],
          },
          {
            title: "Regulatory and Legal Framework",
            topics: [
              "Business registration and company types",
              "Labor laws and workplace rights",
              "Anti-corruption and data privacy regulations",
            ],
          },
          {
            title: "Finance and Taxation",
            topics: [
              "Banking and investment practices",
              "Corporate tax structure",
              "Incentives for foreign businesses",
            ],
          },
          {
            title: "Professional Networking and Market Entry",
            topics: [
              "Chambers of commerce and business groups",
              "Tips for entering and growing in the Hong Kong market",
              "Case studies of successful ventures",
            ],
          },
        ],
      },
    ]);

    console.log(`${courses.length} courses created`);

    // Create schedules
    const schedules = await Schedule.insertMany([
      {
        start_date: new Date("2024-05-15"),
        end_date: new Date("2024-05-15"),
        time: "09:00-11:00",
        capacity: "20",
        language: "english",
        tutor: tutors[0]._id,
        course: [courses[0]._id],
      },
      {
        start_date: new Date("2024-03-20"),
        end_date: new Date("2024-04-20"),
        time: "14:00-16:00",
        capacity: "15",
        language: "chinese",
        tutor: tutors[1]._id,
        course: [courses[1]._id],
      },
      {
        start_date: new Date("2024-05-01"),
        end_date: new Date("2024-06-01"),
        time: "18:00-20:00",
        capacity: "25",
        language: "english",
        tutor: tutors[0]._id,
        course: [courses[0]._id],
      },
      {
        start_date: new Date("2024-04-05"),
        end_date: new Date("2024-05-05"),
        time: "10:00-12:00",
        capacity: "20",
        language: "chinese",
        tutor: tutors[1]._id,
        course: [courses[1]._id],
      },
      {
        start_date: new Date("2024-04-10"),
        end_date: new Date("2024-05-10"),
        time: "15:00-17:00",
        capacity: "15",
        language: "english",
        tutor: tutors[2]._id,
        course: [courses[2]._id],
      },
      {
        start_date: new Date("2024-04-15"),
        end_date: new Date("2024-05-15"),
        time: "11:00-13:00",
        capacity: "20",
        language: "chinese",
        tutor: tutors[1]._id,
        course: [courses[1]._id],
      },
      {
        start_date: new Date("2024-04-20"),
        end_date: new Date("2024-05-20"),
        time: "16:00-18:00",
        capacity: "25",
        language: "english",
        tutor: tutors[0]._id,
        course: [courses[0]._id],
      },
      {
        start_date: new Date("2024-04-25"),
        end_date: new Date("2024-05-25"),
        time: "13:00-15:00",
        capacity: "15",
        language: "chinese",
        tutor: tutors[1]._id,
        course: [courses[1]._id],
      },
      {
        start_date: new Date("2024-05-01"),
        end_date: new Date("2024-06-01"),
        time: "17:00-19:00",
        capacity: "20",
        language: "english",
        tutor: tutors[2]._id,
        course: [courses[2]._id],
      },
      {
        start_date: new Date("2024-05-05"),
        end_date: new Date("2024-06-05"),
        time: "12:00-14:00",
        capacity: "25",
        language: "chinese",
        tutor: tutors[1]._id,
        course: [courses[1]._id],
      },
    ]);

    console.log(`${schedules.length} schedules created`);

    await Course.findByIdAndUpdate(courses[0]._id, {
      schedules: [schedules[0]._id],
    });

    await Course.findByIdAndUpdate(courses[1]._id, {
      schedules: [schedules[1]._id],
    });

    await Course.findByIdAndUpdate(courses[2]._id, {
      schedules: [schedules[2]._id],
    });

    await Course.findByIdAndUpdate(courses[2]._id, {
      schedules: [schedules[3]._id],
    });
    await Course.findByIdAndUpdate(courses[2]._id, {
      schedules: [schedules[4]._id],
    });
    await Course.findByIdAndUpdate(courses[2]._id, {
      schedules: [schedules[5]._id],
    });
    await Course.findByIdAndUpdate(courses[2]._id, {
      schedules: [schedules[6]._id],
    });
    await Course.findByIdAndUpdate(courses[2]._id, {
      schedules: [schedules[7]._id],
    });
    await Course.findByIdAndUpdate(courses[2]._id, {
      schedules: [schedules[8]._id],
    });
    await Course.findByIdAndUpdate(courses[2]._id, {
      schedules: [schedules[9]._id],
    });

    console.log("Seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seed();
