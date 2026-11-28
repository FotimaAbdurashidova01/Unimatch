import React, { createContext, useState, useContext } from 'react';
import stanford from './assets/stanford.jpg';
import ASU from './assets/ASU.png';
import Oxford from './assets/Oxford.png';
import Toronto from './assets/Toronto.png';
import ETH from './assets/ETH.png';
import NUS from './assets/NUS.png';
import Melbourne from './assets/Melbourne.png';
import LSE from './assets/LSE.png';

const INITIAL_INSTITUTIONS = [
  { id: 1, name: "Stanford University", image: stanford, location: "Stanford, USA", type: "Private", tuition: 60000, campus: "Suburban", major: "STEM", minGPA: 3.9, minSAT: 1550, minIELTS: 7.5, overview: "Stanford University is a prestigious private research university known for its entrepreneurial spirit and cutting-edge research. Located in the heart of Silicon Valley, Stanford offers exceptional programs in engineering, business, and the sciences.", keywords: ["Growth mindset", "Novel perspective", "Inquiry-based", "Interdisciplinary"], scholarships: ["Merit-Based"], tuitionDisplay: "$57,693/year", baseAcceptance: 4, openDate: "2024-09-01", closeDate: "2025-01-05", body: "17,249" },
  { id: 2, name: "Arizona State", image: ASU, location: "Tempe, USA", type: "Public", tuition: 30000, campus: "Urban", major: "Business", minGPA: 3.0, minSAT: 1180, minIELTS: 6.5, overview: "ASU is a comprehensive public research university, measured not by whom it excludes, but by whom it includes and how they succeed. It is ranked #1 in the U.S. for innovation.", keywords: ["Inclusive", "Innovation", "Public value", "Social impact"], scholarships: ["New American"], tuitionDisplay: "$30,000/year", baseAcceptance: 88, openDate: "2025-08-01", closeDate: "2026-05-01", body: "75,000" },
  { id: 3, name: "Oxford University", image: Oxford, location: "Oxford, UK", type: "Public", tuition: 40000, campus: "Urban", major: "Arts & Humanities", minGPA: 3.8, minSAT: 1470, minIELTS: 7.5, overview: "As the oldest university in the English-speaking world, Oxford is a unique and historic institution.", keywords: ["Super-curricular", "Critical engagement", "Independent thought"], scholarships: ["Rhodes"], tuitionDisplay: "£30,000/year", baseAcceptance: 17, openDate: "2025-09-01", closeDate: "2026-01-15", body: "24,000" },
  { id: 4, name: "University of Toronto", image: Toronto, location: "Toronto, Canada", type: "Public", tuition: 45000, campus: "Urban", major: "STEM", minGPA: 3.7, minSAT: 1350, minIELTS: 7.0, overview: "U of T is Canada's leading institution of learning, discovery, and knowledge creation.", keywords: ["Advocacy", "Research passion", "Global impact"], scholarships: ["Pearson"], tuitionDisplay: "$45,000/year", baseAcceptance: 43, openDate: "2024-10-01", closeDate: "2025-02-01", body: "60,000" },
  { id: 5, name: "ETH Zurich", image: ETH, location: "Zurich, CH", type: "Public", tuition: 1500, campus: "Urban", major: "STEM", minGPA: 3.8, minSAT: 1400, minIELTS: 7.0, overview: "ETH Zurich is one of the world's leading universities in science and technology.", keywords: ["Technical precision", "Scientific rigor", "Mathematical aptitude"], scholarships: ["Excellence"], tuitionDisplay: "$1,500/year", baseAcceptance: 27, openDate: "2024-11-01", closeDate: "2025-03-15", body: "22,000" },
  { id: 6, name: "NUS Singapore", image: NUS, location: "Singapore, SG", type: "Public", tuition: 20000, campus: "Urban", major: "STEM", minGPA: 3.9, minSAT: 1500, minIELTS: 7.5, overview: "The National University of Singapore is a leading global university centered in Asia.", keywords: ["Entrepreneurial spirit", "Societal contribution", "Global vision"], scholarships: ["ASEAN"], tuitionDisplay: "$20,000/year", baseAcceptance: 5, openDate: "2025-01-01", closeDate: "2025-03-31", body: "30,000" },
  { id: 7, name: "Melbourne University", image: Melbourne, location: "Melbourne, AU", type: "Public", tuition: 35000, campus: "Urban", major: "Pre-Med", minGPA: 3.5, minSAT: 1300, minIELTS: 7.0, overview: "The University of Melbourne is a public research university located in Australia.", keywords: ["Clinical focus", "Community health", "Evidence-based"], scholarships: ["Melbourne Int."], tuitionDisplay: "$35,000/year", baseAcceptance: 70, openDate: "2025-02-01", closeDate: "2025-05-30", body: "50,000" },
  { id: 8, name: "LSE", image: LSE, location: "London, UK", type: "Public", tuition: 25000, campus: "Urban", major: "Business", minGPA: 3.7, minSAT: 1450, minIELTS: 7.5, overview: "The London School of Economics is a public research university located in London, England.", keywords: ["Analytical thinking", "Policy interest", "Social responsibility"], scholarships: ["LSE Support"], tuitionDisplay: "£25,000/year", baseAcceptance: 9, openDate: "2024-10-01", closeDate: "2025-01-15", body: "11,000" }
];

const INITIAL_APP_COUNTS = {
  1: 1842, 2: 3210, 3: 980, 4: 1540, 5: 720, 6: 2100, 7: 1390, 8: 870
};

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [institutions, setInstitutions] = useState(INITIAL_INSTITUTIONS);
  const [appCounts, setAppCounts] = useState(INITIAL_APP_COUNTS);

  const addInstitution = (inst) => {
    const newInst = { ...inst, id: Date.now() };
    setInstitutions(prev => [...prev, newInst]);
    setAppCounts(prev => ({ ...prev, [newInst.id]: Math.floor(Math.random() * 500) + 100 }));
  };

  const updateInstitution = (id, data) => {
    setInstitutions(prev => prev.map(i => i.id === id ? { ...i, ...data } : i));
  };

  const removeInstitution = (id) => {
    setInstitutions(prev => prev.filter(i => i.id !== id));
    setAppCounts(prev => { const n = { ...prev }; delete n[id]; return n; });
  };

  return (
    <AdminContext.Provider value={{ institutions, appCounts, addInstitution, updateInstitution, removeInstitution }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => useContext(AdminContext);