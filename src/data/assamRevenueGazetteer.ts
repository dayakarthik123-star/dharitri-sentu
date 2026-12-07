/**
 * Authoritative Assam Revenue Gazetteer (33 Districts & 152 Sub-Districts / Revenue Circles)
 * Compiled from official LGD State Code 18 (Assam) HQ GeoJSON datasets,
 * Assam Land & Revenue Regulation 1886 (Chapter X Protected Belts/Blocks & 6th Schedule Councils),
 * and NRSC/ASDMA 26-Year Flood Hazard Atlas metrics.
 */

export interface AssamDistrictMeta {
  name: string;
  hq: string;
  stateLgdCode: string;
  censusDtCode: string;
  distLgdCode: number;
  lat: number;
  lng: number;
  sixthScheduleCouncil: string | null;
  hasChapterXBelts: boolean;
  chapterXBeltCirclesSample: string[];
  floodHazardTier: 'Very High' | 'High' | 'Moderate-High' | 'Moderate' | 'Low-Moderate' | 'Low';
  floodHazardSummary: string;
  indicativeCircleRatePerBighaINR: number;
}

export interface AssamRevenueCircleMeta {
  circle: string;
  district: string;
  stateLgdCode: string;
  censusDtCode: string;
  censusSdtCode: string;
  lat: number;
  lng: number;
  isChapterXOrProtectedArea: boolean;
}

