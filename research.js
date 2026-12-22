// Researched by hand: events, opportunities and risks for each site, with sources. Checked in December 2026.
// STUDIES at the end links each study to its EIA plant ID. "Search preview only" marks a page we could not open ourselves.
const EIA = ["EIA-860M, October 2026", "https://www.eia.gov/electricity/data/eia860m/"];
const TRACKER = ["Megapack tracker, search preview only", "https://lorenz-g.github.io/tesla-megapack-tracker/projects/1041.html"];
const PRESS = ["Press release, April 2, 2024", "https://decarbonfuse.com/posts/elevate-renewables-battery-energy-storage-projects-at-existing-power-plants-in-connecticut-expected-to-enhance-reliability-in-iso-new-england-region-and-accelerate-clean-energy-transition"];
const EENEWS = ["E&E News, July 15, 2024", "https://www.eenews.net/articles/new-englands-last-coal-plant-is-closing-what-comes-next/"];
const COUNCIL = ["Connecticut Siting Council, Middletown list", "https://portal.ct.gov/csc/2_facility/towns/facility-list---middletown"];
const POWERTECH = ["Power Technology, December 7, 2021", "https://www.power-technology.com/news/generation-bridge-nrg-energy/"];
const ISONE = ["ISO New England, December 1, 2025, page 15", "https://cdn.prod.website-files.com/67229043316834b1a60feba3/6994b30ee7fedcbc7d5096dc_2025%20New%20England%20Interim%20Area%20Review%20of%20Resource%20Adequacy.pdf"];
const RIGHTS = ["RMI, repowering guide, 2024", "https://rmi.org/wp-content/uploads/dlm_uploads/2024/01/clean_repowering_web_deck_new.pdf"];
const OSM = ["OpenStreetMap", "https://www.openstreetmap.org/way/139730006"];
const SIZE = ["InfraSure, EIA 2025 proposal", "https://www.infrasure.ai/plant/66786-elevate-middletown"];

// kind: done, moved (a setback), next (stated for the future), gap (no record found). The page adds today after the last done or moved event.
const MIDDLETOWN = {
  question: "Can approvals, a grid agreement and construction all finish by December 2027, the stated opening?",
  tracks: [
    { name: "New battery", note: "Opening is 30 months later than the earlier date. The move is not confirmed.", events: [
      { kind: "done", date: "Apr 2, 2024", title: "Announced", text: "Elevate Renewables names Middletown as one of five Connecticut power plants where it is exploring or advancing battery storage. It gives no size or date.", source: PRESS },
      { kind: "done", date: "Jul 15, 2024", title: "200 MW reported", text: "Elevate proposes replacing an oil-fired generator at Middletown with a 200 MW battery.", source: EENEWS },
      { kind: "moved", date: "Feb 2025", title: "Opening moved 30 months", text: "The planned opening moves from June 2025 to December 2027. Not confirmed: this comes from a search preview, and the page would not open. Older EIA files can confirm it.", source: TRACKER },
      { kind: "done", date: "Mar 2025", title: "Owner renamed", text: "Elevate Middletown, LLC becomes Lighthouse Middletown, LLC. EIA lists the new name today. The change month is not confirmed.", source: TRACKER },
      { kind: "done", date: "Oct 2026", title: "Latest record: 275 MW", text: "EIA lists a 275 MW battery, planned, with regulatory approvals not started.", source: EIA },
      { kind: "gap", date: "No date", title: "State approval", text: "No Elevate or Lighthouse filing was found on the state list for Middletown. The last part of that list was only checked in summary.", source: COUNCIL },
      { kind: "gap", date: "No date", title: "Grid agreement", text: "No public grid queue number or signed agreement was found. Ask the developer for it." },
      { kind: "gap", date: "No date", title: "Financing", text: "No public record of a loan, investor or buyer for the power was found." },
      { kind: "gap", date: "No date", title: "Construction", text: "EIA does not list the project as under construction.", source: EIA },
      { kind: "next", date: "Dec 2027", title: "Operating", text: "This is the opening date the owner gave EIA. It is a plan, not a result.", source: EIA },
    ] },
    { name: "Old plant", note: "Four old generators are out of service. Units 2 and 3 are listed for retirement in 2027.", events: [
      { kind: "done", date: "Oct 1958", title: "Unit 2 opens", text: "113.6 MW. Main fuel listed today: natural gas.", source: EIA },
      { kind: "done", date: "Jan 1964", title: "Unit 3 opens", text: "239.4 MW. Main fuel listed today: natural gas.", source: EIA },
      { kind: "done", date: "Aug 1966", title: "Unit 10 opens", text: "18.5 MW, oil.", source: EIA },
      { kind: "done", date: "May 1973", title: "Unit 4 opens", text: "414.9 MW, oil. It is the largest unit here.", source: EIA },
      { kind: "done", date: "Aug 8, 1996", title: "Gas firing approved", text: "The state approves adding natural gas firing at the station (petition 357).", source: COUNCIL },
      { kind: "done", date: "Dec 4, 2008", title: "New units approved", text: "The state approves four new 50 MW backup units for GenConn at 1866 River Road (petition 875).", source: COUNCIL },
      { kind: "done", date: "Jun 2011", title: "GenConn units open", text: "Four oil units open next door, 242 MW in total. They belong to a separate company and still operate.", source: EIA },
      { kind: "moved", date: "Dec 2021", title: "Sold, 375 MW plan dropped", text: "NRG sells the plant to an ArcLight company. The buyer says it will not build the 375 MW gas project planned here.", source: POWERTECH },
      { kind: "moved", date: "Dec 1, 2025", title: "Retirement listed", text: "ISO New England lists units 2 and 3 (353 MW) as mothballed, with retirement announced for 2027.", source: ISONE },
      { kind: "done", date: "Oct 2026", title: "Out of service", text: "EIA lists all four old units, 786.4 MW, as out of service and not expected back in the next calendar year. It gives no closing date.", source: EIA },
      { kind: "next", date: "2027", title: "Units 2 and 3 retire", text: "ISO New England gives the year 2027. EIA's file has no closing date, so the two records do not match.", source: ISONE },
      { kind: "gap", date: "No date", title: "Unit 4 retires", text: "No retirement date was found for unit 4, the largest at 414.9 MW." },
    ] },
  ],
  good: [
    { tag: "Fact", title: "The grid is already here", text: "A 115 kV substation and several 115 kV lines are at the site, and a 345 kV line passes close by. This does not show how much room they have.", source: OSM },
    { tag: "Fact", title: "The old units are not running", text: "786.4 MW is out of service. The planned battery is 275 MW.", source: EIA },
    { tag: "Our reading", title: "Site control may be simpler", text: "ArcLight owns the battery developer, and an ArcLight company bought the plant in 2021. Common ownership could make a land deal easier. Ask for the deed or lease.", source: POWERTECH },
  ],
  bad: [
    { tag: "Fact", title: "Approvals have not started", text: "EIA said so in October 2026. The stated opening is December 2027.", source: EIA },
    { tag: "Not confirmed", title: "The date has already moved", text: "One tracker shows a 30-month move, from June 2025 to December 2027. No reason was found.", source: TRACKER },
    { tag: "Our reading", title: "Grid rights could be lost", text: "Rights to a grid connection can expire after a plant retires. Units 2 and 3 are listed for 2027. Check who holds the rights and when they end.", source: RIGHTS },
    { tag: "Fact", title: "The size is unclear", text: "EIA's nameplate figure is 275 MW. Another page lists 200 MW of output and 800 MWh of storage. Use one figure in any financial model.", source: SIZE },
    { tag: "Fact", title: "An earlier plan here was dropped", text: "The 375 MW gas project did not go ahead after the 2021 sale. It was a different project with a different owner.", source: POWERTECH },
    { tag: "Not checked", title: "Soil, flood and fire review", text: "This is an oil and gas plant beside the Connecticut River. No study was found for contamination, flooding or battery fire safety." },
  ],
};

