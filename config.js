/* ============================================================
   NEXORA DIGITAL — site settings
   1) EmailJS  → paste the 3 PUBLIC values below (see README.md)
   2) Reviews  → replace the sample entries with real client feedback
   Never put passwords or EmailJS private keys in this file.
   ============================================================ */
window.NEXORA_EMAILJS = {
  publicKey:  'YOUR_EMAILJS_PUBLIC_KEY',   // Account → General → Public Key
  serviceId:  'YOUR_EMAILJS_SERVICE_ID',   // Email Services → Service ID
  templateId: 'YOUR_EMAILJS_TEMPLATE_ID',  // Email Templates → Template ID
  toEmail:    'desighub1@gmail.com'
};

/* Reviews: rating is 1–5. Set sample:false (or delete the line) for real ones.
   The rating panel (average + bars) is calculated automatically.
   While any entry has sample:true, a "Sample reviews" tag is shown. */
window.NEXORA_REVIEWS = [
  { name:'Emily Carter',  role:'Website design',  rating:5, sample:true, text:'Communication was clear from day one, and the new website concept was presented with real thought behind every choice.' },
  { name:'Omar Hassan',   role:'AI workflow',     rating:5, sample:true, text:'A smooth project discussion with practical ideas for automating customer inquiries.' },
  { name:'Sophia Miller', role:'Branding',        rating:5, sample:true, text:'The visual direction felt modern, cohesive and easy to understand.' },
  { name:'Daniel Brooks', role:'Data & analytics',rating:4, sample:true, text:'The dashboard layout made complex information much easier to follow for our whole team.' }
];
