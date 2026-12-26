// Possible stalled projects, researched by hand on 22 December 2026. Rendered by stalled.js.
// group: "stuck" or "moving" is our reading of public records, not an official status. "lead" is a daily scan find, checked once.
// at is [longitude, latitude] from EIA-860M, read through a third-party map. Trimount (added 26 December 2026) is placed from its street address.
// from and to are decimal years for the date bar; from is null when no earlier date was found.
// Each source is [label, link, read]. read is false when only a search result was seen, not the page itself.
const STALLED_CHECKED = "22 December 2026";
const STALLED = [
  {
    id: "goshen", at: [-104.5032, 41.85345], name: "Goshen Solar", state: "WY", county: "Goshen County", mw: 163, fuel: "solar", group: "stuck", reason: "Investor left",
    from: 2025.29, to: 2030.92, first: "Apr 2025", current: "Dec 2030",
    why: "The first plan was to open by the end of April 2025. The federal list now says December 2030. The developer says its investor, Greenvolt Power, left because the grid operator offered to carry the power only from 2034.",
    owner: "Goshen Solar, LLC, developed by Cowboy Energy of Sheridan, Wyoming.",
    caution: "There is no grid route yet. A 163 MW request in Goshen County was withdrawn from the grid queue in 2025.",
    sources: [
      ["Cowboy State Daily, 14 Aug 2025", "https://cowboystatedaily.com/2025/08/14/wyomings-first-combo-agriculture-solar-farm-cant-find-a-buyer-for-its-power/", true],
      ["Wyoming state notice, 28 Mar 2023", "https://content.govdelivery.com/accounts/WYDEQ/bulletins/3683b10", true],
      ["Federal generator list (EIA-860M), Dec 2026, read through a third-party map", "https://www.eia.gov/electricity/data/eia860m/", true],
    ],
  },
  {
    id: "hatchery", at: [-77.76974, 42.97658], name: "Hatchery Solar", state: "NY", county: "Livingston County", mw: 20, fuel: "solar", group: "stuck", reason: "Contract cancelled",
    from: 2026.0, to: 2027.84, first: "2026", current: "Nov 2027",
    why: "New York lists two power contracts for this project, and both are cancelled. The named developer changed between them, from Oriden Power to VC Renewables.",
    owner: "Hatchery Solar LLC. The newer state contract names VC Renewables as developer.",
    caution: "The state list does not say why the contracts were cancelled. No replacement contract appears on it.",
    sources: [
      ["New York State contract list, 18 Dec 2026", "https://data.ny.gov/d/dprp-55ye", true],
      ["Global Energy Monitor page", "https://www.gem.wiki/Hatchery_Solar", true],
      ["Federal generator list (EIA-860M), Dec 2026, read through a third-party map", "https://www.eia.gov/electricity/data/eia860m/", true],
    ],
  },
  {
    id: "manchester", at: [-77.19503, 42.95832], name: "SunEast Manchester Solar", state: "NY", county: "Ontario County", mw: 20, fuel: "solar", group: "stuck", reason: "Contract cancelled",
    from: 2025.0, to: 2027.42, first: "2025", current: "Jun 2027",
    why: "Its 2018 New York power contract is cancelled, and the state list shows no replacement. An older tracker had it opening in 2025.",
    owner: "SunEast Manchester Solar LLC. The state list names SunEast Development as developer.",
    caution: "The owner may have changed since. Cordelio Power bought most of SunEast’s New York projects in 2022, and we could not confirm whether this was one of them.",
    sources: [
      ["New York State contract list, 18 Dec 2026", "https://data.ny.gov/d/dprp-55ye", true],
      ["Global Energy Monitor page", "https://www.gem.wiki/Manchester_Solar_Project", false],
      ["Federal generator list (EIA-860M), Dec 2026, read through a third-party map", "https://www.eia.gov/electricity/data/eia860m/", true],
    ],
  },
  {
    id: "hightop", at: [-119.9586, 46.52297], name: "High Top Solar", state: "WA", county: "Yakima County", mw: 80, fuel: "solar", group: "stuck", reason: "No activity",
    from: null, to: 2029.0, first: "Not found", current: "Jan 2029",
    why: "The state siting council left it off the September 2026 agenda “due to lack of project activity”. Its sister project, Ostrea, was reviewed at the same time and is already being tested.",
    owner: "High Top Solar, LLC, proposed by Cypress Creek Renewables.",
    caution: "We found no earlier opening date, so we cannot say how far it has slipped.",
    sources: [
      ["Washington siting council packet, 16 Sep 2026", "https://efsec.wa.gov/sites/default/files/2026-09/20260916_CompletePacket.pdf", true],
      ["State environmental notice (names the developer)", "https://efsec.wa.gov/sites/default/files/2025-07/Innergex%20Exhibit%2026%20-%20High%20Top%20and%20Ostrea%20Final%20MDNS.pdf", false],
      ["Federal generator list (EIA-860M), Dec 2026, read through a third-party map", "https://www.eia.gov/electricity/data/eia860m/", true],
    ],
  },
  {
    id: "sunset", at: [-120.8804, 45.16506], name: "Sunset Solar", state: "OR", county: "Wasco County", mw: 103, fuel: "solar", group: "stuck", reason: "Deadline extended",
    from: 2025.29, to: 2028.92, first: "Apr 2025 (start)", current: "Dec 2028",
    why: "Oregon’s deadline to start building was April 2025. In October 2025 the state moved it to April 2028, with completion due by April 2029. The state page still says “not yet constructed”.",
    owner: "A subsidiary of Avangrid Power.",
    caution: "The hollow marker is a deadline to start building, so the two dates do not measure the same thing. The reason for the extension was not found.",
    sources: [
      ["Oregon Department of Energy project page", "https://www.oregon.gov/energy/facilities/Pages/SSP.aspx", true],
      ["Oregon siting council table, 2023 (first deadline)", "https://olis.oregonlegislature.gov/liz/2023I1/Downloads/CommitteeMeetingDocument/284107", false],
      ["Federal generator list (EIA-860M), Dec 2026, read through a third-party map", "https://www.eia.gov/electricity/data/eia860m/", true],
    ],
  },
  {
    id: "dodge", at: [-92.95039, 44.00563], name: "Dodge County Wind", state: "MN", county: "Dodge County", mw: 228, fuel: "wind", group: "moving", reason: "Date pushed",
    from: 2023.0, to: 2027.92, first: "2023", current: "Dec 2027",
    why: "It was first expected in 2023, then the end of 2025 at best. The federal list now says December 2027. In January 2026 the state approved a smaller design, down from 252 MW to 229 MW.",
    owner: "Dodge County Wind, LLC, a subsidiary of NextEra Energy Resources.",
    caution: "The developer says construction should begin in 2027. NextEra is large, so outside money may not be needed.",
    sources: [
      ["Minnesota permit page", "https://puc.eip.mn.gov/web/project/13333", true],
      ["Star Tribune commentary, 17 Jul 2023", "https://www.startribune.com/minnesotas-future-states-permitting-process-hinders-clean-energy-growth/600290335", true],
      ["Federal generator list (EIA-860M), Dec 2026, read through a third-party map", "https://www.eia.gov/electricity/data/eia860m/", true],
    ],
  },
  {
    id: "flint", at: [-73.84556, 42.31361], name: "Flint Mine Solar", state: "NY", county: "Greene County", mw: 100, fuel: "solar", group: "moving", reason: "Owner changed",
    from: 2027.0, to: 2028.17, first: "2027", current: "Mar 2028",
    why: "DESRI took it over in 2022. Its 2017 state contract is cancelled, and a new one followed from the 2025 round. Tree clearing delayed the work again in spring 2026.",
    owner: "Flint Mine Solar, LLC, owned by DESRI.",
    caution: "In August 2026 local news said work would start in the fall. It may have begun since. The developer’s own site says fall 2028 for opening.",
    sources: [
      ["New York State contract list, 18 Dec 2026", "https://data.ny.gov/d/dprp-55ye", true],
      ["Porcupine Soup News, 25 Aug 2026", "https://porcupinesoupnews.com/news-articles/two-solar-farms-flint-mine-and-hannacroix-set-to-begin-construction", true],
      ["Project website", "https://flintminesolarproject.com/", true],
      ["Global Energy Monitor page (2027 date)", "https://www.gem.wiki/Flint_Mine_solar_farm", true],
      ["Federal generator list (EIA-860M), Dec 2026, read through a third-party map", "https://www.eia.gov/electricity/data/eia860m/", true],
    ],
  },
  {
    id: "watkins", at: [-75.05584, 43.06127], name: "Watkins Road Solar", state: "NY", county: "Herkimer County", mw: 20, fuel: "solar", group: "moving", reason: "Owner changed",
    from: 2026.0, to: 2027.84, first: "Late 2025 or 2026", current: "Nov 2027",
    why: "The first state contract, held by SunEast, is cancelled. Cordelio Power holds a newer one. The state now expects delivery to start in 2028.",
    owner: "Watkins Road Solar NY LLC, listed under Cordelio Power.",
    caution: "Pattern Energy bought Cordelio in 2026 with most of its pipeline. We could not confirm that this project was included.",
    sources: [
      ["New York State contract list, 18 Dec 2026", "https://data.ny.gov/d/dprp-55ye", true],
      ["New York project summary (first date)", "https://www.nyserda.ny.gov/-/media/Project/Nyserda/Files/Programs/LSR/Attachment-B/Watkins-Road-Solar_Attachment_B_Public_Release.pdf", false],
      ["Industrial Info on the Cordelio sale", "https://www.industrialinfo.com/iirenergy/industry-news/article/sale-of-cordelio-power-is-finalized-new-york-oks-300-mw-solar-project--355859", true],
      ["Federal generator list (EIA-860M), Dec 2026, read through a third-party map", "https://www.eia.gov/electricity/data/eia860m/", true],
    ],
  },
  {
    id: "templeton", at: [-87.15039, 40.51968], name: "Templeton Wind", state: "IN", county: "Benton County", mw: 200, fuel: "wind", group: "moving", reason: "Deal rewritten",
    from: 2025.0, to: 2027.42, first: "2025", current: "Jun 2027",
    why: "The first power contract had a 2025 opening. It was ended because its terms were “no longer viable”. The utility will now buy the finished project instead.",
    owner: "Templeton Wind Energy Center, LLC, developed by NextEra. The utility NIPSCO takes ownership at completion.",
    caution: "A buyer is already in place, so there may be no opening for a new investor.",
    sources: [
      ["Indiana regulator order, cause 46198", "https://www.in.gov/iurc/files/ord_46198_092425C.pdf", true],
      ["NIPSCO 2024 plan (2025 date)", "https://www.nipsco.com/docs/librariesprovider11/rates-and-tariffs/irp/nipsco_2024-irp.pdf", false],
      ["Federal generator list (EIA-860M), Dec 2026, read through a third-party map", "https://www.eia.gov/electricity/data/eia860m/", true],
    ],
  },
  {
    id: "notch", at: [-112.6602, 39.52013], name: "Notch Peak Solar", state: "UT", county: "Millard County", mw: 324, fuel: "solar", group: "moving", reason: "Date pushed",
    from: 2025.0, to: 2028.67, first: "Jan 2025", current: "Sep 2028",
    why: "A 2024 industry profile expected it to open in January 2025. A power deal put to a California public power board in April 2026 targets 30 September 2028.",
    owner: "Trackers list BayWa r.e. as owner. The April 2026 deal names Notch Peak Project, LLC.",
    caution: "It has buyers for its power: Los Angeles and Glendale. The 2024 profile also puts the project in the wrong state, so treat its date with care.",
    sources: [
      ["Southern California Public Power Authority, 16 Apr 2026", "https://scppa.org/wp-content/uploads/2026/04/Board-Presentation-04-16-2026.pdf", true],
      ["Power Technology profile, Oct 2024", "https://www.power-technology.com/data-insights/power-plant-profile-notch-peak-solar-pv-park-us/", true],
      ["Global Energy Monitor page (owner)", "https://www.gem.wiki/Notch_Peak_Solar", false],
      ["Federal generator list (EIA-860M), Dec 2026, read through a third-party map", "https://www.eia.gov/electricity/data/eia860m/", true],
    ],
  },
  {
    id: "trimount", at: [-71.0623, 42.3975], name: "Trimount Energy Storage", state: "MA", county: "Middlesex County", mw: 700, fuel: "battery", group: "moving", reason: "Date pushed",
    from: 2027.0, to: 2029.0, first: "2027", current: "2029",
    why: "In 2024 Jupiter Power said this 700 MW, 2,800 MWh battery would open in 2027. It now expects to start building in 2027 and open in 2029. The state siting board gave final approval in February 2026, and Everett’s city council approved a 20-year tax deal in December 2026.",
    owner: "Trimount ESS LLC, developed by Jupiter Power of Austin, Texas.",
    caution: "The site is a former ExxonMobil oil terminal that is still being cleaned up. The project is not on the federal generator list yet, so its dot is placed from its street address, 52 Beacham Street.",
    sources: [
      ["Energy-Storage.news, 21 Dec 2026", "https://www.energy-storage.news/massachusetts-city-council-approves-us280-million-agreement-for-2800mwh-jupiter-power-bess/", true],
      ["Massachusetts siting board project page", "https://www.mass.gov/info-details/everett-battery-project", true],
      ["Energy-Storage.news, 18 Jun 2024 (2027 date)", "https://www.energy-storage.news/jupiter-power-unveils-plan-for-700mw-bess-at-former-exxonmobil-oil-depot-in-massachusetts/", true],
    ],
  },
  // New scan leads: found by the daily scan on 24 December 2026 (issue #1), checked once on 26 December 2026.
  // Their dots are placed by city or county, not from the federal list, so they are approximate.
  {
    id: "xcel-bess", at: [-100.82, 36.28], name: "Six Xcel battery contracts", state: "TX", county: "Ochiltree County and 5 other sites", mw: 570, fuel: "battery", group: "lead", reason: "Costs approved",
    from: null, to: 2027.87, first: "Not found", current: "Nov 2027",
    why: "Texas regulators let Xcel’s Southwestern Public Service recover the cost of six 15-year battery contracts with NextEra, 570 MW in all: Palo Duro, Lorenzo and Wildcat Ranch in Texas, Mammoth Plains in Oklahoma, and Chaves and Roswell in New Mexico.",
    owner: "NextEra Energy, as developer and owner. Southwestern Public Service, an Xcel Energy company, buys the storage.",
    caution: "The dot marks Palo Duro, one of the two largest. The article gives May 2027 for Lorenzo and Wildcat Ranch, while the federal list says November 2027 for all four Texas and Oklahoma sites.",
    sources: [
      ["Energy-Storage.news, 22 Dec 2026", "https://www.energy-storage.news/texas-regulator-clears-cost-recovery-for-six-xcel-bess-project-ppas-across-three-states/", true],
    ],
  },
  {
    id: "nj-gsesp", at: [-75.03, 39.49], name: "New Jersey storage awards, round two", state: "NJ", county: "Cumberland County and 3 other counties", mw: 810, fuel: "battery", group: "lead", reason: "Contracts awarded",
    from: null, to: null, first: "Not given", current: "Not given",
    why: "New Jersey’s utility board awarded five battery projects, 810 MW in all, in round two of its Garden State Energy Storage Program: Zenobe Vineland (325 MW), Lighthouse Kearny (225 MW), Woodbine Reserve (100 MW) and two Swinging Bridge projects in Hamilton (80 MW each).",
    owner: "Several developers. The article could confirm only Baywell Energy for the two Swinging Bridge projects.",
    caution: "The dot marks Vineland, the largest. No opening dates were given.",
    sources: [
      ["Energy-Storage.news, 21 Dec 2026", "https://www.energy-storage.news/new-jersey-approves-810mw-of-bess-through-state-energy-storage-programme/", true],
    ],
  },
  {
    id: "hampton-bess", at: [-76.35, 37.03], name: "Hampton VA BESS 1", state: "VA", county: "City of Hampton", mw: 29.1, fuel: "battery", group: "lead", reason: "Contract signed",
    from: null, to: 2028.0, first: "Not found", current: "2028",
    why: "Dominion Energy Virginia signed a 15-year contract to buy this standalone battery’s capacity. Its grid connection is approved.",
    owner: "Lightshift Energy.",
    caution: "It is small and on schedule. The dot marks the city, not the site.",
    sources: [
      ["Utility Dive, 22 Dec 2026", "https://www.utilitydive.com/news/lightshift-dominion-virginia-ink-15-year-contract-for-29-mw-battery-system/886588/", true],
    ],
  },
  {
    id: "comanche-amazon", at: [-97.785, 32.298], name: "Comanche Peak and Amazon", state: "TX", county: "Somervell County", mw: 1200, fuel: "nuclear", group: "lead", reason: "Data center deal",
    from: null, to: 2031.0, first: "100 MW, end 2027", current: "1.2 GW, end 2031",
    why: "Texas regulators approved a deal for Vistra’s 2.4 GW Comanche Peak nuclear plant to supply up to 1.2 GW to Amazon data centers next to it, with six conditions. The dates are for the data centers, which ramp up from 100 MW at the end of 2027.",
    owner: "A Vistra Energy subsidiary owns the plant.",
    caution: "The plant is already running, so this is a new customer, not a new power plant. Local residents filed comments against the deal.",
    sources: [
      ["Utility Dive, 22 Dec 2026", "https://www.utilitydive.com/news/texas-approves-amazon-vistra-nuclear-co-location-deal/886468/", true],
    ],
  },
  {
    id: "mammoth", at: [-86.75, 41.12], name: "Mammoth Solar", state: "IN", county: "Starke and Pulaski Counties", mw: 1300, fuel: "solar", group: "lead", reason: "Now running",
    from: null, to: 2026.9, first: "Not found", current: "Running, Q4 2026",
    why: "All four phases of this 1.3 GW solar complex are now running. The last phase finished in the fourth quarter of 2026.",
    owner: "Doral Renewables.",
    caution: "It is built, so it does not belong among approved, unbuilt projects. The dot marks the area, not an exact site.",
    sources: [
      ["pv magazine USA, 22 Dec 2026", "https://pv-magazine-usa.com/2026/12/22/indianas-mammoth-1-3-gw-solar-project-now-fully-operational/", false],
      ["Power Technology", "https://www.power-technology.com/news/doral-renewables-completes-mammoth-solar/", true],
    ],
  },
  {
    id: "silfab", at: [-80.945, 35.007], name: "Silfab Solar", state: "SC", county: "York County", mw: 0, fuel: "solar factory", group: "lead", reason: "Maker for sale",
    from: null, to: null, first: "Not given", current: "Not given",
    why: "Silfab, a Canadian solar panel maker, filed for creditor protection in Canada and the United States and is looking for a buyer. It runs a module plant in Washington and a solar cell plant in Fort Mill, South Carolina.",
    owner: "Silfab Solar.",
    caution: "This is a factory, not a power project. The Fort Mill plant paused after chemical spills in March 2026 and faces a zoning ruling and local protests. The dot marks Fort Mill.",
    sources: [
      ["pv magazine USA, 22 Dec 2026", "https://pv-magazine-usa.com/2026/12/22/silfab-solar-seeks-sale-under-creditor-protection/", false],
      ["PV Tech", "https://www.pv-tech.org/silfab-seeks-buyer-begins-restructuring-proceedings-us-canada/", true],
    ],
  },
  {
    id: "sabine-floating", at: [-93.92, 29.85], name: "Pleasure Island floating solar", state: "TX", county: "Port Arthur, Sabine Lake", mw: 391, fuel: "solar", group: "lead", reason: "Proposal only",
    from: null, to: null, first: "Not given", current: "Not given",
    why: "A proposed data center campus on Pleasure Island would include 391 MW of floating solar on Sabine Lake, far larger than any floating solar in the United States, plus 225 MW of wind and batteries.",
    owner: "Diligence Offshore Services of Houston, with AccuSolar.",
    caution: "It is a proposal with no approvals found. We could not open the pv magazine USA story, so the details come from another outlet’s summary of it.",
    sources: [
      ["pv magazine USA, 23 Dec 2026", "https://pv-magazine-usa.com/2026/12/23/texas-floating-solar-project-would-be-largest-in-the-u-s-by-an-order-of-magnitude/", false],
      ["SMM summary, 24 Dec 2026", "https://news.metal.com/newscontent/3O525OGTIDBBXMNC7CRSA2CC6E3WPD2SD4QHUKI-smm-pv-flash-texas-proposes-391-mw-floating-solar-project-far-exceeding-existing-us-installations", true],
    ],
  },
  {
    id: "bluewave", at: [-71.8, 42.25], name: "BlueWave community solar portfolio", state: "MA", county: "Massachusetts and New York", mw: 54, fuel: "solar", group: "lead", reason: "Financing closed",
    from: null, to: null, first: "Not given", current: "Not given",
    why: "BlueWave closed $149 million of financing with KeyBank and a tax credit buyer for 12 community solar projects, 54 MW with 27 MWh of batteries: 5 farm-sharing projects in Massachusetts and 7 in New York.",
    owner: "BlueWave, owned by Axium Infrastructure.",
    caution: "The project names and sites were not published, so the dot marks Massachusetts, not a site.",
    sources: [
      ["pv magazine USA, 23 Dec 2026", "https://pv-magazine-usa.com/2026/12/23/bluewave-closes-financing-for-12-solar-and-storage-projects-across-massachusetts-and-new-york/", false],
      ["Mercom", "https://mercomindia.com/bluewave-secures-149-million-financing-for-community-solar-portfolio", true],
    ],
  },
];