// Short forms for the other sites. Events: done, moved (a setback), gap, next. Points: a tag, then title, text and source.
const event = (kind) => (date, title, text, source) => ({ kind, date, title, text, source });
const done = event("done"), moved = event("moved"), gap = event("gap"), next = event("next");
const tagged = (tag) => (title, text, source) => ({ tag, title, text, source });
const fact = tagged("Fact"), reading = tagged("Our reading"), unsure = tagged("Not confirmed"), unchecked = tagged("Not checked");

const CSC = "https://portal.ct.gov/-/media/csc/";
const PETITIONS = `${CSC}3_petitions-medialibrary/petitions_medialibrary/mediapetitionnos1601-1700/`;
const council = (town) => [`Connecticut Siting Council, ${town} list`, `https://portal.ct.gov/csc/2_facility/towns/facility-list---${town.toLowerCase().replace(" ", "-")}`];
const latest = (text) => done("Oct 2026", "Latest EIA record", text, EIA);
const opening = (date) => next(date, "Operating", "This is the opening date the owner gave EIA. It is a plan, not a result.", EIA);
const running = (mw) => done("Oct 2026", "Still available", `EIA lists all ${mw} MW as available.`, EIA);
const noClosing = gap("No date", "Closing", "EIA has no closing date for the units here.", EIA);
const roughPin = fact("The map pin is rough", "EIA gives this location to two decimals only, so the pin can be about half a mile off. Get the parcel map before you draw a boundary.", EIA);

// Planned projects
const PE1555 = ["Siting Council letter, December 1, 2025", `${CSC}3_petitions-medialibrary/petitions_medialibrary/mediapetitionnos1501-1600/pe1555/proceduralcorrespondence/pe1555_ackltr---condition4_12125_a.pdf?rev=4dcefc297bca49018dde6628d930be10&hash=89C7CE067AFC83EC3715E983A194C868`];
const WINDSOR_LOCKS = {
  question: "Did it open in November 2026, as stated? The file we have is from October.",
  tracks: [{ name: "New project", note: "Approved in 2023, stated opening in 2026.", events: [
    done("Dec 20, 2022", "Filed with the state", "Earthlight Technologies files petition 1555 for a solar project at Collins Aerospace, 1 Hamilton Road. The date comes from a search preview.", council("Windsor Locks")),
    done("Mar 30, 2023", "Approved", "The state approves 1.9 MW of solar at Collins Aerospace.", council("Windsor Locks")),
    done("Dec 1, 2025", "Final design accepted", "The state accepts the stamped design for the panel racks. ENGIE is now named as the petitioner.", PE1555),
    latest("1.8 MW of solar, under construction, half built or less. Stated opening: November 2026."),
    { ...gap("Nov 2026", "Stated opening", "This month has passed. EIA's October 2026 file cannot show whether the project opened.", EIA), passed: true },
    gap("No date", "Power buyer", "No public record of who buys the power was found."),
  ] }],
  good: [
    fact("Approved and being built", "It has state approval, and EIA lists it as under construction.", PE1555),
    reading("A large user is on site", "The project is at Collins Aerospace. That can mean the power is used there, which would avoid most grid upgrades. Ask who buys it.", PE1555),
  ],
  bad: [
    fact("Opening is not confirmed", "The stated month has passed, and no opening record was found.", EIA),
    fact("Slow for its size", "More than two and a half years passed between approval and the final rack design.", PE1555),
    unchecked("Roof or ground, lease and contract", "We did not read the original petition, so the layout, land terms and power contract are open."),
  ],
};

const PUTNAM_SITE = ["Glenvale Solar project page", "https://www.glenvale.solar/putnam-meadow-solar-station"];
const PUTNAM_EXT = ["Siting Council letter, June 24, 2026", `${CSC}1_dockets-medialibrary/1_media_do500_600/do514/proceduralcorrespondence/do514-extdcltr_a.pdf?rev=ced7b4b16a764152b3c03a81bb099760&hash=46AE267AF56E6FD5EC9E86CABC375A3B`];
const DO514 = ["Siting Council, docket 514", "https://portal.ct.gov/CSC/1_Applications-and-Other-Pending-Matters/Applications/4_DocketNos500s/Docket-No-514"];
const PUTNAM = {
  question: "It has a buyer and an approval. Why has it not been built since 2023?",
  tracks: [{ name: "New project", note: "The build deadline moved to September 1, 2028.", events: [
    done("Jul 30, 2021", "Power contract won", "Eversource picks the project in the state's shared solar program.", PUTNAM_SITE),
    done("Nov 18, 2021", "Contract signed", "The developer signs with Eversource. State utility regulators approved the contract.", PUTNAM_SITE),
    done("Mar 8, 2023", "Filed with the state", "Glenvale applies for 4 MW at 56 River Road (docket 514).", DO514),
    done("Aug 31, 2023", "Approved", "The state approves the project. The certificate is dated September 1, 2023.", council("Putnam")),
    moved("Jun 24, 2026", "Build deadline extended", "Glenvale says it will not be operating before its approval expires. The state gives it until September 1, 2028.", PUTNAM_EXT),
    latest("4 MW of solar. Approvals pending, not under construction."),
    gap("No date", "Construction", "The developer's page says building should start in 2026. No start was found.", PUTNAM_SITE),
    opening("May 2027"),
    next("Sep 1, 2028", "Build deadline", "The state approval ends here unless it is extended again.", PUTNAM_EXT),
  ] }],
  good: [
    fact("It has a buyer", "Eversource agreed to buy the power under a contract signed in 2021.", PUTNAM_SITE),
    fact("State approval is in hand", "The approval runs to September 1, 2028.", PUTNAM_EXT),
    fact("Simple grid link", "It connects to an existing Eversource line, with no new transmission line.", PUTNAM_SITE),
  ],
  bad: [
    fact("Five years since the contract", "The contract is from 2021 and nothing is built. Check whether the price still covers today's costs.", PUTNAM_SITE),
    reading("May 2027 looks tight", "EIA did not list it as under construction in October 2026.", EIA),
    fact("Farm and timber land", "The land is used for seed corn and timber.", PUTNAM_SITE),
    unchecked("Contract deadline", "We did not find the date by which the Eversource contract needs the project to run."),
  ],
};

const PE1685 = ["Siting Council ruling and staff report, January 2026", `${PETITIONS}pe1685/decision/pe1685_dcltr_012326_a.pdf?rev=8a6f26ef8d18456eb33258b450fe1f70&hash=96FAF129229C6DB5BE37793091A0F86C`];
const PE1685B = ["Siting Council letter, June 22, 2026", `${PETITIONS}pe1685/proceduralcorrespondence/pe1685_ackltr---conditions_062226_a.pdf?rev=58d0c5d92cfb4a8ba98fa35b82aae21c&hash=08A31813BEDA63A44F8BF97BD8E141CD`];
const WILLINGTON = {
  question: "Did the grid agreement get signed before building started?",
  tracks: [{ name: "New project", note: "Filed August 2025, building planned from June 2026.", events: [
    done("Jul 18, 2024", "Grid request filed", "The developer asks Eversource for a grid connection.", PE1685),
    done("Aug 1, 2025", "Filed with the state", "Petition 1685 asks to build just under 2 MW off Lohse Road.", PE1685),
    done("Jan 22, 2026", "Approved", "The state finds no substantial harm to the environment and approves it, with conditions.", PE1685),
    done("Jun 22, 2026", "Conditions met", "The state accepts the stormwater permit, final site plan and rack design. The developer planned to start building around June 29.", PE1685B),
    latest("2 MW of solar, under construction, half built or less. Owner: NJR Clean Energy Ventures."),
    gap("No date", "Grid agreement", "In January 2026 the request was still under review. No signed agreement was found.", PE1685),
    opening("May 2027"),
  ] }],
  good: [
    fact("20-year buyer", "Eversource buys the power, capacity and credits under a 20-year state program contract.", PE1685),
    fact("No comments from neighbors or the town", "The state record shows none.", PE1685),
    fact("Being built", "EIA lists it as under construction, and the permits needed to start were accepted.", PE1685B),
  ],
  bad: [
    fact("Grid approval was still open", "Eversource and the grid operator were still reviewing it when the state approved it.", PE1685),
    fact("Trees will be cleared", "About 5 acres of forest, including 0.8 acre of core forest.", PE1685),
    fact("Homes are close", "The nearest home is about 125 feet from the fence.", PE1685),
    roughPin,
  ],
};

