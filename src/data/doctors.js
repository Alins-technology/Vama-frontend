import dhananjay from "../assets/doctors/Dhananjay.webp";
import prerna from "../assets/doctors/Prerna.webp";
import suman from "../assets/doctors/Suman.webp";
import nabam from "../assets/doctors/Nabam.webp";
import anjali from "../assets/doctors/Anjali.webp";
import shivani from "../assets/doctors/shivani.webp";
import archana from "../assets/doctors/Archana.webp";
import bushra from "../assets/doctors/Bushra.webp";
import puma from "../assets/doctors/Puma.webp";
import sayeed from "../assets/doctors/Sayeed.webp";
import priyanka from "../assets/doctors/Priyanka.webp";
import aishwarya from "../assets/doctors/Aishwarya.webp";

export const doctors = [
  {
    name: "Dr. Aishwarya",
    role: "MD Dermatologist",
    branch: "Indirapuram Branch",
    slug: "indirapuram",
    photo: aishwarya,
  },
  {
    name: "Dr. Dhananjay",
    role: "MD Dermatologist",
    branch: "Noida Branch",
    slug: "noida",
    photo: dhananjay,
  },
  {
    name: "Dr. Prerna",
    role: "Cosmetologist",
    branch: "Lucknow Branch",
    slug: "lucknow",
    photo: prerna,
  },
  {
    name: "Dr. Suman",
    role: "Specialist",
    branch: "",
    slug: null,
    photo: suman,
  },
  {
    name: "Dr. Sadia Sadaf",
    role: "BUMS, MD Dermatologist",
    branch: "Lucknow Branch (On Call)",
    slug: "lucknow",
    photo: null,
  },
  {
    name: "Dr. Nabam Nunia",
    role: "MBBS, Cosmetologist & Trichologist",
    branch: "Agra Branch",
    slug: "agra",
    photo: nabam,
  },
  {
    name: "Dr. Anjali",
    role: "BDS, Cosmetologist",
    branch: "Kanpur Branch",
    slug: "kanpur",
    photo: anjali,
  },
  {
    name: "Dr. Shivani",
    role: "BDS, Cosmetologist",
    branch: "Kanpur Branch",
    slug: "kanpur",
    photo: shivani,
  },
  {
    name: "Dr. Archana Singh",
    role: "MBBS, MD Dermatologist",
    branch: "Lajpat Nagar Branch",
    slug: "lajpat-nagar",
    photo: archana,
  },
  {
    name: "Dr. Bushra Shahid",
    role: "MBBS, MD Dermatologist",
    branch: "Noida Branch",
    slug: "noida",
    photo: bushra,
  },
  {
    name: "Dr. Puma Nyare",
    role: "BHMS, Cosmetologist",
    branch: "Lajpat Nagar Branch",
    slug: "lajpat-nagar",
    photo: puma,
  },
  {
    name: "Dr. Sayeed",
    role: "Cosmetologist",
    branch: "Lajpat Nagar Branch",
    slug: "lajpat-nagar",
    photo: sayeed,
  },
  {
    name: "Dr. Priyanka",
    role: "Cosmetologist",
    branch: "Lajpat Nagar Branch",
    slug: "lajpat-nagar",
    photo: priyanka,
  },
];

// Doctors grouped by clinic slug (see data/locations.js) — used on the Clinics page
// to show who's stationed where. Doctors with no fixed branch (slug: null) are omitted.
export function doctorsAtClinic(slug) {
  return doctors.filter((d) => d.slug === slug);
}
