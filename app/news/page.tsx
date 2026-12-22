import Link from "next/link";
import { Calendar, Archive, ExternalLink, Camera, Trophy } from "lucide-react";

const currentNews = [
   {
    date: "November 7, 2026",
    title: "2026 DFWTT Fall Open",
    content:
      "DFWTT hosted its yearly Fall Open tournament on November 7th at the Irving Cimarron Recreation Center. The tournament raised $120 for the American Red Cross - International Services Fund. ",
    category: "Tournament",
    hasPhotos: true,
    links: [
      {
        text: "Photos",
        url: "https://1drv.ms/f/c/acd8701c94f053f8/IgCNeR94N3rVRL111YjkoewPAdRChThSp_FwWLTXqJZOR0c?e=rP6fuf",
      },
    ],
  }, 
  {
    date: "September 19, 2026",
    title: "2026 Chinese Double Ten",
    content:
      "DFWTT hosted its yearly Chinese Double Ten Celebration tournament on September 19th at the Irving Cimarron Recreation Center. The tournament raised $130 to the Dallas Chinese Community Center.",
    category: "Tournament",
    hasPhotos: true,
    links: [
      {
        text: "Photos",
        url: "https://1drv.ms/f/c/acd8701c94f053f8/IgBuR4ywEGQ-Rq4PvzmUJtmXAdod0STHF4E6Ayk94I_gHWE?e=aOEEZ2",
      },
    ],
  }, 
  {
    date: "July 8, 2026",
    title: "Table Tennis Beginners Class",
    content:
      "Aimed at teaching local youth the basic techniques, rules, regulations, & good sports conduct. Heights Recreation Center, Fridays 5:00pm - 6:00pm, July 10th - 31st.",
    category: "Youth",
    hasPhotos: false,
    links: [
      { text: "Information Flyer", url: "https://www.dfwtt.com/documents/Table Tennis Flyer 8.5x11 (1).pdf" },           
      { text: "Sign up online - Richardson Parks & Recreation", url: "https://anc.apm.activecommunities.com/richardsontx/activity/search/detail/45706?onlineSiteId=0&from_original_cui=true" },
    ],
  }, 
  {
    date: "April 13, 2026",
    title: "Coach Seth is back",
    content:
      "Our Coach Seth Pech is back from his European trip!!! He will be coaching at the DFW clubs for three months (April 22-July). Please reach out to Donna (214)240-5975 to schedule a lesson.",
    category: "Training",
    hasPhotos: false,
  },
  {
    date: "March 29, 2026",
    title: "2026 DFWTT School Challenge",
    content:
      "The DFWTT School Challenge was held on March 29th at the Heights Recreation Center. This served as a qualifying event for the AYTTO 2026 Scholastic National Championship.",
    category: "Youth",
    hasPhotos: true,
    links: [
      { text: "Photos", url: "https://1drv.ms/f/c/acd8701c94f053f8/IgDLELeU9M24Q7k0IF9uX-rOAXW20wy0cq5n3Vxx-l-EPk4?e=2JfKv2" },
    ],
  },
  {
    date: "March 14, 2026",
    title: "2026 DFWTT Spring Open",
    content:
      "DFWTT hosted its Spring Open on March 14th at the Cimarron Recreation Center. The tournament raised $146 for the American Red Cross - Service to the Armed Forces Fund. ",
    category: "Tournament",
    hasPhotos: true,
    links: [
      {
        text: "Photos",
        url: "https://1drv.ms/f/c/acd8701c94f053f8/IgCSyZsKGKaoSoQ9wkSZCsKZAWVGNIFXZeknh-U9nyUj73g?e=qjzr0D",
      },
    ],
  }, 
  {
    date: "March 12, 2026",
    title: "2026 DFWTT School Challenge",
    content:
      "DFWTT would like to invite your school’s table tennis players to join our School Challenge tournament on March 29 (Sunday) at the Heights Recreation Center (711 W. Arapaho, Richardson) from 12:30 pm—2:30 pm. This is also a qualifying event before the “AYTTO 2026 Scholastic National Championship” tournament.",
    category: "Tournament",
    hasPhotos: false,
    links: [
      { text: "Register", url: "https://www.dfwtt.com/documents/DFWTT 26 School Challenge R2.pdf" },           
      { text: "AYTTO National Championships", url: "https://www.dfwtt.com/documents/2026AYTTONationals.pdf" },
    ],
  }, 
  {
    date: "February 28, 2026",
    title: "2026 NCTTA South Regional",
    content:
      "Texas Wesleyan University hosted the NCTTA South Regional Championships on February 28th at the Sid Richardson Center in Fort Worth. Results of the tournament can be found at the NCTTA website.",
    category: "Regional",
    hasPhotos: true,
    hasResults: true,
    links: [
      { text: "Photos", url: "https://1drv.ms/f/c/acd8701c94f053f8/IgBUQZOmOXwPSobPfzrJbNhKAdwnfqtXQCl42owYcFsEd1I?e=I4KB95" },
      { text: "NCTTA Results", url: "http://www.nctta.org/results" },
    ],
  },
  {
    date: "February 7, 2026",
    title: "2026 NCTTA Texas Division",
    content:
      "Texas Wesleyan University hosted the NCTTA Texas Division on February 7th at the Sid Richardson Center in Fort Worth. Results of the tournament can be found at the NCTTA website.",
    category: "Regional",
    hasPhotos: true,
    hasResults: true,
    links: [
      { text: "Photos", url: "https://1drv.ms/f/c/acd8701c94f053f8/IgBV_5U50UowSYsh4lEtL4OoAXG_SN-DlTlhx0yuFGA2I4w?e=U8LyYr" },
      { text: "NCTTA Results", url: "http://www.nctta.org/results" },
    ],
   },  
   {
    date: "January 14, 2026",
    title: "George Braithwaite Major Team League Season 4",
    content:
      "DFWTT is hosting the George Braithwaite Major Team League season 4 tournament on March 15th 2026 at 10:00am in Richardson Heights Rec Center.",
    category: "Tournament",
    hasPhotos: false,
    links: [
      { text: "Info", url: "https://www.dfwtt.com/images/texas regional.png" },           
      { text: "Register", url: "https://event.aytto.org/#/signup/gbmls4tx" },
    ],
  }, 
];