const PE1687 = ["Siting Council ruling and staff report, February 2026", `${PETITIONS}pe1687/decision/pe1687_dcltr_020626_a.pdf?rev=3194e7111b6c4f7d9df86dc9aa8e8f4f&hash=F91675CC9E176D28F3D5577ECF3F364F`];
const PLAINFIELD = {
  question: "Can it open by July 15, 2027, the date in its power contract?",
  tracks: [{ name: "New project", note: "Two months lie between the stated opening and the contract date.", events: [
    done("May 6, 2024", "Power contract won", "The project gets a 20-year contract in the state's shared solar program.", PE1687),
    done("Jul 22, 2024", "Grid study finished", "Eversource completes its impact study.", PE1687),
    done("May 15, 2025", "Grid agreement signed", "The connection agreement is signed. The regional grid operator still had to review it.", PE1687),
    done("Aug 15, 2025", "Filed with the state", "Petition 1687 asks to build 4 MW at 0 Exley Road.", PE1687),
    done("Feb 5, 2026", "Approved", "The state approves the project, with conditions.", PE1687),
    latest("4 MW of solar, under construction, half built or less. Owner: NJR Clean Energy Ventures."),
    opening("May 2027"),
    next("Jul 15, 2027", "Contract date", "The power contract gives this as the in-service date.", PE1687),
  ] }],
  good: [
    fact("Contract, grid and permit are done", "It has a 20-year buyer, a signed grid agreement and state approval.", PE1687),
    fact("Known cost", "The state report gives $9 to $10 million.", PE1687),
    fact("Farm use continues", "Sheep grazing is planned, and the state farm department found no material effect on prime farmland.", PE1687),
  ],
  bad: [
    fact("Only two months of slack", "Stated opening is May 2027. The contract date is July 15, 2027.", PE1687),
    fact("The local line needs work", "About 0.9 mile of line must be upgraded to three-phase.", PE1687),
    fact("Protected species may be here", "The state lists five plant and nine animal species that may occur at the site.", PE1687),
    roughPin,
  ],
};

const PE1682 = ["Siting Council ruling and staff report, January 2026", `${PETITIONS}pe1682/finaldecision/pe1682_dcltr_010926_a.pdf?rev=4f6b4ba60e484103bc5e62fe48aebf5f&hash=5D46E2BFC94979713BDC74B0E2AF2C96`];
const GROTON = {
  question: "Will Eversource finish the line and pole work before July 2027?",
  tracks: [{ name: "New project", note: "Solar on a closed town landfill.", events: [
    done("Jul 25, 2025", "Filed with the state", "Petition 1682 asks to build 4.975 MW on the former Groton Landfill, 685 Flanders Road.", PE1682),
    done("Sep 22, 2025", "Farmland cleared", "The state farm department finds no material effect on prime farmland.", PE1682),
    done("Jan 8, 2026", "Approved", "The state approves the project. It must be built within three years of the mailed decision.", PE1682),
    latest("5 MW of solar, under construction, half built or less. Owner: NJR Clean Energy Ventures."),
    gap("No date", "Grid agreement", "It was expected in January 2026. No signed copy was found.", PE1682),
    opening("Jul 2027"),
  ] }],
  good: [
    fact("Land with few other uses", "It sits on a capped landfill that the town owns and leases out for 20 years, with three five-year options.", PE1682),
    fact("20-year buyer", "Eversource buys the output through the state's shared solar program.", PE1682),
    fact("Quiet approval", "The state record shows no comments from neighbors or the town.", PE1682),
  ],
  bad: [
    fact("Large grid upgrades", "About 13,450 feet of cable and 48 poles must be replaced, plus other equipment.", PE1682),
    fact("High cost for the size", "$14 to $15 million for about 5 MW, including grid work.", PE1682),
    fact("The landfill cap must stay intact", "Panels sit on weights to protect the cap, and the stormwater system must keep working.", PE1682),
    roughPin,
  ],
};

const HUSKY = ["Siting Council decision, docket 550, October 30, 2026", `${CSC}1_dockets-medialibrary/1_media_do500_600/do550/decision/do550_decisiondocuments_a.pdf?rev=55bf0bb3f7a04f2a8bc42d86707c2217&hash=794241C61D04F238175D6403FA18E31A`];
const HEDGE_MOTION = ["Pure Hedge motion, May 28, 2026", `${CSC}1_dockets-medialibrary/1_media_do500_600/do550/sterling-property-llc-and-pure-hedge-llc-submissions/do550--motion-to-delay.pdf?rev=a8f577e8c7ac414aa6cfdb91be4177f3&hash=DBE4DBE7E0C502D6CD67C0AA388E0F0D`];
const TIRES = ["Connecticut DEEP scrap tire page, search preview only", "https://portal.ct.gov/deep/reduce-reuse-recycle/recycling-and-disposal-of-scrap-tires"];
const REENERGY = ["WBJ bulletin, January 2011, search preview only", "https://www.wasteinfo.com/news/wbj20110118F.htm"];
const PURE_HEDGE = {
  question: "EIA says it is being built. Where is the state approval, and who holds the grid rights?",
  tracks: [
    { name: "New project", note: "A rival project wanted the same power line. The state denied it in October 2026.", events: [
      gap("No date", "Announced", "No announcement was found."),
      done("May 22, 2026", "Joins a rival's case", "Pure Hedge and Sterling Property ask to join the case of Husky Solar, a 50 MW project that wants to use the same 115 kV line.", HUSKY),
      done("May 28, 2026", "Claims the line", "Pure Hedge says it still has an interest in the 115 kV line built for the old tire plant. The rival says those grid rights are gone.", HEDGE_MOTION),
      done("Aug 10, 2026", "Leaves the case", "Both companies withdraw. No reason was found.", HUSKY),
      latest("70 MW of solar and a 20 MW battery, under construction, half built or less."),
      done("Oct 30, 2026", "Rival denied", "The state denies Husky Solar because of forest, farmland, wetland and vernal pool impacts.", HUSKY),
      gap("No date", "State approval", "The state's full list for Sterling shows no filing for this project.", council("Sterling")),
      gap("No date", "Grid agreement", "No signed agreement was found."),
      opening("Oct 2027"),
    ] },
    { name: "Old tire plant", note: "The old plant is closed. EIA uses its plant number for the new project.", events: [
      done("1991", "Plant opens", "A power plant that burns waste tires opens in Sterling. The state gives its size as 26.6 MW. The year comes from a search preview.", REENERGY),
      done("Jan 2011", "Sold", "ReEnergy buys the plant.", REENERGY),
      moved("Oct 2013", "Closed", "The state says the tire plant closed.", TIRES),
      gap("No date", "Site sold", "No record was found of how the land or the grid link passed to Pure Hedge."),
    ] },
  ],
  good: [
    fact("A power line with room", "The 115 kV line is rated at 80 MVA and has no demand on it today.", HUSKY),
    fact("The rival was turned down", "Husky Solar would have used about 80 percent of that line. It has no approval now.", HUSKY),
  ],
  bad: [
    fact("No state approval found", "EIA says it is under construction, but no filing is on the state's Sterling list. Ask for the approval first.", council("Sterling")),
    fact("Grid rights are disputed", "The rival argued that the old plant's grid rights ended when it retired, and that a new plant must apply again.", HEDGE_MOTION),
    reading("It may not fit the line", "70 MW of solar plus 20 MW of battery is more than the line's 80 MVA rating if both run at full output.", HUSKY),
    reading("The state just refused a solar project nearby", "Forest, farmland and wetlands decided that case. Expect the same questions here.", HUSKY),
    unchecked("Soil at the old plant", "The site burned tires for years. No soil study was found."),
  ],
};

