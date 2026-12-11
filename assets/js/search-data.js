// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Papers, talks and posters by Anirban Chowdhary on quasars, AGN and dark matter halos.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research projects on quasars, active galactic nuclei and dark matter halos.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Curriculum vitae of Anirban Chowdhary, PhD candidate in astrophysics at Presidency University, Kolkata.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-mentoring-amp-outreach",
          title: "mentoring &amp; outreach",
          description: "Student mentoring and science outreach by Anirban Chowdhary.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-news",
          title: "news",
          description: "Papers, talks and posters by Anirban Chowdhary.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-presented-a-poster-on-the-direct-measurement-of-the-mean-occupation-function-of-quasars-at-the-39th-asi-meeting-online",
          title: 'Presented a poster on the direct measurement of the mean occupation function of...',
          description: "",
          section: "News",},{id: "news-presented-a-poster-on-the-redshift-evolution-of-the-quasar-hod-and-the-effect-of-feedback-at-the-41st-asi-meeting-iit-indore",
          title: 'Presented a poster on the redshift evolution of the quasar HOD and the...',
          description: "",
          section: "News",},{id: "news-presented-a-poster-at-the-10th-international-conference-on-gravitation-and-cosmology-iit-guwahati",
          title: 'Presented a poster at the 10th International Conference on Gravitation and Cosmology, IIT...',
          description: "",
          section: "News",},{id: "news-presented-a-poster-on-the-redshift-evolution-of-the-quasar-hod-and-the-effects-of-agn-feedback-at-the-42nd-asi-meeting-bengaluru",
          title: 'Presented a poster on the redshift evolution of the quasar HOD and the...',
          description: "",
          section: "News",},{id: "news-gave-a-contributed-talk-on-quasar-halo-occupation-and-ran-a-public-outreach-quiz-at-the-young-astronomers-meet-2025-tifr-mumbai",
          title: 'Gave a contributed talk on quasar halo occupation and ran a public outreach...',
          description: "",
          section: "News",},{id: "news-our-paper-halo-occupation-distribution-of-quasars-dependence-on-luminosity-redshift-black-hole-mass-and-feedback-modes-is-published-in-the-astrophysical-journal",
          title: 'Our paper Halo Occupation Distribution of Quasars: Dependence on Luminosity, Redshift, Black Hole...',
          description: "",
          section: "News",},{id: "news-gave-an-invited-talk-on-the-halo-occupation-of-quasars-at-the-neighbourhood-meeting-chaos-in-the-cosmos-sinp-kolkata",
          title: 'Gave an invited talk on the halo occupation of quasars at the Neighbourhood...',
          description: "",
          section: "News",},{id: "news-presented-a-poster-on-our-quasar-hod-paper-at-the-44th-meeting-of-the-astronomical-society-of-india-iit-guwahati-and-volunteered-with-the-asi-public-outreach-and-education-committee-documenting-talks-and-posters-on-video",
          title: 'Presented a poster on our quasar HOD paper at the 44th meeting of...',
          description: "",
          section: "News",},{id: "news-gave-a-contributed-talk-on-conditional-luminosity-functions-of-active-galactic-nuclei-in-simulations-at-cosmic-connections-ii-ai-ml-across-cosmic-scales-imsc-chennai",
          title: 'Gave a contributed talk on Conditional Luminosity Functions of Active Galactic Nuclei in...',
          description: "",
          section: "News",},{id: "news-presented-a-poster-on-extracting-the-host-dark-matter-halos-of-quasars-combining-clustering-and-the-luminosity-function-at-the-iau-early-career-conference-2026-online",
          title: 'Presented a poster on extracting the host dark matter halos of quasars, combining...',
          description: "",
          section: "News",},{id: "news-our-paper-extracting-host-dark-matter-halos-of-quasars-at-intermediate-redshifts-a-combined-clustering-and-luminosity-function-based-approach-has-been-accepted-for-publication-in-the-monthly-notices-of-the-royal-astronomical-society-mnras",
          title: 'Our paper Extracting Host Dark Matter Halos of Quasars at Intermediate Redshifts: A...',
          description: "",
          section: "News",},{id: "projects-halo-occupation-of-quasars",
          title: 'Halo Occupation of Quasars',
          description: "How quasars populate dark matter halos in IllustrisTNG and SIMBA",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_quasar_hod/";
            },},{id: "projects-conditional-luminosity-functions-of-agn",
          title: 'Conditional Luminosity Functions of AGN',
          description: "Joint luminosity-function and clustering constraints on the AGN–halo connection",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_agn_clf/";
            },},{id: "projects-occupation-of-obscured-quasars",
          title: 'Occupation of Obscured Quasars',
          description: "M.Sc. thesis (2019–2020). A direct measurement using WISE quasars and Planck clusters",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_obscured_quasars/";
            },},{id: "projects-beyond-two-point-statistics",
          title: 'Beyond Two-Point Statistics',
          description: "Using k-nearest-neighbour statistics to recover the galaxy– and AGN–halo connection",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_beyond_two_point/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%6E%69%72%62%61%6E%63%68%6F%77%64%68%61%72%79%31@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0004-1967-0474", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
