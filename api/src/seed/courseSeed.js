const mongoose = require("mongoose");
const CourseSchema = require("../model/CourseSchema");

const seedCourses = async () => {
  try {
    const courses = [
      {
        title: "Web Development Fundamentals",
        slug: "web-development-fundamentals",
        code: "5265",
        language: ["english"],
        overview:
          "Kickstart your journey into web development with hands-on HTML, CSS, and JavaScript projects.",
        description:
          "This beginner-friendly course introduces the essential building blocks of modern websites. You'll learn how to structure pages with HTML, style them using CSS, and add interactivity with JavaScript. By the end, you'll build and deploy your first website.",
        schedules: [],
        duration: "4 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 125,
        isCertificateProvided: true,
        benefits:
          "Learn by doing, build real projects, and receive a certificate to boost your resume.",
        status: "active",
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
        slug: "modern-web-design-flexbox-grid",
        code: "2451",
        language: ["english"],
        overview:
          "Master layout systems in CSS to create responsive, elegant websites that work across all devices.",
        description:
          "Learn how to use Flexbox and CSS Grid to build sleek layouts, align content like a boss, and go beyond Bootstrap. Perfect for those who want more control over design.",
        schedules: [],
        duration: "3 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 99,
        isCertificateProvided: true,
        benefits:
          "Upgrade your UI skills and make your sites look like they came from a premium agency.",
        status: "active",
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
        slug: "responsive-web-design-bootcamp",
        code: "2478",
        language: ["english"],
        overview:
          "Design and develop mobile-first websites that adapt beautifully to all screen sizes.",
        description:
          "This course teaches you the principles of responsive design using media queries, flexible images, and modern CSS techniques. You'll build real-world layouts that adapt seamlessly across devices.",
        schedules: [],
        duration: "2 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 85,
        isCertificateProvided: false,
        benefits:
          "Ideal for freelancers and developers aiming to deliver fully responsive web experiences.",
        status: "active",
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
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 199,
        isCertificateProvided: true,
        benefits:
          "Portfolio-ready projects, job-focused training, and full-stack confidence.",
        status: "active",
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
      {
        title: "Advanced JavaScript & ES6+",
        slug: "advanced-javascript-es6",
        code: "3456",
        language: ["english"],
        overview:
          "Master modern JavaScript features, asynchronous programming, and advanced concepts.",
        description:
          "Dive deep into JavaScript ES6+ features, promises, async/await, modules, and advanced programming patterns. Perfect for developers wanting to level up their JavaScript skills.",
        schedules: [],
        duration: "5 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 149,
        isCertificateProvided: true,
        benefits:
          "Write cleaner, more efficient code and understand modern JavaScript frameworks better.",
        status: "active",
        syllabus: [
          {
            title: "ES6+ Features",
            description:
              "Arrow functions, destructuring, template literals, classes, and modules.",
          },
          {
            title: "Asynchronous Programming",
            description:
              "Promises, async/await, fetch API, and handling asynchronous operations effectively.",
          },
        ],
      },
      {
        title: "React Development Masterclass",
        slug: "react-development-masterclass",
        code: "4567",
        language: ["english"],
        overview:
          "Build powerful, interactive web applications using React and its ecosystem.",
        description:
          "Learn React from the ground up, including hooks, context, routing, state management, and testing. Build real-world applications that showcase your React expertise.",
        schedules: [],
        duration: "8 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 249,
        isCertificateProvided: true,
        benefits:
          "Master the most popular frontend framework and build impressive portfolio projects.",
        status: "active",
        syllabus: [
          {
            title: "React Fundamentals",
            description:
              "Components, props, state, and the React lifecycle. Building your first React app.",
          },
          {
            title: "Advanced React Patterns",
            description:
              "Hooks, context API, performance optimization, and testing with Jest and React Testing Library.",
          },
        ],
      },
      {
        title: "Node.js Backend Development",
        slug: "nodejs-backend-development",
        code: "5678",
        language: ["english"],
        overview:
          "Build scalable server-side applications with Node.js, Express, and MongoDB.",
        description:
          "Learn to create RESTful APIs, handle authentication, work with databases, and deploy Node.js applications. Essential for aspiring backend developers.",
        schedules: [],
        duration: "7 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 199,
        isCertificateProvided: true,
        benefits:
          "Become a confident backend developer with skills in API development and database management.",
        status: "active",
        syllabus: [
          {
            title: "Express.js Fundamentals",
            description:
              "Setting up servers, routing, middleware, and handling HTTP requests and responses.",
          },
          {
            title: "Database Integration",
            description:
              "Working with MongoDB, Mongoose ODM, and implementing CRUD operations.",
          },
        ],
      },
      {
        title: "Python Programming for Beginners",
        slug: "python-programming-beginners",
        code: "6789",
        language: ["english"],
        overview:
          "Start your programming journey with Python, one of the most popular and versatile languages.",
        description:
          "Learn Python fundamentals, data structures, object-oriented programming, and build practical projects. Perfect for complete beginners to programming.",
        schedules: [],
        duration: "6 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 139,
        isCertificateProvided: true,
        benefits:
          "Gain a solid foundation in programming with one of the most in-demand languages.",
        status: "active",
        syllabus: [
          {
            title: "Python Basics",
            description:
              "Variables, data types, control structures, and functions. Writing your first Python programs.",
          },
          {
            title: "Object-Oriented Programming",
            description:
              "Classes, objects, inheritance, and building larger Python applications.",
          },
        ],
      },
      {
        title: "Data Science with Python",
        slug: "data-science-python",
        code: "7890",
        language: ["english"],
        overview:
          "Analyze data, create visualizations, and build machine learning models with Python.",
        description:
          "Learn pandas, NumPy, matplotlib, and scikit-learn to work with data. From data cleaning to machine learning, become a data science practitioner.",
        schedules: [],
        duration: "10 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 299,
        isCertificateProvided: true,
        benefits:
          "Master data analysis and machine learning with hands-on projects using real datasets.",
        status: "active",
        syllabus: [
          {
            title: "Data Analysis with Pandas",
            description:
              "Data cleaning, manipulation, and analysis using pandas and NumPy libraries.",
          },
          {
            title: "Machine Learning Basics",
            description:
              "Introduction to ML algorithms, model training, and evaluation using scikit-learn.",
          },
        ],
      },
      {
        title: "Digital Marketing Fundamentals",
        slug: "digital-marketing-fundamentals",
        code: "8901",
        language: ["english"],
        overview:
          "Master the essentials of digital marketing including SEO, social media, and content marketing.",
        description:
          "Learn how to create effective digital marketing campaigns, understand analytics, and grow online presence. Perfect for entrepreneurs and marketing professionals.",
        schedules: [],
        duration: "4 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 119,
        isCertificateProvided: true,
        benefits:
          "Develop practical marketing skills to boost online visibility and drive business growth.",
        status: "active",
        syllabus: [
          {
            title: "SEO & Content Marketing",
            description:
              "Search engine optimization, keyword research, and creating content that ranks.",
          },
          {
            title: "Social Media & Analytics",
            description:
              "Social media strategy, campaign management, and measuring ROI with analytics tools.",
          },
        ],
      },
      {
        title: "UI/UX Design Principles",
        slug: "ui-ux-design-principles",
        code: "9012",
        language: ["english"],
        overview:
          "Design user-friendly interfaces and create exceptional user experiences.",
        description:
          "Learn design thinking, prototyping, user research, and design tools like Figma. Create designs that users love and businesses need.",
        schedules: [],
        duration: "6 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 179,
        isCertificateProvided: true,
        benefits:
          "Develop design skills to create intuitive interfaces and improve user satisfaction.",
        status: "active",
        syllabus: [
          {
            title: "Design Fundamentals",
            description:
              "Color theory, typography, layout principles, and visual hierarchy.",
          },
          {
            title: "User Experience Design",
            description:
              "User research, wireframing, prototyping, and usability testing.",
          },
        ],
      },
      {
        title: "Mobile App Development with React Native",
        slug: "mobile-app-react-native",
        code: "0123",
        language: ["english"],
        overview:
          "Build cross-platform mobile applications using React Native framework.",
        description:
          "Create iOS and Android apps with a single codebase. Learn navigation, state management, and mobile-specific features to build professional mobile applications.",
        schedules: [],
        duration: "9 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 269,
        isCertificateProvided: true,
        benefits:
          "Develop mobile apps efficiently and enter the lucrative mobile development market.",
        status: "active",
        syllabus: [
          {
            title: "React Native Fundamentals",
            description:
              "Setting up development environment, components, styling, and navigation.",
          },
          {
            title: "Advanced Mobile Features",
            description:
              "Camera integration, push notifications, device APIs, and app store deployment.",
          },
        ],
      },
      {
        title: "DevOps and Cloud Computing",
        slug: "devops-cloud-computing",
        code: "1357",
        language: ["english"],
        overview:
          "Learn DevOps practices, cloud platforms, and automated deployment strategies.",
        description:
          "Master Docker, Kubernetes, CI/CD pipelines, and cloud services. Essential skills for modern software development and deployment.",
        schedules: [],
        duration: "8 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 229,
        isCertificateProvided: true,
        benefits:
          "Streamline development workflows and deploy applications with confidence.",
        status: "active",
        syllabus: [
          {
            title: "Containerization with Docker",
            description:
              "Docker basics, containerizing applications, and container orchestration.",
          },
          {
            title: "Cloud Deployment",
            description:
              "AWS/Azure basics, CI/CD pipelines, and automated deployment strategies.",
          },
        ],
      },
      {
        title: "Cybersecurity Fundamentals",
        slug: "cybersecurity-fundamentals",
        code: "2468",
        language: ["english"],
        overview:
          "Understand cybersecurity threats, defensive strategies, and ethical hacking basics.",
        description:
          "Learn about network security, encryption, vulnerability assessment, and incident response. Essential knowledge for protecting digital assets.",
        schedules: [],
        duration: "7 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 189,
        isCertificateProvided: true,
        benefits:
          "Develop security mindset and skills to protect organizations from cyber threats.",
        status: "active",
        syllabus: [
          {
            title: "Security Fundamentals",
            description:
              "Threat landscape, risk assessment, and security frameworks.",
          },
          {
            title: "Practical Security",
            description:
              "Penetration testing basics, vulnerability scanning, and incident response.",
          },
        ],
      },
      {
        title: "Blockchain and Cryptocurrency",
        slug: "blockchain-cryptocurrency",
        code: "3691",
        language: ["english"],
        overview:
          "Explore blockchain technology, smart contracts, and cryptocurrency fundamentals.",
        description:
          "Understand distributed ledger technology, create smart contracts, and learn about various blockchain platforms. Perfect for understanding the future of finance and technology.",
        schedules: [],
        duration: "6 weeks",
        thumbnail_img: "/uploads/thumbnail/1751960427291-course.png",
        price: 199,
        isCertificateProvided: true,
        benefits:
          "Stay ahead of technological trends and understand revolutionary blockchain applications.",
        status: "active",
        syllabus: [
          {
            title: "Blockchain Basics",
            description:
              "How blockchain works, consensus mechanisms, and cryptocurrency fundamentals.",
          },
          {
            title: "Smart Contract Development",
            description:
              "Writing smart contracts with Solidity and deploying on Ethereum network.",
          },
        ],
      },
    ];

    // Insert courses using insertMany, which will skip duplicates if unique constraints are violated
    await CourseSchema.insertMany(courses, { ordered: false });

    console.log("Completed seeding courses successfully!");
  } catch (error) {
    if (error.code === 11000) {
      console.log(
        "Some courses already exist (duplicate key error), skipping duplicates..."
      );
    } else {
      console.log("Error during seeding:", error.message);
    }
  } finally {
    console.log("Disconnecting from Database.");
  }
};
module.exports = seedCourses;
