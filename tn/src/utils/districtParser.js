export const TN_DISTRICTS = [
  "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri",
  "Dindigul", "Erode", "Kallakurichi", "Kancheepuram", "Kanyakumari", "Karur",
  "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris",
  "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivagangai",
  "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli",
  "Tirupattur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore",
  "Viluppuram", "Virudhunagar"
];

// Normalize the district names to make them easier to match
const normalizedDistricts = TN_DISTRICTS.map(d => ({
  name: d,
  matchTerms: [d.toLowerCase(), d.replace('i', 'y').toLowerCase() /* e.g. Tiruchirappalli vs Trichy handled elsewhere maybe */]
}));

// Add specific aliases for robust matching
const aliases = {
  "trichy": "Tiruchirappalli",
  "thiruchirappalli": "Tiruchirappalli",
  "thiruvallur": "Tiruvallur",
  "villupuram": "Viluppuram",
  "kanyakumari": "Kanyakumari",
  "kanchi": "Kancheepuram",
  "ooty": "Nilgiris"
};

export const parseDistrict = (collegeName) => {
  const lowerName = collegeName.toLowerCase();
  
  // First pass: check direct aliases
  for (const [alias, actual] of Object.entries(aliases)) {
    if (lowerName.includes(alias)) {
      return actual;
    }
  }

  // Second pass: general district check
  for (const { name, matchTerms } of normalizedDistricts) {
    for (const term of matchTerms) {
      if (lowerName.includes(term)) {
        return name;
      }
    }
  }

  return "Unknown District";
};
