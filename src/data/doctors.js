import dhananjay from "../assets/doctors/Dhananjay.webp";
import prerna from "../assets/doctors/Prerna.webp";
import nabam from "../assets/doctors/Nabam.webp";
import anjali from "../assets/doctors/Anjali.webp";
import archana from "../assets/doctors/Archana.webp";
import bushra from "../assets/doctors/Bushra.webp";
import puma from "../assets/doctors/Puma.webp";
import priyanka from "../assets/doctors/Priyanka.webp";
import aishwarya from "../assets/doctors/Aishwarya.webp";
import swapnil from "../assets/doctors/Swapnil.webp";
import deepti from "../assets/doctors/Deepti.webp";
import molly from "../assets/doctors/Molly.webp";
import anubhuti from "../assets/doctors/Anubhuti.webp";
import kajal from "../assets/doctors/Kajal.webp";

// Current doctors by clinic (team list, 10 Dec 2026).
// `slug` matches a clinic slug in data/locations.js; `slugs` lists every clinic
// a doctor visits. Doctors without a photo yet have photo: null.
export const doctors = [
  // Indirapuram
  { name: "Dr. Aishwarya", role: "MBBS, MD Dermatologist", branch: "Indirapuram Branch", slug: "indirapuram", photo: aishwarya },
  { name: "Dr. Deepti Anand", role: "BHMS, Cosmetologist", branch: "Indirapuram Branch", slug: "indirapuram", photo: deepti },
  // Noida
  { name: "Dr. Archana Singh", role: "MBBS, MD Dermatologist", branch: "Noida Branch", slug: "noida", photo: archana },
  { name: "Dr. Bushra Shahid", role: "MBBS, MD Dermatologist", branch: "Noida Branch", slug: "noida", photo: bushra },
  { name: "Dr. Kajal Rajdhar", role: "BDS, PG Diploma in Clinical Cosmetology", branch: "Noida Branch", slug: "noida", photo: kajal },
  // Lajpat Nagar
  { name: "Dr. Dhananjay", role: "MBBS, MD Dermatologist", branch: "Lajpat Nagar Branch", slug: "lajpat-nagar", photo: dhananjay },
  { name: "Dr. Priyanka Keisham", role: "BHMS, Cosmetologist", branch: "Lajpat Nagar Branch", slug: "lajpat-nagar", photo: priyanka },
  { name: "Dr. Puma Nyare", role: "BHMS, EMS, Cosmetologist", branch: "Lajpat Nagar Branch", slug: "lajpat-nagar", photo: puma },
  // Lucknow (Gomti Nagar and Ashiyana)
  { name: "Dr. Neha Khan", role: "MBBS, MD Dermatologist", branch: "Lucknow (Gomti Nagar & Ashiyana)", slug: "lucknow", slugs: ["lucknow", "lucknow-sharda-nagar"], photo: null },
  { name: "Dr. Prerna", role: "BHMS, Cosmetologist", branch: "Lucknow (Gomti Nagar) Branch", slug: "lucknow", photo: prerna },
  { name: "Dr. Anubhuti", role: "BDS, Cosmetologist", branch: "Lucknow (Ashiyana) Branch", slug: "lucknow-sharda-nagar", photo: anubhuti },
  // Agra
  { name: "Dr. Nabam Nunia", role: "MBBS, Cosmetologist & Trichologist", branch: "Agra Branch", slug: "agra", photo: nabam },
  { name: "Dr. Molly Khumanthem", role: "BDS, Cosmetologist", branch: "Agra Branch", slug: "agra", photo: molly },
  // Kanpur
  { name: "Dr. Swapnil", role: "MBBS, MD, Gynae-Cosmetologist", branch: "Kanpur Branch", slug: "kanpur", photo: swapnil },
  { name: "Dr. Anjali Mishra", role: "BDS, Cosmetologist", branch: "Kanpur Branch", slug: "kanpur", photo: anjali },
];

// Doctors at a clinic (by clinic slug from data/locations.js).
export function doctorsAtClinic(slug) {
  return doctors.filter((d) => (d.slugs || [d.slug]).includes(slug));
}
