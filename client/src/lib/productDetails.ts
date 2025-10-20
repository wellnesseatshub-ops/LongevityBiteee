export const productDetails: Record<string, {
  howItWorks: string;
  ingredients: { name: string; benefit: string }[];
  additionalSections: { title: string; content: string }[];
}> = {
  mitolyn: {
    howItWorks: "Mitolyn operates through mitochondrial optimization—targeting the 'powerhouses' of your cells responsible for converting nutrients into energy. As we age, especially after 40, our mitochondrial function declines, slowing metabolism and making weight loss increasingly difficult. This supplement works to restore your body's natural fat-burning capacity at the cellular level by promoting mitochondrial biogenesis, enhancing energy production efficiency, boosting fat oxidation, and reducing oxidative stress that damages cells.",
    ingredients: [
      { name: "Maqui Berry", benefit: "Antioxidant powerhouse that reduces oxidative stress, improves insulin sensitivity, and enhances mitochondrial function" },
      { name: "Rhodiola Rosea", benefit: "Adaptogen that reduces fatigue, improves endurance, regulates cortisol, and supports stress resilience" },
      { name: "Haematococcus (Astaxanthin)", benefit: "Super antioxidant that protects mitochondria from oxidative damage and supports cellular efficiency" },
      { name: "Amla (Indian Gooseberry)", benefit: "Rich in Vitamin C, supports fat metabolism and reduces inflammation throughout the body" },
      { name: "Theobroma Cacao", benefit: "Promotes mitochondrial biogenesis, regulates blood pressure, and enhances mood naturally" },
      { name: "Schisandra Berry", benefit: "Supports liver health and detoxification while maintaining skin elasticity with powerful antioxidants" }
    ],
    additionalSections: [
      {
        title: "Results Timeline",
        content: "Most users report subtle energy improvements and reduced cravings within the first 1-2 weeks. By weeks 3-4, you'll notice a significant energy boost and initial weight loss. The most dramatic results appear after 8-12 weeks of consistent use, with sustained weight loss and visible body composition changes. For best results, especially if you're over 40, commit to at least 90 days of daily use."
      },
      {
        title: "Who Should Use Mitolyn",
        content: "This supplement is ideal for adults over 35-40 experiencing metabolic slowdown, those with stubborn weight gain despite diet and exercise efforts, anyone seeking stimulant-free energy support, and individuals dealing with fatigue and low energy levels. It's not recommended for pregnant or nursing women, those under 18, or people seeking instant overnight results."
      }
    ]
  },
  prostavive: {
    howItWorks: "ProstaVive addresses prostate health through multiple synergistic mechanisms. It reduces chronic inflammation in the prostate gland, balances hormone levels by inhibiting DHT conversion, improves blood flow and oxygen delivery to prostate tissue, and targets stromal cell proliferation—a hidden cause of prostate enlargement identified by recent research. The formula also enhances urinary function by reducing bladder pressure and improving flow.",
    ingredients: [
      { name: "Saw Palmetto", benefit: "Blocks the enzyme that converts testosterone to DHT, reducing prostate enlargement and urinary frequency" },
      { name: "Beta-Sitosterol", benefit: "Plant sterol that improves urinary flow, reduces bladder residual volume, and relaxes bladder muscles" },
      { name: "Pygeum Africanum", benefit: "Anti-inflammatory African tree bark that reduces urinary urgency, nighttime trips, and discomfort" },
      { name: "Nettle Root", benefit: "Balances hormones and reduces DHT levels while decreasing urinary frequency and urgency" },
      { name: "Tongkat Ali", benefit: "Boosts testosterone production naturally, enhances libido, and supports prostate circulation" },
      { name: "Ashwagandha", benefit: "Reduces stress hormones, supports hormonal balance, and provides anti-inflammatory benefits" },
      { name: "Panax Ginseng", benefit: "Improves circulation to the prostate, enhances libido, and boosts physical performance and immunity" },
      { name: "Zinc", benefit: "Critical for prostate health, testosterone production, immune function, and reducing inflammation" }
    ],
    additionalSections: [
      {
        title: "Clinical Evidence",
        content: "Multiple peer-reviewed studies support ProstaVive's ingredients. A 24-month study with 320 participants using Saw Palmetto showed improved urinary flow and reduced inflammation. Pygeum research demonstrated notably enhanced urinary comfort after 18 months. Beta-sitosterol studies confirmed improved bladder evacuation after one year of use."
      },
      {
        title: "What to Expect",
        content: "Most users report noticeable improvements within 2-3 weeks of consistent daily use. You'll experience fewer nighttime bathroom trips, stronger and more complete urine flow, reduced urgency and frequency, better bladder control, and increased energy throughout the day. For optimal benefits, use ProstaVive daily for at least 60-90 days."
      }
    ]
  },
  prodentim: {
    howItWorks: "ProDentim takes a fundamentally different approach from traditional dental products. Instead of killing all bacteria like mouthwashes do, it repopulates your oral cavity with beneficial bacteria. The chewable format allows 3.5 billion CFUs of probiotics to colonize directly where dental issues begin. These good bacteria work continuously to crowd out harmful bacteria, reduce inflammation, support enamel health, and maintain a balanced oral microbiome.",
    ingredients: [
      { name: "Lactobacillus Paracasei", benefit: "Supports gum health, reduces inflammation, and prevents harmful plaque buildup" },
      { name: "Lactobacillus Reuteri", benefit: "Provides anti-inflammatory properties and supports healthy gum tissue while reducing periodontal pathogens" },
      { name: "Bifidobacterium Lactis BL-04", benefit: "Enhances immune function and supports both respiratory and gut health" },
      { name: "BLIS K-12", benefit: "Specifically targets bad breath-causing bacteria and supports upper respiratory health" },
      { name: "BLIS M-18", benefit: "Helps prevent plaque formation and supports the health of tooth enamel" },
      { name: "Inulin", benefit: "Prebiotic fiber that nourishes good bacteria in both the mouth and gut" },
      { name: "Malic Acid", benefit: "Found naturally in strawberries, supports enamel strength and natural teeth whitening" },
      { name: "Peppermint", benefit: "Natural anti-inflammatory that freshens breath and soothes irritated gums" }
    ],
    additionalSections: [
      {
        title: "Beyond Oral Health",
        content: "The benefits of ProDentim extend beyond your mouth. The probiotic strains boost immune response in the oral cavity, which can benefit your overall gut microbiome. The BLIS strains specifically support sinus and respiratory health, helping you breathe easier and reducing the frequency of colds and infections."
      },
      {
        title: "How to Use",
        content: "Take one chewable tablet daily, preferably after brushing in the morning. Chew slowly to allow the probiotics to coat your mouth thoroughly. Results typically appear after consistent daily use for 2-8 weeks as your oral microbiome rebalances. ProDentim complements your existing routine—it doesn't replace regular brushing and flossing."
      }
    ]
  },
  gluco6: {
    howItWorks: "Gluco6 targets a breakthrough discovery in blood sugar management: GLUT-4 receptor function. GLUT-4 receptors are responsible for transporting approximately 80% of glucose from your bloodstream into muscle and fat cells. When these receptors become overloaded from constant insulin surges, blood sugar regulation fails. Gluco6's formula enhances GLUT-4 activity, helping your muscles absorb glucose more efficiently and stabilizing blood sugar levels naturally.",
    ingredients: [
      { name: "Sukre", benefit: "Healthy sugar alternative that reduces pressure on GLUT-4 receptors, slows sugar absorption, and prevents blood sugar spikes" },
      { name: "Gymnema Sylvestre", benefit: "Reduces sugar absorption in the intestines, lowers sweet food cravings, and helps stabilize blood sugar levels" },
      { name: "Chromium Picolinate", benefit: "Essential mineral for carbohydrate and lipid metabolism that significantly improves insulin sensitivity" },
      { name: "Cinnamon Bark Extract", benefit: "Provides anti-inflammatory and antioxidant properties while improving your body's insulin response" },
      { name: "Green Tea Extract", benefit: "Boosts metabolism and fat oxidation, improves glucose metabolism, and provides powerful antioxidants" },
      { name: "TeaCrine", benefit: "Non-stimulant energy booster that supports metabolism and provides anti-inflammatory benefits" }
    ],
    additionalSections: [
      {
        title: "The GLUT-4 Connection",
        content: "GLUT-4 is the insulin-regulated glucose transporter found in skeletal muscle, cardiac muscle, and fat tissue. In the presence of insulin or exercise, GLUT-4 storage vessels move to the cell surface, increasing glucose transport by 10 to 30 times. This mechanism remains functional even in insulin-resistant states, which is why Gluco6's approach of optimizing GLUT-4 function is so effective."
      },
      {
        title: "Metabolic Flexibility",
        content: "By enhancing GLUT-4 function, Gluco6 helps restore your body's metabolic flexibility—the ability to efficiently switch between using glucose and fat for energy. This means more stable energy levels throughout the day, fewer cravings, better workout performance, and improved body composition over time."
      }
    ]
  },
  "brain-song": {
    howItWorks: "Brain Song uses advanced brain entrainment technology to activate Gamma brain waves (30-100 Hz, with 40 Hz being optimal). Through the Frequency Following Response, your brain's neurons naturally synchronize to match the audio's rhythm. When exposed to 40 Hz soundwaves for just 12 minutes daily, your brain enters a state associated with peak cognitive performance, enhanced memory, and improved mental clarity. This technology was developed by neuroscientists and has shown remarkable results in clinical studies.",
    ingredients: [
      { name: "40 Hz Audio Entrainment", benefit: "Activates Gamma brain waves associated with peak mental performance and flow states" },
      { name: "Binaural Beats Technology", benefit: "Uses slightly different frequencies in each ear to create a third tone your brain naturally entrains to" },
      { name: "Isochronic Tones", benefit: "Pulsed tones that provide stronger brainwave entrainment effects without requiring headphones" }
    ],
    additionalSections: [
      {
        title: "Gamma Wave Benefits",
        content: "Research shows Gamma waves stimulate neurogenesis (new brain cell formation) in the hippocampus and frontal cortex. In pilot studies, 40 Hz entrainment improved cognitive scores from 75% to 85%. Expert meditators show 700-800% increases in Gamma activity during compassion meditation. Additionally, preliminary Alzheimer's research suggests 40 Hz light and sound may help reduce amyloid-beta plaques."
      },
      {
        title: "How to Use",
        content: "Listen to Brain Song for 12 minutes daily, preferably in the morning or during work sessions. Use headphones for best results. You can combine it with tasks requiring focus like reading, studying, or problem-solving. Avoid using before bed as Gamma waves promote alertness. Most users notice improved focus and mental clarity within 1-2 weeks of daily use."
      },
      {
        title: "The Science",
        content: "This isn't just relaxation music—it's precision neuroscience. The 40 Hz frequency has been specifically chosen because it represents the 'sweet spot' for Gamma wave activity. Clinical trials confirm this frequency is safe with no serious adverse events, and it's been shown to reduce anxiety, enhance mood, improve memory consolidation, and support overall brain health."
      }
    ]
  },
  "joint-genesis": {
    howItWorks: "Joint Genesis addresses the root cause of age-related joint discomfort: the loss of hyaluronan in synovial fluid. As we age, especially after 45, hyaluronan production declines dramatically, causing synovial fluid to thin. This leaves cartilage without proper cushioning and lubrication. Joint Genesis uses patented Mobilee® technology to multiply hyaluronan levels by up to 10 times, restoring the thick, gel-like fluid that protects joints and reduces friction between bones.",
    ingredients: [
      { name: "Mobilee® (80mg)", benefit: "Patented hyaluronan complex that increases joint lubrication by 10x, restoring youthful synovial fluid viscosity" },
      { name: "French Maritime Pine Bark", benefit: "Powerful antioxidant (Pycnogenol) that reduces inflammation and supports vascular health" },
      { name: "Ginger Root (200mg)", benefit: "Natural anti-inflammatory that reduces joint pain and supports overall mobility" },
      { name: "Boswellia Serrata", benefit: "Traditional Indian tree resin with powerful anti-inflammatory properties for joint comfort" },
      { name: "BioPerine® Black Pepper", benefit: "Enhances nutrient absorption by up to 30%, ensuring you get maximum benefit from each ingredient" }
    ],
    additionalSections: [
      {
        title: "Clinical Evidence",
        content: "Research shows that 80mg of Mobilee® led to a documented decrease in joint discomfort and swelling, with significant enhancements in physical function, flexibility, muscle strength, and overall quality of life. Medical studies confirm that hyaluronan can lower the production of inflammation-triggering molecules like prostaglandin E2."
      },
      {
        title: "Who Needs Joint Genesis",
        content: "This supplement was specifically formulated for adults over 45 dealing with age-related hyaluronan decline. It's ideal for those experiencing morning stiffness, reduced mobility, difficulty with stairs or daily activities, or chronic joint discomfort. The majority of users are aged 60 and above, with many reporting life-changing mobility improvements."
      },
      {
        title: "What Makes It Different",
        content: "Unlike glucosamine or collagen supplements that focus on cartilage repair, Joint Genesis targets what surrounds and protects the cartilage: the synovial fluid and inflammatory environment. Cartilage breakdown often occurs not because cartilage itself is failing, but because the synovial fluid is no longer providing adequate nourishment or cushioning."
      }
    ]
  },
  "thyrafemme-balance": {
    howItWorks: "Thyrafemme Balance provides comprehensive support for thyroid function and women's hormonal health through its 14-in-1 formula. The supplement supplies essential nutrients needed for thyroid hormone synthesis (T3 and T4), while adaptogens help regulate stress hormones that can interfere with thyroid function. By nourishing the thyroid gland, balancing cortisol levels, supporting hormone conversion, and reducing inflammation, it helps restore optimal thyroid function naturally.",
    ingredients: [
      { name: "Iodine from Organic Kelp", benefit: "Essential mineral required for thyroid hormone synthesis and optimal gland function" },
      { name: "L-Tyrosine", benefit: "Amino acid that serves as a building block for thyroid hormones and supports cognitive function" },
      { name: "Selenium Glycinate", benefit: "Protects the thyroid from oxidative stress and supports the conversion of T4 to active T3" },
      { name: "Zinc", benefit: "Critical for thyroid function, immune support, and proper hormone regulation" },
      { name: "Vitamin B12", benefit: "Boosts energy levels, supports nervous system health, and aids neurotransmitter function" },
      { name: "Ashwagandha", benefit: "Adaptogen that reduces stress, regulates cortisol, and supports healthy thyroid markers" },
      { name: "Schisandra", benefit: "Helps your body adapt to stress while supporting liver detoxification and hormone balance" },
      { name: "Magnesium", benefit: "Supports energy production and the critical connection between adrenal and thyroid function" },
      { name: "Biotin", benefit: "Promotes healthy hair, skin, and nails while supporting metabolic function" }
    ],
    additionalSections: [
      {
        title: "Thyroid Health for Women",
        content: "Women are significantly more likely than men to experience thyroid issues, especially during hormonal transitions like pregnancy, postpartum, and menopause. Thyrafemme Balance was specifically designed to address the unique challenges women face with thyroid health, including the interplay between thyroid function, stress hormones, and female reproductive hormones."
      },
      {
        title: "Beyond Thyroid Support",
        content: "While optimizing thyroid function is the primary goal, Thyrafemme Balance provides additional benefits including steady energy throughout the day, balanced mood and emotional well-being, support for healthy metabolism and weight management, stronger hair, skin, and nails, and improved stress resilience and cortisol regulation."
      }
    ]
  },
  "quietum-plus": {
    howItWorks: "Quietum Plus targets the often-overlooked 'brain-ear connection'—the neural pathways that transmit sound signals from your inner ear to the brain's auditory processing centers. When these auditory nerves become damaged or inflamed, they send distorted signals that your brain interprets as ringing, buzzing, or other tinnitus sounds. This formula works to repair and regenerate these neural pathways, reduce inflammation, improve blood circulation to the inner ear, and protect against oxidative stress that damages auditory cells.",
    ingredients: [
      { name: "Mucuna Pruriens", benefit: "Contains L-Dopa to support dopamine production, enhancing mood and accelerating neuron repair in auditory pathways" },
      { name: "Maca Root", benefit: "Calms stress-induced inflammation while boosting energy and supporting hormonal balance" },
      { name: "Epimedium", benefit: "Balances neuroinflammation and protects delicate auditory nerves from oxidative damage" },
      { name: "Tribulus Terrestris", benefit: "Combats free radicals linked to age-related hearing decline and supports overall ear health" },
      { name: "Dong Quai", benefit: "Traditional ear tonic with anti-inflammatory, antioxidant, and neuroprotective properties" },
      { name: "Muira Puama & Ginger", benefit: "Powerful antioxidants that help repair and regrow sound-carrying nerves for clearer hearing" },
      { name: "Ginkgo Biloba", benefit: "Improves blood circulation to the inner ear, ensuring oxygen and nutrients reach auditory cells" },
      { name: "Hawthorn Berry", benefit: "Enhances circulation and ensures adequate oxygen reaches delicate auditory structures" },
      { name: "Zinc", benefit: "Soothes the nervous system, combats inflammation, and protects neural health" }
    ],
    additionalSections: [
      {
        title: "The Brain-Ear Wire",
        content: "Recent research reveals that tinnitus often stems from damage to the vital auditory 'wire' that transmits sound signals from the ears to the brain. When this pathway is damaged, it distorts sound transmission, creating the constant ringing or buzzing sensation. Quietum Plus addresses this by regenerating and repairing these neural connections, enabling seamless sound signal transmission."
      },
      {
        title: "Expected Benefits",
        content: "With consistent daily use, most users experience calmer nerve function with reduced tinnitus volume, clearer hearing and improved sound processing, better sleep quality due to reduced nighttime noise, enhanced cognitive performance and focus, and overall improved ear health and comfort. Most improvements become noticeable within 4-6 weeks of daily use."
      },
      {
        title: "Important Note",
        content: "While many users report positive results, it's important to know that individual responses vary. Quietum Plus works best as part of a comprehensive approach to ear health that includes protecting your ears from loud noise, maintaining good circulation through regular exercise, managing stress levels, and consulting with healthcare providers for persistent issues."
      }
    ]
  },
  "yu-sleep": {
    howItWorks: "Yu Sleep uses advanced nano-emulsification technology to deliver sleep-supporting ingredients faster and more effectively than traditional supplements. The nano-enhanced particles are absorbed rapidly into your bloodstream, allowing the formula to work within minutes. Rather than forcing sedation, Yu Sleep gently restores balance by supporting your body's natural sleep pressure system, calming your nervous system, boosting natural melatonin production, and regulating circadian rhythms—helping you fall asleep naturally and wake refreshed.",
    ingredients: [
      { name: "Red Tart Cherry Extract", benefit: "Naturally rich in antioxidants and melatonin precursors, supporting your body's sleep-wake cycle" },
      { name: "5-HTP", benefit: "Converts to serotonin and then melatonin, promoting mood balance and healthy sleep patterns" },
      { name: "GABA", benefit: "The brain's primary calming neurotransmitter that reduces racing thoughts and promotes relaxation" },
      { name: "L-Theanine", benefit: "Amino acid from green tea that promotes relaxation and alpha brain wave activity for restful sleep" },
      { name: "Melatonin", benefit: "Carefully dosed to regulate circadian rhythms and signal your body that it's time for rest" },
      { name: "Vitamin B6 & B12", benefit: "Support neurotransmitter synthesis and help convert 5-HTP into sleep-promoting serotonin" },
      { name: "Chamomile & Passionflower", benefit: "Traditional calming botanicals that reduce cortisol and anxiety for peaceful sleep" }
    ],
    additionalSections: [
      {
        title: "Nano-Enhanced Delivery",
        content: "What sets Yu Sleep apart is its nano-emulsification technology. By reducing the particle size of active ingredients, the formula achieves faster absorption and higher bioavailability. This means the sleep-supporting compounds reach your bloodstream efficiently, helping you drift off within 30 minutes of taking it—much faster than traditional sleep supplements."
      },
      {
        title: "Natural Sleep Architecture",
        content: "Yu Sleep doesn't just knock you out—it supports your natural sleep cycles. The formula enhances both REM sleep (important for memory and emotional processing) and deep sleep stages (critical for physical recovery and immune function). This is why users wake up feeling genuinely refreshed rather than groggy or foggy-headed."
      },
      {
        title: "Non-Habit Forming",
        content: "Unlike many sleep aids, Yu Sleep is designed for long-term use without dependency. The plant-based formula works with your body's natural processes rather than overriding them. You won't experience withdrawal symptoms, tolerance buildup, or difficulty sleeping without it. It's a safe, natural solution for sustainable sleep quality improvements."
      }
    ]
  }
};
