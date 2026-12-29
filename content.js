/* All the words on the website. The easiest way to change them is on the site
   itself: add #edit to the address. You can also edit this file by hand: change
   the words between the quote marks and keep the quotes and commas. */
const SITE = {
  rev: 13,
  repo: "avibho/avibho.github.io",
  name: "Amrutaa Vibho",
  headline: "I simulate things that are hard to see so that, one day, we can detect and understand what they truly are. I am a firm believer in the scientific method.",
  portrait: "portrait.jpg",
  fullCv: "",
  formKey: "",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/avibho"
    },
    {
      label: "ORCID",
      url: "https://orcid.org/0000-0001-9148-0932"
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/avibho/"
    }
  ],
  core: {
    debris: {
      title: "Sub-cm Orbital Debris",
      text: "Debris too small to track moves through the plasma of low Earth orbit and can generate precursor solitons ahead of it. I study methods of detecting these debris particles using their soliton signatures. "
    },
    blackHoles: {
      title: "Black Holes",
      text: "This is GW150914, the first gravitational-wave signal ever detected: two black holes merging on a nearly circular orbit, recorded by LIGO on September 14, 2015. I study these systems but with high eccentricities and precession to produce template waveforms for future LIGO detections. "
    }
  },
  pages: {
    interests: {
      title: "Interests",
      photo: "ridges"
    },
    features: {
      title: "Features and interviews",
      photo: "trails"
    }
  },
  sections: [
    {
      id: "about",
      title: "Background and Education",
      page: "home",
      nav: false,
      hidden: false,
      photo: "",
      intro: "",
      groups: [
        {
          title: "",
          layout: "text",
          items: [
            {
              title: "",
              where: "",
              when: "",
              text: "I am a PhD student in Aerospace Engineering (Space Systems) at the University of Maryland, College Park, and a Graduate Research Assistant in the Planetary Surfaces and Spacecraft Laboratory.",
              url: "",
              linkText: ""
            },
            {
              title: "",
              where: "",
              when: "",
              text: "Primarily, my background is in Physics and Mathematics, with prior experience in high-performance computing for numerical relativity and cosmology applications, machine learning for astrophysics, environmental nanotechnology, and low-cost instrument development (chemo-sensing) for measuring uranium in drinking water.",
              url: "",
              linkText: ""
            }
          ]
        },
        {
          title: "Education",
          layout: "rows",
          items: [
            {
              title: "PhD, Aerospace Engineering (Space Systems)",
              where: "University of Maryland, College Park",
              when: "2026 to present",
              text: "Minoring in Plasma Physics",
              url: "",
              linkText: ""
            },
            {
              title: "BS Physics and BS Mathematics",
              where: "Norwich University",
              when: "2022 to 2026",
              text: "Minor in Chemistry. GPA 4.0. Corps of Cadets, Naval ROTC.",
              url: "",
              linkText: ""
            }
          ]
        },
        {
          title: "Advanced Education",
          layout: "rows",
          items: [
            {
              title: "Caltech Relativistic Astrophysics Summer School",
              where: "",
              when: "2025",
              text: "Plasma kinetics, compact binary mergers, neutrino astrophysics, black hole astrophysics, multi-messenger gravitational wave events, magnetohydrodynamics, neutron star magnetospheres, numerical relativity",
              url: "",
              linkText: ""
            },
            {
              title: "Stanford University-Level Online",
              where: "",
              when: "2021",
              text: "Multivariable Calculus, Statistical Mechanics",
              url: "",
              linkText: ""
            },
            {
              title: "Yale Summer Session",
              where: "",
              when: "2021",
              text: "Stellar and Galactic Astronomy",
              url: "",
              linkText: ""
            }
          ]
        }
      ],
      tone: "cream"
    },
    {
      id: "research",
      title: "Research",
      page: "home",
      nav: true,
      hidden: false,
      photo: "",
      intro: "",
      groups: [
        {
          title: "",
          layout: "lead",
          items: [
            {
              title: "Detecting sub-cm debris in LEO",
              where: "Planetary Surfaces and Spacecraft Laboratory, University of Maryland.\nPI: Dr. Christine Hartzell",
              when: "2026 to present",
              text: "Debris smaller than a centimeter is difficult to track in low Earth orbit. This NASA Innovative Advanced Concepts (NIAC) funded project models how such debris interacts with precursor solitons, as a way to detect it. The aim is a CubeSat. I simulate the possible detection frameworks.",
              url: "",
              linkText: ""
            },
            {
              title: "Eccentric, precessing black hole mergers",
              where: "Argonne National Laboratory and NCSA Gravity Group.\nPI(s): Dr. Eliu Huerta, Dr. Roland Haas. Collaborator: Domenica Garzon",
              when: "2023 to present",
              text: "Numerical relativity simulations of highly eccentric, spin-precessing binary black holes with the Einstein Toolkit, using initial data parameters from the effective-one-body model TEOBResumS. I build the simulation pipeline on Argonne's supercomputers, and contribute to the NCSA Gravity Group numerical relativity catalog on Delta.",
              url: "",
              linkText: ""
            },
            {
              title: "Developing Artificial Intelligence architectures to solve multi-disciplinary problems in STEM",
              where: "Norwich University Artificial Intelligence Center.\nPI: Dr. Ali Al Bataineh",
              when: "2023-2026",
              text: "Over the course of three years, I led teams of student research fellows and AI center interns to assist research across departments ranging from criminal justice to engineering and cybersecurity by leveraging the data analysis techniques possible with Artificial Intelligence and Machine Learning. I onboarded the cohort, developed and instructed curriculum to bring them up to speed on AI/ML architectures from little programming experience, mentored them in research projects, and led weekly group meetings culminating with formal reports and presentations. I also presented to foreign military delegates, Senators Leahy and Welch, and other leaders, informing them of the capabilities of AI/ML leveraged in research at Norwich University.",
              url: "",
              linkText: ""
            }
          ]
        },
        {
          title: "",
          layout: "cards",
          items: [
            {
              title: "Using magnetic nanoparticles to mitigate biofilm on the ISS",
              where: "University of Vermont, NASA EPSCoR.\nPI: Dr. Appala Raju Badireddy",
              when: "From 2023",
              text: "Ways to limit biofilm in wastewater treatment and in life support systems on the International Space Station, by moving superparamagnetic nanoparticles through hydrogel and simulated biofilm with alternating magnetic fields. Related work characterizes microplastics in water with dark-field hyperspectral imaging.",
              url: "",
              linkText: ""
            },
            {
              title: "Detecting uranium in drinking water",
              where: "Vermont Biomedical Research Network, Norwich University.\nPI: Dr. Sarah Gallant",
              when: "2023 to 2025",
              text: "An affordable spectrophotometric test for uranium(VI), moving from organic solvents toward water-soluble ligands, and paired with an LED instrument that runs from a Raspberry Pi. Worked on pre-concentration methods using cloud point extraction protocol using PROM1, a ligand synthesized in the lab. In collaboration with MIT, under Dr. Seth Frisbie, on mass-producing printed-circuit-board spectrophotometers to detect radioactive and depleted heavy metals in water supply.",
              url: "https://doi.org/10.1371/journal.pone.0308516",
              linkText: "Read the paper"
            }
          ]
        }
      ],
      tone: "burgundy"
    },
    {
      id: "projects",
      title: "Other Projects",
      page: "home",
      nav: true,
      hidden: false,
      photo: "",
      intro: "",
      groups: [
        {
          title: "",
          layout: "cards",
          items: [
            {
              title: "DarkGoo",
              where: "CLASS, Cosmology",
              when: "Under Dr. Jean-Sebastien Gagnon",
              text: "Attempted to modify the CLASS model with the addition of shear viscosity to the cold dark matter model by modifying the Boltzmann code, to test whether it eases the Hubble tension. This version of the model included bulk viscosity (C++). Weintz Research Scholar project, 2024. Presented at Caltech.",
              url: "",
              linkText: ""
            },
            {
              title: "MV-22 Osprey tiltrotor as a suborbital aircraft",
              where: "Machine learning, flight stability",
              when: "Under Dr. Sean Kramer",
              text: "Models the stability control and augmentation system of the MV-22 Osprey, and explores a hypersonic suborbital variant. Schultz Symposium Fellowship, 2023. Uses a supervised Gaussian analysis with a vertical takeoff, vertical landing model.",
              url: "",
              linkText: ""
            }
          ]
        }
      ],
      tone: "cream"
    },
    {
      id: "publications",
      title: "Publications",
      page: "home",
      nav: true,
      hidden: false,
      photo: "",
      intro: "",
      groups: [
        {
          title: "",
          layout: "papers",
          items: [
            {
              title: "Development of an affordable light emitting diode spectrophotometer paired with a Python program for calibration and linearity testing and the measurement of uranium(VI)",
              where: "PLOS ONE 19(9), e0308516",
              when: "2024",
              text: "Amrutaa Vibho, Courtney Rogat, Emily Karavas, Rahisa Mohammed, Peace Ogadi, Michael White, Thomas Salois, Charles Anderson, Michael W. Prairie, Seth H. Frisbie, Sarah K. Gallant",
              url: "https://doi.org/10.1371/journal.pone.0308516",
              linkText: ""
            },
            {
              title: "Synthesis and characterization of 2-(((2,7-dihydroxynaphthalen-1-yl)methylene)amino)-3′,6′-bis(ethylamino)-2′,7′-dimethylspiro[isoindoline-1,9′-xanthen]-3-one and colorimetric detection of uranium in water",
              where: "Molbank 2023, M1725",
              when: "2023",
              text: "Rahisa Mohammed, Peace Ogadi, Dennis M. Seth Jr., Amrutaa Vibho, Sarah K. Gallant, Rory Waterman",
              url: "https://doi.org/10.3390/M1725",
              linkText: ""
            },
            {
              title: "Advanced misinformation detection: a Bi-LSTM model optimized by genetic algorithms",
              where: "Electronics 12(15), 3250",
              when: "2023",
              text: "Ali Al Bataineh, Valeria Reyes, Toluwani Olukanni, Majd Khalaf, Amrutaa Vibho, Rodion Pedyuk",
              url: "https://doi.org/10.3390/electronics12153250",
              linkText: ""
            },
            {
              title: "Dark matter subhalo interpretations using machine learning: the fourth Fermi-LAT catalog",
              where: "Astronomy and Computing 39, 100566",
              when: "2022",
              text: "Amrutaa Vibho, Rida Assaf",
              url: "https://doi.org/10.1016/j.ascom.2022.100566",
              linkText: ""
            }
          ]
        },
        {
          title: "Research Presentations (select few)",
          layout: "rows",
          items: [
            {
              title: "American Chemical Society Conference",
              where: "",
              when: "2024, 2025",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Einstein Toolkit Consortium Annual Meeting",
              where: "",
              when: "2024",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "National Council for Undergraduate Research Conference",
              where: "",
              when: "2024",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Norwich University AI Colloquium",
              where: "Presented to Vermont Senators Leahy and Welch.",
              when: "2023, 2024",
              text: "",
              url: "",
              linkText: ""
            }
          ]
        }
      ],
      tone: "rust"
    },
    {
      id: "lspace",
      title: "NASA Lucy Student Pipeline",
      page: "home",
      nav: true,
      hidden: false,
      photo: "lucy",
      intro: "Three roles in the Lucy Student Pipeline Accelerator and Competency Enabler (L'SPACE), the student collaboration program of NASA's Lucy mission.",
      groups: [
        {
          title: "",
          layout: "cards",
          items: [
            {
              title: "Lucy Mission Ambassador",
              where: "NASA's Lucy mission",
              when: "September 2025 to August 2026",
              text: "Selected for the 2025 Class of NASA Lucy Ambassadors. Trained in outreach and science communication, and gave public talks to bring students and citizen scientists into the mission. The program culminates in three talks at different scales.",
              url: "https://www.lspace.asu.edu/ambassadors-25-26-1/amrutaa-vibho",
              linkText: "See the ambassador page"
            },
            {
              title: "Project Manager",
              where: "Team 06, Mission Concept Academy",
              when: "September to December 2024",
              text: "Led a team of undergraduate and graduate students on the Lunar Thermal Science Operations and Reconnaissance Orbiter, an exploration mission and rover for the West Marius Hills lunar pit cave. Twelve weeks of training in flight operations and mission design with NASA engineers, with certifications in project management, teaming, heat transfer, systems, requirements and risk management.",
              url: "",
              linkText: ""
            },
            {
              title: "Chief Scientist",
              where: "Team 05, Proposal Writing and Evaluation Experience",
              when: "Spring 2025",
              text: "Developed a NASA proposal for a magnetic orbit-correction thruster in the propulsion technology area (TX01), instruction by Marshall Space Flight Center. Work covered quad charts, an NTR, the proposal itself and a formal proposal review board.",
              url: "",
              linkText: ""
            }
          ]
        }
      ],
      tone: ""
    },
    {
      id: "corps",
      title: "Corps of Cadets",
      page: "home",
      nav: true,
      hidden: false,
      photo: "snow",
      intro: "Four years in the Norwich University Corps of Cadets, 2022 to 2026. 2 years of Naval ROTC as a Marine option. ",
      groups: [
        {
          title: "Positions",
          layout: "rows",
          items: [
            {
              title: "Executive Officer, Hotel Company",
              where: "2nd Battalion. Cadet First Lieutenant.",
              when: "",
              text: "Second in command of Cadet Training Company (CTC) Hotel. Led the first year training of incoming cadets (Rooks) by overseeing training operations at the Battalion and Company level, mentored training and platoon staff as well as managing training crises and changes in training plans at the Regimental level.",
              url: "",
              linkText: ""
            },
            {
              title: "Senior Training NCO, Hotel Company",
              where: "2nd Battalion. Cadet Master Sergeant.",
              when: "",
              text: "In charge of training planning and operations of CTC Hotel. Planned cadet training meeting the Regimental requirement and executed at the Battalion and Company level. Mentored platoon staff as well as managing training crises and changes in training plans at the Regimental level. Served as the academic mentor and liaison for the company, providing instruction when necessary and managing advising.",
              url: "",
              linkText: ""
            },
            {
              title: "Guidon Bearer, Hotel Company",
              where: "2nd Battalion. Cadet Corporal.",
              when: "",
              text: "Entrusted to represent the Company as bearer of the Guidon. Also billeted as an Assistant Squad Leader for 3rd Platoon, 2nd Squad, mentoring cadets.",
              url: "",
              linkText: ""
            },
            {
              title: "Junior Ring Committee",
              where: "One of ten cadets chosen from the entire cadet class to design the Military College of Vermont Ring for the Class of 2026. My contribution was the addition of the Moon to symbolize our connection with our guardian class of 1976. The 1976 ring had the last Apollo mission symbolized, owing to their rook year (1972) being Apollo 17. Our rook year 2022 witnessed the first Artemis mission back to the Moon since then. It was a privilege to commemorate!",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Women Kicking Glass Committee",
              where: "First student selected for a committee marking 50 years of women in the Corps.",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "(Inaugural) President, Women Kicking Glass Club",
              where: "",
              when: "",
              text: "",
              url: "",
              linkText: ""
            }
          ]
        },
        {
          title: "Awards and Recognition",
          layout: "rows",
          items: [
            {
              title: "Skull and Swords Scholarship",
              where: "",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Richard S. Schultz Symposium Fellow",
              where: "Norwich Peace and War Center",
              when: "2023",
              text: "",
              url: "https://www.norwich.edu/research/peace-war-center/military-writers-symposium/richard-s-schultz-60-symposium-fellowship",
              linkText: ""
            },
            {
              title: "Women Kicking Glass Reception",
              where: "Military Women's Memorial, Arlington National Cemetery",
              when: "2024",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Pritzker Military Gala",
              where: "Chicago",
              when: "2023",
              text: "",
              url: "",
              linkText: ""
            }
          ]
        }
      ],
      tone: ""
    },
    {
      id: "outreach",
      title: "Science Outreach",
      page: "home",
      nav: true,
      hidden: false,
      photo: "",
      intro: "",
      groups: [
        {
          title: "NASA Lucy Mission Ambassador",
          layout: "rows",
          items: [
            {
              title: "Keynote, 67th Vermont STEM Fair",
              where: "Norwich University. On serving as a Lucy ambassador.",
              when: "March 2026",
              text: "",
              url: "https://www.norwich.edu/news/norwich-university-hosted-67th-annual-vermont-stem-fair-march-2026",
              linkText: ""
            },
            {
              title: "Lucy Mission Ambassadors, 2025 class",
              where: "Official NASA L'SPACE profile at Arizona State University",
              when: "2025 to 2026",
              text: "",
              url: "https://www.lspace.asu.edu/ambassadors-25-26-1/amrutaa-vibho",
              linkText: ""
            }
          ]
        },
        {
          title: "Other Outreach",
          layout: "rows",
          items: [
            {
              title: "Vermont Science Olympiad",
              where: "",
              when: "2026",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Vermont Astronomical Society",
              where: "",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Orchard Valley Waldorf School",
              where: "Montpelier, Vermont",
              when: "",
              text: "",
              url: "",
              linkText: ""
            }
          ]
        },
        {
          title: "Teaching Experience",
          layout: "rows",
          items: [
            {
              title: "Instructor, Norwich AI Academy",
              where: "Designed curriculum and led the first Norwich University AI Camp to take incoming middle and high school students with little to no programming experience and enable them to connect computation with autonomous robotics design.",
              when: "July 2026",
              text: "Used AWS DeepRacer technology for part of instruction. Used Python and Machine Learning, culminating in formal poster presentations.",
              url: "https://www.norwich.edu/news/high-school-students-visit-campus-norwich-ai-academy",
              linkText: ""
            }
          ]
        }
      ],
      tone: "ember",
      columns: true
    },
    {
      id: "cv",
      title: "CV",
      page: "home",
      nav: true,
      hidden: false,
      photo: "",
      intro: "",
      columns: true,
      groups: [
        {
          title: "Academic Awards",
          layout: "rows",
          items: [
            {
              title: "Visiting Board of Fellows Award, College of Science and Mathematics",
              where: "",
              when: "2025",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Demovick Family Scholarship for Mathematics",
              where: "",
              when: "2025",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Joseph Milano Jr. Scholarship",
              where: "",
              when: "2024, 2025",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Weintz Research Scholar",
              where: "",
              when: "2024",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Artificial Intelligence Center Summer Fellowship",
              where: "",
              when: "2023, 2024, 2025",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "University Scholar",
              where: "",
              when: "2022, 2023, 2025",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Edwin 'Ted' Marsden First Year Mathematics Award",
              where: "",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Junior Award",
              where: "",
              when: "2024",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Sophomore Award",
              where: "",
              when: "2023",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Norwich University Presidential Scholarship",
              where: "",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Norwich University Class of '66 Scholarship",
              where: "",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Forbes 30 Under 30, nominee",
              where: "Nominated by Norwich University",
              when: "2027",
              text: "",
              url: "",
              linkText: ""
            }
          ]
        },
        {
          title: "Memberships",
          layout: "rows",
          items: [
            {
              title: "Sigma Xi, professional member",
              where: "",
              when: "2024",
              text: "Inducted in 2024 - presently inactive",
              url: "",
              linkText: ""
            },
            {
              title: "Einstein Toolkit Consortium",
              where: "",
              when: "2023 to present",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Space Technologies for Earth Applications group, Space Generation Advisory Council",
              where: "",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "President, American Chemical Society Student Chapter, Norwich University",
              where: "",
              when: "2025 to 2026",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Student liaison, Board of Fellows, College of Arts and Sciences",
              where: "",
              when: "2024 to 2026",
              text: "",
              url: "",
              linkText: ""
            }
          ]
        },
        {
          title: "Skills",
          layout: "rows",
          items: [
            {
              title: "Computing",
              where: "Python, C++, MySQL, Linux, SSH, remote supercomputing",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Machine learning",
              where: "scikit-learn, neural networks, astroML, NumPy, pandas",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Physics and engineering",
              where: "Einstein Toolkit, astropy, CLASS, CAD",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Laboratory",
              where: "UV-Vis spectrophotometry, dark-field hyperspectral imaging, geospatial and spectral analysis",
              when: "",
              text: "",
              url: "",
              linkText: ""
            }
          ]
        }
      ],
      tone: "cream"
    },
    {
      id: "endurance",
      title: "Endurance Sports",
      page: "interests",
      nav: true,
      hidden: false,
      photo: "",
      intro: "",
      groups: [
        {
          title: "",
          layout: "text",
          items: [
            {
              title: "",
              where: "",
              when: "",
              text: "In my downtime, I enjoy distance running. I am currently training for my first triathlon and look forward to tackling the challenge that comes with becoming a triathlete!",
              url: "",
              linkText: ""
            }
          ]
        },
        {
          title: "Races",
          layout: "timeline",
          items: [
            {
              title: "Champlain Islands Half Marathon",
              where: "South Hero, VT",
              when: "October 2025",
              text: "First race ever",
              url: "",
              linkText: ""
            },
            {
              title: "Vermont Unplugged Half Marathon",
              where: "Burlington, VT",
              when: "April 2026",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Lake Placid Marathon",
              where: "Lake Placid, NY",
              when: "June 2026",
              text: "First 26.2",
              url: "",
              linkText: ""
            },
            {
              title: "Space Coast Half Marathon",
              where: "Virtual",
              when: "November 2026",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Ironman 70.3 Eagleman",
              where: "Cambridge, MD",
              when: "June 2027",
              text: "In training. First triathlon",
              url: "",
              linkText: ""
            }
          ]
        }
      ],
      tone: "rust"
    },
    {
      id: "hiking",
      title: "The Outdoors",
      page: "interests",
      nav: true,
      hidden: false,
      photo: "ridges",
      intro: "",
      groups: [
        {
          title: "",
          layout: "text",
          items: [
            {
              title: "",
              where: "",
              when: "",
              text: "Four years in Vermont near the Green and White Mountains. I enjoy hiking and camping, with limited backpacking experience that I'm hoping to build further in the Appalachians of NC and VA.",
              url: "",
              linkText: ""
            }
          ]
        },
        {
          title: "Most memorable and challenging hikes",
          layout: "setlist",
          items: [
            {
              title: "Kuwohi (Clingman's Dome)",
              where: "Great Smoky Mountains, NC",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Camel's Hump",
              where: "Vermont",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Bromley Mountain",
              where: "Vermont",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Mt. Washington",
              where: "New Hampshire",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Mt. Cardigan",
              where: "New Hampshire",
              when: "",
              text: "",
              url: "",
              linkText: ""
            }
          ]
        }
      ],
      tone: ""
    },
    {
      id: "air-and-space",
      title: "Air and space",
      page: "interests",
      nav: true,
      hidden: true,
      photo: "limb",
      intro: "",
      groups: [
        {
          title: "",
          layout: "text",
          items: [
            {
              title: "",
              where: "",
              when: "",
              text: "",
              url: "",
              linkText: ""
            }
          ]
        }
      ],
      tone: ""
    },
    {
      id: "drumming",
      title: "Drumming",
      page: "interests",
      nav: true,
      hidden: false,
      photo: "",
      intro: "",
      groups: [
        {
          title: "",
          layout: "text",
          items: [
            {
              title: "",
              where: "",
              when: "",
              text: "As of 2017, I was in the final year of the Trinity College, London program for certification in Drums. I pivoted to pursue science and engineering and didn't finish the program but hope to complete it someday. Music still lives in my veins. I am a fan of and most enjoy playing rock and heavy metal covers.",
              url: "",
              linkText: ""
            }
          ]
        },
        {
          title: "Favorite pieces to play",
          layout: "setlist",
          items: [
            {
              title: "Caravan (drum solo)",
              where: "Whiplash",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Throne",
              where: "Bring Me The Horizon",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Mantra",
              where: "Bring Me The Horizon",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Hotel California",
              where: "The Eagles",
              when: "",
              text: "",
              url: "",
              linkText: ""
            },
            {
              title: "Meet Darth Ear",
              where: "Rockschool",
              when: "",
              text: "",
              url: "",
              linkText: ""
            }
          ]
        }
      ],
      tone: "burgundy"
    },
    {
      id: "videos",
      title: "Videos",
      page: "features",
      nav: false,
      hidden: false,
      photo: "",
      intro: "",
      groups: [
        {
          title: "",
          layout: "cards",
          items: [
            {
              title: "Service Through Science: Amrutaa Vibho '26 Profile",
              where: "Norwich University, YouTube",
              when: "July 2026",
              text: "Nine-minute documentary profile",
              url: "https://www.youtube.com/watch?v=m6bOVtbdMUs",
              linkText: ""
            },
            {
              title: "Service Through Science: Amrutaa Vibho's Journey at Norwich",
              where: "Norwich University, YouTube Short",
              when: "July 2026",
              text: "",
              url: "https://www.youtube.com/shorts/eBoC-T6CEd8",
              linkText: ""
            },
            {
              title: "She Wants to Take a Guidon to the Moon",
              where: "Norwich University, YouTube Short",
              when: "July 2026",
              text: "",
              url: "https://www.youtube.com/shorts/T2W4zOxuff8",
              linkText: ""
            },
            {
              title: "She Wants to Take a Guidon to the Moon (second version)",
              where: "Norwich University, YouTube Short",
              when: "July 2026",
              text: "",
              url: "https://www.youtube.com/shorts/qGhtiWAyn-s",
              linkText: ""
            },
            {
              title: "Inside America's Oldest Private Military College",
              where: "Sam Eckholm, Access Granted",
              when: "February 2026",
              text: "Interviewed during the visit to Norwich",
              url: "https://www.youtube.com/watch?v=UFs3XsbUoCI",
              linkText: ""
            }
          ]
        }
      ],
      tone: "coffee"
    },
    {
      id: "articles",
      title: "Articles",
      page: "features",
      nav: false,
      hidden: false,
      photo: "",
      intro: "",
      groups: [
        {
          title: "",
          layout: "cards",
          items: [
            {
              title: "Reaching Beyond the Sky",
              where: "Norwich University",
              when: "July 2026",
              text: "",
              url: "https://www.norwich.edu/news/reaching-beyond-sky",
              linkText: ""
            },
            {
              title: "Norwich University Hosted 67th Annual Vermont STEM Fair",
              where: "Norwich University",
              when: "March 2026",
              text: "Keynote speaker, on the NASA Lucy mission",
              url: "https://www.norwich.edu/news/norwich-university-hosted-67th-annual-vermont-stem-fair-march-2026",
              linkText: ""
            },
            {
              title: "A Different View of The Hill: Sam Eckholm Tells the Norwich Story",
              where: "Norwich University",
              when: "February 2026",
              text: "Quoted on the university motto, \"I Will Try\"",
              url: "https://www.norwich.edu/news/different-view-hill-sam-eckholm-tells-norwich-story",
              linkText: ""
            },
            {
              title: "Lucy Mission Ambassador profile",
              where: "NASA L'SPACE, Arizona State University",
              when: "2025",
              text: "",
              url: "https://www.lspace.asu.edu/ambassadors-25-26-1/amrutaa-vibho",
              linkText: ""
            },
            {
              title: "A Bright Star in Northfield",
              where: "Norwich University",
              when: "March 2024",
              text: "Also printed in The Norwich Record, Winter 2024",
              url: "https://www.norwich.edu/news/bright-star-northfield",
              linkText: ""
            },
            {
              title: "An Alumnus's Perspective of the 2023 Military Writers' Symposium",
              where: "Norwich Peace and War Center",
              when: "October 2023",
              text: "On the V-22 Osprey research talk",
              url: "https://nupeaceandwarcenter.substack.com/p/notes-from-the-field-251",
              linkText: ""
            },
            {
              title: "NU invites Speakers and Authors to speak about Special Operations",
              where: "The Norwich Guidon",
              when: "October 2023",
              text: "Quoted before the symposium",
              url: "https://norwichguidon.org/1658/features/norwich-holds-2023-military-writers-symposium/",
              linkText: ""
            },
            {
              title: "Military Writers' Symposium special issue",
              where: "Norwich Peace and War Center",
              when: "July 2023",
              text: "Introduced as the 2023 Schultz Symposium Fellow",
              url: "https://nupeaceandwarcenter.substack.com/p/special-issue-military-writers-symposium",
              linkText: ""
            },
            {
              title: "'I dare to dream': Norwich University's Amrutaa Vibho is literally shooting for the stars",
              where: "Bennington Banner",
              when: "September 2022",
              text: "Interview",
              url: "https://www.benningtonbanner.com/news/i-dare-to-dream-norwich-university-s-amrutaa-vibho-is-literally-shooting-for-the-stars/article_5850d18e-3b68-11ed-8f7f-eff00cdba3bc.html",
              linkText: ""
            }
          ]
        }
      ],
      tone: "cream"
    },
    {
      id: "podcasts",
      title: "Podcasts and Profiles",
      page: "features",
      nav: false,
      hidden: false,
      photo: "",
      intro: "",
      groups: [
        {
          title: "",
          layout: "cards",
          items: [
            {
              title: "Randy Miller Norwich University Podcast",
              where: "Norwich University",
              when: "",
              text: "Podcast interview",
              url: "",
              linkText: ""
            },
            {
              title: "Office of Development feature",
              where: "Norwich University Office of Development",
              when: "",
              text: "",
              url: "",
              linkText: ""
            }
          ]
        }
      ],
      tone: "rust",
      columns: false
    },
    {
      id: "photos",
      title: "Photos",
      page: "features",
      nav: false,
      hidden: false,
      photo: "",
      intro: "",
      groups: [
        {
          title: "",
          layout: "cards",
          items: [
            {
              title: "Teaching at the Norwich AI Academy",
              where: "Norwich University",
              when: "July 2026",
              text: "",
              url: "https://www.norwich.edu/news/high-school-students-visit-campus-norwich-ai-academy",
              linkText: ""
            },
            {
              title: "In the lab",
              where: "The Norwich Record",
              when: "Winter 2024",
              text: "Magazine PDF",
              url: "https://www.norwich.edu/sites/default/files/2024-03/Norwich_Record_Winter_2023.pdf",
              linkText: ""
            },
            {
              title: "Schultz Fellow",
              where: "Norwich Peace and War Center",
              when: "2023",
              text: "",
              url: "https://www.norwich.edu/research/peace-war-center/military-writers-symposium/richard-s-schultz-60-symposium-fellowship",
              linkText: ""
            },
            {
              title: "Fellows at the Peace and War Center",
              where: "Norwich Peace and War Center",
              when: "",
              text: "",
              url: "https://www.norwich.edu/research/peace-war-center/sponsored-student-experiences",
              linkText: ""
            }
          ]
        }
      ],
      tone: "burgundy"
    }
  ],
  contact: {
    title: "Contact",
    text: "I would be happy to discuss science, endurance sports, the majesty of the outdoors, music, or anything else benefitting the community around me. Feel free to reach out via LinkedIn!",
    photo: "trails"
  }
};