const PE1708 = ["Developer's answers, petition 1708, July 20, 2026", `${CSC}3_petitions-medialibrary/petitions_medialibrary/mediapetitionnos1701-1800/pe1708/petitionersubmissions/pe1708---responses-to-council-interrogatories_072026.pdf?rev=e375e97356744048b536fb20931bbf7b`];
const AIRPORT = {
  question: "Is this the 3 MW parking lot project the state approved, or a different one?",
  tracks: [{ name: "New project", note: "The match between EIA's record and the state's record is our reading.", events: [
    done("Jul 7, 2025", "Power contract approved", "Regulators approve a 20-year Eversource contract for Windsor Locks Solar One. It must run within three years.", PE1708),
    done("Apr 17, 2026", "Filed with the state", "Petition 1708 asks to build 3 MW of solar canopies over Bradley Airport parking lot 5C.", PE1708),
    done("May 29, 2026", "Aviation check passed", "The FAA has no objection to the canopies.", PE1708),
    done("Aug 6, 2026", "Approved", "The state approves the 3 MW project.", council("Windsor Locks")),
    latest("4 MW of solar. Planned, approvals not started. Owner: CAA CT Solar One, LLC."),
    gap("No date", "Construction", "No construction start was found."),
    opening("Dec 2027"),
    next("Jul 2028", "Contract deadline", "Three years after the contract was approved.", PE1708),
  ] }],
  good: [
    fact("Uses a parking lot", "The canopies go over existing parking, so no farmland or forest is needed.", PE1708),
    fact("20-year buyer", "Eversource takes the full output under a state program contract.", PE1708),
    fact("No comments received", "The developer had none between filing and July 20, 2026.", PE1708),
  ],
  bad: [
    unsure("Two records, maybe one project", "EIA says 4 MW with approvals not started. The state approved 3 MW under another company name. The place and developer code point to one project.", council("Windsor Locks")),
    fact("High cost for the size", "$13 to $14 million for 3 MW.", PE1708),
    unchecked("Airport lease", "The land belongs to the airport authority. We did not read the lease."),
  ],
};

const GRANBY = ["Town of Granby, Broadleaf page", "https://www.granby-ct.gov/507/Broadleaf-Proposed-Solar-Facility-Inform"];
const DESRI = ["Developer's slides, March 18, 2024", "https://www.granby-ct.gov/DocumentCenter/View/1227/Broadleaf-31824-Presentation-DESRI_Broadleaf-Solar_Granby-BoS-Meeting-18MAR24_FINALrev1"];
const PATCH = ["Patch, June 10, 2026", "https://patch.com/connecticut/granby-eastgranby/100-megawatt-solar-plan-eyed-granby-east-granby"];
const DRUMMER25 = ["Granby Drummer, June 28, 2025", "https://granbydrummer.com/2025/06/broadleaf-solar-update/"];
const DRUMMER26 = ["Granby Drummer, June 27, 2026", "https://granbydrummer.com/2026/06/granby-board-of-selectmen-highlights-16/"];
const AGAINST = ["Fight the Granby Solar Farm, an opposition site", "https://fightgranbysolarfarm.com/"];
const PENDING = ["Siting Council, pending matters", "https://portal.ct.gov/csc/1_applications-and-other-pending-matters/pending-matters"];
const BROADLEAF = {
  question: "Has it filed with the state yet? The filing date has slipped at least twice.",
  tracks: [{ name: "New project", note: "The stated opening moved from December 2026 to April 2028.", events: [
    done("Oct 2021", "Grid request filed", "The developer, DESRI, asks to connect to the grid.", DESRI),
    done("Feb 2024", "Grid study finished", "The regional grid operator gives a final cost and schedule for the upgrades needed.", DESRI),
    done("Mar 18, 2024", "Shown to the town", "DESRI presents 100 MW in Granby and East Granby. It plans to file with the state in late 2024 and open in December 2026.", DESRI),
    moved("Jun 2025", "Filing moves to end of 2025", "The project says it may file with the state by the end of 2025.", DRUMMER25),
    moved("May 2026", "Filing moves to July 2026", "The town posts a draft application. The filing is now expected around July 1, 2026.", PATCH),
    latest("200 MW of solar. Approvals pending, not under construction."),
    gap("No date", "Filed with the state", "No Broadleaf filing was found on the state's list of open cases. The page has no date.", PENDING),
    gap("No date", "Power buyer", "No contract for the power was found."),
    next("Spring 2027", "Construction", "The draft application expects this if approval comes in early 2027.", PATCH),
    opening("Apr 2028"),
  ] }],
  good: [
    fact("A strong grid link", "The plan connects to Eversource's 345 kV line between North Bloomfield and Agawam.", DESRI),
    fact("The grid study is done", "The developer says it got the final report in February 2024.", DESRI),
    fact("Used land", "Most of the site is a former plant nursery.", DRUMMER26),
  ],
  bad: [
    fact("The size does not match", "EIA lists 200 MW of solar. The town's documents say 100 MW.", PATCH),
    unsure("There may be a battery too", "Opponents say grid records show 100 MW of solar and 100 MW of battery. We could not check this.", AGAINST),
    fact("It keeps moving", "State filing slipped from late 2024 to mid 2026, and opening from December 2026 to April 2028.", DESRI),
    fact("Organized opposition", "A local group asks both towns to oppose it, citing soil contamination, fire and stormwater.", AGAINST),
    reading("Large solar was just refused", "In October 2026 the state denied a 50 MW project in Sterling over forest, farmland and wetlands.", HUSKY),
  ],
};

const SPRB = ["State Properties Review Board minutes, April 25, 2024", "https://portal.ct.gov/das/-/media/das/state-properties-review-board/agendas-and-meetings/2024/2024-04-25mapp.pdf?rev=91107edabcc54f1dac252842561444f7"];
const KCE_ISO = ["ISO New England, 2021, search preview only", "https://www.iso-ne.com/static-assets/documents/2021/01/killingly_battery_storage_generator_and_substation_i_3_9_kce_21_g01.pdf"];
const KCE = {
  question: "Does the developer still control the land? Its option ran only to August 10, 2026.",
  tracks: [{ name: "New project", note: "An early plan was larger and sooner. The match is not confirmed.", events: [
    done("Jan 2021", "200 MW proposed", "Key Capture Energy proposes a 200 MW battery in Putnam, open by May 2024. It is probably the same site, but that is not confirmed.", KCE_ISO),
    done("Aug 10, 2022", "Land option signed", "The company gets an option to buy 18.9 acres at 253 Park Road, good until August 10, 2026.", SPRB),
    done("Sep 11, 2023", "Power line easement", "The state approves an $11,000 easement for overhead lines across state land.", SPRB),
    done("Apr 25, 2024", "Easement widened", "The board takes up a new version that adds communication lines.", SPRB),
    moved("Aug 10, 2026", "Land option ends", "The option's end date passes. No purchase or extension was found.", SPRB),
    latest("45 MW battery. Planned, approvals not started."),
    gap("No date", "State approval", "The state's full list for Putnam shows no filing for this project.", council("Putnam")),
    gap("No date", "Grid agreement", "No signed agreement was found."),
    opening("Apr 2031"),
  ] }],
  good: [
    fact("Right to cross state land", "The easement covers 43,300 square feet for lines to the site.", SPRB),
    fact("Industrial land", "The parcel is vacant and zoned industrial in both Putnam and Killingly.", SPRB),
    reading("Time to fix problems", "The stated opening is more than four years away."),
  ],
  bad: [
    fact("Land control is unclear", "The option ended in August 2026. Ask for the deed or a new option.", SPRB),
    unsure("The plan shrank", "It may have gone from 200 MW in 2024 to 45 MW in 2031.", KCE_ISO),
    fact("A sister project was dropped", "The same developer gave up its approved 4.99 MW battery in Granby on November 5, 2025.", council("Granby")),
    unchecked("Fire safety and neighbors", "No fire plan or town meeting record was found."),
  ],
};