export const ASSAM_DISTRICTS_GAZETTEER: AssamDistrictMeta[] = [
  {
    "name": "Baksa",
    "hq": "Mshalpur",
    "stateLgdCode": "18",
    "censusDtCode": "324",
    "distLgdCode": 616,
    "lat": 26.66111,
    "lng": 91.34056,
    "sixthScheduleCouncil": "Bodoland Territorial Region (BTR)",
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Barama",
      "Baska",
      "Goreswar",
      "Jalah",
      "Tamulpur",
      "Tihu (Pt)"
    ],
    "floodHazardTier": "High",
    "floodHazardSummary": "Pagladia-Puthimari piedmont alluvial fan flash-flood belt",
    "indicativeCircleRatePerBighaINR": 310000
  },
  {
    "name": "Barpeta",
    "hq": "Berpeta",
    "stateLgdCode": "18",
    "censusDtCode": "303",
    "distLgdCode": 280,
    "lat": 26.318929,
    "lng": 91.009355,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Barnagar",
      "Bajali",
      "Sarupeta",
      "Jalah (Pt)",
      "Kalgachia"
    ],
    "floodHazardTier": "Very High",
    "floodHazardSummary": "Beki & Manas tributary floodplain; high monsoon inundation frequency",
    "indicativeCircleRatePerBighaINR": 340000
  },
  {
    "name": "Biswanath",
    "hq": "Biswanath",
    "stateLgdCode": "18",
    "censusDtCode": "756",
    "distLgdCode": 705,
    "lat": 26.659389,
    "lng": 93.172798,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Helem",
      "Gohpur",
      "Biswanath"
    ],
    "floodHazardTier": "Moderate",
    "floodHazardSummary": "Borgang & Buroi foothill belt; moderate southern bank exposure",
    "indicativeCircleRatePerBighaINR": 330000
  },
  {
    "name": "Bongaigaon",
    "hq": "Bongaigaon",
    "stateLgdCode": "18",
    "censusDtCode": "319",
    "distLgdCode": 281,
    "lat": 26.477879,
    "lng": 90.556929,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Moderate",
    "floodHazardSummary": "Aie & Champamati valley; southern fringes flood-prone",
    "indicativeCircleRatePerBighaINR": 360000
  },
  {
    "name": "Cachar",
    "hq": "Silchar",
    "stateLgdCode": "18",
    "censusDtCode": "316",
    "distLgdCode": 282,
    "lat": 24.826073,
    "lng": 92.798773,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Moderate",
    "floodHazardSummary": "Barak Valley seasonal waterlogging in low haor pockets",
    "indicativeCircleRatePerBighaINR": 490000
  },
  {
    "name": "Charaideo",
    "hq": "Sonari",
    "stateLgdCode": "18",
    "censusDtCode": "755",
    "distLgdCode": 708,
    "lat": 27.034792,
    "lng": 95.02203,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Moderate",
    "floodHazardSummary": "Upper Brahmaputra alluvial plain; foothills well-drained",
    "indicativeCircleRatePerBighaINR": 350000
  },
  {
    "name": "Chirang",
    "hq": "Kajalgaon",
    "stateLgdCode": "18",
    "censusDtCode": "320",
    "distLgdCode": 612,
    "lat": 26.5225,
    "lng": 90.48306,
    "sixthScheduleCouncil": "Bodoland Territorial Region (BTR)",
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Bijni",
      "Sidli",
      "Bengtol"
    ],
    "floodHazardTier": "Moderate-High",
    "floodHazardSummary": "Aie-Manas piedmont drainage corridor",
    "indicativeCircleRatePerBighaINR": 280000
  },
  {
    "name": "Darrang",
    "hq": "Mangaldai",
    "stateLgdCode": "18",
    "censusDtCode": "325",
    "distLgdCode": 283,
    "lat": 26.437397,
    "lng": 92.031507,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "High",
    "floodHazardSummary": "Mangaldai / Jia Bharali & Brahmaputra north-bank belt",
    "indicativeCircleRatePerBighaINR": 350000
  },
  {
    "name": "Dhemaji",
    "hq": "Dhemaji",
    "stateLgdCode": "18",
    "censusDtCode": "308",
    "distLgdCode": 284,
    "lat": 27.481559,
    "lng": 94.568814,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Dhemaji",
      "Jonai",
      "Sissiborgaon",
      "Gogamukh"
    ],
    "floodHazardTier": "Very High",
    "floodHazardSummary": "Frequent Brahmaputra / Subansiri overbank inundation (>60% floodplain exposure)",
    "indicativeCircleRatePerBighaINR": 260000
  },
  {
    "name": "Dhubri",
    "hq": "Dhubur",
    "stateLgdCode": "18",
    "censusDtCode": "301",
    "distLgdCode": 285,
    "lat": 26.019539,
    "lng": 89.988262,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Chapar",
      "Bilasipara"
    ],
    "floodHazardTier": "High",
    "floodHazardSummary": "Lower Brahmaputra valley wide braided channel floodplain",
    "indicativeCircleRatePerBighaINR": 290000
  },
  {
    "name": "Dibrugarh",
    "hq": "Dibrugarh",
    "stateLgdCode": "18",
    "censusDtCode": "310",
    "distLgdCode": 286,
    "lat": 27.480667,
    "lng": 94.90895,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Tingkhong",
      "Naharkatiya"
    ],
    "floodHazardTier": "Moderate",
    "floodHazardSummary": "Maijan/Rohmari riverbank protection belt; upper tea plateaus elevated",
    "indicativeCircleRatePerBighaINR": 660000
  },
  {
    "name": "Dima Hasao",
    "hq": "Haflong",
    "stateLgdCode": "18",
    "censusDtCode": "315",
    "distLgdCode": 299,
    "lat": 25.168246,
    "lng": 93.012678,
    "sixthScheduleCouncil": "North Cachar Hills Autonomous Council (NCHAC)",
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Low",
    "floodHazardSummary": "Barail hill range topography; landslide check advised over flood risk",
    "indicativeCircleRatePerBighaINR": 240000
  },
  {
    "name": "Goalpara",
    "hq": "Goalpara",
    "stateLgdCode": "18",
    "censusDtCode": "302",
    "distLgdCode": 287,
    "lat": 26.176961,
    "lng": 90.628257,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Dudhnai",
      "Lakhipur",
      "Matia",
      "Rangjuli"
    ],
    "floodHazardTier": "High",
    "floodHazardSummary": "South-bank Brahmaputra floodplains & wetland fringes",
    "indicativeCircleRatePerBighaINR": 300000
  },
  {
    "name": "Golaghat",
    "hq": "Golaghat",
    "stateLgdCode": "18",
    "censusDtCode": "313",
    "distLgdCode": 288,
    "lat": 26.510055,
    "lng": 93.970662,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Moderate-High",
    "floodHazardSummary": "Dhansiri & Kaziranga Brahmaputra flood buffer",
    "indicativeCircleRatePerBighaINR": 450000
  },
  {
    "name": "Hailakandi",
    "hq": "Hailakandi",
    "stateLgdCode": "18",
    "censusDtCode": "318",
    "distLgdCode": 289,
    "lat": 24.684549,
    "lng": 92.564084,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Moderate",
    "floodHazardSummary": "Katakhal & Dhaleswari river valley",
    "indicativeCircleRatePerBighaINR": 310000
  },
  {
    "name": "Hojai",
    "hq": "Hojai",
    "stateLgdCode": "18",
    "censusDtCode": "757",
    "distLgdCode": 709,
    "lat": 25.998336,
    "lng": 92.85851,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Moderate-High",
    "floodHazardSummary": "Kopili & Jamuna tributary basin",
    "indicativeCircleRatePerBighaINR": 340000
  },
  {
    "name": "Jorhat",
    "hq": "Jorhat",
    "stateLgdCode": "18",
    "censusDtCode": "312",
    "distLgdCode": 290,
    "lat": 26.759428,
    "lng": 94.210294,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Low-Moderate",
    "floodHazardSummary": "High tea tablelands safe; northern Nimati riverine fringe flood-prone",
    "indicativeCircleRatePerBighaINR": 520000
  },
  {
    "name": "Kamrup",
    "hq": "Guwahati",
    "stateLgdCode": "18",
    "censusDtCode": "321",
    "distLgdCode": 291,
    "lat": 26.181578,
    "lng": 91.748864,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Boko",
      "Chhaygaon",
      "Palashbari",
      "Chamaria"
    ],
    "floodHazardTier": "Moderate",
    "floodHazardSummary": "North Guwahati elevated hills safe; low bank fringes moderate flood risk",
    "indicativeCircleRatePerBighaINR": 680000
  },
  {
    "name": "Kamrup Metropolitan",
    "hq": "Guwahatti",
    "stateLgdCode": "18",
    "censusDtCode": "322",
    "distLgdCode": 618,
    "lat": 26.18,
    "lng": 91.74972,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Sonapur",
      "Chandrapur"
    ],
    "floodHazardTier": "Low-Moderate",
    "floodHazardSummary": "Urban storm-water drainage pockets; Dispur/Khanapara hills dry",
    "indicativeCircleRatePerBighaINR": 1450000
  },
  {
    "name": "Karbi Anglong",
    "hq": "Diphu",
    "stateLgdCode": "18",
    "censusDtCode": "314",
    "distLgdCode": 292,
    "lat": 25.845379,
    "lng": 93.437828,
    "sixthScheduleCouncil": "Karbi Anglong Autonomous Council (KAAC)",
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Low",
    "floodHazardSummary": "Elevated hill & plateau topography outside main floodplain",
    "indicativeCircleRatePerBighaINR": 250000
  },
  {
    "name": "Karimganj",
    "hq": "Karimganj",
    "stateLgdCode": "18",
    "censusDtCode": "317",
    "distLgdCode": 293,
    "lat": 24.872218,
    "lng": 92.35071,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Moderate",
    "floodHazardSummary": "Kushiyara & Longai wetland floodplain margins",
    "indicativeCircleRatePerBighaINR": 340000
  },
  {
    "name": "Kokrajhar",
    "hq": "Kokrajhar",
    "stateLgdCode": "18",
    "censusDtCode": "300",
    "distLgdCode": 294,
    "lat": 26.403281,
    "lng": 90.270955,
    "sixthScheduleCouncil": "Bodoland Territorial Region (BTR)",
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Gossaigaon",
      "Kokrajhar",
      "Dotoma",
      "Bagribari",
      "Bhowraguri"
    ],
    "floodHazardTier": "Moderate-High",
    "floodHazardSummary": "Sankosh-Gourang river basin seasonal inundation",
    "indicativeCircleRatePerBighaINR": 300000
  },
  {
    "name": "Lakhimpur",
    "hq": "Lakhimpur",
    "stateLgdCode": "18",
    "censusDtCode": "307",
    "distLgdCode": 295,
    "lat": 27.238132,
    "lng": 94.106135,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Bihpuria",
      "Narayanpur",
      "Subansiri (Ghunasuti)",
      "Kadam",
      "North Lakhimpur"
    ],
    "floodHazardTier": "Very High",
    "floodHazardSummary": "High seasonal Subansiri & Ranganadi flood hazard",
    "indicativeCircleRatePerBighaINR": 300000
  },
  {
    "name": "Majuli",
    "hq": "Majuli",
    "stateLgdCode": "18",
    "censusDtCode": "760",
    "distLgdCode": 706,
    "lat": 26.983595,
    "lng": 94.201551,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Very High",
    "floodHazardSummary": "Brahmamputra river island active bank erosion & annual inundation zone",
    "indicativeCircleRatePerBighaINR": 220000
  },
  {
    "name": "Morigaon",
    "hq": "Marigaon",
    "stateLgdCode": "18",
    "censusDtCode": "304",
    "distLgdCode": 296,
    "lat": 26.251881,
    "lng": 92.342721,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Mayong",
      "Morigaon",
      "Bhuragaon"
    ],
    "floodHazardTier": "Very High",
    "floodHazardSummary": "Kopili-Kolong & Brahmaputra low-lying floodplain",
    "indicativeCircleRatePerBighaINR": 330000
  },
  {
    "name": "Nagaon",
    "hq": "Nagaon",
    "stateLgdCode": "18",
    "censusDtCode": "305",
    "distLgdCode": 297,
    "lat": 26.345494,
    "lng": 92.690126,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Moderate-High",
    "floodHazardSummary": "Kolong-Kopili basin seasonal flood pocket",
    "indicativeCircleRatePerBighaINR": 380000
  },
  {
    "name": "Nalbari",
    "hq": "Nalbari",
    "stateLgdCode": "18",
    "censusDtCode": "323",
    "distLgdCode": 298,
    "lat": 26.44714,
    "lng": 91.439827,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Tihu",
      "Barama (Pt)",
      "Ghograpar"
    ],
    "floodHazardTier": "High",
    "floodHazardSummary": "Pagladia & Puthimari flash-flood alluvial basin",
    "indicativeCircleRatePerBighaINR": 410000
  },
  {
    "name": "Sivasagar",
    "hq": "Sibsagar",
    "stateLgdCode": "18",
    "censusDtCode": "311",
    "distLgdCode": 300,
    "lat": 26.984804,
    "lng": 94.636079,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Moderate",
    "floodHazardSummary": "Dikhow & Disang basin; historic tank terraces moderately elevated",
    "indicativeCircleRatePerBighaINR": 420000
  },
  {
    "name": "Sonitpur",
    "hq": "Tezpur",
    "stateLgdCode": "18",
    "censusDtCode": "306",
    "distLgdCode": 301,
    "lat": 26.624724,
    "lng": 92.796267,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Chariduar",
      "Tezpur",
      "Dhekiajuli",
      "Naduar"
    ],
    "floodHazardTier": "Moderate",
    "floodHazardSummary": "Jia Bharali flood corridor; elevated northern terraces safe",
    "indicativeCircleRatePerBighaINR": 460000
  },
  {
    "name": "South Salmara Mancachar",
    "hq": "Hatsingimari",
    "stateLgdCode": "18",
    "censusDtCode": "758",
    "distLgdCode": 707,
    "lat": 25.702559,
    "lng": 89.889217,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": false,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Very High",
    "floodHazardSummary": "Lower Brahmaputra riverbank erosion & sheet flooding",
    "indicativeCircleRatePerBighaINR": 210000
  },
  {
    "name": "Tinsukia",
    "hq": "Tinsukia",
    "stateLgdCode": "18",
    "censusDtCode": "309",
    "distLgdCode": 302,
    "lat": 27.488577,
    "lng": 95.355637,
    "sixthScheduleCouncil": null,
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Sadiya",
      "Doom Dooma",
      "Margherita"
    ],
    "floodHazardTier": "Moderate",
    "floodHazardSummary": "Lohit-Dibru flood fringes; upland industrial corridor dry",
    "indicativeCircleRatePerBighaINR": 540000
  },
  {
    "name": "Udalguri",
    "hq": "Udalguri",
    "stateLgdCode": "18",
    "censusDtCode": "326",
    "distLgdCode": 617,
    "lat": 26.74417,
    "lng": 92.09611,
    "sixthScheduleCouncil": "Bodoland Territorial Region (BTR)",
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [
      "Udalguri",
      "Harisinga",
      "Kalaigaon",
      "Khoirabari",
      "Mazbat"
    ],
    "floodHazardTier": "Moderate-High",
    "floodHazardSummary": "Dhansiri-Nonai piedmont riverine stretch",
    "indicativeCircleRatePerBighaINR": 290000
  },
  {
    "name": "West Karbi Anglong",
    "hq": "Hamren",
    "stateLgdCode": "18",
    "censusDtCode": "759",
    "distLgdCode": 710,
    "lat": 25.85144,
    "lng": 92.588304,
    "sixthScheduleCouncil": "Karbi Anglong Autonomous Council (KAAC)",
    "hasChapterXBelts": true,
    "chapterXBeltCirclesSample": [],
    "floodHazardTier": "Low",
    "floodHazardSummary": "Highland plateau terrain; localized hillslope runoff only",
    "indicativeCircleRatePerBighaINR": 220000
  }
];

