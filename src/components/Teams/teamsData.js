/**
 * Data for the Teams section. Edit this file to update the roster.
 *
 * Person     { id, name, designation, role, photo?, domains?, bio?, links?: { github?, linkedin? } }
 * Member     { id, name, domain, status }
 *
 * Do not add phone numbers: this file ships to the browser.
 */

import { regNo } from "./regNumbers";

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const person = (name, designation, role, extra) => ({
  id: slug(name),
  name,
  designation,
  role,
  ...extra,
});

export const leadership = [
  person("Sakthi Harish", "Vice President", "Club leadership"),
  person("Monisha", "Joint Vice President", "Club leadership"),
  person("Mayank Tawani", "Joint Vice President", "Club leadership"),
  person("Shreya Ganesh", "Secretary", "Core Team 2026–27"),
  person("Paridhi Mittal", "Joint Secretary", "Core Team 2026–27"),
  person("Dharsan Devaraj", "Joint Secretary", "Core Team 2026–27"),
];

const organiser = (name, ...domains) =>
  person(name, "Organiser", domains.join(" · "), { domains });

const shuffle = (items) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const pinnedOrganisers = [
  organiser("Rohan A M", "Technical"),
  organiser("Smriti Prakash", "Content", "Non-Technical"),
];

const otherOrganisers = [
  organiser("Harikrishna", "Technical"),
  organiser("Rahul", "Technical"),
  organiser("Arushi Jain", "Technical"),
  organiser("Harshini Shree", "Content", "Logistics"),
  organiser("Tanishka Bajpai", "Content", "Social Media"),
  organiser("Himank Sharma", "Content"),
  organiser("Prathyush Haran", "Logistics", "Sponsorship"),
  organiser("Madhuri", "Logistics", "Non-Technical"),
  organiser("Janavi", "Non-Technical"),
  organiser("Monalisa", "Non-Technical"),
  organiser("Ashish", "Publicity", "Social Media"),
  organiser("Soniya", "Publicity"),
  organiser("Pranathi", "Publicity"),
  organiser("Pushpanjali", "Publicity"),
  organiser("Rohan G", "Social Media", "Sponsorship", "Creatives"),
  organiser("Nikshitha Sri", "Creatives"),
];

export const organisers = [...pinnedOrganisers, ...shuffle(otherOrganisers)];

const roster = {
  Technical: [
    "PS Haneeshwar", "Sanjai BJ", "Vismitha Kothapalli", "Vivaan Pavan", "Ujaan Basu",
    "Sharanya Sharma", "Kabir Singh Chadha", "Anmol", "Naina", "Jasmini",
  ],
  Creatives: [
    "Tapaswini Pakanati", "Archies Mishra", "Kartik Parashar", "Aruljothi", "Ananya Adini",
    "Sujal Sharma", "Meraz Khan", "Shreyash", "Shreyansh",
  ],
  Content: [
    "Aryan Yadav", "N Sai Harika", "Vedang Agarwal", "Franklin Jerry", "Divyansh Sanadhya",
    "Harsha Vardhan", "Sudherssan",
  ],
  "Non-Technical": [
    "Amirtha B", "Bhavana Bollineni", "Shivani Sarangi", "Tanvi Addepalli", "Ravtej Bakshi",
    "Trishna G", "Madhumitha", "Mohana", "Shriya S",
  ],
  Logistics: ["Dhivya Hemakannan", "Sharves Ponmithran", "Srikakulam Venkat", "Keshav Arora"],
  Publicity: [
    "Harshaa Vardhini R", "Thilak Govind S S", "K Sai Rohit", "T Sai Thanvitha", "Dharshini S",
    "Naga Dhatri Kallur", "Mahmood Milhaan",
  ],
  "Social Media": ["S Ritish", "Naman Kaushik", "B Pavan", "Reem Fathima", "Melinda", "Sayandeep Kar"],
  Sponsorship: [
    "Akshat Gupta", "Anushka Jain", "Aditi Singh", "Atulya Sahay", "Akshitha G",
    "Shreeya Jha", "Shivranjani Singh", "Krish Aravind PA",
  ],
};

export const members = Object.entries(roster).flatMap(([domain, names]) =>
  names.map((name, i) => ({
    id: slug(name),
    name,
    domain,
    status: "Member",
    regNo: regNo(domain, i),
  })),
);

/** The club's announced "Leaderboard" line-up. No scores were published, so it is unranked. */
export const announcedBoard = [
  "Mahir Raj", "Tharun Abhinav", "Suhas Sudheer", "Ayush Yadav",
  "Nivashini", "Priyanshu", "Yatharth Saxena", "Ganesh",
].map((name) => ({ id: slug(name), name }));