// Old plants: FirstLight's hydro stations
const SALE = ["PSP Investments, November 2, 2026", "https://www.prnewswire.com/news-releases/psp-investments-completes-sale-of-firstlights-us-portfolio-and-appoints-patrick-gut-ceo-of-caelo-energy-302926612.html"];
const SHORE = ["Federal Register, March 31, 2026", "https://www.govinfo.gov/content/pkg/FR-2026-03-31/pdf/2026-06180.pdf"];
const reform = (name, slug) => [`Hydropower Reform Coalition, ${name}`, `https://hydroreform.org/hydro-project/${slug}-p-2576/`];
const sold = done("Nov 2, 2026", "Owner sold", "PSP Investments finishes selling FirstLight's US plants to Hull Street Energy.", SALE);
const newOwner = reading("New owner, new plans", "Hull Street Energy took over in November 2026. A new owner often reviews every plant. Ask what it plans here.", SALE);
const noStudy = unchecked("Dam safety and repairs", "No inspection report or repair budget was found for this dam.");
// Five stations share one federal license.
const housatonic = ({ name, slug, question, opened, mw, extra = [], good = [], bad = [] }) => {
  const license = reform(name, slug);
  return {
    question,
    tracks: [{ name: "Old plant", note: "One federal license covers this and four other stations on the Housatonic.", events: [
      ...opened,
      done("Jun 2004", "License renewed", "The federal government issues a 40-year license.", license),
      ...extra,
      done("Mar 27, 2025", "Shoreline plan filed", "The owner asks to update the rules for the shoreline. It adds to the filing on March 17, 2026.", SHORE),
      running(mw), sold,
      gap("No date", "Shoreline decision", "No federal decision on the new plan was found."),
      next("May 27, 2044", "License ends", "The owner needs a new license to keep running after this date.", license),
    ] }],
    good: [
      fact("Licensed until 2044", "The federal license has more than 17 years left.", license),
      ...good,
      newOwner,
    ],
    bad: [
      ...bad,
      fact("Shoreline rules are changing", "An update has been before the federal regulator since March 2025. It can affect docks and land by the water.", SHORE),
      noStudy,
    ],
  };
};
const ASCE = ["American Society of Civil Engineers", "https://www.asce.org/about-civil-engineering/history-and-heritage/historic-landmarks/rocky-river-pumped-storage-hydraulic-plant"];
const FL_ROCKY = ["FirstLight, Rocky River", "https://firstlight.energy/?p=354"];
const DRAWDOWN = ["FirstLight notice, search preview only", "https://firstlight.energy/?p=91275"];
const ROCKY_RIVER = housatonic({
  name: "Rocky River", slug: "rocky-river", mw: 31,
  question: "What would it cost to keep a pumped storage plant from 1928 running to 2044?",
  opened: [done("1928", "First units open", "Two units, 27.5 MW. The station pumps water up to Candlewood Lake and lets it down to make power.", EIA), done("1929", "Third unit opens", "3.5 MW more. Engineers call it the first major pumped storage project in the United States.", ASCE)],
  good: [fact("It already stores energy", "FirstLight calls it the state's largest energy storage plant.", FL_ROCKY)],
  bad: [
    unsure("Lake level work", "A January 2026 notice says Candlewood Lake would be drawn down up to 4 feet more than normal. We saw only a preview.", DRAWDOWN),
    fact("Sizes differ", "EIA lists 31 MW. FirstLight says 29 MW.", FL_ROCKY),
  ],
});
const BULLS_BRIDGE = housatonic({
  name: "Bulls Bridge", slug: "bulls-bridge", mw: 7.2,
  question: "Six units date from 1903. Which parts have been replaced?",
  opened: [done("1903", "Plant opens", "Six units, 7.2 MW in total.", EIA)],
  bad: [fact("The oldest plant on this list", "EIA dates all six units to 1903.", EIA)],
});
const FALLS_VILLAGE = housatonic({
  name: "Falls Village", slug: "falls-village", mw: 9,
  question: "Three units date from 1914. Which parts have been replaced?",
  opened: [done("1914", "Plant opens", "Three units, 9 MW in total.", EIA)],
  bad: [fact("Output follows the river", "It is a run-of-river plant, so it cannot save much water for later.", reform("Falls Village", "falls-village"))],
});
const SHEPAUG = housatonic({
  name: "Shepaug", slug: "shepaug", mw: 37.2,
  question: "All the output comes from one unit. What happens when it fails?",
  opened: [done("1955", "Plant opens", "One unit, 37.2 MW.", EIA)],
  good: [fact("The largest of the five", "37.2 MW is more than any other station on this license.", EIA)],
  bad: [fact("One unit", "All 37.2 MW comes from a single unit from 1955, so one fault stops the plant.", EIA)],
});
const ROUTE34 = ["Connecticut DOT, 2018, search preview only", "https://portal.ct.gov/DOT/Construction-News-from-the-Connecticut-Department-of-Transportation/2018/Replacement-of-Bridge-01843-Route-34-over-Stevenson-Dam-and-the-Housatonic-River-in-Monroe-and-Oxfor"];
const STEVENSON = housatonic({
  name: "Stevenson", slug: "stevenson", mw: 30.5,
  question: "What happens to the dam when the state replaces the road bridge on top of it?",
  opened: [done("1919", "Plant opens", "Three units, 22.5 MW.", EIA), done("1936", "Fourth unit opens", "8 MW more.", EIA)],
  extra: [done("2018", "Bridge project announced", "The state proposes replacing the Route 34 bridge, which sits on the dam. Building was planned from spring 2024. We saw only a preview.", ROUTE34)],
  bad: [unsure("Route 34 crosses the dam", "The state planned a new bridge from spring 2024. We found no record that work began.", ROUTE34)],
});