export const ASSAM_REVENUE_CIRCLES_GAZETTEER: AssamRevenueCircleMeta[] = [
  {
    "circle": "Baganpara (Pt)",
    "district": "Baksa",
    "stateLgdCode": "18",
    "censusDtCode": "324",
    "censusSdtCode": "02143",
    "lat": 26.645119,
    "lng": 91.444448,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Barama (Pt)",
    "district": "Baksa",
    "stateLgdCode": "18",
    "censusDtCode": "324",
    "censusSdtCode": "02141",
    "lat": 26.513908,
    "lng": 91.334168,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Baska",
    "district": "Baksa",
    "stateLgdCode": "18",
    "censusDtCode": "324",
    "censusSdtCode": "02142",
    "lat": 26.627734,
    "lng": 91.324693,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Goreswar (Pt)",
    "district": "Baksa",
    "stateLgdCode": "18",
    "censusDtCode": "324",
    "censusSdtCode": "02140",
    "lat": 26.530921,
    "lng": 91.724853,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Jalah (Pt)",
    "district": "Baksa",
    "stateLgdCode": "18",
    "censusDtCode": "324",
    "censusSdtCode": "02139",
    "lat": 26.651694,
    "lng": 91.201812,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Tamulpur",
    "district": "Baksa",
    "stateLgdCode": "18",
    "censusDtCode": "324",
    "censusSdtCode": "02144",
    "lat": 26.61597,
    "lng": 91.574842,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Baghbor",
    "district": "Barpeta",
    "stateLgdCode": "18",
    "censusDtCode": "303",
    "censusSdtCode": "02020",
    "lat": 26.21331,
    "lng": 90.857659,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Bajali (Pt)",
    "district": "Barpeta",
    "stateLgdCode": "18",
    "censusDtCode": "303",
    "censusSdtCode": "02024",
    "lat": 26.523465,
    "lng": 91.192237,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Barnagar (Pt)",
    "district": "Barpeta",
    "stateLgdCode": "18",
    "censusDtCode": "303",
    "censusSdtCode": "02018",
    "lat": 26.489738,
    "lng": 90.888472,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Barpeta",
    "district": "Barpeta",
    "stateLgdCode": "18",
    "censusDtCode": "303",
    "censusSdtCode": "02022",
    "lat": 26.329099,
    "lng": 91.007703,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Chenga",
    "district": "Barpeta",
    "stateLgdCode": "18",
    "censusDtCode": "303",
    "censusSdtCode": "02021",
    "lat": 26.278307,
    "lng": 91.15622,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Kalgachia",
    "district": "Barpeta",
    "stateLgdCode": "18",
    "censusDtCode": "303",
    "censusSdtCode": "02019",
    "lat": 26.359289,
    "lng": 90.86938,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Sarthebari",
    "district": "Barpeta",
    "stateLgdCode": "18",
    "censusDtCode": "303",
    "censusSdtCode": "02023",
    "lat": 26.370927,
    "lng": 91.216391,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Sarupeta (Pt)",
    "district": "Barpeta",
    "stateLgdCode": "18",
    "censusDtCode": "303",
    "censusSdtCode": "02025",
    "lat": 26.497151,
    "lng": 91.079293,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Biswanath",
    "district": "Biswanath",
    "stateLgdCode": "18",
    "censusDtCode": "756",
    "censusSdtCode": "02045",
    "lat": 26.659524,
    "lng": 93.167301,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Gohpur",
    "district": "Biswanath",
    "stateLgdCode": "18",
    "censusDtCode": "756",
    "censusSdtCode": "02047",
    "lat": 26.88024,
    "lng": 93.624746,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Helem",
    "district": "Biswanath",
    "stateLgdCode": "18",
    "censusDtCode": "756",
    "censusSdtCode": "02046",
    "lat": 26.842835,
    "lng": 93.475019,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Boitamari",
    "district": "Bongaigaon",
    "stateLgdCode": "18",
    "censusDtCode": "319",
    "censusSdtCode": "02110",
    "lat": 26.341626,
    "lng": 90.503885,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Bongaigaon (Pt)",
    "district": "Bongaigaon",
    "stateLgdCode": "18",
    "censusDtCode": "319",
    "censusSdtCode": "02109",
    "lat": 26.479513,
    "lng": 90.559617,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Srijangram",
    "district": "Bongaigaon",
    "stateLgdCode": "18",
    "censusDtCode": "319",
    "censusSdtCode": "02111",
    "lat": 26.382015,
    "lng": 90.708639,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Katigora",
    "district": "Cachar",
    "stateLgdCode": "18",
    "censusDtCode": "316",
    "censusSdtCode": "02095",
    "lat": 24.880387,
    "lng": 92.568227,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Lakhipur",
    "district": "Cachar",
    "stateLgdCode": "18",
    "censusDtCode": "316",
    "censusSdtCode": "02099",
    "lat": 24.792918,
    "lng": 93.007802,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Silchar",
    "district": "Cachar",
    "stateLgdCode": "18",
    "censusDtCode": "316",
    "censusSdtCode": "02096",
    "lat": 24.825403,
    "lng": 92.787469,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Sonai",
    "district": "Cachar",
    "stateLgdCode": "18",
    "censusDtCode": "316",
    "censusSdtCode": "02098",
    "lat": 24.733172,
    "lng": 92.890843,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Udarbond",
    "district": "Cachar",
    "stateLgdCode": "18",
    "censusDtCode": "316",
    "censusSdtCode": "02097",
    "lat": 24.880873,
    "lng": 92.881454,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Mahmora",
    "district": "Charaideo",
    "stateLgdCode": "18",
    "censusDtCode": "755",
    "censusSdtCode": "02075",
    "lat": 27.064223,
    "lng": 94.832618,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Sonari",
    "district": "Charaideo",
    "stateLgdCode": "18",
    "censusDtCode": "755",
    "censusSdtCode": "02074",
    "lat": 27.031429,
    "lng": 95.018514,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Bengtol",
    "district": "Chirang",
    "stateLgdCode": "18",
    "censusDtCode": "320",
    "censusSdtCode": "02112",
    "lat": 26.819579,
    "lng": 90.416706,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Bijni (Pt)",
    "district": "Chirang",
    "stateLgdCode": "18",
    "censusDtCode": "320",
    "censusSdtCode": "02114",
    "lat": 26.489588,
    "lng": 90.700918,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Sidli (Pt)",
    "district": "Chirang",
    "stateLgdCode": "18",
    "censusDtCode": "320",
    "censusSdtCode": "02113",
    "lat": 26.539836,
    "lng": 90.449054,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Dalgaon (Pt)",
    "district": "Darrang",
    "stateLgdCode": "18",
    "censusDtCode": "325",
    "censusSdtCode": "02149",
    "lat": 26.554492,
    "lng": 92.199582,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Mangaldoi (Pt)",
    "district": "Darrang",
    "stateLgdCode": "18",
    "censusDtCode": "325",
    "censusSdtCode": "02148",
    "lat": 26.440511,
    "lng": 92.033561,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Pathorighat (Pt)",
    "district": "Darrang",
    "stateLgdCode": "18",
    "censusDtCode": "325",
    "censusSdtCode": "02146",
    "lat": 26.451275,
    "lng": 91.884594,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Sipajhar",
    "district": "Darrang",
    "stateLgdCode": "18",
    "censusDtCode": "325",
    "censusSdtCode": "02147",
    "lat": 26.401426,
    "lng": 91.903958,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Dhemaji",
    "district": "Dhemaji",
    "stateLgdCode": "18",
    "censusDtCode": "308",
    "censusSdtCode": "02055",
    "lat": 27.482799,
    "lng": 94.566198,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Gogamukh",
    "district": "Dhemaji",
    "stateLgdCode": "18",
    "censusDtCode": "308",
    "censusSdtCode": "02058",
    "lat": 27.411701,
    "lng": 94.328255,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Jonai",
    "district": "Dhemaji",
    "stateLgdCode": "18",
    "censusDtCode": "308",
    "censusSdtCode": "02057",
    "lat": 27.82385,
    "lng": 95.227343,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Sissibargaon",
    "district": "Dhemaji",
    "stateLgdCode": "18",
    "censusDtCode": "308",
    "censusSdtCode": "02056",
    "lat": 27.529307,
    "lng": 94.677489,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Agamoni",
    "district": "Dhubri",
    "stateLgdCode": "18",
    "censusDtCode": "301",
    "censusSdtCode": "02006",
    "lat": 26.204348,
    "lng": 89.779662,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Bagribari (Pt)",
    "district": "Dhubri",
    "stateLgdCode": "18",
    "censusDtCode": "301",
    "censusSdtCode": "02005",
    "lat": 26.201814,
    "lng": 90.144027,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Bilasipara (Pt)",
    "district": "Dhubri",
    "stateLgdCode": "18",
    "censusDtCode": "301",
    "censusSdtCode": "02009",
    "lat": 26.226248,
    "lng": 90.233123,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Chapar (Pt)",
    "district": "Dhubri",
    "stateLgdCode": "18",
    "censusDtCode": "301",
    "censusSdtCode": "02010",
    "lat": 26.275213,
    "lng": 90.443001,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Dhubri (Pt)",
    "district": "Dhubri",
    "stateLgdCode": "18",
    "censusDtCode": "301",
    "censusSdtCode": "02008",
    "lat": 26.018659,
    "lng": 89.9851,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Golokganj (Pt)",
    "district": "Dhubri",
    "stateLgdCode": "18",
    "censusDtCode": "301",
    "censusSdtCode": "02007",
    "lat": 26.106869,
    "lng": 89.844164,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Chabua",
    "district": "Dibrugarh",
    "stateLgdCode": "18",
    "censusDtCode": "310",
    "censusSdtCode": "02065",
    "lat": 27.474276,
    "lng": 95.173047,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Dibrugarh East",
    "district": "Dibrugarh",
    "stateLgdCode": "18",
    "censusDtCode": "310",
    "censusSdtCode": "02064",
    "lat": 27.48481,
    "lng": 94.910514,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Dibrugarh West",
    "district": "Dibrugarh",
    "stateLgdCode": "18",
    "censusDtCode": "310",
    "censusSdtCode": "02063",
    "lat": 27.374103,
    "lng": 94.861311,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Moran",
    "district": "Dibrugarh",
    "stateLgdCode": "18",
    "censusDtCode": "310",
    "censusSdtCode": "02067",
    "lat": 27.184553,
    "lng": 94.913804,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Naharkatiya",
    "district": "Dibrugarh",
    "stateLgdCode": "18",
    "censusDtCode": "310",
    "censusSdtCode": "02069",
    "lat": 27.287067,
    "lng": 95.321267,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Tengakhat",
    "district": "Dibrugarh",
    "stateLgdCode": "18",
    "censusDtCode": "310",
    "censusSdtCode": "02066",
    "lat": 27.385653,
    "lng": 95.177972,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Tingkhong",
    "district": "Dibrugarh",
    "stateLgdCode": "18",
    "censusDtCode": "310",
    "censusSdtCode": "02068",
    "lat": 27.220439,
    "lng": 95.173154,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Haflong",
    "district": "Dima Hasao",
    "stateLgdCode": "18",
    "censusDtCode": "315",
    "censusSdtCode": "02092",
    "lat": 25.168637,
    "lng": 93.011961,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Mahur",
    "district": "Dima Hasao",
    "stateLgdCode": "18",
    "censusDtCode": "315",
    "censusSdtCode": "02093",
    "lat": 25.179315,
    "lng": 93.1174,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Maibong",
    "district": "Dima Hasao",
    "stateLgdCode": "18",
    "censusDtCode": "315",
    "censusSdtCode": "02094",
    "lat": 25.302299,
    "lng": 93.136734,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Umrangso",
    "district": "Dima Hasao",
    "stateLgdCode": "18",
    "censusDtCode": "315",
    "censusSdtCode": "02091",
    "lat": 25.505369,
    "lng": 92.733127,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Balijana",
    "district": "Goalpara",
    "stateLgdCode": "18",
    "censusDtCode": "302",
    "censusSdtCode": "02014",
    "lat": 26.086072,
    "lng": 90.560025,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Dudhnai",
    "district": "Goalpara",
    "stateLgdCode": "18",
    "censusDtCode": "302",
    "censusSdtCode": "02016",
    "lat": 25.984752,
    "lng": 90.778292,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Lakhipur",
    "district": "Goalpara",
    "stateLgdCode": "18",
    "censusDtCode": "302",
    "censusSdtCode": "02013",
    "lat": 26.035701,
    "lng": 90.308798,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Matia",
    "district": "Goalpara",
    "stateLgdCode": "18",
    "censusDtCode": "302",
    "censusSdtCode": "02015",
    "lat": 26.089892,
    "lng": 90.774429,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Rangjuli",
    "district": "Goalpara",
    "stateLgdCode": "18",
    "censusDtCode": "302",
    "censusSdtCode": "02017",
    "lat": 25.970719,
    "lng": 90.936791,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Bokakhat",
    "district": "Golaghat",
    "stateLgdCode": "18",
    "censusDtCode": "313",
    "censusSdtCode": "02081",
    "lat": 26.642719,
    "lng": 93.603205,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Dergaon",
    "district": "Golaghat",
    "stateLgdCode": "18",
    "censusDtCode": "313",
    "censusSdtCode": "02083",
    "lat": 26.715258,
    "lng": 93.982586,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Golaghat",
    "district": "Golaghat",
    "stateLgdCode": "18",
    "censusDtCode": "313",
    "censusSdtCode": "02084",
    "lat": 26.510715,
    "lng": 93.970219,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Khumtai",
    "district": "Golaghat",
    "stateLgdCode": "18",
    "censusDtCode": "313",
    "censusSdtCode": "02082",
    "lat": 26.607763,
    "lng": 93.839699,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Morangi",
    "district": "Golaghat",
    "stateLgdCode": "18",
    "censusDtCode": "313",
    "censusSdtCode": "02085",
    "lat": 26.569871,
    "lng": 93.823161,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Sarupathar",
    "district": "Golaghat",
    "stateLgdCode": "18",
    "censusDtCode": "313",
    "censusSdtCode": "02086",
    "lat": 26.209268,
    "lng": 93.862688,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Algapur",
    "district": "Hailakandi",
    "stateLgdCode": "18",
    "censusDtCode": "318",
    "censusSdtCode": "02105",
    "lat": 24.762923,
    "lng": 92.595346,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Hailakandi",
    "district": "Hailakandi",
    "stateLgdCode": "18",
    "censusDtCode": "318",
    "censusSdtCode": "02106",
    "lat": 24.687228,
    "lng": 92.556129,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Katlichara",
    "district": "Hailakandi",
    "stateLgdCode": "18",
    "censusDtCode": "318",
    "censusSdtCode": "02108",
    "lat": 24.471287,
    "lng": 92.560757,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Lala",
    "district": "Hailakandi",
    "stateLgdCode": "18",
    "censusDtCode": "318",
    "censusSdtCode": "02107",
    "lat": 24.557876,
    "lng": 92.606713,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Doboka",
    "district": "Hojai",
    "stateLgdCode": "18",
    "censusDtCode": "757",
    "censusSdtCode": "02039",
    "lat": 26.113703,
    "lng": 92.865134,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Hojai",
    "district": "Hojai",
    "stateLgdCode": "18",
    "censusDtCode": "757",
    "censusSdtCode": "02038",
    "lat": 25.998967,
    "lng": 92.853871,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Lanka",
    "district": "Hojai",
    "stateLgdCode": "18",
    "censusDtCode": "757",
    "censusSdtCode": "02040",
    "lat": 25.918508,
    "lng": 92.944476,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Jorhat East",
    "district": "Jorhat",
    "stateLgdCode": "18",
    "censusDtCode": "312",
    "censusSdtCode": "02077",
    "lat": 26.755907,
    "lng": 94.214956,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Mariani",
    "district": "Jorhat",
    "stateLgdCode": "18",
    "censusDtCode": "312",
    "censusSdtCode": "02080",
    "lat": 26.656547,
    "lng": 94.316419,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Teok",
    "district": "Jorhat",
    "stateLgdCode": "18",
    "censusDtCode": "312",
    "censusSdtCode": "02078",
    "lat": 26.834333,
    "lng": 94.418162,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Titabor",
    "district": "Jorhat",
    "stateLgdCode": "18",
    "censusDtCode": "312",
    "censusSdtCode": "02079",
    "lat": 26.601288,
    "lng": 94.200596,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Boko",
    "district": "Kamrup",
    "stateLgdCode": "18",
    "censusDtCode": "321",
    "censusSdtCode": "02123",
    "lat": 25.979225,
    "lng": 91.237869,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Chamaria",
    "district": "Kamrup",
    "stateLgdCode": "18",
    "censusDtCode": "321",
    "censusSdtCode": "02121",
    "lat": 26.061781,
    "lng": 91.160206,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Chhaygaon",
    "district": "Kamrup",
    "stateLgdCode": "18",
    "censusDtCode": "321",
    "censusSdtCode": "02119",
    "lat": 26.052158,
    "lng": 91.396134,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Goroimari",
    "district": "Kamrup",
    "stateLgdCode": "18",
    "censusDtCode": "321",
    "censusSdtCode": "02120",
    "lat": 26.102976,
    "lng": 91.252965,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Hajo",
    "district": "Kamrup",
    "stateLgdCode": "18",
    "censusDtCode": "321",
    "censusSdtCode": "02118",
    "lat": 26.244345,
    "lng": 91.525417,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Kamalpur",
    "district": "Kamrup",
    "stateLgdCode": "18",
    "censusDtCode": "321",
    "censusSdtCode": "02117",
    "lat": 26.348331,
    "lng": 91.682441,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Koya",
    "district": "Kamrup",
    "stateLgdCode": "18",
    "censusDtCode": "321",
    "censusSdtCode": "02116",
    "lat": 26.362679,
    "lng": 91.543999,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Nagarbera",
    "district": "Kamrup",
    "stateLgdCode": "18",
    "censusDtCode": "321",
    "censusSdtCode": "02122",
    "lat": 26.11652,
    "lng": 91.00246,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "North Guwahati (Pt)",
    "district": "Kamrup",
    "stateLgdCode": "18",
    "censusDtCode": "321",
    "censusSdtCode": "02125",
    "lat": 26.201827,
    "lng": 91.715872,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Palasbari",
    "district": "Kamrup",
    "stateLgdCode": "18",
    "censusDtCode": "321",
    "censusSdtCode": "02124",
    "lat": 26.124762,
    "lng": 91.542186,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Rangia (Pt)",
    "district": "Kamrup",
    "stateLgdCode": "18",
    "censusDtCode": "321",
    "censusSdtCode": "02115",
    "lat": 26.440479,
    "lng": 91.615738,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Azara",
    "district": "Kamrup Metropolitan",
    "stateLgdCode": "18",
    "censusDtCode": "322",
    "censusSdtCode": "02126",
    "lat": 26.116516,
    "lng": 91.614713,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Chandrapur",
    "district": "Kamrup Metropolitan",
    "stateLgdCode": "18",
    "censusDtCode": "322",
    "censusSdtCode": "02130",
    "lat": 26.237336,
    "lng": 91.932706,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Dispur",
    "district": "Kamrup Metropolitan",
    "stateLgdCode": "18",
    "censusDtCode": "322",
    "censusSdtCode": "02128",
    "lat": 26.158097,
    "lng": 91.77497,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Guwahati",
    "district": "Kamrup Metropolitan",
    "stateLgdCode": "18",
    "censusDtCode": "322",
    "censusSdtCode": "02127",
    "lat": 26.181614,
    "lng": 91.758379,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Sonapur",
    "district": "Kamrup Metropolitan",
    "stateLgdCode": "18",
    "censusDtCode": "322",
    "censusSdtCode": "02129",
    "lat": 26.118645,
    "lng": 91.973894,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Diphu",
    "district": "Karbi Anglong",
    "stateLgdCode": "18",
    "censusDtCode": "314",
    "censusSdtCode": "02088",
    "lat": 25.845944,
    "lng": 93.443654,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Phuloni",
    "district": "Karbi Anglong",
    "stateLgdCode": "18",
    "censusDtCode": "314",
    "censusSdtCode": "02089",
    "lat": 26.177844,
    "lng": 93.139732,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Silonijan",
    "district": "Karbi Anglong",
    "stateLgdCode": "18",
    "censusDtCode": "314",
    "censusSdtCode": "02090",
    "lat": 26.332184,
    "lng": 93.864627,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Badarpur",
    "district": "Karimganj",
    "stateLgdCode": "18",
    "censusDtCode": "317",
    "censusSdtCode": "02101",
    "lat": 24.863187,
    "lng": 92.554787,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Karimganj",
    "district": "Karimganj",
    "stateLgdCode": "18",
    "censusDtCode": "317",
    "censusSdtCode": "02100",
    "lat": 24.87201,
    "lng": 92.359711,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Nilambazar",
    "district": "Karimganj",
    "stateLgdCode": "18",
    "censusDtCode": "317",
    "censusSdtCode": "02102",
    "lat": 24.761107,
    "lng": 92.35587,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Patharkandi",
    "district": "Karimganj",
    "stateLgdCode": "18",
    "censusDtCode": "317",
    "censusSdtCode": "02103",
    "lat": 24.6071,
    "lng": 92.317876,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Ramkrishna Nagar",
    "district": "Karimganj",
    "stateLgdCode": "18",
    "censusDtCode": "317",
    "censusSdtCode": "02104",
    "lat": 24.499079,
    "lng": 92.439432,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Bhowraguri",
    "district": "Kokrajhar",
    "stateLgdCode": "18",
    "censusDtCode": "300",
    "censusSdtCode": "02002",
    "lat": 26.433643,
    "lng": 90.066582,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Dotoma",
    "district": "Kokrajhar",
    "stateLgdCode": "18",
    "censusDtCode": "300",
    "censusSdtCode": "02003",
    "lat": 26.467694,
    "lng": 90.151966,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Gossaigaon (Pt)",
    "district": "Kokrajhar",
    "stateLgdCode": "18",
    "censusDtCode": "300",
    "censusSdtCode": "02001",
    "lat": 26.413473,
    "lng": 89.968703,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Kokrajhar (Pt)",
    "district": "Kokrajhar",
    "stateLgdCode": "18",
    "censusDtCode": "300",
    "censusSdtCode": "02004",
    "lat": 26.403393,
    "lng": 90.27027,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Bihpuria",
    "district": "Lakhimpur",
    "stateLgdCode": "18",
    "censusDtCode": "307",
    "censusSdtCode": "02049",
    "lat": 27.014553,
    "lng": 93.916647,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Dhakuakhana (Pt-I)",
    "district": "Lakhimpur",
    "stateLgdCode": "18",
    "censusDtCode": "307",
    "censusSdtCode": "02053",
    "lat": 27.20289,
    "lng": 94.443693,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Kadam",
    "district": "Lakhimpur",
    "stateLgdCode": "18",
    "censusDtCode": "307",
    "censusSdtCode": "02051",
    "lat": 27.316908,
    "lng": 94.154713,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Naobaicha",
    "district": "Lakhimpur",
    "stateLgdCode": "18",
    "censusDtCode": "307",
    "censusSdtCode": "02050",
    "lat": 27.162603,
    "lng": 94.013392,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Narayanpur",
    "district": "Lakhimpur",
    "stateLgdCode": "18",
    "censusDtCode": "307",
    "censusSdtCode": "02048",
    "lat": 26.950858,
    "lng": 93.85709,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "North Lakhimpur",
    "district": "Lakhimpur",
    "stateLgdCode": "18",
    "censusDtCode": "307",
    "censusSdtCode": "02052",
    "lat": 27.236751,
    "lng": 94.102059,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Subansiri (Pt-I)",
    "district": "Lakhimpur",
    "stateLgdCode": "18",
    "censusDtCode": "307",
    "censusSdtCode": "02054",
    "lat": 27.302949,
    "lng": 94.328793,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Majuli",
    "district": "Majuli",
    "stateLgdCode": "18",
    "censusDtCode": "760",
    "censusSdtCode": "02076",
    "lat": 26.947864,
    "lng": 94.166322,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Bhuragaon",
    "district": "Morigaon",
    "stateLgdCode": "18",
    "censusDtCode": "304",
    "censusSdtCode": "02027",
    "lat": 26.409435,
    "lng": 92.232628,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Laharighat",
    "district": "Morigaon",
    "stateLgdCode": "18",
    "censusDtCode": "304",
    "censusSdtCode": "02028",
    "lat": 26.419575,
    "lng": 92.342742,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Marigaon",
    "district": "Morigaon",
    "stateLgdCode": "18",
    "censusDtCode": "304",
    "censusSdtCode": "02029",
    "lat": 26.252927,
    "lng": 92.341793,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Mayong",
    "district": "Morigaon",
    "stateLgdCode": "18",
    "censusDtCode": "304",
    "censusSdtCode": "02026",
    "lat": 26.268158,
    "lng": 92.031844,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Mikirbheta",
    "district": "Morigaon",
    "stateLgdCode": "18",
    "censusDtCode": "304",
    "censusSdtCode": "02030",
    "lat": 26.320368,
    "lng": 92.448191,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Dhing",
    "district": "Nagaon",
    "stateLgdCode": "18",
    "censusDtCode": "305",
    "censusSdtCode": "02034",
    "lat": 26.458309,
    "lng": 92.480597,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Kaliabor",
    "district": "Nagaon",
    "stateLgdCode": "18",
    "censusDtCode": "305",
    "censusSdtCode": "02031",
    "lat": 26.550143,
    "lng": 92.933108,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Kampur",
    "district": "Nagaon",
    "stateLgdCode": "18",
    "censusDtCode": "305",
    "censusSdtCode": "02037",
    "lat": 26.15827,
    "lng": 92.659478,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Nagaon",
    "district": "Nagaon",
    "stateLgdCode": "18",
    "censusDtCode": "305",
    "censusSdtCode": "02035",
    "lat": 26.348967,
    "lng": 92.690232,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Raha",
    "district": "Nagaon",
    "stateLgdCode": "18",
    "censusDtCode": "305",
    "censusSdtCode": "02036",
    "lat": 26.229882,
    "lng": 92.515021,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Rupahi",
    "district": "Nagaon",
    "stateLgdCode": "18",
    "censusDtCode": "305",
    "censusSdtCode": "02033",
    "lat": 26.413771,
    "lng": 92.741711,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Samaguri",
    "district": "Nagaon",
    "stateLgdCode": "18",
    "censusDtCode": "305",
    "censusSdtCode": "02032",
    "lat": 26.420653,
    "lng": 92.849671,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Banekuchi",
    "district": "Nalbari",
    "stateLgdCode": "18",
    "censusDtCode": "323",
    "censusSdtCode": "02136",
    "lat": 26.464097,
    "lng": 91.390869,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Barbhag",
    "district": "Nalbari",
    "stateLgdCode": "18",
    "censusDtCode": "323",
    "censusSdtCode": "02134",
    "lat": 26.350185,
    "lng": 91.48199,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Barkhetri",
    "district": "Nalbari",
    "stateLgdCode": "18",
    "censusDtCode": "323",
    "censusSdtCode": "02133",
    "lat": 26.271514,
    "lng": 91.350683,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Ghograpar (Pt)",
    "district": "Nalbari",
    "stateLgdCode": "18",
    "censusDtCode": "323",
    "censusSdtCode": "02137",
    "lat": 26.449725,
    "lng": 91.523205,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Nalbari",
    "district": "Nalbari",
    "stateLgdCode": "18",
    "censusDtCode": "323",
    "censusSdtCode": "02135",
    "lat": 26.445842,
    "lng": 91.440836,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Pachim Nalbari",
    "district": "Nalbari",
    "stateLgdCode": "18",
    "censusDtCode": "323",
    "censusSdtCode": "02132",
    "lat": 26.390407,
    "lng": 91.325142,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Tihu (Pt)",
    "district": "Nalbari",
    "stateLgdCode": "18",
    "censusDtCode": "323",
    "censusSdtCode": "02131",
    "lat": 26.475155,
    "lng": 91.265555,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Amguri",
    "district": "Sivasagar",
    "stateLgdCode": "18",
    "censusDtCode": "311",
    "censusSdtCode": "02072",
    "lat": 26.810736,
    "lng": 94.523841,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Dimow",
    "district": "Sivasagar",
    "stateLgdCode": "18",
    "censusDtCode": "311",
    "censusSdtCode": "02070",
    "lat": 27.126081,
    "lng": 94.737075,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Nazira",
    "district": "Sivasagar",
    "stateLgdCode": "18",
    "censusDtCode": "311",
    "censusSdtCode": "02073",
    "lat": 26.916384,
    "lng": 94.734223,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Sibsagar",
    "district": "Sivasagar",
    "stateLgdCode": "18",
    "censusDtCode": "311",
    "censusSdtCode": "02071",
    "lat": 26.983902,
    "lng": 94.63584,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Chariduar",
    "district": "Sonitpur",
    "stateLgdCode": "18",
    "censusDtCode": "306",
    "censusSdtCode": "02042",
    "lat": 26.858639,
    "lng": 92.778116,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Dhekiajuli (Pt)",
    "district": "Sonitpur",
    "stateLgdCode": "18",
    "censusDtCode": "306",
    "censusSdtCode": "02041",
    "lat": 26.70058,
    "lng": 92.477069,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Na-Duar",
    "district": "Sonitpur",
    "stateLgdCode": "18",
    "censusDtCode": "306",
    "censusSdtCode": "02044",
    "lat": 26.747477,
    "lng": 93.044398,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Tezpur",
    "district": "Sonitpur",
    "stateLgdCode": "18",
    "censusDtCode": "306",
    "censusSdtCode": "02043",
    "lat": 26.624744,
    "lng": 92.789688,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Mankachar",
    "district": "South Salmara Mancachar",
    "stateLgdCode": "18",
    "censusDtCode": "758",
    "censusSdtCode": "02012",
    "lat": 25.538163,
    "lng": 89.864408,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "South Salmara",
    "district": "South Salmara Mancachar",
    "stateLgdCode": "18",
    "censusDtCode": "758",
    "censusSdtCode": "02011",
    "lat": 25.897399,
    "lng": 90.004139,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Doom Dooma",
    "district": "Tinsukia",
    "stateLgdCode": "18",
    "censusDtCode": "309",
    "censusSdtCode": "02060",
    "lat": 27.567345,
    "lng": 95.560265,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Margherita",
    "district": "Tinsukia",
    "stateLgdCode": "18",
    "censusDtCode": "309",
    "censusSdtCode": "02062",
    "lat": 27.291363,
    "lng": 95.662628,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Sadiya",
    "district": "Tinsukia",
    "stateLgdCode": "18",
    "censusDtCode": "309",
    "censusSdtCode": "02059",
    "lat": 27.835175,
    "lng": 95.667314,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Tinsukia",
    "district": "Tinsukia",
    "stateLgdCode": "18",
    "censusDtCode": "309",
    "censusSdtCode": "02061",
    "lat": 27.487941,
    "lng": 95.359141,
    "isChapterXOrProtectedArea": false
  },
  {
    "circle": "Harisinga",
    "district": "Udalguri",
    "stateLgdCode": "18",
    "censusDtCode": "326",
    "censusSdtCode": "02151",
    "lat": 26.721658,
    "lng": 91.990678,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Kalaigaon (Pt)",
    "district": "Udalguri",
    "stateLgdCode": "18",
    "censusDtCode": "326",
    "censusSdtCode": "02150",
    "lat": 26.604543,
    "lng": 91.815378,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Khoirabari (Pt)",
    "district": "Udalguri",
    "stateLgdCode": "18",
    "censusDtCode": "326",
    "censusSdtCode": "02145",
    "lat": 26.573919,
    "lng": 91.979966,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Mazbat",
    "district": "Udalguri",
    "stateLgdCode": "18",
    "censusDtCode": "326",
    "censusSdtCode": "02153",
    "lat": 26.795519,
    "lng": 92.289246,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Udalguri",
    "district": "Udalguri",
    "stateLgdCode": "18",
    "censusDtCode": "326",
    "censusSdtCode": "02152",
    "lat": 26.747099,
    "lng": 92.097972,
    "isChapterXOrProtectedArea": true
  },
  {
    "circle": "Donka",
    "district": "West Karbi Anglong",
    "stateLgdCode": "18",
    "censusDtCode": "759",
    "censusSdtCode": "02087",
    "lat": 25.970683,
    "lng": 92.594962,
    "isChapterXOrProtectedArea": true
  }
];
