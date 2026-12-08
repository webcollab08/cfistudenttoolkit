/* Copyright (c) 2026 Radio Check: Loud & Clear. All rights reserved. Not licensed for copying, redistribution or reuse without written permission. */
// Radio Check course content: lessons, scripts, readbacks, glossary and tips.
// Generated from the Radio Check page. Placeholders such as {CS} and {RWY} are
// filled in by src/radio/fill.ts for the chosen airport, runway and tail number.

import type { RadioCheckContent } from '../radio/types'

export const radioCheck: RadioCheckContent = {
  "note": "Frequencies and procedures here come from public airport sources and can be out of date. Confirm them on the current chart supplement or airport page before you fly. Examples use made-up squawk codes and made-up weather. Part of this tab is based on \"Giving Good Comms\" from the WVFC newsletter.",
  "tail": {
    "n": "N123SP",
    "type": "Cessna",
    "model": "Cessna 172"
  },
  "callsignRule": "Use your full call sign on first contact. Shorten it to the last three characters only after ATC has done so first.",
  "habits": [
    "Think first, talk second. Know what you will say before you press the button.",
    "Plan it. In the beginning, write down what you will say, especially when it is complicated.",
    "Be succinct. Use only the words you need and leave the rest of the time for others.",
    "Be picky. Read back the critical parts only: runway, hold short, altitude, heading, squawk, frequency, and your call sign.",
    "Play well with others. Listen before your first call. Do not talk over anyone.",
    "Practice. Role-play with a friend or listen to LiveATC.net.",
    "Use the magic words: standby, unable, say again, pan-pan, mayday, student pilot."
  ],
  "freeze": [
    "Stop. Take a breath. The controller can wait a few seconds.",
    "Say \"{CS3}, standby\" and think.",
    "If you missed it, say \"Say again, {CS3}.\"",
    "If you cannot do it, say \"Unable\" and what you can do.",
    "Fly the airplane first. Nothing on the radio is more important than aviating.",
    "Ask your instructor to help you write the call before you transmit."
  ],
  "magic": [
    {
      "word": "Standby",
      "meaning": "You need a moment to think. Do not use it if ATC asks for something immediately.",
      "example": "\"Standby.\""
    },
    {
      "word": "Say again",
      "meaning": "You did not hear or understand. Never guess.",
      "example": "\"Say again, {CS3}.\""
    },
    {
      "word": "Unable",
      "meaning": "You cannot or should not do what ATC asks. Add what you can do instead.",
      "example": "\"Unable, request left turn.\""
    },
    {
      "word": "Student pilot",
      "meaning": "Ask for a gentler pace. Controllers will help.",
      "example": "\"NorCal Approach, {CS}, request flight following, student pilot.\""
    },
    {
      "word": "Pan-pan",
      "meaning": "Urgent trouble, but not in immediate danger. You get expedited handling.",
      "example": "\"Pan-pan, pan-pan, pan-pan, {CS}, ...\""
    },
    {
      "word": "Mayday",
      "meaning": "Distress. You need help now. Declaring uses your PIC authority.",
      "example": "\"Mayday, mayday, mayday, {CS}, engine failure, ...\""
    }
  ],
  "glossary": [
    {
      "term": "Say again",
      "category": "Basics",
      "meaning": "You did not hear or understand. Ask for it again. Never guess.",
      "example": "\"Say again, {CS3}.\"",
      "more": "Better than guessing at a taxi route or a runway. You can ask for just the part you missed: \"Say again the taxi route.\" Controllers would much rather repeat it than correct a wrong readback later.",
      "who": "both"
    },
    {
      "term": "Standby",
      "category": "Basics",
      "meaning": "Wait. You or the controller need a moment.",
      "example": "\"{CS3}, standby.\"",
      "more": "Standby is not an answer and not a clearance. It means you will call back. If a controller says \"standby\" to you, do not transmit until they call you again. Do not use it if ATC needs an answer right now.",
      "who": "both"
    },
    {
      "term": "Unable",
      "category": "Basics",
      "meaning": "You cannot do what was asked. Say so, then say what you can do.",
      "example": "\"Unable, {CS3}, request runway 31 instead.\"",
      "more": "Unable is always allowed. You are pilot in command and responsible for the safety of the flight. Do not accept an instruction you cannot do safely, such as a clearance into clouds or a speed you cannot fly.",
      "who": "pilot"
    },
    {
      "term": "Wilco",
      "category": "Basics",
      "meaning": "Will comply. I have understood and I will do it.",
      "example": "\"Wilco.\" (usually with a readback and your call sign)",
      "more": "It means \"received and will comply.\" It is not a readback. When a readback is needed (runway, hold short, altitude, heading), give the readback and your call sign instead of just saying wilco.",
      "who": "pilot"
    },
    {
      "term": "Roger",
      "category": "Basics",
      "meaning": "I received your last transmission. It does not mean yes, and it does not mean you will comply.",
      "example": "\"Roger.\" (for advisories and information only)",
      "more": "Use it for information such as an altimeter or traffic call. Never use \"roger\" as an answer to a question or to an instruction that needs a readback.",
      "who": "both"
    },
    {
      "term": "Affirm",
      "category": "Basics",
      "meaning": "Yes. Say \"affirm\" instead of \"yes,\" because it carries better on the radio.",
      "example": "\"Affirm, {CS3}.\"",
      "more": "Pair it with \"negative.\" Both are shorter and clearer than yes and no, especially on a noisy frequency.",
      "who": "both"
    },
    {
      "term": "Negative",
      "category": "Basics",
      "meaning": "No, or permission not granted, or that is not correct.",
      "example": "\"Negative, {CS3}.\"",
      "more": "Also used as \"negative contact\" when you do not see the traffic.",
      "who": "both"
    },
    {
      "term": "Read back",
      "category": "Basics",
      "meaning": "Repeat the instruction word for word so the controller knows you got it.",
      "example": "\"Hold short runway 31, {CS3}.\"",
      "more": "Always read back: runway assignments, hold short instructions, clearances to enter, land on, or cross a runway, altitudes, headings, and transponder codes. End with your call sign. A readback proves you heard it. It does not prove you understood it, so ask if you are unsure.",
      "who": "pilot"
    },
    {
      "term": "Verify",
      "category": "Basics",
      "meaning": "Please confirm that. Used when something does not make sense.",
      "example": "\"Verify cleared to land, {CS3}?\"",
      "more": "If a clearance sounds wrong, such as a runway that does not exist or a heading into a mountain, ask. Controllers make mistakes, and so do pilots.",
      "who": "both"
    },
    {
      "term": "Disregard",
      "category": "Basics",
      "meaning": "Ignore what I just said.",
      "example": "\"Disregard.\" / \"{CS3}, disregard the last call.\"",
      "more": "Use it to cancel a request you made by mistake. Say what you are cancelling so no one is confused.",
      "who": "both"
    },
    {
      "term": "Correction",
      "category": "Basics",
      "meaning": "I made a mistake. What I am about to say is right.",
      "example": "\"Altitude 2,500, correction 3,500.\"",
      "more": "Say it right after the error, then give the right number. Do not just repeat it faster.",
      "who": "both"
    },
    {
      "term": "Go ahead",
      "category": "Basics",
      "meaning": "I am ready for your message. Say it.",
      "example": "\"Palo Alto Ground, {CS}.\" / \"{CS3}, go ahead.\"",
      "more": "It does not mean \"go.\" It never means start your takeoff or enter a runway.",
      "who": "both"
    },
    {
      "term": "Radio check",
      "category": "Basics",
      "meaning": "Ask how well they hear you.",
      "example": "\"Palo Alto Ground, {CS}, radio check, 125.0.\" (\"loud and clear,\" or \"readability 3\")",
      "more": "Use it once, and only if you need it. Readability is rated 1 to 5, from unreadable to perfect.",
      "who": "pilot"
    },
    {
      "term": "Over and out",
      "category": "Basics",
      "meaning": "Mostly not used by pilots and controllers.",
      "example": "Not needed.",
      "more": "Say \"out\" only when you want the call to end and no reply is expected. Do not say \"over and out\" together; they mean opposite things. Most pilots simply end with their call sign.",
      "who": "both"
    },
    {
      "term": "Information",
      "category": "Basics",
      "meaning": "The letter of the current ATIS. Tell ATC you have it.",
      "example": "\"Palo Alto Ground, {CS}, information Echo, request taxi.\"",
      "more": "It saves the controller from repeating the weather, runway, and altimeter. If the ATIS changes while you are talking to ATC, they may tell you \"advise you have information Foxtrot.\"",
      "who": "pilot"
    },
    {
      "term": "Line up and wait",
      "category": "Pattern and tower",
      "meaning": "Enter the runway and wait for takeoff clearance. You are not cleared to take off.",
      "example": "\"{CS3}, runway 31, line up and wait.\" You: \"Line up and wait, runway 31, {CS3}.\"",
      "more": "This replaced the older \"position and hold\" in the US. You are on the runway, so stay alert and watch for traffic on final. If you are left waiting for more than a minute or so, ask.",
      "who": "atc"
    },
    {
      "term": "Cleared for takeoff",
      "category": "Pattern and tower",
      "meaning": "You may take off now.",
      "example": "\"{CS3}, runway 31, cleared for takeoff.\" You: \"Cleared for takeoff, runway 31, {CS3}.\"",
      "more": "It is the standard takeoff clearance. \"Cleared for the option\" and a touch-and-go clearance also let you take off. Without one of these, do not start your takeoff roll. Read back the runway and your call sign.",
      "who": "atc"
    },
    {
      "term": "Hold short",
      "category": "Pattern and tower",
      "meaning": "Stop before the runway or taxiway you were told to stay out of.",
      "example": "\"Taxi to runway 28L, hold short runway 28R.\" You: \"Hold short runway 28R, {CS3}.\"",
      "more": "Always read back a hold short. Do not cross the hold short line until you are told \"cross runway.\" This example uses Hayward (KHWD) runways, which have parallel runways to cross. A runway incursion is one of the most serious events you can cause.",
      "who": "atc"
    },
    {
      "term": "Closed traffic",
      "category": "Pattern and tower",
      "meaning": "Stay in the traffic pattern and fly another circuit.",
      "example": "\"On the go, make right closed traffic.\"",
      "more": "Closed traffic means you do not leave the pattern after the touch-and-go. The side (left or right) is the pattern direction for that runway. At Palo Alto it is right for runway 31 and left for 13. At San Carlos it is right for 30 and left for 12. Read it back, and turn only on the side you were told.",
      "who": "atc"
    },
    {
      "term": "On the go",
      "category": "Pattern and tower",
      "meaning": "The moment after the wheels touch on a touch-and-go, when you add power and take off again. Many airports use this phrase, but it is not official AIM phraseology.",
      "example": "\"Cleared for the option, on the go, make right closed traffic.\" You: \"Cleared for the option, on the go, right closed traffic, {CS3}.\"",
      "more": "It means \"once you take off from this touch-and-go, do this.\" It also applies to a go-around, where the instruction takes effect as soon as you are climbing. Read it back along with the clearance.",
      "who": "atc"
    },
    {
      "term": "Holding short",
      "category": "Pattern and tower",
      "meaning": "Your report that you are stopped before the runway, waiting.",
      "example": "\"Palo Alto Tower, {CS}, holding short runway 31, ready for departure, pattern work.\"",
      "more": "It tells the tower where you are, so the controller knows you are ready and which runway you are waiting for. It is not a request to enter the runway. Wait for \"cleared for takeoff\" or \"line up and wait.\"",
      "who": "pilot"
    },
    {
      "term": "Ready for departure",
      "category": "Pattern and tower",
      "meaning": "You have finished your checks and are ready to take off.",
      "example": "\"... holding short runway 31, ready for departure, pattern work.\"",
      "more": "It is a report, not a clearance. Say what you plan to do next (\"pattern work,\" \"northbound departure\") so the controller can plan around you.",
      "who": "pilot"
    },
    {
      "term": "Pattern work",
      "category": "Pattern and tower",
      "meaning": "Staying in the traffic pattern for practice takeoffs and landings.",
      "example": "\"... ready for departure, pattern work.\"",
      "more": "It tells the tower you will not leave the area, so the controller can fit you into the traffic. It also tells them to expect repeated touch-and-gos or landings.",
      "who": "pilot"
    },
    {
      "term": "Advise run-up complete",
      "category": "Ground",
      "meaning": "Tell Ground when you finish your engine run-up.",
      "example": "\"Runway 31, Yankee, Yankee 1, Zulu, will advise, {CS}.\"",
      "more": "You taxi to the run-up area, do your checks, and then call Ground to say you are done. \"Will advise\" in the readback means you will call. Do not call Tower until Ground sends you.",
      "who": "atc"
    },
    {
      "term": "Suggest",
      "category": "Ground",
      "meaning": "A controller suggestion, not an instruction. Often used for taxi routes outside the controlled area.",
      "example": "\"Suggest taxi via Yankee.\"",
      "more": "A \"suggest\" is advice you may follow or not. \"Taxi via\" is an instruction you must follow. If you want a different route, ask. At Palo Alto, the ramp-side taxiways are outside the movement area, so the controller can only suggest them.",
      "who": "atc"
    },
    {
      "term": "Contact",
      "category": "Ground",
      "meaning": "Change to another frequency and call that controller.",
      "example": "\"{CS}, contact Tower 118.6.\" You: \"118.6, {CS}.\"",
      "more": "Read back the frequency, change, and then check in with the new controller. Do not call before you are sure of the frequency.",
      "who": "atc"
    },
    {
      "term": "When able",
      "category": "Ground",
      "meaning": "Do it as soon as you can do it safely.",
      "example": "\"Turn left when able, contact Ground.\"",
      "more": "It lets you pick the moment, such as when your speed is slow enough for the turnoff. Do not stop on the runway to wait for the exact turn. Read it back with the direction.",
      "who": "atc"
    },
    {
      "term": "Number two, follow",
      "category": "Pattern and tower",
      "meaning": "You are second in line for the runway. Follow the airplane the controller named.",
      "example": "\"{CS}, number two, follow the Cessna on right base, runway 31, cleared to land.\" You: \"Traffic in sight, will follow, runway 31, number 2, cleared to land, {CS}.\"",
      "more": "Look for the airplane. Say \"traffic in sight\" only when you see it. You keep your own spacing, and you can go around if it is not safe.",
      "who": "atc"
    },
    {
      "term": "Terminating",
      "category": "Pattern and tower",
      "meaning": "You are done with pattern work and are going back to the ramp. Many airports use this word, but it is not official AIM phraseology.",
      "example": "\"Palo Alto Tower, {CS}, clear of runway 31, terminating.\"",
      "more": "Say it after you land and exit the runway on your last landing. It tells Tower you will not ask to take off again, so Tower gives you the route to the ramp. Until you say it, Tower expects you to keep working the pattern.",
      "who": "pilot"
    },
    {
      "term": "Monitor",
      "category": "Ground",
      "meaning": "Listen to that frequency, but do not call unless you need to.",
      "example": "\"{CS3}, taxi to the ramp via Zulu, Yankee 2, Juliet, monitor Ground.\" You: \"Taxi to the ramp via Zulu, Yankee 2, Juliet, monitor Ground, {CS3}.\"",
      "more": "\"Monitor\" means switch to the frequency and listen, so you hear Ground if it calls you. You do not check in. It is different from \"contact,\" where you do call. Read it back with your route.",
      "who": "atc",
      "watch": "Not enough: \"Monitor Ground.\" Monitor is part of the readback. It is never the whole readback. Read back the taxi route first, then say monitor Ground, then your call sign."
    },
    {
      "term": "Taxi back",
      "category": "Ground",
      "meaning": "After a full stop, taxi back to the runway for another takeoff.",
      "example": "\"{CS}, taxi back runway 31 via Zulu, each time.\" You: \"Taxi back runway 31 via Zulu, each time, {CS}.\"",
      "more": "The route changes by airport. At Palo Alto it is Zulu, at San Carlos it is Kilo. At Palo Alto, Tower gives it once, with \"each time,\" so you do not call after every landing. You still hold short of the runway and need a takeoff clearance every time.",
      "who": "atc"
    },
    {
      "term": "Cleared to land",
      "category": "Pattern and tower",
      "meaning": "You may land on that runway.",
      "example": "\"{CS3}, runway 31, cleared to land.\" You: \"Runway 31, cleared to land, {CS3}.\"",
      "more": "Until you hear it, plan for a go-around. Read back with the runway and your call sign. It is permission to land, and the plan is a full stop. It does not let you take off again; for a touch-and-go you need the option or a touch-and-go clearance.",
      "who": "atc"
    },
    {
      "term": "Cleared for the option",
      "category": "Pattern and tower",
      "meaning": "You may choose: touch and go, stop and go, low approach, or full stop.",
      "example": "\"{CS3}, runway 31, cleared for the option.\" You: \"Runway 31, cleared for the option, {CS3}.\"",
      "more": "Tell the tower what you plan in advance. The option also lets you go around when you decide. Compare it with \"cleared to land,\" which means you land and the plan is a full stop. With the option you choose touch-and-go, stop-and-go, low approach, or full stop, and you do not need to say which. It is mostly used in training so an instructor can change the plan as the approach develops.",
      "who": "atc"
    },
    {
      "term": "Touch and go",
      "category": "Pattern and tower",
      "meaning": "Land and take off again without stopping.",
      "example": "\"Palo Alto Tower, {CS}, downwind, request touch and go.\"",
      "more": "The tower has to clear you separately. Do not assume a \"cleared to land\" is a clearance for the next takeoff.",
      "who": "pilot"
    },
    {
      "term": "Full stop",
      "category": "Pattern and tower",
      "meaning": "Land, and stay on the ground.",
      "example": "\"Palo Alto Tower, {CS}, 3 miles south, full stop.\"",
      "more": "Often added to a call so the tower knows you will exit the runway.",
      "who": "pilot"
    },
    {
      "term": "Low approach",
      "category": "Pattern and tower",
      "meaning": "Fly down the runway at a safe altitude and go around without landing.",
      "example": "\"Request a low approach.\"",
      "more": "Used for practice or when the runway is not ready. You can still leave the pattern after.",
      "who": "pilot"
    },
    {
      "term": "Go around",
      "category": "Pattern and tower",
      "meaning": "Abandon the landing and climb away.",
      "example": "\"Going around, {CS3}.\" / ATC: \"{CS3}, go around.\"",
      "more": "Do it right away, then tell ATC. If ATC tells you to, do it now and ask questions later.",
      "who": "both"
    },
    {
      "term": "Make short approach",
      "category": "Pattern and tower",
      "meaning": "Turn to the runway sooner than normal.",
      "example": "\"{CS3}, make short approach.\"",
      "more": "Watch your altitude and spacing, and be ready to go around. If you cannot do it, say \"unable.\"",
      "who": "atc"
    },
    {
      "term": "Extend downwind",
      "category": "Pattern and tower",
      "meaning": "Fly the downwind leg farther before turning base.",
      "example": "\"{CS3}, extend downwind, I will call your base.\" You: \"Extend downwind, you will call my base, {CS3}.\" Later: \"{CS3}, turn base now, runway 31, cleared to land.\" You: \"Turn base, runway 31, cleared to land, {CS3}.\"",
      "more": "Keep your altitude, and do not turn base until the controller says so. Stay in the pattern and watch for the traffic you are following.",
      "who": "atc"
    },
    {
      "term": "Report",
      "category": "Pattern and tower",
      "meaning": "Call me at the point I name.",
      "example": "\"{CS3}, report midfield downwind.\" You: \"Wilco, {CS3}.\" Later: \"{CS3}, midfield downwind.\"",
      "more": "Say \"wilco\" for a report request, then make the call at that point. Do not make it early or late.",
      "who": "atc"
    },
    {
      "term": "CTAF / Unicom",
      "category": "Pattern and tower",
      "meaning": "The frequency used at a non-towered airport. No one is controlling. Say the airport name at the start and the end of each call.",
      "example": "\"San Carlos traffic, {CS}, 5 miles south, inbound for landing, San Carlos.\" (Used when the tower is closed.)",
      "more": "Say your calls in the blind: nobody tells you what to do, so you must listen, see, and avoid. A tower that closes changes the airport to a CTAF at the same frequency in many cases. Check the Chart Supplement.",
      "who": "pilot"
    },
    {
      "term": "Cross runway",
      "category": "Ground",
      "meaning": "Permission to cross the runway you were holding short of.",
      "example": "\"{CS3}, cross runway 28L.\" You: \"Cross runway 28L, {CS3}.\"",
      "more": "This example uses Hayward (KHWD) runways, since Palo Alto and San Carlos each have one runway. Clearance applies to one runway at a time. If there are two runways to cross, you will hear each one.",
      "who": "atc"
    },
    {
      "term": "Taxi via",
      "category": "Ground",
      "meaning": "The route you must follow on the surface.",
      "example": "\"{CS3}, runway 31, taxi via Yankee 1, Zulu.\"",
      "more": "Write it down. If you are not sure, \"say again\" or ask for progressive taxi. Read back the full route, and the hold short.",
      "who": "atc"
    },
    {
      "term": "Progressive taxi",
      "category": "Ground",
      "meaning": "Step-by-step directions to taxi when you are lost or the airport is complex.",
      "example": "\"Request progressive taxi.\"",
      "more": "Controllers can tell you every turn. Good to use at an unfamiliar airport.",
      "who": "pilot"
    },
    {
      "term": "Hold position",
      "category": "Ground",
      "meaning": "Stop where you are now.",
      "example": "\"{CS3}, hold position.\" You: \"Holding position, {CS3}.\"",
      "more": "Different from hold short. It means stop immediately and wait.",
      "who": "atc"
    },
    {
      "term": "Traffic in sight",
      "category": "Traffic",
      "meaning": "You can see the airplane the controller told you about.",
      "example": "\"Traffic in sight, {CS3}.\"",
      "more": "The controller may then ask you to follow or maintain visual separation. Keep your eyes on that airplane.",
      "who": "pilot"
    },
    {
      "term": "Looking for traffic",
      "category": "Traffic",
      "meaning": "You heard the traffic call but have not seen it yet.",
      "example": "\"Looking for the traffic, {CS3}.\"",
      "more": "Say it so ATC knows. If you do not see it, say \"negative contact.\"",
      "who": "pilot"
    },
    {
      "term": "Negative contact",
      "category": "Traffic",
      "meaning": "You do not see the traffic.",
      "example": "\"Negative contact, {CS3}.\"",
      "more": "Then keep looking. ATC may give you an update or tell you what to do next.",
      "who": "pilot"
    },
    {
      "term": "Traffic, o'clock",
      "category": "Traffic",
      "meaning": "A position of other traffic, using the clock face with 12 straight ahead.",
      "example": "ATC: \"Traffic, 2 o'clock, 3 miles, southbound, 2,500.\" You: \"Looking for traffic.\"",
      "more": "Distance is in miles, and altitude is the other airplane's altitude. Clock positions are relative to your track, not the nose, so a crosswind changes where it appears.",
      "who": "atc"
    },
    {
      "term": "Squawk",
      "category": "Radar and flight following",
      "meaning": "Set the transponder to the code ATC gives you.",
      "example": "\"{CS3}, squawk 4321.\" You: \"Squawk 4321, {CS3}.\"",
      "more": "Read back the code. Set it to the assigned code, and make sure it is on ALT. The standard VFR code is 1200.",
      "who": "atc"
    },
    {
      "term": "Ident",
      "category": "Radar and flight following",
      "meaning": "Press the IDENT button on the transponder.",
      "example": "\"{CS3}, squawk 4321 and ident.\"",
      "more": "Press it once only when told to. It makes your return stand out on the controller's screen.",
      "who": "atc"
    },
    {
      "term": "Radar contact",
      "category": "Radar and flight following",
      "meaning": "ATC sees you on radar and knows who you are.",
      "example": "\"{CS3}, radar contact, 3 south of Tracy.\"",
      "more": "From that point you are getting flight following. It does not separate you from other aircraft, so you still must see and avoid.",
      "who": "atc"
    },
    {
      "term": "Flight following",
      "category": "Radar and flight following",
      "meaning": "Radar traffic advisories on a VFR flight, given as workload permits.",
      "example": "\"NorCal Approach, {CS}, request VFR flight following.\" Then: \"{CS}, 3 south of Tracy, 3,500, request flight following to San Carlos.\"",
      "more": "It is not required and ATC can say no or end it. You remain responsible for avoiding airspace you are not cleared into. Have the destination and altitude ready. For maneuvers, have the area and altitude block ready.",
      "who": "pilot"
    },
    {
      "term": "Maneuvering (air work)",
      "category": "Radar and flight following",
      "meaning": "Practicing flight maneuvers in a practice area, such as steep turns and stalls.",
      "example": "\"{CS}, over SLAC, 3,500, request local traffic advisories, will be maneuvering in this area between 3 and 4 thousand feet.\"",
      "more": "\"Air work\" is a casual word. The standard words are \"maneuvers\" and \"practice area\". Tell ATC where you will be and the altitude block, and call again when you are done with maneuvers or leaving the practice area.",
      "who": "pilot"
    },
    {
      "term": "Practice area",
      "category": "Radar and flight following",
      "meaning": "The area where you fly maneuvers, away from the airport.",
      "example": "\"NorCal Approach, {CS}, done with maneuvers, leaving the practice area.\"",
      "more": "Pilots announce when they enter and leave the practice area. A practice area has no controller of its own. NorCal can give you traffic advisories while you are there if you ask.",
      "who": "pilot"
    },
    {
      "term": "VFR reporting point",
      "category": "Radar and flight following",
      "meaning": "A landmark pilots use to say where they are, such as SLAC.",
      "example": "\"{CS}, over SLAC, 3,500.\"",
      "more": "SLAC (the Linear Accelerator) is a VFR reporting point near Palo Alto. Charts list reporting points. Confirm it on the current chart.",
      "who": "pilot"
    },
    {
      "term": "Departure request",
      "category": "Ground",
      "meaning": "What you plan to do after takeoff, said when you ask for taxi.",
      "example": "\"Palo Alto Ground, {CS}, at the ramp, information Echo, request taxi, right Dumbarton departure, maneuvers over SLAC.\"",
      "more": "At Palo Alto, noise abatement departures include right Dumbarton and left Dumbarton on runway 31, right 270 and right 220 on runway 31, and left 270 on runway 13. At San Carlos they include Hillsdale, Oracle, Coyote Hills and Woodside. These are voluntary, so confirm the current procedure. At Palo Alto, Tower will deny all right downwind departures.",
      "who": "pilot"
    },
    {
      "term": "Radar services terminated",
      "category": "Radar and flight following",
      "meaning": "ATC is ending flight following.",
      "example": "\"{CS3}, radar services terminated, squawk VFR, frequency change approved.\" You: \"Squawk VFR, {CS3}.\"",
      "more": "Set the transponder to 1200 and switch to the next frequency (usually the airport CTAF or tower).",
      "who": "atc"
    },
    {
      "term": "Frequency change approved",
      "category": "Radar and flight following",
      "meaning": "You may leave this frequency.",
      "example": "\"{CS3}, frequency change approved.\"",
      "more": "You do not need to read it back unless asked. Change, then check in with the new controller.",
      "who": "atc"
    },
    {
      "term": "Remain clear of",
      "category": "Radar and flight following",
      "meaning": "Do not enter the airspace named.",
      "example": "\"{CS3}, remain clear of Class B airspace.\" You: \"Remain clear of Class B, {CS3}.\"",
      "more": "It is often a limit you will hear near SFO. Entering Class B without a clearance is a violation, so check your position and turn away if you are unsure.",
      "who": "atc"
    },
    {
      "term": "Cleared into Class B",
      "category": "Radar and flight following",
      "meaning": "You can fly into the Class B airspace.",
      "example": "\"{CS3}, cleared into the Bravo airspace, maintain 3,000.\" You: \"Cleared into the Bravo airspace, maintain 3,000, {CS3}.\"",
      "more": "The phrase \"cleared\" is required. Hearing your call sign or \"radar contact\" does not give you permission. Student pilots need an instructor endorsement to fly in Class B.",
      "who": "atc"
    },
    {
      "term": "Position report",
      "category": "Radar and flight following",
      "meaning": "A call that tells who, where, and how high.",
      "example": "\"San Carlos traffic, {CS}, 2 miles north at 1,500, inbound for landing.\"",
      "more": "Who you are talking to, who you are, where you are, altitude, and what you intend. In that order.",
      "who": "pilot"
    },
    {
      "term": "Pan-pan",
      "category": "Emergency",
      "meaning": "Urgent, not yet life threatening. You need help soon.",
      "example": "\"Pan-pan, pan-pan, pan-pan, {CS}, ...\"",
      "more": "Say it three times. It gets priority handling without the full declaration of a mayday. If it gets worse, upgrade to mayday.",
      "who": "pilot"
    },
    {
      "term": "Mayday",
      "category": "Emergency",
      "meaning": "Distress. You are in grave danger and need help now.",
      "example": "\"Mayday, mayday, mayday, {CS}, engine failure, 5 miles south, 2,500, landing in a field.\"",
      "more": "Say it early. Declaring uses the pilot in command emergency authority. Squawk 7700 if time allows, and give the nature of the problem, position, altitude, and intentions. No paperwork should stop you from declaring.",
      "who": "pilot"
    },
    {
      "term": "Emergency frequency 121.5",
      "category": "Emergency",
      "meaning": "The international emergency frequency.",
      "example": "\"Mayday, mayday, mayday\" on 121.5 if you cannot reach anyone on the current frequency.",
      "more": "Many airplanes keep a second radio set to it. Know how to tune it, and know the transponder emergency code 7700.",
      "who": "pilot"
    },
    {
      "term": "Phonetic letters",
      "category": "Numbers and letters",
      "meaning": "Alpha, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliet, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.",
      "example": "\"Cessna one two three sierra papa.\"",
      "more": "Use them for your tail number, taxiway names, and ATIS letters. Taxiway \"Yankee 1\" is said \"Yankee one.\"",
      "who": "both"
    },
    {
      "term": "Number pronunciation",
      "category": "Numbers and letters",
      "meaning": "Say each digit separately. Nine is \"niner.\" The AIM also lists \"tree\" for 3 and \"fife\" for 5, and ATC may say them.",
      "example": "\"Runway two niner.\" \"Heading zero niner zero.\" \"Altimeter three zero zero niner.\" \"Squawk four niner two one.\"",
      "more": "Altitudes are said as thousands and hundreds: 2,500 is \"two thousand five hundred.\" Headings are three digits: 090 is \"zero niner zero.\" Frequencies are said digit by digit, with \"point\" for the decimal. Check the AIM for the full set (the AIM also lists \"tree\" and \"fife\" for three and five).",
      "who": "both",
      "watch": "NINE is always said NINER. Say \"niner\" every time: runway 29, heading 090, altimeter 3009, any number with a 9. It is said NINE-er so it cannot be mistaken for another number on a noisy radio. The Listen voice says niner too, so listen for it."
    },
    {
      "term": "Altimeter setting",
      "category": "Numbers and letters",
      "meaning": "The pressure value you set in the Kollsman window.",
      "example": "\"Altimeter three zero zero two.\"",
      "more": "It is given in inches of mercury and is part of the ATIS. Set it, then check that your altimeter reads field elevation within the limit.",
      "who": "both"
    },
    {
      "term": "Time (Zulu)",
      "category": "Numbers and letters",
      "meaning": "Time in UTC, written with a Z, used in weather and ATIS.",
      "example": "\"Time two one five three Zulu.\"",
      "more": "ATIS times are in Zulu. Pacific time is 8 hours behind during standard time and 7 hours during daylight time, so convert before you rely on it.",
      "who": "both"
    }
  ],
  "airports": [
    {
      "id": "KPAO",
      "name": "Palo Alto (KPAO)",
      "atisName": "Palo Alto Airport",
      "freqs": [
        [
          "ATIS",
          "135.275",
          "Continuous"
        ],
        [
          "Ground",
          "125.0",
          "Tower hours 0700 to 2100 local"
        ],
        [
          "Tower / CTAF",
          "118.6",
          "0700 to 2100 local"
        ],
        [
          "NorCal Approach",
          "120.1 or 133.95 or 134.5",
          "Check the chart for your direction"
        ],
        [
          "NorCal Departure",
          "121.3 or 124.175",
          "Verify"
        ]
      ],
      "facts": [
        "Runway 13/31, 2,443 by 70 ft.",
        "Pattern: right traffic for runway 31, left traffic for runway 13.",
        "Pattern altitude: 800 ft MSL on the bay (northeast) side, 1,000 ft MSL on the peninsula (southwest) side.",
        "The airport lies under SFO Class B airspace. Tower direction overrides the noise abatement procedures."
      ],
      "runways": [
        {
          "id": "31",
          "ct": "right",
          "route": "Yankee, Yankee 1, Zulu",
          "outmove": "Yankee 1, Zulu",
          "outsug": "Yankee",
          "ramproute": "Zulu, Yankee 2, Juliet",
          "rampmove": "Zulu, Yankee 2",
          "rampsug": "Juliet",
          "turn": "left",
          "dep": "right Dumbarton departure",
          "depwhat": "Turn right 10 degrees on takeoff and climb over the bay. Fly to the Dumbarton Auto Bridge, then turn left over the peninsula or to the south. Cross Highway 101 at or above 1,500 feet.",
          "wind": 310
        },
        {
          "id": "13",
          "ct": "left",
          "route": "Juliet, Yankee, Yankee 3, Zulu",
          "outmove": "Yankee 3, Zulu",
          "outsug": "Juliet, Yankee",
          "holdroute": "Juliet, Yankee, hold short of Yankee 3",
          "ramproute": "Zulu, Yankee 1, Yankee",
          "rampmove": "Zulu, Yankee 1",
          "rampsug": "Yankee",
          "turn": "right",
          "dep": "left 270 departure",
          "depwhat": "Turn left after takeoff and climb over the bay while turning 270 degrees to the west. Cross Highway 101 at or above 1,500 feet.",
          "wind": 130
        }
      ],
      "scripts": [
        {
          "phase": "Before you call",
          "title": "Get the ATIS",
          "lines": [
            [
              "ATIS",
              "{ATIS}"
            ],
            [
              "You",
              "(Write it on your ATIS sheet: the letter, the wind, the runway, and the altimeter. Then use the letter on your first call.)"
            ]
          ],
          "tip": "Palo Alto ATIS is on 135.275. This sample is made-up weather.",
          "why": "Listen to the ATIS before you call anyone. It gives you the wind, the runway, the altimeter, and the letter you will say on your first call. A real flight starts here."
        },
        {
          "phase": "Ground",
          "title": "Request taxi",
          "lines": [
            [
              "You",
              "Palo Alto Ground, {CS}, on taxiway [Tango or Sierra], information {INFO}, request taxi for pattern work."
            ],
            [
              "ATC",
              "{CS}, Palo Alto Ground. Runway {RWY}, taxi via {OUTMOVE}, suggest {OUTSUG}, advise run-up complete."
            ],
            [
              "You",
              "Runway {RWY}, {OUTSUG}, {OUTMOVE}, will advise, {CS}."
            ]
          ],
          "tip": "\"Taxi\" is a control instruction: follow the route you were given. The ramp-side taxiway ({OUTSUG}) is not controlled by Ground, so Ground can only suggest it. Read the route back in the order you will drive it. Ground may also say \"advise run-up complete\". Then you read back \"will advise\". If you want a different route, ask Ground first.",
          "why": "You speak first: who you are calling, who you are, where you are, the ATIS letter, and what you want. ATC answers with the runway and route, and you read those back so they know you heard them right."
        },
        {
          "phase": "Ground",
          "title": "Request taxi for maneuvers",
          "lines": [
            [
              "You",
              "Palo Alto Ground, {CS}, at the ramp, information {INFO}, request taxi, {DEP}, maneuvers over SLAC, request traffic advisories."
            ],
            [
              "ATC",
              "{CS}, Palo Alto Ground. Runway {RWY}, taxi via {OUTMOVE}, suggest {OUTSUG}, advise run-up complete."
            ],
            [
              "You",
              "Runway {RWY}, {OUTSUG}, {OUTMOVE}, will advise, {CS}."
            ]
          ],
          "tip": "Say your departure request when you ask for taxi: {DEP} for runway {RWY}. {DEPWHAT} For Fremont, say \"over Fremont\". If the practice area is close enough for the airport controllers to see you, ask for traffic advisories. For a longer trip, ask for flight following. Ground may or may not give you a squawk code.",
          "why": "When you ask for taxi, say what you plan after takeoff: your departure request, where you will do maneuvers, and what ATC service you want. Ground then gives you the route, and you read it back."
        },
        {
          "phase": "Ground",
          "title": "Taxi with a hold short",
          "rwys": [
            "13"
          ],
          "lines": [
            [
              "ATC",
              "{CS}, runway {RWY}, taxi via {HOLDROUTE}."
            ],
            [
              "You",
              "Runway {RWY}, {HOLDROUTE}, {CS}."
            ]
          ],
          "tip": "Sometimes Ground tells you to hold short of a taxiway. Read it back exactly, and stop before that taxiway until you are told to continue.",
          "why": "Ground gives you a route that stops short of a taxiway. Read back the whole route including the hold short, and stop there until you are told to continue."
        },
        {
          "phase": "Ground",
          "title": "Hold short and run-up complete",
          "lines": [
            [
              "You",
              "Palo Alto Ground, {CS}, run-up complete."
            ],
            [
              "ATC",
              "{CS}, hold short runway {RWY}."
            ],
            [
              "You",
              "Hold short runway {RWY}, {CS}."
            ],
            [
              "ATC",
              "{CS}, contact Tower 118.6."
            ],
            [
              "You",
              "118.6, {CS}."
            ]
          ],
          "tip": "Ground asked you to advise when the run-up is done, so you call first with just \"run-up complete\". Then Ground tells you where to hold. Always read back hold-short instructions.",
          "why": "A hold short instruction keeps you off the runway, so it is always read back. When you finish the run-up you tell Ground, and Ground sends you to Tower."
        },
        {
          "phase": "Takeoff",
          "title": "Takeoff for pattern work",
          "lines": [
            [
              "You",
              "Palo Alto Tower, {CS}, holding short runway {RWY}, ready for departure, pattern work."
            ],
            [
              "ATC",
              "{CS}, Palo Alto Tower, runway {RWY}, cleared for takeoff."
            ],
            [
              "You",
              "Cleared for takeoff runway {RWY}, {CS}."
            ]
          ],
          "tip": "You make this call every cycle, even after a taxi back. If you are told to line up and wait, read it back and wait.",
          "why": "You tell Tower where you are (holding short of the runway) and what you want, every cycle, even after a taxi back. Only \"cleared for takeoff\" lets you take off. You read back the clearance and the runway."
        },
        {
          "phase": "Takeoff",
          "title": "Takeoff for maneuvers",
          "lines": [
            [
              "You",
              "Palo Alto Tower, {CS}, holding short runway {RWY}, ready for departure, {DEP}."
            ],
            [
              "ATC",
              "{CS}, Palo Alto Tower, runway {RWY}, cleared for takeoff."
            ],
            [
              "You",
              "Cleared for takeoff runway {RWY}, {CS}."
            ]
          ],
          "tip": "Repeat your departure request when you call ready: {DEP}. Make the request clearly. At Palo Alto, Tower will deny all right downwind departures. If Tower gives you a different departure, read back what Tower gave you. Draft wording: confirm it with your instructor.",
          "why": "You repeat your departure request when you call ready, so Tower can plan your takeoff. Only \"cleared for takeoff\" lets you take off. You read back the clearance and the runway."
        },
        {
          "phase": "Pattern",
          "title": "Touch-and-go",
          "lines": [
            [
              "ATC",
              "{CS}, runway {RWY}, cleared for the option. On the go, make {CT} closed traffic."
            ],
            [
              "You",
              "Cleared for the option runway {RWY}, on the go {CT} closed traffic, {CS}."
            ]
          ],
          "tip": "You make no call on downwind. Tower sees you and gives the option. Read back the runway and the closed traffic instruction.",
          "why": "You do not call on downwind. Tower sees you and gives you \"cleared for the option,\" which lets you choose what to do. \"On the go, make closed traffic\" tells you where to fly after the touch-and-go. Read back both."
        },
        {
          "phase": "Pattern",
          "title": "Follow traffic and go around",
          "lines": [
            [
              "ATC",
              "{CS}, number two, follow the Cessna on {CT} base, runway {RWY}, cleared to land."
            ],
            [
              "You",
              "Traffic in sight, will follow, runway {RWY}, number 2, cleared to land, {CS}."
            ],
            [
              "You",
              "(If you go around) {CS}, going around."
            ]
          ],
          "tip": "If you do not see the traffic, say \"Looking for traffic, {CS}\".",
          "why": "ATC puts you in a sequence behind another airplane. When Tower gives you a number, say it back (\"number two\"). Say \"traffic in sight\" only when you really see it, then read back the runway and your clearance."
        },
        {
          "phase": "Landing",
          "title": "Landing and taxi back (first full stop)",
          "lines": [
            [
              "ATC",
              "{CS}, runway {RWY}, cleared to land."
            ],
            [
              "You",
              "Cleared to land runway {RWY}, {CS}."
            ],
            [
              "ATC",
              "{CS}, taxi back runway {RWY} via Zulu, each time."
            ],
            [
              "You",
              "Taxi back runway {RWY} via Zulu, each time, {CS}."
            ]
          ],
          "tip": "No \"full stop\" call is needed here. Tower gives the taxi-back route once, after your first full stop. After that you do not call after each landing: taxi back via Zulu, hold short of the runway, and call ready for departure again. You still need a takeoff clearance every time. Clear the runway fully before you taxi.",
          "why": "At Palo Alto you do not ask for a full stop. Tower clears you to land and you read it back. After the first full stop, Tower gives you the taxi-back route once, with \"each time.\" You read it back. After that you do not need to call after every landing: you taxi back the same way, hold short of the runway, and ask for departure again."
        },
        {
          "phase": "Landing",
          "title": "Terminating",
          "lines": [
            [
              "You",
              "Palo Alto Tower, {CS}, clear of runway {RWY}, terminating."
            ],
            [
              "ATC",
              "{CS}, taxi via {RAMPMOVE}, suggest {RAMPSUG} to the ramp, monitor Ground."
            ],
            [
              "You",
              "Taxi via {RAMPMOVE}, {RAMPSUG} to the ramp, monitor Ground, {CS}."
            ]
          ],
          "tip": "Say \"terminating\" when you are done with pattern work. \"Monitor Ground\" is part of the readback, never all of it: read back the route first. Tower instructs you on the movement side ({RAMPMOVE}). The ramp-side taxiway ({RAMPSUG}) is not controlled by tower, so tower can only suggest it. Tower sometimes adds \"monitor Ground,\" so read it back when you hear it.",
          "why": "When you are done with pattern work, you tell Tower you are clear of the runway and terminating. Tower then gives you the route to the ramp, and sometimes tells you to monitor Ground. You read back the route and the monitor instruction."
        },
        {
          "phase": "Arrival",
          "title": "Inbound to Palo Alto",
          "lines": [
            [
              "You",
              "Palo Alto Tower, {CS}, [position], [altitude], inbound for landing, information {INFO}."
            ],
            [
              "ATC",
              "{CS}, Palo Alto Tower, make {CT} traffic runway {RWY}."
            ],
            [
              "You",
              "{CTU} traffic runway {RWY}, {CS}."
            ]
          ],
          "tip": "Get the ATIS before you call. Say the letter on the first call.",
          "why": "On the first call, give your position, altitude, and the ATIS letter. ATC then tells you how to enter the pattern, and you read it back."
        }
      ],
      "atis": "Palo Alto Airport information Echo. Time 2153 Zulu. Wind 310 at 8. Visibility 10. Sky clear. Temperature 18, dewpoint 9. Altimeter 3002. Landing and departing runway 31. Advise on initial contact you have information Echo."
    },
    {
      "id": "KSQL",
      "name": "San Carlos (KSQL)",
      "atisName": "San Carlos Airport",
      "freqs": [
        [
          "ATIS / AWOS",
          "125.9",
          "Continuous"
        ],
        [
          "Ground",
          "118.025",
          ""
        ],
        [
          "Tower / CTAF",
          "119.0",
          "0700 to 2100 local"
        ],
        [
          "NorCal Approach",
          "133.95, 135.65 or 125.35",
          "Verify"
        ],
        [
          "NorCal Departure",
          "135.65",
          "Verify"
        ]
      ],
      "facts": [
        "Runway 12/30, 2,621 by 75 ft.",
        "Pattern: fixed-wing right traffic for runway 30, left traffic for runway 12.",
        "Pattern altitude: 800 ft AGL (about 806 ft MSL).",
        "When the tower is closed, activate the runway lights and end identifier lights on 119.0."
      ],
      "runways": [
        {
          "id": "30",
          "ct": "right",
          "route": "Juliet",
          "backroute": "Kilo",
          "ramproute": "Juliet",
          "turn": "left",
          "dep": "Woodside departure",
          "depwhat": "Fly straight out until just past the diamond-shaped waterway, then turn right downwind. Continue until abeam Woodside Road, then turn right toward the southwest.",
          "wind": 300
        },
        {
          "id": "12",
          "ct": "left",
          "route": "Juliet",
          "backroute": "Kilo",
          "ramproute": "Juliet",
          "turn": "right",
          "dep": "Woodside departure",
          "depwhat": "Turn left to 100 degrees. Continue upwind until abeam Woodside Road, then turn right toward the southwest.",
          "wind": 120
        }
      ],
      "scripts": [
        {
          "phase": "Before you call",
          "title": "Get the ATIS",
          "lines": [
            [
              "ATIS",
              "{ATIS}"
            ],
            [
              "You",
              "(Write it on your ATIS sheet: the letter, the wind, the runway, and the altimeter. Then use the letter on your first call.)"
            ]
          ],
          "tip": "San Carlos ATIS / AWOS is on 125.9. This sample is made-up weather.",
          "why": "Listen to the ATIS before you call anyone. It gives you the wind, the runway, the altimeter, and the letter you will say on your first call. A real flight starts here."
        },
        {
          "phase": "Ground",
          "title": "Request taxi",
          "lines": [
            [
              "You",
              "San Carlos Ground, {CS}, at the ramp, information {INFO}, request taxi for pattern work."
            ],
            [
              "ATC",
              "{CS}, San Carlos Ground, runway {RWY}, taxi via {ROUTE}, hold short runway {RWY}."
            ],
            [
              "You",
              "Runway {RWY}, {ROUTE}, hold short runway {RWY}, {CS}."
            ]
          ],
          "tip": "From the ramp it is usually just Juliet, and the hold short comes with the same instruction. Read all of it back.",
          "why": "You speak first: who you are calling, who you are, where you are, the ATIS letter, and what you want. ATC answers with the runway and route, and you read those back so they know you heard them right."
        },
        {
          "phase": "Ground",
          "title": "Request taxi for maneuvers",
          "lines": [
            [
              "You",
              "San Carlos Ground, {CS}, at the ramp, information {INFO}, request taxi, {DEP}, maneuvers over SLAC, request traffic advisories."
            ],
            [
              "ATC",
              "{CS}, San Carlos Ground, runway {RWY}, taxi via {ROUTE}, hold short runway {RWY}."
            ],
            [
              "You",
              "Runway {RWY}, {ROUTE}, hold short runway {RWY}, {CS}."
            ]
          ],
          "tip": "Say your departure request when you ask for taxi: {DEP} for runway {RWY}. {DEPWHAT} If the practice area is close enough for the airport controllers to see you, ask for traffic advisories. For a longer trip, ask for flight following. Ground may or may not give you a squawk code.",
          "why": "When you ask for taxi, say what you plan after takeoff: your departure request, where you will do maneuvers, and what ATC service you want. Ground then gives you the route, and you read it back."
        },
        {
          "phase": "Takeoff",
          "title": "Ready for departure, maneuvers",
          "lines": [
            [
              "You",
              "San Carlos Tower, {CS}, holding short runway {RWY}, ready for departure, {DEP}."
            ],
            [
              "ATC",
              "{CS}, San Carlos Tower, runway {RWY}, cleared for takeoff."
            ],
            [
              "You",
              "Cleared for takeoff runway {RWY}, {CS}."
            ]
          ],
          "tip": "Repeat your departure request when you call ready: {DEP}. This is voluntary noise abatement (2019 brochure), so confirm the current procedure. Draft wording: confirm it with your instructor.",
          "why": "You repeat your departure request when you call ready, so Tower can plan your takeoff. Only \"cleared for takeoff\" lets you take off. You read back the clearance and the runway."
        },
        {
          "phase": "Takeoff",
          "title": "Ready for departure",
          "lines": [
            [
              "You",
              "San Carlos Tower, {CS}, holding short runway {RWY}, ready for departure, pattern work."
            ],
            [
              "ATC",
              "{CS}, San Carlos Tower, runway {RWY}, cleared for takeoff."
            ],
            [
              "You",
              "Cleared for takeoff runway {RWY}, {CS}."
            ]
          ],
          "tip": "If the tower says line up and wait, read it back. Voluntary noise abatement (2019 brochure): on 30, fly straight out until past the diamond-shaped waterway, reduce power, and delay the downwind turn until 800 ft. On 12, turn left to 100 degrees as soon as it is safe. Confirm the current procedures.",
          "why": "You tell Tower where you are (holding short of the runway) and what you want, every cycle, even after a taxi back. Only \"cleared for takeoff\" lets you take off. You read back the clearance and the runway."
        },
        {
          "phase": "Pattern",
          "title": "Touch-and-go",
          "lines": [
            [
              "ATC",
              "{CS}, runway {RWY}, cleared for the option. On the go, make {CT} closed traffic."
            ],
            [
              "You",
              "Cleared for the option runway {RWY}, on the go {CT} closed traffic, {CS}."
            ]
          ],
          "tip": "You make no call on downwind. Do not do touch-and-go or full stop taxi-back when the tower is closed, and pattern work has voluntary start and end times (see the brochure; confirm the current hours).",
          "why": "You do not call on downwind. Tower sees you and gives you \"cleared for the option,\" which lets you choose what to do. \"On the go, make closed traffic\" tells you where to fly after the touch-and-go. Read back both."
        },
        {
          "phase": "Pattern",
          "title": "Extend downwind",
          "lines": [
            [
              "ATC",
              "{CS}, extend downwind, I will call your base."
            ],
            [
              "You",
              "Extend downwind, you will call my base, {CS}."
            ],
            [
              "ATC",
              "{CS}, turn base now, runway {RWY}, cleared to land."
            ],
            [
              "You",
              "Turn base, runway {RWY}, cleared to land, {CS}."
            ]
          ],
          "tip": "Keep scanning for the traffic you are following. Sometimes Tower says only \"extend downwind\" and still calls your base later.",
          "why": "ATC needs more space between airplanes, so they ask you to fly farther. Read it back and keep scanning. Do not turn base until they call it."
        },
        {
          "phase": "Landing",
          "title": "Full stop",
          "lines": [
            [
              "You",
              "San Carlos Tower, {CS}, full stop, runway {RWY}."
            ],
            [
              "ATC",
              "{CS}, runway {RWY}, cleared to land."
            ],
            [
              "You",
              "Cleared to land runway {RWY}, {CS}."
            ],
            [
              "ATC",
              "{CS}, turn {TURN} when able, contact Ground."
            ],
            [
              "You",
              "{TURN} when able, Ground, {CS}."
            ]
          ],
          "tip": "Clear the runway and then change frequency.",
          "why": "You tell Tower you are landing and stopping, and Tower clears you to land. After landing, Tower tells you where to turn off and which frequency comes next."
        },
        {
          "phase": "Landing",
          "title": "Full stop, taxi back for another takeoff",
          "lines": [
            [
              "You",
              "San Carlos Ground, {CS}, clear of runway {RWY}, request taxi back."
            ],
            [
              "ATC",
              "{CS}, San Carlos Ground, taxi via {BACKROUTE}, hold short runway {RWY}."
            ],
            [
              "You",
              "Taxi via {BACKROUTE}, hold short runway {RWY}, {CS}."
            ]
          ],
          "tip": "Taxiing back for another takeoff is via Kilo. You still hold short and get a takeoff clearance each time.",
          "why": "After landing you want to go back to the runway for another takeoff, so you ask Ground to taxi back. The taxi-back route at San Carlos is Kilo. You still hold short of the runway and get a takeoff clearance each time."
        },
        {
          "phase": "Landing",
          "title": "Full stop, taxi to the ramp",
          "lines": [
            [
              "You",
              "San Carlos Ground, {CS}, clear of runway {RWY}, taxi to the ramp."
            ],
            [
              "ATC",
              "{CS}, San Carlos Ground, taxi via {RAMPROUTE}."
            ],
            [
              "You",
              "Taxi via {RAMPROUTE}, {CS}."
            ]
          ],
          "tip": "From the runway the route to the ramp is Juliet. The WVFC ramp is north of the tower.",
          "why": "When you are finished, you tell Ground you are clear of the runway and want to go to the ramp. From the runway the route to the ramp is Juliet. Read the route back."
        },
        {
          "phase": "Arrival",
          "title": "Inbound to San Carlos",
          "lines": [
            [
              "You",
              "San Carlos Tower, {CS}, [position], [altitude], inbound for landing, information {INFO}."
            ],
            [
              "ATC",
              "{CS}, San Carlos Tower, make {CT} traffic runway {RWY}."
            ],
            [
              "You",
              "{CTU} traffic runway {RWY}, {CS}."
            ]
          ],
          "tip": "Say the ATIS letter on the first call.",
          "why": "On the first call, give your position, altitude, and the ATIS letter. ATC then tells you how to enter the pattern, and you read it back."
        }
      ],
      "atis": "San Carlos Airport information Hotel. Time 1953 Zulu. Wind 280 at 12, gusting 18. Visibility 6, haze. Few clouds at 2,500. Temperature 22, dewpoint 11. Altimeter 2989. Landing and departing runway 30. Notice to air missions: birds in the vicinity of the airport. Advise on initial contact you have information Hotel."
    }
  ],
  "flightFollowing": [
    {
      "title": "Ask for flight following",
      "lines": [
        [
          "You",
          "NorCal Approach, {CS}, request VFR flight following."
        ],
        [
          "ATC",
          "{CS}, NorCal Approach, say request."
        ],
        [
          "You",
          "{CS}, [position, for example 3 south of Tracy], [altitude], [climbing or level], request flight following to [destination]."
        ],
        [
          "ATC",
          "{CS}, NorCal Approach, squawk 4321."
        ],
        [
          "You",
          "Squawk 4321, {CS}."
        ],
        [
          "ATC",
          "{CS}, radar contact, [position]."
        ],
        [
          "You",
          "(No reply needed unless asked.)"
        ]
      ],
      "tip": "The first call is short. When Approach says \"say request,\" give your position, altitude, and destination. Sometimes they give the squawk first. Draft wording: confirm it with how NorCal answers. Student pilots can add \"student pilot\".",
      "why": "You make a short first call. ATC says \"say request\" or gives a squawk code. You then give your position, altitude, and destination. After you read it back and ATC says \"radar contact,\" you are being watched on radar. You still look outside."
    },
    {
      "title": "Flight following for maneuvers",
      "lines": [
        [
          "You",
          "NorCal Approach, {CS}, request traffic advisories."
        ],
        [
          "ATC",
          "{CS}, NorCal Approach, say request."
        ],
        [
          "You",
          "{CS}, over SLAC, 3,500, request local traffic advisories, will be maneuvering in this area between 3 and 4 thousand feet."
        ],
        [
          "ATC",
          "{CS}, NorCal Approach, squawk 4321."
        ],
        [
          "You",
          "Squawk 4321, {CS}."
        ],
        [
          "ATC",
          "{CS}, radar contact."
        ]
      ],
      "tip": "Say where you will be and the altitude block you will use, so ATC knows where to watch for you. You can say \"over Fremont\" instead of \"over SLAC\". Sometimes ATC gives no squawk code. Draft wording: confirm it with how NorCal answers.",
      "why": "You make a short first call. ATC says \"say request\". You then say where you are, your altitude, what service you want and the altitude block you will use. ATC gives you a squawk code and finds you on radar."
    },
    {
      "title": "Ask Ground for advisories before you taxi",
      "lines": [
        [
          "You",
          "{APT} Ground, {CS}, at the ramp, information {INFO}, request taxi, {DEP}, maneuvers over SLAC, request flight following."
        ],
        [
          "ATC",
          "{CS}, {APT} Ground, runway {RWY}, taxi via {ROUTE}, squawk 4321."
        ],
        [
          "You",
          "Runway {RWY}, {ROUTE}, squawk 4321, {CS}."
        ]
      ],
      "tip": "You can ask Ground for traffic advisories or flight following before you taxi. If the practice area is close (about 10 miles), traffic advisories are enough. Sometimes Ground gives no squawk code. If you do not get one, read back the taxi instructions and carry on. You can ask NorCal again once you are in the air. Draft wording: confirm it with your instructor.",
      "why": "Ground can start radar service before you take off. You say your departure request and what service you want. Ground may give you a squawk code with the taxi instructions. You read back all of it."
    },
    {
      "title": "Done with maneuvers",
      "lines": [
        [
          "You",
          "NorCal Approach, {CS}, done with maneuvers, leaving the practice area, returning to {APT}."
        ],
        [
          "ATC",
          "{CS}, radar services terminated, squawk VFR, frequency change approved."
        ],
        [
          "You",
          "Squawk VFR, {CS}."
        ]
      ],
      "tip": "Call before you leave the practice area, so ATC stops watching for you there. If you want advisories back to the airport, say \"request flight following back to {APT}\" instead. Squawk VFR means 1200. This is a pilot habit, not an FAA phrase.",
      "why": "You tell ATC you are finished, so they stop watching for you in the practice area. ATC ends radar service and you reset the transponder."
    },
    {
      "title": "Handoff to the next controller",
      "lines": [
        [
          "ATC",
          "{CS}, contact NorCal Approach on 133.95."
        ],
        [
          "You",
          "133.95, {CS}."
        ],
        [
          "You",
          "NorCal Approach, {CS}, [altitude]."
        ]
      ],
      "tip": "Listen first. The next controller already knows you are coming and will ask if they need you.",
      "why": "ATC passes you to the next controller. You read back the frequency, change, and then check in with your altitude."
    },
    {
      "title": "End flight following",
      "lines": [
        [
          "ATC",
          "{CS}, radar services terminated, squawk VFR, frequency change approved."
        ],
        [
          "You",
          "Squawk VFR, {CS}."
        ]
      ],
      "tip": "Squawk VFR means set 1200. You can also ask: \"NorCal, {CS}, cancel flight following\".",
      "why": "ATC stops radar service and tells you to squawk 1200. You read back the code and leave the frequency when they approve it."
    },
    {
      "title": "If ATC says \"unable\"",
      "lines": [
        [
          "ATC",
          "{CS}, unable flight following, workload."
        ],
        [
          "You",
          "{CS}, thank you, [say what you will do next]."
        ]
      ],
      "tip": "Keep your eyes outside. Use your own traffic scan.",
      "why": "ATC cannot take you. That is normal and it is not a problem. Say thanks, and keep flying and looking outside."
    }
  ],
  "drills": [
    {
      "title": "Taxi with a hold short",
      "atc": "{CS}, Palo Alto Ground, runway 31, taxi via Yankee 1, Zulu, hold short runway 31.",
      "must": [
        "Runway 31",
        "Taxi route (Yankee 1, Zulu)",
        "Hold short",
        "Call sign"
      ],
      "example": "Runway 31, Yankee 1, Zulu, hold short runway 31, {CS}."
    },
    {
      "title": "Cleared for takeoff",
      "atc": "{CS}, Palo Alto Tower, wind 310 at 8, runway 31, cleared for takeoff.",
      "must": [
        "Cleared for takeoff",
        "Runway 31",
        "Call sign"
      ],
      "example": "Cleared for takeoff runway 31, {CS}."
    },
    {
      "title": "Follow traffic, cleared to land",
      "atc": "{CS}, number two, follow the Cessna on right base, runway 31, cleared to land.",
      "must": [
        "The number ATC gave you",
        "Traffic acknowledged",
        "Cleared to land",
        "Runway 31",
        "Call sign"
      ],
      "example": "Traffic in sight, will follow, runway 31, number 2, cleared to land, {CS}."
    },
    {
      "title": "Altitude and heading",
      "atc": "{CS}, NorCal Approach, climb and maintain 3,500, turn left heading 270.",
      "must": [
        "Altitude 3,500",
        "Left heading 270",
        "Call sign"
      ],
      "example": "Climb and maintain 3,500, left heading 270, {CS}."
    },
    {
      "title": "Squawk code",
      "atc": "{CS}, NorCal Approach, squawk 4521.",
      "must": [
        "Code 4521",
        "Call sign"
      ],
      "example": "Squawk 4521, {CS}."
    },
    {
      "title": "Frequency change",
      "atc": "{CS}, contact NorCal Approach on 133.95.",
      "must": [
        "Frequency 133.95",
        "Call sign"
      ],
      "example": "133.95, {CS}."
    },
    {
      "title": "Traffic call",
      "atc": "{CS}, traffic 11 o'clock, 2 miles, a Citation, altitude indicated 3,500.",
      "must": [
        "Looking, in sight, or negative contact",
        "Call sign"
      ],
      "example": "Looking for traffic, {CS}."
    },
    {
      "title": "San Carlos: cleared for the option",
      "atc": "{CS}, San Carlos Tower, altimeter 3012, runway 30, cleared for the option.",
      "must": [
        "Cleared for the option",
        "Runway 30",
        "Call sign"
      ],
      "example": "Cleared for the option runway 30, {CS}."
    }
  ],
  "atisFields": [
    {
      "id": "info",
      "label": "Information",
      "example": "Letter, for example E"
    },
    {
      "id": "wind",
      "label": "Wind",
      "example": "310-8 or 310-12G16"
    },
    {
      "id": "vis",
      "label": "Visibility",
      "example": "10"
    },
    {
      "id": "sky",
      "label": "Sky",
      "example": "C, FEW 35, BKN 25"
    },
    {
      "id": "temp",
      "label": "Temp",
      "example": "18"
    },
    {
      "id": "dew",
      "label": "Dewpoint",
      "example": "9"
    },
    {
      "id": "alt",
      "label": "Altimeter",
      "example": "3002"
    },
    {
      "id": "rwy",
      "label": "Runway",
      "example": "31"
    },
    {
      "id": "rmk",
      "label": "Remarks / NOTAMs",
      "example": "birds, closures"
    }
  ],
  "shorthand": [
    [
      "CLR",
      "clear"
    ],
    [
      "FEW / SCT",
      "few / scattered"
    ],
    [
      "BKN",
      "broken (ceiling)"
    ],
    [
      "OVC",
      "overcast (ceiling)"
    ],
    [
      "G",
      "gusting"
    ],
    [
      "VRB",
      "variable"
    ],
    [
      "Z",
      "Zulu (UTC) time"
    ],
    [
      "A3002",
      "altimeter 30.02"
    ],
    [
      "RWY",
      "runway in use"
    ],
    [
      "NOTAM",
      "notice to air missions"
    ]
  ],
  "ntLesson": [
    "No one controls the airport. Pilots announce what they are doing, on a shared radio frequency called the CTAF, so everyone can plan around each other. No one answers your calls, and that is normal.",
    "What you do, in order: 1) Tune the CTAF and listen for a minute. 2) Work out which runway others are using. 3) Choose your entry and announce it. 4) Look for traffic. 5) Call again at each part of the pattern.",
    "The shape of every call: the airport name and \"traffic\", who you are, where you are, what you are doing, then the airport name again. Example: \"Tracy traffic, Skyhawk 3SP, 5 miles north, 2,000, inbound for landing runway 26, Tracy.\"",
    "If you are staying in the pattern, say left or right closed traffic so other pilots know what you will do next.",
    "The airports in these cards are real: Tracy, Half Moon Bay and Byron. The runways, pattern sides and CTAF come from FAA data. Always check the chart and the airport listing before you fly."
  ],
  "cards": {
    "decks": [
      {
        "id": "pattern",
        "name": "Traffic pattern",
        "blurb": "Taxi, takeoff, the pattern with traffic, on the go, go around, landing and back to the ramp."
      },
      {
        "id": "ff",
        "name": "Flight following",
        "blurb": "Ask for it, squawk, traffic calls, handoffs and canceling."
      },
      {
        "id": "arrival",
        "name": "Arrival",
        "blurb": "Inbound call, pattern entry, extend, landing and taxi."
      },
      {
        "id": "nt",
        "name": "Non-towered",
        "blurb": "Position reports on the CTAF when no one is controlling you."
      }
    ],
    "slots": {
      "TRAF": [
        "Cherokee",
        "Skyhawk",
        "Cessna 172",
        "Piper",
        "Mooney",
        "Cirrus"
      ],
      "SEQ": [
        "2",
        "3"
      ],
      "ADV": [
        "",
        " Tower"
      ],
      "EXT": [
        ", I will call your base",
        ""
      ],
      "CLOCK": [
        "10 o'clock",
        "11 o'clock",
        "12 o'clock",
        "1 o'clock",
        "2 o'clock"
      ],
      "DIST": [
        "1 mile",
        "2 miles",
        "3 miles",
        "4 miles"
      ],
      "DISTF": [
        "1 mile",
        "2 mile",
        "3 mile",
        "4 mile"
      ],
      "FFPOS": [
        "3 miles south of Tracy",
        "over Livermore",
        "5 miles east of Hollister",
        "4 miles north of Los Banos"
      ],
      "ARRPOS": [
        "5 miles northeast",
        "6 miles south",
        "7 miles west",
        "5 miles southeast",
        "8 miles north"
      ],
      "ARRALT": [
        "1,500",
        "2,000",
        "2,500",
        "3,000"
      ],
      "ALT": [
        "2,500",
        "3,500",
        "4,500",
        "5,500"
      ],
      "ALTM": [
        "29.92",
        "30.05",
        "30.11",
        "29.88"
      ],
      "NTMILES": [
        "5",
        "6",
        "8",
        "10"
      ],
      "NTDIR": [
        "north",
        "south",
        "east",
        "west",
        "northeast",
        "southwest"
      ],
      "NTALT": [
        "1,500",
        "2,000",
        "2,500"
      ],
      "MPOS": [
        "over SLAC",
        "over Fremont"
      ],
      "MBLK": [
        "3 and 4 thousand feet",
        "2 and 3 thousand feet"
      ]
    },
    "ntAirports": [
      {
        "name": "Tracy",
        "id": "KTCY",
        "ctaf": "123.075",
        "rws": [
          {
            "id": "8",
            "ct": "left"
          },
          {
            "id": "26",
            "ct": "left"
          },
          {
            "id": "12",
            "ct": "left"
          },
          {
            "id": "30",
            "ct": "left"
          }
        ],
        "info": "Runways 8/26 and 12/30. All four runway ends use left traffic. Pattern altitude 800 ft."
      },
      {
        "name": "Half Moon Bay",
        "id": "KHAF",
        "ctaf": "122.8",
        "rws": [
          {
            "id": "12",
            "ct": "left"
          },
          {
            "id": "30",
            "ct": "right"
          }
        ],
        "info": "Runway 12 uses left traffic and runway 30 uses right traffic."
      },
      {
        "name": "Byron",
        "id": "C83",
        "ctaf": "123.05",
        "rws": [
          {
            "id": "5",
            "ct": "right"
          },
          {
            "id": "23",
            "ct": "left"
          },
          {
            "id": "12",
            "ct": "left"
          },
          {
            "id": "30",
            "ct": "right"
          }
        ],
        "info": "Runways 5/23 and 12/30. Skydivers jump at the northwest end, and gliders and ultralights use the field, so listen for them."
      }
    ],
    "list": [
      {
        "deck": "pattern",
        "airports": [
          "KPAO"
        ],
        "title": "Taxi, run-up, hold short",
        "steps": [
          {
            "kind": "readback",
            "say": "{CS}, Palo Alto Ground. Runway {RWY}, taxi via {OUTMOVE}, suggest {OUTSUG}, advise{ADV} run-up complete.",
            "must": [
              [
                "Runway",
                "{RWY}"
              ],
              [
                "The taxiways, in the order you will drive them",
                "{X:OUTSUG}.*{X:OUTMOVE}"
              ],
              [
                "That you will advise",
                "advise|wilco"
              ],
              [
                "Who you will advise",
                "{ADVRX}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Runway {RWY}, {OUTSUG}, {OUTMOVE}, will advise{ADV}, {CS}.",
            "why": "Ground can only suggest the ramp-side taxiway, so you read back the instructed part and say the suggested one."
          },
          {
            "kind": "call",
            "prompt": "You finished the run-up. Ground asked you to advise. Call Ground.",
            "must": [
              [
                "Ground name",
                "ground"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Run-up complete",
                "run.?up complete"
              ]
            ],
            "ex": "Palo Alto Ground, {CS}, run-up complete.",
            "why": "Ground asked you to advise when the run-up was done. Say just that, and then wait."
          },
          {
            "kind": "readback",
            "say": "{CS}, hold short runway {RWY}.",
            "must": [
              [
                "Hold short",
                "hold short"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Hold short runway {RWY}, {CS}.",
            "why": "Always read back a hold short."
          },
          {
            "kind": "call",
            "prompt": "You are holding short of runway {RWY}. Ground sent you to Tower. Call Tower.",
            "must": [
              [
                "Tower name",
                "tower"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Holding short runway",
                "holding short.*{RWY}"
              ],
              [
                "Ready for departure",
                "ready for departure"
              ],
              [
                "Pattern work",
                "pattern work"
              ]
            ],
            "ex": "{APT} Tower, {CS}, holding short runway {RWY}, ready for departure, pattern work.",
            "why": "The call has the same shape each time: who you call, who you are, where you are, what you want."
          },
          {
            "kind": "readback",
            "say": "{CS}, {APT} Tower, runway {RWY}, line up and wait.",
            "must": [
              [
                "Line up and wait",
                "line up and wait|line up"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Runway {RWY}, line up and wait, {CS}.",
            "why": "Line up and wait is not a takeoff clearance. Read it back and wait."
          },
          {
            "kind": "readback",
            "say": "{CS}, runway {RWY}, cleared for takeoff, make {CT} closed traffic.",
            "must": [
              [
                "Cleared for takeoff",
                "cleared for takeoff"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Closed traffic direction",
                "{CT}.*closed traffic|closed traffic.*{CT}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Cleared for takeoff runway {RWY}, {CT} closed traffic, {CS}.",
            "why": "Read back the clearance, the runway and the pattern direction."
          }
        ],
        "more": {
          "s": "You are on the ramp or taxiway. Ground gives you a route to the runway. At Palo Alto you do your run-up and tell Ground \"run-up complete\" first. Then Ground tells you to hold short and sends you to Tower.",
          "w": "Ground controls the taxiways. Tower controls the runway. You talk to each one in turn.",
          "g": [
            "Taxi via",
            "Advise run-up complete",
            "Hold short",
            "Ready for departure",
            "Line up and wait"
          ],
          "m": "Reading back only the runway. Read back every taxiway and any hold short."
        }
      },
      {
        "deck": "pattern",
        "airports": [
          "KSQL"
        ],
        "title": "Taxi, hold short, run-up",
        "steps": [
          {
            "kind": "readback",
            "say": {
              "KPAO": "{CS}, Palo Alto Ground. Runway {RWY}, taxi via {OUTMOVE}, suggest {OUTSUG}, advise{ADV} run-up complete.",
              "KSQL": "{CS}, San Carlos Ground, runway {RWY}, taxi via {ROUTE}, hold short runway {RWY}."
            },
            "must": {
              "KPAO": [
                [
                  "Runway",
                  "{RWY}"
                ],
                [
                  "The taxiways, in the order you will drive them",
                  "{X:OUTSUG}.*{X:OUTMOVE}"
                ],
                [
                  "That you will advise",
                  "advise|wilco"
                ],
                [
                  "Who you will advise",
                  "{ADVRX}"
                ],
                [
                  "Your call sign",
                  "{CALL}"
                ]
              ],
              "KSQL": [
                [
                  "Runway",
                  "{RWY}"
                ],
                [
                  "Taxi route",
                  "{X:ROUTE}"
                ],
                [
                  "Hold short",
                  "hold short"
                ],
                [
                  "Your call sign",
                  "{CALL}"
                ]
              ]
            },
            "ex": {
              "KPAO": "Runway {RWY}, {OUTSUG}, {OUTMOVE}, will advise{ADV}, {CS}.",
              "KSQL": "Runway {RWY}, {ROUTE}, hold short runway {RWY}, {CS}."
            },
            "why": {
              "KPAO": "Ground can only suggest the ramp-side taxiway, so you read back the instructed part and say the suggested one.",
              "KSQL": "Always read back a hold short."
            }
          },
          {
            "kind": "call",
            "prompt": "You are holding short of runway {RWY}. Your run-up is done. Call Tower.",
            "must": [
              [
                "Tower name",
                "tower"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Holding short runway",
                "holding short.*{RWY}"
              ],
              [
                "Ready for departure",
                "ready for departure"
              ],
              [
                "Pattern work",
                "pattern work"
              ]
            ],
            "ex": "{APT} Tower, {CS}, holding short runway {RWY}, ready for departure, pattern work.",
            "why": "The call has the same shape each time: who you call, who you are, where you are, what you want."
          },
          {
            "kind": "readback",
            "say": "{CS}, {APT} Tower, runway {RWY}, line up and wait.",
            "must": [
              [
                "Line up and wait",
                "line up and wait|line up"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Runway {RWY}, line up and wait, {CS}.",
            "why": "Line up and wait is not a takeoff clearance. Read it back and wait."
          },
          {
            "kind": "readback",
            "say": "{CS}, runway {RWY}, cleared for takeoff, make {CT} closed traffic.",
            "must": [
              [
                "Cleared for takeoff",
                "cleared for takeoff"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Closed traffic direction",
                "{CT}.*closed traffic|closed traffic.*{CT}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Cleared for takeoff runway {RWY}, {CT} closed traffic, {CS}.",
            "why": "Read back the clearance, the runway and the pattern direction."
          }
        ],
        "more": {
          "s": "You are on the ramp or taxiway. Ground gives you a route to the runway. Ground may tell you to hold short. Then you do your run-up and call Tower.",
          "w": "Ground controls the taxiways. Tower controls the runway. You talk to each one in turn.",
          "g": [
            "Taxi via",
            "Advise run-up complete",
            "Hold short",
            "Ready for departure",
            "Line up and wait"
          ],
          "m": "Reading back only the runway. Read back every taxiway and any hold short."
        }
      },
      {
        "deck": "pattern",
        "title": "Traffic in the pattern",
        "steps": [
          {
            "kind": "readback",
            "say": "{CS}, traffic, {TRAF} {CLOCK}, {DIST}, report traffic in sight.",
            "must": [
              [
                "Looking or in sight",
                "looking|in sight|negative contact"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Looking for traffic, {CS}.",
            "why": "A traffic advisory is not an instruction, so you do not read it back. You say whether you see it."
          },
          {
            "kind": "call",
            "prompt": "You now see the {TRAF}. Tell the tower.",
            "must": [
              [
                "Traffic in sight",
                "traffic in sight|in sight"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Traffic in sight, {CS}.",
            "why": "Tower needs \"traffic in sight\" before it can ask you to follow."
          },
          {
            "kind": "readback",
            "say": "{CS}, number {SEQ}, follow the {TRAF} on {CT} base, runway {RWY}, cleared to land.",
            "must": [
              [
                "The number ATC gave you",
                "number {SEQRX}"
              ],
              [
                "That you will follow",
                "follow"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Cleared to land",
                "cleared to land"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Will follow, runway {RWY}, number {SEQ}, cleared to land, {CS}.",
            "why": "When Tower gives you a number, say it back after the runway: runway 31, number 2, cleared to land. Following is an instruction, and the landing clearance is read back with the runway."
          }
        ],
        "more": {
          "s": "Tower tells you about another airplane near you. You look for it, say whether you see it, and may be asked to follow it.",
          "w": "Tower is giving information. The other pilot is not on this call.",
          "g": [
            "Traffic, o'clock",
            "Looking for traffic",
            "Traffic in sight",
            "Number two, follow"
          ],
          "m": "Saying \"roger\" when you do not see the traffic. Say \"looking for traffic\"."
        }
      },
      {
        "deck": "pattern",
        "title": "Touch-and-go and on the go",
        "steps": [
          {
            "kind": "readback",
            "say": "{CS}, runway {RWY}, cleared for the option. On the go, make {CT} closed traffic.",
            "must": [
              [
                "Cleared for the option",
                "option"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "On the go",
                "on the go"
              ],
              [
                "Closed traffic direction",
                "{CT}.*closed traffic|closed traffic.*{CT}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Cleared for the option runway {RWY}, on the go {CT} closed traffic, {CS}.",
            "why": "This one clearance covers the whole touch-and-go, so you do not call on downwind."
          },
          {
            "kind": "readback",
            "say": "{CS}, traffic, {TRAF} departing runway {RWY}, runway {RWY}, cleared for the option.",
            "must": [
              [
                "Cleared for the option",
                "option"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Cleared for the option runway {RWY}, {CS}.",
            "why": "You read back what you are cleared to do and where. The traffic call is information."
          }
        ],
        "more": {
          "s": "You are doing laps of the pattern without stopping. Tower gives you one clearance for the touch-and-go, or the option.",
          "w": "Tower clears you once. You do not call on downwind unless asked.",
          "g": [
            "Cleared for the option",
            "Touch and go",
            "On the go",
            "Closed traffic"
          ],
          "m": "Leaving out \"closed traffic\" and the side. Tower needs to know where you will go next."
        }
      },
      {
        "deck": "pattern",
        "title": "Go around",
        "steps": [
          {
            "kind": "readback",
            "say": "{CS}, runway {RWY}, cleared to land.",
            "must": [
              [
                "Cleared to land",
                "cleared to land"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Cleared to land runway {RWY}, {CS}.",
            "why": "Always read back the landing clearance."
          },
          {
            "kind": "call",
            "prompt": "A {TRAF} is still on the runway as you get close. You decide to go around. Tell the tower.",
            "must": [
              [
                "Going around",
                "going around|go around"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "{CS}, going around.",
            "why": "Fly the airplane first. Say it once you are safe, short and clear."
          },
          {
            "kind": "readback",
            "say": "{CS}, roger, fly runway heading, make {CT} closed traffic.",
            "must": [
              [
                "Runway heading",
                "runway heading"
              ],
              [
                "Closed traffic direction",
                "{CT}.*closed traffic|closed traffic.*{CT}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Runway heading, {CT} closed traffic, {CS}.",
            "why": "Read back the heading and the closed traffic side."
          }
        ],
        "more": {
          "s": "You were cleared to land, but the runway is not clear or the approach is not safe. You climb away and fly the pattern again.",
          "w": "You decide. Tower then tells you what to do.",
          "g": [
            "Go around",
            "Cleared to land",
            "Closed traffic"
          ],
          "m": "Talking before you have the airplane under control. Fly first, then call."
        }
      },
      {
        "deck": "pattern",
        "airports": [
          "KPAO"
        ],
        "title": "Land, taxi back, then terminate",
        "steps": [
          {
            "kind": "readback",
            "say": "{CS}, runway {RWY}, cleared to land.",
            "must": [
              [
                "Cleared to land",
                "cleared to land"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Cleared to land runway {RWY}, {CS}.",
            "why": "Always read back the landing clearance."
          },
          {
            "kind": "readback",
            "say": "{CS}, taxi back runway {RWY} via Zulu, each time.",
            "must": [
              [
                "Taxi back",
                "taxi back"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Via Zulu",
                "zulu"
              ],
              [
                "Each time",
                "each time"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Taxi back runway {RWY} via Zulu, each time, {CS}.",
            "why": "\"Each time\" means you do not call after every landing. You still need a takeoff clearance."
          },
          {
            "kind": "call",
            "prompt": "You are done with pattern work and clear of the runway. Tell the tower.",
            "must": [
              [
                "Tower name",
                "tower"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Clear of the runway",
                "clear of.*{RWY}|clear.*runway"
              ],
              [
                "Terminating",
                "terminating"
              ]
            ],
            "ex": "{APT} Tower, {CS}, clear of runway {RWY}, terminating.",
            "why": "Tell Tower you are done, so it can give you the route to the ramp."
          },
          {
            "kind": "readback",
            "say": "{CS}, taxi via {RAMPMOVE}, suggest {RAMPSUG} to the ramp, monitor Ground.",
            "must": [
              [
                "The instructed taxiways",
                "{X:RAMPMOVE}"
              ],
              [
                "The suggested taxiway",
                "{X:RAMPSUG}"
              ],
              [
                "Monitor Ground",
                "monitor"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Taxi via {RAMPMOVE}, {RAMPSUG} to the ramp, monitor Ground, {CS}.",
            "why": "The ramp side is not controlled by tower, so it can only suggest."
          }
        ],
        "more": {
          "s": "You land, clear the runway, and taxi back for another takeoff. When you are done, you tell Tower and get a route to the ramp.",
          "w": "Tower stays your controller until you taxi to the ramp.",
          "g": [
            "Taxi back",
            "Terminating",
            "Monitor",
            "Suggest"
          ],
          "m": "Forgetting that \"each time\" means you still need a takeoff clearance."
        }
      },
      {
        "deck": "pattern",
        "airports": [
          "KSQL"
        ],
        "title": "Full stop and taxi to the ramp",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are on downwind and want to land and taxi to the ramp. Call the tower.",
            "must": [
              [
                "Tower name",
                "tower"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Full stop",
                "full stop"
              ],
              [
                "Runway",
                "{RWY}"
              ]
            ],
            "ex": "{APT} Tower, {CS}, full stop, runway {RWY}.",
            "why": "Tell the tower you want a full stop so it knows you will not go again."
          },
          {
            "kind": "readback",
            "say": "{CS}, runway {RWY}, cleared to land.",
            "must": [
              [
                "Cleared to land",
                "cleared to land"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Cleared to land runway {RWY}, {CS}.",
            "why": "Always read back the landing clearance."
          },
          {
            "kind": "readback",
            "say": "{CS}, turn {TURN} when able, contact Ground.",
            "must": [
              [
                "Turn direction",
                "{TURN}"
              ],
              [
                "When able",
                "when able"
              ],
              [
                "Ground",
                "ground"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "{TURN} when able, Ground, {CS}.",
            "why": "Clear the runway first, then change frequency."
          },
          {
            "kind": "call",
            "prompt": "You are clear of the runway on Ground frequency and want to go to the ramp. Call Ground.",
            "must": [
              [
                "Ground name",
                "ground"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Clear of the runway",
                "clear of"
              ],
              [
                "Taxi to the ramp",
                "ramp"
              ]
            ],
            "ex": "{APT} Ground, {CS}, clear of runway {RWY}, taxi to the ramp.",
            "why": "Say who you are, that you are clear, and that you want the ramp."
          }
        ],
        "more": {
          "s": "You are done with the pattern. You land, clear the runway, switch to Ground, and ask to go to the ramp.",
          "w": "Tower clears you to land. Ground takes over after you exit.",
          "g": [
            "Full stop",
            "Cleared to land",
            "Contact"
          ],
          "m": "Changing frequency while still on the runway. Clear the runway first."
        }
      },
      {
        "deck": "pattern",
        "title": "Say again and unable",
        "steps": [
          {
            "kind": "call",
            "prompt": "Tower just said something and you missed part of it. Ask them to repeat it.",
            "must": [
              [
                "Say again",
                "say again"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Say again, {CS}.",
            "why": "Never guess. \"Say again\" is the standard way to ask for a repeat."
          },
          {
            "kind": "call",
            "prompt": "Tower tells you to make a short approach, but you are too high and cannot do it safely. Tell the tower.",
            "must": [
              [
                "Unable",
                "unable"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Unable, {CS}.",
            "why": "You may always say \"unable\" when an instruction is not safe. Keep it short, and fly the airplane first."
          }
        ],
        "more": {
          "s": "You did not hear something, or an instruction would be unsafe. You tell the controller in the standard way.",
          "w": "You are talking to the controller. Keep it short.",
          "g": [
            "Say again",
            "Unable",
            "Make short approach"
          ],
          "m": "Guessing what the controller said. Ask them to say it again."
        }
      },
      {
        "deck": "pattern",
        "title": "Hold short for traffic",
        "steps": [
          {
            "kind": "readback",
            "say": "{CS}, hold short runway {RWY}.",
            "must": [
              [
                "Hold short",
                "hold short"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Hold short runway {RWY}, {CS}.",
            "why": "Always read back a hold short, and stop before the line."
          },
          {
            "kind": "call",
            "prompt": "You have been holding short of runway {RWY} for a while, and the run-up is done. Call Tower.",
            "must": [
              [
                "Tower name",
                "tower"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Holding short runway",
                "holding short.*{RWY}"
              ],
              [
                "Ready for departure",
                "ready for departure"
              ]
            ],
            "ex": "{APT} Tower, {CS}, holding short runway {RWY}, ready for departure.",
            "why": "Tower knows you are there. Say it again when you are ready, so it can sequence you."
          }
        ],
        "more": {
          "s": "Tower asks you to wait before the runway because of other traffic. You stop at the hold short line and call again when ready.",
          "w": "Tower controls the runway. You wait for permission.",
          "g": [
            "Hold short",
            "Holding short",
            "Ready for departure"
          ],
          "m": "Rolling across the hold short line. Stop before it."
        }
      },
      {
        "deck": "pattern",
        "title": "Taxi for maneuvers",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are at the ramp at {APT} with ATIS information {INFO}. You want to fly maneuvers {MPOS}, and you want traffic advisories. Call Ground and say your departure request.",
            "must": [
              [
                "Ground name",
                "ground"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Request taxi",
                "request taxi|taxi"
              ],
              [
                "Your departure request",
                "dumbarton|270|220|woodside|departure"
              ],
              [
                "Maneuvers and where",
                "maneuver"
              ],
              [
                "Traffic advisories",
                "advisor"
              ]
            ],
            "ex": "{APT} Ground, {CS}, at the ramp, information {INFO}, request taxi, {DEP}, maneuvers {MPOS}, request traffic advisories.",
            "why": "When you ask for taxi, say what you plan after takeoff: your departure request, where you will do maneuvers, and what service you want. Draft wording: confirm it with your instructor."
          },
          {
            "kind": "readback",
            "say": "{CS}, {APT} Ground, runway {RWY}, taxi via {ROUTE}, squawk {SQ}.",
            "must": [
              [
                "The runway",
                "{RWY}"
              ],
              [
                "The taxi route",
                "{X:ROUTE}"
              ],
              [
                "Squawk code",
                "{D:SQ}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Runway {RWY}, {ROUTE}, squawk {SQ}, {CS}.",
            "why": "Read back the runway, the route and the squawk code. The code is the one number you must get right."
          }
        ],
        "more": {
          "s": "You are at the ramp and want to fly maneuvers. When you ask for taxi, you say your departure request too. Ground gives you the route and a squawk code.",
          "w": "Ground controls the taxiways. You ask, then read back.",
          "g": [
            "Departure request",
            "Maneuvering (air work)",
            "Squawk"
          ],
          "m": "Asking for taxi without saying what you plan after takeoff."
        }
      },
      {
        "deck": "pattern",
        "title": "Ground gives no squawk",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are at the ramp at {APT} with ATIS information {INFO}. The practice area is close, so you will ask for traffic advisories and no flight following. You want to do maneuvers {MPOS}. Call Ground and say your departure request.",
            "must": [
              [
                "Ground name",
                "ground"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Your departure request",
                "dumbarton|270|220|woodside|departure"
              ],
              [
                "Maneuvers and where",
                "maneuver"
              ],
              [
                "Traffic advisories",
                "advisor"
              ]
            ],
            "ex": "{APT} Ground, {CS}, at the ramp, information {INFO}, request taxi, {DEP}, maneuvers {MPOS}, request traffic advisories.",
            "why": "Within about 10 miles you can ask for traffic advisories. Draft wording: confirm it with your instructor."
          },
          {
            "kind": "readback",
            "say": "{CS}, {APT} Ground, runway {RWY}, taxi via {ROUTE}.",
            "must": [
              [
                "The runway",
                "{RWY}"
              ],
              [
                "The taxi route",
                "{X:ROUTE}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Runway {RWY}, {ROUTE}, {CS}.",
            "why": "Sometimes Ground gives no squawk code. Read back what you were given and carry on. You can ask NorCal again once you are in the air."
          }
        ],
        "more": {
          "s": "The practice area is close, so you ask Ground for traffic advisories. Ground gives you the taxi route and no squawk code.",
          "w": "Ground controls the taxiways. You ask, then read back.",
          "g": [
            "Departure request",
            "Maneuvering (air work)"
          ],
          "m": "Making up a squawk code when you were not given one."
        }
      },
      {
        "deck": "pattern",
        "title": "Takeoff for maneuvers",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are holding short of runway {RWY}, and the run-up is done. Call Tower and repeat your departure request.",
            "must": [
              [
                "Tower name",
                "tower"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Holding short runway",
                "holding short.*{RWY}"
              ],
              [
                "Ready for departure",
                "ready for departure"
              ],
              [
                "Your departure request",
                "dumbarton|270|220|woodside|departure"
              ]
            ],
            "ex": "{APT} Tower, {CS}, holding short runway {RWY}, ready for departure, {DEP}.",
            "why": "Repeat your departure request, so Tower can plan your takeoff. Draft wording: confirm it with your instructor."
          },
          {
            "kind": "readback",
            "say": "{CS}, {APT} Tower, runway {RWY}, cleared for takeoff.",
            "must": [
              [
                "Cleared for takeoff",
                "cleared (for )?take ?off"
              ],
              [
                "The runway",
                "{RWY}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Cleared for takeoff runway {RWY}, {CS}.",
            "why": "Read back the clearance and the runway."
          }
        ],
        "more": {
          "s": "You are holding short of the runway. You call Tower and repeat your departure request.",
          "w": "Tower controls the runway. You wait for the clearance.",
          "g": [
            "Departure request",
            "Ready for departure",
            "Cleared for takeoff"
          ],
          "m": "Leaving out the departure request."
        }
      },
      {
        "deck": "pattern",
        "title": "Change to a full stop",
        "steps": [
          {
            "kind": "call",
            "prompt": "You were doing touch-and-gos, and you want to land and stop on this one. Tell the tower.",
            "must": [
              [
                "Tower name",
                "tower"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Full stop",
                "full stop"
              ]
            ],
            "ex": "{APT} Tower, {CS}, full stop.",
            "why": "Say it before you land, so Tower does not plan for you to go around again."
          }
        ],
        "more": {
          "s": "You were doing touch-and-gos and decide to land and stop.",
          "w": "You tell Tower. Tower then clears you to land.",
          "g": [
            "Full stop",
            "Touch and go"
          ],
          "m": "Waiting until you are on the runway to say it."
        }
      },
      {
        "deck": "ff",
        "title": "Ask for flight following",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are {FFPOS} at {ALT} feet, level, on your way to San Carlos. You want VFR flight following. Make the first call to NorCal Approach. Keep it short.",
            "must": [
              [
                "Who you call",
                "norcal"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Flight following",
                "flight following"
              ]
            ],
            "ex": "NorCal Approach, {CS}, request VFR flight following.",
            "why": "The first call is short: who you call, who you are, and what you want. Give the details when they ask."
          },
          {
            "kind": "call",
            "prompt": "Approach answers: \"{CS}, NorCal Approach, say request.\" Now give your full request: where you are, your altitude, and where you are going.",
            "must": [
              [
                "Where you are",
                "miles|south|north|east|west|over|near|mile"
              ],
              [
                "Your altitude",
                "{ALTRX:ALT}"
              ],
              [
                "Your request",
                "flight following|request"
              ]
            ],
            "ex": "{CS}, {FFPOS}, {ALT}, level, request flight following to San Carlos.",
            "why": "Say where you are, how high, and what you want. Your call sign already tells the controller what you fly. Draft wording: confirm it with how NorCal answers."
          },
          {
            "kind": "readback",
            "say": "{CS}, NorCal Approach, squawk {SQ}.",
            "must": [
              [
                "Squawk code",
                "{D:SQ}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Squawk {SQ}, {CS}.",
            "why": "The code is the one number you must get right. Read it back."
          }
        ],
        "more": {
          "s": "You are in the air and want radar traffic advisories from NorCal Approach. You make a short first call, then give details when asked.",
          "w": "You ask. Approach decides if it can help you.",
          "g": [
            "Flight following",
            "Squawk",
            "Radar contact"
          ],
          "m": "Giving the whole story in the first call. Keep it short, and wait for \"say request\"."
        }
      },
      {
        "deck": "ff",
        "title": "Flight following for maneuvers",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are in the air {MPOS} and want traffic advisories while you do maneuvers. Make the first call to NorCal Approach. Keep it short.",
            "must": [
              [
                "Who you call",
                "norcal"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Your request",
                "advisor|flight following"
              ]
            ],
            "ex": "NorCal Approach, {CS}, request traffic advisories.",
            "why": "The first call is short: who you call, who you are, and what you want. Give the details when they ask."
          },
          {
            "kind": "call",
            "prompt": "Approach answers: \"{CS}, NorCal Approach, say request.\" You are {MPOS} at {ALT} feet. Give your full request, and the altitude block you will use for maneuvers ({MBLK}).",
            "must": [
              [
                "Where you are",
                "over|slac|fremont"
              ],
              [
                "Your altitude",
                "{ALTRX:ALT}"
              ],
              [
                "Local traffic advisories",
                "advisor"
              ],
              [
                "Maneuvering and the altitude block",
                "maneuver.*(thousand|feet|between|and)"
              ]
            ],
            "ex": "{CS}, {MPOS}, {ALT}, request local traffic advisories, will be maneuvering in this area between {MBLK}.",
            "why": "Say where you are, how high, what you want and the altitude block, so ATC knows where to watch for you. Draft wording: confirm it with how NorCal answers."
          },
          {
            "kind": "readback",
            "say": "{CS}, NorCal Approach, squawk {SQ}.",
            "must": [
              [
                "Squawk code",
                "{D:SQ}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Squawk {SQ}, {CS}.",
            "why": "The code is the one number you must get right. Read it back."
          }
        ],
        "more": {
          "s": "You are in the air and want traffic advisories while you do maneuvers. You make a short first call, then give your position, altitude and altitude block.",
          "w": "You ask. Approach decides if it can help you.",
          "g": [
            "Maneuvering (air work)",
            "Practice area",
            "VFR reporting point",
            "Squawk"
          ],
          "m": "Forgetting to say the altitude block you will use."
        }
      },
      {
        "deck": "ff",
        "title": "Done with maneuvers",
        "steps": [
          {
            "kind": "call",
            "prompt": "You have finished your maneuvers and are leaving the practice area to go back to {APT}. Tell Approach.",
            "must": [
              [
                "Who you call",
                "approach|norcal"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Done with maneuvers",
                "done|finished|complete"
              ],
              [
                "Leaving the practice area",
                "leaving|practice area"
              ]
            ],
            "ex": "NorCal Approach, {CS}, done with maneuvers, leaving the practice area, returning to {APT}.",
            "why": "Tell ATC before you leave the area, so they stop watching for you there. This is a pilot habit, not an FAA phrase."
          },
          {
            "kind": "readback",
            "say": "{CS}, radar services terminated, squawk VFR, frequency change approved.",
            "must": [
              [
                "Squawk VFR",
                "squawk vfr|1200|one two zero zero"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Squawk VFR, {CS}.",
            "why": "Reset the transponder (VFR is 1200) and read it back."
          }
        ],
        "more": {
          "s": "You have finished your maneuvers. You tell Approach you are leaving the practice area, and ATC ends radar service.",
          "w": "You tell Approach. Approach ends radar service.",
          "g": [
            "Practice area",
            "Radar services terminated",
            "Squawk"
          ],
          "m": "Leaving the practice area without telling ATC."
        }
      },
      {
        "deck": "ff",
        "title": "Traffic call from Approach",
        "steps": [
          {
            "kind": "readback",
            "say": "{CS}, traffic {CLOCK}, {DIST}, {TRAF}, altitude unknown.",
            "must": [
              [
                "Looking or in sight",
                "looking|in sight|negative contact"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Looking for traffic, {CS}.",
            "why": "You answer whether you see it. Traffic is information, not an instruction."
          },
          {
            "kind": "call",
            "prompt": "You do not see it after a minute, and Approach asks if you have it. Say so.",
            "must": [
              [
                "Negative contact",
                "negative contact|not in sight|do not see|no contact"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Negative contact, {CS}.",
            "why": "\"Negative contact\" is the standard way to say you do not see it."
          }
        ],
        "more": {
          "s": "Approach tells you about traffic near you. You look, then say whether you see it.",
          "w": "Approach is helping you. You are still responsible for looking.",
          "g": [
            "Looking for traffic",
            "Traffic in sight",
            "Negative contact",
            "Traffic, o'clock"
          ],
          "m": "Not answering. Always say whether you see it."
        }
      },
      {
        "deck": "ff",
        "title": "Altimeter and handoff",
        "steps": [
          {
            "kind": "readback",
            "say": "{CS}, NorCal Approach, altimeter {ALTM}.",
            "must": [
              [
                "The altimeter setting",
                "{D:ALTM}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Altimeter {ALTM}, {CS}.",
            "why": "Set it, then read it back."
          },
          {
            "kind": "readback",
            "say": "{CS}, contact NorCal Approach on 133.95.",
            "must": [
              [
                "The frequency",
                "133[. ]?95|one three three point nine five"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "133.95, {CS}.",
            "why": "Read back the frequency, then change over and check in with your altitude."
          },
          {
            "kind": "call",
            "prompt": "You switched to the new frequency. Check in.",
            "must": [
              [
                "Who you call",
                "norcal|approach"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Your altitude",
                "{ALTRX:ALT}"
              ]
            ],
            "ex": "NorCal Approach, {CS}, {ALT}.",
            "why": "Listen first. Then say who you are and your altitude."
          }
        ],
        "more": {
          "s": "Approach gives you the altimeter setting and then sends you to another controller on a new frequency.",
          "w": "The first controller passes you on. You check in with the next.",
          "g": [
            "Altimeter setting",
            "Contact",
            "Frequency change approved"
          ],
          "m": "Changing frequency before reading back, or forgetting your altitude on check-in."
        }
      },
      {
        "deck": "ff",
        "title": "Cancel flight following",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are about to land and no longer need flight following. Tell Approach.",
            "must": [
              [
                "Who you call",
                "approach"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Cancel",
                "cancel"
              ]
            ],
            "ex": "NorCal Approach, {CS}, cancel flight following.",
            "why": "Tell them before you switch away."
          },
          {
            "kind": "readback",
            "say": "{CS}, radar services terminated, squawk VFR, frequency change approved.",
            "must": [
              [
                "Squawk VFR",
                "squawk vfr|1200|one two zero zero"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Squawk VFR, {CS}.",
            "why": "Reset the transponder and read it back."
          }
        ],
        "more": {
          "s": "You are done with radar help, usually before you land. You tell Approach, then reset your transponder.",
          "w": "Approach ends radar service. You squawk VFR, which is 1200.",
          "g": [
            "Radar services terminated",
            "Squawk",
            "Frequency change approved"
          ],
          "m": "Leaving the old squawk code in the transponder."
        }
      },
      {
        "deck": "ff",
        "title": "Class Bravo airspace",
        "steps": [
          {
            "kind": "readback",
            "say": "{CS}, remain outside the Class Bravo airspace.",
            "must": [
              [
                "Remain outside Class Bravo",
                "remain (outside|clear).*(bravo|class b)"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Remain outside Class Bravo, {CS}.",
            "why": "Flight following is not permission to enter Class B. Read it back and stay out."
          },
          {
            "kind": "readback",
            "say": "{CS}, cleared into the Class Bravo airspace.",
            "must": [
              [
                "Cleared into Class Bravo",
                "cleared.*(bravo|class b)"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Cleared into the Class Bravo airspace, {CS}.",
            "why": "Do not enter until you hear those words. \"Radar contact\" or a squawk is not a Class B clearance."
          }
        ],
        "more": {
          "s": "You are near big-airport airspace. Approach either keeps you out or clears you in.",
          "w": "Only the controller can clear you into Class B.",
          "g": [
            "Remain clear of",
            "Cleared into Class B",
            "Radar contact",
            "Flight following"
          ],
          "m": "Entering because you have flight following. You need the words \"cleared into the Class Bravo airspace\"."
        }
      },
      {
        "deck": "arrival",
        "title": "Inbound call and pattern entry",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are {ARRPOS} of {APT} at {ARRALT} feet. You have ATIS information {INFO}. Call Tower.",
            "must": [
              [
                "Tower name",
                "tower"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Where you are",
                "{ARRPOS}|miles"
              ],
              [
                "Your altitude",
                "{ALTRX:ARRALT}"
              ],
              [
                "Inbound for landing",
                "inbound"
              ],
              [
                "The ATIS letter",
                "information {INFO}|{INFO}"
              ]
            ],
            "ex": "{APT} Tower, {CS}, {ARRPOS}, {ARRALT}, inbound for landing, information {INFO}.",
            "why": "Get the ATIS first and say the letter on the first call so tower does not have to read it to you."
          },
          {
            "kind": "readback",
            "say": "{CS}, {APT} Tower, make {CT} traffic runway {RWY}.",
            "must": [
              [
                "Pattern direction",
                "{CT}"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "{CTU} traffic runway {RWY}, {CS}.",
            "why": "Read back the direction and the runway."
          },
          {
            "kind": "readback",
            "say": "{CS}, runway {RWY}, cleared to land.",
            "must": [
              [
                "Cleared to land",
                "cleared to land"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Cleared to land runway {RWY}, {CS}.",
            "why": "Always read back the landing clearance."
          }
        ],
        "more": {
          "s": "You are arriving at a towered airport. You call Tower first, then Tower tells you how to enter the pattern.",
          "w": "Tower tells you where to go. You read it back.",
          "g": [
            "Information",
            "Closed traffic",
            "Cleared to land"
          ],
          "m": "Forgetting the ATIS letter in your first call."
        }
      },
      {
        "deck": "arrival",
        "title": "Extend downwind, then land",
        "steps": [
          {
            "kind": "readback",
            "say": "{CS}, extend downwind{EXT}.",
            "must": [
              [
                "Extend downwind",
                "extend"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Extend downwind, you will call my base, {CS}.",
            "why": "Keep it short. You keep flying downwind until Tower calls your base. Sometimes Tower says only \"extend downwind\" and still calls your base later."
          },
          {
            "kind": "readback",
            "say": "{CS}, turn base now, runway {RWY}, cleared to land.",
            "must": [
              [
                "Turn base",
                "base"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Cleared to land",
                "cleared to land"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Turn base, runway {RWY}, cleared to land, {CS}.",
            "why": "Read back the turn, the runway and the landing clearance."
          },
          {
            "kind": "readback",
            "say": "{CS}, number {SEQ}, follow the {TRAF} on {CT} base, runway {RWY}, cleared to land.",
            "must": [
              [
                "The number ATC gave you",
                "number {SEQRX}"
              ],
              [
                "That you will follow",
                "follow"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Cleared to land",
                "cleared to land"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Traffic in sight, will follow, runway {RWY}, number {SEQ}, cleared to land, {CS}.",
            "why": "Say the number Tower gave you, after the runway. If you do not see the traffic, say \"looking for traffic\" instead."
          }
        ],
        "more": {
          "s": "Tower asks you to fly farther on downwind, usually to space you behind another airplane. Later it tells you to turn base.",
          "w": "Tower sequences you. You keep flying until told.",
          "g": [
            "Extend downwind",
            "Number two, follow",
            "Cleared to land"
          ],
          "m": "Turning base on your own after extending."
        }
      },
      {
        "deck": "arrival",
        "title": "Make short approach",
        "steps": [
          {
            "kind": "readback",
            "say": "{CS}, make short approach, runway {RWY}, cleared to land.",
            "must": [
              [
                "Short approach",
                "short approach"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Cleared to land",
                "cleared to land"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Short approach, runway {RWY}, cleared to land, {CS}.",
            "why": "Read back the instruction, the runway and the landing clearance. If you cannot do it safely, say \"unable\"."
          }
        ],
        "more": {
          "s": "Tower wants you to land sooner, so you turn in earlier than usual.",
          "w": "Tower gives the instruction. You can say \"unable\" if it is not safe.",
          "g": [
            "Make short approach",
            "Cleared to land",
            "Unable"
          ],
          "m": "Reading back only \"cleared to land\". Include the short approach."
        }
      },
      {
        "deck": "arrival",
        "airports": [
          "KPAO"
        ],
        "title": "Land and taxi to the ramp",
        "steps": [
          {
            "kind": "readback",
            "say": "{CS}, runway {RWY}, cleared to land.",
            "must": [
              [
                "Cleared to land",
                "cleared to land"
              ],
              [
                "Runway",
                "{RWY}"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Cleared to land runway {RWY}, {CS}.",
            "why": "Always read back the landing clearance."
          },
          {
            "kind": "readback",
            "say": "{CS}, taxi via {RAMPMOVE}, suggest {RAMPSUG} to the ramp, monitor Ground.",
            "must": [
              [
                "The instructed taxiways",
                "{X:RAMPMOVE}"
              ],
              [
                "The suggested taxiway",
                "{X:RAMPSUG}"
              ],
              [
                "Monitor Ground",
                "monitor"
              ],
              [
                "Your call sign",
                "{CALL}"
              ]
            ],
            "ex": "Taxi via {RAMPMOVE}, {RAMPSUG} to the ramp, monitor Ground, {CS}.",
            "why": "Tower can only suggest the ramp-side part."
          }
        ],
        "more": {
          "s": "You land, then Tower tells you how to taxi to the ramp.",
          "w": "Tower can only suggest taxiways on the ramp side.",
          "g": [
            "Cleared to land",
            "Taxi via",
            "Suggest",
            "Monitor"
          ],
          "m": "Reading back only the instructed taxiways and skipping the suggested one."
        }
      },
      {
        "deck": "nt",
        "title": "Taxi and takeoff at a non-towered airport",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are on the ramp at {NTAPT} and ready to taxi to runway {NTRW}. You have listened to the CTAF, {NTCTAF}, and it is quiet. Make your call.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "That you are taxiing",
                "taxi"
              ],
              [
                "The runway",
                "{NTRW}"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, at the ramp, taxiing to runway {NTRW}, {NTAPT}.",
            "why": "No one clears you to taxi here. You announce it so other pilots know a plane is moving."
          },
          {
            "kind": "call",
            "prompt": "You are holding short of runway {NTRW}. The run-up is done, and you looked for traffic on final. You will stay in the pattern. Make your call on {NTCTAF}.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Departing",
                "depart|taking off|takeoff"
              ],
              [
                "The runway",
                "{NTRW}"
              ],
              [
                "Staying in the pattern",
                "{NTCT} closed traffic|closed traffic"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, departing runway {NTRW}, {NTCT} closed traffic, {NTAPT}.",
            "why": "Say your call before you enter the runway, not after. Closed traffic tells others you will stay in the pattern."
          }
        ],
        "more": {
          "s": "There is no tower, so no one tells you to taxi or take off. You listen on the CTAF, look around, and announce what you do.",
          "w": "No one answers. You talk to the other pilots who might be listening.",
          "g": [
            "CTAF / Unicom",
            "Position report"
          ],
          "m": "Making the call after entering the runway. Say it before."
        }
      },
      {
        "deck": "nt",
        "title": "Inbound to a non-towered airport",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are {NTMILES} miles {NTDIR} of {NTAPT}, at {NTALT} feet, about to enter the area. You plan to land on runway {NTRW}. Make your first call on the CTAF, {NTCTAF}.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Where you are",
                "miles"
              ],
              [
                "Your altitude",
                "{ALTRX:NTALT}"
              ],
              [
                "What you will do",
                "inbound|landing|land"
              ],
              [
                "The runway",
                "{NTRW}"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, {NTMILES} miles {NTDIR}, {NTALT}, inbound for landing runway {NTRW}, {NTAPT}.",
            "why": "Airport name first and last so pilots on other tasks catch it."
          }
        ],
        "more": {
          "s": "You are a few miles out. You announce yourself so pilots in the pattern know you are coming.",
          "w": "Other pilots on the CTAF hear you. No controller is involved.",
          "g": [
            "CTAF / Unicom",
            "Position report"
          ],
          "m": "Leaving off your altitude or the airport name at the end."
        }
      },
      {
        "deck": "nt",
        "title": "Straight-in at a non-towered airport",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are {NTMILES} miles {NTDIR} of {NTAPT}, at {NTALT} feet, and you have heard no one in the pattern. You plan a straight-in to runway {NTRW}. Make your call on {NTCTAF}.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Where you are",
                "miles"
              ],
              [
                "Your altitude",
                "{ALTRX:NTALT}"
              ],
              [
                "Straight-in",
                "straight"
              ],
              [
                "The runway",
                "{NTRW}"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, {NTMILES} miles {NTDIR}, {NTALT}, straight-in runway {NTRW}, {NTAPT}.",
            "why": "Say straight-in so pilots in the pattern know you are not joining downwind."
          },
          {
            "kind": "call",
            "prompt": "You are on a 2 mile final for runway {NTRW} at {NTAPT} and will do a full stop. Make your call on {NTCTAF}.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Where you are",
                "2 mile|two mile"
              ],
              [
                "Final",
                "final"
              ],
              [
                "The runway",
                "{NTRW}"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, 2 mile final runway {NTRW}, full stop, {NTAPT}.",
            "why": "A second call on final reminds everyone where you are."
          }
        ],
        "more": {
          "s": "You fly a long final to the runway and skip the pattern. You say so, because others might not expect it.",
          "w": "Pilots in the pattern need to know where you are.",
          "g": [
            "CTAF / Unicom",
            "Position report"
          ],
          "m": "Not saying \"straight-in\", so others think you will join downwind."
        }
      },
      {
        "deck": "nt",
        "title": "Overhead entry",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are overhead {NTAPT} to look at the field and the windsock. You will then enter the {NTCT} downwind for runway {NTRW}. Make your call on {NTCTAF}.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Overhead",
                "overhead|over the field|over the airport"
              ],
              [
                "The downwind",
                "{NTCT} downwind"
              ],
              [
                "The runway",
                "{NTRW}"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, overhead, entering {NTCT} downwind runway {NTRW}, {NTAPT}.",
            "why": "Overhead is a choice, not a rule. Say it so pilots below know you are above them."
          }
        ],
        "more": {
          "s": "You fly over the airport first to see the windsock and the traffic, then join the pattern.",
          "w": "Other pilots on the CTAF need to know you are above them.",
          "g": [
            "CTAF / Unicom",
            "Position report",
            "Closed traffic"
          ],
          "m": "Forgetting to say which downwind you will join."
        }
      },
      {
        "deck": "nt",
        "title": "Enter downwind and stay in the pattern",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are entering the {NTCT} downwind for runway {NTRW} at {NTAPT} and will do touch-and-gos, staying in the pattern. Make your call on {NTCTAF}.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "The downwind",
                "{NTCT} downwind"
              ],
              [
                "The runway",
                "{NTRW}"
              ],
              [
                "Staying in the pattern",
                "{NTCT} closed traffic|closed traffic"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, entering {NTCT} downwind runway {NTRW}, touch-and-go, {NTCT} closed traffic, {NTAPT}.",
            "why": "If you are staying in the pattern, say left or right closed traffic so others know your next move."
          }
        ],
        "more": {
          "s": "You join the downwind leg and will keep flying laps.",
          "w": "You announce it to the other pilots.",
          "g": [
            "Closed traffic",
            "Touch and go",
            "CTAF / Unicom"
          ],
          "m": "Leaving out \"closed traffic\", so others do not know you will stay."
        }
      },
      {
        "deck": "nt",
        "title": "Base, final and clear of the runway",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are turning {NTCT} base for runway {NTRW} at {NTAPT}. Make your call on {NTCTAF}.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "The base",
                "{NTCT} base"
              ],
              [
                "The runway",
                "{NTRW}"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, turning {NTCT} base runway {NTRW}, {NTAPT}.",
            "why": "Same shape every time, so it is easy to listen for."
          },
          {
            "kind": "call",
            "prompt": "You are on final for runway {NTRW} at {NTAPT} and will do a full stop. Make your call on {NTCTAF}.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Final",
                "final"
              ],
              [
                "The runway",
                "{NTRW}"
              ],
              [
                "Full stop",
                "full stop"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, final runway {NTRW}, full stop, {NTAPT}.",
            "why": "Say full stop so others know you will exit."
          },
          {
            "kind": "call",
            "prompt": "You have landed at {NTAPT} and are clear of runway {NTRW}. Make your call on {NTCTAF}.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Clear of the runway",
                "clear of"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, clear of runway {NTRW}, {NTAPT}.",
            "why": "This tells everyone the runway is free."
          }
        ],
        "more": {
          "s": "You announce each turn in the pattern, and when you have left the runway.",
          "w": "Other pilots on the CTAF plan around you.",
          "g": [
            "Full stop",
            "CTAF / Unicom"
          ],
          "m": "Skipping the \"clear of the runway\" call."
        }
      },
      {
        "deck": "nt",
        "title": "Go around at a non-towered airport",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are on short final for runway {NTRW} at {NTAPT}. Another plane is still on the runway, and you decide to go around. After you are safely climbing, tell everyone on {NTCTAF}. You will stay in the pattern.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Going around",
                "going around|go around"
              ],
              [
                "The runway",
                "{NTRW}"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, going around runway {NTRW}, {NTCT} closed traffic, {NTAPT}.",
            "why": "Fly the airplane first, then make the call. It tells the other pilot, and anyone behind you, what you are doing."
          }
        ],
        "more": {
          "s": "You are on final and something blocks the runway. You climb away and tell everyone.",
          "w": "Other pilots need to know to avoid you.",
          "g": [
            "Go around",
            "Closed traffic",
            "CTAF / Unicom"
          ],
          "m": "Making the call before you have the airplane under control."
        }
      },
      {
        "deck": "nt",
        "title": "Departing the pattern",
        "steps": [
          {
            "kind": "call",
            "prompt": "You are taking runway {NTRW} at {NTAPT} for departure and leaving the pattern, {NTDIR} bound. Make your call on {NTCTAF}.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Departing",
                "depart|taking off|takeoff"
              ],
              [
                "The runway",
                "{NTRW}"
              ],
              [
                "Which way you are going",
                "{NTDIR}"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, departing runway {NTRW}, {NTDIR} bound, {NTAPT}.",
            "why": "Leaving the pattern means no closed traffic phrase. Say the compass direction, then \"bound\"."
          }
        ],
        "more": {
          "s": "You take off and fly away, not staying in the pattern.",
          "w": "You tell the other pilots which way you are going.",
          "g": [
            "CTAF / Unicom",
            "Position report"
          ],
          "m": "Saying \"closed traffic\" when you are leaving."
        }
      },
      {
        "deck": "nt",
        "title": "Other traffic in the pattern",
        "steps": [
          {
            "kind": "call",
            "prompt": "You hear: \"{NTAPT} traffic, Cherokee 456, entering {NTCT} downwind runway {NTRW}, {NTAPT}.\" You are on a {DISTF} final for the same runway. Make your call on {NTCTAF}.",
            "must": [
              [
                "Airport name and traffic",
                "{NTAPT} traffic"
              ],
              [
                "Your call sign",
                "{CALL}"
              ],
              [
                "Where you are",
                "final"
              ],
              [
                "The runway",
                "{NTRW}"
              ],
              [
                "The airport name at the end",
                "{NTAPT}$"
              ]
            ],
            "ex": "{NTAPT} traffic, {CS}, {DISTF} final runway {NTRW}, {NTAPT}.",
            "why": "Tell them where you are so they can sequence behind you."
          }
        ],
        "more": {
          "s": "You hear another pilot on the CTAF, and you are close to the same runway. You tell them where you are.",
          "w": "Both of you announce, and each of you looks for the other.",
          "g": [
            "CTAF / Unicom",
            "Traffic in sight",
            "Looking for traffic"
          ],
          "m": "Staying quiet. Tell them where you are."
        }
      }
    ]
  },
  "lessons": [
    {
      "id": "rc-1",
      "title": "Start here",
      "blurb": "How a radio call is built",
      "steps": [
        {
          "k": "t",
          "t": "The parts of a call",
          "p": [
            "Almost every call you make has the same parts, in the same order. Each color below matches the same words in the example."
          ],
          "b": [
            "Who you are calling, for example \"Palo Alto Ground\".",
            "Who you are: your aircraft and tail number, {CS}.",
            "Where you are, for example \"at the ramp\" or \"downwind\".",
            "ATIS information, on your first call to Ground or Tower: \"with information\" and the letter.",
            "What you want, for example \"request taxi\", and your departure request (what you plan after takeoff)."
          ],
          "ex": [
            "You",
            "Ground, {CS}, at the ramp, with information Echo, request taxi to the runway."
          ],
          "seg": [
            [
              "Ground",
              1
            ],
            [
              ", "
            ],
            [
              "{CS}",
              2
            ],
            [
              ", "
            ],
            [
              "at the ramp",
              3
            ],
            [
              ", "
            ],
            [
              "with information Echo",
              4
            ],
            [
              ", "
            ],
            [
              "request taxi to the runway",
              5
            ],
            [
              "."
            ]
          ]
        },
        {
          "k": "q",
          "t": "Quick check",
          "q": "What comes first in a radio call?",
          "o": [
            "Your tail number",
            "Who you are calling",
            "What you want"
          ],
          "a": 1,
          "wx": [
            "Your tail number comes second. If you start with it, the controller does not know yet who the call is for.",
            null,
            "What you want comes last. The controller needs to know who you are and where you are before they can help."
          ],
          "why": "Start with who you are calling, so they know the call is for them."
        },
        {
          "k": "g",
          "t": "Phrases you will hear all the time",
          "w": [
            "Say again",
            "Standby",
            "Wilco",
            "Roger",
            "Read back"
          ]
        },
        {
          "k": "z",
          "t": "If you freeze on the radio"
        }
      ]
    },
    {
      "id": "rc-2",
      "title": "Numbers and your call sign",
      "blurb": "Say them the way ATC does",
      "steps": [
        {
          "k": "tail",
          "t": "Your tail number"
        },
        {
          "k": "g",
          "t": "Letters, numbers and settings",
          "w": [
            "Phonetic letters",
            "Number pronunciation",
            "Altimeter setting"
          ]
        },
        {
          "k": "t",
          "t": "Say it like this",
          "b": [
            "A 9 is said \"niner\".",
            "Altitudes: 800 is \"eight hundred\". 3,500 is \"three thousand five hundred\".",
            "Frequencies: 118.6 is \"one one eight point six\".",
            "Landing order: if ATC says \"number 2\", you say \"number 2\" in your readback."
          ]
        },
        {
          "k": "q",
          "t": "Quick check",
          "q": "ATC says \"number 2\" in a landing clearance. What do you do?",
          "o": [
            "Say nothing about the number",
            "Say \"number 2\" in my readback",
            "Say \"number 1\""
          ],
          "a": 1,
          "wx": [
            "ATC gave you your landing order. If you skip it, ATC cannot tell that you heard it.",
            null,
            "\"Number 1\" is not what ATC said. If you say a different number, ATC knows you heard it wrong."
          ],
          "why": "If ATC gives your landing order, say it back so ATC knows you heard it."
        }
      ]
    },
    {
      "id": "rc-3",
      "title": "The ATIS",
      "blurb": "Listen, write it fast, use the letter",
      "steps": [
        {
          "k": "ai",
          "t": "Hear it, write it"
        },
        {
          "k": "f",
          "t": "How to write it fast"
        },
        {
          "k": "t",
          "t": "Use the letter",
          "p": [
            "The ATIS is a recording of the weather and the runway in use. Listen to it before you call Ground, then say the letter on your first call."
          ],
          "b": [
            "Write down the letter of the current ATIS.",
            "Tell the first controller you call: \"with information\" and that letter.",
            "If the letter changes while you taxi, tell Tower you have the new one."
          ],
          "seg": [
            [
              "Ground",
              1
            ],
            [
              ", "
            ],
            [
              "{CS}",
              2
            ],
            [
              ", "
            ],
            [
              "at the ramp",
              3
            ],
            [
              ", "
            ],
            [
              "with information Echo",
              4
            ],
            [
              ", "
            ],
            [
              "request taxi to the runway",
              5
            ],
            [
              "."
            ]
          ]
        },
        {
          "k": "q",
          "t": "Quick check",
          "q": "The ATIS letter changes while you are taxiing. What do you do?",
          "o": [
            "Ignore it",
            "Tell Tower you have the new letter",
            "Go back and park"
          ],
          "a": 1,
          "wx": [
            "A new letter means new weather or runway information. If you ignore it, you may be flying with old information.",
            null,
            "You do not need to park. Just tell Tower you have the new letter."
          ],
          "why": "Tell Tower you have the new information, so they know you have the current weather and runway."
        }
      ]
    },
    {
      "id": "rc-4",
      "title": "Ground",
      "blurb": "Taxi, hold short, run-up",
      "steps": [
        {
          "k": "s",
          "t": "Taxi out",
          "sc": [
            "Request taxi",
            "Taxi with a hold short",
            "Request taxi for maneuvers"
          ]
        },
        {
          "k": "g",
          "t": "Phrases you will hear",
          "w": [
            "Departure request",
            "Hold short",
            "Holding short",
            "Advise run-up complete",
            "Monitor"
          ]
        },
        {
          "k": "q",
          "t": "Quick check",
          "q": "Ground says \"hold short of runway {RWY}\". What do you do?",
          "o": [
            "Cross the runway quickly",
            "Stop before the hold short line and read it back",
            "Wait for Tower to call you"
          ],
          "a": 1,
          "wx": [
            "Never cross a hold short line without a clearance. A runway incursion is one of the most serious mistakes a pilot can make.",
            null,
            "Ground gave you this instruction, so you read it back to Ground. Tower only talks to you after Ground sends you."
          ],
          "why": "Never cross a hold short line without a clearance. Read the instruction back."
        }
      ]
    },
    {
      "id": "rc-5",
      "title": "Takeoff",
      "blurb": "Run-up, ready for departure, cleared for takeoff",
      "steps": [
        {
          "k": "t",
          "t": "Clearance or instruction?",
          "p": [
            "ATC gives you two kinds of calls."
          ],
          "b": [
            "An instruction tells you what to do, like \"hold short\" or \"taxi via Alpha\". Read it back.",
            "A clearance gives you permission, like \"cleared for takeoff\" or \"cleared to land\". Read it back too.",
            "At a towered airport, no clearance means no takeoff and no landing."
          ]
        },
        {
          "k": "s",
          "t": "Run-up and ready for departure",
          "sc": [
            "Hold short and run-up",
            "Ready for departure",
            "Takeoff for pattern work",
            "Takeoff for maneuvers",
            "Ready for departure, maneuvers"
          ]
        },
        {
          "k": "g",
          "t": "Phrases you will hear",
          "w": [
            "Line up and wait",
            "Cleared for takeoff"
          ]
        },
        {
          "k": "r",
          "t": "Answer ATC",
          "atc": "{CS}, runway {RWY}, cleared for takeoff.",
          "must": [
            "Cleared for takeoff",
            "Runway",
            "Your call sign"
          ],
          "ex": "Cleared for takeoff runway {RWY}, {CS}.",
          "why": "A takeoff clearance is read back in full, with the runway and your call sign."
        }
      ]
    },
    {
      "id": "rc-6",
      "title": "The pattern",
      "blurb": "Touch-and-go, following traffic, going around",
      "steps": [
        {
          "k": "s",
          "t": "Touch-and-go",
          "sc": [
            "Touch-and-go"
          ]
        },
        {
          "k": "s",
          "t": "Following traffic and extending downwind",
          "sc": [
            "Follow traffic",
            "Extend downwind"
          ]
        },
        {
          "k": "m",
          "t": "Write it fast: cleared to land or the option"
        },
        {
          "k": "q",
          "t": "Quick check",
          "q": "In the shorthand in this lesson, which mark goes after the runway for cleared to land?",
          "o": [
            "A check mark",
            "A circled check mark",
            "Nothing"
          ],
          "a": 0,
          "wx": [
            null,
            "A check mark inside a circle means cleared for the option. Cleared to land is the plain check mark.",
            "In this shorthand you write a mark after the runway. It helps you see later what you were cleared to do."
          ],
          "why": "In this shorthand, a check mark means cleared to land and a check mark inside a circle means cleared for the option. It is only a suggestion. Use any quick way that works for you."
        },
        {
          "k": "s",
          "t": "Landing and taxi back",
          "sc": [
            "Landing and taxi back",
            "Full stop",
            "Terminating"
          ]
        },
        {
          "k": "g",
          "t": "Phrases you will hear",
          "w": [
            "Cleared to land",
            "Cleared for the option",
            "Number two, follow",
            "Go around",
            "Extend downwind",
            "Closed traffic",
            "Taxi back"
          ]
        },
        {
          "k": "r",
          "t": "Answer ATC",
          "atc": "{CS}, runway {RWY}, cleared to land.",
          "must": [
            "Cleared to land",
            "Runway",
            "Your call sign"
          ],
          "ex": "Cleared to land runway {RWY}, {CS}.",
          "why": "Read back the clearance and the runway, then your call sign."
        }
      ]
    },
    {
      "id": "rc-7",
      "title": "Arrivals",
      "blurb": "Towered and non-towered airports",
      "steps": [
        {
          "k": "s",
          "t": "Inbound to a towered airport",
          "sc": [
            "Inbound"
          ]
        },
        {
          "k": "nt",
          "t": "At a non-towered airport you choose"
        },
        {
          "k": "q",
          "t": "Quick check",
          "q": "At a non-towered airport, who tells you how to enter?",
          "o": [
            "The tower",
            "Nobody. You choose and announce it",
            "The ATIS"
          ],
          "a": 1,
          "wx": [
            "There is no tower at a non-towered airport, so no one tells you how to enter.",
            null,
            "The ATIS or AWOS only gives the weather and often the runway. It does not tell you how to enter."
          ],
          "why": "You choose the entry, look for traffic, and announce your position on the CTAF."
        },
        {
          "k": "g",
          "t": "Phrases you will hear",
          "w": [
            "CTAF / Unicom",
            "Report",
            "Traffic in sight",
            "Looking for traffic"
          ]
        },
        {
          "k": "r",
          "t": "Answer ATC",
          "atc": "{CS}, {APT} Tower, enter {CT} downwind runway {RWY}.",
          "must": [
            "The entry Tower gave you",
            "Runway",
            "Your call sign"
          ],
          "ex": "Enter {CT} downwind runway {RWY}, {CS}.",
          "why": "At a towered airport, fly the entry Tower gives you and read it back."
        }
      ]
    },
    {
      "id": "rc-8",
      "title": "Flight following and Class B",
      "blurb": "Radar help and Bravo airspace",
      "steps": [
        {
          "k": "t",
          "t": "What flight following is",
          "p": [
            "Flight following means radar traffic advisories from Approach. It is a request, not a clearance, and ATC helps when workload allows."
          ],
          "b": [
            "Your first call is short: who you call, who you are, and your altitude.",
            "When Approach says \"say request\", give your position, altitude and destination. For maneuvers, add the altitude block you will use.",
            "Read back your squawk code, and set it in the transponder."
          ]
        },
        {
          "k": "q",
          "t": "Quick check",
          "q": "Is flight following a clearance?",
          "o": [
            "Yes, always",
            "No. It is a request",
            "Only in Class B"
          ],
          "a": 1,
          "wx": [
            "Flight following is a request, and ATC can say no or end it. It is not a clearance.",
            null,
            "Class B needs its own clearance: \"cleared into the Class Bravo airspace\". Flight following never gives you that."
          ],
          "why": "Flight following is a request for radar traffic advisories, not a clearance. Class B needs its own clearance."
        },
        {
          "k": "s",
          "t": "Flight following calls",
          "ff": true
        },
        {
          "k": "g",
          "t": "Phrases you will hear",
          "w": [
            "Squawk",
            "Ident",
            "Radar contact",
            "Flight following",
            "Maneuvering (air work)",
            "Practice area",
            "VFR reporting point",
            "Cleared into Class B",
            "Remain clear of",
            "Frequency change approved",
            "Radar services terminated"
          ]
        },
        {
          "k": "r",
          "t": "Answer ATC",
          "atc": "{CS}, squawk 4 2 1 7.",
          "must": [
            "The code 4 2 1 7",
            "Your call sign"
          ],
          "ex": "Squawk 4 2 1 7, {CS}.",
          "why": "Read the code back, then set it in your transponder."
        }
      ]
    },
    {
      "id": "rc-9",
      "title": "Put it together",
      "blurb": "The whole flight in order",
      "steps": []
    }
  ],
  "flight": {
    "KPAO": [
      {
        "k": "ai",
        "t": "Hear the ATIS"
      },
      {
        "k": "f",
        "t": "How to write it fast"
      },
      {
        "k": "s",
        "t": "The whole flight, call by call",
        "sc": [
          "Request taxi",
          "Taxi with a hold short",
          "Hold short and run-up",
          "Takeoff for pattern work",
          "Touch-and-go",
          "Follow traffic",
          "Landing and taxi back",
          "Terminating"
        ]
      },
      {
        "k": "q",
        "t": "Quick check",
        "q": "What do you do before you call Ground for taxi?",
        "o": [
          "Call Tower",
          "Listen to the ATIS and write it down",
          "Take off"
        ],
        "a": 1,
        "why": "Get the ATIS first, then tell Ground you have the information."
      },
      {
        "k": "r",
        "t": "Call 1 of 12: Ground",
        "prompt": "You wrote down the ATIS, information {INFO}. You are on the taxiway at the ramp, Tango or Sierra, ready to taxi for pattern work. Call Ground.",
        "must": [
          "Ground name",
          "Your call sign",
          "The taxiway you are on",
          "The ATIS letter",
          "Request taxi",
          "Pattern work"
        ],
        "ex": "Palo Alto Ground, {CS}, on taxiway Tango, information {INFO}, request taxi for pattern work.",
        "why": "Say where you are, the ATIS letter, and what you want. Use Tango or Sierra, whichever you are on."
      },
      {
        "k": "r",
        "t": "Call 2 of 12: Ground",
        "atc": "{CS}, Palo Alto Ground. Runway {RWY}, taxi via {OUTMOVE}, suggest {OUTSUG}, advise run-up complete.",
        "must": [
          "Runway",
          "The taxiways, in the order you will drive them",
          "That you will advise",
          "Your call sign"
        ],
        "ex": "Runway {RWY}, {OUTSUG}, {OUTMOVE}, will advise, {CS}.",
        "why": "Tower can only suggest the ramp-side taxiway, so you read back the instructed part and say the suggested one in the order you will drive."
      },
      {
        "k": "r",
        "t": "Call 3 of 12: Ground",
        "prompt": "You finished the run-up on the taxiway. Ground asked you to advise. Tell Ground.",
        "must": [
          "Ground name",
          "Your call sign",
          "Run-up complete"
        ],
        "ex": "Palo Alto Ground, {CS}, run-up complete.",
        "why": "Ground asked you to advise when the run-up was done. Say just that, then wait for the hold short."
      },
      {
        "k": "r",
        "t": "Call 4 of 12: Ground",
        "atc": "{CS}, hold short runway {RWY}.",
        "must": [
          "Hold short",
          "Runway",
          "Your call sign"
        ],
        "ex": "Hold short runway {RWY}, {CS}.",
        "why": "Always read back hold-short instructions."
      },
      {
        "k": "r",
        "t": "Call 5 of 12: Ground to Tower",
        "atc": "{CS}, contact Tower 118.6.",
        "must": [
          "The frequency",
          "Your call sign"
        ],
        "ex": "118.6, {CS}.",
        "why": "Read back the frequency, then change over."
      },
      {
        "k": "r",
        "t": "Call 6 of 12: Tower",
        "prompt": "You switched to Tower. You are holding short of runway {RWY}. Call Tower.",
        "must": [
          "Tower name",
          "Your call sign",
          "Holding short runway",
          "Ready for departure",
          "Pattern work"
        ],
        "ex": "Palo Alto Tower, {CS}, holding short runway {RWY}, ready for departure, pattern work.",
        "why": "You make this call every cycle, even after a taxi back."
      },
      {
        "k": "r",
        "t": "Call 7 of 12: Takeoff",
        "atc": "{CS}, Palo Alto Tower, runway {RWY}, cleared for takeoff.",
        "must": [
          "Cleared for takeoff",
          "Runway",
          "Your call sign"
        ],
        "ex": "Cleared for takeoff runway {RWY}, {CS}.",
        "why": "Read back every takeoff clearance."
      },
      {
        "k": "r",
        "t": "Call 8 of 12: Pattern",
        "atc": "{CS}, runway {RWY}, cleared for the option. On the go, make {CT} closed traffic.",
        "must": [
          "Cleared for the option",
          "Runway",
          "On the go",
          "Closed traffic direction",
          "Your call sign"
        ],
        "ex": "Cleared for the option runway {RWY}, on the go {CT} closed traffic, {CS}.",
        "why": "You make no call on downwind. This one clearance covers the touch-and-go."
      },
      {
        "k": "r",
        "t": "Call 9 of 12: Pattern",
        "atc": "{CS}, number two, follow the Cessna on {CT} base, runway {RWY}, cleared to land.",
        "must": [
          "That you see it or will follow",
          "The number ATC gave you",
          "Runway",
          "Cleared to land",
          "Your call sign"
        ],
        "ex": "Traffic in sight, will follow, runway {RWY}, number 2, cleared to land, {CS}.",
        "why": "If you do not see the traffic, say \"looking for traffic\" instead."
      },
      {
        "k": "r",
        "t": "Call 10 of 12: Landing",
        "atc": "{CS}, taxi back runway {RWY} via Zulu, each time.",
        "must": [
          "Taxi back",
          "Runway",
          "Via Zulu",
          "Each time",
          "Your call sign"
        ],
        "ex": "Taxi back runway {RWY} via Zulu, each time, {CS}.",
        "why": "\"Each time\" means you do not call after every landing. You still need a takeoff clearance each time."
      },
      {
        "k": "r",
        "t": "Call 11 of 12: Landing",
        "prompt": "You are done with pattern work and clear of runway {RWY}. Tell Tower.",
        "must": [
          "Tower name",
          "Your call sign",
          "Clear of the runway",
          "Terminating"
        ],
        "ex": "Palo Alto Tower, {CS}, clear of runway {RWY}, terminating.",
        "why": "Say terminating when you are done with pattern work."
      },
      {
        "k": "r",
        "t": "Call 12 of 12: Landing",
        "atc": "{CS}, taxi via {RAMPMOVE}, suggest {RAMPSUG} to the ramp, monitor Ground.",
        "must": [
          "The instructed taxiways",
          "The suggested taxiway",
          "Monitor Ground",
          "Your call sign"
        ],
        "ex": "Taxi via {RAMPMOVE}, {RAMPSUG} to the ramp, monitor Ground, {CS}.",
        "why": "Tower instructs the movement side and can only suggest the ramp side."
      }
    ],
    "KSQL": [
      {
        "k": "ai",
        "t": "Hear the ATIS"
      },
      {
        "k": "f",
        "t": "How to write it fast"
      },
      {
        "k": "s",
        "t": "The whole flight, call by call",
        "sc": [
          "Request taxi",
          "Ready for departure",
          "Touch-and-go",
          "Extend downwind",
          "Full stop"
        ]
      },
      {
        "k": "q",
        "t": "Quick check",
        "q": "What do you do before you call Ground for taxi?",
        "o": [
          "Call Tower",
          "Listen to the ATIS and write it down",
          "Take off"
        ],
        "a": 1,
        "why": "Get the ATIS first, then tell Ground you have the information."
      },
      {
        "k": "r",
        "t": "Call 1 of 10: Ground",
        "prompt": "You wrote down the ATIS, information {INFO}. You are at the ramp and ready to taxi for pattern work. Call Ground.",
        "must": [
          "Ground name",
          "Your call sign",
          "That you are at the ramp",
          "The ATIS letter",
          "Request taxi",
          "Pattern work"
        ],
        "ex": "San Carlos Ground, {CS}, at the ramp, information {INFO}, request taxi for pattern work.",
        "why": "Say where you are, the ATIS letter, and what you want."
      },
      {
        "k": "r",
        "t": "Call 2 of 10: Ground",
        "atc": "{CS}, San Carlos Ground, runway {RWY}, taxi via {ROUTE}, hold short runway {RWY}.",
        "must": [
          "Runway",
          "Taxi route",
          "Hold short",
          "Your call sign"
        ],
        "ex": "Runway {RWY}, {ROUTE}, hold short runway {RWY}, {CS}.",
        "why": "Always read back a hold short."
      },
      {
        "k": "r",
        "t": "Call 3 of 10: Tower",
        "prompt": "You are holding short of runway {RWY}. Your run-up is done. Call Tower.",
        "must": [
          "Tower name",
          "Your call sign",
          "Holding short runway",
          "Ready for departure",
          "Pattern work"
        ],
        "ex": "San Carlos Tower, {CS}, holding short runway {RWY}, ready for departure, pattern work.",
        "why": "Same shape every time: who you call, who you are, where you are, what you want."
      },
      {
        "k": "r",
        "t": "Call 4 of 10: Takeoff",
        "atc": "{CS}, San Carlos Tower, runway {RWY}, cleared for takeoff.",
        "must": [
          "Cleared for takeoff",
          "Runway",
          "Your call sign"
        ],
        "ex": "Cleared for takeoff runway {RWY}, {CS}.",
        "why": "Read back every takeoff clearance."
      },
      {
        "k": "r",
        "t": "Call 5 of 10: Pattern",
        "atc": "{CS}, runway {RWY}, cleared for the option. On the go, make {CT} closed traffic.",
        "must": [
          "Cleared for the option",
          "Runway",
          "On the go",
          "Closed traffic direction",
          "Your call sign"
        ],
        "ex": "Cleared for the option runway {RWY}, on the go {CT} closed traffic, {CS}.",
        "why": "You make no call on downwind. This one clearance covers the touch-and-go."
      },
      {
        "k": "r",
        "t": "Call 6 of 10: Pattern",
        "atc": "{CS}, extend downwind, I will call your base.",
        "must": [
          "Extend downwind",
          "Your call sign"
        ],
        "ex": "Extend downwind, you will call my base, {CS}.",
        "why": "Keep flying downwind until Tower calls your base."
      },
      {
        "k": "r",
        "t": "Call 7 of 10: Landing",
        "atc": "{CS}, turn base now, runway {RWY}, cleared to land.",
        "must": [
          "Turn base",
          "Runway",
          "Cleared to land",
          "Your call sign"
        ],
        "ex": "Turn base, runway {RWY}, cleared to land, {CS}.",
        "why": "Read back the turn, the runway and the landing clearance."
      },
      {
        "k": "r",
        "t": "Call 8 of 10: Landing",
        "atc": "{CS}, turn {TURN} when able, contact Ground.",
        "must": [
          "Turn direction",
          "When able",
          "Ground",
          "Your call sign"
        ],
        "ex": "{TURN} when able, Ground, {CS}.",
        "why": "Clear the runway first, then change frequency."
      },
      {
        "k": "r",
        "t": "Call 9 of 10: Landing",
        "prompt": "You are clear of runway {RWY} on Ground frequency and want to go to the ramp. Call Ground.",
        "must": [
          "Ground name",
          "Your call sign",
          "Clear of the runway",
          "Taxi to the ramp"
        ],
        "ex": "San Carlos Ground, {CS}, clear of runway {RWY}, taxi to the ramp.",
        "why": "Say who you are, that you are clear, and that you want the ramp."
      },
      {
        "k": "r",
        "t": "Call 10 of 10: Landing",
        "atc": "{CS}, San Carlos Ground, taxi via {RAMPROUTE}.",
        "must": [
          "The route",
          "Your call sign"
        ],
        "ex": "Taxi via {RAMPROUTE}, {CS}.",
        "why": "Read back the route."
      }
    ]
  }
}