const SCOTLAND_LICENSE = ["Van Ness Feldman newsletter, December 2013", "https://www.vnf.com/getpdf.aspx?show=1375"];
const SCOTLAND_FISH = ["FirstLight, Scotland Dam", "https://firstlight.energy/stewardship/scotland-hydroelectric-recreation-ferc-hydro-project-no-2662/"];
const SCOTLAND_CHANGE = ["Federal filing, 2015, search preview only", "https://www.regulations.gov/document/FERC-2015-1314-0001"];
const SCOTLAND = {
  question: "Does one 2 MW unit earn enough to pay for the license conditions?",
  tracks: [{ name: "Old plant", note: "It has its own federal license, number 2662.", events: [
    done("1937", "Plant opens", "One unit, 2 MW, on the Shetucket River.", EIA),
    done("Nov 21, 2013", "License renewed", "FirstLight wins a new 40-year license. The regulator rejects a rival bid from the City of Norwich.", SCOTLAND_LICENSE),
    moved("2015", "Extra turbine dropped", "FirstLight says adding a 1 MW low-flow turbine no longer makes economic sense.", SCOTLAND_CHANGE),
    done("2018", "Fish lift installed", "A lift now carries fish up and down past the dam.", SCOTLAND_FISH),
    running(2), sold, noClosing,
    next("Nov 2053", "License ends", "Forty years after the license was issued.", SCOTLAND_LICENSE),
  ] }],
  good: [
    fact("Long license", "It runs to 2053.", SCOTLAND_LICENSE),
    fact("Fish passage is built", "Many old dams still have to pay for this. Here it was installed in 2018.", SCOTLAND_FISH),
    newOwner,
  ],
  bad: [
    fact("Growth did not pay before", "The owner dropped a second turbine in 2015.", SCOTLAND_CHANGE),
    fact("One small unit", "All 2 MW comes from a unit from 1937.", EIA),
    noStudy,
  ],
};
const TAFT_FL = ["FirstLight, Taftville", "https://firstlight.energy/energy/taftville-generating-station/"];
const TAFT_EPA = ["EPA permit CT0030815, search preview only", "https://www.epa.gov/system/files/documents/2025-06/finalct0030815permit-2024.pdf"];
const TAFTVILLE = {
  question: "Five small units, the oldest from 1906. Which ones earn their upkeep?",
  tracks: [{ name: "Old plant", note: "A small plant on the Shetucket River in Norwich.", events: [
    done("1906", "Plant opens", "Two of today's units date from this year, 0.6 MW.", EIA),
    done("1926", "Third unit opens", "0.4 MW.", EIA),
    done("1949", "Two more units", "0.6 MW.", EIA),
    done("Nov 20, 2024", "Water permit issued", "A federal permit covers water that leaks or drains from the turbines into the river.", TAFT_EPA),
    running(1.6), sold, noClosing,
  ] }],
  good: [
    fact("Counts as renewable", "FirstLight says it is a Class I renewable plant, the state's top group for renewable credits.", TAFT_FL),
    newOwner,
  ],
  bad: [
    fact("Small and old", "Five units make 1.6 MW in total.", EIA),
    unchecked("Federal license", "We did not confirm which federal license or exemption covers this dam, or when it ends."),
    noStudy,
  ],
};
const PE1654 = ["Siting Council ruling and staff report, August 2025", `${PETITIONS}pe1654/decision/pe1654_dcltr_080825_a.pdf?rev=d4931eafb650471ba6ac855cad35a758&hash=B391795D57456881176FF4481C47D1EA`];
const TUNNEL_FL = ["FirstLight, Tunnel battery", "https://firstlight.energy/tunnel-battery-energy-storage-system/"];
const TUNNEL_NEWS = ["Energy-Storage.News, search preview only", "https://www.energy-storage.news/firstlight-power-to-replace-connecticut-peaker-plant-with-17mw-battery-energy-storage-system/"];
const TUNNEL = {
  question: "Will the battery be running when its grid duty starts in June 2027?",
  tracks: [
    { name: "New battery", note: "EIA's October 2026 list of planned projects leaves this battery out.", events: [
      done("2022", "Announced", "FirstLight plans to replace the old jet unit with a battery by 2024 or 2025.", TUNNEL_NEWS),
      done("Dec 30, 2024", "Filed with the state", "Petition 1654 asks to build a 16 MW, four-hour battery at 72 Roosevelt Avenue Extension, Preston.", PE1654),
      done("Aug 7, 2025", "Approved", "The state approves the battery. It must be built within three years of the mailed decision.", PE1654),
      moved("Aug 2025", "Opening moved to 2027", "The state report expects completion by July 2027. The first plan was 2024 or 2025.", PE1654),
      gap("No date", "Construction", "Building was expected from spring 2026. No start was found.", PE1654),
      next("Jun 2027", "Grid duty starts", "The battery has a 16 MW obligation to the regional grid for 2027 to 2028.", PE1654),
      next("Jul 2027", "Operating", "Expected completion. It is a plan, not a result.", PE1654),
    ] },
    { name: "Old plant", note: "EIA and the state disagree about the jet unit.", events: [
      done("1919", "Hydro opens", "The first 1 MW unit on the Quinebaug River.", EIA),
      done("1949", "Second hydro unit", "1 MW more.", EIA),
      done("1969", "Jet unit opens", "18.5 MW, burning kerosene.", EIA),
      moved("2023", "Jet unit retired", "The owner and the state both say the jet unit shut in 2023.", PE1654),
      done("Oct 2026", "EIA still lists it", "EIA lists the jet unit as standby. The two hydro units are operating.", EIA),
      sold,
    ] },
  ],
  good: [
    fact("Approved battery site", "The state approved 16 MW with four hours of storage.", PE1654),
    fact("The grid link is there", "It reuses the old jet unit's connection, beside the Tunnel substation.", PE1654),
    fact("Some income is set", "It won a grid capacity obligation for 2027 to 2028.", PE1654),
    newOwner,
  ],
  bad: [
    reading("The dates do not line up", "The grid year starts June 1, 2027. The battery is expected to finish in July.", PE1654),
    fact("Building not confirmed", "We found no record of a construction start.", PE1654),
    fact("Fire crews need training", "Approval requires fire training and an approved emergency plan before it runs. The river is the nearest water supply.", PE1654),
    fact("Cost", "About $31.7 million for 16 MW.", PE1654),
  ],
};

// Old plants: other hydro stations
const RAINBOW_ASK = ["Save the Sound, January 28, 2026", "https://www.savethesound.org/stay-informed/press-releases/press-release-save-the-sound-american-rivers-and-the-farmington-river-watershed-association-seek-ferc-regulation-of-rainbow-dam/"];
const RAINBOW_NEWS = ["Farmington River Watershed Association, May 20, 2026", "https://frwa.org/2026/05/20/rainbow-dam-news/"];
const RAINBOW_FERC = ["Federal Register, January 9, 2026, search preview only", "https://www.federalregister.gov/documents/2026/01/09/2026-00266/farmington-river-power-company-notice-of-pending-jurisdictional-inquiry-and-soliciting-comments"];
const RAINBOW_STATE = ["Testimony to the state legislature, 2025, search preview only", "https://cga.ct.gov/2025/envdata/TMY/2025HB-07174-R000317-Allen,%20Anthony-LIS%20River%20Restoration%20Network-Supports-TMY.PDF"];
const RAINBOW = {
  question: "Will the federal government start to regulate this dam?",
  tracks: [{ name: "Old plant", note: "A federal review is open. It decides which rules apply.", events: [
    done("Dec 1925", "Plant opens", "Two units, 8 MW in total.", EIA),
    done("1970s", "No license needed", "Federal staff find that the dam does not need a license.", RAINBOW_FERC),
    moved("Mar 2023", "Fishway stops", "The state says it will no longer run the fish ladder, which did not work well.", RAINBOW_STATE),
    moved("Nov 2025", "Review requested", "Three river groups ask the federal regulator to look again.", RAINBOW_ASK),
    done("Jan 9, 2026", "Review opens", "The regulator opens case UL26-1 and asks for comments by February 20.", RAINBOW_FERC),
    running(8),
    gap("No date", "Federal decision", "No ruling was found."),
    noClosing,
  ] }],
  good: [
    fact("Still running", "Both units are available a century after they opened.", EIA),
    reading("Rules could become clear", "A federal decision either way would end years of doubt. That helps any buyer set a price.", RAINBOW_NEWS),
  ],
  bad: [
    fact("It may need a federal license", "That could bring fish passage work and new limits.", RAINBOW_NEWS),
    fact("It blocks migrating fish", "River groups say it shuts fish out of 96 percent of the Farmington River's watershed.", RAINBOW_NEWS),
    reading("Removal is being pushed", "The groups' campaign could end in removal instead of upgrades.", RAINBOW_NEWS),
    noStudy,
  ],
};
const LIHI = ["Low Impact Hydropower Institute, certificate 106", "https://lowimpacthydro.org/lihi-certificate-106-greenville-hydroelectric-project-connecticut/"];
const TENTH_STREET = {
  question: "Will the low-impact certificate be renewed in March 2028?",
  tracks: [{ name: "Old plant", note: "Norwich's city utility runs it as part of the Greenville project.", events: [
    done("May 1967", "Plant opens", "One unit, 1.4 MW, on the Shetucket River.", EIA),
    done("1993", "License issued", "The federal license covers this unit and a smaller one on Second Street.", LIHI),
    done("May 28, 2013", "Certified low impact", "An independent institute certifies the project.", LIHI),
    running(1.4), noClosing,
    next("Mar 5, 2028", "Certificate ends", "The current low-impact certificate runs out.", LIHI),
    next("Dec 31, 2043", "License ends", "The city needs a new license to run after this date.", LIHI),
  ] }],
  good: [
    fact("Public owner, long license", "Norwich owns it, and the license runs to the end of 2043.", LIHI),
    fact("Clean record", "The certificate review shows no important compliance problems from 2018 to 2026.", LIHI),
  ],
  bad: [
    fact("Very small", "The whole project makes about 4,825 MWh a year.", LIHI),
    fact("One unit from 1967", "One fault stops all 1.4 MW here.", EIA),
    noStudy,
  ],
};

