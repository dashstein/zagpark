// ZagPark rules. Edit this file to change what the tool says.
// Only rules from GU's posted parking info belong here.

var ZAGPARK_RULES = {
  // Permit choices shown in the form. `color` matches a lot `type` below.
  permits: [
    { id: "green",  label: "Green commuter",       color: "green" },
    { id: "yellow", label: "Yellow residential",   color: "yellow" },
    { id: "red",    label: "Red staff/faculty",    color: "red" },
    { id: "orange", label: "Orange law",           color: "orange" },
    { id: "none",   label: "No permit / visitor",  color: null }
  ],

  // Lots shown in the form. type: "green" | "red" | "orange" | "yellow" | "visitor"
  lots: [
    // Green lots
    { id: "martin-centre",    name: "Martin Centre lot",                 type: "green" },
    { id: "mac",              name: "McCarthey Athletic Center lot",     type: "green" },
    { id: "patterson",        name: "Patterson Baseball Complex lot",    type: "green" },
    { id: "barc-3-4",         name: "BARC 3rd and 4th floors",           type: "green" },
    { id: "boone-van-gorp",   name: "Boone/Van Gorp Lot",                type: "green" },
    { id: "schoenberg-west",  name: "Schoenberg west side",              type: "green" },
    { id: "west-burch",       name: "West Burch along Pearl",            type: "green" },

    // Red lots (staff and faculty)
    { id: "college-hall",     name: "College Hall",                      type: "red" },
    { id: "barc-2",           name: "BARC 2nd floor",                    type: "red" },
    { id: "jundt",            name: "Jundt Lot",                         type: "red" },
    { id: "hr-tilford",       name: "HR/Tilford Lot",                    type: "red" },
    { id: "schoenberg-east",  name: "Schoenberg east side",              type: "red" },
    { id: "martin-mac-east",  name: "Martin Centre/McCarthey east lot",  type: "red" },
    { id: "law-southwest",    name: "Law School southwest corner",       type: "red" },
    { id: "st-gregorys",      name: "St. Gregory's south side",          type: "red" },

    // Orange lot
    { id: "law-student",      name: "Law School student lot",            type: "orange" },

    // Visitor stalls
    { id: "visitor-2hr",      name: "Two hour visitor stall",            type: "visitor" }

    // Yellow lots are unknown for now. Add them here with type: "yellow" when known.
  ],

  durations: [
    { id: "short",     label: "Under 2 hours" },
    { id: "several",   label: "Several hours" },
    { id: "overnight", label: "Overnight" }
  ],

  // Lot type -> permit that is allowed there. Any current permit may also use green lots.
  anyPermitLotType: "green",
  visitorLotType: "visitor",

  // Fines in dollars.
  fines: {
    noPermit: 50,
    overTimeLimit: 40,
    fireLane: 50,
    noAdaPermit: 350,
    unauthorized: 20,
    studentInVisitorStall: 50
  },

  fineLabels: [
    { key: "noPermit",      label: "No current permit" },
    { key: "overTimeLimit", label: "Exceeding time limit" },
    { key: "fireLane",      label: "Fire lane" },
    { key: "noAdaPermit",   label: "No ADA permit" },
    { key: "unauthorized",  label: "Unauthorized parking" }
  ],

  text: {
    enforcement: "Enforcement is 24 hours a day, 7 days a week, year round unless signs say otherwise.",
    fineDiscount: "Paying a GU citation within 7 days cuts it in half.",
    cityStreets: "Tickets on city streets come from the City of Spokane, not Gonzaga.",
    yellowUnknown: "Check the posted signs or the official GU parking map",
    visitorOnly: "Two hour visitor stalls are for visitors without a permit.",
    timeUnconfirmed: "Time limits and overnight rules are not confirmed yet. Check the posted signs before you leave your car.",
    disclaimer: "Student project, not an official Gonzaga site. Rules based on GU's posted parking info and may change. Always check posted signs."
  }
};