const archiveYears = [
  { year: "2025", count: 8 },
  { year: "2024", count: 12 },
  { year: "2023", count: 15 },
  { year: "2022", count: 8 },
  { year: "2021", count: 7 },
  { year: "2020", count: 4 },
  { year: "2019", count: 11 },
  { year: "2018", count: 9 },
  { year: "2017", count: 14 },
  { year: "2016", count: 8 },
  { year: "2015", count: 10 },
  { year: "2014", count: 16 },
  { year: "2013", count: 15 },
  { year: "2012", count: 13 },
  { year: "2011", count: 12 },
  { year: "2010", count: 11 },
  { year: "2009", count: 15 },
  { year: "2008", count: 12 },
  { year: "2007", count: 11 },
  { year: "2006", count: 13 },
  { year: "2005", count: 12 },
];

const categoryColors = {
  Training: "bg-purple-100 text-purple-800",
  Tournament: "bg-blue-100 text-blue-800",
  Championship: "bg-yellow-100 text-yellow-800",
  Competition: "bg-green-100 text-green-800",
  Youth: "bg-pink-100 text-pink-800",
  League: "bg-indigo-100 text-indigo-800",
  Charity: "bg-red-100 text-red-800",
};

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              DFWTT News & Updates
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Stay up to date with the latest tournaments, training programs,
              and community events from Dallas Fort Worth Table Tennis.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-6 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Latest News</h2>
            <div className="flex gap-4">
              <Link
                href="/news/archive"
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                <Archive className="h-4 w-4" />
                View Archive
              </Link>
              <Link
                href="/news/memories"
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                <Calendar className="h-4 w-4" />
                Memories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Current News */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {currentNews.map((item, index) => (
              <article
                key={index}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm text-gray-500">{item.date}</span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          categoryColors[item.category] ||
                          "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex gap-2">
                    {item.hasPhotos && (
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Camera className="h-3 w-3" />
                        Photos
                      </span>
                    )}
                    {item.hasResults && (
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Trophy className="h-3 w-3" />
                        Results
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-gray-700 mb-4 leading-relaxed">
                  {item.content}
                </p>

                {item.links && (
                  <div className="flex flex-wrap gap-3">
                    {item.links.map((link, linkIndex) => (
                      <a
                        key={linkIndex}
                        href={link.url}
                        target={
                          link.url.startsWith("http") ? "_blank" : "_self"
                        }
                        rel={
                          link.url.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        {link.text}
                        {link.url.startsWith("http") && (
                          <ExternalLink className="h-3 w-3" />
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Archive Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              News Archive
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Browse through our complete news archive spanning over a decade of
              DFWTT history.
            </p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
            {archiveYears.map((archive) => (
              <Link
                key={archive.year}
                href={`/news/archive/${archive.year}`}
                className="bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg p-4 text-center transition-colors group"
              >
                <div className="text-lg font-bold text-gray-900 group-hover:text-blue-600">
                  {archive.year}
                </div>
                <div className="text-xs text-gray-500">
                  {archive.count} articles
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