// Old plants: fuel and nuclear
const ALPHA = ["AlphaGen report to the state, February 20, 2026", `${CSC}forecast/2026/20260220-gen-bridge-annual-load-resource-forecast---f-2025.pdf?rev=9bdecda1e75647ceb6100537469b3b74&hash=07DCF472397E3131D6CF2AB9A3B360AF`];
const ELEVATE = ["Elevate project list, checked December 2026", "https://www.elevateinfra.com/projects"];
const EXITS = ["ISO New England, retirement requests", "https://www.iso-ne.com/static-assets/documents/2020/03/exit-de-list-bids-for-fca.pdf"];
const exits = unsure("Plants are asking to retire", "Owners asked to retire 775 MW in Connecticut from June 2027. The grid operator does not name the plants, so this one may or may not be among them.", EXITS);
const jets = ({ question, opened, mw, extra = [], good = [], bad = [] }) => ({
  question,
  tracks: [{ name: "Old plant", note: "One of four small jet stations with the same owner.", events: [
    ...opened,
    done("Dec 2021", "Sold", "NRG sells its Connecticut plants to Generation Bridge, an ArcLight company.", POWERTECH),
    ...extra,
    done("Feb 20, 2026", "No new units planned", "The owner tells the state it has no new units planned at its sites.", ALPHA),
    running(mw), noClosing,
  ] }],
  good: [
    ...good,
    reading("A grid link that sits idle", "The site has a working connection that is rarely used. A battery could share it. Ask the owner.", ALPHA),
  ],
  bad: [
    fact("It hardly runs", "All four jet stations together made 2,737 MWh in 2025. That is about 15 hours at full output.", ALPHA),
    ...bad,
    fact("Not on the battery list", "The owner's 2024 battery plan names five other Connecticut plants.", PRESS),
    unchecked("Soil and fuel tanks", "The site has burned oil for decades. No soil study was found."),
  ],
});
const BRANFORD = jets({ question: "What keeps a 1967 jet unit open when it runs a few hours a year?", mw: 21.8, opened: [done("Nov 1967", "Plant opens", "One oil unit, 21.8 MW.", EIA)] });
const FRANKLIN = jets({ question: "What keeps a 1968 jet unit open when it runs a few hours a year?", mw: 21.8, opened: [done("Nov 1968", "Plant opens", "One oil unit, 21.8 MW.", EIA)], bad: [fact("Weaker in summer", "The owner lists 15 MW in summer and 21 MW in winter.", ALPHA)] });
const TORRINGTON = jets({ question: "What keeps a 1967 jet unit open when it runs a few hours a year?", mw: 21.8, opened: [done("Nov 1967", "Plant opens", "One oil unit, 21.8 MW.", EIA)] });
const COS_COB = jets({
  question: "Three units are from 1969 and two from 2008. Would they close together?", mw: 115,
  opened: [
    done("1969", "Plant opens", "Three oil units, 75 MW.", EIA),
    done("Jul 26, 2007", "Two units approved", "The state approves two 20 MW units (petition 812).", council("Greenwich")),
    done("Jun 2008", "Two units open", "40 MW more.", EIA),
  ],
  good: [fact("The largest jet station", "115 MW, with 40 MW from 2008.", EIA)],
});
const BIOMASS = council("Montville");
const MONTVILLE = {
  question: "Will the battery replace the old units, or sit beside them?",
  tracks: [
    { name: "New battery", note: "An early plan with no dates.", events: [
      done("Apr 2, 2024", "Named for a battery", "Elevate, also owned by ArcLight, names Montville as one of five Connecticut plants where it is exploring batteries.", PRESS),
      done("Dec 2026", "Early stage", "Elevate lists 600 MWh of storage here, early stage. This is the day we checked, not an event date.", ELEVATE),
      gap("No date", "State approval", "No battery filing was found on the state list for Montville. Part of that list was only checked in summary.", council("Montville")),
      gap("No date", "EIA record", "EIA's list of planned projects does not include it.", EIA),
      gap("No date", "Operating", "No opening date was found."),
    ] },
    { name: "Old plant", note: "It ran almost five times as much in 2025 as in 2024.", events: [
      done("1954", "Unit 5 opens", "75 MW. Main fuel listed today: natural gas.", EIA),
      done("1967", "Two backup units", "5.4 MW, oil.", EIA),
      done("1971", "Unit 6 opens", "414.9 MW, oil. It is the largest unit here.", EIA),
      done("Feb 25, 2010", "Wood fuel approved", "The state approves changing one unit to burn wood, 40 MW (petition 907).", BIOMASS),
      gap("No date", "Wood unit built", "EIA lists no wood unit here, so the plan seems to have been dropped.", EIA),
      done("Dec 2021", "Sold", "NRG sells its Connecticut plants to Generation Bridge, an ArcLight company.", POWERTECH),
      done("2025", "Busiest year in six", "The plant makes 143,616 MWh, up from 29,603 in 2024.", ALPHA),
      done("Oct 2026", "Still available", "EIA lists the two large units as operating and the two small ones as standby.", EIA),
      noClosing,
    ] },
  ],
  good: [
    fact("A battery is on the list", "600 MWh at an early stage.", ELEVATE),
    fact("A large grid link", "The station has about 495 MW of generators connected today.", EIA),
    fact("Same parent company", "ArcLight stands behind both the plant and the battery developer.", PRESS),
  ],
  bad: [
    fact("No dates for the battery", "There is no filing, no EIA record and no opening date.", ELEVATE),
    exits,
    fact("An earlier plan was not built", "The wood project was approved in 2010, and no wood unit is listed.", BIOMASS),
    unchecked("Soil and river", "This is an old oil plant by the Thames River. No soil or flood study was found."),
  ],
};
const NH = council("New Haven");
const PSEG = ["PSEG report to the state, 2022, search preview only", `${CSC}1_dockets-medialibrary/forecasts/forecast2022/generatorreports/20220218-pseg-power-ct-load-filing-to-the-ct-siting-council--2021.pdf?rev=4a0fc28be9b149beba2504382527e918&hash=B91B0DFAF9C30FF2434A36377A37A183`];
const NEW_HAVEN = {
  question: "Is the battery idea from 2024 still alive?",
  tracks: [
    { name: "Battery idea", note: "Named in 2024. It is missing from the developer's list today.", events: [
      done("Apr 2, 2024", "Named for a battery", "Elevate names New Haven Harbor as one of five Connecticut plants where it is exploring batteries.", PRESS),
      moved("Dec 2026", "Not on the list", "Elevate's project page shows Montville and Middletown, but not New Haven. This is the day we checked.", ELEVATE),
      gap("No date", "State approval", "No battery filing was found on the state list. Part of that list was only checked in summary.", NH),
    ] },
    { name: "Old plant", note: "One big unit from 1975 and three quick-start units from 2012.", events: [
      done("Jul 1975", "Unit 1 opens", "460 MW. Main fuel listed today: oil.", EIA),
      done("Jan 7, 2010", "Three units approved", "The state approves three 48.5 MW units. It approves them again on December 16 (petitions 925 and 976).", NH),
      done("Jun 2012", "Three units open", "181.5 MW in total by EIA's count.", EIA),
      done("2022", "Sold", "PSEG sells the plant to Generation Bridge II, an ArcLight company. The month is not confirmed.", PSEG),
      done("2025", "Busiest year in six", "The plant makes 133,812 MWh, up from 56,247 in 2024.", ALPHA),
      running(641.5), noClosing,
    ] },
  ],
  good: [
    fact("It ran more in 2025", "Output more than doubled from 2024 to 2025.", ALPHA),
    fact("Newer units on site", "Three units date from 2012.", EIA),
    reading("Room for a second use", "The big unit runs few hours. A battery could use the same grid link while it waits.", ALPHA),
  ],
  bad: [
    fact("The battery is not listed", "Named in 2024, missing in December 2026. No reason was found.", ELEVATE),
    exits,
    fact("Unit 1 is 51 years old", "It is 460 of the site's 641.5 MW.", EIA),
    unchecked("Soil and flooding", "This is an oil plant on the harbor. No soil or flood study was found."),
  ],
};
const MIRROR_JAN = ["CT Mirror, January 30, 2026", "https://ctmirror.org/2026/01/30/deep-rfp-nuclear-renewable-contracts/"];
const MIRROR_JUN = ["CT Mirror, June 5, 2026", "https://ctmirror.org/2026/06/05/nuclear-merger-nextera-dominion-new-england-power/"];
const HOLD = ["New Project Media", "https://newprojectmedia.com/connecticut-nuclear-plant-eyeing-ppa-extension-as-plans-to-co-locate-with-a-data-center-put-on-hold/"];
const RETIRE = ["Hartford Business Journal, 2026, search preview only", "https://hartfordbusiness.com/article/dominion-warns-millstone-reactor-could-retire-without-new-long-term-contract/"];
const WIKI = ["Wikipedia, Millstone", "https://en.wikipedia.org/wiki/Millstone_Nuclear_Power_Plant"];
const MILLSTONE = {
  question: "Who buys the power after the state contract ends in 2029?",
  tracks: [{ name: "Old plant", note: "The contract ends in 2029. Unit 2's license ends in 2035.", events: [
    done("Dec 1975", "Unit 2 opens", "909.9 MW, nuclear.", EIA),
    done("Apr 1986", "Unit 3 opens", "1,350 MW, nuclear.", EIA),
    done("Jul 21, 1998", "Unit 1 closes", "The oldest reactor shuts for good.", WIKI),
    done("2000", "Sold to Dominion", "Dominion buys units 2 and 3.", WIKI),
    done("Nov 28, 2005", "Licenses extended", "Both units get 20 more years.", WIKI),
    done("2019", "State contract", "Connecticut utilities agree to buy half the output for 10 years at $50 per MWh.", MIRROR_JUN),
    moved("Nov 2025", "Data center on hold", "Dominion says its plan for a data center beside the plant is on hold. The year is our reading of an undated page.", HOLD),
    done("Jan 30, 2026", "State seeks new contracts", "The state asks large carbon-free plants, Millstone included, for new offers.", MIRROR_JAN),
    done("May 2026", "Owner may change", "NextEra announces a plan to buy Dominion for nearly $67 billion.", MIRROR_JUN),
    running("2,259.9"),
    gap("No date", "New contract", "No winner of the 2026 round was found."),
    next("2029", "Contract ends", "The current state contract runs out.", MIRROR_JUN),
    next("Jul 31, 2035", "Unit 2 license ends", "Dominion warned in 2026 that a reactor could retire in 2035 without a new contract.", RETIRE),
    next("Nov 25, 2045", "Unit 3 license ends", "Dominion has said it wants to run the plant to 2065, which needs new approval.", WIKI),
  ] }],
  good: [
    fact("The largest plant in the state", "About 2,260 MW by EIA's count.", EIA),
    fact("The state wants this kind of power", "A 2026 round asks for new contracts with carbon-free plants.", MIRROR_JAN),
    fact("A proven saving", "The state estimates its two nuclear contracts saved customers $400 million over six years.", MIRROR_JUN),
    reading("A site for a large user", "A data center was studied here. The plan is on hold, but the power and grid link remain.", HOLD),
  ],
  bad: [
    fact("Income after 2029 is open", "The contract covers half the output and ends in 2029.", MIRROR_JUN),
    unsure("Unit 2 could close in 2035", "Dominion gave this warning while asking for a new contract. We saw only a preview.", RETIRE),
    fact("The owner may change", "The NextEra deal had not closed when this was reported.", MIRROR_JUN),
    fact("Used fuel stays on site", "The state's list includes a dry storage site for spent fuel at Millstone (docket 265).", council("Waterford")),
  ],
};
const PFIZER_FC = ["CT Public, January 5, 2016", "https://www.ctpublic.org/environment/2016-01-05/pfizer-to-install-fuel-cell-plant-at-groton-facility"];
const CMEEC = ["CMEEC report to the state, 2025, search preview only", `${CSC}1_dockets-medialibrary/forecasts/forecast2025/20250225-cmeec-a.pdf?rev=28411fd7c59f42e69cf29e41cf5a4593&hash=23182E841882C7780E2BAFBCB1C547F7`];
const PFIZER = {
  question: "How much power and steam will the campus need in ten years?",
  tracks: [{ name: "Old plant", note: "It makes power and steam for Pfizer's own campus.", events: [
    done("1952", "First unit opens", "10 MW. It is still listed today.", EIA),
    done("1994", "Second unit opens", "10 MW.", EIA),
    done("Aug 2001", "Third unit opens", "7.5 MW.", EIA),
    done("Feb 28, 2008", "Expansion approved", "The state approves an addition to the power and steam plant (petition 846).", council("Groton")),
    done("Sep 2009", "Gas turbine opens", "10 MW.", EIA),
    done("Mar 3, 2016", "Fuel cell approved", "The state approves a separate 5.6 MW fuel cell on the campus (petition 1214).", council("Groton")),
    done("2017", "Fuel cell running", "A utility report lists 2017 as its first year.", CMEEC),
    running(37.5), noClosing,
  ] }],
  good: [
    fact("The user is on site", "Pfizer owns the plant and uses its power and steam.", council("Groton")),
    fact("A fuel cell adds supply", "Pfizer agreed to buy the fuel cell's power and steam for 20 years.", PFIZER_FC),
  ],
  bad: [
    reading("One customer", "If the campus shrinks, the plant loses its main reason to run.", council("Groton")),
    fact("A unit from 1952", "10 of the 37.5 MW is more than 70 years old.", EIA),
    unchecked("Campus plans", "We did not look up Pfizer's plans for the Groton site."),
  ],
};

