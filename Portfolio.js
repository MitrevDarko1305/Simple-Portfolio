"use strict";

let headersection = document.getElementById("headersection");
const nav = document.createElement("nav");
nav.classList.add("nav - bar");

// Create ul list inside nav-bar //
let ullist = document.createElement("ul");

// Define links //
const links = [
  { Text: "Home", href: "#home" },
  { Text: "Portfolio", href: "#portfolio" },
  { Text: "Contact", href: "#contact" },
];

// Loop through the links and create
