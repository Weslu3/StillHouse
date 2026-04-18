// src/lib/inventorySeeds.js

export const INVENTORY_SEEDS = {
  cameras: [
    {
      id: "canon-80d",
      icon: "icons/80d.png",
      name: "80d",
      sub: "Canon camera",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "00823",
        brand: "Canon",
        model: "80d",
        type: "DSLR",
        purchased: "June, 2024",
        price: "₱500 / day",
      },
      history: [
        { days: "18", code: "#CR01018", date: "Oct 1 - Oct 18", status: "Completed", start: "2025-10-01", end: "2025-10-18" },
        { days: "03", code: "#CR01007", date: "Oct 1 - Oct 3", status: "Cancelled", start: "2025-10-01", end: "2025-10-03" },
        { days: "02", code: "#CR00932", date: "Sept 1 - Sept 2", status: "Completed", start: "2025-09-01", end: "2025-09-02" },
      ]
    },
    {
      id: "canon-m50",
      icon: "icons/m50.png",
      name: "M50 Mark II",
      sub: "Canon camera",
      status: "Unavailable",
      maintenance: [],
      info: {
        unitNo: "00611",
        brand: "Canon",
        model: "M50 Mark II",
        type: "Mirrorless",
        purchased: "March, 2024",
        price: "₱450 / day",
      },
      history: [
        { days: "02", code: "#CR01055", date: "Oct 12 - Oct 13", status: "Cancelled", start: "2025-10-12", end: "2025-10-13" },
        { days: "06", code: "#CR01044", date: "Oct 5 - Oct 10", status: "Completed", start: "2025-10-05", end: "2025-10-10" },
      ]
    },
    {
      id: "osmo-pocket2",
      icon: "icons/osmo.png",
      name: "Osmo Pocket 2",
      sub: "DJI pocket",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "00901",
        brand: "DJI",
        model: "Osmo Pocket 2",
        type: "Pocket Cam",
        purchased: "July, 2024",
        price: "₱300 / day",
      },
      history: [
        { days: "03", code: "#CR01021", date: "Oct 4 - Oct 6", status: "Completed", start: "2025-10-04", end: "2025-10-06" },
      ]
    },
    {
      id: "instax-link",
      icon: "icons/instax.png",
      name: "Instax Link",
      sub: "Fuji printer",
      status: "Unavailable",
      maintenance: [],
      info: {
        unitNo: "00420",
        brand: "Fujifilm",
        model: "Instax Link",
        type: "Printer",
        purchased: "Jan, 2024",
        price: "₱200 / day",
      },
      history: [
        { days: "01", code: "#CR01002", date: "Oct 2 - Oct 2", status: "Cancelled", start: "2025-10-02", end: "2025-10-02" },
      ]
    },
    {
      id: "mini-se-fly",
      icon: "icons/mini2.png",
      name: "Mini 2 SE Fly",
      sub: "DJI drone",
      status: "Maintenance",
      maintenance: [],
      info: {
        unitNo: "00777",
        brand: "DJI",
        model: "Mini 2 SE Fly",
        type: "Drone",
        purchased: "Aug, 2024",
        price: "₱700 / day",
      },
      history: [
        { days: "02", code: "#CR01011", date: "Oct 8 - Oct 9", status: "Completed", start: "2025-10-08", end: "2025-10-09" },
      ]
    }
  ],

  lenses: [
    {
      id: "canon-efm-22",
      icon: "icons/22mm lense.png",
      name: "EF-M 22mm prime lens",
      sub: "Canon prime lens",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "L-001",
        brand: "Canon",
        model: "EF-M 22mm prime lens",
        type: "Prime Lens",
        purchased: "May, 2024",
        price: "₱100 / day | ₱200 / day",
      },
      history: [
        { days: "02", code: "#LN01011", date: "Oct. 6 - Oct. 7", status: "Completed", start: "2025-10-06", end: "2025-10-07" },
      ]
    },
    {
      id: "canon-ef-50",
      icon: "icons/50mm lense.png",
      name: "EF 50 mm prime lens",
      sub: "Canon prime lens",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "L-002",
        brand: "Canon",
        model: "EF 50 mm prime lens",
        type: "Prime Lens",
        purchased: "June, 2024",
        price: "₱100 / day | ₱200 / day",
      },
      history: [
        { days: "03", code: "#LN01021", date: "Oct. 16 - Oct. 18", status: "Completed", start: "2025-10-16", end: "2025-10-18" },
        { days: "01", code: "#LN01022", date: "Oct. 21 - Oct. 21", status: "Cancelled", start: "2025-10-21", end: "2025-10-21" },
      ]
    },
    {
      id: "canon-efm-55-200",
      icon: "icons/55mm lense.png",
      name: "EF-M 55 - 200mm zoom lens",
      sub: "Canon zoom lens",
      status: "Unavailable",
      maintenance: [],
      info: {
        unitNo: "L-003",
        brand: "Canon",
        model: "EF-M 55 - 200mm zoom lens",
        type: "Zoom Lens",
        purchased: "July, 2024",
        price: "₱100 / day | ₱200 / day",
      },
      history: [
        { days: "02", code: "#LN01031", date: "Oct. 10 - Oct. 11", status: "Cancelled", start: "2025-10-10", end: "2025-10-11" },
      ]
    },
    {
      id: "canon-ef-75-300",
      icon: "icons/75mm lense.png",
      name: "EF 75 - 300mm zoom lens",
      sub: "Canon zoom lens",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "L-004",
        brand: "Canon",
        model: "EF 75 - 300mm zoom lens",
        type: "Zoom Lens",
        purchased: "August, 2024",
        price: "₱100 / day | ₱200 / day",
      },
      history: [
        { days: "04", code: "#LN01041", date: "Oct. 23 - Oct. 26", status: "Completed", start: "2025-10-23", end: "2025-10-26" },
      ]
    }
  ],

  tripods: [
    {
      id: "5000-b-tripod",
      icon: "icons/t1.png",
      name: "5000 b tripod",
      sub: "Meingrafie tripod",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "T-1001",
        brand: "Meingrafie",
        model: "5000 b tripod",
        type: "Tripod",
        purchased: "June, 2024",
        price: "₱150 / day",
      },
      history: [
        { days: "02", code: "#TP01011", date: "Mar 4 - Mar 5", status: "Completed", start: "2026-03-04", end: "2026-03-05" },
      ]
    },
    {
      id: "tt53-tripod",
      icon: "icons/t2.png",
      name: "tt53 tripod",
      sub: "Ulanzi tripod",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "T-1002",
        brand: "Ulanzi",
        model: "tt53 tripod",
        type: "Tripod",
        purchased: "August, 2024",
        price: "₱180 / day",
      },
      history: [
        { days: "03", code: "#TP01018", date: "Mar 12 - Mar 14", status: "Completed", start: "2026-03-12", end: "2026-03-14" },
      ]
    },
    {
      id: "mt16-tripod",
      icon: "icons/t3.png",
      name: "mt-16 mini tripod",
      sub: "Ulanzi mini tripod",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "T-1003",
        brand: "Ulanzi",
        model: "mt-16 mini tripod",
        type: "Tripod",
        purchased: "August, 2024",
        price: "₱100 / day",
      },
      history: []
    },
    {
      id: "vt20-tripod",
      icon: "icons/t4.png",
      name: "vt20 mini tripod",
      sub: "Smallrig tripod",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "T-1004",
        brand: "Smallrig",
        model: "vt20 mini tripod",
        type: "Tripod",
        purchased: "August, 2024",
        price: "₱250 / day",
      },
      history: []
    }
  ],

  printer: [
    {
      id: "instax-link-wide",
      icon: "icons/p1.png",
      name: "wide printer",
      sub: "Instax Link Wide",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "P-2001",
        brand: "Instax",
        model: "wide printer",
        type: "Printer",
        purchased: "June, 2024",
        price: "₱250 / day",
      },
      history: [
        { days: "02", code: "#PR01012", date: "Mar 10 - Mar 11", status: "Completed", start: "2026-03-10", end: "2026-03-11" },
      ]
    }
  ],

  accessories: [
    {
      id: "kimp-kp-lav",
      icon: "icons/a1.png",
      name: "Kp Mic",
      sub: "Wireless lapel",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "A-3001",
        brand: "KIMP",
        model: "Kp Mic",
        type: "Wireless Microphone",
        purchased: "June, 2024",
        price: "₱150 / day",
      },
      history: [
        { days: "02", code: "#AC01011", date: "Mar 4 - Mar 5", status: "Completed", start: "2026-03-04", end: "2026-03-05" },
        { days: "01", code: "#AC01002", date: "Feb 20 - Feb 20", status: "Cancelled", start: "2026-02-20", end: "2026-02-20" },
      ]
    },
    {
      id: "dji-mic-mini",
      icon: "icons/a2.png",
      name: "DJI Mic Mini",
      sub: "Wireless microphone",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "A-3002",
        brand: "DJI",
        model: "Mic Mini",
        type: "Wireless Microphone",
        purchased: "August, 2024",
        price: "₱200 / day",
      },
      history: [
        { days: "03", code: "#AC01018", date: "Mar 12 - Mar 14", status: "Completed", start: "2026-03-12", end: "2026-03-14" },
      ]
    },
    {
      id: "smallrig-crab-arm",
      icon: "icons/a3.png",
      name: "SmallRig",
      sub: "With cold shoe mount",
      status: "Maintenance",
      maintenance: [],
      info: {
        unitNo: "A-3003",
        brand: "SmallRig",
        model: "Clamp + Magic Arm",
        type: "Clamp / Mount",
        purchased: "July, 2024",
        price: "₱120 / day",
      },
      history: [
        { days: "02", code: "#AC01027", date: "Mar 18 - Mar 19", status: "Cancelled", start: "2026-03-18", end: "2026-03-19" },
      ]
    },
    {
      id: "smallrig-phone-holder",
      icon: "icons/a4.png",
      name: "SmallRig Metal",
      sub: "With cold shoe mount",
      status: "Available",
      maintenance: [],
      info: {
        unitNo: "A-3004",
        brand: "SmallRig",
        model: "Metal Phone Holder",
        type: "Phone Mount",
        purchased: "May, 2024",
        price: "₱80 / day",
      },
      history: [
        { days: "01", code: "#AC01033", date: "Mar 22 - Mar 22", status: "Completed", start: "2026-03-22", end: "2026-03-22" },
      ]
    },
    {
      id: "instax-wide-films",
      icon: "icons/a5.png",
      name: "Instax Wide Films",
      sub: "10 sheets",
      status: "Unavailable",
      maintenance: [],
      info: {
        unitNo: "A-3005",
        brand: "Fujifilm",
        model: "Instax Wide (10)",
        type: "Film Pack",
        purchased: "September, 2024",
        price: "₱50 / pack",
      },
      history: [
        { days: "01", code: "#AC01040", date: "Mar 27 - Mar 27", status: "Completed", start: "2026-03-27", end: "2026-03-27" },
      ]
    }
  ]
};