const STUDIES = {
  562: MIDDLETOWN,
  69807: WINDSOR_LOCKS, 65710: PUTNAM, 70460: WILLINGTON, 70461: PLAINFIELD, 70437: GROTON, 50736: PURE_HEDGE, 65146: AIRPORT, 68490: BROADLEAF, 66879: KCE,
  539: ROCKY_RIVER, 541: BULLS_BRIDGE, 560: FALLS_VILLAGE, 552: SHEPAUG, 553: STEVENSON, 551: SCOTLAND, 554: TAFTVILLE, 557: TUNNEL, 559: RAINBOW, 583: TENTH_STREET,
  540: BRANFORD, 542: COS_COB, 561: FRANKLIN, 565: TORRINGTON, 546: MONTVILLE, 6156: NEW_HAVEN, 566: MILLSTONE, 54236: PFIZER,
};

const CHECKLIST = {
  Contracts: ["Power purchase agreement", "Purchase or offtake agreement", "Supply or feedstock agreement", "EPC contract", "O&M agreement"],
  Finance: ["Loan agreement", "Intercreditor agreement", "Equity contribution agreement", "Hedging agreement"],
  Security: ["Security agreement", "Pledge agreement", "Direct agreements"],
  Permits: ["Environmental approvals or licenses", "Land-use rights or land lease", "Land use permit", "Air quality permit", "Interconnection agreement", "Construction or building permits", "Grid connection agreement", "LOI to purchase asset"],
  Feasibility: ["Financial model", "FEED", "Independent technical report", "Market studies", "Feasibility study", "Resource assessment", "Environmental and social impact assessment", "Geotechnical and site survey", "Insurance report", "Backup power plan", "Backup fuel supply and storage", "Site access and heavy-haul route", "Rail and port access", "Construction laydown and staging plan"],
  Legal: ["Formation documents", "Shareholders or operating agreement"],
};
