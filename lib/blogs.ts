export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string; // ISO
  readMinutes: number;
  icon: "ear" | "nose" | "throat" | "award" | "history";
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "ent-care-centre-old-goa",
    title: "Jagvani Health & Wellness Clinic: Your ENT Care Centre in Old Goa",
    description:
      "Why we opened an ENT clinic in Old Goa, what we treat, and what you can expect when you walk in with an ear, nose or throat problem.",
    category: "About the clinic",
    date: "2026-12-01",
    readMinutes: 4,
    icon: "history",
    body: [
      { type: "p", text: "Most people don't think about their ears, nose or throat until something goes wrong. Then it's all they can think about. A blocked ear makes every conversation tiring. A sinus that won't clear ruins sleep for weeks. A child with yet another ear infection means another night of crying and another day off school." },
      { type: "p", text: "Jagvani Health & Wellness Clinic was set up in Old Goa so that people living in and around Kadamba Plateau have a proper ENT clinic close by, one where they can be heard, examined carefully and treated without being rushed out of the door." },
      { type: "h2", text: "What we look after" },
      { type: "p", text: "The clinic offers specialised ENT consultations for both children and adults. In a typical week we see a real mix of problems:" },
      { type: "ul", items: [
        "Ear infections, ear pain, blocked ears and hearing difficulties",
        "Sinus problems, nasal blockage and nasal allergies",
        "Sore throats, tonsillitis and changes in the voice",
        "Dizziness, vertigo and balance problems",
        "Common ENT problems in children, such as adenoids and recurring ear infections",
      ] },
      { type: "p", text: "Some of these are simple to fix in one visit. Others take a bit of detective work. Either way, the starting point is the same: understanding exactly what is going on before deciding what to do about it." },
      { type: "h2", text: "How we approach treatment" },
      { type: "p", text: "Three things guide everything we do here: personalised treatment, accurate diagnosis and compassionate care. That sounds like something every clinic would say, so here is what it means in practice." },
      { type: "p", text: "Personalised means your plan is built around you. A busy teacher with a hoarse voice and a retired fisherman with the same symptom may need quite different advice. Accurate diagnosis means we take a full history, examine you properly, and use tools like nasal and throat endoscopy when they help us see the problem clearly. Compassionate means we explain things in plain language, in English, Hindi, Bengali or Sanskrit, and we don't push treatment you don't need." },
      { type: "quote", text: "Wherever it is appropriate, we start with conservative treatment. Surgery is recommended only when it is genuinely necessary." },
      { type: "h2", text: "Who leads the clinic" },
      { type: "p", text: "The clinic is led by Dr. Anushri Mukhopadhyay, an ENT specialist (MBBS, MS ENT, DNB) with more than 20 years in medicine. Her aim is simple: to help patients manage their ENT health through the right medical care and honest, professional guidance." },
      { type: "h2", text: "Finding us" },
      { type: "p", text: "We are at A-215, 2nd Floor, Expat Vida, Kadamba Plateau, Old Goa, just above Lenskart. The clinic is open Monday to Saturday, 10 am to 1 pm and 4 pm to 8 pm. If you have been searching for an ENT clinic in Old Goa or an ENT specialist in Goa, you are welcome to visit us for a consultation." },
    ],
  },
  {
    slug: "meet-dr-anushri-mukhopadhyay",
    title: "Meet Dr. Anushri Mukhopadhyay, ENT Specialist in Old Goa",
    description:
      "A closer look at the doctor behind Jagvani Health & Wellness Clinic: her training, her experience, and how she likes to work with patients.",
    category: "Our doctor",
    date: "2026-12-03",
    readMinutes: 4,
    icon: "award",
    body: [
      { type: "p", text: "Choosing a doctor is personal. You are trusting someone with your health, and often with worries you haven't shared with anyone else. So it helps to know a little about who you will be sitting across from." },
      { type: "p", text: "Dr. Anushri Mukhopadhyay is an ENT specialist practising at Jagvani Health & Wellness Clinic in Old Goa. She treats a wide range of ear, nose and throat conditions in patients of every age, from toddlers with ear infections to grandparents struggling with dizziness." },
      { type: "h2", text: "Training and experience" },
      { type: "p", text: "Dr. Mukhopadhyay holds an MBBS, an MS in ENT and a DNB. Over more than two decades in medicine she has worked in clinical practice, in government health services with the Department of Health & Family Welfare, Government of Chhattisgarh (including association with G20-related activities), and later in corporate healthcare. That mix of public health, hospital medicine and workplace wellness gives her a broad view of how illness affects people's daily lives." },
      { type: "h2", text: "What she treats" },
      { type: "ul", items: [
        "Ear infections and hearing problems",
        "Sinusitis and nasal allergies",
        "Throat infections and voice problems",
        "Vertigo and balance disorders",
        "ENT conditions in children",
      ] },
      { type: "p", text: "Her particular area of interest is endoscopy of the nose and throat. A thin camera lets her look directly at the sinuses, the back of the nose and the voice box. It is quick, done in the clinic, and often answers questions that would otherwise take several visits." },
      { type: "h2", text: "How she works" },
      { type: "p", text: "Her consultations are built around listening. They follow a clear order: a detailed history first, then a careful examination, then any tests that are actually needed, and finally a plain explanation of what is wrong and what can be done about it." },
      { type: "p", text: "She prefers conservative treatment wherever it makes sense and recommends surgery only when there is a real medical need for it. Every plan is made for the individual in front of her, not copied from a template." },
      { type: "p", text: "She is comfortable consulting in English, Hindi, Bengali and Sanskrit, which many patients find puts them at ease straight away." },
      { type: "h2", text: "Booking a visit" },
      { type: "p", text: "If you have an ear, nose or throat problem that has been bothering you, you can book a consultation with Dr. Anushri Mukhopadhyay at Jagvani Health & Wellness Clinic, Old Goa. The fee is approximately ₹500–₹700. Message the clinic on WhatsApp at +91 70666 01725 or call +91 85540 01561." },
    ],
  },
  {
    slug: "ear-nose-throat-treatment-goa",
    title: "Comprehensive Ear, Nose and Throat Treatment in Goa",
    description:
      "A practical guide to the ENT problems we see most often, from ear pain and sinusitis to tonsillitis and children's adenoids, and when it's time to get them checked.",
    category: "ENT health",
    date: "2026-12-05",
    readMinutes: 5,
    icon: "ear",
    body: [
      { type: "p", text: "The ear, nose and throat are connected, both literally and in how problems spread between them. A cold that starts in the nose can end up in the ear. Allergies that block the nose can leave you with a dry, sore throat every morning. That's one reason an ENT specialist looks at all three together." },
      { type: "p", text: "These conditions are rarely dramatic, but they wear you down. Poor sleep, constant tiredness, trouble hearing in meetings, a voice that gives out by evening. At Jagvani Health & Wellness Clinic in Old Goa, we treat a wide range of them. Here is a quick guide to what we see and when it is worth getting checked." },
      { type: "h2", text: "Ear care" },
      { type: "p", text: "We regularly see ear pain, ear infections, blocked ears, hearing difficulties, tinnitus (ringing or buzzing in the ears) and ear discharge." },
      { type: "p", text: "A blocked ear is often just wax, which can be removed safely in the clinic. Please resist the cotton bud, which usually pushes it further in. Discharge, ongoing pain or any drop in hearing should be examined, though. Sudden hearing loss in one ear is one of the few ENT problems that needs to be seen the same day." },
      { type: "h2", text: "Nose and sinus care" },
      { type: "p", text: "Sinusitis, nasal blockage, nasal allergies, frequent sneezing, a deviated nasal septum and nasal polyps are among the most common reasons people come to see us." },
      { type: "p", text: "Many patients have been using nasal sprays or tablets for months without knowing why the problem keeps coming back. A nasal endoscopy in the clinic often shows the answer in a few minutes, whether that is swelling, a bend in the septum or a small polyp. Once the cause is clear, the treatment usually makes much more sense." },
      { type: "h2", text: "Throat and voice care" },
      { type: "p", text: "Tonsillitis, a persistent sore throat, voice changes, hoarseness and difficulty swallowing all fall under throat and voice care." },
      { type: "p", text: "Teachers, singers, salespeople and anyone who talks for a living tend to notice voice problems first. As a rule of thumb, hoarseness that lasts more than two or three weeks deserves a look. Throat endoscopy lets us see the voice box directly and check what's going on." },
      { type: "h2", text: "Children's ENT care" },
      { type: "p", text: "Children get their own share of ENT problems: recurrent ear infections, enlarged adenoids, tonsil problems and hearing concerns." },
      { type: "p", text: "Parents often notice the signs before the child can describe them. Snoring, breathing through the mouth, turning the TV up, not answering when called, or falling behind in class can all point to an ENT cause. Most of these can be managed without surgery, and we always explain the options to parents before deciding anything." },
      { type: "h2", text: "When should you see an ENT specialist?" },
      { type: "ul", items: [
        "Symptoms that have lasted more than two to three weeks",
        "Problems that keep coming back, such as repeated sinus or throat infections",
        "Any change in hearing, or ringing in the ears",
        "Hoarseness, trouble swallowing or a lump in the neck",
        "Dizziness or a spinning sensation",
      ] },
      { type: "quote", text: "Early, accurate diagnosis almost always means simpler treatment." },
      { type: "p", text: "If any of this sounds familiar, consult Dr. Anushri Mukhopadhyay at Jagvani Health & Wellness Clinic, Old Goa, for a proper diagnosis, personalised treatment and professional ENT care in Goa." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
